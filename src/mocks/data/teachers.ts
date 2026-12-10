// MOCK DATA (Phase 1). Every person here is fictional (surnames Demo / Sample / Test). No contact details.
import { boards, cities, languages, levels, localities, specializations, states, subjects } from "./taxonomy";
import type { TaxonomyRef } from "@/types/common";
import type { FeeUnit, Gender, TeacherProfile, TeacherStatus, TeachingMode } from "@/types/teacher";

// 150+ words, so these profiles pass the indexability rule.
const longBio = [
  "I have been teaching school students for several years, mostly one to one at home and online.",
  "Every new student starts with a short check of what they already know, then we work through each chapter with worked examples before moving to practice questions.",
  "I keep a simple notebook of mistakes for each student so we come back to weak areas every week, not only before exams.",
  "Parents get a short update every few classes on what we finished, what needs more practice and what comes next.",
  "I prefer small, regular homework over long assignments, because it builds the habit without burning students out.",
  "For board exam students I add timed practice with past-paper style questions from the second term.",
  "I teach in English and one regional language and adjust the pace for each student instead of following a fixed plan.",
  "A first trial session helps us both decide whether my way of teaching suits the student before we fix a regular schedule.",
].join(" ");

const shortBio = "Patient tutor focused on clear basics and regular practice. Profile still being completed.";

const ref = <T extends { id: number; slug: string; name: string }>(list: T[], slug: string): TaxonomyRef => {
  const item = list.find((x) => x.slug === slug);
  if (!item) throw new Error(`Mock taxonomy slug not found: ${slug}`);
  return { id: item.id, slug: item.slug, name: item.name };
};

type Spec = {
  id: number;
  first: string;
  last: "Demo" | "Sample" | "Test";
  gender: Gender;
  city: string;
  locs: string[];
  subj: string[];
  lvl: string[];
  brd: string[];
  modes: TeachingMode[];
  exp: number | null;
  fee: number | null;
  unit?: FeeUnit;
  verified: boolean;
  status?: TeacherStatus;
  long?: boolean;
  spec?: string[];
  lang?: string[];
  paused?: boolean;
  created: string;
};

