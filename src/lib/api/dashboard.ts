// Teacher-area reads (server components only). Never cached: data is per user.
// Phase 2: GET /api/v1/me, /api/v1/me/enquiries, /api/v1/me/coins, /api/v1/me/profile, /api/v1/me/settings.
import { notFound } from "next/navigation";
import {
  mockGetAccount,
  mockGetCoins,
  mockGetCoinSettings,
  mockGetDraft,
  mockEnquiryCounts,
  mockGetEnquiry,
  mockGetSettings,
  mockListEnquiries,
} from "@/mocks/handlers/account";
import type { EnquiryTab } from "@/types/account";
import { requireTeacher } from "./session";

export type { EnquiryTab };

export async function getMyAccount() {
  const { teacher_id } = await requireTeacher();
  const account = mockGetAccount(teacher_id);
  if (!account) notFound();
  return account;
}

/** GET /api/v1/me/enquiries?tab=&page= — paginated, newest first. */
export async function getMyEnquiries(tab: EnquiryTab = "all", page = 1, perPage = 20) {
  const { teacher_id } = await requireTeacher();
  return mockListEnquiries(teacher_id, tab, Math.max(1, Math.floor(page)), perPage);
}

/** GET /api/v1/me/enquiries/counts — one number per inbox tab. */
export async function getMyEnquiryCounts() {
  const { teacher_id } = await requireTeacher();
  return mockEnquiryCounts(teacher_id);
}

/** GET /api/v1/me/enquiries/{id} — also opens a tutor job by its id (jobs are approved enquiries). */
export async function getMyEnquiry(id: number) {
  const { teacher_id } = await requireTeacher();
  return mockGetEnquiry(teacher_id, id);
}

export async function getMyCoins() {
  const { teacher_id } = await requireTeacher();
  const coins = mockGetCoins(teacher_id);
  if (!coins) notFound();
  return coins;
}

export async function getCoinSettings() {
  return mockGetCoinSettings();
}

export async function getMyProfileDraft() {
  const { teacher_id } = await requireTeacher();
  const draft = mockGetDraft(teacher_id);
  if (!draft) notFound();
  return draft;
}

export async function getMySettings() {
  const { teacher_id } = await requireTeacher();
  const settings = mockGetSettings(teacher_id);
  if (!settings) notFound();
  return settings;
}
