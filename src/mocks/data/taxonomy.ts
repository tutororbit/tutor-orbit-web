// MOCK DATA (Phase 1). Place names are real; nothing else here is.
import type { Board, City, Language, Level, Locality, Specialization, State, Subject } from "@/types/taxonomy";

export const levels: Level[] = [
  { id: 1, slug: "class-1-5", name: "Class 1–5", sort_order: 1 },
  { id: 2, slug: "class-6-8", name: "Class 6–8", sort_order: 2 },
  { id: 3, slug: "class-9-10", name: "Class 9–10", sort_order: 3 },
  { id: 4, slug: "class-11-12", name: "Class 11–12 / Inter", sort_order: 4 },
  { id: 5, slug: "undergraduate", name: "Degree / UG", sort_order: 5 },
  { id: 6, slug: "competitive-exams", name: "Competitive exams", sort_order: 6 },
];

export const subjects: Subject[] = [
  { id: 1, slug: "maths", name: "Maths" },
  { id: 2, slug: "physics", name: "Physics" },
  { id: 3, slug: "chemistry", name: "Chemistry" },
  { id: 4, slug: "biology", name: "Biology" },
  { id: 5, slug: "english", name: "English" },
  { id: 6, slug: "hindi", name: "Hindi" },
  { id: 7, slug: "science", name: "Science" },
  { id: 8, slug: "social-studies", name: "Social studies" },
  { id: 9, slug: "computer-science", name: "Computer science" },
];

/** Specialization slugs share the /tutors/[subject] namespace, so they must not clash with subject slugs. */
export const specializations: Specialization[] = [
  { id: 1, subject_id: 2, slug: "jee-physics", name: "JEE Physics" },
  { id: 2, subject_id: 1, slug: "jee-maths", name: "JEE Maths" },
  { id: 3, subject_id: 4, slug: "neet-biology", name: "NEET Biology" },
  { id: 4, subject_id: 5, slug: "spoken-english", name: "Spoken English" },
];

export const boards: Board[] = [
  { id: 1, slug: "cbse", name: "CBSE" },
  { id: 2, slug: "icse", name: "ICSE" },
  { id: 3, slug: "state-board", name: "State board" },
];

export const languages: Language[] = [
  { id: 1, slug: "english", name: "English" },
  { id: 2, slug: "hindi", name: "Hindi" },
  { id: 3, slug: "telugu", name: "Telugu" },
  { id: 4, slug: "marathi", name: "Marathi" },
  { id: 5, slug: "kannada", name: "Kannada" },
  { id: 6, slug: "tamil", name: "Tamil" },
];

export const states: State[] = [
  { id: 1, slug: "telangana", name: "Telangana" },
  { id: 2, slug: "maharashtra", name: "Maharashtra" },
  { id: 3, slug: "karnataka", name: "Karnataka" },
  { id: 4, slug: "tamil-nadu", name: "Tamil Nadu" },
];

export const cities: City[] = [
  { id: 1, state_id: 1, slug: "hyderabad", name: "Hyderabad" },
  { id: 2, state_id: 2, slug: "pune", name: "Pune" },
  { id: 3, state_id: 3, slug: "bengaluru", name: "Bengaluru" },
  { id: 4, state_id: 4, slug: "chennai", name: "Chennai" },
  { id: 5, state_id: 1, slug: "warangal", name: "Warangal" },
];

export const localities: Locality[] = [
  { id: 1, city_id: 1, slug: "kukatpally", name: "Kukatpally" },
  { id: 2, city_id: 1, slug: "madhapur", name: "Madhapur" },
  { id: 6, city_id: 1, slug: "ameerpet", name: "Ameerpet" },
  { id: 7, city_id: 1, slug: "kondapur", name: "Kondapur" },
  { id: 8, city_id: 1, slug: "miyapur", name: "Miyapur" },
  { id: 3, city_id: 2, slug: "kothrud", name: "Kothrud" },
  { id: 4, city_id: 3, slug: "koramangala", name: "Koramangala" },
  { id: 5, city_id: 3, slug: "indiranagar", name: "Indiranagar" },
  { id: 9, city_id: 3, slug: "whitefield", name: "Whitefield" },
  { id: 10, city_id: 4, slug: "anna-nagar", name: "Anna Nagar" },
];
