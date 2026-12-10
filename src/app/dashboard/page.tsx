import type { Metadata } from "next";
import Link from "next/link";
import { enquiryLabel, enquiryWhat } from "@/components/dashboard/enquiry-summary";
import { StatusBanner } from "@/components/dashboard/status-banner";
import { buttonVariants } from "@/components/ui/button";
import { getCoinSettings, getMyAccount, getMyEnquiries } from "@/lib/api/dashboard";
import { coins, formatDate, formatPhone } from "@/lib/utils/format";

export const metadata: Metadata = { title: "Overview" };

export default async function DashboardOverview() {
  const [account, enquiries, settings] = await Promise.all([getMyAccount(), getMyEnquiries("all", 1, 5), getCoinSettings()]);
  const recent = enquiries.data.slice(0, 5);
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-[28px] md:text-[34px]">Overview</h1>
      <StatusBanner account={account} />

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Coin balance" value={account.coins.total.toLocaleString("en-IN")} note={account.coins.free > 0 ? `Includes ${account.coins.free} free coins` : "Paid coins never expire"}>
          <Link href="/dashboard/coins" className="text-sm font-semibold">
            Buy coins
          </Link>
        </Stat>
        <Stat label="New enquiries" value={String(account.unread_enquiries)} note={`${account.enquiries_this_month} this month`}>
          <Link href="/dashboard/enquiries" className="text-sm font-semibold">
            Open inbox
          </Link>
        </Stat>
        <Stat label="Profile completeness" value={`${account.profile_completeness}%`}>
          <div className="h-2 overflow-hidden rounded-full bg-chip" role="progressbar" aria-valuenow={account.profile_completeness} aria-valuemin={0} aria-valuemax={100} aria-label="Profile completeness">
            <div className="h-full bg-brand" style={{ width: `${account.profile_completeness}%` }} />
          </div>
        </Stat>
      </div>

      {account.checklist.some((c) => !c.done) && (
        <section className="rounded-lg border p-5">
          <h2 className="text-lg">Finish your profile to appear in search</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {account.checklist.map((c) => (
              <li key={c.label} className="flex items-center justify-between gap-3 text-[15px]">
                <span className={c.done ? "text-success" : "text-text-2"}>
                  {c.done ? "✓ " : "○ "}
                  {c.label}
                </span>
                {!c.done && c.action_path && (
                  <Link href={c.action_path} className="text-sm font-semibold">
                    {c.action_label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-lg">Recent enquiries</h2>
          <Link href="/dashboard/enquiries" className="text-sm font-semibold">
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="mt-3 rounded-lg border border-dashed p-5 text-[15px] text-muted-foreground">
            No enquiries yet. A complete profile with a clear photo gets more enquiries. <Link href="/dashboard/profile">Improve your profile</Link>
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-lg border">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <thead className="bg-surface text-[13px] text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-2.5">Student</th>
                  <th scope="col" className="px-4 py-2.5">Requirement</th>
                  <th scope="col" className="px-4 py-2.5">Area</th>
                  <th scope="col" className="px-4 py-2.5">Received</th>
                  <th scope="col" className="px-4 py-2.5">Contact</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((e) => (
                  <tr key={e.id} className="border-t">
                    <td className="px-4 py-3 font-semibold text-heading">{enquiryLabel(e)}</td>
                    <td className="px-4 py-3 text-text-2">{enquiryWhat(e)}</td>
                    <td className="px-4 py-3 text-text-2">{e.locality}</td>
                    <td className="px-4 py-3 text-text-2">{formatDate(e.received_at)}</td>
                    <td className="px-4 py-3">
                      {e.contact ? (
                        <span className="text-success">Unlocked · {formatPhone(e.contact.phone)}</span>
                      ) : e.state === "open" ? (
                        <Link href={`/dashboard/enquiries/${e.id}`} className={buttonVariants({ size: "sm" })}>
                          Unlock · {coins(e.unlock_cost, e.kind === "direct" ? "[DIRECT]" : "[SHARED]")} coins
                        </Link>
                      ) : (
                        <span className="text-muted-foreground">Closed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-2 text-[13px] text-muted-foreground">
          Unlock costs: {coins(settings.direct_unlock_cost, "[DIRECT]")} coins for enquiries sent to you, {coins(settings.shared_unlock_cost, "[SHARED]")} for matching leads.
        </p>
      </section>
    </div>
  );
}

function Stat({ label, value, note, children }: { label: string; value: string; note?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-heading text-[28px] font-bold text-heading">{value}</p>
      {note && <p className="text-[13px] text-muted-foreground">{note}</p>}
      {children}
    </div>
  );
}