const specs: Spec[] = [
  { id: 101, first: "Kavya", last: "Demo", gender: "female", city: "hyderabad", locs: ["kukatpally", "miyapur"], subj: ["maths", "physics"], lvl: ["class-9-10", "class-11-12"], brd: ["cbse", "state-board"], modes: ["home", "online"], exp: 6, fee: 500, verified: true, long: true, spec: ["jee-maths"], lang: ["telugu", "english", "hindi"], created: "2026-09-02" },
  { id: 102, first: "Suresh", last: "Sample", gender: "male", city: "hyderabad", locs: ["ameerpet"], subj: ["maths"], lvl: ["class-11-12", "competitive-exams"], brd: ["state-board"], modes: ["home"], exp: 11, fee: 800, verified: true, long: true, spec: ["jee-maths"], lang: ["telugu", "english"], created: "2026-08-14" },
  { id: 103, first: "Farah", last: "Test", gender: "female", city: "hyderabad", locs: ["madhapur"], subj: ["maths", "english"], lvl: ["class-6-8"], brd: ["icse"], modes: ["online"], exp: 3, fee: 400, verified: false, long: true, lang: ["english", "hindi"], created: "2026-10-20" },
  { id: 104, first: "Rahul", last: "Demo", gender: "male", city: "hyderabad", locs: ["miyapur", "kukatpally"], subj: ["maths", "science"], lvl: ["class-9-10"], brd: ["state-board", "cbse"], modes: ["home", "teacher_place"], exp: 8, fee: 450, verified: true, long: true, lang: ["telugu", "english"], created: "2026-07-30" },
  { id: 105, first: "Lakshmi", last: "Sample", gender: "female", city: "hyderabad", locs: ["kondapur"], subj: ["maths"], lvl: ["class-1-5"], brd: ["cbse"], modes: ["home", "online"], exp: 4, fee: 350, verified: true, long: true, lang: ["telugu", "english"], created: "2026-11-02" },
  { id: 106, first: "Imran", last: "Test", gender: "male", city: "hyderabad", locs: ["kukatpally"], subj: ["physics", "chemistry"], lvl: ["class-11-12", "competitive-exams"], brd: ["state-board"], modes: ["home", "online"], exp: 9, fee: 700, verified: true, long: true, spec: ["jee-physics"], lang: ["english", "hindi"], created: "2026-06-11" },
  { id: 107, first: "Sneha", last: "Demo", gender: "female", city: "hyderabad", locs: ["madhapur", "kondapur"], subj: ["english"], lvl: ["class-1-5", "class-6-8"], brd: ["cbse", "icse"], modes: ["online"], exp: 5, fee: 400, verified: true, long: true, spec: ["spoken-english"], lang: ["english"], created: "2026-10-05" },
  { id: 108, first: "Venkat", last: "Sample", gender: "male", city: "hyderabad", locs: ["ameerpet", "kukatpally"], subj: ["maths", "physics"], lvl: ["class-9-10"], brd: ["cbse"], modes: ["home"], exp: 12, fee: 600, verified: true, long: true, lang: ["telugu"], created: "2026-05-19" },
  { id: 109, first: "Divya", last: "Test", gender: "female", city: "hyderabad", locs: ["kukatpally"], subj: ["biology", "chemistry"], lvl: ["class-11-12", "competitive-exams"], brd: ["state-board", "cbse"], modes: ["home", "online"], exp: 7, fee: 650, verified: true, long: true, spec: ["neet-biology"], lang: ["telugu", "english"], created: "2026-09-25" },
  { id: 110, first: "Arjun", last: "Demo", gender: "male", city: "bengaluru", locs: ["koramangala", "indiranagar"], subj: ["maths"], lvl: ["class-11-12", "competitive-exams"], brd: ["cbse", "icse"], modes: ["online", "home"], exp: 8, fee: 800, verified: true, long: true, spec: ["jee-maths"], lang: ["english", "kannada"], created: "2026-08-20" },
  { id: 111, first: "Meghana", last: "Sample", gender: "female", city: "bengaluru", locs: ["whitefield"], subj: ["maths", "science"], lvl: ["class-6-8", "class-9-10"], brd: ["cbse"], modes: ["home"], exp: 5, fee: 550, verified: true, long: true, lang: ["english", "kannada"], created: "2026-10-01" },
  { id: 112, first: "Rohan", last: "Test", gender: "male", city: "bengaluru", locs: ["koramangala"], subj: ["computer-science"], lvl: ["class-11-12", "undergraduate"], brd: ["cbse"], modes: ["online"], exp: 4, fee: 700, verified: false, long: true, lang: ["english"], created: "2026-11-12" },
  { id: 113, first: "Anita", last: "Demo", gender: "female", city: "bengaluru", locs: ["indiranagar"], subj: ["english"], lvl: ["class-1-5", "class-6-8"], brd: ["icse"], modes: ["home", "online"], exp: 10, fee: 600, verified: true, long: true, spec: ["spoken-english"], lang: ["english", "hindi"], created: "2026-07-07" },
  { id: 114, first: "Karthik", last: "Sample", gender: "male", city: "bengaluru", locs: ["whitefield", "koramangala"], subj: ["physics", "maths"], lvl: ["class-9-10", "class-11-12"], brd: ["cbse"], modes: ["home"], exp: 6, fee: 650, verified: true, long: true, lang: ["english", "kannada"], created: "2026-09-09" },
  { id: 115, first: "Pooja", last: "Test", gender: "female", city: "bengaluru", locs: ["indiranagar"], subj: ["maths"], lvl: ["class-1-5"], brd: ["cbse", "icse"], modes: ["home"], exp: 3, fee: 400, verified: true, long: true, lang: ["english", "hindi"], created: "2026-11-20" },
  { id: 116, first: "Meera", last: "Test", gender: "female", city: "pune", locs: ["kothrud"], subj: ["chemistry", "biology"], lvl: ["class-11-12", "competitive-exams"], brd: ["cbse", "state-board"], modes: ["home", "teacher_place"], exp: 10, fee: 6000, unit: "per_month", verified: true, long: true, spec: ["neet-biology"], lang: ["english", "marathi"], created: "2026-09-15" },
  { id: 117, first: "Aditya", last: "Demo", gender: "male", city: "pune", locs: ["kothrud"], subj: ["maths"], lvl: ["class-9-10"], brd: ["state-board"], modes: ["home"], exp: 2, fee: 300, verified: false, long: false, lang: ["marathi", "english"], created: "2026-11-28" },
  { id: 118, first: "Priya", last: "Sample", gender: "female", city: "chennai", locs: ["anna-nagar"], subj: ["maths", "physics"], lvl: ["class-9-10", "class-11-12"], brd: ["state-board", "cbse"], modes: ["home", "online"], exp: 7, fee: 600, verified: true, long: true, lang: ["tamil", "english"], created: "2026-08-03" },
  { id: 119, first: "Nikhil", last: "Test", gender: "male", city: "warangal", locs: [], subj: ["maths"], lvl: ["class-9-10"], brd: ["state-board"], modes: ["online"], exp: null, fee: null, verified: false, long: false, lang: ["telugu"], created: "2026-12-01" },
  { id: 120, first: "Ravi", last: "Sample", gender: "male", city: "hyderabad", locs: ["madhapur"], subj: ["hindi", "social-studies"], lvl: ["class-6-8", "class-9-10"], brd: ["cbse"], modes: ["home"], exp: 15, fee: 500, verified: true, long: true, lang: ["hindi", "telugu"], paused: true, created: "2026-04-10" },
  { id: 121, first: "Kavitha", last: "Demo", gender: "female", city: "bengaluru", locs: ["whitefield"], subj: ["hindi"], lvl: ["class-6-8"], brd: ["state-board"], modes: ["online"], exp: null, fee: null, verified: false, status: "pending", long: false, lang: ["hindi"], created: "2026-12-05" },
];

