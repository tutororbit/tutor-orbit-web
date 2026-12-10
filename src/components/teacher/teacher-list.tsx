import type { TaxonomyRef } from "@/types/common";
import type { TeacherSummary } from "@/types/teacher";
import { TeacherCard } from "./teacher-card";

export function TeacherList({ teachers, boards }: { teachers: TeacherSummary[]; boards: TaxonomyRef[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {teachers.map((t) => (
        <li key={t.id}>
          <TeacherCard teacher={t} boards={boards} />
        </li>
      ))}
    </ul>
  );
}
