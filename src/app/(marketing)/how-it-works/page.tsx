import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/content/cta-band";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { NumberedSteps } from "@/components/content/numbered-steps";
import { PageHeader } from "@/components/content/page-header";
import { Container } from "@/components/layout/container";
import { getPublicCoinSettings, getSiteFaqs } from "@/lib/api/site";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { coins } from "@/lib/utils/format";

export const metadata: Metadata = buildMetadata({
  title: "How Tutor Orbit Works",
  description: "How parents find a tutor on Tutor Orbit, how enquiries are checked and shared with up to 5 teachers, and how teachers get students.",
  path: "/how-it-works",
  indexable: true,
});

export default async function HowItWorksPage() {
  const [faqs, cs] = await Promise.all([getSiteFaqs(), getPublicCoinSettings()]);
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", path: "/" },
          { label: "How Tutor Orbit works", path: "/how-it-works" },
        ]}
        title="How Tutor Orbit works"
        intro="For parents and students, and for teachers."
      >
        <nav aria-label="On this page" className="flex flex-wrap gap-2">
          <a href="#students" className="inline-flex min-h-10 items-center rounded-full bg-brand px-4 text-sm font-semibold text-brand-fg hover:no-underline">
            For parents and students
          </a>
          <a href="#teachers" className="inline-flex min-h-10 items-center rounded-full border bg-background px-4 text-sm font-semibold text-foreground hover:no-underline">
            For teachers
          </a>
        </nav>
      </PageHeader>
      <Container className="flex flex-col gap-12 py-10 md:py-14">
        <section id="students" className="scroll-mt-20">
          <h2 className="mb-4 text-[22px] md:text-[28px]">Finding a tutor</h2>
          <NumberedSteps
            steps={[
              { title: "Search", text: "Pick a class, subject and area. Filter by fees, board, mode or experience." },
              { title: "Send an enquiry", text: "Tell us what you need and verify your mobile with a one-time code. No account needed." },
              { title: "We check and share", text: "Our team checks it, then sends it to the teacher you chose and up to 4 other matching teachers." },
              { title: "Teachers call you", text: "Talk to them, ask for a demo class, and decide." },
            ]}
          />
        </section>
        <div className="grid gap-8 md:grid-cols-2">
          <section>
            <h2 className="text-[22px]">What it costs you</h2>
            <p className="mt-3 leading-[1.65] text-text-2">Searching and sending enquiries is [free for students and parents — confirm].</p>
            <p className="mt-3 leading-[1.65] text-text-2">Fees for classes are agreed directly between you and the teacher.</p>
          </section>
          <section>
            <h2 className="text-[22px]">Your privacy</h2>
            <p className="mt-3 leading-[1.65] text-text-2">
              Your number is never shown on the site. At most 5 teachers who match your requirement can see it. <Link href="/privacy-policy">Privacy policy</Link>.
            </p>
          </section>
        </div>
        <section id="teachers" className="scroll-mt-20">
          <h2 className="mb-4 text-[22px] md:text-[28px]">Getting students as a teacher</h2>
          <NumberedSteps
            steps={[
              { title: "Sign up and verify", text: "Mobile and email, then a step-by-step profile." },
              { title: "Get approved", text: "Our team checks your documents before your profile goes live." },
              { title: "Receive enquiries", text: "Students who pick you, and matching requirements near you." },
              { title: "Unlock and call", text: `Use coins to see the contact: ${coins(cs.direct_unlock_cost, "[DIRECT]")} for enquiries sent to you, ${coins(cs.shared_unlock_cost, "[SHARED]")} for matching leads. Up to 5 teachers per enquiry.` },
            ]}
          />
        </section>
        <section className="max-w-[800px]">
          <h2 className="mb-4 text-[22px] md:text-[28px]">Common questions</h2>
          <FaqAccordion items={[...faqs.students.slice(0, 3), faqs.privacy[0]!]} />
        </section>
        <CtaBand title="Ready to find a tutor?" text="Search by class, subject and area." action={{ label: "Find tutors", path: "/tutors" }} />
      </Container>
    </>
  );
}
