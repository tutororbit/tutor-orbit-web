// URL builders. Every internal URL to a landing page, profile or job page goes through here.

export type TutorsPathParams = {
  subject?: string;
  level?: string;
  state?: string;
  city?: string;
  locality?: string;
};

/** Reserved first segments under /tutors that can never be a subject slug. */
export const RESERVED_TUTOR_SLUGS = ["in", "state"] as const;

export function tutorsPath({ subject, level, state, city, locality }: TutorsPathParams = {}): string {
  if (state) return `/tutors/state/${state}`;
  if (subject && level) return `/tutors/${subject}/${level}`;
  if (subject && city && locality) return `/tutors/${subject}/in/${city}/${locality}`;
  if (subject && city) return `/tutors/${subject}/in/${city}`;
  if (subject) return `/tutors/${subject}`;
  if (city && locality) return `/tutors/in/${city}/${locality}`;
  if (city) return `/tutors/in/${city}`;
  return "/tutors";
}

export function profilePath(slug: string): string {
  return `/tutor/${slug}`;
}

export function jobsPath({ subject, city }: { subject?: string; city?: string } = {}): string {
  if (subject && city) return `/tutor-jobs/${subject}/in/${city}`;
  return "/tutor-jobs";
}

/** Adds ?page=N for N > 1 (page 1 never carries the param). */
export function withPage(path: string, page: number): string {
  return page > 1 ? `${path}?page=${page}` : path;
}
