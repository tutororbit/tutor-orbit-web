import { Search } from "lucide-react";
import Link from "next/link";
import type { Level } from "@/types/taxonomy";
import type { SiteLink } from "@/types/site";
import { HeroSearchTabs } from "./hero-search-tabs";

type HeroSearchProps = {
  levels: Level[];
  popularLinks: SiteLink[];
  popularJobLinks: SiteLink[];
};

const fieldClass =
  "h-[46px] w-full rounded-md border border-input bg-background px-3 text-[15px] text-foreground focus-visible:outline-2 focus-visible:outline-brand";
const labelClass = "text-[13px] font-semibold text-text-2";

/**
 * Plain GET form to /search: works without JS and produces no crawlable filter links.
 * Param names (q, level, area) are provisional until the search page defines its contract.
 */
export function HeroSearch({ levels, popularLinks, popularJobLinks }: HeroSearchProps) {
  return (
    <section className="border-b bg-surface">
      <div className="mx-auto flex max-w-[880px] flex-col gap-3.5 px-4 py-7 md:items-center md:gap-5 md:px-6 md:pt-[72px] md:pb-16 md:text-center">
        <p className="hidden text-sm font-semibold tracking-[0.06em] text-brand uppercase md:block">
          Home tuition and online tutors across India
        </p>
        <h1 className="text-[31px] leading-[1.12] md:text-[52px] md:leading-[1.08]">
          Find the right tutor near you, for any class or subject
        </h1>
        <p className="max-w-[620px] text-base leading-normal text-muted-foreground md:text-lg">
          Search by class, subject and area. Read real profiles, then send an enquiry. The teacher replies to you
          directly. No sign-up needed.
        </p>

        <HeroSearchTabs
          tutors={
        <form
          role="search"
          action="/search"
          method="get"
          className="flex w-full flex-col gap-3 rounded-lg border bg-card p-4 text-left shadow-card md:flex-row md:flex-wrap md:items-end md:p-[18px]"
        >
          <div className="flex min-w-0 flex-col gap-1.5 md:flex-[1_1_200px]">
            <label className={labelClass} htmlFor="home-q">
              Subject or exam
            </label>
            <input id="home-q" name="q" className={fieldClass} placeholder="e.g. Maths, JEE, Spoken English" />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5 md:flex-[1_1_160px]">
            <label className={labelClass} htmlFor="home-level">
              Class or level
            </label>
            <select id="home-level" name="level" className={fieldClass} defaultValue="">
              <option value="">Any class</option>
              {levels.map((level) => (
                <option key={level.id} value={level.slug}>
                  {level.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex min-w-0 flex-col gap-1.5 md:flex-[1_1_180px]">
            <label className={labelClass} htmlFor="home-area">
              City or area
            </label>
            <input id="home-area" name="area" className={fieldClass} placeholder="e.g. Kukatpally" />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand px-[22px] text-base font-semibold text-brand-fg hover:bg-link-hover md:h-[46px] md:min-h-0 md:text-[15px]"
          >
            <Search className="size-[18px]" aria-hidden="true" />
            Search tutors
          </button>
        </form>
          }
          jobs={
            <>
        <form
          role="search"
          action="/tutor-jobs/search"
          method="get"
          className="flex w-full flex-col gap-3 rounded-lg border bg-card p-4 text-left shadow-card md:flex-row md:flex-wrap md:items-end md:p-[18px]"
        >
          <div className="flex min-w-0 flex-col gap-1.5 md:flex-[1_1_200px]">
            <label className={labelClass} htmlFor="home-jq">
              Subject you teach
            </label>
            <input id="home-jq" name="q" className={fieldClass} placeholder="e.g. Maths, Spoken English" />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5 md:flex-[1_1_160px]">
            <label className={labelClass} htmlFor="home-jlevel">
              Class or level
            </label>
            <select id="home-jlevel" name="level" className={fieldClass} defaultValue="">
              <option value="">Any class</option>
              {levels.map((level) => (
                <option key={level.id} value={level.slug}>
                  {level.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex min-w-0 flex-col gap-1.5 md:flex-[1_1_180px]">
            <label className={labelClass} htmlFor="home-jarea">
              City or area
            </label>
            <input id="home-jarea" name="area" className={fieldClass} placeholder="e.g. Kukatpally" />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand px-[22px] text-base font-semibold text-brand-fg hover:bg-link-hover md:h-[46px] md:min-h-0 md:text-[15px]"
          >
            <Search className="size-[18px]" aria-hidden="true" />
            Search jobs
          </button>
        </form>
              <p className="text-sm text-muted-foreground">For teachers. Browsing is free; unlock a student&apos;s contact with coins.</p>
            </>
          }
          tutorLinks={<PopularLinks links={popularLinks} />}
          jobLinks={<PopularLinks links={popularJobLinks} />}
        />

      </div>
    </section>
  );
}

function PopularLinks({ links }: { links: SiteLink[] }) {
  return (
    <>
        {links.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 md:justify-center">
            <span className="mr-1 hidden text-sm text-muted-foreground md:inline">Popular:</span>
            {links.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="inline-flex min-h-9 items-center rounded-full bg-brand-soft px-3.5 text-sm font-medium text-brand"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
    </>
  );
}
