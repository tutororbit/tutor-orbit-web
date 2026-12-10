import { z } from "zod";
import { honeypot, indianMobile, optionalEmail, otpCode, personName } from "./common";

const preferredTime = z.enum(["morning", "afternoon", "evening", "weekends"]);

export const requirementSchema = z.object({
  level_id: z.number({ error: "Pick a class or level." }).int().positive("Pick a class or level."),
  subject_id: z.number({ error: "Pick a subject." }).int().positive("Pick a subject."),
  board_id: z.number().int().positive().nullable(),
  mode: z.enum(["home", "online", "teacher_place", "any"]),
  city_id: z.number().int().positive().nullable(),
  locality: z.string().trim().min(2, "Enter your locality.").max(80),
  preferred_times: z.array(preferredTime),
  gender_preference: z.enum(["any", "female", "male"]),
  budget: z.number().int().positive().max(100000).nullable(),
  message: z
    .string()
    .trim()
    .max(500, "Keep it under 500 characters.")
    .refine((v) => !/\d{10}/.test(v.replace(/\s/g, "")), "Please don't add a phone number here."),
});

export const contactDetailsSchema = z.object({
  name: personName,
  phone: indianMobile,
  email: optionalEmail,
  consent: z.literal(true, { error: "Please agree before sending." }),
  website: honeypot,
});

export const enquirySchema = requirementSchema.extend(contactDetailsSchema.shape).extend({
  teacher_id: z.number().int().positive().nullable(),
});

export const otpSchema = z.object({ code: otpCode });

export type RequirementInput = z.input<typeof requirementSchema>;
export type RequirementValues = z.output<typeof requirementSchema>;
export type ContactDetailsInput = z.input<typeof contactDetailsSchema>;
export type ContactDetailsValues = z.output<typeof contactDetailsSchema>;
