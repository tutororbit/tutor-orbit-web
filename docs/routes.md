# Routes

URL keyword: `tutors` (decided 2026-12-09). Slugs: lowercase, hyphenated, ASCII, no trailing slash.

## Indexable (index,follow; in sitemap only when the indexability rules pass)

| Route | Page | Rendering |
| --- | --- | --- |
| `/` | Home | Static |
| `/about`, `/contact`, `/how-it-works`, `/for-teachers`, `/faq`, `/post-requirement` | Static pages | Static (FAQ/coin numbers cached from the API) |
| `/tutors` | All-tutors hub | Cached (`use cache`) |
| `/tutors/[subject]` | Subject landing | generateStaticParams for top pages + cached |
| `/tutors/[subject]/[level]` | Subject + level landing (threshold) | same |
| `/tutors/in/[city]` | City landing | same |
| `/tutors/in/[city]/[locality]` | Locality landing | same |
| `/tutors/[subject]/in/[city]` | Subject + city landing | same |
| `/tutors/[subject]/in/[city]/[locality]` | Subject + locality landing (strict threshold) | same |
| `/tutors/state/[state]` | State hub, links to cities | same |
| `/tutor/[slug]` | Teacher profile (`name-city-id`) | same |
| `/tutor-jobs` | Tutor jobs hub (audience: teachers) | Cached |
| `/tutor-jobs/[subject]/in/[city]` | Subject + city jobs landing, indexable at ≥ 3 open jobs | generateStaticParams + cached |

## Never indexed

| Route | Notes |
| --- | --- |
| `/search?…` | All filters, sort, keyword. noindex,follow, not in sitemap, never linked with crawlable `<a>`. Not blocked in robots. |
| `/tutor-jobs/search?…` | Same rules as `/search`. |
| `/privacy-policy`, `/terms`, `/refund-policy` | DRAFT legal pages: noindex,follow and out of the sitemap until a lawyer approves them. |
| Landing/profile pages failing `isLandingIndexable` / `isProfileIndexable` | noindex,follow, not in sitemap, still useful content. |
| `/account/login`, `/account/register`, `/account/forgot-password`, `/account/reset-password`, `/account/verify` | noindex; disallowed in robots.txt. |
| `/dashboard/…` | Teacher area. noindex, behind auth, disallowed in robots.txt. |

Admin lives in Laravel Filament, not in this app.

## Rules

- Reserved slugs `in` and `state` can never be a subject or level slug.
- City slugs are unique nationally; duplicates get the state appended (e.g. `aurangabad-bihar`).
- Unknown slug → `notFound()`. Removed/suspended teacher → 404 (410 later from the backend).
- Profile slug = `name-city-id`. Resolve by id; outdated text part → permanent redirect to the current slug.
- Pagination: `?page=N`, each page self-canonical and index,follow. `?page=1` redirects to the clean URL.
- `?page=1` → 308 happens in `src/proxy.ts`, before rendering. With Cache Components a redirect or `notFound()` inside
  `<Suspense>` streams as 200 + client redirect / noindex, so status-critical checks run before any Suspense boundary
  (profile slug redirect and 404) or in the proxy.
- Out-of-range `?page=N` on a landing renders the not-found UI with noindex, but HTTP 200 (soft 404), because the list
  is inside Suspense. Acceptable for now; can move to the proxy once the backend exposes page counts cheaply.

## Sitemaps

`/sitemap/static.xml`, `/sitemap/landing.xml`, `/sitemap/jobs.xml`, `/sitemap/profiles.xml` (from `app/sitemap.ts`
with `generateSitemaps`), all listed in `robots.txt`. Only indexable URLs. `lastModified` only from real data.
