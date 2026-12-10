/**
 * Parses ?page. Returns 1 when absent, "redirect" for ?page=1 (page 1 has no param),
 * and null for junk values (the caller 404s).
 */
export function parsePageParam(raw: string | string[] | undefined): number | "redirect" | null {
  if (raw === undefined) return 1;
  if (Array.isArray(raw)) return null;
  if (!/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  if (n === 1) return "redirect";
  return n >= 2 && n <= 1000 ? n : null;
}
