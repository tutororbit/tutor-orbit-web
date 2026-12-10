// Mock implementation of GET /landing-pages/resolve. Builds what the Laravel backend will return:
// taxonomy lookups, live counts from approved teachers, and admin content from mocks/data/landing-content.
import { landingContent } from "@/mocks/data/landing-content";
import { cities, levels, localities, specializations, states, subjects } from "@/mocks/data/taxonomy";
import { isLandingIndexable } from "@/lib/seo/is-indexable";
import { RESERVED_TUTOR_SLUGS, tutorsPath, type TutorsPathParams } from "@/lib/utils/paths";
import { tutorCount } from "@/lib/utils/format";
import type { TaxonomyRef } from "@/types/common";
import type {
  Crumb,
  Faq,
  LandingLink,
  LandingLinkGroup,
  LandingPage,
  LandingStats,
  LandingType,
} from "@/types/landing";
import type { TeacherFilters, TeacherProfile } from "@/types/teacher";
import { listedTeachers } from "./teachers";

type Ref = TaxonomyRef;

const findRef = (list: Ref[], slug?: string): Ref | null => (slug ? (list.find((x) => x.slug === slug) ?? null) : null);

/** Subject slugs and specialization slugs share /tutors/[subject]. */
export function resolveSubjectSlug(slug: string): Ref | null {
  if ((RESERVED_TUTOR_SLUGS as readonly string[]).includes(slug)) return null;
  return findRef(subjects, slug) ?? findRef(specializations, slug);
}

const filtersFor = (p: TutorsPathParams): TeacherFilters => ({
  subject: p.subject,
  level: p.level,
  state: p.state,
  city: p.city,
  locality: p.locality,
});

function landingIndexable(p: TutorsPathParams): boolean {
  const path = tutorsPath(p);
  const content = landingContent[path];
  return isLandingIndexable({
    approved_teacher_count: listedTeachers(filtersFor(p)).length,
    has_unique_intro: (content?.intro.length ?? 0) > 0,
    index_override: content?.index_override ?? "auto",
  });
}

/** A link to another landing page: path only when that page is indexable. */
function link(label: string, p: TutorsPathParams, withCount = false): LandingLink {
  const count = listedTeachers(filtersFor(p)).length;
  return {
    label,
    path: landingIndexable(p) ? tutorsPath(p) : null,
    ...(withCount ? { note: tutorCount(count) } : {}),
  };
}

function statsFor(list: TeacherProfile[]): LandingStats {
  const hourly = list.filter((t) => t.fee_unit === "per_hour" && t.fee_from != null).map((t) => t.fee_from as number);
  return {
    teacher_count: list.length,
    city_count: new Set(list.map((t) => t.city.id)).size,
    locality_count: new Set(list.flatMap((t) => t.localities.map((l) => l.id))).size,
    fee_min: hourly.length ? Math.min(...hourly) : null,
    fee_max: hourly.length ? Math.max(...hourly) : null,
    home_count: list.filter((t) => t.modes.includes("home")).length,
    online_count: list.filter((t) => t.modes.includes("online")).length,
  };
}

const placeholderFaqs = (questions: string[]): Faq[] =>
  questions.map((question) => ({ question, answer: "[Answer managed in admin › FAQs]" }));

const cityOf = (cityRef: Ref) => cities.find((c) => c.id === cityRef.id)!;
const stateOfCity = (cityRef: Ref) => states.find((s) => s.id === cityOf(cityRef).state_id)!;

type Resolved = {
  type: LandingType;
  subject: Ref | null;
  level: Ref | null;
  state: Ref | null;
  city: Ref | null;
  locality: Ref | null;
};

export type LandingParams = TutorsPathParams;

function resolve(type: LandingType, p: LandingParams): Resolved | null {
  const subject = p.subject ? resolveSubjectSlug(p.subject) : null;
  const level = findRef(levels, p.level);
  const state = findRef(states, p.state);
  const city = findRef(cities, p.city);
  const locality = findRef(localities, p.locality);

  if (p.subject && !subject) return null;
  if (p.level && !level) return null;
  if (p.state && !state) return null;
  if (p.city && !city) return null;
  if (p.locality && !locality) return null;
  if (locality && city && localities.find((l) => l.id === locality.id)!.city_id !== city.id) return null;

  const needs: Record<LandingType, (keyof LandingParams)[]> = {
    hub: [],
    state: ["state"],
    city: ["city"],
    locality: ["city", "locality"],
    subject: ["subject"],
    subject_level: ["subject", "level"],
    subject_city: ["subject", "city"],
    subject_locality: ["subject", "city", "locality"],
  };
  if (needs[type].some((key) => !p[key])) return null;
  return { type, subject, level, state, city, locality };
}

