// Mirrors docs/api-contract.md ("Teachers"). Public resources never include phone or email.
import type { TaxonomyRef } from "./common";

export type TeachingMode = "home" | "online" | "teacher_place";

export type TeacherStatus = "draft" | "pending" | "approved" | "rejected" | "suspended";

export type Gender = "male" | "female" | "other";

export type FeeUnit = "per_hour" | "per_month" | "per_course";

export type TeacherSort = "relevance" | "experience" | "fee_asc" | "newest";

/** Card-sized teacher, returned by the list endpoint. */
export type TeacherSummary = {
  id: number;
  slug: string;
  name: string; // public display name, "Kavya R." style
  headline: string | null;
  photo_url: string | null;
  is_verified: boolean;
  is_paused: boolean;
  gender: Gender | null;
  experience_years: number | null;
  modes: TeachingMode[];
  fee_from: number | null; // INR
  fee_unit: FeeUnit | null;
  bio_excerpt: string;
  subjects: TaxonomyRef[];
  levels: TaxonomyRef[];
  boards: TaxonomyRef[];
  city: TaxonomyRef & { state: TaxonomyRef };
  localities: TaxonomyRef[];
  updated_at: string; // ISO 8601
};

export type Qualification = {
  degree: string;
  institution: string | null;
  year: number | null;
};

export type FeeItem = {
  label: string; // e.g. "Home tuition, Class 9–10"
  amount: number | null; // INR
  unit: FeeUnit;
};

export type TeacherSubjectRow = {
  subject: TaxonomyRef;
  levels: TaxonomyRef[];
  boards: TaxonomyRef[];
};

/** Full public profile, returned by GET /teachers/{id}. */
export type TeacherProfile = TeacherSummary & {
  status: TeacherStatus;
  bio: string;
  subject_rows: TeacherSubjectRow[];
  specializations: TaxonomyRef[];
  languages: TaxonomyRef[];
  qualifications: Qualification[];
  fees: FeeItem[];
  availability: string[];
  teaches_online_anywhere: boolean;
  created_at: string; // ISO 8601
};

/** Query for GET /teachers. Taxonomy filters use slugs. */
export type TeacherFilters = {
  q?: string;
  level?: string;
  subject?: string;
  specialization?: string;
  state?: string;
  city?: string;
  locality?: string;
  area?: string; // free text city/locality from the home search box
  modes?: TeachingMode[];
  boards?: string[];
  language?: string;
  gender?: Gender;
  min_experience?: number;
  fee_min?: number;
  fee_max?: number;
  verified?: boolean;
  sort?: TeacherSort;
};
