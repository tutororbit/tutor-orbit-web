// Shapes shared by every endpoint. Mirrors docs/api-contract.md ("Conventions").

export type PaginationMeta = {
  page: number;
  per_page: number;
  total: number;
  last_page: number;
};

export type Paginated<T> = {
  data: T[];
  meta: PaginationMeta;
};

/** Error body. Laravel's 422 validation response already uses this shape. */
export type ApiErrorBody = {
  message: string;
  errors?: Record<string, string[]>;
};

/** Small reference to a taxonomy item, embedded inside other resources. */
export type TaxonomyRef = {
  id: number;
  slug: string;
  name: string;
};
