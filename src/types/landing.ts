// Mirrors docs/api-contract.md ("Landing pages"). Admin-managed SEO landing pages.
import type { IndexOverride } from "@/lib/seo/is-indexable";
import type { TeacherFilters } from "./teacher";

export type LandingType =
  | "hub"
  | "state"
  | "city"
  | "locality"
  | "subject"
  | "subject_level"
  | "subject_city"
  | "subject_locality";

export type Crumb = { label: string; path: string };

export type LandingLink = {
  label: string;
  /** Only set when the target page is indexable; otherwise render as plain text. */
  path: string | null;
  note?: string; // e.g. "24 tutors"
};

export type LandingLinkGroup = {
  title: string;
  /** "cards" = large tiles near the top, "chips" = pill list, "list" = plain links near the bottom. */
  style: "cards" | "chips" | "list";
  links: LandingLink[];
};

export type Faq = { question: string; answer: string };

export type LandingStats = {
  teacher_count: number;
  city_count: number | null;
  locality_count: number | null;
  fee_min: number | null;
  fee_max: number | null;
  home_count: number | null;
  online_count: number | null;
};

export type LandingPage = {
  type: LandingType;
  path: string;
  h1: string;
  subtitle: string;
  meta_title: string;
  meta_description: string;
  breadcrumbs: Crumb[];
  /** Admin-written paragraphs. Empty = no unique intro yet. */
  intro_title: string;
  intro: string[];
  how_to_choose: string[];
  faqs: Faq[];
  stats: LandingStats;
  link_groups_top: LandingLinkGroup[];
  link_groups_bottom: LandingLinkGroup[];
  /** Quick filter chips under the list. Each opens /search with these filters (noindex). */
  quick_filters: { label: string; filters: TeacherFilters }[];
  /** Base filter for the teacher list on this page. */
  filters: TeacherFilters;
  list_title: string;
  index_override: IndexOverride;
  updated_at: string;
};
