"use client";

import { useState, useTransition } from "react";
import { FormSuccess } from "@/components/enquiry/form-bits";
import { Button } from "@/components/ui/button";
import { requestDataExport } from "@/lib/api/dashboard-actions";

export function DataPanel() {
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  return (
    <section className="flex flex-col gap-4 rounded-lg border p-5">
      <h2 className="text-lg">Your data</h2>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-heading">Download my data</p>
          <p className="text-[15px] text-text-2">Profile, enquiries and coin history as a file.</p>
        </div>
        <Button
          variant="outline"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              const res = await requestDataExport();
              setMsg(res.ok ? "Request received. We'll email you a download link." : res.message);
            })
          }
        >
          Request download
        </Button>
      </div>
      <FormSuccess message={msg} />
      <div className="flex flex-wrap items-start justify-between gap-3 border-t pt-4">
        <div>
          <p className="font-semibold text-heading">Delete my account</p>
          <p className="text-[15px] text-text-2">Removes your profile from the site. Unused coins are lost. Some payment records are kept as the law requires.</p>
        </div>
        <Button variant="danger" disabled title="Available in Phase 2">
          Delete account
        </Button>
      </div>
      <p className="text-[13px] text-muted-foreground">Account deletion needs a one-time code and goes live with the backend (Phase 2).</p>
    </section>
  );
}
