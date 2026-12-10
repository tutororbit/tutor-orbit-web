// Mirrors docs/api-contract.md ("Tutor jobs"). Student names and numbers are never part of a job.
import type { TaxonomyRef } from "./common";
import type { Crumb, Faq, LandingLinkGroup } from "./landing";
import type { TeachingMode } from "./teacher";

export type PreferredTime = "morning" | "afternoon" | "evening" | "weekends";

export type JobStatus = "open" | "closed" | "filled";

export type TutorJob = {
  id: number;
  title: string;
  level: TaxonomyRef;
  subjects: TaxonomyRef[];
  board: TaxonomyRef | null;
  mode: TeachingMode;
  city: TaxonomyRef;
  locality: TaxonomyRef | null;
  preferred_times: PreferredTime[];
  status: JobStatus;
  unlock_count: number;
  unlock_limit: number;
  posted_at: string; // ISO 8601
};

export type JobFilters = {
  q?: string;
  subject?: string;
  level?: string;
  city?: string;
  locality?: string;
  area?: string;
  modes?: TeachingMode[];
  boards?: string[];
  times?: PreferredTime[];
  open_only?: boolean;
  sort?: "newest" | "spots_left";
};

export type JobsLandingPage = {
  path: string;
  h1: string;
  subtitle: string;
  meta_title: string;
  meta_description: string;
  breadcrumbs: Crumb[];
  intro_title: string;
  intro: string[];
  tips: string[];
  fee_note: string | null;
  faqs: Faq[];
  open_count: number;
  week_count: number;
  link_groups_bottom: LandingLinkGroup[];
  filters: JobFilters;
  list_title: string;
  updated_at: string;
};
