// URL state for /search. Shared by the server page (createLoader) and client filters (useQueryStates).
import {
  createLoader,
  parseAsArrayOf,
  parseAsBoolean,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  type inferParserType,
} from "nuqs/server";
import type { TeacherFilters } from "@/types/teacher";

export const teacherSearchParsers = {
  q: parseAsString,
  area: parseAsString,
  level: parseAsString,
  subject: parseAsString,
  specialization: parseAsString,
  state: parseAsString,
  city: parseAsString,
  locality: parseAsString,
  boards: parseAsArrayOf(parseAsString),
  modes: parseAsArrayOf(parseAsStringLiteral(["home", "online", "teacher_place"] as const)),
  min_experience: parseAsInteger,
  fee_min: parseAsInteger,
  fee_max: parseAsInteger,
  gender: parseAsStringLiteral(["male", "female", "other"] as const),
  language: parseAsString,
  verified: parseAsBoolean,
  sort: parseAsStringLiteral(["relevance", "experience", "fee_asc"] as const),
  page: parseAsInteger,
};

export type TeacherSearchState = inferParserType<typeof teacherSearchParsers>;

export const loadTeacherSearch = createLoader(teacherSearchParsers);

export function toTeacherFilters(s: TeacherSearchState): TeacherFilters {
  return {
    q: s.q?.trim() || undefined,
    area: s.area?.trim() || undefined,
    level: s.level ?? undefined,
    subject: s.subject ?? undefined,
    specialization: s.specialization ?? undefined,
    state: s.state ?? undefined,
    city: s.city ?? undefined,
    locality: s.locality ?? undefined,
    boards: s.boards ?? undefined,
    modes: s.modes ?? undefined,
    min_experience: s.min_experience ?? undefined,
    fee_min: s.fee_min ?? undefined,
    fee_max: s.fee_max ?? undefined,
    gender: s.gender ?? undefined,
    language: s.language ?? undefined,
    verified: s.verified ?? undefined,
    sort: s.sort ?? undefined,
  };
}

/** Number of active filters (for the "Filters (n)" button). Sort and page don't count. */
export function activeFilterCount(s: TeacherSearchState): number {
  return (Object.keys(s) as (keyof TeacherSearchState)[]).filter((k) => {
    if (k === "sort" || k === "page") return false;
    const v = s[k];
    return Array.isArray(v) ? v.length > 0 : v != null && v !== "";
  }).length;
}
