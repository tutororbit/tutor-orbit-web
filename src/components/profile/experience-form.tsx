"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import type { z } from "zod";
import { FieldError } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { Input, Label, NativeSelect, Textarea } from "@/components/ui/input";
import { experienceSchema } from "@/lib/validation/profile";
import { SectionActions } from "./section-actions";
import type { SectionFormProps } from "./types";
import { useSectionSave } from "./use-section-save";

type In = z.input<typeof experienceSchema>;

export function ExperienceForm({ draft, nextHref, backHref, submitLabel }: SectionFormProps) {
  const { control, register, handleSubmit, setError, formState } = useForm<In>({
    resolver: zodResolver(experienceSchema),
    defaultValues: {
      experience_years: draft.experience_years as number,
      current_role: draft.current_role as In["current_role"],
      qualifications: draft.qualifications.length ? draft.qualifications : [{ degree: "", institution: null, year: null }],
      experience_note: draft.experience_note,
    },
  });
  const quals = useFieldArray({ control, name: "qualifications" });
  const { save, pending, serverError, saved } = useSectionSave(setError, nextHref);
  const e = formState.errors;
  const toNum = (v: unknown) => (v === "" || v == null ? null : Number(v));

  return (
    <form onSubmit={handleSubmit((v) => save([{ section: "experience", values: v }]))} noValidate className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="years">Years teaching</Label>
          <NativeSelect id="years" {...register("experience_years", { setValueAs: (v) => (v === "" ? undefined : Number(v)) })}>
            <option value="">Pick</option>
            {Array.from({ length: 41 }, (_, n) => (
              <option key={n} value={n}>
                {n === 0 ? "Less than 1 year" : n === 40 ? "40+" : n}
              </option>
            ))}
          </NativeSelect>
          <FieldError message={e.experience_years?.message} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="role">Currently</Label>
          <NativeSelect id="role" {...register("current_role", { setValueAs: (v) => v || undefined })}>
            <option value="">Pick</option>
            <option value="private_tutor">Private tutor</option>
            <option value="school_teacher">School teacher</option>
            <option value="coaching_centre">Coaching centre</option>
            <option value="college_student">College student</option>
          </NativeSelect>
          <FieldError message={e.current_role?.message} />
        </div>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-lg font-semibold text-heading">Qualifications</legend>
        {quals.fields.map((q, i) => (
          <div key={q.id} className="grid gap-3 rounded-lg border p-4 sm:grid-cols-[2fr_2fr_1fr_auto] sm:items-end">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`deg-${i}`}>Degree or certificate</Label>
              <Input id={`deg-${i}`} placeholder="e.g. M.Sc. Mathematics" {...register(`qualifications.${i}.degree`)} />
              <FieldError message={e.qualifications?.[i]?.degree?.message} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`inst-${i}`}>Institution</Label>
              <Input id={`inst-${i}`} {...register(`qualifications.${i}.institution`, { setValueAs: (v) => v || null })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`yr-${i}`}>Year</Label>
              <Input id={`yr-${i}`} inputMode="numeric" maxLength={4} {...register(`qualifications.${i}.year`, { setValueAs: toNum })} />
              <FieldError message={e.qualifications?.[i]?.year?.message} />
            </div>
            {quals.fields.length > 1 && (
              <Button variant="ghost" onClick={() => quals.remove(i)}>
                Remove
              </Button>
            )}
            <div className="flex flex-col gap-1.5 sm:col-span-4">
              <Label htmlFor={`cert-${i}`}>Upload certificate (PDF, JPG or PNG)</Label>
              <input id={`cert-${i}`} type="file" accept=".pdf,.jpg,.jpeg,.png" className="text-sm" />
              <p className="text-[13px] text-muted-foreground">Upload isn&apos;t live yet (Phase 2). Only our admin team will see certificates.</p>
            </div>
          </div>
        ))}
        <FieldError message={e.qualifications?.message ?? e.qualifications?.root?.message} />
        <Button variant="soft" className="self-start" onClick={() => quals.append({ degree: "", institution: null, year: null })}>
          + Add qualification
        </Button>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="note">Teaching experience in short (optional)</Label>
        <Textarea id="note" rows={3} placeholder="e.g. 4 years at a coaching centre, 2 years home tuition." {...register("experience_note")} />
        <FieldError message={e.experience_note?.message} />
      </div>

      <SectionActions pending={pending} serverError={serverError} saved={saved} backHref={backHref} submitLabel={submitLabel} />
    </form>
  );
}
