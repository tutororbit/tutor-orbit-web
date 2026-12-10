import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/content/cta-band";
import { NumberedSteps } from "@/components/content/numbered-steps";
import { PageHeader } from "@/components/content/page-header";
import { Container } from "@/components/layout/container";
import { buildMetadata } from "@/lib/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
  title: "About Tutor Orbit",
  description: "Why we built Tutor Orbit, how we check every teacher, and who runs it.",
  path: "/about",
  indexable: true,
});

// Founder copy, team and company details are placeholders for Koti to fill in. Don't invent them.
export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", path: "/" },
          { label: "About Tutor Orbit", path: "/about" },
        ]}
        title="About Tutor Orbit"
        intro="[One-line mission in your words, e.g. helping parents find a good local tutor without the guesswork.]"
      />
      <Container className="flex flex-col gap-12 py-10 md:py-14">
        <section className="max-w-[760px]">
          <h2 className="text-[22px] md:text-[28px]">Why we started</h2>
          <p className="mt-3 leading-[1.65] text-text-2">[Founder story: the problem you saw finding tutors in your city. Real, specific, short.]</p>
          <p className="mt-3 leading-[1.65] text-text-2">[What makes this different: checked profiles, private numbers, shared leads capped at 5.]</p>
        </section>
        <section>
          <h2 className="mb-4 text-[22px] md:text-[28px]">How we check teachers</h2>
          <NumberedSteps
            steps={[
              { title: "Mobile and email verified", text: "Every teacher confirms both before building a profile." },
              { title: "Documents reviewed", text: "Our team checks ID and certificates. Documents are never shown publicly." },
              { title: "Profile approved", text: "Only approved, complete profiles appear in search." },
            ]}
          />
        </section>
        <section>
          <h2 className="mb-4 text-[22px] md:text-[28px]">Who&apos;s behind it</h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <li key={i} className="flex items-center gap-3 rounded-lg border p-4">
                <span className="grid size-14 place-items-center rounded-xl bg-chip text-sm text-muted-foreground" aria-hidden="true">
                  Photo
                </span>
                <span>
                  <strong className="block">[Name]</strong>
                  <span className="text-sm text-muted-foreground">[Role]</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="max-w-[760px]">
          <h2 className="text-[22px] md:text-[28px]">Company details</h2>
          <p className="mt-3 text-text-2">
            [Registered business name] · [Registered address] · [GSTIN if applicable] · <Link href="/contact">Contact us</Link>
          </p>
        </section>
        <CtaBand title="Looking for a tutor?" text="Search by class, subject and area." action={{ label: "Find tutors", path: "/tutors" }} />
      </Container>
    </>
  );
}
