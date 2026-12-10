import type { Metadata } from "next";
import { LegalPage } from "@/components/content/legal-page";
import { refundPolicy } from "@/content/legal/refund-policy";
import { buildMetadata } from "@/lib/seo/build-metadata";

// DRAFT – needs legal review. noindex (and out of the sitemap) until a lawyer approves it; then flip indexable.
export const metadata: Metadata = buildMetadata({
  title: "Refund and Coins Policy",
  description: "How coin purchases, refunds and coin credits work for teachers on Tutor Orbit.",
  path: "/refund-policy",
  indexable: false,
});

export default function Page() {
  return <LegalPage doc={refundPolicy} path="/refund-policy" />;
}