const modeLabel: Record<TeachingMode, string> = { home: "Home tuition", online: "Online", teacher_place: "At teacher's place" };

function build(s: Spec): TeacherProfile {
  const city = cities.find((c) => c.slug === s.city)!;
  const state = states.find((st) => st.id === city.state_id)!;
  const bio = s.long ? longBio : shortBio;
  const subjRefs = s.subj.map((x) => ref(subjects, x));
  const lvlRefs = s.lvl.map((x) => ref(levels, x));
  const brdRefs = s.brd.map((x) => ref(boards, x));
  const display = `${s.first} ${s.last[0]}.`;
  const subjectNames = subjRefs.map((x) => x.name).join(" and ");
  return {
    id: s.id,
    slug: `${s.first.toLowerCase()}-${s.last[0].toLowerCase()}-${city.slug}-${s.id}`,
    name: display,
    headline: `${subjectNames} tutor for ${lvlRefs.map((l) => l.name).join(", ")}`,
    photo_url: null,
    is_verified: s.verified,
    is_paused: s.paused ?? false,
    gender: s.gender,
    experience_years: s.exp,
    modes: s.modes,
    fee_from: s.fee,
    fee_unit: s.fee == null ? null : (s.unit ?? "per_hour"),
    bio_excerpt: bio.length > 170 ? `${bio.slice(0, 167).trimEnd()}…` : bio,
    bio,
    subjects: subjRefs,
    levels: lvlRefs,
    boards: brdRefs,
    subject_rows: subjRefs.map((subject) => ({ subject, levels: lvlRefs, boards: brdRefs })),
    specializations: (s.spec ?? []).map((x) => ref(specializations, x)),
    languages: (s.lang ?? ["english"]).map((x) => ref(languages, x)),
    city: { id: city.id, slug: city.slug, name: city.name, state: { id: state.id, slug: state.slug, name: state.name } },
    localities: s.locs.map((x) => ref(localities, x)),
    qualifications: s.long ? [{ degree: "M.Sc.", institution: "Demo University", year: 2016 }, { degree: "B.Ed.", institution: null, year: 2018 }] : [],
    fees:
      s.fee == null
        ? []
        : s.modes.map((m) => ({ label: `${modeLabel[m]}, ${lvlRefs[0].name}`, amount: s.fee, unit: s.unit ?? "per_hour" })),
    availability: s.long ? ["Weekdays, 5–9 pm", "Weekends, 9 am–1 pm"] : [],
    teaches_online_anywhere: s.modes.includes("online"),
    status: s.status ?? "approved",
    created_at: `${s.created}T09:00:00+05:30`,
    updated_at: `${s.created}T09:00:00+05:30`,
  };
}

export const teachers: TeacherProfile[] = specs.map(build);
