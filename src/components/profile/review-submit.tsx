"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { FieldError, FormError } from "@/components/enquiry/form-bits";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/input";
import { submitProfileForReview } from "@/lib/api/dashboard-actions";

export type ReviewRow = { title: string; summary: string; editHref: string; complete: boolean };

export function ReviewSubmit({ rows, backHref }: { rows: ReviewRow[]; backHref?: string }) {
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const incomplete = rows.filter((r) => !r.complete);

  const submit = () =>
    startTransition(async () => {
      setError(null);
      if (!confirm) return setFieldError("Please confirm before submitting.");
      const res = await submitProfileForReview({ confirm: true });
      if (!res.ok) return setError(res.message);
      router.push("/dashboard");
    });

  return (
    <div className="flex flex-col gap-5">
      <ul className="divide-y rounded-lg border">
        {rows.map((r) => (
          <li key={r.title} className="flex items-start justify-between gap-4 p-4">
            <div>
              <h2 className="text-base">{r.title}</h2>
              <p className="text-[15px] text-text-2">{r.summary || "Not filled in yet"}</p>
              {!r.complete && <p className="text-[13px] font-semibold text-destructive">Needs attention</p>}
            </div>
            <Link href={r.editHref} className="text-sm font-semibold">
              Edit
            </Link>
          </li>
        ))}
      </ul>
      <label className="flex items-start gap-2.5 text-[15px]">
        <Checkbox className="mt-0.5" checked={confirm} onChange={(e) => { setConfirm(e.target.checked); setFieldError(null); }} />
        <span>
          I confirm these details are true and agree to the <Link href="/terms">terms</Link> and <Link href="/privacy-policy">privacy policy</Link>.
        </span>
      </label>
      <FieldError message={fieldError ?? undefined} />
      <p className="text-sm text-muted-foreground">Our team reviews every profile before it goes live. We&apos;ll text and email you when it&apos;s approved.</p>
      <FormError message={error ?? (incomplete.length ? `Finish ${incomplete.map((r) => r.title.toLowerCase()).join(", ")} before submitting.` : null)} />
      <div className="flex gap-2">
        {backHref && (
          <Link href={backHref} className={buttonVariants({ variant: "outline" })}>
            Back
          </Link>
        )}
        <Button onClick={submit} disabled={pending || incomplete.length > 0}>
          {pending ? "Submitting…" : "Submit for review"}
        </Button>
      </div>
    </div>
  );
}
