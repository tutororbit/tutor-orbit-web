import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { ButtonLink } from "./button-link";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-15 max-w-[1200px] items-center gap-8 pr-2 pl-4 md:h-[68px] md:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden flex-wrap gap-6 text-[15px] font-medium md:flex">
          {siteConfig.mainNav.map((item) => (
            <Link key={item.path} href={item.path} className="text-text-2">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden gap-2.5 md:flex">
          <ButtonLink href={siteConfig.loginPath} variant="outline">
            Teacher login
          </ButtonLink>
          <ButtonLink href={siteConfig.registerPath}>Join as a teacher</ButtonLink>
        </div>
        <div className="ml-auto md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
