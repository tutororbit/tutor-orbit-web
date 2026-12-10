# API contract v1 (Phase 2 backend spec)

Status: **v1, locked 2026-12-10.** Any change after this needs a DECISIONS.md line and the matching change in `src/types`.
Backend: Laravel + Sanctum + MySQL. Admin: Laravel Filament. Next.js does not call any admin endpoints.
`src/types/*` mirror this file exactly. Each `src/lib/api` function names the endpoint it maps to.

Contents: 1 Conventions · 2 Enums · 3 Shared shapes · 4 Taxonomy · 5 Teachers (public) · 6 Site content ·
7 Landing pages · 8 Tutor jobs · 9 Enquiries and contact (public) · 10 Teacher auth · 11 Teacher area (`/me`) ·
12 Admin-side data (Filament) · 13 Open items.

---

## 1. Conventions

- Base path `/api/v1`. JSON keys are `snake_case`. IDs are integers. Dates are ISO 8601 with offset
  (`2026-12-09T10:42:00+05:30`). Money is whole INR as a number (no paise).
- List endpoints return `{ "data": [ ... ], "meta": { "page", "per_page", "total", "last_page" } }`.
  Laravel's default paginator emits `current_page`, `links` and so on, so use a Resource collection that emits exactly this `meta`.
- Query: `page` (default 1), `per_page` (default 20, max 50). Public taxonomy filters use **slugs**. Write bodies use **ids**.
- Errors: `{ "message": "...", "errors": { "field": ["msg"] } }`. `errors` appears on 422 only.
  Status codes: 401 not logged in, 403 not allowed (role or teacher status), 404 not found, 409 state conflict,
  419 CSRF mismatch, 422 validation, 429 throttled (body adds `retry_after` in seconds).
- Field paths in `errors` use dot notation for nested values (`teaching.0.subject_ids`), as Laravel does.
- Public reads can be cached (the frontend caches them for minutes to hours). Everything under `/me` is per user and never cached.
- Phone numbers are 10 digits starting 6–9, with no `+91`. They never appear in a public response.

## 2. Enums (single source; DB columns use these exact values)

| Name | Values | Used in |
| --- | --- | --- |
| `TeachingMode` | `home`, `online`, `teacher_place` | teachers, enquiries, jobs, filters |
| `Gender` | `male`, `female`, `other` | teachers |
| `GenderPreference` | `any`, `female`, `male` | enquiry payload |
| `FeeUnit` | `per_hour`, `per_month`, `per_course` | fees |
| `PreferredTime` | `morning`, `afternoon`, `evening`, `weekends` | enquiries, jobs, availability |
| `AvailabilityDay` | `weekdays`, `weekends` | profile draft |
| `TeacherStatus` | `draft`, `pending`, `approved`, `rejected`, `suspended` | teacher account |
| `ChangesStatus` | `none`, `draft`, `pending`, `rejected` | edits to an approved profile |
| `CurrentRole` | `private_tutor`, `school_teacher`, `coaching_centre`, `college_student` | profile |
| `IdProofType` | `aadhaar_masked`, `pan`, `passport`, `driving_licence`, `voter_id` | documents |
| `DocumentKind` | `photo`, `id_proof`, `address_proof`, `certificate` | uploads |
| `DocumentStatus` | `pending`, `accepted`, `rejected` | uploads |
| `TeacherSort` | `relevance`, `experience`, `fee_asc`, `newest` | GET /teachers |
| `JobSort` | `newest`, `spots_left` | GET /jobs |
| `EnquiryStatus` (admin, internal) | `pending_otp`, `pending_review`, `approved`, `rejected`, `spam` | enquiries table |
| `EnquiryState` / `JobStatus` (public) | `open`, `closed`, `filled` | jobs, dashboard enquiries |
| `EnquiryKind` | `direct`, `matching` | dashboard enquiries |
| `EnquiryTab` | `all`, `direct`, `matching`, `unlocked`, `closed` | GET /me/enquiries |
| `FollowUpStatus` | `contacted`, `demo_scheduled`, `not_reachable`, `not_interested` | dashboard enquiries |
| `ReportReason` | `spam`, `fake_number`, `wrong_details`, `abusive`, `other` | enquiry reports |
| `CoinTxKind` | `bonus`, `purchase`, `unlock`, `expiry`, `refund`, `admin_adjustment` | coin ledger |
| `PaymentStatus` | `pending`, `paid`, `failed`, `refunded` | payments |
| `PauseUntil` | `manual`, `1w`, `2w`, `1m` | settings |
| `PauseReason` | `fully_booked`, `on_leave`, `exams`, `other` | settings |
| `NotificationEvent` | `enquiry`, `matching_job`, `approval`, `low_coins`, `news` | settings |
| `JobAlertFrequency` | `instant`, `daily`, `weekly` | settings |
| `LandingType` | `hub`, `state`, `city`, `locality`, `subject`, `subject_level`, `subject_city`, `subject_locality` | landing pages |
| `IndexOverride` | `auto`, `index`, `noindex` | landing pages |
| `LinkGroupStyle` | `cards`, `chips`, `list` | landing link groups |
| `ContactRole` | `student`, `teacher`, `other` | contact messages |
| `ContactTopic` | `general`, `enquiry`, `teacher`, `coins`, `report`, `other` | contact messages |

