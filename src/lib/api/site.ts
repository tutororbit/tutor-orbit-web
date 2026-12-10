// The only place components get admin-managed site content from. Phase 2 swaps the bodies for fetch(API_BASE_URL).
import { cacheLife } from "next/cache";
import { mockGetFooterLinks, mockGetHomePage, mockGetSiteFaqs } from "@/mocks/handlers/site";
import { mockGetCoinSettings } from "@/mocks/handlers/account";
import type { FooterLinks, HomePage } from "@/types/site";
import type { CoinSettings } from "@/types/account";

/** GET /api/v1/site/home */
export async function getHomePage(): Promise<HomePage> {
  "use cache";
  cacheLife("hours");
  return mockGetHomePage();
}

/** GET /api/v1/site/footer-links */
export async function getFooterLinks(): Promise<FooterLinks> {
  "use cache";
  cacheLife("hours");
  return mockGetFooterLinks();
}

/** GET /api/v1/site/coin-settings — public coin rules shown on marketing pages. */
export async function getPublicCoinSettings(): Promise<CoinSettings> {
  "use cache";
  cacheLife("hours");
  return mockGetCoinSettings();
}

/** GET /api/v1/site/faqs — admin-managed FAQ groups for /faq, /how-it-works and /for-teachers. */
export async function getSiteFaqs() {
  "use cache";
  cacheLife("hours");
  return mockGetSiteFaqs();
}
