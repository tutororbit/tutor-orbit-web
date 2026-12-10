import type { Metadata } from "next";
import { CtaBand } from "@/components/content/cta-band";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { PageHeader } from "@/components/content/page-header";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteFaqs } from "@/lib/api/site";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { faqPageJsonLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description: "Answers for parents, students and teachers: enquiries, privacy, teacher checks, coins and payments.",
  path: "/faq",
  indexable: true,
});

const GROUPS = [
  { id: "students", title: "For parents and students" },
  { id: "teachers", title: "For teachers" },
  { id: "coins", title: "Coins and payments" },
  { id: "privacy", title: "Privacy and safety" },
] as const;

export default async function FaqPage() {
  const faqs = await getSiteFaqs();
  // Only answered questions go into structured data; placeholders stay out.
  const answered = GROUPS.flatMap((g) => faqs[g.id]).filter((f) => !f.answer.startsWith("["));
  return (
    <>
      {answered.length > 0 && <JsonLd data={faqPageJsonLd(answered)} />}
      <PageHeader
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Frequently asked questions", path: "/faq" },
        ]}
        title="Frequently asked questions"
        intro="Answers for parents, students and teachers."
      >
        <nav aria-label="FAQ sections" className="flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="inline-flex min-h-10 items-center rounded-full border bg-background px-3.5 text-sm font-medium text-foreground hover:no-underline">
              {g.title}
            </a>
          ))}
        </nav>
      </PageHeader>
      <Container className="flex flex-col gap-10 py-10 md:py-14">
        {GROUPS.map((g) => (
          <section key={g.id} id={g.id} className="max-w-[800px] scroll-mt-20">
            <h2 className="mb-4 text-[22px] md:text-[28px]">{g.title}</h2>
            <FaqAccordion items={faqs[g.id]} firstOpen={false} />
          </section>
        ))}
        <CtaBand title="Still have a question?" text="Write to us and we'll reply." action={{ label: "Contact us", path: "/contact" }} />
      </Container>
    </>
  );
}
