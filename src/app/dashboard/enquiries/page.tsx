import type { Metadata } from "next";
import Link from "next/link";
import { enquiryBadge, enquiryLabel, enquiryWhat } from "@/components/dashboard/enquiry-summary";
import { getMyEnquiries, getMyEnquiryCounts, type EnquiryTab } from "@/lib/api/dashboard";
import { cn } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/format";

export const metadata: Metadata = { title: "Enquiries" };

const TABS: { id: EnquiryTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "direct", label: "Sent to you" },
  { id: "matching", label: "Matching leads" },
  { id: "unlocked", label: "Unlocked" },
  { id: "closed", label: "Closed" },
];

export default async function EnquiriesPage({ searchParams }: PageProps<"/dashboard/enquiries">) {
  const sp = await searchParams;
  const tab = (TABS.find((t) => t.id === sp.tab)?.id ?? "all") as EnquiryTab;
  const page = Math.max(1, Number.parseInt(typeof sp.page === "string" ? sp.page : "1", 10) || 1);
  const [result, counts] = await Promise.all([getMyEnquiries(tab, page), getMyEnquiryCounts()]);
  const list = result.data;
  const { last_page } = result.meta;
  const tabHref = (p: number) => {
    const q = new URLSearchParams();
    if (tab !== "all") q.set("tab", tab);
    if (p > 1) q.set("page", String(p));
    const qs = q.toString();
    return qs ? `/dashboard/enquiries?${qs}` : "/dashboard/enquiries";
  };

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-[28px] md:text-[34px]">Enquiries</h1>
      <nav aria-label="Enquiry filters" className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <Link
            key={t.id}
            href={t.id === "all" ? "/dashboard/enquiries" : `/dashboard/enquiries?tab=${t.id}`}
            aria-current={t.id === tab ? "page" : undefined}
            className={cn(
              "inline-flex min-h-10 shrink-0 items-center rounded-full border px-3.5 text-sm font-medium text-foreground hover:no-underline",
              t.id === tab && "border-brand bg-brand text-brand-fg",
            )}
          >
            {t.label} ({counts[t.id]})
          </Link>
        ))}
      </nav>
      {list.length === 0 ? (
        <p className="rounded-lg border border-dashed p-5 text-[15px] text-muted-foreground">
          Nothing here yet. Matching requirements are sent to approved teachers automatically. <Link href="/tutor-jobs">Browse tutor jobs</Link>
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {list.map((e) => (
            <li key={e.id}>
              <Link href={`/dashboard/enquiries/${e.id}`} className={cn("flex flex-col gap-1 rounded-lg border p-4 text-foreground hover:border-brand hover:no-underline", !e.is_read && "border-brand/40 bg-brand-soft/40")}>
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-heading">
                    {!e.is_read && <span className="sr-only">Unread: </span>}
                    {enquiryLabel(e)}
                  </strong>
                  <span className="rounded-full bg-chip px-2.5 py-0.5 text-[12px] font-semibold text-text-2">{enquiryBadge(e)}</span>
                </span>
                <span className="text-[15px] text-text-2">{enquiryWhat(e)}</span>
                <span className="text-sm text-muted-foreground">
                  {e.locality} · {e.unlock_count} of {e.unlock_limit} unlocked · {formatDate(e.received_at)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {last_page > 1 && (
        <nav aria-label="Enquiry pages" className="flex items-center gap-3 text-sm">
          {page > 1 && <Link href={tabHref(page - 1)}>← Newer</Link>}
          <span className="text-muted-foreground">
            Page {Math.min(page, last_page)} of {last_page}
          </span>
          {page < last_page && <Link href={tabHref(page + 1)}>Older →</Link>}
        </nav>
      )}
    </div>
  );
}
