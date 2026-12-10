"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import type { z } from "zod";
import { FieldError, FormError } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { ChipToggle } from "@/components/ui/chip-toggle";
import { Checkbox, Input, Label, NativeSelect, Textarea } from "@/components/ui/input";
import { resendEnquiryOtp, submitEnquiry, verifyEnquiryOtp } from "@/lib/api/enquiries";
import { modeLabel, timeLabel } from "@/lib/utils/format";
import { contactDetailsSchema, otpSchema, requirementSchema, type RequirementValues } from "@/lib/validation/enquiry";
import type { TaxonomyRef } from "@/types/common";
import type { PreferredTime } from "@/types/job";
import type { TeachingMode } from "@/types/teacher";

export type EnquiryOptions = {
  levels: TaxonomyRef[];
  subjects: TaxonomyRef[];
  boards: TaxonomyRef[];
  modes: TeachingMode[];
  cities?: TaxonomyRef[];
};

type EnquiryFlowProps = {
  /** Null for "post your requirement". */
  teacher: { id: number; name: string } | null;
  options: EnquiryOptions;
  /** Shown in the success state, e.g. the teacher's city page. */
  similarPath?: string | null;
  onDone?: () => void;
  /** Lets the modal show the step in its header. */
  onStepChange?: (step: Step) => void;
};

export type Step = 1 | 2 | 3 | 4;

const TIMES: PreferredTime[] = ["morning", "afternoon", "evening", "weekends"];

type ContactIn = z.input<typeof contactDetailsSchema>;
type ContactOut = z.output<typeof contactDetailsSchema>;

