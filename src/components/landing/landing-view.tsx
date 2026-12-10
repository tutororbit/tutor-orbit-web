import { Suspense } from "react";
import { CtaBand } from "@/components/content/cta-band";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { LinkGroup } from "@/components/content/link-groups";
import { Container } from "@/components/layout/container";
import { TeacherListSkeleton } from "@/components/teacher/teacher-card-skeleton";
import { formatDate, inr, modeLabel } from "@/lib/utils/format";
import type { LandingPage } from "@/types/landing";
import { LandingHero } from "./landing-hero";
import { LandingTeachers } from "./landing-teachers";

type LandingViewProps = {
  page: LandingPage;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** One template for every tutors landing page (hub, state, city, locality, subject, combinations). */
export function LandingView({ page, searchParams }: LandingViewProps) {
  const s = page.stats;
  const showGlance = page.type === "subject_city" || page.type === "city" || page.type === "locality" || page.type === "subject_locality";

  return (
    <>
      <LandingHero page={page} />
      <Container className="flex flex-col gap-12 py-10 md:py-14">
        {page.intro.length > 0 && (
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_320px]">
            <section>
              <h2 className="text-[22px] md:text-[28px]">{page.intro_title}</h2>
              <div className="mt-3 flex max-w-prose flex-col gap-3 leading-[1.65] text-text-2">
                {page.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
            {showGlance && (
              <aside className="rounded-lg border bg-surface p-5" aria-labelledby="glance">
                <h2 id="glance" className="text-lg">
                  At a glance
                </h2>
                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                  <dt className="text-muted-foreground">Tutors</dt>
                  <dd className="font-semibold">{s.teacher_count}</dd>
                  {s.fee_min != null && (
                    <>
                      <dt className="text-muted-foreground">Fees</dt>
                      <dd className="font-semibold">
                        {inr(s.fee_min)}–{inr(s.fee_max)} per hour
                      </dd>
                    </>
                  )}
                  {s.home_count != null && (
                    <>
                      <dt className="text-muted-foreground">{modeLabel.home}</dt>
                      <dd className="font-semibold">{s.home_count} tutors</dd>
                    </>
                  )}
                  {s.online_count != null && (
                    <>
                      <dt className="text-muted-foreground">{modeLabel.online}</dt>
                      <dd className="font-semibold">{s.online_count} tutors</dd>
                    </>
                  )}
                </dl>
                <p className="mt-3 text-[13px] text-muted-foreground">From approved profiles on this page.</p>
              </aside>
            )}
          </div>
        )}

        {page.link_groups_top.map((g) => (
          <LinkGroup key={g.title} group={g} />
        ))}

        <Suspense fallback={<TeacherListSkeleton />}>
          <LandingTeachers page={page} searchParams={searchParams} />
        </Suspense>

        {page.how_to_choose.length > 0 && (
          <section>
            <h2 className="text-[22px] md:text-[28px]">How to choose a tutor</h2>
            <div className="mt-3 flex max-w-prose flex-col gap-3 leading-[1.65] text-text-2">
              {page.how_to_choose.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {page.faqs.length > 0 && (
          <section className="max-w-[800px]">
            <h2 className="mb-4 text-[22px] md:text-[28px]">Common questions</h2>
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

        <div className="grid gap-4 md:grid-cols-2">
          <CtaBand
            title="Didn't find the right tutor?"
            text="Post what you need. Matching tutors will contact you."
            action={{ label: "Post your requirement", path: "/post-requirement" }}
          />
          <CtaBand
            tone="dark"
            title="Are you a teacher?"
            text="Create a free profile and get enquiries from students near you."
            action={{ label: "Join as a teacher", path: "/account/register" }}
          />
        </div>
        <p className="text-[13px] text-muted-foreground">Page last updated {formatDate(page.updated_at)}</p>
      </Container>
    </>
  );
}
