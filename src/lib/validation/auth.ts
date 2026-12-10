import { z } from "zod";
import { indianMobile, otpCode, password, personName, requiredEmail } from "./common";

export const loginSchema = z.object({
  identifier: z.string().trim().min(3, "Enter your mobile number or email."),
  password: z.string().min(1, "Enter your password."),
});

export const registerAccountSchema = z.object({
  name: personName,
  phone: indianMobile,
  email: requiredEmail,
  email_code: otpCode,
  password,
});

export const forgotPasswordSchema = z.object({
  identifier: z.string().trim().min(3, "Enter your mobile number or email."),
});

export const resetPasswordSchema = z
  .object({
    code: otpCode,
    password,
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "Passwords don't match." });

export const verifySchema = z.object({ code: otpCode });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterAccountInput = z.input<typeof registerAccountSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
