"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { tutorsPath } from "@/lib/utils/paths";
import type { TaxonomyRef } from "@/types/common";
import type { TeacherSummary } from "@/types/teacher";
import { EnquiryFlow } from "./enquiry-flow";

type EnquiryButtonProps = {
  teacher: Pick<TeacherSummary, "id" | "name" | "levels" | "subjects" | "modes" | "city" | "localities" | "is_paused">;
  boards: TaxonomyRef[];
  label?: string;
  size?: "sm" | "default" | "lg";
  className?: string;
};

/** "Contact" button that opens the enquiry modal with the teacher preselected. */
export function EnquiryButton({ teacher, boards, label = "Contact", size = "default", className }: EnquiryButtonProps) {
  const [open, setOpen] = useState(false);
  const [key, setKey] = useState(0);

  if (teacher.is_paused) {
    return (
      <Button size={size} variant="outline" disabled className={className}>
        Not taking students
      </Button>
    );
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setKey((k) => k + 1); // fresh form next time
      }}
    >
      <DialogTrigger asChild>
        <Button size={size} className={className}>
          {label}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <div className="border-b px-5 pt-4 pb-3 pr-14">
          <DialogTitle className="font-heading text-xl font-semibold text-heading">Contact {teacher.name}</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {teacher.localities[0]?.name ? `${teacher.localities[0].name}, ` : ""}
            {teacher.city.name}
          </DialogDescription>
        </div>
        <div className="overflow-y-auto px-5 py-4">
          <EnquiryFlow
            key={key}
            teacher={{ id: teacher.id, name: teacher.name }}
            options={{ levels: teacher.levels, subjects: teacher.subjects, boards, modes: teacher.modes }}
            similarPath={tutorsPath({ city: teacher.city.slug })}
            onDone={() => setOpen(false)}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