`closed` means the unlock limit was reached, the enquiry expired, or an admin removed it. `filled` means a teacher marked the student as hired.

## 3. Shared shapes (`src/types/common.ts`, `landing.ts`, `site.ts`)

```ts
TaxonomyRef      = { id: number; slug: string; name: string }
PaginationMeta   = { page: number; per_page: number; total: number; last_page: number }
Crumb            = { label: string; path: string }
Faq              = { question: string; answer: string }
LandingLink      = { label: string; path: string | null; note?: string }   // path null = target not indexable, render as text
LandingLinkGroup = { title: string; style: LinkGroupStyle; links: LandingLink[] }
SiteLink         = { label: string; path: string }                          // only indexable targets are sent
```

**Link rule (applies everywhere):** the backend sends a `path` only when the target page is indexable (see the rules in section 7 and
`src/lib/seo/is-indexable.ts`). Otherwise it sends `null`, or leaves the item out of `SiteLink` lists.

---

## 4. Taxonomy

### GET /taxonomy
Auth none. 200:
```json
{
  "levels": [{ "id": 1, "slug": "class-1-5", "name": "Class 1–5", "sort_order": 1 }],
  "subjects": [{ "id": 1, "slug": "maths", "name": "Maths" }],
  "specializations": [{ "id": 1, "subject_id": 2, "slug": "jee-physics", "name": "JEE Physics" }],
  "boards": [{ "id": 1, "slug": "cbse", "name": "CBSE" }],
  "languages": [{ "id": 1, "slug": "english", "name": "English" }],
  "states": [{ "id": 1, "slug": "telangana", "name": "Telangana" }]
}
```
Active items only, ordered by `sort_order` and then `name`. `getTaxonomy()`.

### GET /cities?state_id={id}
200 `{ "data": City[] }`, where `City = { id, state_id, slug, name }`. Not paginated. 422 without `state_id`. `getCities()`.

### GET /localities?city_id={id}
200 `{ "data": Locality[] }`, where `Locality = { id, city_id, slug, name }`. Not paginated. 422 without `city_id`. `getLocalities()`.

### GET /taxonomy/lookup?cities[]=&localities[]=
Returns names for slugs that are already in a URL (search headings, chips). 200 `{ "cities": City[], "localities": Locality[] }`
with only the requested slugs. Unknown slugs are left out (no 404). The Phase 1 mock returns every city and locality. `getLocationNames()`.

Slug rules: lowercase ASCII, hyphenated. Subject, specialization and level slugs are unique **across all three
tables**, and none can be `in` or `state`. City slugs are unique nationally (`aurangabad-bihar`). Locality slugs are
unique within a city.

---

## 5. Teachers (public)

Public teacher responses never contain phone, email, documents, status reasons or coins. Lists contain only teachers that are
`approved` AND not paused. The public profile always shows the **last approved version** (see the profile part of section 11).

### TeacherSummary
| Field | Type | Notes |
| --- | --- | --- |
| `id` | number | |
| `slug` | string | `name-city-id`, e.g. `kavya-d-hyderabad-101` |
| `name` | string | public display name, "Kavya D." style |
| `headline` | string \| null | ≤ 80 chars |
| `photo_url` | string \| null | public URL of the accepted photo only |
| `is_verified` | boolean | an admin checked the documents |
| `is_paused` | boolean | always false in lists; can be true on a profile |
| `gender` | Gender \| null | |
| `experience_years` | number \| null | |
| `modes` | TeachingMode[] | |
| `fee_from` | number \| null | lowest fee amount |
| `fee_unit` | FeeUnit \| null | unit of `fee_from` |
| `bio_excerpt` | string | about 170 chars, cut by the server |
| `subjects` | TaxonomyRef[] | |
| `levels` | TaxonomyRef[] | |
| `boards` | TaxonomyRef[] | |
| `city` | TaxonomyRef & `{ state: TaxonomyRef }` | home city |
| `localities` | TaxonomyRef[] | home locality first, then travel localities |
| `updated_at` | string | last approved change |

