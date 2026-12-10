import { z } from "zod";
import { honeypot, optionalEmail, personName, requiredEmail } from "./common";

export const contactSchema = z.object({
  name: personName,
  role: z.enum(["student", "teacher", "other"]),
  email: requiredEmail,
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine((v) => v === "" || /^[6-9]\d{9}$/.test(v), "Enter a 10-digit mobile number, or leave it empty.")
    .transform((v) => (v === "" ? null : v)),
  topic: z.enum(["general", "enquiry", "teacher", "coins", "report", "other"]),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(2000),
  consent: z.literal(true, { error: "Please agree before sending." }),
  website: honeypot,
});

export type ContactInput = z.input<typeof contactSchema>;
void optionalEmail;
