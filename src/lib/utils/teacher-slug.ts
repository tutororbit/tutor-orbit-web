/**
 * Profile slugs are `name-city-id`. The id is the source of truth; the text part may be stale.
 * Returns null when the slug does not end in a positive integer id.
 */
export function parseTeacherIdFromSlug(slug: string): number | null {
  const match = /-(\d+)$/.exec(slug);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}
