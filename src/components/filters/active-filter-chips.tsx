"use client";

import { X } from "lucide-react";
import { useQueryStates } from "nuqs";
import { useTransition } from "react";
import { teacherSearchParsers, type TeacherSearchState } from "@/lib/search/teacher-params";

export type ActiveChip = {
  key: keyof TeacherSearchState;
  /** For array params (boards, modes): the single value this chip removes. */
  value?: string;
  label: string;
};

/** Removable chips for the active filters plus "Clear all". Buttons only, no links. */
export function ActiveFilterChips({ chips }: { chips: ActiveChip[] }) {
  const [state, setState] = useQueryStates(teacherSearchParsers, { shallow: false });
  const [pending, startTransition] = useTransition();
  if (chips.length === 0) return null;

  const remove = (chip: ActiveChip) =>
    startTransition(async () => {
      const patch: Partial<Record<keyof TeacherSearchState, unknown>> = { page: null };
      const current = state[chip.key];
      if (Array.isArray(current) && chip.value) {
        const rest = current.filter((v) => v !== chip.value);
        patch[chip.key] = rest.length ? rest : null;
      } else {
        patch[chip.key] = null;
        // Removing a parent location also removes its children.
        if (chip.key === "state") Object.assign(patch, { city: null, locality: null });
        if (chip.key === "city") patch.locality = null;
        if (chip.key === "subject") patch.specialization = null;
      }
      await setState(patch as Partial<TeacherSearchState>);
    });

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Active filters" role="group">
      {chips.map((c) => (
        <button
          key={`${c.key}-${c.value ?? ""}`}
          type="button"
          disabled={pending}
          onClick={() => remove(c)}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-brand/30 bg-brand-soft px-3 text-sm font-medium text-brand hover:bg-brand-soft/70"
        >
          {c.label}
          <X className="size-3.5" aria-hidden="true" />
          <span className="sr-only">Remove filter</span>
        </button>
      ))}
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(async () => void (await setState(null)))}
        className="min-h-9 px-2 text-sm font-semibold text-link underline-offset-2 hover:underline"
      >
        Clear all
      </button>
    </div>
  );
}
