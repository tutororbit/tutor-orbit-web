export function TeacherCardSkeleton() {
  return (
    <div className="flex animate-pulse gap-4 rounded-lg border bg-card p-5" aria-hidden="true">
      <div className="size-[72px] rounded-xl bg-chip" />
      <div className="flex flex-1 flex-col gap-2.5">
        <div className="h-5 w-40 rounded bg-chip" />
        <div className="h-4 w-64 rounded bg-chip" />
        <div className="h-4 w-full rounded bg-chip" />
        <div className="h-4 w-3/4 rounded bg-chip" />
      </div>
    </div>
  );
}

export function TeacherListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-3" role="status" aria-label="Loading tutors">
      {Array.from({ length: count }, (_, i) => (
        <TeacherCardSkeleton key={i} />
      ))}
    </div>
  );
}
