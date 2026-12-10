"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

/** Uses the native share sheet on phones, otherwise copies the link. */
export function ShareProfileButton({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={async () => {
        if (navigator.share) {
          await navigator.share({ url, title }).catch(() => {});
          return;
        }
        await navigator.clipboard?.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }}
    >
      <Share2 className="size-4" aria-hidden="true" />
      {copied ? "Link copied" : "Share profile"}
    </Button>
  );
}
