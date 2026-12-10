// Mock implementation of the teacher-area endpoints. State lives in server memory and resets on restart.
// Only src/lib/api may import this.
import {
  MOCK_LOGIN,
  coinPacks,
  coinSettings,
  initialDraft,
  initialEnquiries,
  initialSettings,
  initialTransactions,
  payments,
} from "@/mocks/data/account";
import { jobs } from "@/mocks/data/jobs";
import { teachers } from "@/mocks/data/teachers";
import { paginate } from "@/mocks/paginate";
import { profilePath } from "@/lib/utils/paths";
import type { Paginated } from "@/types/common";
import type {
  AccountSettings,
  ChangesStatus,
  ChecklistItem,
  CoinBalance,
  CoinTransaction,
  DashboardEnquiry,
  EnquiryReport,
  EnquiryTab,
  EnquiryTabCounts,
  FollowUpStatus,
  ProfileDraft,
  TeacherAccount,
} from "@/types/account";
import type { TeacherStatus } from "@/types/teacher";

type Store = {
  id: number;
  username: string;
  email: string;
  phone: string;
  password: string;
  status: TeacherStatus;
  rejection_reason: string | null;
  changes_status: ChangesStatus;
  changes_rejection_reason: string | null;
  draft: ProfileDraft;
  settings: AccountSettings;
  enquiries: InboxEnquiry[];
  transactions: CoinTransaction[];
  free: number;
  paid: number;
};

/** Mock-only flag: a job opened from /tutor-jobs stays out of the inbox until it is unlocked. */
type InboxEnquiry = DashboardEnquiry & { in_inbox?: boolean };

const g = globalThis as unknown as { __toAccounts?: Map<number, Store> };

function accounts(): Map<number, Store> {
  if (!g.__toAccounts) {
    g.__toAccounts = new Map([
      [
        101,
        {
          id: 101,
          username: "TO10101",
          email: MOCK_LOGIN.email,
          phone: MOCK_LOGIN.phone,
          password: MOCK_LOGIN.password,
          status: "approved", // demo account can unlock; new registrations start as "draft"
          rejection_reason: null,
          changes_status: "none",
          changes_rejection_reason: null,
          draft: structuredClone(initialDraft),
          settings: structuredClone(initialSettings),
          enquiries: initialEnquiries(),
          transactions: initialTransactions(),
          free: 450,
          paid: 0,
        },
      ],
    ]);
  }
  return g.__toAccounts;
}

const get = (id: number) => accounts().get(id) ?? null;
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

function checklist(d: ProfileDraft): ChecklistItem[] {
  const bioWords = words(d.bio);
  return [
    { label: "Subjects, classes and location added", done: d.teaching.length > 0 && d.city_id != null, action_label: "Edit", action_path: "/dashboard/profile?section=subjects" },
    {
      label: bioWords >= 150 ? "About section is complete" : `About is ${bioWords} words. Write at least 150.`,
      done: bioWords >= 150,
      action_label: "Edit",
      action_path: "/dashboard/profile?section=fees",
    },
    { label: "Experience added", done: d.experience_years != null, action_label: "Edit", action_path: "/dashboard/profile?section=experience" },
    { label: "Profile photo uploaded", done: d.photo_url != null, action_label: "Upload", action_path: "/dashboard/profile?section=documents" },
    { label: "ID proof uploaded", done: d.id_proof_uploaded, action_label: "Upload", action_path: "/dashboard/profile?section=documents" },
  ];
}

function balance(s: Store): CoinBalance {
  return {
    total: s.free + s.paid,
    free: s.free,
    paid: s.paid,
    free_expiring: s.free > 0 ? { amount: s.free, expires_at: "2027-02-18T23:59:00+05:30" } : null,
  };
}

export function mockLogin(identifier: string, password: string): number | null {
  const id = identifier.trim().toLowerCase().replace(/^\+91/, "").replace(/\s/g, "");
  for (const s of accounts().values()) {
    if ((s.email === id || s.phone === id) && s.password === password) return s.id;
  }
  return null;
}

