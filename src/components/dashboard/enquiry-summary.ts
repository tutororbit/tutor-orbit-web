import { modeShort } from "@/lib/utils/format";
import type { DashboardEnquiry } from "@/types/account";

export const enquiryWhat = (e: DashboardEnquiry) => [e.subjects.map((s) => s.name).join(", "), e.level.name, modeShort[e.mode]].join(" · ");

export const enquiryLabel = (e: DashboardEnquiry) => (e.contact ? e.contact.name : `${e.student_label} (Sample)`);

export function enquiryBadge(e: DashboardEnquiry): string {
  if (e.is_hired_by_me) return "Hired";
  if (e.state === "filled") return "Filled";
  if (e.is_unlocked) return "Unlocked";
  if (e.state === "closed") return "Closed";
  return e.kind === "direct" ? "Sent to you" : "Matching lead";
}
