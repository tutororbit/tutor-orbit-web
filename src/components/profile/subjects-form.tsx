"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import type { z } from "zod";
import { FieldError } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { ChipToggle } from "@/components/ui/chip-toggle";
import { Checkbox, Label, NativeSelect } from "@/components/ui/input";
import { fetchCities, fetchLocalities } from "@/lib/api/taxonomy-actions";
import { modeLabel } from "@/lib/utils/format";
import { subjectsLocationSchema } from "@/lib/validation/profile";
import type { City, Locality } from "@/types/taxonomy";
import { SectionActions } from "./section-actions";
import type { SectionFormProps } from "./types";
import { useSectionSave } from "./use-section-save";

type In = z.input<typeof subjectsLocationSchema>;
const MODES = ["home", "online", "teacher_place"] as const;
const toggle = (list: number[], id: number) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export function SubjectsForm({ draft, taxonomy, nextHref, backHref, submitLabel }: SectionFormProps) {
  const form = useForm<In>({
    resolver: zodResolver(subjectsLocationSchema),
    defaultValues: {
      teaching: draft.teaching.length ? draft.teaching : [{ level_id: taxonomy.levels[0]!.id, subject_ids: [], board_ids: [] }],
      modes: draft.modes,
      state_id: draft.state_id as number,
      city_id: draft.city_id as number,
      locality_id: draft.locality_id as number,
      travel_locality_ids: draft.travel_locality_ids,
    },
  });
  const { control, register, watch, setValue, handleSubmit, setError, formState } = form;
  const rows = useFieldArray({ control, name: "teaching" });
  const { save, pending, serverError, saved } = useSectionSave(setError, nextHref);
  const e = formState.errors;

  const stateId = watch("state_id");
  const cityId = watch("city_id");
  const [cityList, setCityList] = useState<{ parent: number; items: City[] } | null>(null);
  const [localityList, setLocalityList] = useState<{ parent: number; items: Locality[] } | null>(null);
  useEffect(() => {
    if (!stateId) return;
    let live = true;
    fetchCities(stateId).then((c) => live && setCityList({ parent: stateId, items: c }));
    return () => void (live = false);
  }, [stateId]);
  useEffect(() => {
    if (!cityId) return;
    let live = true;
    fetchLocalities(cityId).then((l) => live && setLocalityList({ parent: cityId, items: l }));
    return () => void (live = false);
  }, [cityId]);

  const cities = stateId && cityList?.parent === stateId ? cityList.items : [];
  const localities = cityId && localityList?.parent === cityId ? localityList.items : [];
  const modes = watch("modes");
  const localityId = watch("locality_id");
  const travel = watch("travel_locality_ids");
  const num = (v: string) => (v ? Number(v) : (undefined as unknown as number));

  return (
    <form onSubmit={handleSubmit((v) => save([{ section: "subjects", values: v }]))} noValidate className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-lg font-semibold text-heading">Classes and subjects</legend>
        {rows.fields.map((row, i) => {
          const r = watch(`teaching.${i}`);
          return (
            <div key={row.id} className="flex flex-col gap-3 rounded-lg border p-4">
              <div className="flex items-end gap-2">
                <div className="flex flex-1 flex-col gap-1.5">
                  <Label htmlFor={`level-${i}`}>Class or exam</Label>
                  <NativeSelect id={`level-${i}`} value={r.level_id} onChange={(ev) => setValue(`teaching.${i}.level_id`, Number(ev.target.value))}>
                    {taxonomy.levels.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.name}
                      </option>
                    ))}
                  </NativeSelect>
                </div>
                {rows.fields.length > 1 && (
                  <Button variant="ghost" onClick={() => rows.remove(i)}>
                    Remove
                  </Button>
                )}
              </div>
              <div role="group" aria-label="Subjects" className="flex flex-wrap gap-2">
                {taxonomy.subjects.map((s) => (
                  <ChipToggle key={s.id} pressed={r.subject_ids.includes(s.id)} onClick={() => setValue(`teaching.${i}.subject_ids`, toggle(r.subject_ids, s.id), { shouldValidate: formState.isSubmitted })}>
                    {s.name}
                  </ChipToggle>
                ))}
              </div>
              <FieldError message={e.teaching?.[i]?.subject_ids?.message} />
              <div role="group" aria-label="Boards" className="flex flex-wrap items-center gap-2">
                <span className="text-[13px] font-semibold text-text-2">Board:</span>
                {taxonomy.boards.map((b) => (
                  <ChipToggle key={b.id} pressed={r.board_ids.includes(b.id)} onClick={() => setValue(`teaching.${i}.board_ids`, toggle(r.board_ids, b.id))}>
                    {b.name}
                  </ChipToggle>
                ))}
              </div>
            </div>
          );
        })}
        <FieldError message={e.teaching?.message ?? e.teaching?.root?.message} />
        <Button variant="soft" onClick={() => rows.append({ level_id: taxonomy.levels[0]!.id, subject_ids: [], board_ids: [] })} className="self-start">
          + Add another class or exam
        </Button>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-lg font-semibold text-heading">How do you teach?</legend>
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <ChipToggle key={m} pressed={modes.includes(m)} onClick={() => setValue("modes", modes.includes(m) ? modes.filter((x) => x !== m) : [...modes, m], { shouldValidate: formState.isSubmitted })}>
              {m === "teacher_place" ? "At my place" : modeLabel[m]}
            </ChipToggle>
          ))}
        </div>
        <FieldError message={e.modes?.message} />
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-lg font-semibold text-heading">Your location</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="state">State</Label>
            <NativeSelect id="state" value={stateId ?? ""} onChange={(ev) => { setValue("state_id", num(ev.target.value)); setValue("city_id", undefined as unknown as number); setValue("locality_id", undefined as unknown as number); setValue("travel_locality_ids", []); }}>
              <option value="">Pick state</option>
              {taxonomy.states.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </NativeSelect>
            <FieldError message={e.state_id?.message} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="city">City</Label>
            <NativeSelect id="city" value={cityId ?? ""} disabled={!stateId} onChange={(ev) => { setValue("city_id", num(ev.target.value)); setValue("locality_id", undefined as unknown as number); setValue("travel_locality_ids", []); }}>
              <option value="">Pick city</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </NativeSelect>
            <FieldError message={e.city_id?.message} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="locality">Locality</Label>
            <NativeSelect id="locality" disabled={!cityId} {...register("locality_id", { setValueAs: num })} value={localityId ?? ""}>
              <option value="">Pick locality</option>
              {localities.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </NativeSelect>
            <FieldError message={e.locality_id?.message} />
          </div>
        </div>
        <p className="text-[13px] text-muted-foreground">Required even if you only teach online, so nearby students can find you.</p>
        {localities.length > 1 && (
          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-text-2">Areas you can travel to</span>
            <div className="grid gap-1 sm:grid-cols-2">
              {localities
                .filter((l) => l.id !== localityId)
                .map((l) => (
                  <label key={l.id} className="flex min-h-9 items-center gap-2.5 text-[15px]">
                    <Checkbox checked={travel.includes(l.id)} onChange={() => setValue("travel_locality_ids", toggle(travel, l.id))} />
                    {l.name}
                  </label>
                ))}
            </div>
          </div>
        )}
      </fieldset>

      <SectionActions pending={pending} serverError={serverError} saved={saved} backHref={backHref} submitLabel={submitLabel} />
    </form>
  );
}