export function mockRegister(input: { name: string; email: string; phone: string; password: string }): number | { field: string; message: string } {
  for (const s of accounts().values()) {
    if (s.email === input.email.toLowerCase()) return { field: "email", message: "An account with this email already exists." };
    if (s.phone === input.phone) return { field: "phone", message: "An account with this mobile number already exists." };
  }
  const id = 200 + accounts().size;
  accounts().set(id, {
    id,
    username: `TO10${id}`,
    email: input.email.toLowerCase(),
    phone: input.phone,
    password: input.password,
    status: "draft",
    rejection_reason: null,
    changes_status: "none",
    changes_rejection_reason: null,
    draft: { ...structuredClone(initialDraft), documents: [], name: input.name, headline: "", bio: "", teaching: [], qualifications: [], fees: [], modes: [], availability_days: [], availability_times: [], gender: null, language_ids: [], travel_locality_ids: [], experience_years: null, current_role: null, experience_note: "", state_id: null, city_id: null, locality_id: null },
    settings: structuredClone(initialSettings),
    enquiries: [],
    transactions: [
      { id: 1, created_at: new Date().toISOString(), kind: "bonus", description: "Welcome bonus (free)", amount: coinSettings.welcome_coins ?? 0, balance_after: coinSettings.welcome_coins ?? 0, expires_at: null },
    ],
    free: coinSettings.welcome_coins ?? 0,
    paid: 0,
  });
  return id;
}

export function mockGetAccount(id: number): TeacherAccount | null {
  const s = get(id);
  if (!s) return null;
  const items = checklist(s.draft);
  const publicTeacher = teachers.find((t) => t.id === id && t.status === "approved");
  return {
    id: s.id,
    username: s.username,
    name: s.draft.name,
    email: s.email,
    phone: s.phone,
    status: s.status,
    rejection_reason: s.rejection_reason,
    profile_completeness: Math.round((items.filter((i) => i.done).length / items.length) * 100),
    is_paused: s.settings.is_paused,
    paused_until: null,
    coins: balance(s),
    unread_enquiries: s.enquiries.filter((e) => !e.is_read && !e.is_dismissed).length,
    enquiries_this_month: s.enquiries.filter((e) => e.in_inbox !== false && e.received_at.startsWith("2026-12")).length,
    public_path: publicTeacher ? profilePath(publicTeacher.slug) : null,
    checklist: items,
    changes_status: s.status === "approved" ? s.changes_status : "none",
    changes_rejection_reason: s.status === "approved" ? s.changes_rejection_reason : null,
  };
}

export type { EnquiryTab };

function inTab(e: DashboardEnquiry, tab: EnquiryTab): boolean {
  switch (tab) {
    case "direct":
      return e.kind === "direct" && e.state === "open";
    case "matching":
      return e.kind === "matching" && e.state === "open";
    case "unlocked":
      return e.is_unlocked;
    case "closed":
      return e.state !== "open" && !e.is_unlocked;
    default:
      return true;
  }
}

/** Inbox list: enquiries sent to this teacher (direct + matching), never dismissed ones, newest first. */
export function mockListEnquiries(id: number, tab: EnquiryTab, page = 1, perPage = 20): Paginated<DashboardEnquiry> {
  const s = get(id);
  const list = (s?.enquiries ?? [])
    .filter((e) => !e.is_dismissed && e.in_inbox !== false && inTab(e, tab))
    .sort((a, b) => b.received_at.localeCompare(a.received_at));
  return paginate(list.map(strip), page, perPage);
}

function strip(e: InboxEnquiry): DashboardEnquiry {
  const { in_inbox, ...out } = e;
  void in_inbox;
  return out;
}

export function mockEnquiryCounts(id: number): EnquiryTabCounts {
  const tabs: EnquiryTab[] = ["all", "direct", "matching", "unlocked", "closed"];
  return Object.fromEntries(tabs.map((t) => [t, mockListEnquiries(id, t, 1, 10_000).meta.total])) as EnquiryTabCounts;
}

/**
 * A tutor job is the public, name-hidden view of an approved enquiry, so its id is the enquiry id.
 * When a teacher opens a job that wasn't sent to them, it is added as a "matching" enquiry. Phase 2 does this
 * in GET /me/enquiries/{id}; it only appears in the inbox once unlocked.
 */
function fromJob(jobId: number): (DashboardEnquiry & { in_inbox: boolean }) | null {
  const j = jobs.find((x) => x.id === jobId);
  if (!j) return null;
  return {
    id: j.id,
    kind: "matching",
    student_label: "Parent",
    level: j.level,
    subjects: j.subjects,
    board: j.board,
    mode: j.mode,
    locality: j.locality?.name ?? (j.mode === "online" ? "Online" : j.city.name),
    city: j.city,
    preferred_times: j.preferred_times,
    message: j.title,
    received_at: j.posted_at,
    unlock_count: j.unlock_count,
    unlock_limit: j.unlock_limit,
    state: j.status === "open" ? "open" : j.status,
    is_unlocked: false,
    is_read: true,
    is_dismissed: false,
    unlock_cost: coinSettings.shared_unlock_cost,
    contact: null,
    follow_up: null,
    is_hired_by_me: false,
    in_inbox: false,
  };
}

