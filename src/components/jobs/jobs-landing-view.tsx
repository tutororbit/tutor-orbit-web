import { Search } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { CtaBand } from "@/components/content/cta-band";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { LinkGroup } from "@/components/content/link-groups";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { TeacherListSkeleton } from "@/components/teacher/teacher-card-skeleton";
import { buttonVariants } from "@/components/ui/button";
import { Input, Label, NativeSelect } from "@/components/ui/input";
import { siteConfig } from "@/lib/site-config";
import { coins, formatDate, plural } from "@/lib/utils/format";
import type { JobsLandingPage } from "@/types/job";
import type { Level } from "@/types/taxonomy";
import { JobsList } from "./jobs-list";

type Props = {
  page: JobsLandingPage;
  levels: Level[];
  welcomeCoins: number | null;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** Template for /tutor-jobs and /tutor-jobs/[subject]/in/[city]. Audience: teachers. */
export function JobsLandingView({ page, levels, welcomeCoins, searchParams }: Props) {
  return (
    <>
      <section className="border-b bg-surface">
        <Container className="flex flex-col gap-4 py-7 md:py-12">
          <Breadcrumbs items={page.breadcrumbs} />
          <h1 className="text-[30px] leading-[1.1] md:text-[46px]">{page.h1}</h1>
          <p className="max-w-[680px] text-base leading-normal text-muted-foreground md:text-lg">{page.subtitle}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-text-2">
            <li>{plural(page.open_count, "open job")}</li>
            <li>{page.week_count} posted this week</li>
          </ul>
          <div className="flex flex-wrap gap-2.5">
            <Link href={siteConfig.registerPath} className={buttonVariants()}>
              Join as a teacher{welcomeCoins ? `, get ${coins(welcomeCoins, "[N]")} coins` : ""}
            </Link>
            <Link href={siteConfig.loginPath} className={buttonVariants({ variant: "outline" })}>
              Teacher login
            </Link>
          </div>
          <form
            role="search"
            action="/tutor-jobs/search"
            method="get"
            className="flex w-full max-w-[760px] flex-col gap-3 rounded-lg border bg-card p-4 shadow-card md:flex-row md:items-end"
          >
            {page.filters.subject && <input type="hidden" name="subject" value={page.filters.subject} />}
            {page.filters.city && <input type="hidden" name="city" value={page.filters.city} />}
            {!page.filters.subject && (
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <Label htmlFor="jl-q">Subject you teach</Label>
                <Input id="jl-q" name="q" placeholder="e.g. Maths" />
              </div>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <Label htmlFor="jl-level">Class</Label>
              <NativeSelect id="jl-level" name="level" defaultValue="">
                <option value="">Any class</option>
                {levels.map((l) => (
                  <option key={l.id} value={l.slug}>
                    {l.name}
                  </option>
                ))}
              </NativeSelect>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <Label htmlFor="jl-area">Area</Label>
              <Input id="jl-area" name="area" placeholder="e.g. Kukatpally" />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand px-6 font-semibold text-brand-fg hover:bg-link-hover md:h-[46px] md:min-h-0"
            >
              <Search className="size-[18px]" aria-hidden="true" />
              Search jobs
            </button>
          </form>
        </Container>
      </section>

      <Container className="flex flex-col gap-12 py-10 md:py-14">
        <section>
          <h2 className="text-[22px] md:text-[28px]">{page.intro_title}</h2>
          <div className="mt-3 flex max-w-prose flex-col gap-3 leading-[1.65] text-text-2">
            {page.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <Suspense fallback={<TeacherListSkeleton />}>
          <JobsList page={page} searchParams={searchParams} />
        </Suspense>

        {page.tips.length > 0 && (
          <section>
            <h2 className="text-[22px] md:text-[28px]">How to get more tuition jobs</h2>
            <div className="mt-3 flex max-w-prose flex-col gap-3 leading-[1.65] text-text-2">
              {page.tips.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {page.fee_note && (
          <section>
            <h2 className="text-[22px] md:text-[28px]">What tutors charge here</h2>
            <p className="mt-3 max-w-prose leading-[1.65] text-text-2">{page.fee_note}</p>
          </section>
        )}

        {page.faqs.length > 0 && (
          <section className="max-w-[800px]">
            <h2 className="mb-4 text-[22px] md:text-[28px]">Questions from teachers</h2>
            <FaqAccordion items={page.faqs} />
          </section>
        )}

        {page.link_groups_bottom.length > 0 && (
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {page.link_groups_bottom.map((g) => (
              <LinkGroup key={g.title} group={g} headingLevel="h3" />
            ))}
          </div>
        )}

        <CtaBand
          tone="dark"
          title="Get matching jobs in your dashboard"
          text="Approved teachers get matching requirements sent to them automatically."
          action={{ label: "Join as a teacher", path: siteConfig.registerPath }}
        />
        <p className="text-[13px] text-muted-foreground">Page last updated {formatDate(page.updated_at)}</p>
      </Container>
    </>
  );
}
