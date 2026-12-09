<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# עולם הידית והפרזול (Olam HaYadit) — catalog site

Catalog website for a family-owned hardware store (handles, kitchen and bath hardware) in Talpiot, Jerusalem. No online checkout yet; the architecture must allow adding cart, checkout and shipping later. Full approved plan (Hebrew): `docs/plan.md`.

## Tech stack

- **Next.js 16** (App Router), **TypeScript strict**, **Tailwind CSS v4** (via `@tailwindcss/turbopack`), React 19.
- **Static export** (`output: "export"`): every page is a static file built at build time. No server components that need a request, no `cookies()`, Server Actions, rewrites/redirects/headers in `next.config`, or ISR. `cacheComponents` is off. The Workers free plan (10 ms CPU, 3 MB bundle) can't run Next SSR.
- **Hosting:** Cloudflare Workers + Static Assets (`wrangler.jsonc`). The Worker in `worker/` runs only for `/api/*` (contact forms); security headers for pages are in `public/_headers`.
- **CMS:** Sanity (project `gntr6ikv`, dataset `production`, public). Studio in `studio/`, deployed to https://olam-hayadit.sanity.studio. A content publish triggers a rebuild through GitHub `repository_dispatch`.
- **i18n:** `next-intl`. Hebrew (RTL) at `/`, English (LTR) at `/en`. Texts in `src/messages/he.json` and `en.json` (same keys, enforced by a type check).
- **Search:** MiniSearch in the browser over `/search-index.json` (built at build time).
- **Forms:** Worker `/api/inquiry` → email via Resend, optional copy in Cloudflare D1 (deleted after 12 months), spam protection with Turnstile.
- **Tests:** Vitest (unit, next to the code), Playwright + axe (e2e, against the built `out/`), Lighthouse CI (in GitHub Actions).
- **Fonts:** `next/font`, self-hosted: Frank Ruhl Libre (headings, preloaded) + Assistant (text, UI, prices and the name in the header). Rubik is used only by the previous "logo" theme and isn't preloaded.

## How to run it

| Command            | What                                                                                    |
| ------------------ | --------------------------------------------------------------------------------------- |
| `npm install`      | install dependencies (Node >= 22)                                                       |
| `npm run dev`      | dev server at http://localhost:3000                                                     |
| `npm run build`    | static export to `out/` (deletes the build-time fetch cache first, so content is fresh) |
| `npm run preview`  | build + run locally with Wrangler, like production                                      |
| `npm run check`    | lint + format check + type-check + unit tests (run before every commit)                 |
| `npm test`         | unit tests only                                                                         |
| `npm run test:e2e` | Playwright + axe against `out/` (build first)                                           |
| `npm run deploy`   | deploy `out/` + Worker to Cloudflare                                                    |

Studio (`studio/` has its own `package.json`): `npm run dev` (local Studio), `npm run seed` (sample content), `npm run samples:remove`.

