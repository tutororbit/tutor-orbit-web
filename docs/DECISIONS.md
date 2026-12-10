# Decisions

One line per decision, newest at the bottom. "PROPOSED" means it still needs Koti's OK.

| Date | Decision |
| --- | --- |
| 2026-12-09 | Next.js App Router + TypeScript strict, frontend first, typed mock API layer in `src/lib/api` (reads `src/mocks`). |
| 2026-12-09 | Brand name is **Tutor Orbit** (replaces "Teacher Orbit" everywhere). |
| 2026-12-09 | URL keyword is `tutors` (`/tutors/...` landing pages, `/tutor/[slug]` profiles). |
| 2026-12-09 | Backend: Laravel + MySQL. Admin panel is built in Laravel Filament; the Next.js app covers the public site + teacher area (auth, registration, dashboard) only. |
| 2026-12-09 | Auth: Laravel Sanctum SPA auth with httpOnly session cookies. No tokens in localStorage. |
| 2026-12-09 | List responses use `{ data, meta: { page, per_page, total, last_page } }`; errors use `{ message, errors? }` (Laravel 422 shape). |
| 2026-12-09 | Students do not register; contact is via the enquiry form only. Teacher phone/email are never shown publicly. |
| 2026-12-09 | Filters live in query params on `/search` only (noindex,follow, no crawlable filter links). |
| 2026-12-09 | Coins: purchased coins never expire and are non-refundable. Free and bonus coins expire and are spent first. |
| 2026-12-09 | GST is shown both ways until Koti's CA confirms the treatment. |
| 2026-12-09 | nuqs approved for filter URL state. |
| 2026-12-09 | Mock logins use example.com emails and dummy passwords only. No real credentials in the repo, ever. |
| 2026-12-09 | Next.js 16.5.1 with `cacheComponents` + `partialPrefetching` on (create-next-app default). "ISR" means `"use cache"` + `cacheLife`, not `export const revalidate`, which errors in this mode. Approved by Koti 2026-12-09. |
| 2026-12-09 | shadcn/ui set up by hand (components.json, `cn()`, neutral theme) because the shadcn registry was unreachable from the build environment. Add components with `npx shadcn@latest add <name>` locally. PROPOSED |
| 2026-12-09 | Taxonomy: levels/subjects/specializations/boards/languages/states load in one call; cities and localities load per parent (`?state_id=`, `?city_id=`). PROPOSED |
| 2026-12-09 | Site origin comes from `NEXT_PUBLIC_SITE_URL` (canonicals, OG, sitemaps). Production builds fail if it is missing; dev falls back to `http://localhost:3000`. |
| 2026-12-09 | ~~"Tutor jobs" hidden~~ Superseded: tutor jobs are in Phase 1 (`/tutor-jobs`, `/tutor-jobs/[subject]/in/[city]`, `/tutor-jobs/search`, home tab). |
| 2026-12-09 | Students verify their mobile with an OTP at the end of the enquiry; each enquiry goes to at most 5 teachers. Used in Home FAQ copy. |
| 2026-12-09 | Home shows teacher counts from the API (mock numbers in Phase 1, real in Phase 2). |
| 2026-12-09 | Site-content links (home, footer) carry `path` only when the target is indexable; the backend applies the indexability rule. |
| 2026-12-09 | Theme: design-canvas tokens live in `globals.css` and are mapped onto shadcn variables. Fonts: Inter (body), Space Grotesk (headings). |
| 2026-12-09 | Full Phase 1 built in one pass on Koti's OK, using the coordinator's recommended defaults below. Each default can be changed. |
| 2026-12-09 | Default: specialization slugs (e.g. `jee-maths`) share `/tutors/[subject]` with subjects; reserved slugs `in`/`state` still blocked. PROPOSED |
| 2026-12-09 | Default: jobs landing indexable at ≥ 3 open jobs (`siteConfig.minJobsForIndex`); jobs hub always indexable. PROPOSED |
| 2026-12-09 | Default: native `<select>` for state/city/locality cascades instead of a searchable combobox (no new dependency, best on phones). Combobox can come later with shadcn `command`. PROPOSED |
| 2026-12-09 | Default: one 6-digit OTP input (`autocomplete=one-time-code`) instead of 6 boxes. PROPOSED |
| 2026-12-09 | Default: reviews are left out of Phase 1 (no review UI, no Review/AggregateRating markup). Terms draft still mentions reviews for the lawyer. PROPOSED |
| 2026-12-09 | Default: mock coin costs 50 (direct) / 30 (shared), 500 welcome coins, 90 free-coin days. Real values are Filament settings; packs and prices stay `[N]` / `[PRICE]`. PROPOSED |
| 2026-12-09 | Default: dates shown as absolute IST dates ("7 Dec 2026"), not "2 days ago", so cached pages never go stale. PROPOSED |
| 2026-12-09 | Default: `src/proxy.ts` does two cheap things: `?page=1` → 308, and redirects to login when the session cookie is missing on `/dashboard`, `/account/register/*`, `/account/verify`. The dashboard layout still checks the session on the server. PROPOSED |
| 2026-12-09 | Default: captcha is a visible placeholder on forms; real verification happens server-side in Phase 2. Honeypot field is live now. PROPOSED |
| 2026-12-09 | Default: registration = account (with email code) → mobile OTP → 5 onboarding steps (subjects+location, experience, fees+bio, photo+documents, review). The dashboard profile editor reuses the same section forms. Uploads are UI only in Phase 1. PROPOSED |
| 2026-12-09 | Default: only approved teachers can unlock enquiries. The mock demo account (teacher@example.com) is approved so the unlock flow can be tested; new registrations start as `draft`. PROPOSED |
| 2026-12-09 | Default: legal pages (privacy, terms, refund-policy) render the canvas drafts with a DRAFT banner and visible "For the lawyer" notes, and are noindex + out of the sitemap until a lawyer approves them. PROPOSED |
| 2026-12-09 | Default: `/post-requirement` is indexable (useful landing for "post tuition requirement"). PROPOSED |
| 2026-12-09 | Default: `/faq` emits FAQPage JSON-LD for answered questions only. We don't promise FAQ rich results. PROPOSED |
| 2026-12-09 | Default: legal text lives in `src/content/legal/*.ts` (new folder) until a CMS/admin decision is made. PROPOSED |
| 2026-12-10 | Phase 1 finish order: lock api-contract.md v1, align types and mocks, fill small gaps, zip, then design MySQL tables from the contract. |
| 2026-12-10 | A tutor job is the public, name-hidden view of an approved enquiry. One `enquiries` table; `TutorJob.id` = enquiry id; teachers open and unlock jobs through `/me/enquiries/{id}`. Approved by Koti. |
| 2026-12-10 | Edits to an approved profile wait for admin review. The live profile keeps the last approved version; `TeacherAccount.changes_status` (`none|draft|pending|rejected`) tracks the change. Approved by Koti. |
| 2026-12-10 | One word for "a tutor was found": `filled`. `EnquiryState` and `JobStatus` are both `open|closed|filled`; `DashboardEnquiry.is_hired_by_me` says which teacher was hired. Approved by Koti. |
| 2026-12-10 | api-contract.md v1 locked, including the enums table and the admin-side data list for Filament. Inbox is paginated with a separate `/me/enquiries/counts`; reports carry `{ reason, note }`; uploads are `POST /me/uploads` (multipart) with per-document review state. |
