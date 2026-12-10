import Link from "next/link";
import type { LandingLinkGroup } from "@/types/landing";

/** Renders landing link groups. Links without a path are plain text (target not indexable). */
export function LinkGroup({ group, headingLevel = "h2" }: { group: LandingLinkGroup; headingLevel?: "h2" | "h3" }) {
  if (group.links.length === 0) return null;
  const Heading = headingLevel;

  if (group.style === "cards") {
    return (
      <section>
        <Heading className="text-[22px] md:text-[28px]">{group.title}</Heading>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
          {group.links.map((l) => (
            <li key={l.label}>
              {l.path ? (
                <Link
                  href={l.path}
                  className="flex h-full flex-col gap-0.5 rounded-lg border bg-card p-4 text-foreground hover:border-brand hover:text-foreground hover:no-underline"
                >
                  <strong className="text-base">{l.label}</strong>
                  {l.note && <span className="text-[13px] text-muted-foreground">{l.note}</span>}
                </Link>
              ) : (
                <div className="flex h-full flex-col gap-0.5 rounded-lg border border-dashed bg-surface p-4">
                  <span className="text-base font-semibold text-text-2">{l.label}</span>
                  {l.note && <span className="text-[13px] text-muted-foreground">{l.note}</span>}
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  if (group.style === "chips") {
    return (
      <section>
        <Heading className="text-[22px] md:text-[28px]">{group.title}</Heading>
        <ul className="mt-4 flex flex-wrap gap-2">
          {group.links.map((l) => (
            <li key={l.label}>
              {l.path ? (
                <Link href={l.path} className="inline-flex min-h-10 items-center rounded-full bg-brand-soft px-3.5 text-sm font-medium text-brand">
                  {l.label}
                </Link>
              ) : (
                <span className="inline-flex min-h-10 items-center rounded-full bg-chip px-3.5 text-sm text-muted-foreground">{l.label}</span>
              )}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section>
      <Heading className="mb-3 font-sans text-base font-semibold">{group.title}</Heading>
      <ul className="flex flex-col gap-2 text-[15px]">
        {group.links.map((l) => (
          <li key={l.label}>{l.path ? <Link href={l.path}>{l.label}</Link> : <span className="text-muted-foreground">{l.label}</span>}</li>
        ))}
      </ul>
    </section>
  );
}