function placeName(r: Resolved): string {
  if (r.locality && r.city) return `${r.locality.name}, ${r.city.name}`;
  if (r.city) return r.city.name;
  if (r.state) return r.state.name;
  return "India";
}

function heading(r: Resolved): string {
  const subj = r.subject ? `${r.subject.name} tutors` : "Tutors";
  switch (r.type) {
    case "hub":
      return "Find home and online tutors across India";
    case "subject":
      return `${r.subject!.name} tutors`;
    case "subject_level":
      return `${r.subject!.name} tutors for ${r.level!.name}`;
    default:
      return `${subj} in ${placeName(r)}`;
  }
}

function subtitle(r: Resolved, list: TeacherProfile[]): string {
  const subj = r.subject ? `${r.subject.name} ` : "";
  switch (r.type) {
    case "hub":
      return "Browse checked tutors by subject, class or city. Send one enquiry and matching tutors call you.";
    case "state": {
      const names = [...new Set(list.map((t) => t.city.name))].slice(0, 3);
      return names.length
        ? `Home and online tutors in ${names.join(", ")} and other cities in ${r.state!.name}.`
        : `Home and online tutors across ${r.state!.name}.`;
    }
    case "subject":
      return `Home and online ${subj}tutors for every class, checked by our team.`;
    case "subject_level":
      return `Home and online ${subj}tutors for ${r.level!.name}, checked by our team.`;
    default:
      return `Home and online ${subj}tutors in ${placeName(r)}, checked by our team.`;
  }
}

function crumbs(r: Resolved): Crumb[] {
  const c: Crumb[] = [{ label: "Home", path: "/" }];
  if (r.type === "hub") return [...c, { label: "Tutors", path: "/tutors" }];
  c.push({ label: "Tutors", path: "/tutors" });
  if (r.type === "state") return [...c, { label: r.state!.name, path: tutorsPath({ state: r.state!.slug }) }];
  if (r.subject) c.push({ label: `${r.subject.name} tutors`, path: tutorsPath({ subject: r.subject.slug }) });
  if (r.level) c.push({ label: r.level.name, path: tutorsPath({ subject: r.subject!.slug, level: r.level.slug }) });
  if (r.city) c.push({ label: r.city.name, path: tutorsPath({ subject: r.subject?.slug, city: r.city.slug }) });
  if (r.locality)
    c.push({
      label: r.locality.name,
      path: tutorsPath({ subject: r.subject?.slug, city: r.city!.slug, locality: r.locality.slug }),
    });
  return c;
}

