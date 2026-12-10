import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { EmptyState } from "@/components/content/empty-state";
import { PaginationLinks } from "@/components/layout/pagination-links";
import { buttonVariants } from "@/components/ui/button";
import { getJobs } from "@/lib/api/jobs";
import { siteConfig } from "@/lib/site-config";
import { parsePageParam } from "@/lib/utils/page-param";
import type { JobsLandingPage } from "@/types/job";
import { JobCard } from "./job-card";

const PER_PAGE = 10;

/** Jobs list on an indexable jobs landing. Reads ?page (runtime data), so it renders inside <Suspense>. */
export async function JobsList({ page, searchParams }: { page: JobsLandingPage; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const pageNum = parsePageParam((await searchParams).page);
  if (pageNum === "redirect") permanentRedirect(page.path);
  if (pageNum == null) notFound();
  const result = await getJobs(page.filters, pageNum, PER_PAGE);
  if (pageNum > result.meta.last_page && result.meta.total > 0) notFound();

  return (
    <section aria-labelledby="jobs-title" className="flex flex-col gap-4">
      <h2 id="jobs-title" className="text-[22px] md:text-[28px]">
        {page.list_title}
        {pageNum > 1 && <span className="font-sans text-base font-normal text-muted-foreground"> · page {pageNum}</span>}
      </h2>
      {result.data.length > 0 ? (
        <>
          <ul className="flex flex-col gap-3">
            {result.data.map((j) => (
              <li key={j.id}>
                <JobCard job={j} />
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">
            Student names and phone numbers are never shown here. They&apos;re visible only to the teachers who unlock, up to 5.
          </p>
          <PaginationLinks basePath={page.path} page={pageNum} lastPage={result.meta.last_page} />
        </>
      ) : (
        <EmptyState
          title="No open jobs here right now"
          text="New requirements come in every day. Create a free profile and matching jobs will be sent to your dashboard."
        >
          <Link href={siteConfig.registerPath} className={buttonVariants()}>
            Join as a teacher
          </Link>
          <Link href="/tutor-jobs" className={buttonVariants({ variant: "outline" })}>
            All tutor jobs
          </Link>
        </EmptyState>
      )}
    </section>
  );
}
