// JSON-LD builders. Only facts we actually have: no ratings, reviews or invented numbers.
import { siteConfig } from "@/lib/site-config";
import type { Crumb } from "@/types/landing";
import type { TeacherProfile, TeacherSummary } from "@/types/teacher";
import { canonical } from "./canonical";
import { profilePath } from "@/lib/utils/paths";

const orgId = () => `${canonical("/")}#organization`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId(),
    name: siteConfig.name,
    url: canonical("/"),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${canonical("/")}#website`,
    name: siteConfig.name,
    url: canonical("/"),
    inLanguage: "en-IN",
    publisher: { "@id": orgId() },
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: canonical(c.path),
    })),
  };
}

/** ItemList of profile URLs, for landing pages. */
export function itemListJsonLd(teachers: TeacherSummary[], startPosition = 1) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: teachers.map((t, i) => ({
      "@type": "ListItem",
      position: startPosition + i,
      url: canonical(profilePath(t.slug)),
      name: t.name,
    })),
  };
}

/** ProfilePage with the teacher as a Person. No contact details, no ratings. */
export function profilePageJsonLd(t: TeacherProfile) {
  const url = canonical(profilePath(t.slug));
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    dateCreated: t.created_at,
    dateModified: t.updated_at,
    mainEntity: {
      "@type": "Person",
      name: t.name,
      ...(t.headline ? { description: t.headline } : {}),
      ...(t.photo_url ? { image: t.photo_url } : {}),
      jobTitle: "Tutor",
      knowsAbout: [...t.subjects, ...t.specializations].map((s) => s.name),
      knowsLanguage: t.languages.map((l) => l.name),
      address: {
        "@type": "PostalAddress",
        addressLocality: t.localities[0]?.name ?? t.city.name,
        addressRegion: t.city.state.name,
        addressCountry: "IN",
      },
      ...(t.qualifications.length
        ? {
            hasCredential: t.qualifications.map((q) => ({
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "degree",
              name: q.degree,
            })),
          }
        : {}),
    },
  };
}

/** FAQPage for /faq. Added for users and other search engines; we don't expect Google FAQ rich results. */
export function faqPageJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}
