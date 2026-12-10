"use client";

import { useQueryStates } from "nuqs";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { teacherSearchParsers } from "@/lib/search/teacher-params";

/** Button pagination for /search (noindex), so crawlers get no links to filter combinations. */
export function SearchPagination({ page, lastPage }: { page: number; lastPage: number }) {
  const [, setState] = useQueryStates(teacherSearchParsers, { shallow: false, scroll: true });
  const [pending, startTransition] = useTransition();
  if (lastPage <= 1) return null;
  const go = (p: number) => startTransition(async () => void (await setState({ page: p > 1 ? p : null })));
  return (
    <nav aria-label="Pagination" className="mt-6 flex items-center gap-3">
      <Button variant="outline" disabled={pending || page <= 1} onClick={() => go(page - 1)}>
        Previous
      </Button>
      <span className="text-sm text-muted-foreground">
        Page {page} of {lastPage}
      </span>
      <Button variant="outline" disabled={pending || page >= lastPage} onClick={() => go(page + 1)}>
        Next
      </Button>
    </nav>
  );
}
