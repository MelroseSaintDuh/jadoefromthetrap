import { z } from "zod";
import { CONTACT_TOPICS } from "@data/site";

const topicValues = CONTACT_TOPICS.map((t) => t.value) as [string, ...string[]];

const optionalText = (max: number) =>
  z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
    z.string().trim().max(max).optional(),
  );

export const emailSchema = z
  .string()
  .trim()
  .min(5, "Enter a valid email address.")
  .max(254, "Email address is too long.")
  .email("Enter a valid email address.")
  .transform((v) => v.toLowerCase());

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120, "Name is too long."),
  email: emailSchema,
  company: optionalText(160),
  topic: z.enum(topicValues, {
    errorMap: () => ({ message: "Choose a topic." }),
  }),
  message: z
    .string()
    .trim()
    .min(20, "Please give at least 20 characters of detail.")
    .max(4000, "Please keep the message under 4,000 characters."),
  // Honeypot: real users never see or fill this field. The route treats any
  // non-empty value as a bot and returns a quiet success without sending.
  website: z.string().max(500).optional().default(""),
  form_started_at: z.string().optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ContactInput | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

/** True when the form was submitted implausibly fast or with a stale timestamp. */
export function isSpamTiming(formStartedAt: string, now = Date.now()): boolean {
  if (!formStartedAt) return true;
  const t = Number(formStartedAt);
  if (!Number.isFinite(t)) return true;
  const elapsed = now - t;
  return elapsed < 2000 || elapsed > 1000 * 60 * 60 * 24 * 2;
}

export function isValidEmail(value: string): boolean {
  return emailSchema.safeParse(value).success;
}
