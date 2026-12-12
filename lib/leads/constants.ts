// Kept apart from schema.ts so browser code can use these without bundling zod.
export const HONEYPOT_FIELD = "company_website";
export type LeadSource = "contact-section" | "project-modal";