### TeacherProfile = TeacherSummary plus
| Field | Type | Notes |
| --- | --- | --- |
| `status` | TeacherStatus | always `approved` in a 200 |
| `bio` | string | |
| `subject_rows` | `{ subject: TaxonomyRef; levels: TaxonomyRef[]; boards: TaxonomyRef[] }[]` | grouped for the profile table |
| `specializations` | TaxonomyRef[] | |
| `languages` | TaxonomyRef[] | |
| `qualifications` | `{ degree: string; institution: string \| null; year: number \| null }[]` | |
| `fees` | `{ label: string; amount: number \| null; unit: FeeUnit }[]` | |
| `availability` | string[] | display lines the server builds from days and times, e.g. "Weekdays, evening" |
| `teaches_online_anywhere` | boolean | true when `online` is in `modes` |
| `created_at` | string | |

### GET /teachers
Query (all optional): `q`, `area` (free text matched against city, state and locality names), `level`, `subject`
(a subject **or** specialization slug), `specialization`, `state`, `city`, `locality` (slugs), `modes[]` (OR),
`boards[]` (OR, slugs), `language`, `gender`, `min_experience`, `fee_min`, `fee_max`, `verified=1`,
`sort` (TeacherSort, default `relevance`), `page`, `per_page`.
200 `Paginated<TeacherSummary>`. 422 for bad enum or number values. Fee filters and `fee_asc` compare `fee_from`
within the same unit first (`per_hour`, then `per_month`, then `per_course`). `getTeachers()`.

### GET /teachers/{id}
200 `TeacherProfile`. 404 when the id is unknown, not approved, or suspended (410 for removed teachers, later). Paused teachers
still return 200 with `is_paused: true`, and the page hides the Contact button. The frontend parses the id from the slug
and sends a 308 redirect when `slug` differs from the URL. `getTeacherBySlug()`.

### GET /teachers/{id}/similar
200 `TeacherSummary[]`: up to 3 approved, not paused teachers in the same city who share a subject. `getSimilarTeachers()`.

### GET /teachers/{id}/links
200 `{ "breadcrumbs": Crumb[], "find_more": LandingLink[] }`. Indexable landing pages only. `getProfileLinks()`.

### GET /sitemap/teachers
200 `TeacherProfile[]` for approved teachers. It needs at least `slug`, `updated_at`, `status`, `bio`, `subjects`,
`localities` and `experience_years`, which `isProfileIndexable` uses. Not paginated; it will be split into chunks of 10,000 later.
`getTeachersForSitemap()`.

---

## 6. Site content (managed by admins in Filament)

### GET /site/home
```json
{
  "popular_links": [{ "label": "JEE Maths", "path": "/tutors/jee-maths" }],
  "popular_job_links": [{ "label": "Maths tutor jobs in Hyderabad", "path": "/tutor-jobs/maths/in/hyderabad" }],
  "subjects": [{ "id": 1, "slug": "maths", "name": "Maths", "teacher_count": 24, "path": "/tutors/maths" }],
  "cities": [{
    "id": 1, "slug": "hyderabad", "name": "Hyderabad", "teacher_count": 31, "path": "/tutors/in/hyderabad",
    "localities": [{ "id": 1, "slug": "kukatpally", "name": "Kukatpally", "path": "/tutors/in/hyderabad/kukatpally" }]
  }]
}
```
`teacher_count` counts approved, not paused teachers. `path` can be `null` on subjects, cities and localities.
Admins pick which items appear and in what order. `getHomePage()`.

### GET /site/footer-links
200 `{ "locations": SiteLink[], "subjects": SiteLink[], "tutors": SiteLink[] }`, up to 5 each. `getFooterLinks()`.

### GET /site/faqs
200 `{ "students": Faq[], "teachers": Faq[], "coins": Faq[], "privacy": Faq[] }`, with all groups in one response.
The frontend leaves items without an answer out of the FAQPage JSON-LD. `getSiteFaqs()`.

