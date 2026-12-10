"use server";
// Client-callable taxonomy lookups for cascading selects. Phase 2: GET /api/v1/cities?state_id=, /localities?city_id=.
import { z } from "zod";
import { mockGetCities, mockGetLocalities } from "@/mocks/handlers/taxonomy";
import type { City, Locality } from "@/types/taxonomy";

export async function fetchCities(stateId: number): Promise<City[]> {
  return mockGetCities(z.number().int().positive().parse(stateId));
}

export async function fetchLocalities(cityId: number): Promise<Locality[]> {
  return mockGetLocalities(z.number().int().positive().parse(cityId));
}
