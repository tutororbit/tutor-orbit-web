/** Numbered step cards used on how-it-works, for-teachers and about. */
export function NumberedSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="flex flex-col gap-2 rounded-lg bg-surface p-5">
          <span className="grid size-9 place-items-center rounded-full bg-brand font-heading font-bold text-brand-fg" aria-hidden="true">
            {i + 1}
          </span>
          <h3 className="mt-1 text-[18px]">{s.title}</h3>
          <p className="leading-normal text-muted-foreground">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