### GET /site/coin-settings
200 `CoinSettings`:
| Field | Type | Notes |
| --- | --- | --- |
| `direct_unlock_cost` | number \| null | coins to unlock an enquiry sent to you |
| `shared_unlock_cost` | number \| null | coins to unlock a matching lead or job |
| `welcome_coins` | number \| null | free coins after phone verification |
| `free_coin_days` | number \| null | days before free coins expire |
| `gst_percent` | number \| null | waiting on the CA's confirmation |
| `unlock_limit` | number | max teachers per enquiry (5) |

`null` means not set yet, and the UI shows `[DIRECT]`, `[SHARED]` or `[N]`. `getPublicCoinSettings()`, `getCoinSettings()`.

---

## 7. Landing pages

### GET /landing-pages/resolve?type=&subject=&level=&state=&city=&locality=
`type` is a LandingType. `subject` can be a subject or a specialization slug. 404 when any slug is unknown, the
locality is not in the city, or the params don't fit the type. 200 `LandingPage`:

| Field | Type | Source |
| --- | --- | --- |
| `type` | LandingType | |
| `path` | string | canonical path |
| `h1`, `subtitle` | string | admin, or the server's default template |
| `meta_title`, `meta_description` | string | admin, or a server default with real counts |
| `breadcrumbs` | Crumb[] | server |
| `intro_title` | string | admin |
| `intro` | string[] | admin paragraphs; empty means no unique intro yet |
| `how_to_choose` | string[] | admin |
| `faqs` | Faq[] | admin |
| `stats` | `{ teacher_count, city_count \| null, locality_count \| null, fee_min \| null, fee_max \| null, home_count \| null, online_count \| null }` | live, approved and not paused teachers only |
| `link_groups_top`, `link_groups_bottom` | LandingLinkGroup[] | server (nearby areas, related subjects, parent pages) |
| `quick_filters` | `{ label: string; filters: TeacherFilters }[]` | server; they open `/search` (noindex) through buttons, not `<a>` links |
| `filters` | TeacherFilters | base filter for the list, passed to GET /teachers |
| `list_title` | string | |
| `index_override` | IndexOverride | admin |
| `updated_at` | string | last admin edit or teacher change |

`TeacherFilters` is the GET /teachers query as an object (`modes` and `boards` are arrays, `verified` is a boolean).
A landing page is indexable when `index_override = index`, or when it is `auto` AND `stats.teacher_count ≥ settings.min_teachers_for_index` (5)
AND `intro` is not empty. The frontend decides this with `isLandingIndexable`. `getLandingPage()`.

### GET /sitemap/landing-pages
200 `{ type: LandingType; params: { subject?, level?, state?, city?, locality? } }[]` for every existing
combination. The frontend filters them by indexability. `getLandingParams()`.

---

## 8. Tutor jobs

**A tutor job is the public, name-hidden view of an approved enquiry, and `TutorJob.id` is the enquiry id.** Teachers
open and unlock a job through `/me/enquiries/{id}` (section 11). Jobs never include the student's name, phone, email or
free-text message.

### TutorJob
| Field | Type | Notes |
| --- | --- | --- |
| `id` | number | the enquiry id |
| `title` | string | written by an admin or generated at approval, e.g. "Maths tutor for Class 10 board exams" |
| `level` | TaxonomyRef | |
| `subjects` | TaxonomyRef[] | |
| `board` | TaxonomyRef \| null | |
| `mode` | TeachingMode | |
| `city` | TaxonomyRef | |
| `locality` | TaxonomyRef \| null | null for online, or when the locality is not known |
| `preferred_times` | PreferredTime[] | |
| `status` | JobStatus | |
| `unlock_count`, `unlock_limit` | number | |
| `posted_at` | string | time of approval |

### GET /jobs
Query: `q`, `area`, `subject`, `level`, `city`, `locality`, `modes[]`, `boards[]`, `times[]`, `open_only` (bool),
`sort` (JobSort), `page`, `per_page`. Returns only approved enquiries posted within the last N days (an admin setting).
200 `Paginated<TutorJob>`. `getJobs()`.

### GET /job-pages/resolve?subject=&city=
Both empty means the hub. 404 for unknown slugs, or when only one of the two is given. 200 `JobsLandingPage`: `path`, `h1`, `subtitle`,
`meta_title`, `meta_description`, `breadcrumbs`, admin `intro_title` / `intro[]` / `tips[]` / `faqs[]`,
`fee_note` (a string built from real approved-teacher fees, or null), `open_count`, `week_count`, `link_groups_bottom`,
`filters` (JobFilters), `list_title`, `updated_at`. Indexable when it is the hub, or when `open_count ≥ settings.min_jobs_for_index`
(3). `getJobsLanding()`.

