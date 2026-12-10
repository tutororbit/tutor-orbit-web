import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { canonical } from "./canonical";

type BuildMetadataInput = {
  /** Page title without the "| Tutor Orbit" suffix; the root layout template adds it. */
  title: string;
  description: string;
  path: string;
  page?: number;
  indexable: boolean;
  ogImage?: string;
};

/**
 * One helper for every generateMetadata. Indexable pages get a self-canonical plus OG/Twitter tags.
 * Non-indexable pages get noindex,follow and no canonical, so noindex is never paired with a
 * canonical pointing elsewhere.
 */
export function buildMetadata({ title, description, path, page, indexable, ogImage }: BuildMetadataInput): Metadata {
  if (!indexable) {
    return { title, description, robots: { index: false, follow: true } };
  }

  const url = canonical(path, page);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url,
      title,
      description,
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}
