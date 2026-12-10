// MOCK DATA (Phase 1). Requirements are fictional. Jobs never carry student names or numbers.
import type { TutorJob } from "@/types/job";

const hyd = { id: 1, slug: "hyderabad", name: "Hyderabad" };
const blr = { id: 3, slug: "bengaluru", name: "Bengaluru" };
const maths = { id: 1, slug: "maths", name: "Maths" };
const physics = { id: 2, slug: "physics", name: "Physics" };
const science = { id: 7, slug: "science", name: "Science" };
const english = { id: 5, slug: "english", name: "English" };
const cbse = { id: 1, slug: "cbse", name: "CBSE" };
const state = { id: 3, slug: "state-board", name: "State board" };
const l = (id: number, slug: string, name: string) => ({ id, slug, name });

export const jobs: TutorJob[] = [
  { id: 5001, title: "Maths tutor needed for Class 1", level: l(1, "class-1-5", "Class 1–5"), subjects: [maths], board: cbse, mode: "home", city: hyd, locality: l(1, "kukatpally", "Kukatpally"), preferred_times: ["evening"], status: "open", unlock_count: 1, unlock_limit: 5, posted_at: "2026-12-07T10:00:00+05:30" },
  { id: 5002, title: "Maths and Science tutor for Class 7", level: l(2, "class-6-8", "Class 6–8"), subjects: [maths, science], board: state, mode: "home", city: hyd, locality: l(2, "madhapur", "Madhapur"), preferred_times: ["weekends"], status: "open", unlock_count: 0, unlock_limit: 5, posted_at: "2026-12-09T08:00:00+05:30" },
  { id: 5003, title: "Online Maths tutor for Inter 1st year", level: l(4, "class-11-12", "Class 11–12 / Inter"), subjects: [maths], board: state, mode: "online", city: hyd, locality: null, preferred_times: ["morning"], status: "open", unlock_count: 3, unlock_limit: 5, posted_at: "2026-12-08T09:00:00+05:30" },
  { id: 5004, title: "Maths tutor for Class 10 board exams", level: l(3, "class-9-10", "Class 9–10"), subjects: [maths], board: cbse, mode: "home", city: hyd, locality: l(6, "ameerpet", "Ameerpet"), preferred_times: ["evening"], status: "closed", unlock_count: 5, unlock_limit: 5, posted_at: "2026-12-06T09:00:00+05:30" },
  { id: 5005, title: "JEE Main Maths tutor", level: l(6, "competitive-exams", "Competitive exams"), subjects: [maths], board: null, mode: "home", city: hyd, locality: l(7, "kondapur", "Kondapur"), preferred_times: ["weekends"], status: "filled", unlock_count: 2, unlock_limit: 5, posted_at: "2026-12-04T09:00:00+05:30" },
  { id: 5006, title: "Physics tutor for Inter 2nd year", level: l(4, "class-11-12", "Class 11–12 / Inter"), subjects: [physics], board: state, mode: "home", city: hyd, locality: l(8, "miyapur", "Miyapur"), preferred_times: ["evening"], status: "open", unlock_count: 2, unlock_limit: 5, posted_at: "2026-12-08T17:00:00+05:30" },
  { id: 5007, title: "English tutor for Class 4", level: l(1, "class-1-5", "Class 1–5"), subjects: [english], board: cbse, mode: "online", city: blr, locality: null, preferred_times: ["afternoon"], status: "open", unlock_count: 0, unlock_limit: 5, posted_at: "2026-12-09T07:00:00+05:30" },
  { id: 5008, title: "Maths tutor for Class 9 ICSE", level: l(3, "class-9-10", "Class 9–10"), subjects: [maths], board: l(2, "icse", "ICSE"), mode: "home", city: blr, locality: l(4, "koramangala", "Koramangala"), preferred_times: ["evening", "weekends"], status: "open", unlock_count: 1, unlock_limit: 5, posted_at: "2026-12-05T12:00:00+05:30" },
];
