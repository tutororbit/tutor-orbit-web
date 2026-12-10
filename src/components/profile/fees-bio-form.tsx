"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { FieldError } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { ChipToggle } from "@/components/ui/chip-toggle";
import { Input, Label, NativeSelect, Textarea } from "@/components/ui/input";
import { timeLabel } from "@/lib/utils/format";
import { basicInfoSchema, feesSchema, wordCount } from "@/lib/validation/profile";
import { SectionActions } from "./section-actions";
import type { SectionFormProps } from "./types";
import { useSectionSave } from "./use-section-save";

// One screen, two API sections: "fees" and "basic" (about you). Saved one after the other.
const schema = z.object({ ...feesSchema.shape, ...basicInfoSchema.shape });
type In = z.input<typeof schema>;
const TIMES = ["morning", "afternoon", "evening"] as const;
const DAYS = ["weekdays", "weekends"] as const;

export function FeesBioForm({ draft, taxonomy, nextHref, backHref, submitLabel }: SectionFormProps) {
  const { control, register, watch, setValue, handleSubmit, setError, formState } = useForm<In>({
    resolver: zodResolver(schema),
    defaultValues: {
      fees: draft.fees.length ? draft.fees : [{ label: "Home tuition", amount: null, unit: "per_hour" }],
      availability_days: draft.availability_days,
      availability_times: draft.availability_times,
      name: draft.name,
      gender: draft.gender,
      headline: draft.headline,
      bio: draft.bio,
      language_ids: draft.language_ids,
    },
  });
  const fees = useFieldArray({ control, name: "fees" });
  const { save, pending, serverError, saved } = useSectionSave(setError, nextHref);
  const e = formState.errors;
  const days = watch("availability_days");
  const times = watch("availability_times");
  const langs = watch("language_ids");
  const words = wordCount(watch("bio") ?? "");
  const validate = { shouldValidate: formState.isSubmitted };

  const onSubmit = handleSubmit((v) => {
    const { fees: f, availability_days, availability_times, ...basic } = v;
    save([
      { section: "fees", values: { fees: f, availability_days, availability_times } },
      { section: "basic", values: basic },
    ]);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-lg font-semibold text-heading">Fees</legend>
        {fees.fields.map((f, i) => (
          <div key={f.id} className="grid gap-2 rounded-lg border p-3 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`fl-${i}`}>What it covers</Label>
              <Input id={`fl-${i}`} placeholder="e.g. Home tuition, Class 9–10" {...register(`fees.${i}.label`)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`fa-${i}`}>Amount (₹)</Label>
              <Input id={`fa-${i}`} inputMode="numeric" placeholder="₹ amount" {...register(`fees.${i}.amount`, { setValueAs: (v) => (v === "" || v == null ? null : Number(String(v).replace(/\D/g, ""))) })} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`fu-${i}`}>Per</Label>
              <NativeSelect id={`fu-${i}`} {...register(`fees.${i}.unit`)}>
                <option value="per_hour">per hour</option>
                <option value="per_month">per month</option>
                <option value="per_course">per course</option>
              </NativeSelect>
            </div>
            {fees.fields.length > 1 && (
              <Button variant="ghost" onClick={() => fees.remove(i)}>
                Remove
              </Button>
            )}
            <FieldError message={e.fees?.[i]?.amount?.message ?? e.fees?.[i]?.label?.message} />
          </div>
        ))}
        <Button variant="soft" className="self-start" onClick={() => fees.append({ label: "", amount: null, unit: "per_hour" })}>
          + Add fee
        </Button>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-lg font-semibold text-heading">When are you free?</legend>
        <div className="flex flex-wrap gap-2">
          {DAYS.map((d) => (
            <ChipToggle key={d} pressed={days.includes(d)} onClick={() => setValue("availability_days", days.includes(d) ? days.filter((x) => x !== d) : [...days, d], validate)}>
              {d === "weekdays" ? "Weekdays" : "Weekends"}
            </ChipToggle>
          ))}
          {TIMES.map((t) => (
            <ChipToggle key={t} pressed={times.includes(t)} onClick={() => setValue("availability_times", times.includes(t) ? times.filter((x) => x !== t) : [...times, t], validate)}>
              {timeLabel[t]}
            </ChipToggle>
          ))}
        </div>
        <FieldError message={e.availability_days?.message ?? e.availability_times?.message} />
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-2 text-lg font-semibold text-heading">About you</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" autoComplete="name" {...register("name")} />
            <FieldError message={e.name?.message} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="gender">Gender (optional, used for the student&apos;s tutor preference)</Label>
            <NativeSelect id="gender" {...register("gender", { setValueAs: (v) => v || null })}>
              <option value="">Prefer not to say</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </NativeSelect>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="headline">Headline</Label>
          <Input id="headline" maxLength={80} placeholder="e.g. Maths and Physics tutor for Class 9–12, CBSE and State board" {...register("headline")} />
          <FieldError message={e.headline?.message} />
        </div>
        <div role="group" aria-label="Languages you teach in" className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold text-text-2">Languages you teach in</span>
          <div className="flex flex-wrap gap-2">
            {taxonomy.languages.map((l) => (
              <ChipToggle key={l.id} pressed={langs.includes(l.id)} onClick={() => setValue("language_ids", langs.includes(l.id) ? langs.filter((x) => x !== l.id) : [...langs, l.id], validate)}>
                {l.name}
              </ChipToggle>
            ))}
          </div>
          <FieldError message={e.language_ids?.message} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bio">About you</Label>
          <Textarea id="bio" rows={8} aria-describedby="bio-hint" {...register("bio")} />
          <p id="bio-hint" className="flex justify-between text-[13px] text-muted-foreground">
            <span>Write how you teach, not just your degrees. No phone numbers or links.</span>
            <span className={words >= 150 ? "text-success" : undefined}>{words} / 150 words</span>
          </p>
          <FieldError message={e.bio?.message} />
        </div>
      </fieldset>

      <SectionActions pending={pending} serverError={serverError} saved={saved} backHref={backHref} submitLabel={submitLabel} />
    </form>
  );
}
