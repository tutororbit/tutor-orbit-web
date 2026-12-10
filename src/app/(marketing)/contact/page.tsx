import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHeader } from "@/components/content/page-header";
import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/layout/container";
import { buildMetadata } from "@/lib/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description: "Questions, feedback or a problem with a teacher or enquiry? Write to the Tutor Orbit team.",
  path: "/contact",
  indexable: true,
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Contact us", path: "/contact" },
        ]}
        title="Contact us"
        intro="Questions, feedback or a problem with a teacher or enquiry? Write to us."
      />
      <Container className="grid gap-8 py-10 lg:grid-cols-[1fr_340px]">
        <div className="rounded-lg border p-4 md:p-6">
          <Suspense>
            <ContactForm />
          </Suspense>
        </div>
        <aside className="flex flex-col gap-5">
          <section className="rounded-lg border bg-surface p-5">
            <h2 className="text-lg">Other ways to reach us</h2>
            <p className="mt-2 text-[15px] text-text-2">Email: support@example.com</p>
            <p className="text-[15px] text-text-2">Hours: [Mon–Sat, 10 am–6 pm]</p>
            <p className="mt-2 text-[15px] text-text-2">Teachers: quote your username (e.g. TO10482).</p>
          </section>
          <section className="rounded-lg border border-dashed p-5">
            <h2 className="text-lg">Grievance officer</h2>
            <p className="mt-2 text-[15px] text-text-2">[Name], [email]</p>
            <p className="mt-2 text-[13px] font-semibold text-destructive">DRAFT – needs legal review. Required details depend on IT Rules / DPDP; confirm with your lawyer.</p>
          </section>
          <section className="rounded-lg border p-5">
            <h2 className="text-lg">Quick answers</h2>
            <ul className="mt-2 flex flex-col gap-1.5 text-[15px]">
              <li><Link href="/how-it-works">How enquiries work</Link></li>
              <li><Link href="/for-teachers">How coins work</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </section>
        </aside>
      </Container>
    </>
  );
}
