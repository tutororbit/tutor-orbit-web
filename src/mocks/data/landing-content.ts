// MOCK admin-managed landing content (Phase 1). In Phase 2 this comes from the Filament landing-page editor.
// Bracketed text marks copy the admin still has to write; it is NOT final content.
import type { IndexOverride } from "@/lib/seo/is-indexable";

export type MockLandingContent = {
  intro: string[];
  how_to_choose?: string[];
  index_override?: IndexOverride;
  updated_at: string;
};

export const landingContent: Record<string, MockLandingContent> = {
  "/tutors": {
    intro: [
      "[Admin-written intro for the all-tutors hub: what kinds of tutors are listed, how profiles are checked, and how to narrow down by class, subject and area.]",
    ],
    updated_at: "2026-12-01T10:00:00+05:30",
  },
  "/tutors/maths": {
    intro: [
      "[Unique admin-written intro for Maths across India: what changes by class, which boards our tutors cover, home vs online. No city names repeated as filler.]",
    ],
    how_to_choose: [
      "[Admin-written tips: match the board and class, ask how they handle weak basics, ask for a demo class, check how they track progress.]",
    ],
    updated_at: "2026-12-02T10:00:00+05:30",
  },
  "/tutors/in/hyderabad": {
    intro: [
      "[Unique admin-written intro for Hyderabad: which areas have the most tutors, common boards (Telangana State Board, CBSE), Intermediate demand.]",
    ],
    updated_at: "2026-12-03T10:00:00+05:30",
  },
  "/tutors/maths/in/hyderabad": {
    intro: [
      "[Unique admin-written intro. Local context: which areas have the most Maths tutors, how many teach State board vs CBSE, typical class sizes and timings in this city.]",
      "[Second short paragraph. No spun template text.]",
    ],
    how_to_choose: [
      "[Admin-written tips for this subject and city: checking board experience, asking for a demo class, home vs online for Hyderabad traffic.]",
    ],
    updated_at: "2026-12-04T10:00:00+05:30",
  },
  "/tutors/state/telangana": {
    intro: [
      "[Unique admin-written intro: boards common here (Telangana State Board, CBSE), Intermediate and entrance exam demand, where most tutors are. Facts about boards must link to official sources.]",
    ],
    updated_at: "2026-12-04T10:00:00+05:30",
  },
  "/tutors/in/bengaluru": {
    intro: ["[Unique admin-written intro for Bengaluru: areas with most tutors, CBSE/ICSE mix, online demand.]"],
    updated_at: "2026-12-05T10:00:00+05:30",
  },
  "/tutors/in/hyderabad/kukatpally": {
    intro: ["[Unique admin-written intro for Kukatpally: nearby colonies served, common school boards, timings.]"],
    updated_at: "2026-12-05T10:00:00+05:30",
  },
  // Has intro but fewer than the minimum teachers: stays noindex unless the admin forces it.
  "/tutors/in/pune": {
    intro: ["[Unique admin-written intro for Pune.]"],
    updated_at: "2026-12-05T10:00:00+05:30",
  },
};
