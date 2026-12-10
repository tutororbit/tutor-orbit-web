import type { ReactNode } from "react";

export function IconTile({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-11 flex-none place-items-center rounded-xl bg-brand-soft text-brand" aria-hidden="true">
      {children}
    </span>
  );
}
