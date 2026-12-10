// Mock implementation of the taxonomy endpoints. Only src/lib/api may import this.
import { boards, cities, languages, levels, localities, specializations, states, subjects } from "@/mocks/data/taxonomy";
import type { City, Locality, Taxonomy } from "@/types/taxonomy";

export function mockGetTaxonomy(): Taxonomy {
  return { levels, subjects, specializations, boards, languages, states };
}

export function mockGetCities(stateId: number): City[] {
  return cities.filter((c) => c.state_id === stateId);
}

export function mockGetLocalities(cityId: number): Locality[] {
  return localities.filter((l) => l.city_id === cityId);
}

export function mockAllCities(): City[] {
  return cities;
}

export function mockAllLocalities(): Locality[] {
  return localities;
}
