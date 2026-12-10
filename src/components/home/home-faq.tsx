import { FaqAccordion } from "@/components/content/faq-accordion";
import type { Faq } from "@/types/landing";

export type FaqItem = Faq;

export function HomeFaq({ items }: { items: FaqItem[] }) {
  return (
    <section className="mx-auto w-full max-w-[800px] px-4 pt-10 pb-12 md:px-6 md:pt-16 md:pb-[72px]">
      <h2 className="mb-5 text-[22px] md:text-[30px]">Questions parents ask</h2>
      <FaqAccordion items={items} />
    </section>
  );
}
