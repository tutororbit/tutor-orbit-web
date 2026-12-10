// Mock implementation of POST /enquiries, /enquiries/{id}/verify, /contact-messages.
import type { ContactPayload, EnquiryCreated, EnquiryPayload, EnquiryVerified } from "@/types/enquiry";

const g = globalThis as unknown as { __toEnquiries?: Map<number, EnquiryPayload & { verified: boolean }> };
const store = () => (g.__toEnquiries ??= new Map());

export function mockCreateEnquiry(payload: EnquiryPayload): EnquiryCreated {
  const id = 2000 + store().size + 1;
  store().set(id, { ...payload, verified: false });
  return { enquiry_id: id, otp_sent_to: `+91 ${payload.phone.slice(0, 5)} ${payload.phone.slice(5)}`, resend_after_seconds: 30 };
}

/** Mock OTP: any 6-digit code except 000000 is accepted. */
export function mockVerifyEnquiry(id: number, code: string): EnquiryVerified | null {
  const e = store().get(id);
  if (!e || !/^\d{6}$/.test(code) || code === "000000") return null;
  e.verified = true;
  return { enquiry_id: id, status: "pending_review" };
}

export function mockEnquiryExists(id: number): boolean {
  return store().has(id);
}

export function mockCreateContactMessage(payload: ContactPayload): { id: number } {
  void payload;
  return { id: Date.now() };
}
