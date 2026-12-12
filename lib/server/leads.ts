import "server-only";
import { ObjectId, type Collection } from "mongodb";
import { getDb } from "./mongodb";
import type { LeadInput, LeadSource } from "@/lib/leads/schema";

/**
 * Shape of a document in the `leads` collection. The admin side should treat
 * this as the contract: add fields freely, but don't rename these.
 */
export type LeadStatus = "new" | "contacted" | "qualified" | "won" | "lost" | "spam";

export type LeadDocument = {
  _id?: ObjectId;
  name: string;
  email: string;
  service: string | null;
  message: string;
  source: LeadSource;
  /** Path of the page the form was sent from, e.g. /services/web-design */
  page: string | null;
  status: LeadStatus;
  /** Free-form notes for the admin side. */
  notes: { text: string; author: string; createdAt: Date }[];
  notification: {
    emailSentAt: Date | null;
    emailError: string | null;
  };
  meta: {
    userAgent: string | null;
    referrer: string | null;
  };
  createdAt: Date;
  updatedAt: Date;
};

export const LEADS_COLLECTION = "leads";

let indexesReady: Promise<unknown> | undefined;

async function leadsCollection(): Promise<Collection<LeadDocument>> {
  const db = await getDb();
  const collection = db.collection<LeadDocument>(LEADS_COLLECTION);
  // createIndexes is idempotent; run it once per server process.
  indexesReady ??= collection
    .createIndexes([
      { key: { createdAt: -1 }, name: "createdAt_desc" },
      { key: { status: 1, createdAt: -1 }, name: "status_createdAt" },
      { key: { email: 1 }, name: "email" },
    ])
    .catch((err) => {
      indexesReady = undefined;
      console.error("[leads] could not create indexes", err);
    });
  await indexesReady;
  return collection;
}

export async function createLead(
  input: LeadInput,
  meta: { userAgent: string | null; referrer: string | null },
): Promise<string> {
  const now = new Date();
  const doc: LeadDocument = {
    name: input.name,
    email: input.email,
    service: input.service ?? null,
    message: input.message,
    source: input.source,
    page: input.page ?? null,
    status: "new",
    notes: [],
    notification: { emailSentAt: null, emailError: null },
    meta,
    createdAt: now,
    updatedAt: now,
  };
  const collection = await leadsCollection();
  const result = await collection.insertOne(doc);
  return result.insertedId.toHexString();
}

export async function recordLeadNotification(id: string, result: { ok: true } | { ok: false; error: string }) {
  const collection = await leadsCollection();
  await collection.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        "notification.emailSentAt": result.ok ? new Date() : null,
        "notification.emailError": result.ok ? null : result.error.slice(0, 500),
        updatedAt: new Date(),
      },
    },
  );
}
