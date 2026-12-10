import Link from "next/link";
import { withPage } from "@/lib/utils/paths";
import { cn } from "@/lib/utils/cn";

/**
 * Crawlable ?page=N links for indexable listing pages. Page 1 never carries ?page=1.
 * Shows first, last and a window around the current page.
 */
export function PaginationLinks({ basePath, page, lastPage }: { basePath: string; page: number; lastPage: number }) {
  if (lastPage <= 1) return null;
  const pages = [...new Set([1, page - 1, page, page + 1, lastPage])].filter((p) => p >= 1 && p <= lastPage).sort((a, b) => a - b);
  const item = "inline-grid min-h-11 min-w-11 place-items-center rounded-md border px-3 text-sm font-semibold";
  return (
    <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center gap-2">
      {page > 1 && (
        <Link href={withPage(basePath, page - 1)} rel="prev" className={cn(item, "text-foreground")}>
          Previous
        </Link>
      )}
      {pages.map((p, i) => (
        <span key={p} className="contents">
          {i > 0 && p - pages[i - 1]! > 1 && <span aria-hidden="true">…</span>}
          {p === page ? (
            <span aria-current="page" className={cn(item, "border-brand bg-brand text-brand-fg")}>
              {p}
            </span>
          ) : (
            <Link href={withPage(basePath, p)} className={cn(item, "text-foreground")}>
              {p}
            </Link>
          )}
        </span>
      ))}
      {page < lastPage && (
        <Link href={withPage(basePath, page + 1)} rel="next" className={cn(item, "text-foreground")}>
          Next
        </Link>
      )}
    </nav>
  );
}
