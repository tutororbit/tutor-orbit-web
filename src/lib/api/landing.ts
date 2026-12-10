// Landing page data. Phase 2: GET /api/v1/landing-pages/resolve?type=&subject=&level=&state=&city=&locality=
import { cacheLife } from "next/cache";
import { mockGetLandingPage, mockListLandingParams, type LandingParams } from "@/mocks/handlers/landing";
import type { LandingPage, LandingType } from "@/types/landing";

export type { LandingParams };

export async function getLandingPage(type: LandingType, params: LandingParams): Promise<LandingPage | null> {
  "use cache";
  cacheLife("hours");
  return mockGetLandingPage(type, params);
}

/** GET /api/v1/sitemap/landing-pages — every existing combination; callers filter by isLandingIndexable. */
export async function getLandingParams(): Promise<{ type: LandingType; params: LandingParams }[]> {
  "use cache";
  cacheLife("hours");
  return mockListLandingParams();
}
