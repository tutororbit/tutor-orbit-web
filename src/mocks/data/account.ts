// MOCK DATA (Phase 1) for the teacher area. Dummy login only: never put real credentials here.
import type {
  AccountSettings,
  CoinPack,
  CoinSettings,
  CoinTransaction,
  DashboardEnquiry,
  Payment,
  ProfileDraft,
} from "@/types/account";

export const MOCK_LOGIN = {
  email: "teacher@example.com",
  phone: "9000000000",
  password: "demo-password-1",
} as const;

/** Mock coin rules. Real values are admin settings in Filament; these are placeholders for testing. */
export const coinSettings: CoinSettings = {
  direct_unlock_cost: 50,
  shared_unlock_cost: 30,
  welcome_coins: 500,
  free_coin_days: 90,
  gst_percent: null, // pending CA confirmation
  unlock_limit: 5,
};

export const coinPacks: CoinPack[] = [
  { id: 1, name: "Starter", coins: null, price_inr: null },
  { id: 2, name: "Popular", coins: null, price_inr: null },
  { id: 3, name: "Value", coins: null, price_inr: null },
];

const hyd = { id: 1, slug: "hyderabad", name: "Hyderabad" };
const maths = { id: 1, slug: "maths", name: "Maths" };
const physics = { id: 2, slug: "physics", name: "Physics" };
const c910 = { id: 3, slug: "class-9-10", name: "Class 9–10" };
const inter = { id: 4, slug: "class-11-12", name: "Class 11–12 / Inter" };
const cbse = { id: 1, slug: "cbse", name: "CBSE" };

export function initialEnquiries(): DashboardEnquiry[] {
  return [
    { id: 1045, kind: "direct", student_label: "Parent", level: c910, subjects: [maths], board: cbse, mode: "home", locality: "KPHB Colony", city: hyd, preferred_times: ["evening"], message: "Looking for 3 classes a week before board exams.", received_at: "2026-12-09T10:42:00+05:30", unlock_count: 2, unlock_limit: 5, state: "open", is_unlocked: false, is_read: false, is_dismissed: false, unlock_cost: coinSettings.direct_unlock_cost, contact: null, follow_up: null, is_hired_by_me: false },
    { id: 1044, kind: "matching", student_label: "Student", level: inter, subjects: [physics], board: null, mode: "online", locality: "Miyapur", city: hyd, preferred_times: ["morning"], message: "Need help with Inter 2nd year Physics numericals.", received_at: "2026-12-08T18:10:00+05:30", unlock_count: 0, unlock_limit: 5, state: "open", is_unlocked: false, is_read: false, is_dismissed: false, unlock_cost: coinSettings.shared_unlock_cost, contact: null, follow_up: null, is_hired_by_me: false },
    { id: 1042, kind: "direct", student_label: "Parent", level: c910, subjects: [maths], board: cbse, mode: "home", locality: "Nizampet", city: hyd, preferred_times: ["evening", "weekends"], message: "Weak in algebra, needs regular practice.", received_at: "2026-12-02T16:00:00+05:30", unlock_count: 3, unlock_limit: 5, state: "open", is_unlocked: true, is_read: true, is_dismissed: false, unlock_cost: coinSettings.direct_unlock_cost, contact: { name: "Sample Parent", phone: "9000000000", email: "parent@example.com" }, follow_up: "contacted", is_hired_by_me: false },
    { id: 1039, kind: "matching", student_label: "Parent", level: { id: 2, slug: "class-6-8", name: "Class 6–8" }, subjects: [maths], board: cbse, mode: "home", locality: "Kukatpally", city: hyd, preferred_times: ["weekends"], message: "Class 7 Maths, weekends only.", received_at: "2026-11-28T11:00:00+05:30", unlock_count: 5, unlock_limit: 5, state: "closed", is_unlocked: false, is_read: true, is_dismissed: false, unlock_cost: coinSettings.shared_unlock_cost, contact: null, follow_up: null, is_hired_by_me: false },
  ];
}

export function initialTransactions(): CoinTransaction[] {
  return [
    { id: 3, created_at: "2026-12-02T16:05:00+05:30", kind: "unlock", description: "Unlocked enquiry #1042 (sent to you) · free coins used first", amount: -50, balance_after: 450, expires_at: null },
    { id: 1, created_at: "2026-11-20T09:00:00+05:30", kind: "bonus", description: "Welcome bonus (free)", amount: 500, balance_after: 500, expires_at: "2027-02-18T23:59:00+05:30" },
  ];
}

export const payments: Payment[] = [
  { id: 2, created_at: "2026-11-25T12:00:00+05:30", invoice_no: null, item: "Starter pack", amount_inr: null, method: "Card •••• 4242", status: "failed" },
];

export const initialSettings: AccountSettings = {
  is_paused: false,
  pause_until: "manual",
  pause_reason: null,
  notifications: {
    enquiry: { sms: true, email: true },
    matching_job: { sms: true, email: true },
    approval: { sms: true, email: true },
    low_coins: { sms: false, email: true },
    news: { sms: false, email: false },
  },
  job_alerts: true,
  job_alert_frequency: "instant",
};

export const initialDraft: ProfileDraft = {
  name: "Kavya Demo",
  gender: "female",
  headline: "Maths and Physics tutor for Class 9–12, CBSE and State board",
  bio: "I have taught Maths and Physics to high school students for six years, first at a coaching centre and now through home tuition. I start every new student with a short diagnostic test so we know where the gaps are.",
  language_ids: [3, 1, 2],
  teaching: [{ level_id: 3, subject_ids: [1, 2], board_ids: [1, 3] }],
  modes: ["home", "online"],
  state_id: 1,
  city_id: 1,
  locality_id: 1,
  travel_locality_ids: [8],
  experience_years: 6,
  current_role: "private_tutor",
  qualifications: [{ degree: "M.Sc. Mathematics", institution: "Demo University", year: 2017 }],
  experience_note: "4 years at a coaching centre, 2 years home tuition.",
  fees: [
    { label: "Home tuition · Class 9–10", amount: 500, unit: "per_hour" },
    { label: "Online · Class 9–10", amount: null, unit: "per_month" },
  ],
  availability_days: ["weekdays", "weekends"],
  availability_times: ["evening"],
  photo_url: null,
  id_proof_type: null,
  id_proof_uploaded: false,
  address_proof_uploaded: false,
  documents: [],
};
