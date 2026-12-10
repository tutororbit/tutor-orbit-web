import Link from "next/link";
import { Tag } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { formatDate, modeLabel, timeLabel } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";
import type { TutorJob } from "@/types/job";

const STATUS: Record<TutorJob["status"], { label: string; className: string }> = {
  open: { label: "Open", className: "bg-success-soft text-success" },
  closed: { label: "Closed", className: "bg-chip text-text-2" },
  filled: { label: "Filled", className: "bg-chip text-text-2" },
};

/** Anonymised requirement. Never shows student name or phone. */
export function JobCard({ job: j, headingLevel = "h3" }: { job: TutorJob; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const status = STATUS[j.status];
  const open = j.status === "open" && j.unlock_count < j.unlock_limit;
  const facts = [
    j.locality ? `${j.locality.name}, ${j.city.name}` : j.mode === "online" ? "Online" : j.city.name,
    modeLabel[j.mode],
    j.board?.name ?? null,
    j.preferred_times.map((t) => timeLabel[t]).join(", "),
  ].filter(Boolean) as string[];

  return (
    <article className="flex flex-col gap-3 rounded-lg border bg-card p-4 md:flex-row md:items-center md:p-5">
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Heading className="font-heading text-lg">{j.title}</Heading>
          <span className={cn("rounded-full px-2.5 py-0.5 text-[12px] font-semibold", status.className)}>
            {status.label}
            {j.status === "closed" && ` · ${j.unlock_count} unlocked`}
          </span>
        </div>
        <ul className="flex flex-wrap gap-1.5" aria-label="Requirement details">
          {facts.map((f) => (
            <li key={f}>
              <Tag>{f}</Tag>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground">Posted {formatDate(j.posted_at)} · Mobile verified · Checked by our team</p>
      </div>
      <div className="flex shrink-0 items-center justify-between gap-4 border-t pt-3 md:w-48 md:flex-col md:items-stretch md:border-t-0 md:border-l md:pt-0 md:pl-4">
        <p className="text-sm text-text-2">
          Teachers unlocked{" "}
          <strong className="text-heading">
            {j.unlock_count} of {j.unlock_limit}
          </strong>
        </p>
        {open ? (
          <Link href={`${siteConfig.loginPath}?next=/dashboard/enquiries/${j.id}`} rel="nofollow" className={buttonVariants({ size: "sm" })}>
            Log in to unlock
          </Link>
        ) : (
          <span className={buttonVariants({ size: "sm", variant: "outline", className: "pointer-events-none opacity-60" })} aria-disabled="true">
            No longer available
          </span>
        )}
      </div>
    </article>
  );
}
