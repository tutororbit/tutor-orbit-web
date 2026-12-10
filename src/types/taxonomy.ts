// Mirrors docs/api-contract.md ("Taxonomy").

export type Level = {
  id: number;
  slug: string;
  name: string;
  sort_order: number;
};

export type Subject = {
  id: number;
  slug: string;
  name: string;
};

export type Specialization = {
  id: number;
  subject_id: number;
  slug: string;
  name: string;
};

export type Board = {
  id: number;
  slug: string;
  name: string;
};

export type Language = {
  id: number;
  slug: string;
  name: string;
};

export type State = {
  id: number;
  slug: string;
  name: string;
};

export type City = {
  id: number;
  state_id: number;
  slug: string;
  name: string;
};

export type Locality = {
  id: number;
  city_id: number;
  slug: string;
  name: string;
};

/** Small, slow-changing lists loaded in one call. Cities and localities load per parent. */
export type Taxonomy = {
  levels: Level[];
  subjects: Subject[];
  specializations: Specialization[];
  boards: Board[];
  languages: Language[];
  states: State[];
};
