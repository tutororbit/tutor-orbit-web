import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function AuthCard({ title, intro, children, wide }: { title: string; intro?: ReactNode; children: ReactNode; wide?: boolean }) {
  return (
    <div className={cn("flex w-full flex-col gap-5 self-start rounded-xl border bg-card p-5 shadow-card md:p-8", wide ? "max-w-[720px]" : "max-w-[440px]")}>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-[26px] leading-tight md:text-[30px]">{title}</h1>
        {intro && (typeof intro === "string" ? <p className="text-[15px] leading-normal text-muted-foreground">{intro}</p> : intro)}
      </div>
      {children}
    </div>
  );
}
