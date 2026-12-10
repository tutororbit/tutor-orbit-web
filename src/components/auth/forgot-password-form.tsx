"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { FieldError, FormError } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { requestPasswordReset } from "@/lib/api/auth";
import { forgotPasswordSchema } from "@/lib/validation/auth";

export function ForgotPasswordForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const { register, handleSubmit, formState } = useForm<{ identifier: string }>({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { identifier: "" } });

  const onSubmit = handleSubmit((values) =>
    startTransition(async () => {
      const res = await requestPasswordReset(values);
      if (!res.ok) return setServerError(res.message);
      router.push("/account/reset-password");
    }),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="identifier">Mobile number or email</Label>
        <Input id="identifier" autoComplete="username" aria-invalid={!!formState.errors.identifier} aria-describedby="id-err" {...register("identifier")} />
        <FieldError id="id-err" message={formState.errors.identifier?.message} />
      </div>
      <FormError message={serverError} />
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Sending…" : "Send code"}
      </Button>
      <Link href="/account/login" className="text-center text-[15px]">
        Back to login
      </Link>
      <p className="text-sm text-muted-foreground">If we find an account, the code arrives in a minute. Check spam for email.</p>
    </form>
  );
}
