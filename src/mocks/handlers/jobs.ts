// Mock implementation of GET /jobs and GET /job-pages/resolve.
import { jobs } from "@/mocks/data/jobs";
import { cities, localities, subjects } from "@/mocks/data/taxonomy";
import { paginate } from "@/mocks/paginate";
import { siteConfig } from "@/lib/site-config";
import { jobsPath, tutorsPath } from "@/lib/utils/paths";
import type { Paginated } from "@/types/common";
import type { JobFilters, JobsLandingPage, TutorJob } from "@/types/job";
import { mockLandingIndexable } from "./landing";
import { listedTeachers } from "./teachers";

const has = (refs: { slug: string }[], slug: string) => refs.some((r) => r.slug === slug);

function matches(j: TutorJob, f: JobFilters): boolean {
  if (f.q) {
    const q = f.q.toLowerCase();
    if (![j.title, ...j.subjects.map((s) => s.name)].join(" ").toLowerCase().includes(q)) return false;
  }
  if (f.area) {
    const a = f.area.toLowerCase();
    if (![j.city.name, j.locality?.name ?? ""].join(" ").toLowerCase().includes(a)) return false;
  }
  if (f.subject && !has(j.subjects, f.subject)) return false;
  if (f.level && j.level.slug !== f.level) return false;
  if (f.city && j.city.slug !== f.city) return false;
  if (f.locality && j.locality?.slug !== f.locality) return false;
  if (f.modes?.length && !f.modes.includes(j.mode)) return false;
  if (f.boards?.length && (!j.board || !f.boards.includes(j.board.slug))) return false;
  if (f.times?.length && !f.times.some((t) => j.preferred_times.includes(t))) return false;
  if (f.open_only && j.status !== "open") return false;
  return true;
}

export function mockListJobs(filters: JobFilters, page: number, perPage: number): Paginated<TutorJob> {
  const list = jobs.filter((j) => matches(j, filters));
  if (filters.sort === "spots_left") {
    list.sort((a, b) => b.unlock_limit - b.unlock_count - (a.unlock_limit - a.unlock_count));
  } else {
    list.sort((a, b) => b.posted_at.localeCompare(a.posted_at));
  }
  return paginate(list, page, perPage);
}

/** Jobs landing for /tutor-jobs (hub) and /tutor-jobs/[subject]/in/[city]. */
export function mockGetJobsLanding(params: { subject?: string; city?: string }): JobsLandingPage | null {
  const subject = params.subject ? subjects.find((s) => s.slug === params.subject) : undefined;
  const city = params.city ? cities.find((c) => c.slug === params.city) : undefined;
  if ((params.subject && !subject) || (params.city && !city)) return null;
  if (!!subject !== !!city) return null;

  const filters: JobFilters = { subject: subject?.slug, city: city?.slug };
  const all = jobs.filter((j) => matches(j, filters));
  const open = all.filter((j) => j.status === "open");
  const weekAgo = new Date("2026-12-09T00:00:00+05:30").getTime() - 7 * 86400000;
  const where = city ? ` in ${city.name}` : "";
  const what = subject ? `${subject.name} tutor jobs` : "Tutor jobs";
  const hourly = listedTeachers({ subject: subject?.slug, city: city?.slug })
    .filter((t) => t.fee_unit === "per_hour" && t.fee_from != null)
    .map((t) => t.fee_from as number);

  return {
    path: jobsPath({ subject: subject?.slug, city: city?.slug }),
    h1: `${what}${where}`,
    subtitle: `Home and online ${subject ? `${subject.name} ` : ""}tuition requirements from parents and students${where}, checked by our team before they're posted.`,
    meta_title: `${what}${where} – ${open.length} Open Requirements`,
    meta_description: `Browse ${open.length} open ${subject ? `${subject.name} ` : ""}home and online tuition jobs${where}. Requirements are checked by our team. Create a free teacher profile to unlock contacts.`,
    breadcrumbs: [
      { label: "Home", path: "/" },
      { label: "Tutor jobs", path: "/tutor-jobs" },
      ...(subject && city
        ? [
            { label: `${subject.name} tutor jobs in ${city.name}`, path: jobsPath({ subject: subject.slug, city: city.slug }) },
          ]
        : []),
    ],
    intro_title: subject && city ? `${subject.name} tuition demand in ${city.name}` : "About tutor jobs",
    intro: [
      subject && city
        ? `[Unique admin-written intro for teachers: which classes and areas ask most often for ${subject.name} in ${city.name}, home vs online split, typical timings. Built from real enquiry data.]`
        : "[Admin-written intro for the tutor jobs hub: how requirements are checked, how unlocking works, and how to get matched.]",
    ],
    tips: ["[Admin-written tips: complete profile, clear photo, list localities you travel to, respond fast after unlocking.]"],
    fee_note: hourly.length
      ? `Approved ${subject ? `${subject.name} ` : ""}tutors${where} list fees from ₹${Math.min(...hourly)} to ₹${Math.max(...hourly)} per hour.`
      : null,
    faqs: [
      { question: "How do I apply for a tuition job here?", answer: "Create a free teacher profile, get approved, then unlock any open requirement with coins." },
      { question: "What does unlocking cost?", answer: "[Answer managed in admin › FAQs]" },
      { question: "Are these real requirements?", answer: "[Answer managed in admin › FAQs]" },
    ],
    open_count: open.length,
    week_count: all.filter((j) => new Date(j.posted_at).getTime() >= weekAgo).length,
    link_groups_bottom: subject && city
      ? [
          {
            title: "Jobs in other subjects",
            style: "list",
            links: subjects
              .filter((s) => s.id !== subject.id && jobs.some((j) => j.city.id === city.id && has(j.subjects, s.slug)))
              .map((s) => ({ label: `${s.name} tutor jobs in ${city.name}`, path: jobsPath({ subject: s.slug, city: city.slug }) })),
          },
          {
            title: "Find a tutor instead",
            style: "list",
            links: [
              { label: `${subject.name} tutors in ${city.name}`, path: mockLandingIndexable({ subject: subject.slug, city: city.slug }) ? tutorsPath({ subject: subject.slug, city: city.slug }) : null },
              { label: `Tutors in ${city.name}`, path: mockLandingIndexable({ city: city.slug }) ? tutorsPath({ city: city.slug }) : null },
            ],
          },
        ]
      : [
          {
            title: "Tutor jobs by subject and city",
            style: "list",
            links: mockJobsLandingParams().map((p) => ({
              label: `${subjects.find((s) => s.slug === p.subject)!.name} tutor jobs in ${cities.find((c) => c.slug === p.city)!.name}`,
              path: jobsPath(p),
            })),
          },
        ],
    filters,
    list_title: `${open.length} open ${subject ? `${subject.name} ` : ""}tutor jobs${where}`,
    updated_at: all[0]?.posted_at ?? "2026-12-01T10:00:00+05:30",
  };
}

/** Jobs landings worth having: subject + city pairs with at least siteConfig.minJobsForIndex open jobs. */
export function mockJobsLandingParams(): { subject: string; city: string }[] {
  const out: { subject: string; city: string }[] = [];
  for (const c of cities) {
    for (const s of subjects) {
      const n = jobs.filter((j) => j.status === "open" && j.city.id === c.id && has(j.subjects, s.slug)).length;
      if (n >= siteConfig.minJobsForIndex) out.push({ subject: s.slug, city: c.slug });
    }
  }
  return out;
}

export function mockLocalityNames(cityId: number): string[] {
  return localities.filter((l) => l.city_id === cityId).map((l) => l.name);
}