### GET /sitemap/job-pages
200 `{ subject: string; city: string }[]` for pairs with at least `min_jobs_for_index` open jobs. `getJobsLandingParams()`.

---

## 9. Enquiries and contact (public, no account)

### POST /enquiries
Auth none. Throttled per IP and per phone. Body `EnquiryPayload`:
| Field | Type | Rule |
| --- | --- | --- |
| `teacher_id` | number \| null | null means "post your requirement" |
| `level_id`, `subject_id` | number | required |
| `board_id` | number \| null | |
| `mode` | TeachingMode \| `any` | |
| `city_id` | number \| null | |
| `locality` | string | 2–80 chars, free text |
| `preferred_times` | PreferredTime[] | |
| `gender_preference` | GenderPreference | |
| `budget` | number \| null | 1–100000 INR |
| `message` | string | ≤ 500 chars, no 10-digit numbers |
| `name` | string | 2–80 chars |
| `phone` | string | Indian mobile, 10 digits |
| `email` | string \| null | |
| `consent` | `true` | |
| `website` | string | honeypot, must be empty |
| `captcha_token` | string | Phase 2 only, checked on the server |

201 `{ "data": { "enquiry_id", "otp_sent_to", "resend_after_seconds" } }`, and the enquiry status becomes `pending_otp`. 422 with field errors.
The rules are the same as `enquirySchema`. `submitEnquiry()`.

### POST /enquiries/{id}/verify
Body `{ code }` (6 digits). 200 `{ "data": { "enquiry_id", "status": "pending_review" } }`. 422 with `errors.code`.
Once an admin approves it, it goes to the chosen teacher (direct) and to matching teachers, and it appears as a tutor job.
At most `unlock_limit` teachers can unlock it. `verifyEnquiryOtp()`.

### POST /enquiries/{id}/resend-otp
204, or 429 with `retry_after`. 404 when expired. `resendEnquiryOtp()`.

### POST /contact-messages
Body `{ name, role: ContactRole, email, phone | null, topic: ContactTopic, message (10–2000), consent: true, website }`,
plus `captcha_token` in Phase 2. 201 or 422. `submitContactMessage()`.

---

## 10. Teacher auth (Sanctum SPA, cookie based)

- The frontend and the API share a registrable domain (`www.` and `api.`) so the httpOnly session cookie works.
  The backend sets `SANCTUM_STATEFUL_DOMAINS` and `SESSION_DOMAIN`.
- Call `GET /sanctum/csrf-cookie` first. State-changing requests send `X-XSRF-TOKEN` with `credentials: "include"`.
- No tokens in localStorage. The `teacher` role is checked in `proxy.ts` (cookie present) and by `GET /me` in the
  dashboard layout. Login with a one-time code is not part of v1.

| Method & path | Body | Success | Errors | Frontend |
| --- | --- | --- | --- | --- |
| `POST /auth/login` | `{ identifier, password }` (mobile or email) | 204, cookie set | 422 with the same message for an unknown user and a wrong password; 429 | `login()` |
| `POST /auth/logout` | – | 204 | – | `logout()` |
| `POST /auth/email-code` | `{ email }` | 204, 6-digit code emailed (also used to resend) | 422, 429 | `sendEmailCode()` |
| `POST /auth/register` | `{ name, phone, email, email_code, password }` | 201, session started, `status: draft`, SMS OTP sent | 422 (`email` or `phone` taken, bad code) | `registerAccount()` |
| `POST /auth/verify-phone` | `{ code }` | 204; welcome coins credited once | 422 | `verifyPhone()` |
| `POST /auth/resend-phone-otp` | – | 204 | 429 with `retry_after` | `resendPhoneOtp()` |
| `POST /auth/forgot-password` | `{ identifier }` | 204 always | 422, 429 | `requestPasswordReset()` |
| `POST /auth/reset-password` | `{ code, password, confirm }` | 204; other sessions logged out | 422 | `resetPassword()` |

Password rule: 8 or more characters, including a number.

---

## 11. Teacher area (`/me/*`, auth: teacher session)

401 makes the frontend redirect to `/account/login?next=`. 403 when an action needs `approved` status.

