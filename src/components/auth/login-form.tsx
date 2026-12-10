"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { FieldError, FormError } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { login } from "@/lib/api/auth";
import { loginSchema, type LoginValues } from "@/lib/validation/auth";
import { PasswordInput } from "./password-input";

export function LoginForm() {
  const next = useSearchParams().get("next") ?? undefined;
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const { register, handleSubmit, setError, formState } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: "", password: "" },
  });
  const e = formState.errors;

  const onSubmit = handleSubmit((values) =>
    startTransition(async () => {
      setServerError(null);
      const res = await login(values, next); // redirects on success
      if (res && !res.ok) {
        setServerError(res.message);
        for (const [f, m] of Object.entries(res.errors ?? {})) setError(f as keyof LoginValues, { message: m[0] });
      }
    }),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="identifier">Mobile number or email</Label>
        <Input id="identifier" autoComplete="username" inputMode="email" aria-invalid={!!e.identifier} aria-describedby="identifier-err" {...register("identifier")} />
        <FieldError id="identifier-err" message={e.identifier?.message} />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <Link href="/account/forgot-password" className="text-sm font-semibold">
            Forgot password?
          </Link>
        </div>
        <PasswordInput id="password" autoComplete="current-password" aria-invalid={!!e.password} aria-describedby="password-err" {...register("password")} />
        <FieldError id="password-err" message={e.password?.message} />
      </div>
      <FormError message={serverError} />
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Logging in…" : "Log in"}
      </Button>
      <p className="text-center text-sm text-muted-foreground">Log in with a one-time code is coming soon.</p>
    </form>
  );
}
