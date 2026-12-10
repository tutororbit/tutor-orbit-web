// The only place components get teacher data from. Phase 2 swaps the bodies for fetch(API_BASE_URL).
import { cacheLife } from "next/cache";
import { siteConfig } from "@/lib/site-config";
import { parseTeacherIdFromSlug } from "@/lib/utils/teacher-slug";
import { mockProfileLinks } from "@/mocks/handlers/landing";
import { mockAllApprovedTeachers, mockGetTeacher, mockListTeachers, mockSimilarTeachers } from "@/mocks/handlers/teachers";
import type { Paginated } from "@/types/common";
import type { Crumb, LandingLink } from "@/types/landing";
import type { TeacherFilters, TeacherProfile, TeacherSummary } from "@/types/teacher";

/** GET /api/v1/teachers — approved, not paused teachers only. */
export async function getTeachers(
  filters: TeacherFilters = {},
  page = 1,
  perPage: number = siteConfig.defaultPerPage,
): Promise<Paginated<TeacherSummary>> {
  "use cache";
  cacheLife("minutes");
  return mockListTeachers(filters, Math.max(1, Math.floor(page)), perPage);
}

/**
 * GET /api/v1/teachers/{id} — resolves by the id at the end of the slug.
 * Returns null for unknown, unapproved or malformed slugs (the page calls notFound()).
 * The page compares `teacher.slug` with the URL and redirects permanently if they differ.
 */
export async function getTeacherBySlug(slug: string): Promise<TeacherProfile | null> {
  "use cache";
  cacheLife("hours");
  const id = parseTeacherIdFromSlug(slug);
  if (id == null) return null;
  return mockGetTeacher(id);
}

/** GET /api/v1/teachers/{id}/similar */
export async function getSimilarTeachers(id: number): Promise<TeacherSummary[]> {
  "use cache";
  cacheLife("hours");
  return mockSimilarTeachers(id, 3);
}

/** GET /api/v1/sitemap/teachers — approved teachers with slug + updated_at (sitemap filters by indexability). */
export async function getTeachersForSitemap(): Promise<TeacherProfile[]> {
  "use cache";
  cacheLife("hours");
  return mockAllApprovedTeachers();
}

/** GET /api/v1/teachers/{id}/links — breadcrumbs and "Find more tutors" links (indexable landing pages only). */
export async function getProfileLinks(teacher: TeacherProfile): Promise<{ breadcrumbs: Crumb[]; find_more: LandingLink[] }> {
  "use cache";
  cacheLife("hours");
  return mockProfileLinks(teacher);
}
