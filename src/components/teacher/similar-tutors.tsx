import Link from "next/link";
import { profilePath } from "@/lib/utils/paths";
import type { TeacherSummary } from "@/types/teacher";
import { TeacherAvatar } from "./teacher-avatar";

export function SimilarTutors({ teachers, title = "Similar tutors nearby" }: { teachers: TeacherSummary[]; title?: string }) {
  if (teachers.length === 0) return null;
  return (
    <section aria-labelledby="similar-title">
      <h2 id="similar-title" className="text-[22px]">
        {title}
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {teachers.map((t) => (
          <li key={t.id}>
            <Link href={profilePath(t.slug)} className="flex items-center gap-3 rounded-lg border bg-card p-3 text-foreground hover:border-brand hover:no-underline">
              <TeacherAvatar name={t.name} photoUrl={t.photo_url} size={48} />
              <span className="min-w-0">
                <strong className="block truncate">{t.name}</strong>
                <span className="block truncate text-sm text-muted-foreground">
                  {t.subjects.map((s) => s.name).join(", ")} · {t.localities[0]?.name ?? t.city.name}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
