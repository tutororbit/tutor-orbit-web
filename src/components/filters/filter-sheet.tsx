"use client";

import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Taxonomy } from "@/types/taxonomy";
import { TeacherFilterPanel } from "./teacher-filter-panel";

/** Mobile bottom-sheet with the same filter panel as the desktop sidebar. */
export function FilterSheet({ taxonomy, activeCount, inferredState }: { taxonomy: Taxonomy; activeCount: number; inferredState?: string | null }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="lg:hidden">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filters{activeCount > 0 ? ` (${activeCount})` : ""}
        </Button>
      </DialogTrigger>
      <DialogContent side="bottom" className="px-4 pt-4">
        <DialogTitle className="font-heading text-xl">Filters</DialogTitle>
        <DialogDescription className="sr-only">Narrow the tutor list, then tap Apply filters.</DialogDescription>
        <div className="mt-4 overflow-y-auto pb-2">
          <TeacherFilterPanel taxonomy={taxonomy} idPrefix="m" inferredState={inferredState} onApplied={() => setOpen(false)} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
