import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { StepHeader } from "@/components/auth/step-header";
import { DocumentsForm } from "@/components/profile/documents-form";
import { ExperienceForm } from "@/components/profile/experience-form";
import { FeesBioForm } from "@/components/profile/fees-bio-form";
import { ReviewSubmit } from "@/components/profile/review-submit";
import { SubjectsForm } from "@/components/profile/subjects-form";
import { getMyAccount, getMyProfileDraft } from "@/lib/api/dashboard";
import { getLocationNames, getTaxonomy } from "@/lib/api/taxonomy";
import { buildReviewRows } from "@/lib/profile/review-rows";

const STEPS = ["subjects", "experience", "fees", "documents", "review"] as const;
type StepSlug = (typeof STEPS)[number];
const TITLES: Record<StepSlug, string> = {
  subjects: "What and where do you teach?",
  experience: "Your experience",
  fees: "Fees, timings and bio",
  documents: "Photo and documents",
  review: "Check and submit",
};

export const metadata: Metadata = { title: "Join as a teacher", robots: { index: false, follow: true } };

export function generateStaticParams() {
  return STEPS.map((step) => ({ step }));
}

export default async function RegisterStepPage({ params }: PageProps<"/account/register/[step]">) {
  const { step } = await params;
  if (!(STEPS as readonly string[]).includes(step)) notFound();
  const s = step as StepSlug;
  const index = STEPS.indexOf(s);
  return (
    <AuthCard wide title={TITLES[s]} intro={<StepHeader step={index + 2} />}>
      <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-chip" aria-hidden="true" />}>
        <StepBody step={s} />
      </Suspense>
    </AuthCard>
  );
}

async function StepBody({ step }: { step: StepSlug }) {
  const [draft, account, taxonomy, places] = await Promise.all([getMyProfileDraft(), getMyAccount(), getTaxonomy(), getLocationNames()]);
  const i = STEPS.indexOf(step);
  const href = (x: string) => `/account/register/${x}`;
  const props = { draft, taxonomy, nextHref: href(STEPS[i + 1] ?? "review"), backHref: i > 0 ? href(STEPS[i - 1]!) : undefined };
  switch (step) {
    case "subjects":
      return <SubjectsForm {...props} />;
    case "experience":
      return <ExperienceForm {...props} />;
    case "fees":
      return <FeesBioForm {...props} />;
    case "documents":
      return <DocumentsForm {...props} />;
    case "review":
      return <ReviewSubmit rows={buildReviewRows(draft, account, taxonomy, places, (sec) => href(sec))} backHref={href("documents")} />;
  }
}
