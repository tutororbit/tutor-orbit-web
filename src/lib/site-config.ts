// Site-wide constants.

/**
 * Absolute origin used for canonicals, OG tags and sitemaps, from NEXT_PUBLIC_SITE_URL.
 * Production builds fail without it, so a wrong domain can never end up in canonicals.
 * Dev falls back to localhost.
 */
function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) return new URL(raw).origin;
  if (process.env.NODE_ENV === "production") {
    throw new Error("NEXT_PUBLIC_SITE_URL is not set. Add it to .env.local (see .env.example).");
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Tutor Orbit",
  titleTemplate: "%s | Tutor Orbit",
  description: "Find verified home and online tutors near you in India.",
  url: resolveSiteUrl(),
  locale: "en_IN",
  /** Minimum approved teachers before a landing page can be indexed. */
  minTeachersForIndex: 5,
  /** Minimum bio length (words) for a profile to be indexable. */
  minBioWordsForIndex: 150,
  /** Minimum open jobs before a tutor-jobs landing page can be indexed (provisional). */
  minJobsForIndex: 3,
  defaultPerPage: 20,
  mainNav: [
    { label: "Find tutors", path: "/tutors" },
    { label: "Tutor jobs", path: "/tutor-jobs" },
    { label: "How it works", path: "/how-it-works" },
    { label: "For teachers", path: "/for-teachers" },
    { label: "FAQ", path: "/faq" },
  ],
  footerNav: [
    { label: "About", path: "/about" },
    { label: "How it works", path: "/how-it-works" },
    { label: "For teachers", path: "/for-teachers" },
    { label: "FAQ", path: "/faq" },
    { label: "Contact", path: "/contact" },
    { label: "Privacy policy", path: "/privacy-policy" },
    { label: "Terms", path: "/terms" },
    { label: "Refund and coins policy", path: "/refund-policy" },
  ],
  loginPath: "/account/login",
  registerPath: "/account/register",
} as const;
