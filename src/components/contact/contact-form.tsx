"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { FieldError, FormError, FormSuccess } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { Checkbox, Input, Label, NativeSelect, Textarea } from "@/components/ui/input";
import { submitContactMessage } from "@/lib/api/enquiries";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";

type Out = z.output<typeof contactSchema>;
const TOPICS = ["general", "enquiry", "teacher", "coins", "report", "other"] as const;

export function ContactForm() {
  const params = useSearchParams();
  const topicParam = params.get("topic");
  const tutor = params.get("tutor");
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const { register, handleSubmit, setError, formState } = useForm<ContactInput, unknown, Out>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      role: "student",
      email: "",
      phone: "",
      topic: (TOPICS as readonly string[]).includes(topicParam ?? "") ? (topicParam as ContactInput["topic"]) : "general",
      message: tutor && /^\d+$/.test(tutor) ? `Reporting tutor profile #${tutor}: ` : "",
      consent: false as unknown as true,
      website: "",
    },
  });
  const e = formState.errors;

  const onSubmit = handleSubmit((values) =>
    startTransition(async () => {
      setServerError(null);
      const res = await submitContactMessage(values);
      if (!res.ok) {
        setServerError(res.message);
        for (const [f, m] of Object.entries(res.errors ?? {})) setError(f as keyof ContactInput, { message: m[0] });
        return;
      }
      setDone(true);
    }),
  );

  if (done) return <FormSuccess message="Thanks, your message has been sent. We'll reply by email." />;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-name">Your name</Label>
          <Input id="c-name" autoComplete="name" aria-invalid={!!e.name} {...register("name")} />
          <FieldError message={e.name?.message} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-role">I am a</Label>
          <NativeSelect id="c-role" {...register("role")}>
            <option value="student">Parent or student</option>
            <option value="teacher">Teacher</option>
            <option value="other">Other</option>
          </NativeSelect>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-email">Email</Label>
          <Input id="c-email" type="email" autoComplete="email" placeholder="name@example.com" aria-invalid={!!e.email} {...register("email")} />
          <FieldError message={e.email?.message} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-phone">Mobile (optional)</Label>
          <Input id="c-phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="90000 00000" aria-invalid={!!e.phone} {...register("phone")} />
          <FieldError message={e.phone?.message} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="c-topic">Topic</Label>
        <NativeSelect id="c-topic" {...register("topic")}>
          <option value="general">General question</option>
          <option value="enquiry">Problem with an enquiry</option>
          <option value="teacher">Problem with a teacher</option>
          <option value="coins">Coins and payments</option>
          <option value="report">Report a profile</option>
          <option value="other">Other</option>
        </NativeSelect>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="c-msg">Message</Label>
        <Textarea id="c-msg" rows={5} aria-invalid={!!e.message} {...register("message")} />
        <FieldError message={e.message?.message} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="c-website">Website</label>
        <input id="c-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <label className="flex items-start gap-2.5 text-[15px]">
        <Checkbox className="mt-0.5" {...register("consent")} />
        <span>
          I agree to Tutor Orbit using these details to reply, as in the <Link href="/privacy-policy">privacy policy</Link>.
        </span>
      </label>
      <FieldError message={e.consent?.message} />
      <p className="text-[13px] text-muted-foreground">Captcha check goes here (Phase 2, verified on the server).</p>
      <FormError message={serverError} />
      <Button type="submit" size="lg" className="self-start" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
