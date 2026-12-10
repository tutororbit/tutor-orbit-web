import Link from "next/link";
import { PageHeader } from "@/components/content/page-header";
import { Container } from "@/components/layout/container";
import type { LegalDoc } from "@/content/legal/types";

/** Renders a legal draft. The DRAFT banner and lawyer notes stay until a lawyer approves the text. */
export function LegalPage({ doc, path }: { doc: LegalDoc; path: string }) {
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", path: "/" },
          { label: doc.title, path },
        ]}
        title={doc.title}
        intro={`${doc.intro} Last updated {date} · Version [v1.0]`}
      >
        <p role="note" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-[15px] font-semibold text-red-800">
          DRAFT – needs legal review. Not for publishing until a lawyer has approved it.
        </p>
      </PageHeader>
      <Container className="grid gap-10 py-10 lg:grid-cols-[240px_1fr]">
        <nav aria-label="On this page" className="lg:sticky lg:top-20 lg:self-start">
          <p className="mb-2 text-sm font-semibold text-heading">On this page</p>
          <ol className="flex flex-col gap-1.5 text-[15px]">
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-[760px] text-[16px] leading-[1.65] text-text-2">
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-20 pb-4">
              <h2 className="mt-2 mb-3 text-2xl">{s.title}</h2>
              {s.blocks.map((b, i) => {
                switch (b.type) {
                  case "h3":
                    return (
                      <h3 key={i} className="mt-5 mb-2 text-lg">
                        {b.text}
                      </h3>
                    );
                  case "p":
                    return (
                      <p key={i} className="mt-3">
                        {b.text}
                      </p>
                    );
                  case "ul":
                    return (
                      <ul key={i} className="mt-3 list-disc pl-6">
                        {b.items.map((x) => (
                          <li key={x} className="mt-1.5">
                            {x}
                          </li>
                        ))}
                      </ul>
                    );
                  case "note":
                    return (
                      <p key={i} className="mt-3 rounded-md border border-dashed border-highlight bg-highlight/10 px-3 py-2 text-[14px]">
                        <strong>For the lawyer:</strong> {b.text}
                      </p>
                    );
                  case "table":
                    return b.rows ? (
                      <div key={i} className="mt-4 overflow-x-auto rounded-lg border">
                        <table className="w-full text-left text-[15px]">
                          {b.head && (
                            <thead className="bg-surface text-[13px] text-muted-foreground">
                              <tr>
                                {b.head.map((h) => (
                                  <th key={h} scope="col" className="px-4 py-2.5">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                          )}
                          <tbody>
                            {b.rows.map((r) => (
                              <tr key={r[0]} className="border-t align-top">
                                <th scope="row" className="px-4 py-3 font-medium text-heading">
                                  {r[0]}
                                </th>
                                <td className="px-4 py-3">{r[1]}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null;
                }
              })}
            </section>
          ))}
          <p className="mt-8 border-t pt-4 text-[15px]">
            Related: <Link href="/privacy-policy">Privacy policy</Link> · <Link href="/terms">Terms of use</Link> · <Link href="/refund-policy">Refund and coins policy</Link> ·{" "}
            <Link href="/contact">Contact us</Link>
          </p>
        </div>
      </Container>
    </>
  );
}
