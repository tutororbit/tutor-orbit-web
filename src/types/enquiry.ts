// Mirrors docs/api-contract.md ("Enquiries"). Students never have an account.
import type { PreferredTime } from "./job";
import type { TeachingMode } from "./teacher";

export type EnquiryPayload = {
  teacher_id: number | null; // null = "post your requirement"
  level_id: number;
  subject_id: number;
  board_id: number | null;
  mode: TeachingMode | "any";
  city_id: number | null;
  locality: string;
  preferred_times: PreferredTime[];
  gender_preference: "any" | "female" | "male";
  budget: number | null;
  message: string;
  name: string;
  phone: string; // 10 digits, no +91
  email: string | null;
  consent: true;
  /** Honeypot. Must be empty. */
  website: string;
};

export type EnquiryCreated = {
  enquiry_id: number;
  otp_sent_to: string; // masked or full number to display
  resend_after_seconds: number;
};

export type EnquiryVerified = {
  enquiry_id: number;
  status: "pending_review";
};

export type ContactPayload = {
  name: string;
  role: "student" | "teacher" | "other";
  email: string;
  phone: string | null;
  topic: string;
  message: string;
  consent: true;
  website: string;
};
