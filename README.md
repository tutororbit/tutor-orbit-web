# Tutor Orbit – web (Phase 1)

Frontend for Tutor Orbit, a tutor listing and discovery site for India. Phase 1 is frontend only:
all data comes from a typed mock API layer. The Laravel backend (Phase 2) is built to `docs/api-contract.md`.

## Stack

Next.js 16 (App Router, Cache Components), TypeScript strict, Tailwind CSS 4, shadcn/ui (Radix), lucide-react,
react-hook-form + zod, nuqs.

## Getting started

Requires Node 22+.

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

`npm run build` fails without `NEXT_PUBLIC_SITE_URL` (on purpose, so canonicals never point at a wrong domain).

Add shadcn/ui components with `npx shadcn@latest add button` (config in `components.json`).

## Structure

```
src/
  app/            routes: (marketing), (discovery)/tutors, (discovery)/search, (discovery)/tutor/[slug],
                  (auth)/account, dashboard
  components/     ui/ (shadcn only), layout/, teacher/, filters/, enquiry/, seo/, dashboard/
  lib/
    api/          the ONLY place that loads data. Phase 1 reads src/mocks; Phase 2 calls the backend.
    seo/          buildMetadata, canonical, isLandingIndexable / isProfileIndexable
    validation/   zod schemas (shared with API payloads)
    utils/
  mocks/          data/ (fake records) + handlers/ (mock endpoint logic). Imported only by lib/api.
  types/          mirrors docs/api-contract.md
docs/             routes.md, api-contract.md, DECISIONS.md
```

Mock data uses clearly fictional names, no real phone numbers (use `90000 00000` style) and only
`example.com` emails. Never commit real credentials.
