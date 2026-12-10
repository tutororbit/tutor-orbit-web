import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardChrome } from "@/components/dashboard/dashboard-topbar";
import { Logo } from "@/components/layout/logo";

// Teacher area: noindex, disallowed in robots.txt, behind proxy.ts + server-side session check.
export const metadata: Metadata = {
  title: { template: "%s | Dashboard | Tutor Orbit", default: "Dashboard" },
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-background focus:p-2">
        Skip to content
      </a>
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center px-4 md:px-6">
          <Logo />
        </div>
      </header>
      <main id="main" className="flex-1 bg-background">
        <Suspense fallback={<DashboardSkeleton />}>
          <DashboardChrome>{children}</DashboardChrome>
        </Suspense>
      </main>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-8 md:px-6" aria-hidden="true">
      <div className="h-8 w-48 animate-pulse rounded bg-chip" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-lg bg-chip" />
        ))}
      </div>
    </div>
  );
}
