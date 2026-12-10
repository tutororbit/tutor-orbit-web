export const REGISTER_STEPS = ["Account", "Subjects and location", "Experience", "Fees and bio", "Photo and documents", "Review and submit"] as const;

/** "Step N of 6 · Label" with a progress bar. */
export function StepHeader({ step }: { step: number }) {
  const total = REGISTER_STEPS.length;
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold text-brand">
        Step {step} of {total} · {REGISTER_STEPS[step - 1]}
      </p>
      <div className="h-1.5 overflow-hidden rounded-full bg-chip" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step} aria-label="Registration progress">
        <div className="h-full rounded-full bg-brand" style={{ width: `${(step / total) * 100}%` }} />
      </div>
    </div>
  );
}
