import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

// shadcn/ui Button pattern, styled with the Tutor Orbit tokens. 44px minimum touch target.
export const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-[18px] text-[15px] font-semibold whitespace-nowrap transition-colors hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[18px] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "border-transparent bg-brand text-brand-fg hover:bg-link-hover hover:text-brand-fg",
        outline: "border-input bg-background text-foreground hover:bg-surface hover:text-foreground",
        ghost: "border-transparent bg-transparent text-foreground hover:bg-surface hover:text-foreground",
        soft: "border-transparent bg-brand-soft text-brand hover:bg-brand-soft hover:text-link-hover",
        danger: "border-transparent bg-destructive text-white hover:bg-destructive/90 hover:text-white",
        link: "min-h-0 border-transparent px-0 text-link underline-offset-4 hover:underline",
      },
      size: {
        default: "",
        sm: "min-h-9 px-3 text-sm",
        lg: "min-h-12 px-6 text-base",
        icon: "size-11 px-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild = false, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : (type ?? "button")}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
