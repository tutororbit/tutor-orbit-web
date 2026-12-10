"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { FieldError, FormError } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { registerAccount, sendEmailCode } from "@/lib/api/auth";
import { registerAccountSchema, type RegisterAccountInput } from "@/lib/validation/auth";
import { PasswordInput } from "./password-input";

export function RegisterAccountForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [codeSentTo, setCodeSentTo] = useState<string | null>(null);
  const [resendIn, setResendIn] = useState(0);
  const [pending, startTransition] = useTransition();
  const { register, handleSubmit, setError, getValues, formState } = useForm<RegisterAccountInput>({
    resolver: zodResolver(registerAccountSchema),
    defaultValues: { name: "", phone: "", email: "", email_code: "", password: "" },
  });
  const e = formState.errors;

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const sendCode = () =>
    startTransition(async () => {
      const email = getValues("email");
      const res = await sendEmailCode(email);
      if (!res.ok) return setError("email", { message: res.errors?.email?.[0] ?? res.message });
      setCodeSentTo(email);
      setResendIn(45);
    });

  const onSubmit = handleSubmit((values) =>
    startTransition(async () => {
      setServerError(null);
      const res = await registerAccount(values);
      if (!res.ok) {
        setServerError(res.message);
        for (const [f, m] of Object.entries(res.errors ?? {})) setError(f as keyof RegisterAccountInput, { message: m[0] });
        return;
      }
      router.push("/account/verify");
    }),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">Full name</Label>
        <Input id="name" autoComplete="name" aria-invalid={!!e.name} aria-describedby="name-hint name-err" {...register("name")} />
        <p id="name-hint" className="text-[13px] text-muted-foreground">
          Shown on your profile as first name and last initial.
        </p>
        <FieldError id="name-err" message={e.name?.message} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="phone">Mobile number</Label>
        <div className="flex">
          <span className="grid h-[46px] place-items-center rounded-l-md border border-r-0 bg-surface px-3 text-[15px] text-text-2">+91</span>
          <Input id="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="90000 00000" className="rounded-l-none" aria-invalid={!!e.phone} aria-describedby="phone-err" {...register("phone")} />
        </div>
        <FieldError id="phone-err" message={e.phone?.message} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Email</Label>
        <div className="flex gap-2">
          <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!e.email} aria-describedby="email-err" {...register("email")} />
          <Button variant="outline" onClick={sendCode} disabled={pending || resendIn > 0} className="h-[46px] shrink-0">
            {codeSentTo ? "Resend" : "Send code"}
          </Button>
        </div>
        <FieldError id="email-err" message={e.email?.message} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email_code">Email code</Label>
        <Input id="email_code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="6-digit code" aria-invalid={!!e.email_code} aria-describedby="code-hint code-err" {...register("email_code")} />
        <p id="code-hint" className="text-[13px] text-muted-foreground" aria-live="polite">
          {codeSentTo ? `Sent to ${codeSentTo}.${resendIn > 0 ? ` Resend in 0:${String(resendIn).padStart(2, "0")}` : ""}` : "Tap Send code to get a code by email."}
        </p>
        <FieldError id="code-err" message={e.email_code?.message} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="password">Password</Label>
        <PasswordInput id="password" autoComplete="new-password" aria-invalid={!!e.password} aria-describedby="pw-hint pw-err" {...register("password")} />
        <p id="pw-hint" className="text-[13px] text-muted-foreground">
          At least 8 characters, with a number.
        </p>
        <FieldError id="pw-err" message={e.password?.message} />
      </div>
      <FormError message={serverError} />
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Creating account…" : "Verify and continue"}
      </Button>
    </form>
  );
}
