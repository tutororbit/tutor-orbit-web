"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { saveProfileSection } from "@/lib/api/dashboard-actions";
import type { ProfileSection } from "@/lib/validation/profile";

/** Saves one or more profile sections, maps field errors back to the form, then moves on or refreshes. */
export function useSectionSave<T extends FieldValues>(setError: UseFormSetError<T>, nextHref?: string) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const save = (parts: { section: ProfileSection; values: unknown }[]) =>
    startTransition(async () => {
      setServerError(null);
      setSaved(false);
      for (const p of parts) {
        const res = await saveProfileSection(p.section, p.values);
        if (!res.ok) {
          setServerError(res.message);
          for (const [field, msgs] of Object.entries(res.errors ?? {})) setError(field as Path<T>, { message: msgs[0] });
          return;
        }
      }
      if (nextHref) router.push(nextHref);
      else {
        setSaved(true);
        router.refresh();
      }
    });

  return { save, pending, serverError, saved };
}
