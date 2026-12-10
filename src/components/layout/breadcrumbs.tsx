import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import type { Crumb } from "@/types/landing";

/** Visible breadcrumb trail plus BreadcrumbList JSON-LD. The last crumb is the current page (not a link). */
export function Breadcrumbs({ items, withJsonLd = true }: { items: Crumb[]; withJsonLd?: boolean }) {
  return (
    <>
      {withJsonLd && <JsonLd data={breadcrumbJsonLd(items)} />}
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={c.path + i} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true">/</span>}
                {last ? (
                  <span aria-current="page" className="text-foreground">
                    {c.label}
                  </span>
                ) : (
                  <Link href={c.path} className="text-muted-foreground">
                    {c.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
