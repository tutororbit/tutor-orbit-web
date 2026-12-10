// The only place components get taxonomy data from. Phase 2 swaps the bodies for fetch(API_BASE_URL).
import { cacheLife } from "next/cache";
import { mockAllCities, mockAllLocalities, mockGetCities, mockGetLocalities, mockGetTaxonomy } from "@/mocks/handlers/taxonomy";
import type { City, Locality, Taxonomy } from "@/types/taxonomy";

/** GET /api/v1/taxonomy */
export async function getTaxonomy(): Promise<Taxonomy> {
  "use cache";
  cacheLife("hours");
  return mockGetTaxonomy();
}

/** GET /api/v1/cities?state_id= */
export async function getCities(stateId: number): Promise<City[]> {
  return mockGetCities(stateId);
}

/** GET /api/v1/localities?city_id= */
export async function getLocalities(cityId: number): Promise<Locality[]> {
  return mockGetLocalities(cityId);
}

/**
 * Name lookups for slugs already in a URL (headings, chips). Phase 2: GET /api/v1/taxonomy/lookup?cities[]=&localities[]=.
 * Returns every city/locality in the mock; the real endpoint returns only the requested slugs.
 */
export async function getLocationNames(): Promise<{ cities: City[]; localities: Locality[] }> {
  "use cache";
  cacheLife("hours");
  return { cities: mockAllCities(), localities: mockAllLocalities() };
}
