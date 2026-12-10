import { Search } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { Input, Label } from "@/components/ui/input";
import { inr, plural, tutorCount } from "@/lib/utils/format";
import type { LandingPage } from "@/types/landing";

/** Landing hero: breadcrumbs, H1, live stats and a GET form to /search (no crawlable filter links). */
export function LandingHero({ page }: { page: LandingPage }) {
  const s = page.stats;
  const stats = [
    `${tutorCount(s.teacher_count)} checked by our team`,
    (page.type === "hub" || page.type === "state" || page.type === "subject") && s.city_count ? plural(s.city_count, "city", "cities") : null,
    (page.type === "city" || page.type === "subject_city") && s.locality_count ? `${plural(s.locality_count, "locality", "localities")} covered` : null,
    s.fee_min != null ? `Fees from ${inr(s.fee_min)} per hour` : null,
  ].filter(Boolean) as string[];

  return (
    <section className="border-b bg-surface">
      <Container className="flex flex-col gap-4 py-7 md:py-12">
        <Breadcrumbs items={page.breadcrumbs} />
        <h1 className="text-[30px] leading-[1.1] md:text-[46px]">{page.h1}</h1>
        <p className="max-w-[680px] text-base leading-normal text-muted-foreground md:text-lg">{page.subtitle}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-text-2">
          {stats.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <form
          role="search"
          action="/search"
          method="get"
          className="flex w-full max-w-[880px] flex-col gap-3 rounded-lg border bg-card p-4 shadow-card md:flex-row md:items-end"
        >
          {page.filters.subject && <input type="hidden" name="subject" value={page.filters.subject} />}
          {page.filters.level && <input type="hidden" name="level" value={page.filters.level} />}
          {page.filters.city && <input type="hidden" name="city" value={page.filters.city} />}
          {page.filters.state && <input type="hidden" name="state" value={page.filters.state} />}
          {!page.filters.subject && (
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <Label htmlFor="lp-q">Subject or class</Label>
              <Input id="lp-q" name="q" placeholder="e.g. Maths, Class 10" />
            </div>
          )}
          {!page.filters.locality && (
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <Label htmlFor="lp-area">{page.filters.city ? "Area" : "Where"}</Label>
              <Input id="lp-area" name="area" placeholder={page.filters.city ? "e.g. Kukatpally" : "Area or city"} />
            </div>
          )}
          {page.filters.locality && <input type="hidden" name="locality" value={page.filters.locality} />}
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand px-6 font-semibold text-brand-fg hover:bg-link-hover md:h-[46px] md:min-h-0"
          >
            <Search className="size-[18px]" aria-hidden="true" />
            Show tutors
          </button>
        </form>
        <p className="text-sm text-muted-foreground">
          Can&apos;t decide? <Link href="/post-requirement">Post your requirement</Link> and let tutors contact you.
        </p>
      </Container>
    </section>
  );
}
