"use client";

import { Coins, Home, Inbox, Settings, UserRound, HelpCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const ITEMS = [
  { href: "/dashboard", label: "Overview", short: "Home", icon: Home },
  { href: "/dashboard/enquiries", label: "Enquiries", short: "Enquiries", icon: Inbox },
  { href: "/dashboard/profile", label: "My profile", short: "Profile", icon: UserRound },
  { href: "/dashboard/coins", label: "Coins and payments", short: "Coins", icon: Coins },
  { href: "/dashboard/settings", label: "Account settings", short: "Settings", icon: Settings },
] as const;

const isActive = (path: string, href: string) => (href === "/dashboard" ? path === href : path.startsWith(href));

/** Sidebar on desktop, bottom tab bar on mobile. */
export function DashboardNav({ unread }: { unread?: number }) {
  const path = usePathname();
  return (
    <>
      <nav aria-label="Dashboard" className="hidden w-60 shrink-0 flex-col gap-1 lg:flex">
        {ITEMS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(path, href) ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center gap-3 rounded-md px-3 text-[15px] font-medium text-foreground hover:bg-surface hover:no-underline",
              isActive(path, href) && "bg-brand-soft text-brand",
            )}
          >
            <Icon className="size-[18px]" aria-hidden="true" />
            {label}
            {href === "/dashboard/enquiries" && !!unread && <span className="ml-auto rounded-full bg-brand px-2 text-[12px] font-bold text-brand-fg">{unread}</span>}
          </Link>
        ))}
        <Link href="/faq" className="flex min-h-11 items-center gap-3 rounded-md px-3 text-[15px] font-medium text-foreground hover:bg-surface hover:no-underline">
          <HelpCircle className="size-[18px]" aria-hidden="true" />
          Help
        </Link>
      </nav>
      <nav aria-label="Dashboard" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t bg-background lg:hidden">
        {ITEMS.map(({ href, short, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(path, href) ? "page" : undefined}
            className={cn("flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground hover:no-underline", isActive(path, href) && "text-brand")}
          >
            <Icon className="size-5" aria-hidden="true" />
            {short}
          </Link>
        ))}
      </nav>
    </>
  );
}