const reports: { teacher_id: number; enquiry_id: number; report: EnquiryReport }[] = [];

export function mockReportEnquiry(id: number, enquiryId: number, report: EnquiryReport): void {
  reports.push({ teacher_id: id, enquiry_id: enquiryId, report });
}

export function mockGetEnquiry(id: number, enquiryId: number): DashboardEnquiry | null {
  const s = get(id);
  if (!s) return null;
  let e: InboxEnquiry | null = s.enquiries.find((x) => x.id === enquiryId) ?? null;
  if (!e) {
    e = fromJob(enquiryId);
    if (e) s.enquiries.push(e);
  }
  if (!e) return null;
  e.is_read = true;
  return strip(e);
}

export type UnlockResult = { ok: true } | { ok: false; reason: "insufficient_coins" | "closed" | "not_found"; needed?: number; balance?: number };

export function mockUnlockEnquiry(id: number, enquiryId: number): UnlockResult {
  const s = get(id);
  const e = s?.enquiries.find((x) => x.id === enquiryId);
  if (!s || !e) return { ok: false, reason: "not_found" };
  if (e.is_unlocked) return { ok: true };
  if (e.state !== "open" || e.unlock_count >= e.unlock_limit) return { ok: false, reason: "closed" };
  const cost = e.unlock_cost ?? 0;
  if (s.free + s.paid < cost) return { ok: false, reason: "insufficient_coins", needed: cost, balance: s.free + s.paid };
  // Free coins are spent first.
  const fromFree = Math.min(s.free, cost);
  s.free -= fromFree;
  s.paid -= cost - fromFree;
  e.is_unlocked = true;
  e.in_inbox = true;
  e.unlock_count += 1;
  if (e.unlock_count >= e.unlock_limit) e.state = "closed";
  e.contact = { name: `Sample ${e.student_label}`, phone: "9000000000", email: null };
  s.transactions.unshift({
    id: Date.now(),
    created_at: new Date().toISOString(),
    kind: "unlock",
    description: `Unlocked enquiry #${e.id} (${e.kind === "direct" ? "sent to you" : "matching lead"})${fromFree > 0 ? " · free coins used first" : ""}`,
    amount: -cost,
    balance_after: s.free + s.paid,
    expires_at: null,
  });
  return { ok: true };
}

export function mockDismissEnquiry(id: number, enquiryId: number): void {
  const e = get(id)?.enquiries.find((x) => x.id === enquiryId);
  if (e) e.is_dismissed = true;
}

export function mockSetFollowUp(id: number, enquiryId: number, status: FollowUpStatus): void {
  const e = get(id)?.enquiries.find((x) => x.id === enquiryId);
  if (e?.is_unlocked) e.follow_up = status;
}

export function mockMarkHired(id: number, enquiryId: number): void {
  const e = get(id)?.enquiries.find((x) => x.id === enquiryId);
  if (e?.is_unlocked) {
    e.state = "filled";
    e.is_hired_by_me = true;
  }
}

export function mockGetCoins(id: number) {
  const s = get(id);
  if (!s) return null;
  return {
    balance: balance(s),
    transactions: s.transactions,
    packs: coinPacks,
    payments,
    settings: coinSettings,
  };
}

export function mockGetCoinSettings() {
  return coinSettings;
}

export function mockGetDraft(id: number): ProfileDraft | null {
  return get(id)?.draft ?? null;
}

export function mockSaveDraft(id: number, patch: Partial<ProfileDraft>, submit = false): ProfileDraft | null {
  const s = get(id);
  if (!s) return null;
  s.draft = { ...s.draft, ...patch };
  if (s.status === "approved") {
    // The live profile keeps the last approved version until admin approves these changes.
    if (submit) s.changes_status = "pending";
    else if (s.changes_status !== "pending") s.changes_status = "draft";
    if (submit) s.changes_rejection_reason = null;
  } else if (submit) {
    s.status = "pending";
  }
  return s.draft;
}

export function mockGetSettings(id: number): AccountSettings | null {
  return get(id)?.settings ?? null;
}

export function mockSaveSettings(id: number, patch: Partial<AccountSettings>): AccountSettings | null {
  const s = get(id);
  if (!s) return null;
  s.settings = { ...s.settings, ...patch };
  return s.settings;
}

export function mockAccountExists(identifier: string): boolean {
  const id = identifier.trim().toLowerCase();
  return [...accounts().values()].some((s) => s.email === id || s.phone === id);
}
