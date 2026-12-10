"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { startCoinCheckout } from "@/lib/api/dashboard-actions";

export function BuyPackButton({ packId }: { packId: number }) {
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex flex-col gap-1.5">
      <Button
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const res = await startCoinCheckout(packId);
            setMsg(res.ok ? null : res.message);
          })
        }
      >
        {pending ? "Starting…" : "Buy"}
      </Button>
      {msg && (
        <p role="status" className="text-[13px] text-muted-foreground">
          {msg}
        </p>
      )}
    </div>
  );
}
