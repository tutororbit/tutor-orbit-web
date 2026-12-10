"use client";

import { useQueryStates } from "nuqs";
import { useTransition } from "react";
import { Label, NativeSelect } from "@/components/ui/input";
import { teacherSearchParsers, type TeacherSearchState } from "@/lib/search/teacher-params";

const OPTIONS: { value: NonNullable<TeacherSearchState["sort"]>; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "experience", label: "Experience" },
  { value: "fee_asc", label: "Fee: low to high" },
];

export function SortSelect({ id = "sort" }: { id?: string }) {
  const [{ sort }, setState] = useQueryStates(teacherSearchParsers, { shallow: false });
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex items-center gap-2">
      <Label htmlFor={id} className="whitespace-nowrap">
        Sort by
      </Label>
      <NativeSelect
        id={id}
        className="h-10 w-auto"
        disabled={pending}
        value={sort ?? "relevance"}
        onChange={(e) => {
          const v = e.target.value as NonNullable<TeacherSearchState["sort"]>;
          startTransition(async () => void (await setState({ sort: v === "relevance" ? null : v, page: null })));
        }}
      >
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </NativeSelect>
    </div>
  );
}
