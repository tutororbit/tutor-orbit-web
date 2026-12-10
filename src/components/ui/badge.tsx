import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap", {
  variants: {
    variant: {
      success: "bg-success-soft text-success",
      brand: "bg-brand-soft text-brand",
      neutral: "bg-chip text-foreground",
      warning: "bg-amber-100 text-amber-900",
      danger: "bg-red-100 text-red-800",
    },
  },
  defaultVariants: { variant: "neutral" },
});

export function Badge({ className, variant, ...props }: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

/** Small grey tag used for subjects, classes and boards. */
export function Tag({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("rounded-full bg-chip px-2.5 py-1 text-[13px] text-foreground", className)} {...props} />;
}
