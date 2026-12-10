"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * "Find a tutor" / "Find tutor jobs" switch for the home hero. Both forms are server-rendered;
 * this only toggles which one is visible. Without JS the tutor form shows.
 */
export function HeroSearchTabs({ tutors, jobs, tutorLinks, jobLinks }: { tutors: ReactNode; jobs: ReactNode; tutorLinks: ReactNode; jobLinks: ReactNode }) {
  const [tab, setTab] = useState<"tutors" | "jobs">("tutors");
  const tabClass = (on: boolean) =>
    cn("min-h-11 rounded-full px-4 text-sm font-semibold", on ? "bg-brand text-brand-fg" : "bg-background text-foreground border hover:bg-chip");
  return (
    <div className="flex w-full flex-col gap-3 md:items-center">
      <div role="tablist" aria-label="Search type" className="flex gap-2">
        <button type="button" role="tab" id="tab-tutors" aria-controls="panel-tutors" aria-selected={tab === "tutors"} className={tabClass(tab === "tutors")} onClick={() => setTab("tutors")}>
          Find a tutor
        </button>
        <button type="button" role="tab" id="tab-jobs" aria-controls="panel-jobs" aria-selected={tab === "jobs"} className={tabClass(tab === "jobs")} onClick={() => setTab("jobs")}>
          Find tutor jobs
        </button>
      </div>
      <div role="tabpanel" id="panel-tutors" aria-labelledby="tab-tutors" hidden={tab !== "tutors"} className="flex w-full flex-col gap-3 md:items-center">
        {tutors}
        {tutorLinks}
      </div>
      <div role="tabpanel" id="panel-jobs" aria-labelledby="tab-jobs" hidden={tab !== "jobs"} className="flex w-full flex-col gap-3 md:items-center">
        {jobs}
        {jobLinks}
      </div>
    </div>
  );
}