### GET /me → TeacherAccount
| Field | Type | Notes |
| --- | --- | --- |
| `id`, `username` | number, string | username like `TO10101` (support reference) |
| `name`, `email`, `phone` | string | shown to the owner only |
| `status` | TeacherStatus | |
| `rejection_reason` | string \| null | when `rejected` |
| `changes_status` | ChangesStatus | edits to an approved profile; `none` unless `status = approved` |
| `changes_rejection_reason` | string \| null | when `changes_status = rejected` |
| `profile_completeness` | number | 0–100, from `checklist` |
| `is_paused` | boolean | |
| `paused_until` | string \| null | date worked out from `settings.pause_until`; null for `manual` |
| `coins` | CoinBalance | `{ total, free, paid, free_expiring: { amount, expires_at } \| null }` |
| `unread_enquiries`, `enquiries_this_month` | number | |
| `public_path` | string \| null | `/tutor/{slug}` when the profile is live |
| `checklist` | `{ label, done, action_label \| null, action_path \| null }[]` | |

### Enquiries inbox

`DashboardEnquiry`:
| Field | Type | Notes |
| --- | --- | --- |
| `id` | number | enquiry id (same as the job id) |
| `kind` | EnquiryKind | `direct` = the student chose this teacher; `matching` = sent by the team, or opened from a job |
| `student_label` | string | "Parent" or "Student"; never the name before unlock |
| `level` | TaxonomyRef | |
| `subjects` | TaxonomyRef[] | |
| `board` | TaxonomyRef \| null | |
| `mode` | TeachingMode | |
| `locality` | string | |
| `city` | TaxonomyRef | |
| `preferred_times` | PreferredTime[] | |
| `message` | string | the student's message (no contact details) |
| `received_at` | string | when it was sent to this teacher (for a job: `posted_at`) |
| `unlock_count`, `unlock_limit` | number | |
| `state` | EnquiryState | |
| `is_unlocked`, `is_read`, `is_dismissed` | boolean | per teacher |
| `unlock_cost` | number \| null | coins for this teacher (direct or shared cost) |
| `contact` | `{ name, phone, email \| null }` \| null | only after unlock |
| `follow_up` | FollowUpStatus \| null | per teacher, after unlock |
| `is_hired_by_me` | boolean | this teacher marked the student as hired |

| Method & path | Body / query | Response | Errors | Frontend |
| --- | --- | --- | --- | --- |
| `GET /me/enquiries` | `tab` (EnquiryTab), `page`, `per_page` | `Paginated<DashboardEnquiry>`, newest first. Leaves out dismissed enquiries, and jobs that were opened but not unlocked | – | `getMyEnquiries()` |
| `GET /me/enquiries/counts` | – | `Record<EnquiryTab, number>` | – | `getMyEnquiryCounts()` |
| `GET /me/enquiries/{id}` | – | `DashboardEnquiry`, and marks it read. For an approved job not yet sent to this teacher, returns it as `kind: matching` | 404 when unknown or not approved | `getMyEnquiry()` |
| `POST /me/enquiries/{id}/unlock` | – | 200 `{ data: DashboardEnquiry }` with `contact`. Spends free coins first, then paid, and writes a ledger row | 422 with `errors.coins: ["insufficient"]`; 409 when not open; 403 when not approved | `unlockEnquiry()` |
| `POST /me/enquiries/{id}/dismiss` | – | 204 | – | `dismissEnquiry()` |
| `POST /me/enquiries/{id}/report` | `{ reason: ReportReason, note: string ≤ 500 }` | 204 | 422 | `reportEnquiry()` |
| `PATCH /me/enquiries/{id}` | `{ follow_up: FollowUpStatus }` | 204 | 409 when not unlocked | `setFollowUp()` |
| `POST /me/enquiries/{id}/hired` | – | 204. Sets `state → filled` and `is_hired_by_me = true`, notifies other unlockers, and sends an SMS to the student | 409 when not unlocked | `markHired()` |

### Profile (edits wait for review once the profile is approved)

The live public profile is the last **approved** version. Saving a section writes to the teacher's working copy.
- When `status` is `draft` or `rejected`: saving edits the working copy, and submitting sets `status → pending`.
- When `status` is `approved`: saving sets `changes_status → draft`, and submitting sets `changes_status → pending`. An admin either approves
  (the working copy goes live and `changes_status → none`) or rejects (`changes_status → rejected`, with a reason).
- When `status` is `pending`: saving is allowed and stays in the same review.

`ProfileDraft` (the working copy):
| Fields | Section |
| --- | --- |
| `name`, `gender`, `headline`, `bio`, `language_ids[]` | `basic` |
| `teaching[]` = `{ level_id, subject_ids[], board_ids[] }`, `modes[]`, `state_id`, `city_id`, `locality_id`, `travel_locality_ids[]` | `subjects` |
| `experience_years`, `current_role`, `qualifications[]`, `experience_note` | `experience` |
| `fees[]`, `availability_days[]`, `availability_times[]` | `fees` |
| `photo_url`, `id_proof_type`, `id_proof_uploaded`, `address_proof_uploaded` | `documents` |
| `documents[]` = `{ id, kind: DocumentKind, status: DocumentStatus, rejection_reason, uploaded_at }` | read-only |

