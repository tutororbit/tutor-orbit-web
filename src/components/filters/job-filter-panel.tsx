"use client";

import { useQueryStates } from "nuqs";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox, Label, NativeSelect } from "@/components/ui/input";
import { jobSearchParsers, type JobSearchState } from "@/lib/search/job-params";
import { modeLabel, timeLabel } from "@/lib/utils/format";
import type { City, Taxonomy } from "@/types/taxonomy";

const MODES = ["home", "online", "teacher_place"] as const;
const TIMES = ["morning", "afternoon", "evening", "weekends"] as const;

/** Filters for /tutor-jobs/search. Local draft, written to the URL on Apply. No crawlable links. */
export function JobFilterPanel({ taxonomy, cities, idPrefix, onApplied }: { taxonomy: Taxonomy; cities: City[]; idPrefix: string; onApplied?: () => void }) {
  const [urlState, setUrlState] = useQueryStates(jobSearchParsers, { shallow: false, scroll: true });
  const [draft, setDraft] = useState<JobSearchState>(urlState);
  const [pending, startTransition] = useTransition();
  // Keep the draft in sync when the URL changes elsewhere (chips, back button). Adjusts state during render, not in an effect.
  const urlKey = JSON.stringify(urlState);
  const [syncedKey, setSyncedKey] = useState(urlKey);
  if (urlKey !== syncedKey) {
    setSyncedKey(urlKey);
    setDraft(urlState);
  }
  const id = (n: string) => `${idPrefix}-${n}`;
  const set = <K extends keyof JobSearchState>(k: K, v: JobSearchState[K]) => setDraft((d) => ({ ...d, [k]: v }));
  const toggle = <T extends string>(list: T[] | null, v: T): T[] | null => {
    const next = list?.includes(v) ? list.filter((x) => x !== v) : [...(list ?? []), v];
    return next.length ? next : null;
  };
  const run = (next: Partial<JobSearchState> | null) =>
    startTransition(async () => {
      await setUrlState(next);
      onApplied?.();
    });

  return (
    <form
      className="flex flex-col gap-6"
      aria-label="Filter tutor jobs"
      onSubmit={(e) => {
        e.preventDefault();
        run({ ...draft, page: null });
      }}
    >
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("city")}>City</Label>
        <NativeSelect id={id("city")} value={draft.city ?? ""} onChange={(e) => set("city", e.target.value || null)}>
          <option value="">Any city</option>
          {cities.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </NativeSelect>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("level")}>Class</Label>
        <NativeSelect id={id("level")} value={draft.level ?? ""} onChange={(e) => set("level", e.target.value || null)}>
          <option value="">Any class</option>
          {taxonomy.levels.map((l) => (
            <option key={l.id} value={l.slug}>
              {l.name}
            </option>
          ))}
        </NativeSelect>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("subject")}>Subject</Label>
        <NativeSelect id={id("subject")} value={draft.subject ?? ""} onChange={(e) => set("subject", e.target.value || null)}>
          <option value="">Any subject</option>
          {taxonomy.subjects.map((s) => (
            <option key={s.id} value={s.slug}>
              {s.name}
            </option>
          ))}
        </NativeSelect>
      </div>
      <fieldset>
        <legend className="mb-2 font-semibold text-heading">Mode</legend>
        {MODES.map((m) => (
          <label key={m} className="flex min-h-9 items-center gap-2.5 text-[15px]">
            <Checkbox checked={draft.modes?.includes(m) ?? false} onChange={() => set("modes", toggle(draft.modes, m))} />
            {modeLabel[m]}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend className="mb-2 font-semibold text-heading">Board</legend>
        {taxonomy.boards.map((b) => (
          <label key={b.id} className="flex min-h-9 items-center gap-2.5 text-[15px]">
            <Checkbox checked={draft.boards?.includes(b.slug) ?? false} onChange={() => set("boards", toggle(draft.boards, b.slug))} />
            {b.name}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend className="mb-2 font-semibold text-heading">Preferred time</legend>
        {TIMES.map((t) => (
          <label key={t} className="flex min-h-9 items-center gap-2.5 text-[15px]">
            <Checkbox checked={draft.times?.includes(t) ?? false} onChange={() => set("times", toggle(draft.times, t))} />
            {timeLabel[t]}
          </label>
        ))}
      </fieldset>
      <label className="flex min-h-9 items-center gap-2.5 text-[15px]">
        <Checkbox checked={draft.open_only ?? false} onChange={(e) => set("open_only", e.target.checked || null)} />
        Only jobs with spots left
      </label>
      <div className="sticky bottom-0 flex gap-2 border-t bg-background pt-3 pb-1">
        <Button variant="outline" disabled={pending} onClick={() => run(null)}>
          Clear all
        </Button>
        <Button type="submit" className="flex-1" disabled={pending}>
          {pending ? "Applying…" : "Apply filters"}
        </Button>
      </div>
    </form>
  );
}
