// URL state for /tutor-jobs/search. Shared by the server page (createLoader) and client filters (useQueryStates).
import { createLoader, parseAsArrayOf, parseAsBoolean, parseAsInteger, parseAsString, parseAsStringLiteral, type inferParserType } from "nuqs/server";
import type { JobFilters } from "@/types/job";

export const jobSearchParsers = {
  q: parseAsString,
  area: parseAsString,
  level: parseAsString,
  subject: parseAsString,
  city: parseAsString,
  modes: parseAsArrayOf(parseAsStringLiteral(["home", "online", "teacher_place"] as const)),
  boards: parseAsArrayOf(parseAsString),
  times: parseAsArrayOf(parseAsStringLiteral(["morning", "afternoon", "evening", "weekends"] as const)),
  open_only: parseAsBoolean,
  sort: parseAsStringLiteral(["newest", "spots_left"] as const),
  page: parseAsInteger,
};

export type JobSearchState = inferParserType<typeof jobSearchParsers>;

export const loadJobSearch = createLoader(jobSearchParsers);

export function toJobFilters(s: JobSearchState): JobFilters {
  return {
    q: s.q?.trim() || undefined,
    area: s.area?.trim() || undefined,
    level: s.level ?? undefined,
    subject: s.subject ?? undefined,
    city: s.city ?? undefined,
    modes: s.modes ?? undefined,
    boards: s.boards ?? undefined,
    times: s.times ?? undefined,
    open_only: s.open_only ?? undefined,
    sort: s.sort ?? undefined,
  };
}