Section rules live in `src/lib/validation/profile.ts`: bio of at least 150 words with no phone numbers, emails or links;
at least one class row, mode, language, qualification and fee; ID proof required.

| Method & path | Body | Response | Frontend |
| --- | --- | --- | --- |
| `GET /me/profile` | – | `ProfileDraft` | `getMyProfileDraft()` |
| `PATCH /me/profile/{section}` | the section's schema (`basic`, `subjects`, `experience`, `fees`, `documents`) | 204 | `saveProfileSection()` |
| `POST /me/profile/submit` | `{ confirm: true }` | 204 (see the rules above) | `submitProfileForReview()` |
| `POST /me/uploads` | multipart `{ kind: DocumentKind, file }`; photo JPG/PNG ≤ 5 MB, documents JPG/PNG/PDF ≤ 10 MB | 201 `{ data: TeacherDocument }` | Phase 2 (UI only for now) |
| `DELETE /me/uploads/{id}` | – | 204 (`pending` or `rejected` files only) | Phase 2 |

Photos move to public storage once an admin accepts them. ID proof, address proof and certificates stay in private storage,
are visible to admins only, and never appear in an API response apart from their review state.

### Coins and payments

| Method & path | Body | Response | Frontend |
| --- | --- | --- | --- |
| `GET /me/coins` | – | `{ balance: CoinBalance, transactions: CoinTransaction[], packs: CoinPack[], payments: Payment[], settings: CoinSettings }` | `getMyCoins()` |
| `POST /me/coins/checkout` | `{ pack_id }` | Phase 2: `{ data: { order_id, gateway, amount_inr, key } }`. Phase 1: 422 "Payments aren't live yet" | `startCoinCheckout()` |

- `CoinTransaction = { id, created_at, kind: CoinTxKind, description, amount (signed), balance_after, expires_at | null }`
  (the latest 50; a paginated endpoint can come later if needed).
- `CoinPack = { id, name, coins | null, price_inr | null }` (null shows `[N]` or `[PRICE]`).
- `Payment = { id, created_at, invoice_no | null, item, amount_inr | null, method, status: PaymentStatus }`.
- Purchased coins never expire and are non-refundable. Free and bonus coins expire and are spent first.

### Settings and account

`AccountSettings = { is_paused, pause_until: PauseUntil, pause_reason: PauseReason | null,
notifications: Record<NotificationEvent, { sms: boolean; email: boolean }>, job_alerts, job_alert_frequency }`.

| Method & path | Body | Response | Frontend |
| --- | --- | --- | --- |
| `GET /me/settings` | – | `AccountSettings` | `getMySettings()` |
| `PATCH /me/settings` | `AccountSettings` | 204. Pausing hides the profile from lists and removes the Contact button | `saveSettings()` |
| `POST /me/password` | `{ current_password, password, confirm }` | 204 | Phase 2 (button disabled) |
| `POST /me/phone/code` | `{ phone }` | 204, OTP sent to the new number | Phase 2 |
| `PATCH /me/phone` | `{ phone, code }` | 204 | Phase 2 |
| `POST /me/email/code` | `{ email }` | 204, code sent to the new email | Phase 2 |
| `PATCH /me/email` | `{ email, code }` | 204 | Phase 2 |
| `POST /me/logout-others` | `{ password }` | 204 | Phase 2 |
| `POST /me/data-export` | – | 202, link emailed | `requestDataExport()` |
| `POST /me/delete-code` | – | 204, OTP sent | Phase 2 |
| `DELETE /me` | `{ code }` | 204. The profile then returns 404; enquiry contacts are kept for a legal period (the lawyer will confirm how long) | Phase 2 |

---

## 12. Admin-side data (Filament)

Next.js doesn't read these directly, but every value below feeds a public or `/me` field above. They're listed here so the
MySQL tables can be designed from this file. Table names are suggestions; types follow the enums in section 2.

**Users and roles**: `users` (id, name, email, phone, password, role `teacher|admin`, phone_verified_at,
email_verified_at, last_login_at). Admin roles and permissions through Filament Shield or similar: `super_admin`,
`moderator`, `content_editor`.

