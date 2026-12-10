// Shared route logic for every /tutors landing page: static params, metadata, page.
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LandingView } from "@/components/landing/landing-view";
import { getLandingPage, getLandingParams, type LandingParams } from "@/lib/api/landing";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { isLandingIndexable } from "@/lib/seo/is-indexable";
import { parsePageParam } from "@/lib/utils/page-param";
import type { LandingPage, LandingType } from "@/types/landing";

type RouteProps = {
  params: Promise<Record<string, string>>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const pick = (p: Record<string, string>): LandingParams => ({
  subject: p.subject,
  level: p.level,
  state: p.state,
  city: p.city,
  locality: p.locality,
});

export function landingIsIndexable(page: LandingPage): boolean {
  return isLandingIndexable({
    approved_teacher_count: page.stats.teacher_count,
    has_unique_intro: page.intro.length > 0,
    index_override: page.index_override,
  });
}

export function landingRoute(type: LandingType) {
  async function generateStaticParams() {
    const all = await getLandingParams();
    const ofType = all.filter((e) => e.type === type);
    const out: Record<string, string>[] = [];
    for (const entry of ofType) {
      const page = await getLandingPage(type, entry.params);
      if (page && landingIsIndexable(page)) out.push(entry.params as Record<string, string>);
    }
    // Cache Components needs at least one entry for build-time validation; others render on demand.
    if (out.length === 0 && ofType[0]) out.push(ofType[0].params as Record<string, string>);
    return out;
  }

  async function generateMetadata({ params, searchParams }: RouteProps): Promise<Metadata> {
    const page = await getLandingPage(type, pick(await params));
    if (!page) return {};
    const n = parsePageParam((await searchParams).page);
    const pageNum = typeof n === "number" ? n : 1;
    return buildMetadata({
      title: pageNum > 1 ? `${page.meta_title} – Page ${pageNum}` : page.meta_title,
      description: page.meta_description,
      path: page.path,
      page: pageNum,
      indexable: landingIsIndexable(page),
    });
  }

  async function Page({ params, searchParams }: RouteProps) {
    const page = await getLandingPage(type, pick(await params));
    if (!page) notFound();
    return <LandingView page={page} searchParams={searchParams} />;
  }

  return { generateStaticParams, generateMetadata, Page };
}