Environment variables are in `.env.example` (`NEXT_PUBLIC_SITE_URL`, Sanity project/dataset, `NEXT_PUBLIC_ALLOW_INDEXING`, Turnstile key). Secrets (`RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `TURNSTILE_SECRET_KEY`) live only in Wrangler or GitHub secrets, never in the repo.

Windows notes: the project is inside OneDrive. If a build fails with `EPERM ... unlink .next/...`, delete `.next` and build again. In PowerShell where `.ps1` scripts are blocked, use `npm.cmd` / `npx.cmd`. Never edit Hebrew source files with PowerShell 5.1 `Get-Content`/`Set-Content` (it breaks the text). Generated files (screenshots, sample media) go in `~/olam-hayadit-files/`, not in the project.

## Folder structure

```
src/app/(he)/…, src/app/(en)/en/…   thin route files, one tree per language (own <html lang dir>)
src/features/<feature>/             UI + logic per feature: catalog, home, content, forms,
                                    legal, my-list, search, store-info, consent, theme
src/components/                     shared UI: brand (logo), layout (header, footer), ui, content
src/commerce/                       money (integer agorot, VAT), stock, "my list" (cart-ready LineItem)
src/lib/                            i18n, routes, seo (metadata, JSON-LD), site settings, sanity client
src/messages/                       he.json, en.json
worker/                             Cloudflare Worker for /api/* (forms), with D1 migrations
studio/                             Sanity Studio: schemaTypes, structure, seed and cleanup scripts
tests/e2e/                          Playwright + axe
public/                             icons, og image, _headers (security headers)
docs/                               plan.md, design-notes.md (history of earlier looks), drafts/
DESIGN.md                           the design system: colours, type, spacing, components, photos
```

Architecture rules: UI components never query Sanity. Domain types come from `src/features/catalog/data.ts`, `src/lib/site/settings.ts` and similar, which map CMS data in one place per type. Route files stay thin and render shared components from `src/features/`. A new page needs a route folder in both language trees, an entry in `pagePaths` (`src/lib/routes.ts`) and in `tests/e2e/pages.ts`; links come from `pagePaths`, never hard-coded.

## Rules

### Language, direction and design

- **Hebrew first, RTL.** Hebrew is the default at `/`; English (LTR) is a visible switch at `/en`. Every user-facing string exists in both `he.json` and `en.json`.
- Layout uses **logical** properties only (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`), never left/right, so RTL and LTR both work. Numbers and phone numbers inside RTL text get `dir="ltr"`.
- **Style inspired by domicile.co.il:** a premium, calm showroom feel with large product imagery, generous space and clear category entry points. Take the feeling, not the code, images or copy.
- **`DESIGN.md` is the design source of truth** (direction "Gallery"): a warm stone background, ink text, logo navy for the primary action and dark bands, deep teal `#00706F` for links and small accents, brass only for hairlines, hover underlines and the "New" badge (never text: 4.54:1), and the logo teal for the logo and decoration only (never text: 2.7:1). Frank Ruhl Libre headings, Assistant text, 2px radius, framed 48px inputs, 44px minimum tap targets, and no shadows except on floating layers. The home page and category intros use "Gallery" density; listings and search use "Catalog" density (SKU, price and filters up front).
- **Applied:** the Gallery tokens are the base `@theme` in `src/app/globals.css` (theme `gallery`, the default); new tokens `field` (inputs), `brass`/`on-brass`, `--font-wordmark`. The previous look is kept as the `logo` theme block (theme picker off). Going back means reverting the pull request, not a setting. Still to do: the Gallery vs Catalog density details (DESIGN.md §3, §6 card text), and enforcing the photo rules in Sanity (§7). Use the semantic colour tokens, never raw hex.
- No gradients, glassmorphism, card shadows, emoji or stock "happy people" photos. Product photos follow DESIGN.md §7 (same backdrop, 4:5, one photo per finish).

### Accessibility (a legal requirement)

- Must meet **WCAG 2.0 level AA**, the basis of the Israeli standard **IS 5568**. The e2e tests also check the 2.1 and 2.2 AA rules; keep it that way.
- Semantic HTML, one `h1` per page, labels on every control, visible focus, 4.5:1 text contrast, full keyboard and screen-reader support. No accessibility overlay widgets. axe must report **0 violations**.
- **Respect `prefers-reduced-motion`.** All non-essential motion lives inside `@media (prefers-reduced-motion: no-preference)`, and nothing is hidden without motion. The hero video does not autoplay with reduced motion and always has a visible pause button.

### Motion

- **Animations and transitions stay under 300 ms**, except brand moments: the hero entrance, the logo page-change curtain, the services marquee, and the scroll-driven count-up and line-draw. Brand moments are slow on purpose and never block clicks or focus.
- The page-change transition is the **logo curtain** (`PageTransition.tsx`). The owner decided against the door-handle version (PR #24): don't bring it back.
- Known code over 300 ms outside those moments (in-place preview transitions in `globals.css`, the project card hover): bring it under 300 ms when you touch it.

### Honest selling

- **No fake urgency and no fake stock messages:** no countdown timers, "only 2 left", "5 people are viewing", invented discounts or invented scarcity. Stock text comes only from the real stock status in Sanity (`inStore`, `askUs`, `outOfStock`, `specialOrder`), and prices carry the note that prices and stock may change.
- Never invent business facts (address, hours, phones, brands, prices, warranty). Unknown values stay empty and show as a visible `[להשלמה]` placeholder. "10 years warranty on bath accessories" is **not** confirmed: do not publish it.

### Data

- **All product data comes from Sanity:** names, SKUs, finishes, sizes, prices, stock, images, specs, categories, brands. Nothing about a product is hard-coded in the code or the messages files. Sample products are Sanity documents marked `isSample: true` and are labelled on the site.
- The site reads Sanity only at build time, through `sanityFetch()` in `src/lib/sanity/client.ts`. Prices are integer agorot including VAT (`src/commerce/`).
- **Personal data never goes to Sanity** (the dataset is public). Form inquiries go to the Worker, then email. Sanity free plan: 10k documents including images; keep variants and translations inside the product document, at most 4 images per product.

### Other

- No third-party requests (maps, analytics, embeds) before cookie consent; a test enforces it.
- The site stays `noindex` until launch (`NEXT_PUBLIC_ALLOW_INDEXING=true` switches the pages, `robots.txt` and the sitemap).
- Git: feature branch, pull request to `main`, merge only after CI passes. Pushing to `main` deploys. GitHub Actions minutes are limited, so content rebuilds run build and deploy only.

## Working in Orca

- Each task runs in its own worktree (config in `orca.yaml`; `.env.local` is copied in through `.worktreeinclude`).
- If the default port (3000) is busy, run the dev server on another port: `npm run dev -- -p 3001`.
- After UI changes, verify in Orca's built-in browser with `orca snapshot`, including a mobile width, before saying the work is done.
