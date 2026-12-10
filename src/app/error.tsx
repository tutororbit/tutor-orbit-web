"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";

// Root error boundary. Kept light (no data fetching) so it renders even when the API is down.
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main id="main" className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-4 px-4 py-16 md:px-6 md:py-24">
      <p className="font-heading text-5xl font-bold text-brand">500</p>
      <h1 className="text-[30px] md:text-[40px]">Something went wrong on our side</h1>
      <p className="max-w-prose text-lg text-muted-foreground">It&apos;s not you. Please try again in a minute. If you were sending an enquiry, it was not sent yet.</p>
      <div className="flex flex-wrap gap-2.5">
        <Button size="lg" onClick={() => retry()}>
          Try again
        </Button>
        <Link href="/" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Go to home
        </Link>
      </div>
      {typeof error === "object" && error && "digest" in error && typeof error.digest === "string" && <p className="text-[13px] text-muted-foreground">Error reference: {String(error.digest)}</p>}
    </main>
  );
}
