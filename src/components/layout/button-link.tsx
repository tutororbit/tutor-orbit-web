import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "outline";
};

/** A link styled as a button (44px touch target). For actions that navigate, not for form submits. */
export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-[18px] text-[15px] font-semibold hover:no-underline",
        variant === "primary" && "border-transparent bg-brand text-brand-fg hover:bg-link-hover hover:text-brand-fg",
        variant === "outline" && "border-input bg-background text-foreground hover:bg-surface hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
