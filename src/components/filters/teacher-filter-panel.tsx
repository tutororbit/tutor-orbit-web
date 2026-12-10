"use client";

import { useQueryStates } from "nuqs";
import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { ChipToggle } from "@/components/ui/chip-toggle";
import { Checkbox, Input, Label, NativeSelect } from "@/components/ui/input";
import { fetchCities, fetchLocalities } from "@/lib/api/taxonomy-actions";
import { teacherSearchParsers, type TeacherSearchState } from "@/lib/search/teacher-params";
import { modeLabel } from "@/lib/utils/format";
import type { City, Locality, Taxonomy } from "@/types/taxonomy";
import type { TeachingMode } from "@/types/teacher";

type Props = {
  taxonomy: Taxonomy;
  /** Called after Apply (closes the mobile sheet). */
  onApplied?: () => void;
  idPrefix: string;
  /** State slug for a city in the URL when the URL has no state (e.g. /search?city=hyderabad), so the cascade works. */
  inferredState?: string | null;
};

const MODES: TeachingMode[] = ["home", "online", "teacher_place"];

/**
 * Filter form for /search. Edits a local draft and writes it to the URL on "Apply", so the server
 * re-renders once. Everything is buttons and selects: no crawlable links to filter combinations.
 */
export function TeacherFilterPanel({ taxonomy, onApplied, idPrefix, inferredState }: Props) {
  const [urlState, setUrlState] = useQueryStates(teacherSearchParsers, { shallow: false, scroll: true });
  const withState = (u: TeacherSearchState): TeacherSearchState => (u.state || !u.city ? u : { ...u, state: inferredState ?? null });
  const [draft, setDraft] = useState<TeacherSearchState>(() => withState(urlState));
  const [cityList, setCityList] = useState<{ parent: number; items: City[] } | null>(null);
  const [localityList, setLocalityList] = useState<{ parent: number; items: Locality[] } | null>(null);
  const [pending, startTransition] = useTransition();

  // Keep the draft in sync when the URL changes elsewhere (chips, back button). Adjusts state during render, not in an effect.
  const urlKey = JSON.stringify(urlState);
  const [syncedKey, setSyncedKey] = useState(urlKey);
  if (urlKey !== syncedKey) {
    setSyncedKey(urlKey);
    setDraft(withState(urlState));
  }

  const stateId = taxonomy.states.find((s) => s.slug === draft.state)?.id;
  useEffect(() => {
    if (!stateId) return;
    let live = true;
    fetchCities(stateId).then((c) => live && setCityList({ parent: stateId, items: c }));
    return () => {
      live = false;
    };
  }, [stateId]);

  // Lists only count for the parent they were loaded for (no setState in effects to clear them).
  const cities = stateId && cityList?.parent === stateId ? cityList.items : [];
  const cityId = cities.find((c) => c.slug === draft.city)?.id;
  useEffect(() => {
    if (!cityId) return;
    let live = true;
    fetchLocalities(cityId).then((l) => live && setLocalityList({ parent: cityId, items: l }));
    return () => {
      live = false;
    };
  }, [cityId]);

  const localities = cityId && localityList?.parent === cityId ? localityList.items : [];
  const set = <K extends keyof TeacherSearchState>(key: K, value: TeacherSearchState[K]) => setDraft((d) => ({ ...d, [key]: value }));
  const toggleIn = <T extends string>(list: T[] | null, v: T): T[] | null => {
    const next = list?.includes(v) ? list.filter((x) => x !== v) : [...(list ?? []), v];
    return next.length ? next : null;
  };
  const subjectId = taxonomy.subjects.find((s) => s.slug === draft.subject)?.id;
  const specs = taxonomy.specializations.filter((s) => s.subject_id === subjectId);
  const id = (name: string) => `${idPrefix}-${name}`;

  const apply = () =>
    startTransition(async () => {
      await setUrlState({ ...draft, page: null });
      onApplied?.();
    });

  const clear = () =>
    startTransition(async () => {
      await setUrlState(null);
      onApplied?.();
    });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        apply();
      }}
      className="flex flex-col gap-6"
      aria-label="Filter tutors"
    >
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-semibold text-heading">Location</legend>
        <Label htmlFor={id("state")} className="sr-only">
          State
        </Label>
        <NativeSelect
          id={id("state")}
          value={draft.state ?? ""}
          onChange={(e) => setDraft((d) => ({ ...d, state: e.target.value || null, city: null, locality: null }))}
        >
          <option value="">Any state</option>
          {taxonomy.states.map((s) => (
            <option key={s.id} value={s.slug}>
              {s.name}
            </option>
          ))}
        </NativeSelect>
        <Label htmlFor={id("city")} className="sr-only">
          City
        </Label>
        <NativeSelect
          id={id("city")}
          value={draft.city ?? ""}
          disabled={!stateId}
          onChange={(e) => setDraft((d) => ({ ...d, city: e.target.value || null, locality: null }))}
        >
          <option value="">{stateId ? "Any city" : "Pick a state first"}</option>
          {cities.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
          {draft.city && !cities.some((c) => c.slug === draft.city) && <option value={draft.city}>{draft.city}</option>}
        </NativeSelect>
        <Label htmlFor={id("locality")} className="sr-only">
          Locality
        </Label>
        <NativeSelect id={id("locality")} value={draft.locality ?? ""} disabled={!cityId} onChange={(e) => set("locality", e.target.value || null)}>
          <option value="">{cityId ? "Any locality" : "Pick a city first"}</option>
          {localities.map((l) => (
            <option key={l.id} value={l.slug}>
              {l.name}
            </option>
          ))}
        </NativeSelect>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-semibold text-heading">1. Class or level</legend>
        <div className="flex flex-wrap gap-2">
          {taxonomy.levels.map((l) => (
            <ChipToggle key={l.id} pressed={draft.level === l.slug} onClick={() => set("level", draft.level === l.slug ? null : l.slug)}>
              {l.name}
            </ChipToggle>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-semibold text-heading">2. Subject</legend>
        <div className="flex flex-wrap gap-2">
          {taxonomy.subjects.map((s) => (
            <ChipToggle
              key={s.id}
              pressed={draft.subject === s.slug}
              onClick={() => setDraft((d) => ({ ...d, subject: d.subject === s.slug ? null : s.slug, specialization: null }))}
            >
              {s.name}
            </ChipToggle>
          ))}
        </div>
        {specs.length > 0 && (
          <div className="mt-2 flex flex-col gap-1.5">
            <Label htmlFor={id("spec")}>3. Focus (optional)</Label>
            <NativeSelect id={id("spec")} value={draft.specialization ?? ""} onChange={(e) => set("specialization", e.target.value || null)}>
              <option value="">Any</option>
              {specs.map((s) => (
                <option key={s.id} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </NativeSelect>
          </div>
        )}
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-semibold text-heading">Board</legend>
        <div className="flex flex-col gap-2">
          {taxonomy.boards.map((b) => (
            <label key={b.id} className="flex min-h-9 items-center gap-2.5 text-[15px]">
              <Checkbox checked={draft.boards?.includes(b.slug) ?? false} onChange={() => set("boards", toggleIn(draft.boards, b.slug))} />
              {b.name}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-semibold text-heading">Teaching mode</legend>
        <div className="flex flex-col gap-2">
          {MODES.map((m) => (
            <label key={m} className="flex min-h-9 items-center gap-2.5 text-[15px]">
              <Checkbox checked={draft.modes?.includes(m) ?? false} onChange={() => set("modes", toggleIn(draft.modes, m))} />
              {modeLabel[m]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("exp")}>Experience</Label>
        <NativeSelect id={id("exp")} value={draft.min_experience ?? ""} onChange={(e) => set("min_experience", e.target.value ? Number(e.target.value) : null)}>
          <option value="">Any</option>
          <option value="2">2+ years</option>
          <option value="5">5+ years</option>
          <option value="10">10+ years</option>
        </NativeSelect>
      </div>

      <fieldset>
        <legend className="mb-2 font-semibold text-heading">Fees per hour (₹)</legend>
        <div className="flex gap-2">
          <Label htmlFor={id("fmin")} className="sr-only">
            Minimum fee
          </Label>
          <Input
            id={id("fmin")}
            inputMode="numeric"
            placeholder="Min ₹"
            value={draft.fee_min ?? ""}
            onChange={(e) => set("fee_min", e.target.value.replace(/\D/g, "") ? Number(e.target.value.replace(/\D/g, "")) : null)}
          />
          <Label htmlFor={id("fmax")} className="sr-only">
            Maximum fee
          </Label>
          <Input
            id={id("fmax")}
            inputMode="numeric"
            placeholder="Max ₹"
            value={draft.fee_max ?? ""}
            onChange={(e) => set("fee_max", e.target.value.replace(/\D/g, "") ? Number(e.target.value.replace(/\D/g, "")) : null)}
          />
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-semibold text-heading">More</legend>
        <Label htmlFor={id("gender")} className="sr-only">
          Gender
        </Label>
        <NativeSelect id={id("gender")} value={draft.gender ?? ""} onChange={(e) => set("gender", (e.target.value || null) as TeacherSearchState["gender"])}>
          <option value="">Any gender</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
        </NativeSelect>
        <Label htmlFor={id("lang")} className="sr-only">
          Language
        </Label>
        <NativeSelect id={id("lang")} value={draft.language ?? ""} onChange={(e) => set("language", e.target.value || null)}>
          <option value="">Any language</option>
          {taxonomy.languages.map((l) => (
            <option key={l.id} value={l.slug}>
              {l.name}
            </option>
          ))}
        </NativeSelect>
        <label className="flex min-h-9 items-center gap-2.5 text-[15px]">
          <Checkbox checked={draft.verified ?? false} onChange={(e) => set("verified", e.target.checked || null)} />
          Verified teachers only
        </label>
      </fieldset>

      <div className="sticky bottom-0 flex gap-2 border-t bg-background pt-3 pb-1">
        <Button variant="outline" onClick={clear} disabled={pending}>
          Clear all
        </Button>
        <Button type="submit" className="flex-1" disabled={pending}>
          {pending ? "Applying…" : "Apply filters"}
        </Button>
      </div>
    </form>
  );
}