function linkGroups(r: Resolved): { top: LandingLinkGroup[]; bottom: LandingLinkGroup[] } {
  const top: LandingLinkGroup[] = [];
  const bottom: LandingLinkGroup[] = [];
  const s = r.subject?.slug;

  if (r.type === "hub") {
    top.push({ title: "Browse by subject", style: "cards", links: subjects.map((x) => link(`${x.name} tutors`, { subject: x.slug }, true)) });
    top.push({ title: "Browse by city", style: "cards", links: cities.map((x) => link(x.name, { city: x.slug }, true)) });
    top.push({ title: "Browse by state", style: "chips", links: states.map((x) => link(x.name, { state: x.slug })) });
  }

  if (r.type === "state") {
    const stateCities = cities.filter((c) => c.state_id === r.state!.id);
    top.push({ title: `Cities in ${r.state!.name}`, style: "cards", links: stateCities.map((c) => link(c.name, { city: c.slug }, true)) });
    top.push({
      title: `Popular subjects in ${r.state!.name}`,
      style: "cards",
      links: subjects.slice(0, 4).map((x) => link(`${x.name} tutors`, { subject: x.slug }, false)),
    });
    bottom.push({
      title: "Other states",
      style: "list",
      links: states.filter((x) => x.id !== r.state!.id).map((x) => link(`Tutors in ${x.name}`, { state: x.slug })),
    });
  }

  if (r.type === "subject" || r.type === "subject_level") {
    top.push({
      title: `${r.subject!.name} tutors by class`,
      style: "chips",
      links: levels.map((l) => link(l.name, { subject: s, level: l.slug })),
    });
    top.push({
      title: `${r.subject!.name} tutors by city`,
      style: "cards",
      links: cities.map((c) => link(`${r.subject!.name} tutors in ${c.name}`, { subject: s, city: c.slug }, true)),
    });
    const specs = specializations.filter((x) => subjects.find((y) => y.slug === s)?.id === x.subject_id);
    if (specs.length) top.push({ title: "Specialisations", style: "chips", links: specs.map((x) => link(x.name, { subject: x.slug })) });
    bottom.push({
      title: "Related subjects",
      style: "list",
      links: subjects.filter((x) => x.slug !== s).slice(0, 5).map((x) => link(`${x.name} tutors`, { subject: x.slug })),
    });
  }

  if (r.city && (r.type === "city" || r.type === "subject_city")) {
    const locs = localities.filter((l) => l.city_id === r.city!.id);
    top.push({
      title: "Areas covered",
      style: "chips",
      links: locs.map((l) => link(l.name, { subject: s, city: r.city!.slug, locality: l.slug })),
    });
    bottom.push({
      title: "Related subjects",
      style: "list",
      links: [
        ...subjects
          .filter((x) => x.slug !== s)
          .slice(0, 4)
          .map((x) => link(`${x.name} tutors in ${r.city!.name}`, { subject: x.slug, city: r.city!.slug })),
        ...(s ? [link(`All tutors in ${r.city!.name}`, { city: r.city!.slug })] : []),
      ],
    });
    bottom.push({
      title: r.subject ? `${r.subject.name} tutors in other cities` : "Other cities",
      style: "list",
      links: [
        ...cities
          .filter((c) => c.id !== r.city!.id)
          .map((c) => link(r.subject ? `${r.subject.name} tutors in ${c.name}` : `Tutors in ${c.name}`, { subject: s, city: c.slug })),
        link(r.subject ? `${r.subject.name} tutors in India` : "All tutors in India", { subject: s }),
      ],
    });
    const st = stateOfCity(r.city);
    bottom.push({ title: "State", style: "list", links: [link(`Tutors in ${st.name}`, { state: st.slug })] });
  }

  if (r.locality && (r.type === "locality" || r.type === "subject_locality")) {
    const nearby = localities.filter((l) => l.city_id === r.city!.id && l.id !== r.locality!.id);
    bottom.push({
      title: "Nearby areas",
      style: "list",
      links: nearby.map((l) =>
        link(`${r.subject ? `${r.subject.name} tutors` : "Tutors"} in ${l.name}`, { subject: s, city: r.city!.slug, locality: l.slug }),
      ),
    });
    bottom.push({
      title: "More pages",
      style: "list",
      links: [
        link(`${r.subject ? `${r.subject.name} tutors` : "Tutors"} in ${r.city!.name}`, { subject: s, city: r.city!.slug }),
        ...(s ? [link(`All tutors in ${r.locality.name}`, { city: r.city!.slug, locality: r.locality.slug })] : []),
      ],
    });
  }

  return { top, bottom };
}

function faqsFor(r: Resolved): Faq[] {
  const where = placeName(r);
  const subj = r.subject ? `${r.subject.name} tutors` : "tutors";
  switch (r.type) {
    case "hub":
      return placeholderFaqs([
        "How do I find a tutor near me?",
        "Are the tutors verified?",
        "How much do home tutors charge?",
        "Can I choose online classes?",
      ]);
    case "state":
      return placeholderFaqs([
        `Which boards do tutors in ${where} teach?`,
        `Can I find a tutor who speaks my language in ${where}?`,
        "Are there tutors for Intermediate and entrance exams?",
      ]);
    case "subject":
    case "subject_level":
      return placeholderFaqs([
        `How much do ${subj} charge?`,
        `Can I get an online ${r.subject!.name} tutor?`,
        "Can I take a demo class first?",
      ]);
    default:
      return placeholderFaqs([
        `How much do ${subj} in ${where} charge?`,
        `Can I find a female ${r.subject ? r.subject.name + " " : ""}tutor near me?`,
        "Do tutors here teach both CBSE and State board?",
        "Can I take a demo class first?",
      ]);
  }
}

function quickFilters(r: Resolved, base: TeacherFilters): LandingPage["quick_filters"] {
  if (r.type === "hub" || r.type === "state") return [];
  const chips: LandingPage["quick_filters"] = [{ label: "Online only", filters: { ...base, modes: ["online"] } }];
  if (!r.level) {
    for (const l of levels.slice(0, 5)) chips.push({ label: l.name, filters: { ...base, level: l.slug } });
  }
  chips.push({ label: "Verified only", filters: { ...base, verified: true } });
  return chips;
}

