import { siteConfig } from "@/lib/site-config";

/**
 * Absolute self-canonical URL. Drops every query param except `page`, and drops `page` when it is 1.
 * `path` must start with "/". Trailing slashes are removed (except for the home page).
 */
export function canonical(path: string, page?: number): string {
  const cleanPath = path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const url = new URL(cleanPath, siteConfig.url);
  if (page && page > 1) url.searchParams.set("page", String(page));
  return url.toString();
}
