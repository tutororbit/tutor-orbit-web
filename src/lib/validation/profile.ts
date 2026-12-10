import { z } from "zod";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const noContactInfo = (v: string) => !/\d{10}|@|https?:\/\//.test(v.replace(/\s/g, ""));

export const basicInfoSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80),
  gender: z.enum(["female", "male", "other"]).nullable(),
  headline: z.string().trim().min(10, "Write a short headline (10+ characters).").max(80, "Keep it under 80 characters."),
  bio: z
    .string()
    .trim()
    .max(2000, "Keep it under 2,000 characters.")
    .refine((v) => words(v) >= 150, "Write at least 150 words about how you teach.")
    .refine(noContactInfo, "Remove phone numbers, emails and links. Students contact you through enquiries."),
  language_ids: z.array(z.number().int().positive()).min(1, "Pick at least one language."),
});

export const subjectsLocationSchema = z.object({
  teaching: z
    .array(
      z.object({
        level_id: z.number().int().positive(),
        subject_ids: z.array(z.number().int().positive()).min(1, "Pick at least one subject for this class."),
        board_ids: z.array(z.number().int().positive()),
      }),
    )
    .min(1, "Add at least one class or exam."),
  modes: z.array(z.enum(["home", "online", "teacher_place"])).min(1, "Pick how you teach."),
  state_id: z.number({ error: "Pick your state." }).int().positive(),
  city_id: z.number({ error: "Pick your city." }).int().positive(),
  locality_id: z.number({ error: "Pick your locality." }).int().positive(),
  travel_locality_ids: z.array(z.number().int().positive()),
});

export const experienceSchema = z.object({
  experience_years: z.number({ error: "Pick your years of teaching." }).int().min(0).max(60),
  current_role: z.enum(["private_tutor", "school_teacher", "coaching_centre", "college_student"], { error: "Pick one." }),
  qualifications: z
    .array(
      z.object({
        degree: z.string().trim().min(2, "Enter the degree."),
        institution: z.string().trim().nullable(),
        year: z.number().int().min(1960).max(2030).nullable(),
      }),
    )
    .min(1, "Add at least one qualification."),
  experience_note: z.string().trim().max(500),
});

export const feesSchema = z.object({
  fees: z
    .array(
      z.object({
        label: z.string().trim().min(2),
        amount: z.number({ error: "Enter an amount." }).int().positive("Enter an amount.").max(200000).nullable(),
        unit: z.enum(["per_hour", "per_month", "per_course"]),
      }),
    )
    .min(1, "Add at least one fee."),
  availability_days: z.array(z.enum(["weekdays", "weekends"])).min(1, "Pick when you're free."),
  availability_times: z.array(z.enum(["morning", "afternoon", "evening", "weekends"])).min(1, "Pick a time of day."),
});

export const documentsSchema = z.object({
  photo_url: z.string().nullable(),
  id_proof_type: z.enum(["aadhaar_masked", "pan", "passport", "driving_licence", "voter_id"], { error: "Pick an ID type." }),
  id_proof_uploaded: z.literal(true, { error: "Upload your ID proof." }),
  address_proof_uploaded: z.boolean(),
});

export const submitSchema = z.object({
  confirm: z.literal(true, { error: "Please confirm before submitting." }),
});

export const profileSectionSchemas = {
  basic: basicInfoSchema,
  subjects: subjectsLocationSchema,
  experience: experienceSchema,
  fees: feesSchema,
  documents: documentsSchema,
} as const;

export type ProfileSection = keyof typeof profileSectionSchemas;
export const wordCount = words;
