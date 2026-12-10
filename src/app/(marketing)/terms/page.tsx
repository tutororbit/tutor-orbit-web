import type { Metadata } from "next";
import { LegalPage } from "@/components/content/legal-page";
import { termsOfUse } from "@/content/legal/terms";
import { buildMetadata } from "@/lib/seo/build-metadata";

// DRAFT – needs legal review. noindex (and out of the sitemap) until a lawyer approves it; then flip indexable.
export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "The rules for using Tutor Orbit as a student, parent or teacher.",
  path: "/terms",
  indexable: false,
});

export default function Page() {
  return <LegalPage doc={termsOfUse} path="/terms" />;
}
