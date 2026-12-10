import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { getHomePage } from "@/lib/api/site";

export default async function NotFound() {
  const home = await getHomePage();
  return (
    <SiteShell>
      <Container className="flex flex-col items-start gap-4 py-16 md:py-24">
        <p className="font-heading text-5xl font-bold text-brand">404</p>
        <h1 className="text-[30px] md:text-[40px]">We can&apos;t find that page</h1>
        <p className="max-w-prose text-lg text-muted-foreground">The link may be old, or the teacher&apos;s profile is no longer listed. Try a search instead.</p>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/tutors" className={buttonVariants({ size: "lg" })}>
            Find tutors
          </Link>
          <Link href="/" className={buttonVariants({ size: "lg", variant: "outline" })}>
            Go to home
          </Link>
        </div>
        {home.popular_links.length > 0 && (
          <section className="mt-6">
            <h2 className="text-xl">Popular searches</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {[...home.popular_links, { label: "Tutor jobs", path: "/tutor-jobs" }].map((l) => (
                <li key={l.path}>
                  <Link href={l.path} className="inline-flex min-h-9 items-center rounded-full bg-brand-soft px-3.5 text-sm font-medium text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </SiteShell>
  );
}
