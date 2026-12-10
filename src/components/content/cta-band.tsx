import { ButtonLink } from "@/components/layout/button-link";
import { cn } from "@/lib/utils/cn";

type CtaBandProps = {
  title: string;
  text: string;
  action: { label: string; path: string };
  tone?: "light" | "dark";
};

export function CtaBand({ title, text, action, tone = "light" }: CtaBandProps) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-4 rounded-[20px] p-6 md:p-8",
        dark ? "bg-cta-bg" : "border bg-surface",
      )}
    >
      <div className="flex-[1_1_360px]">
        <h2 className={cn("mb-1.5 text-xl md:text-2xl", dark && "text-brand-fg")}>{title}</h2>
        <p className={cn("leading-normal", dark ? "text-cta-text" : "text-muted-foreground")}>{text}</p>
      </div>
      <ButtonLink
        href={action.path}
        className={dark ? "bg-background text-cta-bg hover:bg-brand-soft hover:text-cta-bg" : undefined}
      >
        {action.label}
      </ButtonLink>
    </div>
  );
}
