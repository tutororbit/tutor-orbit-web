"use server";
// Teacher auth. Phase 1 sets an httpOnly mock cookie. Phase 2: Laravel Sanctum SPA auth
// (GET /sanctum/csrf-cookie, then POST /api/v1/auth/*). Tokens never go to localStorage.
import { redirect } from "next/navigation";
import { forgotPasswordSchema, loginSchema, registerAccountSchema, resetPasswordSchema, verifySchema } from "@/lib/validation/auth";
import { fieldErrors, requiredEmail } from "@/lib/validation/common";
import { mockLogin, mockRegister } from "@/mocks/handlers/account";
import { fail, type ActionResult } from "./result";
import { clearSessionCookie, requireTeacher, setSessionCookie } from "./session";

const safeNext = (next: unknown) => (typeof next === "string" && /^\/dashboard(\/|$)/.test(next) ? next : "/dashboard");

/** POST /api/v1/auth/login */
export async function login(input: unknown, next?: string): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return fail("Please check the highlighted fields.", fieldErrors(parsed.error));
  const id = mockLogin(parsed.data.identifier, parsed.data.password);
  if (id == null) return fail("That mobile number, email or password is not right.");
  await setSessionCookie(id);
  redirect(safeNext(next));
}

/** POST /api/v1/auth/logout */
export async function logout(): Promise<void> {
  await clearSessionCookie();
  redirect("/account/login");
}

/** POST /api/v1/auth/email-code — sends a 6-digit code to the email during registration. */
export async function sendEmailCode(email: string): Promise<ActionResult> {
  const parsed = requiredEmail.safeParse(email);
  if (!parsed.success) return fail("Enter a valid email address.", { email: ["Enter a valid email address."] });
  return { ok: true };
}

/** POST /api/v1/auth/register — step 1 of registration. Starts a session on success. */
export async function registerAccount(input: unknown): Promise<ActionResult> {
  const parsed = registerAccountSchema.safeParse(input);
  if (!parsed.success) return fail("Please check the highlighted fields.", fieldErrors(parsed.error));
  if (parsed.data.email_code === "000000") return fail("That email code didn't work.", { email_code: ["That code didn't work."] });
  const result = mockRegister(parsed.data);
  if (typeof result !== "number") return fail(result.message, { [result.field]: [result.message] });
  await setSessionCookie(result);
  return { ok: true };
}

/** POST /api/v1/auth/verify-phone — OTP for the mobile number (used by /account/verify). */
export async function verifyPhone(input: unknown): Promise<ActionResult> {
  const parsed = verifySchema.safeParse(input);
  if (!parsed.success) return fail("Enter the 6-digit code.", fieldErrors(parsed.error));
  if (parsed.data.code === "000000") return fail("That code didn't work.", { code: ["That code didn't work."] });
  return { ok: true };
}

/** POST /api/v1/auth/resend-phone-otp — 204, or 429 with retry_after. */
export async function resendPhoneOtp(): Promise<ActionResult> {
  await requireTeacher();
  return { ok: true };
}

/** POST /api/v1/auth/forgot-password — always answers the same, so it never reveals whether an account exists. */
export async function requestPasswordReset(input: unknown): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse(input);
  if (!parsed.success) return fail("Please check the highlighted fields.", fieldErrors(parsed.error));
  return { ok: true };
}

/** POST /api/v1/auth/reset-password */
export async function resetPassword(input: unknown): Promise<ActionResult> {
  const parsed = resetPasswordSchema.safeParse(input);
  if (!parsed.success) return fail("Please check the highlighted fields.", fieldErrors(parsed.error));
  if (parsed.data.code === "000000") return fail("That code has expired. Request a new one.", { code: ["That code has expired."] });
  return { ok: true };
}
