"use server";
// Teacher-area mutations. Phase 2: POST/PATCH under /api/v1/me/* with the Sanctum session cookie.
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { fieldErrors } from "@/lib/validation/common";
import { profileSectionSchemas, submitSchema, type ProfileSection } from "@/lib/validation/profile";
import {
  mockDismissEnquiry,
  mockMarkHired,
  mockReportEnquiry,
  mockSaveDraft,
  mockSaveSettings,
  mockSetFollowUp,
  mockUnlockEnquiry,
} from "@/mocks/handlers/account";
import type { AccountSettings, FollowUpStatus } from "@/types/account";
import { fail, type ActionResult } from "./result";
import { requireTeacher } from "./session";

const enquiryId = z.number().int().positive();

/** POST /api/v1/me/enquiries/{id}/unlock */
export async function unlockEnquiry(id: number): Promise<ActionResult> {
  const { teacher_id } = await requireTeacher();
  const r = mockUnlockEnquiry(teacher_id, enquiryId.parse(id));
  revalidatePath("/dashboard", "layout");
  if (r.ok) return { ok: true };
  if (r.reason === "insufficient_coins") return fail(`This unlock needs ${r.needed} coins. You have ${r.balance}.`, { coins: ["insufficient"] });
  if (r.reason === "closed") return fail("This enquiry is closed. 5 teachers have already unlocked it, or the student found a tutor.");
  return fail("We couldn't find this enquiry.");
}

/** POST /api/v1/me/enquiries/{id}/dismiss */
export async function dismissEnquiry(id: number): Promise<ActionResult> {
  const { teacher_id } = await requireTeacher();
  mockDismissEnquiry(teacher_id, enquiryId.parse(id));
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}

const reportSchema = z.object({
  reason: z.enum(["spam", "fake_number", "wrong_details", "abusive", "other"], { error: "Pick a reason." }),
  note: z.string().trim().max(500, "Keep it under 500 characters."),
});

/** POST /api/v1/me/enquiries/{id}/report { reason, note } */
export async function reportEnquiry(id: number, input: unknown): Promise<ActionResult> {
  const { teacher_id } = await requireTeacher();
  const parsed = reportSchema.safeParse(input);
  if (!parsed.success) return fail("Please check the highlighted fields.", fieldErrors(parsed.error));
  mockReportEnquiry(teacher_id, enquiryId.parse(id), parsed.data);
  return { ok: true };
}

/** PATCH /api/v1/me/enquiries/{id} { follow_up } */
export async function setFollowUp(id: number, status: FollowUpStatus): Promise<ActionResult> {
  const { teacher_id } = await requireTeacher();
  const s = z.enum(["contacted", "demo_scheduled", "not_reachable", "not_interested"]).parse(status);
  mockSetFollowUp(teacher_id, enquiryId.parse(id), s);
  revalidatePath(`/dashboard/enquiries/${id}`);
  return { ok: true };
}

/** POST /api/v1/me/enquiries/{id}/hired */
export async function markHired(id: number): Promise<ActionResult> {
  const { teacher_id } = await requireTeacher();
  mockMarkHired(teacher_id, enquiryId.parse(id));
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}

/** PATCH /api/v1/me/profile/{section} — validates one section and saves it as a draft. */
export async function saveProfileSection(section: ProfileSection, input: unknown): Promise<ActionResult> {
  const { teacher_id } = await requireTeacher();
  const schema = profileSectionSchemas[section];
  if (!schema) return fail("Unknown section.");
  const parsed = schema.safeParse(input);
  if (!parsed.success) return fail("Please check the highlighted fields.", fieldErrors(parsed.error));
  mockSaveDraft(teacher_id, parsed.data as never);
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}

/** POST /api/v1/me/profile/submit — sends the profile (or changes) for admin review. */
export async function submitProfileForReview(input: unknown): Promise<ActionResult> {
  const { teacher_id } = await requireTeacher();
  const parsed = submitSchema.safeParse(input);
  if (!parsed.success) return fail("Please confirm before submitting.", fieldErrors(parsed.error));
  mockSaveDraft(teacher_id, {}, true);
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}

const settingsSchema = z.object({
  is_paused: z.boolean(),
  pause_until: z.enum(["manual", "1w", "2w", "1m"]),
  pause_reason: z.enum(["fully_booked", "on_leave", "exams", "other"]).nullable(),
  notifications: z.record(z.string(), z.object({ sms: z.boolean(), email: z.boolean() })),
  job_alerts: z.boolean(),
  job_alert_frequency: z.enum(["instant", "daily", "weekly"]),
});

/** PATCH /api/v1/me/settings */
export async function saveSettings(input: unknown): Promise<ActionResult> {
  const { teacher_id } = await requireTeacher();
  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) return fail("Please check the highlighted fields.", fieldErrors(parsed.error));
  mockSaveSettings(teacher_id, parsed.data as AccountSettings);
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}

/** POST /api/v1/me/coins/checkout — Phase 2 returns a payment-gateway order. Not live in Phase 1. */
export async function startCoinCheckout(packId: number): Promise<ActionResult> {
  await requireTeacher();
  z.number().int().positive().parse(packId);
  return fail("Payments aren't live yet. Coin packs and prices are still being finalised.");
}

/** POST /api/v1/me/data-export and DELETE /api/v1/me — request only in Phase 1. */
export async function requestDataExport(): Promise<ActionResult> {
  await requireTeacher();
  return { ok: true };
}
