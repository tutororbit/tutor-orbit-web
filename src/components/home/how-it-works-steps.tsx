const steps = [
  {
    title: "Search",
    text: "Pick a class, subject and area. Narrow down by fees, experience, board or mode.",
  },
  {
    title: "Compare profiles",
    text: "See qualifications, classes taught, areas served and fees before you reach out.",
  },
  {
    title: "Send an enquiry",
    text: "Tell us what you need and verify your mobile. We check it and send it to matching teachers.",
  },
];

export function HowItWorksSteps() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 pt-10 md:px-6 md:pt-16">
      <h2 className="text-[22px] md:text-[30px]">How it works</h2>
      <ol className="mt-4 grid gap-3 md:mt-6 md:grid-cols-3 md:gap-5">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-2 rounded-lg bg-surface p-6">
            <span
              className="grid size-9 place-items-center rounded-full bg-brand font-heading text-base font-bold text-brand-fg"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <h3 className="mt-1 text-[19px]">{step.title}</h3>
            <p className="leading-normal text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
