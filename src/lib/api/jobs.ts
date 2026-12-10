// Tutor jobs (anonymised student requirements). Phase 2 swaps the bodies for fetch(API_BASE_URL).
import { cacheLife } from "next/cache";
import { siteConfig } from "@/lib/site-config";
import { mockGetJobsLanding, mockJobsLandingParams, mockListJobs } from "@/mocks/handlers/jobs";
import type { Paginated } from "@/types/common";
import type { JobFilters, JobsLandingPage, TutorJob } from "@/types/job";

/** GET /api/v1/jobs */
export async function getJobs(filters: JobFilters = {}, page = 1, perPage: number = siteConfig.defaultPerPage): Promise<Paginated<TutorJob>> {
  "use cache";
  cacheLife("minutes");
  return mockListJobs(filters, Math.max(1, Math.floor(page)), perPage);
}

/** GET /api/v1/job-pages/resolve?subject=&city= (both empty = hub) */
export async function getJobsLanding(params: { subject?: string; city?: string }): Promise<JobsLandingPage | null> {
  "use cache";
  cacheLife("minutes");
  return mockGetJobsLanding(params);
}

/** GET /api/v1/sitemap/job-pages */
export async function getJobsLandingParams(): Promise<{ subject: string; city: string }[]> {
  "use cache";
  cacheLife("hours");
  return mockJobsLandingParams();
}
