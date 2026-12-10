import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { EmptyState } from "@/components/content/empty-state";
import { PaginationLinks } from "@/components/layout/pagination-links";
import { JsonLd } from "@/components/seo/json-ld";
import { TeacherList } from "@/components/teacher/teacher-list";
import { buttonVariants } from "@/components/ui/button";
import { getTaxonomy } from "@/lib/api/taxonomy";
import { getTeachers } from "@/lib/api/teachers";
import { itemListJsonLd } from "@/lib/seo/jsonld";
import { parsePageParam } from "@/lib/utils/page-param";
import type { LandingPage } from "@/types/landing";
import { QuickFilters } from "./quick-filters";

const PER_PAGE = 10;

/** Reads ?page (runtime data), so it renders inside <Suspense>. */
export async function LandingTeachers({ page, searchParams }: { page: LandingPage; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = (await searchParams).page;
  const pageNum = parsePageParam(raw);
  if (pageNum === "redirect") permanentRedirect(page.path);
  if (pageNum == null) notFound();

  const [result, taxonomy] = await Promise.all([getTeachers(page.filters, pageNum, PER_PAGE), getTaxonomy()]);
  if (pageNum > result.meta.last_page && result.meta.total > 0) notFound();

  return (
    <section aria-labelledby="list-title" className="flex flex-col gap-4">
      <h2 id="list-title" className="text-[22px] md:text-[28px]">
        {page.list_title}
        {pageNum > 1 && <span className="font-sans text-base font-normal text-muted-foreground"> · page {pageNum}</span>}
      </h2>
      <QuickFilters chips={page.quick_filters} />
      {result.data.length > 0 ? (
        <>
          <JsonLd data={itemListJsonLd(result.data, (pageNum - 1) * PER_PAGE + 1)} />
          <TeacherList teachers={result.data} boards={taxonomy.boards} />
          <PaginationLinks basePath={page.path} page={pageNum} lastPage={result.meta.last_page} />
        </>
      ) : (
        <EmptyState
          title="No tutors listed here yet"
          text="We're still adding teachers here. Post your requirement and we'll send it to tutors who cover your area, or try online tutors."
        >
          <Link href="/post-requirement" className={buttonVariants()}>
            Post your requirement
          </Link>
          <Link href="/search?modes=online" className={buttonVariants({ variant: "outline" })}>
            See online tutors
          </Link>
        </EmptyState>
      )}
    </section>
  );
}
