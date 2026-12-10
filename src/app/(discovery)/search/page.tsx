import type { Metadata } from "next";
import Link from "next/link";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";
import { EmptyState } from "@/components/content/empty-state";
import { ActiveFilterChips, type ActiveChip } from "@/components/filters/active-filter-chips";
import { FilterSheet } from "@/components/filters/filter-sheet";
import { SearchPagination } from "@/components/filters/search-pagination";
import { SortSelect } from "@/components/filters/sort-select";
import { TeacherFilterPanel } from "@/components/filters/teacher-filter-panel";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { TeacherListSkeleton } from "@/components/teacher/teacher-card-skeleton";
import { TeacherList } from "@/components/teacher/teacher-list";
import { buttonVariants } from "@/components/ui/button";
import { getLocationNames, getTaxonomy } from "@/lib/api/taxonomy";
import { getTeachers } from "@/lib/api/teachers";
import { activeFilterCount, loadTeacherSearch, toTeacherFilters, type TeacherSearchState } from "@/lib/search/teacher-params";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { tutorCount, modeLabel } from "@/lib/utils/format";
import type { Taxonomy } from "@/types/taxonomy";

// Filtered search is never indexed: noindex,follow, no canonical, not in the sitemap, not blocked in robots.
export const metadata: Metadata = buildMetadata({
  title: "Search tutors",
  description: "Filter tutors by class, subject, board, area, mode and fees.",
  path: "/search",
  indexable: false,
});

const PER_PAGE = 20;

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <Container className="flex flex-col gap-5 py-6 md:py-8">
      <Breadcrumbs
        items={[
          { label: "Home", path: "/" },
          { label: "Tutors", path: "/tutors" },
          { label: "Search", path: "/search" },
        ]}
      />
      <Suspense fallback={<SearchFallback />}>
        <NuqsAdapter>
          <SearchResults searchParams={searchParams} />
        </NuqsAdapter>
      </Suspense>
    </Container>
  );
}

function SearchFallback() {
  return (
    <div className="flex flex-col gap-4">
      <div className="h-9 w-2/3 animate-pulse rounded bg-chip" aria-hidden="true" />
      <TeacherListSkeleton />
    </div>
  );
}

async function SearchResults({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const state = await loadTeacherSearch(searchParams);
  const page = state.page && state.page > 0 ? state.page : 1;
  const [result, taxonomy, places] = await Promise.all([
    getTeachers(toTeacherFilters(state), page, PER_PAGE),
    getTaxonomy(),
    getLocationNames(),
  ]);
  const chips = buildChips(state, taxonomy, places);
  const count = activeFilterCount(state);
  const cityStateId = places.cities.find((c) => c.slug === state.city)?.state_id;
  const inferredState = taxonomy.states.find((s) => s.id === cityStateId)?.slug ?? null;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-[26px] leading-tight md:text-[36px]">{searchHeading(state, taxonomy, places)}</h1>
        <p className="text-muted-foreground" aria-live="polite">
          {result.meta.total === 0 ? "No tutors match your filters" : `${tutorCount(result.meta.total)} match your filters`}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterSheet taxonomy={taxonomy} activeCount={count} inferredState={inferredState} />
        <SortSelect />
      </div>
      <ActiveFilterChips chips={chips} />

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-lg border bg-card p-4">
            <TeacherFilterPanel taxonomy={taxonomy} idPrefix="d" inferredState={inferredState} />
          </div>
        </aside>
        <section aria-label="Results" className="min-w-0">
          {result.data.length > 0 ? (
            <>
              <TeacherList teachers={result.data} boards={taxonomy.boards} />
              <SearchPagination page={page} lastPage={result.meta.last_page} />
            </>
          ) : (
            <EmptyState
              title="No tutors match all of these filters"
              text="Try removing a filter, widening the area or switching to online classes. You can also post your requirement and we'll send it to tutors who match."
            >
              <Link href="/post-requirement" className={buttonVariants()}>
                Post your requirement
              </Link>
              <Link href="/tutors" className={buttonVariants({ variant: "outline" })}>
                Browse all tutors
              </Link>
            </EmptyState>
          )}
        </section>
      </div>
    </div>
  );
}

type Places = Awaited<ReturnType<typeof getLocationNames>>;

function names(state: TeacherSearchState, t: Taxonomy, p: Places) {
  return {
    level: t.levels.find((x) => x.slug === state.level)?.name,
    subject: t.subjects.find((x) => x.slug === state.subject)?.name,
    spec: t.specializations.find((x) => x.slug === state.specialization)?.name,
    state: t.states.find((x) => x.slug === state.state)?.name,
    city: p.cities.find((x) => x.slug === state.city)?.name,
    locality: p.localities.find((x) => x.slug === state.locality)?.name,
  };
}

function searchHeading(state: TeacherSearchState, t: Taxonomy, p: Places): string {
  const n = names(state, t, p);
  const what = n.spec ?? n.subject ?? (state.q ? `“${state.q}”` : null);
  const where = [n.locality, n.city ?? state.area ?? n.state].filter(Boolean).join(", ");
  return [what ? `${what} tutors` : "Tutors", n.level ? `for ${n.level}` : null, where ? `in ${where}` : null].filter(Boolean).join(" ");
}

function buildChips(state: TeacherSearchState, t: Taxonomy, p: Places): ActiveChip[] {
  const n = names(state, t, p);
  const chips: ActiveChip[] = [];
  if (state.q) chips.push({ key: "q", label: `“${state.q}”` });
  if (state.area) chips.push({ key: "area", label: state.area });
  if (state.level) chips.push({ key: "level", label: n.level ?? state.level });
  if (state.subject) chips.push({ key: "subject", label: n.subject ?? state.subject });
  if (state.specialization) chips.push({ key: "specialization", label: n.spec ?? state.specialization });
  if (state.state) chips.push({ key: "state", label: n.state ?? state.state });
  if (state.city) chips.push({ key: "city", label: n.city ?? state.city });
  if (state.locality) chips.push({ key: "locality", label: n.locality ?? state.locality });
  for (const b of state.boards ?? []) chips.push({ key: "boards", value: b, label: t.boards.find((x) => x.slug === b)?.name ?? b });
  for (const m of state.modes ?? []) chips.push({ key: "modes", value: m, label: modeLabel[m] });
  if (state.min_experience) chips.push({ key: "min_experience", label: `${state.min_experience}+ yrs` });
  if (state.fee_min != null) chips.push({ key: "fee_min", label: `Min ₹${state.fee_min}` });
  if (state.fee_max != null) chips.push({ key: "fee_max", label: `Max ₹${state.fee_max}` });
  if (state.gender) chips.push({ key: "gender", label: state.gender === "female" ? "Female" : state.gender === "male" ? "Male" : "Other" });
  if (state.language) chips.push({ key: "language", label: t.languages.find((x) => x.slug === state.language)?.name ?? state.language });
  if (state.verified) chips.push({ key: "verified", label: "Verified only" });
  return chips;
}
