import type { Metadata } from "next";
import Link from "next/link";
import { BuyPackButton } from "@/components/dashboard/buy-pack-button";
import { getMyCoins } from "@/lib/api/dashboard";
import { coins, formatDate, inr } from "@/lib/utils/format";

export const metadata: Metadata = { title: "Coins and payments" };

const PAYMENT_STATUS = { pending: "Pending", paid: "Paid", failed: "Failed", refunded: "Refunded" } as const;

export default async function CoinsPage() {
  const { balance, transactions, packs, payments, settings } = await getMyCoins();
  const direct = coins(settings.direct_unlock_cost, "[DIRECT]");
  const shared = coins(settings.shared_unlock_cost, "[SHARED]");
  const gst = settings.gst_percent != null ? `${settings.gst_percent}%` : "[GST %]";
  const popular = packs[1] ?? packs[0];

  return (
    <div className="flex flex-col gap-7">
      <h1 className="text-[28px] md:text-[34px]">Coins and payments</h1>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Coin balance</p>
          <p className="font-heading text-[32px] font-bold text-heading">{balance.total.toLocaleString("en-IN")}</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Free coins</p>
          <p className="font-heading text-2xl font-bold text-heading">{balance.free.toLocaleString("en-IN")}</p>
          <p className="text-[13px] text-muted-foreground">
            Welcome and bonus coins expire {coins(settings.free_coin_days, "{free_coin_days}")} days after they&apos;re added.
            {balance.free_expiring && ` ${balance.free_expiring.amount} expire on ${formatDate(balance.free_expiring.expires_at)}.`}
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Paid coins</p>
          <p className="font-heading text-2xl font-bold text-heading">{balance.paid.toLocaleString("en-IN")}</p>
          <p className="text-[13px] text-muted-foreground">
            Never expire. Free coins are used first. Unlock costs {direct} coins for enquiries sent to you, {shared} coins for matching leads.
          </p>
        </div>
      </div>

      <section>
        <h2 className="text-xl">Buy coins</h2>
        <ul className="mt-3 grid gap-4 sm:grid-cols-3">
          {packs.map((p) => (
            <li key={p.id} className="flex flex-col gap-2 rounded-lg border p-4">
              <p className="font-semibold text-heading">{p.name}</p>
              <p className="font-heading text-2xl font-bold">{coins(p.coins, "[N]")} coins</p>
              <p className="text-[15px] text-text-2">{inr(p.price_inr)} incl. GST</p>
              <p className="text-[13px] text-muted-foreground">Paid coins never expire</p>
              <BuyPackButton packId={p.id} />
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-dashed p-5">
        <h2 className="text-xl">Checkout summary: two GST options</h2>
        <p className="mt-1 text-sm text-muted-foreground">Shown both ways until the CA confirms. One will be removed.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <dl className="grid grid-cols-[1fr_auto] gap-y-1.5 rounded-lg border p-4 text-[15px]">
            <dt className="col-span-2 mb-1 font-semibold text-heading">Option A · GST included in the price</dt>
            <dt>{popular?.name} pack ({coins(popular?.coins, "[N]")} coins)</dt>
            <dd>{inr(popular?.price_inr)}</dd>
            <dt className="text-muted-foreground">Includes GST @ {gst}</dt>
            <dd className="text-muted-foreground">₹[GST]</dd>
            <dt className="font-semibold">You pay</dt>
            <dd className="font-semibold">{inr(popular?.price_inr)}</dd>
          </dl>
          <dl className="grid grid-cols-[1fr_auto] gap-y-1.5 rounded-lg border p-4 text-[15px]">
            <dt className="col-span-2 mb-1 font-semibold text-heading">Option B · GST added on top</dt>
            <dt>{popular?.name} pack ({coins(popular?.coins, "[N]")} coins)</dt>
            <dd>{inr(popular?.price_inr)}</dd>
            <dt className="text-muted-foreground">GST @ {gst}</dt>
            <dd className="text-muted-foreground">+ ₹[GST]</dd>
            <dt className="font-semibold">You pay</dt>
            <dd className="font-semibold">₹[TOTAL]</dd>
          </dl>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Purchased coins are non-refundable and never expire. Failed or double payments are refunded. <Link href="/refund-policy">Refund and coins policy</Link>
        </p>
      </section>

      <section>
        <h2 className="text-xl">Coin history</h2>
        <div className="mt-3 overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[620px] text-left text-[15px]">
            <thead className="bg-surface text-[13px] text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-2.5">Date</th>
                <th scope="col" className="px-4 py-2.5">Activity</th>
                <th scope="col" className="px-4 py-2.5 text-right">Coins</th>
                <th scope="col" className="px-4 py-2.5 text-right">Balance</th>
                <th scope="col" className="px-4 py-2.5">Expires</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className="border-t">
                  <td className="px-4 py-3 whitespace-nowrap">{formatDate(t.created_at)}</td>
                  <td className="px-4 py-3">{t.description}</td>
                  <td className={`px-4 py-3 text-right font-semibold ${t.amount >= 0 ? "text-success" : ""}`}>{t.amount >= 0 ? `+${t.amount}` : `−${Math.abs(t.amount)}`}</td>
                  <td className="px-4 py-3 text-right">{t.balance_after}</td>
                  <td className="px-4 py-3">{t.kind === "purchase" ? "Never" : t.expires_at ? formatDate(t.expires_at) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl">Payment history</h2>
        {payments.length === 0 ? (
          <p className="mt-3 text-[15px] text-muted-foreground">No payments yet.</p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-lg border">
            <table className="w-full min-w-[620px] text-left text-[15px]">
              <thead className="bg-surface text-[13px] text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-2.5">Date</th>
                  <th scope="col" className="px-4 py-2.5">Invoice</th>
                  <th scope="col" className="px-4 py-2.5">Item</th>
                  <th scope="col" className="px-4 py-2.5">Amount</th>
                  <th scope="col" className="px-4 py-2.5">Paid with</th>
                  <th scope="col" className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="px-4 py-3 whitespace-nowrap">{formatDate(p.created_at)}</td>
                    <td className="px-4 py-3">{p.invoice_no ?? "—"}</td>
                    <td className="px-4 py-3">{p.item}</td>
                    <td className="px-4 py-3">{inr(p.amount_inr)}</td>
                    <td className="px-4 py-3">{p.method}</td>
                    <td className="px-4 py-3">{PAYMENT_STATUS[p.status]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-2 text-[13px] text-muted-foreground">Cards are saved by our payment gateway, not by Tutor Orbit. Invoices and saved cards arrive with payments in Phase 2.</p>
      </section>
    </div>
  );
}
