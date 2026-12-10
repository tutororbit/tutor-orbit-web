"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { FormSuccess } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { ChipToggle } from "@/components/ui/chip-toggle";
import { markHired, setFollowUp } from "@/lib/api/dashboard-actions";
import type { FollowUpStatus } from "@/types/account";

const STATUSES: { id: FollowUpStatus; label: string }[] = [
  { id: "contacted", label: "Contacted" },
  { id: "demo_scheduled", label: "Demo scheduled" },
  { id: "not_reachable", label: "Not reachable" },
  { id: "not_interested", label: "Not interested" },
];

export function FollowUpPanel({ id, status, hired }: { id: number; status: FollowUpStatus | null; hired: boolean }) {
  const router = useRouter();
  const [current, setCurrent] = useState(status);
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2 className="text-lg">Where are you with this student?</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <ChipToggle
              key={s.id}
              pressed={current === s.id}
              disabled={pending}
              onClick={() =>
                startTransition(async () => {
                  setCurrent(s.id);
                  await setFollowUp(id, s.id);
                })
              }
            >
              {s.label}
            </ChipToggle>
          ))}
        </div>
        <p className="mt-2 text-[13px] text-muted-foreground">Only you see this. It helps you keep track of leads.</p>
      </section>
      <section className="rounded-lg border p-4">
        <h2 className="text-lg">Got this student?</h2>
        {hired ? (
          <FormSuccess message="Marked as hired. This enquiry is closed for other teachers." />
        ) : (
          <>
            <p className="mt-1 text-[15px] text-text-2">
              Mark it as hired. The enquiry closes, nobody else can unlock it, and teachers who already unlocked are told the student has found a tutor. We send the student an SMS to
              confirm.
            </p>
            <div className="mt-3 flex gap-2">
              {confirming ? (
                <>
                  <Button
                    disabled={pending}
                    onClick={() =>
                      startTransition(async () => {
                        await markHired(id);
                        router.refresh();
                      })
                    }
                  >
                    Yes, mark as hired
                  </Button>
                  <Button variant="outline" onClick={() => setConfirming(false)}>
                    Cancel
                  </Button>
                </>
              ) : (
                <Button variant="soft" onClick={() => setConfirming(true)}>
                  Mark as hired
                </Button>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
