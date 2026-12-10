import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export const fieldClass =
  "h-[46px] w-full min-w-0 rounded-md border border-input bg-background px-3 text-[15px] text-foreground placeholder:text-muted-foreground/80 focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-60 aria-invalid:border-destructive";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input data-slot="input" className={cn(fieldClass, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn(fieldClass, "h-auto min-h-24 py-2.5 leading-normal", className)} {...props} />;
}

/** Native select: best on mobile and needs no JS. */
export function NativeSelect({ className, ...props }: ComponentProps<"select">) {
  return <select data-slot="select" className={cn(fieldClass, "pr-8", className)} {...props} />;
}

export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label data-slot="label" className={cn("text-[13px] font-semibold text-text-2", className)} {...props} />;
}

export function Checkbox({ className, ...props }: Omit<ComponentProps<"input">, "type">) {
  return <input type="checkbox" className={cn("size-5 shrink-0 accent-brand", className)} {...props} />;
}
