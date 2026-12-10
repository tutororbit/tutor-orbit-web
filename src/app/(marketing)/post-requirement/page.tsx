import type { Metadata } from "next";
import { PageHeader } from "@/components/content/page-header";
import { EnquiryFlow } from "@/components/enquiry/enquiry-flow";
import { Container } from "@/components/layout/container";
import { getLocationNames, getTaxonomy } from "@/lib/api/taxonomy";
import { buildMetadata } from "@/lib/seo/build-metadata";

export const metadata: Metadata = buildMetadata({
  title: "Post your tuition requirement",
  description:
    "Tell us the class, subject and area. We check your requirement and send it to up to 5 matching home or online tutors. No account needed.",
  path: "/post-requirement",
  indexable: true,
});

export default async function PostRequirementPage() {
  const [taxonomy, places] = await Promise.all([getTaxonomy(), getLocationNames()]);
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Post your requirement", path: "/post-requirement" },
        ]}
        title="Tell us what you need. Matching tutors will call you."
        intro="We check your requirement, then send it to up to 5 teachers who match your class, subject and area. No account needed."
      />
      <Container className="grid gap-8 py-8 lg:grid-cols-[1fr_320px]">
        <div className="rounded-lg border bg-card p-4 md:p-6">
          <EnquiryFlow
            teacher={null}
            options={{
              levels: taxonomy.levels,
              subjects: taxonomy.subjects,
              boards: taxonomy.boards,
              modes: ["home", "online", "teacher_place"],
              cities: places.cities,
            }}
            similarPath="/tutors"
          />
        </div>
        <aside className="flex flex-col gap-5">
          <section className="rounded-lg border bg-surface p-5">
            <h2 className="text-lg">What happens next</h2>
            <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-[15px] text-text-2">
              <li>Add your name and verify your mobile.</li>
              <li>Our team checks the requirement.</li>
              <li>Up to 5 matching teachers can call you.</li>
            </ol>
          </section>
          <section className="rounded-lg border bg-surface p-5">
            <h2 className="text-lg">Your privacy</h2>
            <p className="mt-2 text-[15px] leading-normal text-text-2">
              Your number is never shown on the site. Teachers see your class, subject and area; only up to 5 who unlock see your contact.
            </p>
          </section>
        </aside>
      </Container>
    </>
  );
}
