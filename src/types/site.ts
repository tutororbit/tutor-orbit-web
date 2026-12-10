// Mirrors docs/api-contract.md ("Site content"). Admin-managed links and home page blocks.
import type { TaxonomyRef } from "./common";

/**
 * A link to one of our own pages. `path` is a site path (e.g. "/tutors/maths"). The backend only sends a
 * path when the target page is indexable, so no link ever points at a thin or noindex page.
 */
export type SiteLink = {
  label: string;
  path: string;
};

export type FooterLinks = {
  locations: SiteLink[];
  subjects: SiteLink[];
  tutors: SiteLink[];
};

export type HomeSubject = TaxonomyRef & {
  teacher_count: number;
  /** Subject landing page path, or null when that page is not indexable (render as plain text). */
  path: string | null;
};

export type HomeLocality = TaxonomyRef & {
  path: string | null;
};

export type HomeCity = TaxonomyRef & {
  teacher_count: number;
  path: string | null;
  localities: HomeLocality[];
};

export type HomePage = {
  popular_links: SiteLink[];
  /** Jobs tab: links to indexable tutor-jobs pages only. */
  popular_job_links: SiteLink[];
  subjects: HomeSubject[];
  cities: HomeCity[];
};
