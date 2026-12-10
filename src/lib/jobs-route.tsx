// Shared route logic for /tutor-jobs and /tutor-jobs/[subject]/in/[city].
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobsLandingView } from "@/components/jobs/jobs-landing-view";
import { getJobsLanding, getJobsLandingParams } from "@/lib/api/jobs";
import { getPublicCoinSettings } from "@/lib/api/site";
import { getTaxonomy } from "@/lib/api/taxonomy";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { isJobsLandingIndexable } from "@/lib/seo/is-indexable";
import { parsePageParam } from "@/lib/utils/page-param";
import type { JobsLandingPage } from "@/types/job";

type RouteProps = {
  params: Promise<{ subject?: string; city?: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const jobsLandingIndexable = (page: JobsLandingPage) =>
  isJobsLandingIndexable({ is_hub: !page.filters.subject && !page.filters.city, open_count: page.open_count });

export async function jobsStaticParams() {
  const all = await getJobsLandingParams();
  return all.length ? all : [{ subject: "maths", city: "hyderabad" }];
}

export async function jobsMetadata({ params, searchParams }: RouteProps): Promise<Metadata> {
  const page = await getJobsLanding(await params);
  if (!page) return {};
  const n = parsePageParam((await searchParams).page);
  const pageNum = typeof n === "number" ? n : 1;
  return buildMetadata({
    title: pageNum > 1 ? `${page.meta_title} – Page ${pageNum}` : page.meta_title,
    description: page.meta_description,
    path: page.path,
    page: pageNum,
    indexable: jobsLandingIndexable(page),
  });
}

export async function JobsLandingPageRoute({ params, searchParams }: RouteProps) {
  const [page, taxonomy, coinSettings] = await Promise.all([getJobsLanding(await params), getTaxonomy(), getPublicCoinSettings()]);
  if (!page) notFound();
  return <JobsLandingView page={page} levels={taxonomy.levels} welcomeCoins={coinSettings.welcome_coins} searchParams={searchParams} />;
}
