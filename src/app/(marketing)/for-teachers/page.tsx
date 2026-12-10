import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/content/cta-band";
import { FaqAccordion } from "@/components/content/faq-accordion";
import { NumberedSteps } from "@/components/content/numbered-steps";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { getPublicCoinSettings, getSiteFaqs } from "@/lib/api/site";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { siteConfig } from "@/lib/site-config";
import { coins } from "@/lib/utils/format";

export const metadata: Metadata = buildMetadata({
  title: "Get Tuition Students Near You – Join as a Teacher",
  description: "Create a free teacher profile, list your subjects and areas, and get enquiries from parents and students near you. Contacts unlock with coins.",
  path: "/for-teachers",
  indexable: true,
});

export default async function ForTeachersPage() {
  const [cs, faqs] = await Promise.all([getPublicCoinSettings(), getSiteFaqs()]);
  const welcome = coins(cs.welcome_coins, "[N]");
  return (
    <>
      <section className="border-b bg-surface">
        <Container className="flex flex-col gap-4 py-8 md:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", path: "/" },
              { label: "For teachers", path: "/for-teachers" },
            ]}
          />
          <h1 className="text-[30px] leading-tight md:text-[46px]">Get tuition students near you</h1>
          <p className="max-w-[680px] text-base leading-normal text-muted-foreground md:text-lg">
            Create a free profile, list the subjects and areas you teach, and receive enquiries from parents and students. New teachers get {welcome} welcome coins.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link href={siteConfig.registerPath} className={buttonVariants({ size: "lg" })}>
              Create your free profile
            </Link>
            <Link href="/tutor-jobs" className={buttonVariants({ size: "lg", variant: "outline" })}>
              Browse tutor jobs
            </Link>
          </div>
        </Container>
      </section>
      <Container className="flex flex-col gap-12 py-10 md:py-14">
        <section>
          <h2 className="mb-4 text-[22px] md:text-[28px]">How it works for teachers</h2>
          <NumberedSteps
            steps={[
              { title: "Sign up and verify", text: "Mobile and email, then a step-by-step profile." },
              { title: "Get approved", text: "We check your documents. It usually takes [N] days." },
              { title: "Receive enquiries", text: "Students who pick you, and matching requirements near you." },
              { title: "Unlock and call", text: "Use coins to see the contact. Up to 5 teachers per enquiry." },
            ]}
          />
        </section>
        <section>
          <h2 className="mb-4 text-[22px] md:text-[28px]">How coins work</h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {[
              [welcome, "Welcome coins", "Added once your mobile and email are verified. Free coins expire after a set number of days and are used first."],
              [coins(cs.direct_unlock_cost, "[DIRECT]"), "Enquiry sent to you", "Coins to unlock when a student chose you."],
              [coins(cs.shared_unlock_cost, "[SHARED]"), "Matching lead", "Coins to unlock a requirement that matches your subjects and area."],
            ].map(([n, title, text]) => (
              <li key={title} className="rounded-lg border p-5">
                <p className="font-heading text-[28px] font-bold text-brand">{n}</p>
                <h3 className="text-lg">{title}</h3>
                <p className="mt-1 text-[15px] text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[15px] text-text-2">
            Coin packs start at ₹[PRICE]. Purchased coins never expire. See the <Link href="/refund-policy">refund and coins policy</Link>.
          </p>
        </section>
        <section>
          <h2 className="text-[22px] md:text-[28px]">What you get</h2>
          <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-6 text-text-2">
            <li>A public profile page for your subjects, classes and areas</li>
            <li>Enquiries in your dashboard, with SMS and email alerts</li>
            <li>Your phone and email stay private until you choose to call</li>
            <li>Verified badge after document review</li>
          </ul>
        </section>
        <section className="max-w-[800px]">
          <h2 className="mb-4 text-[22px] md:text-[28px]">Questions from teachers</h2>
          <FaqAccordion items={[...faqs.teachers, faqs.coins[1]!]} />
        </section>
        <CtaBand tone="dark" title="Start getting students" text={`Free profile, ${welcome} welcome coins.`} action={{ label: "Create your free profile", path: siteConfig.registerPath }} />
      </Container>
    </>
  );
}
