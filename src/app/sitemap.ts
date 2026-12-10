import type { MetadataRoute } from "next";
import { getJobsLanding, getJobsLandingParams } from "@/lib/api/jobs";
import { getLandingPage, getLandingParams } from "@/lib/api/landing";
import { getTeachersForSitemap } from "@/lib/api/teachers";
import { landingIsIndexable } from "@/lib/landing-route";
import { jobsLandingIndexable } from "@/lib/jobs-route";
import { canonical } from "@/lib/seo/canonical";
import { isProfileIndexable } from "@/lib/seo/is-indexable";
import { profilePath } from "@/lib/utils/paths";

// Split sitemaps: /sitemap/static.xml, /sitemap/landing.xml, /sitemap/jobs.xml, /sitemap/profiles.xml.
// Only indexable URLs. lastModified only where we have a real date (static pages have none yet).
const STATIC_PATHS = ["/", "/tutors", "/tutor-jobs", "/post-requirement", "/about", "/how-it-works", "/for-teachers", "/faq", "/contact"];
// Legal pages join STATIC_PATHS once a lawyer approves them and they become indexable.

export async function generateSitemaps() {
  return [{ id: "static" }, { id: "landing" }, { id: "jobs" }, { id: "profiles" }];
}

export default async function sitemap(props: { id: Promise<string> }): Promise<MetadataRoute.Sitemap> {
  const id = await props.id;
  switch (id) {
    case "static":
      return STATIC_PATHS.filter((p) => p !== "/tutors" && p !== "/tutor-jobs").map((p) => ({ url: canonical(p) }));
    case "landing": {
      const out: MetadataRoute.Sitemap = [];
      for (const { type, params } of await getLandingParams()) {
        const page = await getLandingPage(type, params);
        if (page && landingIsIndexable(page)) out.push({ url: canonical(page.path), lastModified: page.updated_at });
      }
      return out;
    }
    case "jobs": {
      const out: MetadataRoute.Sitemap = [];
      for (const params of [{}, ...(await getJobsLandingParams())]) {
        const page = await getJobsLanding(params);
        if (page && jobsLandingIndexable(page)) out.push({ url: canonical(page.path), lastModified: page.updated_at });
      }
      return out;
    }
    case "profiles":
      return (await getTeachersForSitemap()).filter(isProfileIndexable).map((t) => ({ url: canonical(profilePath(t.slug)), lastModified: t.updated_at }));
    default:
      return [];
  }
}
