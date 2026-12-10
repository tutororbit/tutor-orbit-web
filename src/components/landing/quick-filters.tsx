import type { TeacherFilters } from "@/types/teacher";

/**
 * Filter chips on landing pages. Each is a submit button in a GET form to /search,
 * so they never create crawlable links to filter combinations.
 */
export function QuickFilters({ chips }: { chips: { label: string; filters: TeacherFilters }[] }) {
  if (chips.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2" aria-label="Narrow down">
      {chips.map((chip) => (
        <form key={chip.label} action="/search" method="get">
          {Object.entries(chip.filters).flatMap(([key, value]) => {
            if (value == null || value === "" || key === "sort") return [];
            if (Array.isArray(value)) return [<input key={key} type="hidden" name={key} value={value.join(",")} />];
            return [<input key={key} type="hidden" name={key} value={String(value)} />];
          })}
          <button type="submit" className="inline-flex min-h-10 items-center rounded-full border border-input bg-background px-3.5 text-sm font-medium hover:bg-surface">
            {chip.label}
          </button>
        </form>
      ))}
    </div>
  );
}
