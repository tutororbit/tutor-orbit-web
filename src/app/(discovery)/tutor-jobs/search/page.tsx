import type { Metadata } from "next";
import Link from "next/link";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";
import { EmptyState } from "@/components/content/empty-state";
import { JobFilterPanel } from "@/components/filters/job-filter-panel";
import { JobSearchPagination, JobSearchToolbar } from "@/components/filters/job-search-controls";
import { JobCard } from "@/components/jobs/job-card";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { TeacherListSkeleton } from "@/components/teacher/teacher-card-skeleton";
import { buttonVariants } from "@/components/ui/button";
import { getJobs, getJobsLandingParams } from "@/lib/api/jobs";
import { getLocationNames, getTaxonomy } from "@/lib/api/taxonomy";
import { loadJobSearch, toJobFilters, type JobSearchState } from "@/lib/search/job-params";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { siteConfig } from "@/lib/site-config";
import { plural } from "@/lib/utils/format";
import { jobsPath } from "@/lib/utils/paths";

// Filtered job search: noindex,follow, no canonical, not in sitemap.
export const metadata: Metadata = buildMetadata({
  title: "Search tutor jobs",
  description: "Filter home and online tuition requirements by subject, class, city, mode and time.",
  path: "/tutor-jobs/search",
  indexable: false,
});

const PER_PAGE = 20;

export default function JobSearchPage({ searchParams }: PageProps<"/tutor-jobs/search">) {
  return (
    <Container className="flex flex-col gap-5 py-6 md:py-8">
      <Breadcrumbs
        items={[
          { label: "Home", path: "/" },
          { label: "Tutor jobs", path: "/tutor-jobs" },
          { label: "Search", path: "/tutor-jobs/search" },
        ]}
      />
      <Suspense fallback={<TeacherListSkeleton />}>
        <NuqsAdapter>
          <JobResults searchParams={searchParams} />
        </NuqsAdapter>
      </Suspense>
    </Container>
  );
}

function activeCount(s: JobSearchState) {
  return (Object.keys(s) as (keyof JobSearchState)[]).filter((k) => {
    if (k === "sort" || k === "page") return false;
    const v = s[k];
    return Array.isArray(v) ? v.length > 0 : v != null && v !== "";
  }).length;
}

async function JobResults({ searchParams }: { searchParams: PageProps<"/tutor-jobs/search">["searchParams"] }) {
  const state = await loadJobSearch(searchParams);
  const page = state.page && state.page > 0 ? state.page : 1;
  const [result, taxonomy, places, landings] = await Promise.all([
    getJobs(toJobFilters(state), page, PER_PAGE),
    getTaxonomy(),
    getLocationNames(),
    getJobsLandingParams(),
  ]);
  const subject = taxonomy.subjects.find((s) => s.slug === state.subject);
  const city = places.cities.find((c) => c.slug === state.city);
  const level = taxonomy.levels.find((l) => l.slug === state.level);
  const heading = [subject ? `${subject.name} tutor jobs` : "Tutor jobs", level ? `for ${level.name}` : null, city ? `in ${city.name}` : state.area ? `in ${state.area}` : null]
    .filter(Boolean)
    .join(" ");
  const landing = subject && city && landings.some((l) => l.subject === subject.slug && l.city === city.slug) ? jobsPath({ subject: subject.slug, city: city.slug }) : null;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-[26px] leading-tight md:text-[36px]">{heading}</h1>
        <p className="text-muted-foreground" aria-live="polite">
          {plural(result.meta.total, "job")} match your filters
          {landing && (
            <>
              {" · "}
              <Link href={landing}>
                See the {subject!.name} tutor jobs in {city!.name} page
              </Link>
            </>
          )}
        </p>
      </div>
      <JobSearchToolbar taxonomy={taxonomy} cities={places.cities} activeCount={activeCount(state)} />
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-lg border bg-card p-4">
            <JobFilterPanel taxonomy={taxonomy} cities={places.cities} idPrefix="d" />
          </div>
        </aside>
        <section aria-label="Results" className="flex min-w-0 flex-col gap-3">
          <p className="rounded-lg border bg-brand-soft p-4 text-[15px] text-heading">
            Get these jobs in your dashboard. Matching requirements are sent to approved teachers automatically.{" "}
            <Link href={siteConfig.registerPath} className="font-semibold">
              Join as a teacher
            </Link>
          </p>
          {result.data.length > 0 ? (
            <>
              <ul className="flex flex-col gap-3">
                {result.data.map((j) => (
                  <li key={j.id}>
                    <JobCard job={j} headingLevel="h2" />
                  </li>
                ))}
              </ul>
              <JobSearchPagination page={page} lastPage={result.meta.last_page} />
            </>
          ) : (
            <EmptyState title="No jobs in your area right now?" text="Try a nearby city, remove a filter, or include online jobs. New requirements come in every day.">
              <Link href={siteConfig.registerPath} className={buttonVariants()}>
                Create a free profile
              </Link>
              <Link href="/tutor-jobs" className={buttonVariants({ variant: "outline" })}>
                All tutor jobs
              </Link>
            </EmptyState>
          )}
        </section>
      </div>
    </div>
  );
}
