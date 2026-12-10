import { z } from "zod";

/** Indian mobile: 10 digits starting 6–9. Accepts spaces, a leading 0 or +91, and normalises to 10 digits. */
export const indianMobile = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a 10-digit mobile number."));

export const optionalEmail = z
  .string()
  .trim()
  .toLowerCase()
  .refine((v) => v === "" || z.email().safeParse(v).success, "Enter a valid email address.")
  .transform((v) => (v === "" ? null : v));

export const requiredEmail = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address."));

export const otpCode = z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit code.");

export const password = z
  .string()
  .min(8, "Use 8 or more characters.")
  .regex(/\d/, "Include at least one number.");

/** Honeypot: real people never fill it. */
export const honeypot = z.string().max(0, "Something went wrong. Please try again.").default("");

export const personName = z.string().trim().min(2, "Enter your name.").max(80, "Keep it under 80 characters.");

/** Flattens zod issues into the API error shape { field: [msg] }. */
export function fieldErrors(error: z.ZodError): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    (out[key] ??= []).push(issue.message);
  }
  return out;
}
