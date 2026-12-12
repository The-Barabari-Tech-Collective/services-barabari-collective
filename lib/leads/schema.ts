import { z } from "zod";
import { services } from "@/content/services";
import type { LeadSource } from "./constants";

/** Shared by the browser form and the API route, so both validate the same way. */
export const leadSources = ["contact-section", "project-modal"] as const satisfies readonly LeadSource[];
export type { LeadSource };

const serviceTitles = services.map((s) => s.title) as [string, ...string[]];

export const leadInputSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  service: z
    .union([z.literal(""), z.enum(serviceTitles)], { error: "Please choose a service from the list." })
    .optional()
    .transform((v) => v || undefined),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little about the project (at least 10 characters).")
    .max(5000, "Please keep the brief under 5,000 characters."),
  source: z.enum(leadSources),
  page: z.string().max(300).optional(),
});

export type LeadInput = z.infer<typeof leadInputSchema>;

export { HONEYPOT_FIELD } from "./constants";
