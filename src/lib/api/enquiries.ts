"use server";
// Enquiry + contact mutations, callable from client components.
// Phase 2: POST /api/v1/enquiries, POST /api/v1/enquiries/{id}/verify, POST /api/v1/enquiries/{id}/resend-otp,
// POST /api/v1/contact-messages. Captcha is verified server-side in Phase 2.
import { contactSchema } from "@/lib/validation/contact";
import { fieldErrors } from "@/lib/validation/common";
import { enquirySchema, otpSchema } from "@/lib/validation/enquiry";
import { mockCreateContactMessage, mockCreateEnquiry, mockEnquiryExists, mockVerifyEnquiry } from "@/mocks/handlers/enquiries";
import type { EnquiryCreated, EnquiryVerified } from "@/types/enquiry";
import { fail, type ActionResult } from "./result";

export async function submitEnquiry(input: unknown): Promise<ActionResult<EnquiryCreated>> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) return fail("Please check the highlighted fields.", fieldErrors(parsed.error));
  const { consent, website, ...rest } = parsed.data;
  void website;
  return { ok: true, data: mockCreateEnquiry({ ...rest, consent, website: "" }) };
}

export async function verifyEnquiryOtp(enquiryId: number, input: unknown): Promise<ActionResult<EnquiryVerified>> {
  const parsed = otpSchema.safeParse(input);
  if (!parsed.success) return fail("Enter the 6-digit code.", fieldErrors(parsed.error));
  const result = mockVerifyEnquiry(enquiryId, parsed.data.code);
  if (!result) return fail("That code didn't work. Check it and try again.", { code: ["That code didn't work."] });
  return { ok: true, data: result };
}

export async function resendEnquiryOtp(enquiryId: number): Promise<ActionResult> {
  if (!mockEnquiryExists(enquiryId)) return fail("This enquiry has expired. Please start again.");
  return { ok: true };
}

export async function submitContactMessage(input: unknown): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return fail("Please check the highlighted fields.", fieldErrors(parsed.error));
  mockCreateContactMessage({ ...parsed.data, website: "" });
  return { ok: true };
}
