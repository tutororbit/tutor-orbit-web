// Mirrors docs/api-contract.md ("Teacher account" and "Dashboard"). Auth: Sanctum session cookie.
import type { TaxonomyRef } from "./common";
import type { PreferredTime } from "./job";
import type { FeeItem, Gender, Qualification, TeacherStatus, TeachingMode } from "./teacher";

export type CoinBalance = {
  total: number;
  free: number;
  paid: number;
  free_expiring: { amount: number; expires_at: string } | null;
};

export type CoinSettings = {
  /** Null until Koti sets them; UI shows [DIRECT] / [SHARED] placeholders. */
  direct_unlock_cost: number | null;
  shared_unlock_cost: number | null;
  welcome_coins: number | null;
  free_coin_days: number | null;
  gst_percent: number | null;
  unlock_limit: number;
};

export type ChecklistItem = { label: string; done: boolean; action_label: string | null; action_path: string | null };

export type TeacherAccount = {
  id: number;
  username: string;
  name: string;
  email: string;
  phone: string;
  status: TeacherStatus;
  rejection_reason: string | null;
  profile_completeness: number; // 0–100
  is_paused: boolean;
  paused_until: string | null;
  coins: CoinBalance;
  unread_enquiries: number;
  enquiries_this_month: number;
  public_path: string | null;
  checklist: ChecklistItem[];
  /**
   * Edits to an approved profile wait for admin review; the live profile keeps the last approved version.
   * "none" = no unsubmitted or pending changes. Always "none" while status is not "approved".
   */
  changes_status: ChangesStatus;
  changes_rejection_reason: string | null;
};

export type ChangesStatus = "none" | "draft" | "pending" | "rejected";

/** direct = the student picked this teacher; matching = sent by the team or opened from /tutor-jobs. */
export type EnquiryKind = "direct" | "matching";
/** Same words as TutorJob.status: closed = unlock limit reached or removed, filled = a tutor was found. */
export type EnquiryState = "open" | "closed" | "filled";
export type FollowUpStatus = "contacted" | "demo_scheduled" | "not_reachable" | "not_interested";

export type DashboardEnquiry = {
  id: number;
  kind: EnquiryKind;
  student_label: string; // "Parent" / "Student", never the name before unlock
  level: TaxonomyRef;
  subjects: TaxonomyRef[];
  board: TaxonomyRef | null;
  mode: TeachingMode;
  locality: string;
  city: TaxonomyRef;
  preferred_times: PreferredTime[];
  message: string;
  received_at: string;
  unlock_count: number;
  unlock_limit: number;
  state: EnquiryState;
  is_unlocked: boolean;
  is_read: boolean;
  is_dismissed: boolean;
  unlock_cost: number | null;
  contact: { name: string; phone: string; email: string | null } | null;
  follow_up: FollowUpStatus | null;
  /** True when this teacher marked the student as hired (which also sets state to "filled"). */
  is_hired_by_me: boolean;
};

export type EnquiryTab = "all" | "direct" | "matching" | "unlocked" | "closed";
export type EnquiryTabCounts = Record<EnquiryTab, number>;

export type ReportReason = "spam" | "fake_number" | "wrong_details" | "abusive" | "other";
export type EnquiryReport = { reason: ReportReason; note: string };

export type CoinTransaction = {
  id: number;
  created_at: string;
  kind: "bonus" | "purchase" | "unlock" | "expiry" | "refund" | "admin_adjustment";
  description: string;
  amount: number; // signed
  balance_after: number;
  expires_at: string | null;
};

export type CoinPack = {
  id: number;
  name: string;
  coins: number | null; // null until set: UI shows [N]
  price_inr: number | null; // null until set: UI shows [PRICE]
};

export type Payment = {
  id: number;
  created_at: string;
  invoice_no: string | null;
  item: string;
  amount_inr: number | null;
  method: string;
  status: "pending" | "paid" | "failed" | "refunded";
};

/** Editable profile, used by registration steps and the dashboard editor. */
export type ProfileDraft = {
  name: string;
  gender: Gender | null;
  headline: string;
  bio: string;
  language_ids: number[];
  teaching: { level_id: number; subject_ids: number[]; board_ids: number[] }[];
  modes: TeachingMode[];
  state_id: number | null;
  city_id: number | null;
  locality_id: number | null;
  travel_locality_ids: number[];
  experience_years: number | null;
  current_role: "private_tutor" | "school_teacher" | "coaching_centre" | "college_student" | null;
  qualifications: Qualification[];
  experience_note: string;
  fees: FeeItem[];
  availability_days: ("weekdays" | "weekends")[];
  availability_times: PreferredTime[];
  photo_url: string | null;
  id_proof_type: "aadhaar_masked" | "pan" | "passport" | "driving_licence" | "voter_id" | null;
  id_proof_uploaded: boolean;
  address_proof_uploaded: boolean;
  /** Read-only. Review state of each uploaded file (files themselves are admin-only). */
  documents: TeacherDocument[];
};

export type DocumentKind = "photo" | "id_proof" | "address_proof" | "certificate";
export type DocumentStatus = "pending" | "accepted" | "rejected";

export type TeacherDocument = {
  id: number;
  kind: DocumentKind;
  status: DocumentStatus;
  rejection_reason: string | null;
  uploaded_at: string;
};

export type AccountSettings = {
  is_paused: boolean;
  pause_until: "manual" | "1w" | "2w" | "1m";
  pause_reason: "fully_booked" | "on_leave" | "exams" | "other" | null;
  notifications: Record<"enquiry" | "matching_job" | "approval" | "low_coins" | "news", { sms: boolean; email: boolean }>;
  job_alerts: boolean;
  job_alert_frequency: "instant" | "daily" | "weekly";
};

export type Session = { teacher_id: number; role: "teacher" };