export function EnquiryFlow({ teacher, options, similarPath, onDone, onStepChange }: EnquiryFlowProps) {
  const [step, setStepState] = useState<Step>(1);
  const [requirement, setRequirement] = useState<RequirementValues | null>(null);
  const [created, setCreated] = useState<{ id: number; sentTo: string; resendAfter: number } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const teacherName = teacher?.name ?? "matching teachers";

  const setStep = (s: Step) => {
    setStepState(s);
    setServerError(null);
    onStepChange?.(s);
  };

  // Step 1 ------------------------------------------------------------------
  const reqForm = useForm<z.input<typeof requirementSchema>, unknown, RequirementValues>({
    resolver: zodResolver(requirementSchema),
    defaultValues: {
      level_id: options.levels.length === 1 ? options.levels[0]!.id : (undefined as unknown as number),
      subject_id: options.subjects.length === 1 ? options.subjects[0]!.id : (undefined as unknown as number),
      board_id: null,
      mode: options.modes.length === 1 ? options.modes[0]! : teacher ? options.modes[0]! : "any",
      city_id: options.cities?.[0]?.id ?? null,
      locality: "",
      preferred_times: [],
      gender_preference: "any",
      budget: null,
      message: "",
    },
  });

  // Step 2 ------------------------------------------------------------------
  const contactForm = useForm<ContactIn, unknown, ContactOut>({
    resolver: zodResolver(contactDetailsSchema),
    defaultValues: { name: "", phone: "", email: "", consent: false as unknown as true, website: "" },
  });

  // Step 3 ------------------------------------------------------------------
  const otpForm = useForm<z.input<typeof otpSchema>>({ resolver: zodResolver(otpSchema), defaultValues: { code: "" } });
  const [resendIn, setResendIn] = useState(0);
  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const summary = requirement
    ? [
        options.subjects.find((s) => s.id === requirement.subject_id)?.name,
        options.levels.find((l) => l.id === requirement.level_id)?.name,
        options.boards.find((b) => b.id === requirement.board_id)?.name,
        requirement.mode === "any" ? "Any mode" : modeLabel[requirement.mode],
        requirement.preferred_times.map((t) => timeLabel[t]).join(", ") || null,
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  const onRequirement = reqForm.handleSubmit((values) => {
    setRequirement(values);
    setStep(2);
  });

  const onContact = contactForm.handleSubmit((values) => {
    if (!requirement) return;
    startTransition(async () => {
      const res = await submitEnquiry({ ...requirement, ...values, teacher_id: teacher?.id ?? null });
      if (!res.ok) {
        setServerError(res.message);
        for (const [field, msgs] of Object.entries(res.errors ?? {})) {
          contactForm.setError(field as keyof ContactIn, { message: msgs[0] });
        }
        return;
      }
      setCreated({ id: res.data.enquiry_id, sentTo: res.data.otp_sent_to, resendAfter: res.data.resend_after_seconds });
      setResendIn(res.data.resend_after_seconds);
      setStep(3);
    });
  });

  const onOtp = otpForm.handleSubmit((values) => {
    if (!created) return;
    startTransition(async () => {
      const res = await verifyEnquiryOtp(created.id, values);
      if (!res.ok) {
        otpForm.setError("code", { message: res.errors?.code?.[0] ?? res.message });
        return;
      }
      setStep(4);
    });
  });

  const resend = () => {
    if (!created) return;
    startTransition(async () => {
      const res = await resendEnquiryOtp(created.id);
      if (!res.ok) setServerError(res.message);
      else setResendIn(created.resendAfter);
    });
  };

  const stepLabel = ["Your requirement", "Your details", "Verify mobile"][step - 1];

  return (
    <div className="flex flex-col gap-5">
      {step < 4 && (
        <p className="text-sm font-semibold text-brand" aria-live="polite">
          Step {step} of 3 · {stepLabel}
        </p>
      )}

      {step === 1 && (
        <form onSubmit={onRequirement} noValidate className="flex flex-col gap-5">
          <Controller
            control={reqForm.control}
            name="level_id"
            render={({ field, fieldState }) => (
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-[13px] font-semibold text-text-2">Class or level</legend>
                <div className="flex flex-wrap gap-2">
                  {options.levels.map((l) => (
                    <ChipToggle key={l.id} pressed={field.value === l.id} onClick={() => field.onChange(l.id)}>
                      {l.name}
                    </ChipToggle>
                  ))}
                </div>
                {teacher && <p className="text-[13px] text-muted-foreground">Only the classes {teacher.name} teaches are shown.</p>}
                <FieldError message={fieldState.error?.message} />
              </fieldset>
            )}
          />
          <Controller
            control={reqForm.control}
            name="subject_id"
            render={({ field, fieldState }) => (
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-[13px] font-semibold text-text-2">Subject</legend>
                <div className="flex flex-wrap gap-2">
                  {options.subjects.map((s) => (
                    <ChipToggle key={s.id} pressed={field.value === s.id} onClick={() => field.onChange(s.id)}>
                      {s.name}
                    </ChipToggle>
                  ))}
                </div>
                <FieldError message={fieldState.error?.message} />
              </fieldset>
            )}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="enq-board">Board</Label>
              <Controller
                control={reqForm.control}
                name="board_id"
                render={({ field }) => (
                  <NativeSelect id="enq-board" value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : null)}>
                    <option value="">Not sure / any</option>
                    {options.boards.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </NativeSelect>
                )}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="enq-mode">Mode</Label>
              <NativeSelect id="enq-mode" {...reqForm.register("mode")}>
                {!teacher && <option value="any">Any</option>}
                {options.modes.map((m) => (
                  <option key={m} value={m}>
                    {modeLabel[m]}
                  </option>
                ))}
              </NativeSelect>
            </div>
            {options.cities && (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="enq-city">City</Label>
                <Controller
                  control={reqForm.control}
                  name="city_id"
                  render={({ field }) => (
                    <NativeSelect id="enq-city" value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : null)}>
                      {options.cities!.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </NativeSelect>
                  )}
                />
              </div>
            )}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="enq-locality">Your locality</Label>
              <Input id="enq-locality" autoComplete="address-level3" aria-invalid={!!reqForm.formState.errors.locality} {...reqForm.register("locality")} />
              <FieldError message={reqForm.formState.errors.locality?.message} />
            </div>
            {!teacher && (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="enq-budget">Budget per hour (optional)</Label>
                <Controller
                  control={reqForm.control}
                  name="budget"
                  render={({ field, fieldState }) => (
                    <>
                      <Input
                        id="enq-budget"
                        inputMode="numeric"
                        placeholder="₹ e.g. 500"
                        value={field.value ?? ""}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, "");
                          field.onChange(v ? Number(v) : null);
                        }}
                      />
                      <FieldError message={fieldState.error?.message} />
                    </>
                  )}
                />
              </div>
            )}
          </div>
          <Controller
            control={reqForm.control}
            name="preferred_times"
            render={({ field }) => (
              <fieldset>
                <legend className="mb-2 text-[13px] font-semibold text-text-2">Preferred time</legend>
                <div className="flex flex-wrap gap-2">
                  {TIMES.map((t) => {
                    const on = field.value?.includes(t) ?? false;
                    return (
                      <ChipToggle
                        key={t}
                        pressed={on}
                        onClick={() => field.onChange(on ? field.value!.filter((x) => x !== t) : [...(field.value ?? []), t])}
                      >
                        {timeLabel[t]}
                      </ChipToggle>
                    );
                  })}
                </div>
              </fieldset>
            )}
          />
          {!teacher && (
            <Controller
              control={reqForm.control}
              name="gender_preference"
              render={({ field }) => (
                <fieldset>
                  <legend className="mb-2 text-[13px] font-semibold text-text-2">Tutor preference</legend>
                  <div className="flex flex-wrap gap-2">
                    {(["any", "female", "male"] as const).map((g) => (
                      <ChipToggle key={g} pressed={field.value === g} onClick={() => field.onChange(g)}>
                        {g === "any" ? "No preference" : g === "female" ? "Female" : "Male"}
                      </ChipToggle>
                    ))}
                  </div>
                </fieldset>
              )}
            />
          )}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-message">Anything else? (optional)</Label>
            <Textarea
              id="enq-message"
              rows={3}
              placeholder="e.g. Looking for 3 classes a week before board exams."
              aria-describedby="enq-message-hint"
              {...reqForm.register("message")}
            />
            <p id="enq-message-hint" className="text-[13px] text-muted-foreground">
              Don&apos;t add your phone number here.
            </p>
            <FieldError message={reqForm.formState.errors.message?.message} />
          </div>
          <Button type="submit" size="lg">
            Continue
          </Button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={onContact} noValidate className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3 rounded-md bg-surface p-3 text-sm">
            <span>{summary}</span>
            <Button variant="link" size="sm" onClick={() => setStep(1)}>
              Edit
            </Button>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-name">Your name</Label>
            <Input id="enq-name" autoComplete="name" aria-invalid={!!contactForm.formState.errors.name} {...contactForm.register("name")} />
            <FieldError message={contactForm.formState.errors.name?.message} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-phone">Mobile number</Label>
            <div className="flex">
              <span className="grid h-[46px] place-items-center rounded-l-md border border-r-0 border-input bg-surface px-3 text-[15px]">+91</span>
              <Input
                id="enq-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                className="rounded-l-none"
                aria-describedby="enq-phone-hint"
                aria-invalid={!!contactForm.formState.errors.phone}
                {...contactForm.register("phone")}
              />
            </div>
            <p id="enq-phone-hint" className="text-[13px] text-muted-foreground">
              We&apos;ll send a one-time code to this number.
            </p>
            <FieldError message={contactForm.formState.errors.phone?.message} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-email">Email (optional)</Label>
            <Input id="enq-email" type="email" autoComplete="email" placeholder="name@example.com" {...contactForm.register("email")} />
            <FieldError message={contactForm.formState.errors.email?.message} />
          </div>
          {/* Honeypot: hidden from people and screen readers. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
            <label htmlFor="enq-website">Website</label>
            <input id="enq-website" tabIndex={-1} autoComplete="off" {...contactForm.register("website")} />
          </div>
          <div className="flex gap-3">
            <Checkbox id="enq-consent" className="mt-0.5" {...contactForm.register("consent")} />
            <label htmlFor="enq-consent" className="text-sm leading-normal text-text-2">
              I agree to share these details with {teacher ? `${teacher.name} and up to 4 other teachers` : "up to 5 teachers"} who
              match my requirement, as described in the{" "}
              <Link href="/privacy-policy" target="_blank">
                privacy policy
              </Link>
              .
            </label>
          </div>
          <FieldError message={contactForm.formState.errors.consent?.message} />
          <div className="rounded-md border border-dashed p-3 text-center text-[13px] text-muted-foreground">Captcha (Phase 2)</div>
          <FormError message={serverError} />
          <div className="flex gap-2.5">
            <Button variant="outline" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button type="submit" className="flex-1" disabled={pending}>
              {pending ? "Sending code…" : "Send code"}
            </Button>
          </div>
          <p className="text-center text-[13px] text-muted-foreground">Shared with no more than 5 teachers.</p>
        </form>
      )}

      {step === 3 && created && (
        <form onSubmit={onOtp} noValidate className="flex flex-col gap-4">
          <div>
            <h3 className="text-lg">Enter the 6-digit code</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Sent by SMS to {created.sentTo}.{" "}
              <Button variant="link" size="sm" onClick={() => setStep(2)}>
                Change number
              </Button>
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="enq-otp">One-time code</Label>
            <Input
              id="enq-otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              className="h-14 text-center font-mono text-2xl tracking-[0.5em]"
              aria-invalid={!!otpForm.formState.errors.code}
              {...otpForm.register("code")}
            />
            <FieldError message={otpForm.formState.errors.code?.message} />
          </div>
          <p className="text-sm text-muted-foreground">
            {resendIn > 0 ? (
              <>Didn&apos;t get it? Resend in 0:{String(resendIn).padStart(2, "0")}</>
            ) : (
              <Button variant="link" size="sm" onClick={resend} disabled={pending}>
                Resend code
              </Button>
            )}
          </p>
          <p className="rounded-md bg-surface p-3 text-sm leading-normal text-text-2">
            Your enquiry is sent only after your number is verified and our team has checked it. Up to 5 matching teachers
            {teacher ? `, including ${teacher.name},` : ""} can see your name, number and requirement.
          </p>
          <FormError message={serverError} />
          <div className="flex gap-2.5">
            <Button variant="outline" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button type="submit" className="flex-1" disabled={pending}>
              {pending ? "Checking…" : "Verify and send enquiry"}
            </Button>
          </div>
        </form>
      )}

      {step === 4 && created && (
        <div className="flex flex-col gap-4" role="status">
          <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
          <h3 className="text-2xl">Enquiry received</h3>
          <p className="leading-normal text-text-2">
            Our team checks your enquiry, then sends it to {teacher ? `${teacher.name} and other teachers` : "teachers"} who match it. Up
            to 5 teachers may call you on {created.sentTo}.
          </p>
          <div>
            <p className="font-semibold text-heading">What happens next</p>
            <ol className="mt-2 list-decimal pl-5 text-text-2 [&>li]:mt-1">
              <li>We check your enquiry and send it on.</li>
              <li>Interested teachers call you about timings and fees.</li>
              <li>You decide who to go ahead with.</li>
            </ol>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {similarPath && (
              <Link href={similarPath} className="inline-flex min-h-11 items-center font-semibold">
                See similar tutors
              </Link>
            )}
            {onDone && (
              <Button onClick={onDone} className="ml-auto">
                Done
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
