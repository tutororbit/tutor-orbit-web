import { Coins } from "lucide-react";
import Link from "next/link";
import { getMyAccount } from "@/lib/api/dashboard";
import { logout } from "@/lib/api/auth";
import { DashboardNav } from "./dashboard-nav";

/** Per-user chrome (reads the session cookie), rendered inside <Suspense>. */
export async function DashboardChrome({ children }: { children: React.ReactNode }) {
  const account = await getMyAccount();
  return (
    <div className="mx-auto flex w-full max-w-[1200px] gap-8 px-4 pt-5 pb-24 md:px-6 lg:pb-10">
      <DashboardNav unread={account.unread_enquiries} />
      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <div className="flex flex-wrap items-center justify-end gap-3">
          <Link href="/dashboard/coins" className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-highlight/15 px-3.5 text-sm font-bold text-heading hover:no-underline">
            <Coins className="size-4" aria-hidden="true" />
            {account.coins.total.toLocaleString("en-IN")} coins
          </Link>
          {account.public_path && (
            <Link href={account.public_path} className="text-sm font-semibold">
              View public profile
            </Link>
          )}
          <form action={logout}>
            <button type="submit" className="min-h-10 px-2 text-sm font-semibold text-link">
              Log out
            </button>
          </form>
        </div>
        {children}
      </div>
    </div>
  );
}