export function mockGetLandingPage(type: LandingType, params: LandingParams): LandingPage | null {
  const r = resolve(type, params);
  if (!r) return null;

  const p: TutorsPathParams = {
    subject: r.subject?.slug,
    level: r.level?.slug,
    state: r.state?.slug,
    city: r.city?.slug,
    locality: r.locality?.slug,
  };
  const path = tutorsPath(p);
  const filters = filtersFor(p);
  const list = listedTeachers(filters);
  const stats = statsFor(list);
  const content = landingContent[path];
  const h1 = heading(r);
  const { top, bottom } = linkGroups(r);
  const titleCase = h1.replace(/\btutors\b/, "Tutors");
  const countText = stats.teacher_count > 0 ? ` – ${tutorCount(stats.teacher_count).replace("tutor", "Tutor")}` : "";

  return {
    type,
    path,
    h1,
    subtitle: subtitle(r, list),
    meta_title: r.type === "hub" ? "Home and Online Tutors Across India" : `${titleCase}${countText}`,
    meta_description:
      r.type === "hub"
        ? "Find home and online tutors across India by subject, class and city. Compare checked profiles and send one enquiry. No sign-up needed."
        : `Compare ${stats.teacher_count > 0 ? tutorCount(stats.teacher_count) : "tutors"} for ${r.subject?.name ?? "all subjects"}${r.level ? ` (${r.level.name})` : ""} in ${placeName(r)}. Check experience, fees and areas served, then send one enquiry. No sign-up needed.`,
    breadcrumbs: crumbs(r),
    intro_title:
      r.type === "hub" ? "About our tutors" : `About ${r.subject ? `${r.subject.name} ` : ""}tuition${r.type === "subject" || r.type === "subject_level" ? "" : ` in ${placeName(r)}`}`,
    intro: content?.intro ?? [],
    how_to_choose: content?.how_to_choose ?? [],
    faqs: faqsFor(r),
    stats,
    link_groups_top: top,
    link_groups_bottom: bottom,
    quick_filters: quickFilters(r, filters),
    filters: { ...filters, sort: r.type === "hub" ? "newest" : undefined },
    list_title:
      r.type === "hub"
        ? "Recently approved tutors"
        : r.type === "state"
          ? `Top tutors in ${r.state!.name}`
          : `${tutorCount(stats.teacher_count)}${r.subject ? ` for ${r.subject.name}` : ""}${r.level ? `, ${r.level.name}` : ""}${r.city ? ` in ${placeName(r)}` : ""}`,
    index_override: content?.index_override ?? "auto",
    updated_at: content?.updated_at ?? "2026-12-01T10:00:00+05:30",
  };
}

/** Every landing combination that exists in the taxonomy, for sitemaps and generateStaticParams. */
export function mockListLandingParams(): { type: LandingType; params: LandingParams }[] {
  const out: { type: LandingType; params: LandingParams }[] = [{ type: "hub", params: {} }];
  const subjSlugs = [...subjects, ...specializations].map((x) => x.slug);
  for (const st of states) out.push({ type: "state", params: { state: st.slug } });
  for (const c of cities) {
    out.push({ type: "city", params: { city: c.slug } });
    for (const l of localities.filter((x) => x.city_id === c.id)) out.push({ type: "locality", params: { city: c.slug, locality: l.slug } });
  }
  for (const s of subjSlugs) {
    out.push({ type: "subject", params: { subject: s } });
    for (const l of levels) out.push({ type: "subject_level", params: { subject: s, level: l.slug } });
    for (const c of cities) {
      out.push({ type: "subject_city", params: { subject: s, city: c.slug } });
      for (const l of localities.filter((x) => x.city_id === c.id))
        out.push({ type: "subject_locality", params: { subject: s, city: c.slug, locality: l.slug } });
    }
  }
  return out;
}

export { link as mockLandingLink, landingIndexable as mockLandingIndexable };

/**
 * Mock of GET /teachers/{id}/links: breadcrumbs and "Find more tutors" for a profile.
 * Only indexable landing pages appear as links; others are left out of the trail.
 */
export function mockProfileLinks(t: TeacherProfile): { breadcrumbs: Crumb[]; find_more: LandingLink[] } {
  const city = t.city.slug;
  const loc = t.localities[0];
  const crumbs: Crumb[] = [{ label: "Home", path: "/" }];
  if (landingIndexable({ city })) crumbs.push({ label: `Tutors in ${t.city.name}`, path: tutorsPath({ city }) });
  else crumbs.push({ label: "Tutors", path: "/tutors" });
  if (loc && landingIndexable({ city, locality: loc.slug })) crumbs.push({ label: loc.name, path: tutorsPath({ city, locality: loc.slug }) });
  crumbs.push({ label: t.name, path: `/tutor/${t.slug}` });

  const candidates: LandingLink[] = [];
  for (const s of [...t.subjects, ...t.specializations]) {
    if (loc) candidates.push(link(`${s.name} tutors in ${loc.name}`, { subject: s.slug, city, locality: loc.slug }));
    candidates.push(link(`${s.name} tutors in ${t.city.name}`, { subject: s.slug, city }));
  }
  if (loc) candidates.push(link(`All tutors in ${loc.name}`, { city, locality: loc.slug }));
  candidates.push(link(`All tutors in ${t.city.name}`, { city }));
  for (const s of t.subjects) candidates.push(link(`${s.name} tutors`, { subject: s.slug }));
  const find_more = candidates.filter((l) => l.path).slice(0, 6);
  return { breadcrumbs: crumbs, find_more };
}
