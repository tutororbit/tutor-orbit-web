import type { ReactNode } from "react";

/** Every empty state gives a next step. */
export function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-lg border border-dashed bg-surface p-6">
      <h3 className="text-lg">{title}</h3>
      <p className="max-w-prose leading-normal text-muted-foreground">{text}</p>
      {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
    </div>
  );
}