**Teachers**: `teachers` (user_id, username, slug, status, rejection_reason, suspended_reason, reviewed_by,
reviewed_at, is_verified, verified_at, verified_by, is_paused, pause_until, pause_reason, paused_until,
changes_status, changes_rejection_reason, approved_at, deleted_at), plus the **live** profile columns
(display name, gender, headline, bio, experience_years, current_role, experience_note, state/city/locality ids,
photo document id), plus child tables `teacher_subjects` (level_id, subject_id, board ids), `teacher_specializations`,
`teacher_languages`, `teacher_localities` (is_home), `teacher_modes`, `teacher_qualifications`, `teacher_fees` and
`teacher_availability`.
**Working copy**: `teacher_profile_revisions` (teacher_id, data JSON = ProfileDraft, status draft|pending|approved|rejected,
submitted_at, reviewed_by, reviewed_at, rejection_reason). Approving a revision copies its data into the live tables.

**Documents**: `teacher_documents` (teacher_id, kind, id_proof_type, disk, path, mime, size, status,
rejection_reason, reviewed_by, reviewed_at). Private disk for everything except accepted photos.

**Enquiries**: `enquiries` (id, teacher_id (null for a posted requirement), level_id, subject_id, board_id, mode, city_id,
locality_id (nullable) + locality_text, preferred_times, gender_preference, budget, message, name, phone, email,
consent_at, ip, user_agent, status EnquiryStatus, otp_verified_at, reviewed_by, reviewed_at, reject_reason,
job_title, state EnquiryState, unlock_limit, unlock_count, posted_at, closed_at, filled_at).
**Recipients**: `enquiry_recipients` (enquiry_id, teacher_id, kind, sent_at, read_at, dismissed_at, unlocked_at,
coins_spent, follow_up, hired_at), unique on (enquiry_id, teacher_id).
**Reports**: `enquiry_reports` (enquiry_id, teacher_id, reason, note, status open|actioned|dismissed, handled_by).
**OTPs**: `otp_codes` (purpose enquiry|register_phone|reset|change_phone|change_email|delete, target, code_hash,
expires_at, attempts).

**Coins**: `coin_transactions` (teacher_id, kind CoinTxKind, bucket free|paid, amount, balance_after, expires_at,
enquiry_id, payment_id, admin_id, note). The balance is the sum per bucket, minus expired free coins.
`coin_packs` (name, coins, price_inr, is_active, sort_order). `payments` (teacher_id, pack_id, gateway, gateway_order_id,
gateway_payment_id, amount_inr, gst_amount, status PaymentStatus, invoice_no, method_label, refunded_at).

**Settings** (key/value, on a Filament settings page): `direct_unlock_cost`, `shared_unlock_cost`, `welcome_coins`,
`free_coin_days`, `gst_percent`, `unlock_limit` (5), `min_teachers_for_index` (5), `min_jobs_for_index` (3),
`min_bio_words_for_index` (150), `job_visible_days`, `enquiry_otp_ttl_minutes`.

**Taxonomy CRUD**: `levels`, `subjects`, `specializations`, `boards`, `languages`, `states`, `cities` and
`localities`, each with slug, name, sort_order and is_active. Slugs are checked for clashes across subjects, specializations and levels,
and against the reserved words `in` and `state`.

**Landing pages**: `landing_pages` (type, subject_id, specialization_id, level_id, state_id, city_id, locality_id,
h1, subtitle, meta_title, meta_description, intro_title, intro (paragraphs JSON), how_to_choose JSON, index_override,
is_published, updated_by, updated_at), plus `landing_page_faqs` (landing_page_id, question, answer, sort_order).
Filament shows the live `teacher_count` against the threshold, and the resulting index state.
**Jobs landing content**: `job_pages` (subject_id nullable, city_id nullable, intro_title, intro, tips, faqs, meta overrides).

**Site content**: `site_links` (placement home_popular|home_jobs|footer_locations|footer_subjects|footer_tutors,
label, target type + id, sort_order); `home_subjects` and `home_cities` picks; `faqs` (group
students|teachers|coins|privacy, question, answer, sort_order, is_published).
**Contact messages**: `contact_messages` (name, role, email, phone, topic, message, ip, status new|handled|spam,
handled_by).

## 13. Open items (they don't block v1)

- Captcha provider (the field name `captcha_token` is already fixed).
- GST treatment on coin packs (`gst_percent`, `gst_amount`).
- Payment gateway and the details of the checkout response.
- What data is kept after `DELETE /me` (for the lawyer).
- Reviews and paid plans are Phase 3, so v1 has no tables or fields for them.
