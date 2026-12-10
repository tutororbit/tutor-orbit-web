import type { Metadata } from "next";
import { CityGrid } from "@/components/home/city-grid";
import { HeroSearch } from "@/components/home/hero-search";
import { HomeFaq, type FaqItem } from "@/components/home/home-faq";
import { HowItWorksSteps } from "@/components/home/how-it-works-steps";
import { SubjectGrid } from "@/components/home/subject-grid";
import { TeacherCta } from "@/components/home/teacher-cta";
import { TrustPoints } from "@/components/home/trust-points";
import { JsonLd } from "@/components/seo/json-ld";
import { getHomePage } from "@/lib/api/site";
import { getTaxonomy } from "@/lib/api/taxonomy";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/jsonld";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Find Home and Online Tutors Near You",
    description:
      "Search home and online tutors in India by class, subject and area. Compare teacher profiles and send an enquiry. No sign-up needed.",
    path: "/",
    indexable: true,
  }),
};

// Copy reviewed against decisions on 2026-12-09: OTP at the end of the enquiry, max 5 teachers per enquiry.
const faq: FaqItem[] = [
  {
    question: "Do I need to create an account?",
    answer:
      "No. You can search and send enquiries without signing up. We only verify your mobile number with a one-time code when you send an enquiry.",
  },
  {
    question: "Will my phone number be public?",
    answer:
      "No. Your number is never shown on the site. Our team checks each enquiry first, then shares it with up to 5 teachers who match your class, subject and area.",
  },
  {
    question: "How are teachers verified?",
    answer:
      "Our team reviews every teacher profile before it appears in search. Teachers with a Verified badge have also had their documents checked by us.",
  },
  {
    question: "Who decides the fees?",
    answer:
      "Each teacher sets their own fees, and their profile shows a starting fee. You agree the final fee directly with the teacher.",
  },
];

export default async function HomePage() {
  const [home, taxonomy] = await Promise.all([getHomePage(), getTaxonomy()]);

  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <HeroSearch levels={taxonomy.levels} popularLinks={home.popular_links} popularJobLinks={home.popular_job_links} />
      <TrustPoints />
      <SubjectGrid subjects={home.subjects} />
      <CityGrid cities={home.cities} />
      <HowItWorksSteps />
      <TeacherCta />
      <HomeFaq items={faq} />
    </>
  );
}
