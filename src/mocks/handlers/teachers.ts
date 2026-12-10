// Mock implementation of GET /teachers and GET /teachers/{id}. Only src/lib/api and other mocks may import this.
import { localities } from "@/mocks/data/taxonomy";
import { teachers } from "@/mocks/data/teachers";
import { paginate } from "@/mocks/paginate";
import type { Paginated } from "@/types/common";
import type { TeacherFilters, TeacherProfile, TeacherSummary } from "@/types/teacher";

const hasSlug = (refs: { slug: string }[], slug: string) => refs.some((r) => r.slug === slug);

export function toSummary(t: TeacherProfile): TeacherSummary {
  return {
    id: t.id,
    slug: t.slug,
    name: t.name,
    headline: t.headline,
    photo_url: t.photo_url,
    is_verified: t.is_verified,
    is_paused: t.is_paused,
    gender: t.gender,
    experience_years: t.experience_years,
    modes: t.modes,
    fee_from: t.fee_from,
    fee_unit: t.fee_unit,
    bio_excerpt: t.bio_excerpt,
    subjects: t.subjects,
    levels: t.levels,
    boards: t.boards,
    city: t.city,
    localities: t.localities,
    updated_at: t.updated_at,
  };
}

/** Subject filter matches a subject slug or a specialization slug (they share one namespace). */
function matchesSubject(t: TeacherProfile, slug: string) {
  return hasSlug(t.subjects, slug) || hasSlug(t.specializations, slug);
}

export function matchesTeacher(t: TeacherProfile, f: TeacherFilters): boolean {
  if (f.q) {
    const q = f.q.toLowerCase();
    const haystack = [t.name, ...t.subjects.map((s) => s.name), ...t.specializations.map((s) => s.name), t.city.name]
      .join(" ")
      .toLowerCase();
    if (!q.split(/\s+/).every((word) => haystack.includes(word))) return false;
  }
  if (f.area) {
    const a = f.area.toLowerCase().trim();
    const places = [t.city.name, t.city.state.name, ...t.localities.map((l) => l.name)].join(" ").toLowerCase();
    if (!places.includes(a)) return false;
  }
  if (f.level && !hasSlug(t.levels, f.level)) return false;
  if (f.subject && !matchesSubject(t, f.subject)) return false;
  if (f.specialization && !hasSlug(t.specializations, f.specialization)) return false;
  if (f.state && t.city.state.slug !== f.state) return false;
  if (f.city && t.city.slug !== f.city) return false;
  if (f.locality && !hasSlug(t.localities, f.locality)) return false;
  if (f.modes?.length && !f.modes.some((m) => t.modes.includes(m))) return false;
  if (f.boards?.length && !f.boards.some((b) => hasSlug(t.boards, b))) return false;
  if (f.language && !hasSlug(t.languages, f.language)) return false;
  if (f.gender && t.gender !== f.gender) return false;
  if (f.min_experience != null && (t.experience_years ?? 0) < f.min_experience) return false;
  if (f.fee_min != null && (t.fee_from == null || t.fee_from < f.fee_min)) return false;
  if (f.fee_max != null && (t.fee_from == null || t.fee_from > f.fee_max)) return false;
  if (f.verified && !t.is_verified) return false;
  return true;
}

/** Approved, not paused: the set that appears in lists and counts. */
export function listedTeachers(filters: TeacherFilters): TeacherProfile[] {
  return teachers.filter((t) => t.status === "approved" && !t.is_paused && matchesTeacher(t, filters));
}

export function mockListTeachers(filters: TeacherFilters, page: number, perPage: number): Paginated<TeacherSummary> {
  const list = listedTeachers(filters);

  if (filters.sort === "experience") {
    list.sort((a, b) => (b.experience_years ?? 0) - (a.experience_years ?? 0));
  } else if (filters.sort === "fee_asc") {
    // Mixed units (hour/month) are compared as-is in the mock; the backend decides real ordering.
    list.sort((a, b) => (a.fee_from ?? Infinity) - (b.fee_from ?? Infinity));
  } else if (filters.sort === "newest") {
    list.sort((a, b) => b.created_at.localeCompare(a.created_at));
  } else {
    // "relevance" in the mock: verified first, then more complete profiles.
    list.sort((a, b) => Number(b.is_verified) - Number(a.is_verified) || b.bio.length - a.bio.length);
  }

  return paginate(list.map(toSummary), page, perPage);
}

/** Public profile: approved teachers only (paused ones still resolve). Everything else behaves as 404. */
export function mockGetTeacher(id: number): TeacherProfile | null {
  return teachers.find((t) => t.id === id && t.status === "approved") ?? null;
}

/** Up to `limit` approved teachers sharing a subject and city, excluding `id`. */
export function mockSimilarTeachers(id: number, limit = 3): TeacherSummary[] {
  const t = teachers.find((x) => x.id === id);
  if (!t) return [];
  return teachers
    .filter(
      (x) =>
        x.id !== id &&
        x.status === "approved" &&
        !x.is_paused &&
        x.city.id === t.city.id &&
        x.subjects.some((s) => hasSlug(t.subjects, s.slug)),
    )
    .slice(0, limit)
    .map(toSummary);
}

export function mockAllApprovedTeachers(): TeacherProfile[] {
  return teachers.filter((t) => t.status === "approved");
}

export function localityCityId(localitySlug: string): number | null {
  return localities.find((l) => l.slug === localitySlug)?.city_id ?? null;
}
