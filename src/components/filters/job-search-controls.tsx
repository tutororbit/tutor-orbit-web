"use client";

import { SlidersHorizontal } from "lucide-react";
import { useQueryStates } from "nuqs";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label, NativeSelect } from "@/components/ui/input";
import { jobSearchParsers, type JobSearchState } from "@/lib/search/job-params";
import type { City, Taxonomy } from "@/types/taxonomy";
import { JobFilterPanel } from "./job-filter-panel";

/** Mobile filter sheet + sort for /tutor-jobs/search. */
export function JobSearchToolbar({ taxonomy, cities, activeCount }: { taxonomy: Taxonomy; cities: City[]; activeCount: number }) {
  const [open, setOpen] = useState(false);
  const [{ sort }, setState] = useQueryStates(jobSearchParsers, { shallow: false });
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="lg:hidden">
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Filters{activeCount > 0 ? ` (${activeCount})` : ""}
          </Button>
        </DialogTrigger>
        <DialogContent side="bottom" className="px-4 pt-4">
          <DialogTitle className="font-heading text-xl">Filters</DialogTitle>
          <DialogDescription className="sr-only">Narrow the job list, then tap Apply filters.</DialogDescription>
          <div className="mt-4 overflow-y-auto pb-2">
            <JobFilterPanel taxonomy={taxonomy} cities={cities} idPrefix="m" onApplied={() => setOpen(false)} />
          </div>
        </DialogContent>
      </Dialog>
      <div className="flex items-center gap-2">
        <Label htmlFor="job-sort">Sort by</Label>
        <NativeSelect
          id="job-sort"
          className="h-10 w-auto"
          disabled={pending}
          value={sort ?? "newest"}
          onChange={(e) => {
            const v = e.target.value as NonNullable<JobSearchState["sort"]>;
            startTransition(async () => void (await setState({ sort: v === "newest" ? null : v, page: null })));
          }}
        >
          <option value="newest">Newest</option>
          <option value="spots_left">Most spots left</option>
        </NativeSelect>
      </div>
    </div>
  );
}

/** Button pagination for the noindex jobs search. */
export function JobSearchPagination({ page, lastPage }: { page: number; lastPage: number }) {
  const [, setState] = useQueryStates(jobSearchParsers, { shallow: false, scroll: true });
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
