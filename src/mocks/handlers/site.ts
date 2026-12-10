// Mock implementation of the site content endpoints. In Phase 2 the admin picks these in Filament;
// here they are derived from mock data so links always respect the indexability rule.
import { cities, localities, specializations, subjects } from "@/mocks/data/taxonomy";
import { teachers } from "@/mocks/data/teachers";
import { jobsPath, profilePath, tutorsPath } from "@/lib/utils/paths";
import type { FooterLinks, HomePage, SiteLink } from "@/types/site";
import { mockLandingIndexable } from "./landing";
import { mockJobsLandingParams } from "./jobs";
import { listedTeachers } from "./teachers";
import { isProfileIndexable } from "@/lib/seo/is-indexable";

const onlyIndexable = (items: { label: string; params: Parameters<typeof tutorsPath>[0] }[]): SiteLink[] =>
  items.filter((i) => mockLandingIndexable(i.params ?? {})).map((i) => ({ label: i.label, path: tutorsPath(i.params) }));

export function mockGetHomePage(): HomePage {
  return {
    popular_links: onlyIndexable([
      { label: "Maths in Hyderabad", params: { subject: "maths", city: "hyderabad" } },
      { label: "Maths tutors", params: { subject: "maths" } },
      { label: "Tutors in Hyderabad", params: { city: "hyderabad" } },
      { label: "Tutors in Bengaluru", params: { city: "bengaluru" } },
      { label: "Spoken English", params: { subject: "spoken-english" } },
    ]),
    popular_job_links: [
      ...mockJobsLandingParams()
        .slice(0, 3)
        .map((p) => ({
          label: `${subjects.find((s) => s.slug === p.subject)!.name} tutor jobs in ${cities.find((c) => c.slug === p.city)!.name}`,
          path: jobsPath(p),
        })),
      { label: "All tutor jobs", path: "/tutor-jobs" },
    ],
    subjects: subjects.slice(0, 8).map((s) => ({
      id: s.id,
      slug: s.slug,
      name: s.name,
      teacher_count: listedTeachers({ subject: s.slug }).length,
      path: mockLandingIndexable({ subject: s.slug }) ? tutorsPath({ subject: s.slug }) : null,
    })),
    cities: cities.slice(0, 3).map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      teacher_count: listedTeachers({ city: c.slug }).length,
      path: mockLandingIndexable({ city: c.slug }) ? tutorsPath({ city: c.slug }) : null,
      localities: localities
        .filter((l) => l.city_id === c.id)
        .slice(0, 3)
        .map((l) => ({
          id: l.id,
          slug: l.slug,
          name: l.name,
          path: mockLandingIndexable({ city: c.slug, locality: l.slug }) ? tutorsPath({ city: c.slug, locality: l.slug }) : null,
        })),
    })),
  };
}

export function mockGetFooterLinks(): FooterLinks {
  const locs = onlyIndexable([
    ...cities.map((c) => ({ label: `Tutors in ${c.name}`, params: { city: c.slug } })),
    ...localities.map((l) => {
      const c = cities.find((x) => x.id === l.city_id)!;
      return { label: `Tutors in ${l.name}, ${c.name}`, params: { city: c.slug, locality: l.slug } };
    }),
  ]);
  const subs = onlyIndexable(
    [...subjects, ...specializations].map((s) => ({ label: `${s.name} tutors`, params: { subject: s.slug } })),
  );
  const tutors = teachers
    .filter((t) => isProfileIndexable(t) && !t.is_paused)
    .slice(0, 5)
    .map((t) => ({
      label: `${t.name}, ${t.subjects[0].name} tutor in ${t.localities[0]?.name ?? t.city.name}`,
      path: profilePath(t.slug),
    }));
  return { locations: locs.slice(0, 5), subjects: subs.slice(0, 5), tutors };
}

/**
 * Mock of GET /site/faqs (all groups in one response). Admin-managed in Filament. Answers below restate decisions already
 * made (OTP, max 5 teachers, private numbers, teacher-set fees, coin rules); "[...]" ones are pending.
 */
export function mockGetSiteFaqs(): Record<"students" | "teachers" | "coins" | "privacy", { question: string; answer: string }[]> {
  const pending = "[Answer managed in admin › FAQs]";
  return {
    students: [
      { question: "Do I need to create an account?", answer: "No. You can search and send enquiries without signing up. We only verify your mobile number with a one-time code when you send an enquiry." },
      { question: "How many teachers will see my enquiry?", answer: "Our team checks your enquiry first. Then it goes to the teacher you chose and up to 4 other teachers who match your class, subject and area. At most 5 teachers can see your contact details." },
      { question: "Who decides the fees?", answer: "Each teacher sets their own fees, and their profile shows a starting fee. You agree the final fee directly with the teacher." },
      { question: "Is it free for parents and students?", answer: pending },
      { question: "How do I stop calls from teachers?", answer: pending },
    ],
    teachers: [
      { question: "Is it free to create a profile?", answer: pending },
      { question: "How long does approval take?", answer: pending },
      { question: "What documents do I need?", answer: "An ID proof (masked Aadhaar, PAN, passport, driving licence or voter ID). Address proof and certificates are optional. Only our admin team sees your documents." },
      { question: "Can I teach only online?", answer: "Yes. You still add your city and locality so nearby students can find you, then pick Online as your mode." },
    ],
    coins: [
      { question: "What are coins?", answer: "Coins are how teachers unlock a student's name and number. Enquiries sent to you and matching leads each cost a set number of coins." },
      { question: "Do coins expire?", answer: "Coins you buy never expire. Free welcome and bonus coins expire after a set number of days, and free coins are always used first." },
      { question: "Can I get a refund on coins?", answer: "Purchased coins are non-refundable. Failed or double payments are refunded. See the refund and coins policy for details." },
      { question: "What happens after 5 teachers unlock?", answer: "The enquiry closes and no one else can unlock it. It also closes as soon as a teacher marks the student as hired." },
    ],
    privacy: [
      { question: "Will my phone number be public?", answer: "No. Your number is never shown on the site. Only up to 5 matching teachers who unlock your enquiry can see it." },
      { question: "How are teachers verified?", answer: "Our team reviews every teacher profile before it appears in search. Teachers with a Verified badge have also had their documents checked by us." },
      { question: "How do I report a teacher or enquiry?", answer: "Use the contact form and pick the matching topic. Teachers can also report an enquiry as spam from their dashboard." },
    ],
  };
}
