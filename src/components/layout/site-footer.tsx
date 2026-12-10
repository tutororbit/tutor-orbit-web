import { cacheLife } from "next/cache";
import Link from "next/link";
import { getFooterLinks } from "@/lib/api/site";
import { siteConfig } from "@/lib/site-config";
import type { SiteLink } from "@/types/site";

function FooterColumn({ title, links, all }: { title: string; links: SiteLink[]; all: SiteLink }) {
  return (
    <div>
      <h2 className="mb-3.5 text-base text-footer-heading">{title}</h2>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.path}>
            <Link href={link.path} className="text-footer-text hover:text-footer-heading">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <Link href={all.path} className="mt-3.5 inline-block font-semibold text-footer-heading hover:text-footer-heading">
        {all.label}
      </Link>
    </div>
  );
}

/** Cached so the static shell can include the year; refreshed daily. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export async function SiteFooter() {
  const links = await getFooterLinks();

  return (
    <footer className="mt-auto bg-footer-bg text-footer-text">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 pt-12 pb-8 text-sm sm:grid-cols-3 md:px-6">
        <FooterColumn title="Top locations" links={links.locations} all={{ label: "All locations", path: "/tutors" }} />
        <FooterColumn title="Top subjects" links={links.subjects} all={{ label: "All subjects", path: "/tutors" }} />
        <FooterColumn title="Top tutors" links={links.tutors} all={{ label: "All tutors", path: "/tutors" }} />
      </div>
      <div className="border-t border-footer-border">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-3 px-4 pt-5 pb-7 text-sm md:px-6">
          <span className="mr-2 font-heading text-[17px] font-bold text-footer-heading">{siteConfig.name}</span>
          <nav aria-label="Footer" className="contents">
            {siteConfig.footerNav.map((item) => (
              <Link key={item.path} href={item.path} className="text-footer-text hover:text-footer-heading">
                {item.label}
              </Link>
            ))}
          </nav>
          <span className="text-[13px] md:ml-auto">© <CopyrightYear /> {siteConfig.name}</span>
        </div>
      </div>
    </footer>
  );
}
