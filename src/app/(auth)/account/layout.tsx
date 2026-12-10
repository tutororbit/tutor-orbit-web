import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";

// Account pages: noindex,follow, disallowed in robots.txt, no canonical.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 md:px-6">
          <Logo />
          <Link href="/" className="text-sm font-semibold">
            Back to site
          </Link>
        </div>
      </header>
      <main id="main" className="flex flex-1 justify-center px-4 py-8 md:py-14">
        {children}
      </main>
    </div>
  );
}
