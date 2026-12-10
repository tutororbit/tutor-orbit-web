import Link from "next/link";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Tag } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { feeUnitLabel, inr, modeShort } from "@/lib/utils/format";
import { profilePath } from "@/lib/utils/paths";
import type { TeacherSummary } from "@/types/teacher";
import type { TaxonomyRef } from "@/types/common";
import { TeacherAvatar } from "./teacher-avatar";
import { VerifiedBadge } from "./verified-badge";

type TeacherCardProps = {
  teacher: TeacherSummary;
  boards: TaxonomyRef[];
  headingLevel?: "h2" | "h3";
};

export function TeacherCard({ teacher: t, boards, headingLevel = "h3" }: TeacherCardProps) {
  const Heading = headingLevel;
  const place = `${t.localities[0]?.name ? `${t.localities[0].name}, ` : ""}${t.city.name}`;
  const facts = [place, t.experience_years != null ? `${t.experience_years} yrs experience` : null, t.modes.map((m) => modeShort[m]).join(", ")]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="flex flex-col gap-4 rounded-lg border bg-card p-4 sm:flex-row md:p-5">
      <div className="flex min-w-0 flex-1 gap-4">
        <TeacherAvatar name={t.name} photoUrl={t.photo_url} size={72} />
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Heading className="font-heading text-lg">
              <Link href={profilePath(t.slug)} className="text-heading">
                {t.name}
              </Link>
            </Heading>
            {t.is_verified && <VerifiedBadge />}
          </div>
          <p className="text-sm text-muted-foreground">{facts}</p>
          <ul className="flex flex-wrap gap-1.5" aria-label="Subjects, classes and boards">
            {[...t.subjects, ...t.levels.slice(0, 2), ...t.boards.slice(0, 1)].map((x, i) => (
              <li key={`${x.slug}-${i}`}>
                <Tag>{x.name}</Tag>
              </li>
            ))}
          </ul>
          <p className="line-clamp-2 text-[15px] leading-normal text-text-2">{t.bio_excerpt}</p>
        </div>
      </div>
      <div className="flex shrink-0 flex-row items-end justify-between gap-3 border-t pt-3 sm:w-44 sm:flex-col sm:items-stretch sm:justify-start sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
        <div>
          <p className="text-[13px] text-muted-foreground">Fees from</p>
          <p className="font-heading text-lg font-bold text-heading">
            {inr(t.fee_from, "[FEE]")}
            {t.fee_unit && <span className="ml-1 font-sans text-[13px] font-normal text-muted-foreground">{feeUnitLabel[t.fee_unit]}</span>}
          </p>
        </div>
        <div className="flex gap-2 sm:flex-col">
          <EnquiryButton teacher={t} boards={boards} size="sm" />
          <Link href={profilePath(t.slug)} className={buttonVariants({ variant: "outline", size: "sm" })}>
            View profile
          </Link>
        </div>
      </div>
    </article>
  );
}
