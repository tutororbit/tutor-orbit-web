import type { MetadataRoute } from "next";
import { canonical } from "@/lib/seo/canonical";

// /search and /tutor-jobs/search are NOT blocked: their noindex tag must be crawlable.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dashboard", "/account"] }],
    sitemap: ["static", "landing", "jobs", "profiles"].map((id) => canonical(`/sitemap/${id}.xml`)),
  };
}
