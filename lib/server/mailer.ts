import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { site, absoluteUrl } from "@/lib/site";
import type { LeadInput } from "@/lib/leads/schema";

/**
 * Plain SMTP, so it works with whatever mail provider the domain already uses
 * (Google Workspace, Zoho, Amazon SES, Resend SMTP, ...) on Vercel or a VPS.
 */
let transporter: Transporter | undefined;

export function isMailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendLeadNotification(lead: LeadInput, leadId: string | null) {
  const to = process.env.LEADS_EMAIL_TO || site.email;
  // Some providers (Amazon SES, Resend) use SMTP usernames that aren't email
  // addresses, so only fall back to SMTP_USER when it looks like one.
  const smtpUser = process.env.SMTP_USER ?? "";
  const from =
    process.env.LEADS_EMAIL_FROM || `"${site.name} Website" <${smtpUser.includes("@") ? smtpUser : site.email}>`;
  const service = lead.service ?? "Not specified";
  const page = lead.page ? absoluteUrl(lead.page) : "Unknown page";

  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Service", service],
    ["Form", lead.source === "project-modal" ? "Discuss a project (popup)" : "Contact section"],
    ["Page", page],
    ...(leadId ? ([["Lead ID", leadId]] as [string, string][]) : []),
  ];

  const text = [
    `New project inquiry from ${lead.name}`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Project brief:",
    lead.message,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#161b2e;max-width:640px">
      <h2 style="color:#344499;margin:0 0 16px">New project inquiry</h2>
      <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="color:#4b5568;padding-right:16px;vertical-align:top">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="color:#344499;margin:20px 0 8px">Project brief</h3>
      <p style="white-space:pre-wrap;font-size:14px;line-height:1.6;margin:0">${escapeHtml(lead.message)}</p>
      <p style="font-size:12px;color:#4b5568;margin-top:24px">Reply to this email to answer ${escapeHtml(lead.name)} directly.</p>
    </div>`;

  await getTransporter().sendMail({
    from,
    to,
    replyTo: { name: lead.name, address: lead.email },
    subject: `New inquiry: ${service} — ${lead.name}`,
    text,
    html,
  });
}
