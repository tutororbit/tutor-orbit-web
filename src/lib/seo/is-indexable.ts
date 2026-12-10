// The single source of truth for index/noindex decisions. See docs/DECISIONS.md and the SEO rules.
import { siteConfig } from "@/lib/site-config";
import type { TeacherProfile } from "@/types/teacher";

export type IndexOverride = "auto" | "index" | "noindex";

export type LandingIndexInput = {
  approved_teacher_count: number;
  has_unique_intro: boolean;
  index_override: IndexOverride;
};

/** Landing page: admin override wins; otherwise needs enough approved teachers AND unique intro copy. */
export function isLandingIndexable(input: LandingIndexInput): boolean {
  if (input.index_override === "index") return true;
  if (input.index_override === "noindex") return false;
  return input.approved_teacher_count >= siteConfig.minTeachersForIndex && input.has_unique_intro;
}

const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/** Profile: approved and complete (bio length, at least one subject and location, experience set). */
export function isProfileIndexable(teacher: TeacherProfile): boolean {
  return (
    teacher.status === "approved" &&
    wordCount(teacher.bio) >= siteConfig.minBioWordsForIndex &&
    teacher.subjects.length > 0 &&
    teacher.localities.length > 0 &&
    teacher.experience_years != null
  );
}

/** Jobs landing: indexable with enough open requirements (hub always). Threshold is a provisional default. */
export function isJobsLandingIndexable(input: { is_hub: boolean; open_count: number }): boolean {
  return input.is_hub || input.open_count >= siteConfig.minJobsForIndex;
}
