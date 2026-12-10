"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { FieldError, FormError } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { resendPhoneOtp, verifyPhone } from "@/lib/api/auth";
import { verifySchema } from "@/lib/validation/auth";

/** Mobile OTP after registration (UI only in Phase 1: any 6 digits except 000000). */
export function VerifyPhoneForm({ nextHref }: { nextHref: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [resendIn, setResendIn] = useState(45);
  const [pending, startTransition] = useTransition();
  const { register, handleSubmit, setError, formState } = useForm<{ code: string }>({ resolver: zodResolver(verifySchema), defaultValues: { code: "" } });

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const onSubmit = handleSubmit((values) =>
    startTransition(async () => {
      const res = await verifyPhone(values);
      if (!res.ok) {
        setServerError(res.message);
        setError("code", { message: res.errors?.code?.[0] ?? res.message });
        return;
      }
      router.push(nextHref);
    }),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="code">6-digit code</Label>
        <Input
          id="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          className="text-center font-heading text-2xl tracking-[0.5em]"
          aria-invalid={!!formState.errors.code}
          aria-describedby="code-err"
          {...register("code")}
        />
        <FieldError id="code-err" message={formState.errors.code?.message} />
      </div>
      <FormError message={serverError} />
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Checking…" : "Verify mobile"}
      </Button>
      <Button
        variant="ghost"
        disabled={resendIn > 0 || pending}
        onClick={() =>
          startTransition(async () => {
            const res = await resendPhoneOtp();
            if (!res.ok) setServerError(res.message);
            else setResendIn(45);
          })
        }
      >
        {resendIn > 0 ? `Resend code in 0:${String(resendIn).padStart(2, "0")}` : "Resend code"}
      </Button>
    </form>
  );
}
