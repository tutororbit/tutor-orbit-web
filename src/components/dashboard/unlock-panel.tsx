"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { FormError, FormSuccess } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { dismissEnquiry, reportEnquiry, unlockEnquiry } from "@/lib/api/dashboard-actions";
import type { ReportReason } from "@/types/account";

const REASONS: { id: ReportReason; label: string }[] = [
  { id: "spam", label: "Spam or advertising" },
  { id: "fake_number", label: "Number is wrong or fake" },
  { id: "wrong_details", label: "Details don't match" },
  { id: "abusive", label: "Abusive or unsafe" },
  { id: "other", label: "Something else" },
];

export function UnlockPanel({ id, costLabel, canUnlock }: { id: number; costLabel: string; canUnlock: boolean }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [needCoins, setNeedCoins] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [reporting, setReporting] = useState(false);
  const [reason, setReason] = useState<ReportReason>("spam");
  const [note, setNote] = useState("");

  const unlock = () =>
    startTransition(async () => {
      setError(null);
      const res = await unlockEnquiry(id);
      if (!res.ok) {
        setError(res.message);
        setNeedCoins(!!res.errors?.coins);
        return;
      }
      router.refresh();
    });

  return (
    <div className="flex flex-col gap-3">
      <FormError message={error} />
      {needCoins && (
        <Link href="/dashboard/coins" className="font-semibold">
          Buy coins
        </Link>
      )}
      <FormSuccess message={notice} />
      <div className="flex flex-wrap gap-2">
        {canUnlock && (
          <Button size="lg" onClick={unlock} disabled={pending}>
            {pending ? "Unlocking…" : `Unlock for ${costLabel} coins`}
          </Button>
        )}
        <Button
          variant="outline"
          size="lg"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              await dismissEnquiry(id);
              router.push("/dashboard/enquiries");
            })
          }
        >
          Not interested
        </Button>
      </div>
      {!reporting ? (
        <Button variant="ghost" size="sm" className="self-start" disabled={pending} onClick={() => setReporting(true)}>
          Report this enquiry
        </Button>
      ) : (
        <form
          className="flex flex-col gap-2 rounded-lg border p-3"
          onSubmit={(ev) => {
            ev.preventDefault();
            startTransition(async () => {
              const res = await reportEnquiry(id, { reason, note });
              if (res.ok) {
                setReporting(false);
                setNotice("Thanks. Our team will check this enquiry.");
              } else {
                setError(res.message);
              }
            });
          }}
        >
          <label htmlFor="report-reason" className="text-sm font-semibold">
            What&apos;s wrong?
          </label>
          <select
            id="report-reason"
            value={reason}
            onChange={(ev) => setReason(ev.target.value as ReportReason)}
            className="min-h-11 rounded-md border bg-background px-3 text-[15px]"
          >
            {REASONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <label htmlFor="report-note" className="text-sm font-semibold">
            Details (optional)
          </label>
          <textarea
            id="report-note"
            value={note}
            maxLength={500}
            rows={3}
            onChange={(ev) => setNote(ev.target.value)}
            className="rounded-md border bg-background px-3 py-2 text-[15px]"
          />
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={pending}>
              {pending ? "Sending…" : "Send report"}
            </Button>
            <Button type="button" variant="ghost" size="sm" disabled={pending} onClick={() => setReporting(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
