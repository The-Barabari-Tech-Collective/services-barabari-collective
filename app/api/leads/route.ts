import { z } from "zod";
import { HONEYPOT_FIELD, leadInputSchema } from "@/lib/leads/schema";
import { createLead, recordLeadNotification } from "@/lib/server/leads";
import { isMailConfigured, sendLeadNotification } from "@/lib/server/mailer";
import { isMongoConfigured } from "@/lib/server/mongodb";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";
import { site } from "@/lib/site";

const MAX_BODY_BYTES = 16_000;
const FALLBACK_MESSAGE = `Something went wrong on our side. Please email us at ${site.email} and we'll reply within one business day.`;

/**
 * POST /api/leads — receives the "Discuss a project" and contact forms.
 * The lead is stored in MongoDB and emailed to the team. The request succeeds
 * if at least one of the two worked, so an inquiry is never silently lost.
 */
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Expected JSON." }, { status: 415 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return Response.json({ error: "That message is too long." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill every field; people never see this one. Pretend it worked.
  if (typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD]) {
    return Response.json({ ok: true }, { status: 201 });
  }

  const limit = rateLimit(`lead:${clientIp(request)}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!limit.allowed) {
    return Response.json(
      { error: "You've sent several inquiries in a short time. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const parsed = leadInputSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Please check the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors },
      { status: 422 },
    );
  }
  const lead = parsed.data;

  const canStore = isMongoConfigured();
  const canEmail = isMailConfigured();

  if (!canStore && !canEmail) {
    if (process.env.NODE_ENV === "production") {
      console.error("[leads] Neither MONGODB_URI nor SMTP_* is configured; a lead could not be delivered.");
      return Response.json({ error: FALLBACK_MESSAGE }, { status: 503 });
    }
    console.info("[leads] (dev, nothing configured) received lead:", lead);
    return Response.json({ ok: true, dev: true }, { status: 201 });
  }

  let leadId: string | null = null;
  if (canStore) {
    try {
      leadId = await createLead(lead, {
        userAgent: request.headers.get("user-agent")?.slice(0, 300) ?? null,
        referrer: request.headers.get("referer")?.slice(0, 300) ?? null,
      });
    } catch (err) {
      console.error("[leads] failed to save lead to MongoDB", err);
    }
  }

  let emailed = false;
  if (canEmail) {
    try {
      await sendLeadNotification(lead, leadId);
      emailed = true;
      if (leadId) await recordLeadNotification(leadId, { ok: true }).catch(() => {});
    } catch (err) {
      console.error("[leads] failed to send notification email", err);
      if (leadId) {
        await recordLeadNotification(leadId, { ok: false, error: String(err) }).catch(() => {});
      }
    }
  }

  if (!leadId && !emailed) {
    return Response.json({ error: FALLBACK_MESSAGE }, { status: 500 });
  }
  return Response.json({ ok: true }, { status: 201 });
}
