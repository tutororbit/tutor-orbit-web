import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import type { Crumb } from "@/types/landing";

/** Simple header for static pages: breadcrumbs, H1, intro line. */
export function PageHeader({ crumbs, title, intro, children }: { crumbs: Crumb[]; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="border-b bg-surface">
      <Container className="flex flex-col gap-3 py-8 md:py-12">
        <Breadcrumbs items={crumbs} />
        <h1 className="text-[30px] leading-tight md:text-[44px]">{title}</h1>
        {intro && <p className="max-w-[680px] text-base leading-normal text-muted-foreground md:text-lg">{intro}</p>}
        {children}
      </Container>
    </section>
  );
}
