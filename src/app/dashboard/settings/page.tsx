import type { Metadata } from "next";
import { DataPanel } from "@/components/dashboard/data-panel";
import { SettingsForm } from "@/components/dashboard/settings-form";
import { Button } from "@/components/ui/button";
import { getMyAccount, getMySettings } from "@/lib/api/dashboard";
import { formatPhone } from "@/lib/utils/format";

export const metadata: Metadata = { title: "Account settings" };

export default async function SettingsPage() {
  const [settings, account] = await Promise.all([getMySettings(), getMyAccount()]);
  return (
    <div className="flex flex-col gap-7">
      <h1 className="text-[28px] md:text-[34px]">Account settings</h1>
      <SettingsForm initial={settings} />
      <section className="rounded-lg border p-5">
        <h2 className="text-lg">Login and security</h2>
        <dl className="mt-3 flex flex-col divide-y text-[15px]">
          {[
            ["Mobile number", `${formatPhone(account.phone)} · verified`, "Change"],
            ["Email", `${account.email} · verified`, "Change"],
            ["Password", "Change it any time", "Change password"],
            ["Logged-in devices", "This device", "Log out everywhere"],
          ].map(([k, v, action]) => (
            <div key={k} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <div>
                <dt className="font-semibold text-heading">{k}</dt>
                <dd className="text-text-2">{v}</dd>
              </div>
              <Button variant="outline" size="sm" disabled title="Available in Phase 2">
                {action}
              </Button>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[13px] text-muted-foreground">Changing mobile or email needs a new one-time code. These actions go live with the backend (Phase 2).</p>
      </section>
      <DataPanel />
    </div>
  );
}
