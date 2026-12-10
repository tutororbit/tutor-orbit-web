import type { PreferredTime } from "@/types/job";
import type { FeeUnit, TeachingMode } from "@/types/teacher";

/** "1 tutor", "24 tutors". Indian digit grouping for large numbers. */
export function tutorCount(n: number): string {
  return `${n.toLocaleString("en-IN")} ${n === 1 ? "tutor" : "tutors"}`;
}

export function plural(n: number, one: string, many = `${one}s`): string {
  return `${n.toLocaleString("en-IN")} ${n === 1 ? one : many}`;
}

/** ₹1,500, or the [PLACEHOLDER] when the number isn't set yet. */
export function inr(amount: number | null | undefined, placeholder = "[PRICE]"): string {
  return amount == null ? `₹${placeholder}` : `₹${amount.toLocaleString("en-IN")}`;
}

/** Coin amount, or a placeholder like [DIRECT] until the admin sets it. */
export function coins(n: number | null | undefined, placeholder: string): string {
  return n == null ? placeholder : n.toLocaleString("en-IN");
}

export const feeUnitLabel: Record<FeeUnit, string> = {
  per_hour: "per hour",
  per_month: "per month",
  per_course: "per course",
};

export const modeLabel: Record<TeachingMode, string> = {
  home: "Home tuition",
  online: "Online",
  teacher_place: "At teacher's place",
};

export const modeShort: Record<TeachingMode, string> = {
  home: "Home",
  online: "Online",
  teacher_place: "At teacher's place",
};

export const timeLabel: Record<PreferredTime, string> = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
  weekends: "Weekends",
};

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const monthFmt = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
const dateTimeFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

/** "9 Dec 2026". Absolute dates only: relative ones ("2 days ago") break static caching. */
export const formatDate = (iso: string) => dateFmt.format(new Date(iso));
export const formatMonth = (iso: string) => monthFmt.format(new Date(iso));
export const formatDateTime = (iso: string) => dateTimeFmt.format(new Date(iso));

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

/** "+91 90000 00000" */
export function formatPhone(phone: string): string {
  const d = phone.replace(/\D/g, "").slice(-10);
  return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
}
