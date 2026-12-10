import type { Metadata } from "next";
import { LegalPage } from "@/components/content/legal-page";
import { privacyPolicy } from "@/content/legal/privacy-policy";
import { buildMetadata } from "@/lib/seo/build-metadata";

// DRAFT – needs legal review. noindex (and out of the sitemap) until a lawyer approves it; then flip indexable.
export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Tutor Orbit collects, uses and shares personal data of students, parents and teachers.",
  path: "/privacy-policy",
  indexable: false,
});

export default function Page() {
  return <LegalPage doc={privacyPolicy} path="/privacy-policy" />;
}
