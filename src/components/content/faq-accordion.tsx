import { Minus, Plus } from "lucide-react";
import type { Faq } from "@/types/landing";

/** Native <details> accordion: keyboard accessible, no client JS, answers stay in the HTML. */
export function FaqAccordion({ items, firstOpen = true }: { items: Faq[]; firstOpen?: boolean }) {
  return (
    <div className="border-t">
      {items.map((item, i) => (
        <details key={item.question} className="group border-b py-[18px]" open={firstOpen && i === 0}>
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-heading [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus className="size-5 flex-none group-open:hidden" aria-hidden="true" />
            <Minus className="hidden size-5 flex-none group-open:block" aria-hidden="true" />
          </summary>
          <p className="mt-2.5 leading-[1.55] text-muted-foreground">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
