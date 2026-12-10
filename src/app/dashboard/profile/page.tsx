import type { Metadata } from "next";
import Link from "next/link";
import { DocumentsForm } from "@/components/profile/documents-form";
import { ExperienceForm } from "@/components/profile/experience-form";
import { FeesBioForm } from "@/components/profile/fees-bio-form";
import { ReviewSubmit } from "@/components/profile/review-submit";
import { SubjectsForm } from "@/components/profile/subjects-form";
import { getMyAccount, getMyProfileDraft } from "@/lib/api/dashboard";
import { getLocationNames, getTaxonomy } from "@/lib/api/taxonomy";
import { buildReviewRows } from "@/lib/profile/review-rows";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = { title: "My profile" };

const SECTIONS = [
  { id: "subjects", label: "Subjects and location" },
  { id: "experience", label: "Experience" },
  { id: "fees", label: "Fees and bio" },
  { id: "documents", label: "Photo and documents" },
  { id: "submit", label: "Submit changes" },
] as const;
type SectionId = (typeof SECTIONS)[number]["id"];

export default async function ProfileEditorPage({ searchParams }: PageProps<"/dashboard/profile">) {
  const raw = (await searchParams).section;
  const section: SectionId = SECTIONS.find((s) => s.id === raw)?.id ?? "subjects";
  const [draft, account, taxonomy, places] = await Promise.all([getMyProfileDraft(), getMyAccount(), getTaxonomy(), getLocationNames()]);
  const props = { draft, taxonomy, submitLabel: "Save changes" };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[28px] md:text-[34px]">My profile</h1>
        {account.public_path && <Link href={account.public_path}>View public profile</Link>}
      </div>
      <p className="text-[15px] text-muted-foreground">Edits are saved as a draft. Your live profile changes after our team reviews them.</p>
      <nav aria-label="Profile sections" className="flex gap-2 overflow-x-auto pb-1">
        {SECTIONS.map((s) => (
          <Link
            key={s.id}
            href={`/dashboard/profile?section=${s.id}`}
            aria-current={s.id === section ? "page" : undefined}
            className={cn("inline-flex min-h-10 shrink-0 items-center rounded-full border px-3.5 text-sm font-medium text-foreground hover:no-underline", s.id === section && "border-brand bg-brand text-brand-fg")}
          >
            {s.label}
          </Link>
        ))}
      </nav>
      <div className="rounded-lg border p-4 md:p-6">
        {section === "subjects" && <SubjectsForm key="s" {...props} />}
        {section === "experience" && <ExperienceForm key="e" {...props} />}
        {section === "fees" && <FeesBioForm key="f" {...props} />}
        {section === "documents" && <DocumentsForm key="d" {...props} />}
        {section === "submit" && <ReviewSubmit rows={buildReviewRows(draft, account, taxonomy, places, (s) => `/dashboard/profile?section=${s}`)} />}
      </div>
    </div>
  );
}
