import { feeUnitLabel, inr, modeShort } from "@/lib/utils/format";
import { basicInfoSchema, documentsSchema, experienceSchema, feesSchema, subjectsLocationSchema } from "@/lib/validation/profile";
import type { ReviewRow } from "@/components/profile/review-submit";
import type { ProfileDraft, TeacherAccount } from "@/types/account";
import type { Taxonomy } from "@/types/taxonomy";
import type { City, Locality } from "@/types/taxonomy";

/** Section summaries for "Check and submit". `editHref(section)` points at the wizard step or editor tab. */
export function buildReviewRows(
  d: ProfileDraft,
  account: TeacherAccount,
  t: Taxonomy,
  places: { cities: City[]; localities: Locality[] },
  editHref: (section: "subjects" | "experience" | "fees" | "documents") => string,
): ReviewRow[] {
  const name = (list: { id: number; name: string }[], id: number | null) => list.find((x) => x.id === id)?.name;
  const subjects = [...new Set(d.teaching.flatMap((r) => r.subject_ids))].map((id) => name(t.subjects, id)).filter(Boolean);
  const levels = d.teaching.map((r) => name(t.levels, r.level_id)).filter(Boolean);
  const boards = [...new Set(d.teaching.flatMap((r) => r.board_ids))].map((id) => name(t.boards, id)).filter(Boolean);
  const place = [name(places.localities, d.locality_id), name(places.cities, d.city_id)].filter(Boolean).join(", ");
  const minFee = d.fees.filter((f) => f.amount != null).sort((a, b) => a.amount! - b.amount!)[0];

  return [
    { title: "Account", summary: [account.name, `+91 ${account.phone}`, account.email].join(" · "), editHref: "/dashboard/settings", complete: true },
    {
      title: "Subjects and location",
      summary: [subjects.join(", "), levels.join(", "), boards.join(", "), d.modes.map((m) => modeShort[m]).join(", "), place].filter(Boolean).join(" · "),
      editHref: editHref("subjects"),
      complete: subjectsLocationSchema.safeParse(d).success,
    },
    {
      title: "Experience",
      summary: [d.experience_years != null ? `${d.experience_years} years` : null, d.qualifications.map((q) => q.degree).join(", ")].filter(Boolean).join(" · "),
      editHref: editHref("experience"),
      complete: experienceSchema.safeParse(d).success,
    },
    {
      title: "Fees and bio",
      summary: [minFee ? `From ${inr(minFee.amount)} ${feeUnitLabel[minFee.unit]}` : null, d.headline].filter(Boolean).join(" · "),
      editHref: editHref("fees"),
      complete: feesSchema.safeParse(d).success && basicInfoSchema.safeParse(d).success,
    },
    {
      title: "Photo and documents",
      summary: [d.photo_url ? "Photo" : null, d.id_proof_uploaded ? "ID proof" : null, d.address_proof_uploaded ? "Address proof" : null].filter(Boolean).join(", "),
      editHref: editHref("documents"),
      complete: documentsSchema.safeParse(d).success,
    },
  ];
}
