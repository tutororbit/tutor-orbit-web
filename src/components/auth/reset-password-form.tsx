"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { FieldError, FormError, FormSuccess } from "@/components/enquiry/form-bits";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { resetPassword } from "@/lib/api/auth";
import { resetPasswordSchema, type ResetPasswordValues } from "@/lib/validation/auth";
import { PasswordInput } from "./password-input";

export function ResetPasswordForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();
  const { register, handleSubmit, setError, formState } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { code: "", password: "", confirm: "" },
  });
  const e = formState.errors;

  const onSubmit = handleSubmit((values) =>
    startTransition(async () => {
      setServerError(null);
      const res = await resetPassword(values);
      if (!res.ok) {
        setServerError(res.message);
        for (const [f, m] of Object.entries(res.errors ?? {})) setError(f as keyof ResetPasswordValues, { message: m[0] });
        return;
      }
      setDone(true);
    }),
  );

  if (done) {
    return (
      <div className="flex flex-col gap-4">
        <FormSuccess message="Your password has been changed. Log in with the new password." />
        <Link href="/account/login" className={buttonVariants({ size: "lg" })}>
          Go to login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="code">6-digit code</Label>
        <Input id="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} className="text-center font-heading text-xl tracking-[0.4em]" aria-invalid={!!e.code} aria-describedby="code-err" {...register("code")} />
        <FieldError id="code-err" message={e.code?.message} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="password">New password</Label>
        <PasswordInput id="password" autoComplete="new-password" placeholder="At least 8 characters" aria-invalid={!!e.password} aria-describedby="pw-err" {...register("password")} />
        <FieldError id="pw-err" message={e.password?.message} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="confirm">Confirm new password</Label>
        <PasswordInput id="confirm" autoComplete="new-password" placeholder="Type it again" aria-invalid={!!e.confirm} aria-describedby="confirm-err" {...register("confirm")} />
        <FieldError id="confirm-err" message={e.confirm?.message} />
      </div>
      <FormError message={serverError} />
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Saving…" : "Save new password"}
      </Button>
      <Link href="/account/forgot-password" className="text-center text-[15px]">
        Resend code
      </Link>
    </form>
  );
}
