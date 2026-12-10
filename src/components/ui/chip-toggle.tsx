"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

/** Pill toggle button (aria-pressed) used for class, subject, mode and time pickers. */
export function ChipToggle({ pressed, className, ...props }: ComponentProps<"button"> & { pressed: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "inline-flex min-h-10 items-center rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand",
        pressed ? "border-brand bg-brand text-brand-fg" : "border-input bg-background text-foreground hover:bg-surface",
        className,
      )}
      {...props}
    />
  );
}
