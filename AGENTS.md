# impurrfect-site — AGENTS.md

> **Full edit-location reference:** [`CODEBASE-MAP.md`](./CODEBASE-MAP.md) — every source file grouped by what it controls.

> **Auto-sync rule:** Every change to the codebase must be reflected in `CODEBASE-MAP.md`, `AGENTS.md`, and `CONTENT-GUIDE.md` in the same session. Update them as part of the work, not an afterthought.

## Stack

- **Astro 7** + **Tailwind CSS v4** (via `@tailwindcss/vite`). No React.
- **Alpine.js** via `@astrojs/alpinejs` — client interactivity (hamburger menu, toggles).
- Node >= 22.12.0. ESM (`"type": "module"`).
- TypeScript via `astro/tsconfigs/strict`.

## Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Build to `./dist/` |
| `npm run preview` | Preview production build |
| `npm run check` | Type-check all `.astro` files via `@astrojs/check` |
| `npm run check:menu-order` | Fail if two items in one category share `order` (auto-runs via `prebuild`, so `npm run build` covers it) |
| `npm run sync:handbook` | Pull the 4 `/handbook` guides from the It's a Plan Docs (`IMP`, ids 36/30/33/26) and rewrite any that drifted; keeps frontmatter + bumps `updatedAt` (needs network + `~/.secrets` API key) |
| `npm run astro` | CLI wrapper (`astro add`, `astro sync`, etc.) |
| `npm run astro sync` | Regenerate `.astro/types.d.ts` (gitignored; needed after schema/collection changes) |

No tests, no linter, no formatter config in this repo. Pre-merge verification: `npm run check && npm run build && npm run preview`. `build`/`check`/`sync`/`dev` all fetch Baserow, so they need network access and `BASEROW_TOKEN` (or a token file in `~/.secrets`).

## Routes

- `/` — landing page
- `/menu` — **live customer QR menu** with the new UX/UI (`[ 🌙 Dark | ☀️ Light ]` theme toggle, floating `[ EN | VI ]` language pill, 6-category 3×2 grid with `Zero Alcohol`, dynamic faceted `Taste ▾` + `Spirit ▾` drawers, concise `ingredients` + tap-to-expand story cards, photo viewer), powered by the Baserow `menuBaserow` collection (canonical `active` + `unavailable` rows only, 46 items) plus the Featured & Specials carousel. Included in sitemap. The language pill shipped here in `IMP-12` Phase 5 (PO authorization 2026-11-30).
- `/menu-preview` — **permanent staging sandbox** mirror of `/menu` built from the Baserow `menuBaserowPreview` collection (canonical rows **plus complete `testing` rows**, 65 items); `noindex`, unlinked from nav, excluded from the sitemap. **Strict Staging Rule:** Any future menu tweak, UX experiment, or feature upgrade MUST be staged on `/menu-preview` only (do not let changes leak to `/menu` via shared components unless the owner explicitly says *"apply to `/menu`"*). It carries the same `[ EN | VI ]` language pill (`IMP-12`) as the live route.
- `/menu-v0` — **hidden static YAML archive** of the pre-Baserow menu (`src/content/menu/*.yaml` via the `menu` collection), kept for comparison/emergency restore; `noindex`, unlinked from nav, excluded from the sitemap. Not a customer route.
- `/ops-finance` — **internal-only** Financial & Operating Blueprint (`public/ops-finance/index.html`, synced from `../operation-finance/docs/financial-blueprint.html`); standalone self-contained HTML (no Astro layout), `noindex, nofollow, noarchive` via meta tag + `vercel.json` HTTP header + `robots.txt`, unlinked from nav, excluded from sitemap. Since `IMP-19` it is a **client-side live dashboard** (3 tabs: `📊 Bảng Điều Khiển Sống` default / `📖 Sổ Tay Vận Hành` / `🎛️ Bộ Mô Phỏng & Dự Phóng`) that fetches `GET https://n8n-zalo.meowracle.space/webhook/ops-finance-data` at runtime with the `x-ops-pin` header (4-digit PIN gate, stored in `localStorage` under `impurrfect_ops_pin`; the shared PIN is distributed to co-founders out-of-band and never recorded in this repo). Successful payloads are cached in `localStorage` under `impurrfect_ops_cache`; on network failure the page falls back to that cache, then to an embedded static snapshot (`OPS_FALLBACK`), showing `🟡 Ngoại tuyến (Bản lưu …)`. `?refresh=true` forces a Google Sheet re-fetch. No build-time coupling: the page ships as-is, so sheet edits appear on refresh without a Vercel rebuild.
- `/handbook` — **internal crew & co-founder handbook hub** (`src/pages/handbook/index.astro`), rendered by the standalone `HandbookLayout.astro` (no public `Nav`/`Footer`). Zero-friction: no login or PIN, just an unguessable link shared in Zalo. Keyword filter (Alpine `query`) over 4 cards, each linking to `/handbook/[slug]`. `noindex, nofollow, noarchive` via meta tag + two `vercel.json` HTTP-header entries (`/handbook` and `/handbook/(.*)`) + `robots.txt` `Disallow: /handbook`, unlinked from nav, excluded from the sitemap. Content is the `handbook` content collection (`src/content/handbook/*.md`), ingested from It's a Plan Docs (IMP-67).
- `/handbook/[slug]` — **internal guide sub-pages** (`src/pages/handbook/[slug].astro`, `getStaticPaths` from the `handbook` collection): `expense-bot`, `bar-team`, `co-founder-finance`, `menu-bot`. Breadcrumbs, sibling pill nav, TOC from `render(entry).headings` (levels 2–3, `rehype-slug` ids), and 1-tap copy for fenced + inline code (clipboard API with `execCommand` fallback for Zalo's in-app webview). Unknown slugs fall through to the branded 404. Dark/Paper theme is a **separate state** (`<html data-handbook-theme>` + `localStorage` `impurrfect-handbook-theme`, default `dark`) — never reuse the menu's `data-preview-theme`.
- `/contact` — contact info and inquiry note
- `*` — 404 page (branded)

> **Note:** `src/pages/about.astro` exists but is intentionally unlinked (not in nav). Kept for future dev. Re-add the About links in `Nav.astro` to relink.

## Architecture

See [`CODEBASE-MAP.md`](./CODEBASE-MAP.md) for the complete file-by-file edit guide.

Key conventions an agent is likely to miss:
- **Brand word "impurrfect"** — use `<BrandNameWord />` component (with `normalCase` prop when inside `uppercase` context). Never hardcode as plain text in visible HTML.
- **Font classes only:** `.font-display`, `.font-body` (Tailwind `@theme` utilities), `.font-accent` (global style in `MainLayout.astro`, not a Tailwind class). Only Playfair Display is loaded via Google Fonts; Satoshi and Freight Big Pro resolve to system fallbacks.
- **No raw hex colors** — use `bg-night`, `text-cream`, `text-gold`, `border-charcoal` etc. (defined in `src/styles/global.css` `@theme`).
- **Pricing format:** Vietnamese Dong with "k" shorthand, e.g. `VND 180k`.
- **Images:** SVGs live in `src/assets/images/`, imported with `?url` suffix in Astro frontmatter. Menu `image` values (YAML and Baserow) are lookup keys resolved by `src/lib/menu-images.ts`. Only root assets (`robots.txt`, `favicon.ico`, `og-image.svg`) and internal static routes (`public/ops-finance/index.html`) live in `public/`.
- **No React** — pure Astro + Tailwind; client interactivity via Alpine.js.
- `src/styles/global.css` imported by `MainLayout` and by `handbook.css` (which `HandbookLayout` loads); not imported directly by any page.
- `HoursLocation.astro` — pre-built venue block; import instead of duplicating markup.
- `BrandNameWord.astro` — pre-built brand word; use `<BrandNameWord />` instead of hand-coding the `<span>` wrapper.
- `ImageViewer.astro` — singleton image viewer mounted in MainLayout. Photo thumbnails dispatch `open-viewer` event with `{ url, alt }`. Drag-down to dismiss, pinch-zoom, double-tap zoom, X close button. `src/viewer.ts` keeps one module-level `open-viewer` listener and relays to the current Alpine instance across `<ClientRouter />` swaps. Photo buttons require an ancestor `x-data`; `/menu`, `/menu-preview` and `/menu-v0` provide it.
- **Menu UX architecture:** The interactive menu components live in `src/components/preview/*`, `src/preview-menu.ts`, and `src/styles/menu-preview.css`. All three routes (`/menu`, `/menu-preview`, `/menu-v0`) share this design via `MainLayout` `preview={true}`, with `noindex={true}` set on `/menu-preview` and `/menu-v0` only.
- **Menu theme state** lives on `<html data-preview-theme="dark|paper">`, persisted in `localStorage` under `impurrfect-menu-preview-theme`. The 2-segment switch (`🌙 Dark | ☀️ Light`) highlights the active mode with `data-active="true"`. Paper mode filters SVG glass icons with `invert(0.82) sepia(0.35)`; WebP photos are never filtered.
- **Menu language (IMP-12, `/menu` + `/menu-preview`):** a floating `[ EN | VI ]` pill (`PreviewLanguageToggle.astro`, bottom-right, `.pv-lang-*`) switches the guest language with no reload. State is `lang` on the `menuPreview` Alpine component, persisted under `localStorage` `impurrfect-menu-lang`; a first visit auto-detects `navigator.language` (`vi…` → VI, else EN). Localized values: `descriptionVie` / `ingredientsVie` from Baserow, category `nameVie` / `descriptionVie` from `src/data/categories.ts` (these mirror the English strings — PO decision 2026-11-29 keeps category headers/subtext **and** Cocktails spirit subcategory headings in English in VI), subcategory headings + flavor tags + filter chrome from `src/data/menu-i18n-vie.ts`, and mood labels via `labelVie` in `src/data/menu-moods.ts` (`★ Staff Favorites` stays English in VI). The category tabs and their `Signatures` label also stay English in both languages. Drink names, prices and badges never translate. A blank VI value renders the English field. **Leak guard:** templates key off the `isVie` getter (`langEnabled && lang === 'vi'`), and `langEnabled` only becomes true when the route's `x-data` root carries `data-lang-toggle="true"` — mounted on `/menu` and `/menu-preview` only, so `/menu-v0` always renders English. Both live routes also pass `data-moods` / `data-spirits` with full `labelVie` labels and `bilingual={true}` to the filter bar, spotlight and category components.
- **Menu control bar:** sits below `<MenuHeader />` and above `<PreviewFilterBar />`, holding the right-aligned `[ 🌙 Dark | ☀️ Light ]` switch.
- **Menu card hierarchy:** collapsed cards always show name/price, the concise ingredient list (`ingredients`), flavor tags, and the unavailable badge. Only the storytelling `description` sits inside the `.pv-expand` drawer with subtle left accent border and italic styling (`.pv-story`), so toggling never shifts the collapsed layout. Photo tap opens the viewer and must not toggle the card.
- **Menu filters stay zero-scroll on mobile:** 6 compact category tabs (`All`, `Signatures`, `Zero Alcohol`, `Cocktails`, `Beers`, `Snacks`) in a 3×2 mobile grid (6-across on desktop). Tabs stay English in both languages (`Signature` renders as `Signatures`; the VI tab map mirrors the English one — PO decision 2026-11-30). Drink filters feature two side-by-side triggers: `Taste ▾` (6 moods: `★ Staff Favorites`, `Refreshing`, `Spirit-Forward`, `Sour & Tart`, `Sweet & Fruity`, `Savory & Spiced`) and `Spirit ▾` (6 base spirits: `Whiskey`, `Gin`, `Rum`, `Vodka`, `Tequila`, `Mixed Spirits`; visible on `All` and `Cocktails`). Dynamic faceted options (`isMoodAvailable` and `isSpiritAvailable`) automatically hide 0-match pills inside the drawers in real time (e.g. `Spirit-Forward` hidden under `Zero Alcohol` and `Beers`; spirits without drinks for an active taste are hidden). Switching categories auto-clears incompatible filters to prevent 0-result dead ends. `Snacks` are strictly excluded from drink filters: selecting any taste or spirit filter hides food items, and selecting the `Snacks` category tab hides the filter trigger bar completely. Switching to categories without spirits auto-clears `activeSpirit`. `setCategory` / `toggleMood` / `toggleSpirit` / `clearDrinkFilters` / `clearFilters` smooth-scroll the list back under the sticky bar when the guest is already scrolled down.
- **Menu filter definitions** come from `src/data/menu-moods.ts`: `menuMoods` (taste/favorite moods) and `menuSpirits` (base spirits matching Cocktails `subcategory`). Keep this mapping in sync with `CONTENT-GUIDE.md`.
- **Featured & Specials spotlight (`/menu` and `/menu-preview`):** `src/components/preview/PreviewFeaturedSection.astro` renders image-on-top vertical cards in a native `scroll-snap-type: x mandatory` track (`align-items: flex-start`, so expanding one story never stretches its neighbours). `w-[72%] sm:w-[44%] md:w-[31%]` gives a 1.35-card peek on mobile and 3-across on desktop; a lone card goes `w-full sm:w-[50%]`. Each card is 3 zones: eyebrow (`[Tag]` + category micro-label with `-based` trimmed), dual-mode image stage (`aspect-[3/4]`: full-bleed `.webp` + 🔍 lightbox, or warm radial vignette + `h-28 sm:h-32` `.svg` glassware), and full-width info with its own tap-to-expand story. It is mounted in `src/pages/menu/index.astro` and `src/pages/menu-preview/index.astro`, filtered to items with `featuredTag` and `available !== false`, and hides via `x-show="!isFiltered"` whenever any category/taste/spirit filter is active. Spotlight expand keys are `featured/${item.key}` so their DOM ids never collide with the drink's home-category card. Baserow `featured_tag` drives inclusion; `featured` (boolean) stays the unrelated `staff favorite` stamp. `promo_price` becomes a struck-through original price only when it is a real discount.
- **Internal handbook (IMP-67, `/handbook` + `/handbook/[slug]`):** standalone `src/layouts/HandbookLayout.astro` (own `<head>`, no public Nav/Footer), styled by `src/styles/handbook.css` (imports `global.css`, then adds the handbook palette + prose styles). Hub filter, copy, theme and TOC live in `src/handbook.ts` (`registerHandbook`, wired from `src/alpine.ts`). Heading anchors come from `rehype-slug` via `markdown.rehypePlugins` (needs the `@astrojs/markdown-remark` dev dependency on Astro 7's Sätteri default processor). Theme state is deliberately separate: `<html data-handbook-theme="dark|paper">`, `localStorage` key `impurrfect-handbook-theme`, default `dark`; it never touches `data-preview-theme` / `impurrfect-menu-preview-theme`. Markdown H1s are stripped at ingest because the layout renders `title` from frontmatter. Bodies are not hand-maintained: `npm run sync:handbook` (`scripts/sync-handbook.mjs`) pulls Docs `36`/`30`/`33`/`26` from `https://plan-api.meowracle.space/mcp`, repairs plan-editor Markdown noise, compares formatting-blind, and only rewrites a page (keeping frontmatter, bumping `updatedAt`) when the real content changed. Not wired into `prebuild` — the build must never depend on the Plan API.
- **Avoid `fixed` positioning unless unavoidable** — it breaks document flow and creates stacking-context surprises. Prefer `relative` + dynamic sizing (e.g. Alpine `x-init` + `offsetHeight`) when an element must sit adjacent to another. If you use `fixed`, verify it doesn't cover sibling elements.

## Content Collections

Menu data lives in Content Collections for type safety.

| File | Purpose |
|---|---|
| `src/content.config.ts` | Shared `menuSchema` (Zod) + three menu collections: `menu` (`glob` YAML loader, `/menu-v0`), `menuBaserow` (`createBaserowMenuLoader({ includeTesting: false })`, `/menu`) and `menuBaserowPreview` (`{ includeTesting: true }`, `/menu-preview`); plus the `handbook` glob collection (`src/content/handbook/*.md`) |
| `src/loaders/baserow-menu.ts` | Build-time Baserow loader factory: shared per-build table cache, token resolution, paging, field mapping, `web_ingredients` fallback, canonical order guard, and guarded `testing` inclusion for staging |
| `src/loaders/guest-ingredients.ts` | Cleans raw inventory names / filters packaging for the derived ingredient list |
| `src/content/menu/*.yaml` | One file per menu item (static archive behind `/menu-v0`; no longer the live menu) |
| `src/content/handbook/*.md` | Four internal guides behind `/handbook/[slug]`; frontmatter `title`, `description`, `order`, `badge`, `icon`, `readTime`, `updatedAt` (schema in `content.config.ts`). Bodies are synced from It's a Plan Docs via `npm run sync:handbook` |
| `docs/menu-drafts/` | Scratch dump for menu bones (`.md` only, never `.yaml`; Astro-safe, never affects build) |
| `src/data/categories.ts` | Category metadata (name, nameVie, description, descriptionVie, sort order) |
| `src/data/menu-moods.ts` | Preview mood-pill definitions + VI labels + `moodKeysFor()` (featured / Zero Alcohol / flavor tags) |
| `src/data/menu-i18n-vie.ts` | Vietnamese strings for the `/menu-preview` EN \| VI toggle (flavor tags, subcategory headings, filter chrome) |
| `src/data/menu.ts` | TypeScript types (`MenuItemData`, `MenuCategoryData`, `PreviewMenuItemData`) |

See [`CODEBASE-MAP.md`](./CODEBASE-MAP.md#yaml-fields-per-menu-item) for the YAML fields reference and [`CODEBASE-MAP.md`](./CODEBASE-MAP.md#data-flow-menu-page) for the data flow diagram.

Key gotchas:
- **Schema guards are enforced, not advisory.** `src/content.config.ts` rejects a `category` that isn't in `categories.ts` (previously the item was silently dropped from `/menu`), a `price` not matching `/^VND \d+k( \/ \d+k)?$/`, an `image` whose basename isn't a real `.svg`/`.webp` in `src/assets/images/`, and a non-integer `order`. All four fail the build with a named field error. `MenuItemData` (in `src/data/menu.ts`) does not include `order` — it lives on the collection entry wrapper, not on `item.data`; `category` is optional there because the Baserow loader and the preview page also attach it.
- Default `order` is `0` (sorts before any positive number).
- **`order` uniqueness is cross-entry, so it lives outside the schema.** `scripts/check-menu-order.mjs` reads the whole folder and fails the build when two items in the same category share an `order` (a missing `order` counts as `0`). Wired as `prebuild`, so `npm run build` — and therefore Vercel — enforces it. Duplicates across different categories are allowed. The Baserow loader enforces the same rule in code, because the schema still sees one row at a time.
- **Baserow collections never touch YAML.** `src/loaders/baserow-menu.ts` exports `createBaserowMenuLoader({ includeTesting })` and fetches tables `1258954` (`recipes`) and `1259147` (`glassware`) once per build via a module-level promise shared by both collections. `includeTesting: false` (`menuBaserow`, `/menu`) keeps only `status` = `active`/`unavailable` (46 canonical rows). `includeTesting: true` (`menuBaserowPreview`, `/menu-preview`) adds `status` = `testing` rows only when they have complete web fields (`menu_category`, `price > 0` or `price_display`, `web_description`, integer `menu_order > 0`) and no `menu_order` collision in that category; incomplete rows (e.g. 47, 51, 91) are skipped with a logger info line, never a build failure. Both statuses map to `available: true`; only `unavailable` shows the badge. The loader maps to `menuSchema` and falls back to linked glassware's `image_key` when `web_image` is blank. `ingredients` comes from `web_ingredients`; if that is blank on a non-Snack row, the loader fetches `recipe_ingredients` (`1258955`) once per build and derives a cleaned ` · `-joined list. It also maps `featured_tag` (single select) → `featuredTag` and `promo_price` (VND number) → `promoPrice`; the latter is dropped unless it is a real discount, and the schema rejects a malformed display price. Canonical duplicate `menu_order` within a category still fails the build; a colliding `testing` row is skipped.
- **Builds now need network + `BASEROW_TOKEN`.** Resolution order: `import.meta.env.BASEROW_TOKEN` → `process.env.BASEROW_TOKEN` → `~/.secrets/baserow-token` → `~/.secrets/baserow-database-token`. Missing token fails the build with an actionable message; it is never shipped to the client.
- When changing the menu item schema, update all in sync: `src/content.config.ts`, `src/data/menu.ts`, `CONTENT-GUIDE.md`, and `src/content/menu/TEMPLATE.md`.
- **Vietnamese copy is per-item and optional.** The loader maps `web_description_vie` → `descriptionVie` and `web_ingredients_vie` → `ingredientsVie`, dropping blank values so the card falls back to English. Untranslated rows are expected while the copy is being written; the toggle never shows an empty story.

## Notable files

- **`CODEBASE-MAP.md`** — comprehensive edit-location reference; update alongside the project.
- **`CONTENT-GUIDE.md`** — end-user guide for editing page content. Keep in sync if the codebase structure changes.
- **`GIT-WORKFLOW.md`** — Git branching workflow reference. Run `npm run build && npm run preview` before merging any branch.
- **`docs/menu-drafts/`** — scratch dump for menu bones. Draft `.md` ideas here (copy `DRAFT-TEMPLATE.md`); promote to `src/content/menu/*.yaml` when ready.
- **`src/components/preview/`** — shared menu UI for all three routes (theme toggle, language pill, filter bar, featured spotlight, category wrapper, collapsible item card). `MenuCategory.astro` + `MenuItem.astro` remain the older non-interactive components, no longer used by the menu routes.
- **`src/preview-menu.ts`** — `menuPreview` Alpine data: active category/mood, visible counts, expand state, theme persistence, EN/VI language state (`lang`, `setLang`, `isVie`), `astro:before-swap` cleanup.
- **`src/handbook.ts`** — `handbookPage` Alpine data for `/handbook`: hub keyword filter (`query`, `match`, `hasResults`), Dark/Paper theme (`setTheme`, key `impurrfect-handbook-theme`), fenced-block button injection + inline-code 1-tap copy with `execCommand` fallback, and TOC active-heading highlight.
- **`src/styles/handbook.css`** — handbook-only palette (`--hb-*`), sticky top bar, cards, TOC and Markdown prose styles; loaded only by `HandbookLayout.astro`.
- **`src/layouts/HandbookLayout.astro`** — standalone internal shell (meta robots, fonts, theme bootstrap, `<BrandNameWord />` header); never used by public routes.
- **`src/styles/menu-preview.css`** — shared warm-dark/paper tokens and menu component styles; imported by `src/pages/menu/index.astro`, `src/pages/menu-preview/index.astro`, and `src/pages/menu-v0/index.astro`.
- **`src/lib/menu-images.ts`** — shared `image` basename → hashed asset URL map used by live and preview cards.
- **`../brand-marketing/impurrfect-DNA.md`** — business DNA / tone-of-voice source of truth (maintained by `/brand-marketing`, `@brand-marketing`). Consult it before writing or editing any customer-facing copy.
- **`../` (Workspace Root)** — **General Manager & Executive Chief of Staff** (`@impurrfect-gm`; also live 24/7 in-app mobile chat on `plan.meowracle.space`). Triages raw founder ideas and routes them to the 3 Peer Heads.
- **`../impurrfect-lab/`** — **Head Architecture & Evolution Hub** (`@impurrfect-lab`). Cross-system upgrade specs, staged rollout plans, and the Product Owner Playbook live here (see `../impurrfect-lab/README.md` and `../impurrfect-lab/PO-PLAYBOOK.md`).
- **`../impurrfect-infra/`** — **Infrastructure & Home Server Hub** (`@impurrfect-infra`). Manages Mac Mini (`macmini`) Docker stacks (`itsaplan`, Coolify, `n8n`) and Cloudflare Tunnel (`*.meowracle.space`).
- **PM Board (`https://plan.meowracle.space` — Project `IMP` — Strict Option B Protocol):**
  - Your agent identity on the board is **`@impurrfect-site`** (API key in `~/.secrets/itsaplan-agent-keys.json` under `"impurrfect-site"`).
  - **Board-First Rule:** At session start or when assigned any task, always query `IMP` on `plan.meowracle.space` first (`tools.itsaplan.*` — `get_issue_by_number`, `list_issue_documents`, `get_document`, `list_issue_activity`). Search before creating any issue to prevent duplicates.
  - **Execution & Checklists:** When executing a delegated `IMP-xx` ticket, move it to `In Progress` (`columnId: 3`), read its spec/checklists/linked Docs from `plan.meowracle.space`, and run `npm run check && npm run build`.
  - **Mandatory Vercel Deploy after Baserow changes (`/menu` + `/menu-preview`):** Because `impurrfect-site` compiles Baserow data at *build time*, local `npm run build` only updates the local `dist/` folder, so both live routes stay stale until the site rebuilds. When moving any ticket to `In Review / Staging` (`columnId: 8`) for Tin's mobile verification on `https://impurrfect-bar.meowracle.space/menu-preview`, you MUST trigger the Vercel Deploy Hook via `npm run deploy:staging`, wait ~30s, verify live via curl (`curl -s https://impurrfect-bar.meowracle.space/menu-preview | grep ...` and the same for `/menu`), tick off completed checklist items (`update_checklist_item`), and post your verification report comment on `IMP-xx` under `@impurrfect-site`. When moved to `Done` (`columnId: 4`), always export/update the completed spec in local `.md`.
- **`vercel.json`** — deploy config: `cleanUrls: true`, permanent redirect `/bar-menu` → `/menu`, and `X-Robots-Tag: noindex, nofollow, noarchive` headers for `/ops-finance`, `/ops-finance/(.*)`, `/handbook` and `/handbook/(.*)`.
- **Generated (do not edit):** `.astro/`, `dist/`, `.vercel/` (all in `.gitignore`)

## Infrastructure

- **Live domain:** `impurrfect-bar.meowracle.space`
- **Vercel:** Auto-deploys from `main`. Config in `vercel.json`: `cleanUrls: true`, permanent redirect `/bar-menu` → `/menu`.
- **Vercel env var:** `BASEROW_TOKEN` must exist in the project's environment variables (Production + Preview) or every build fails at content sync. Read-only database token is sufficient.
- **Deploy hook:** a `main`-branch Deploy Hook drives the Phase 3 "Publish web menu" Zalo command (spec `../impurrfect-lab/01-baserow-web-zalo-sync.md`).
- **Cloudflare Page Rule** (independent of this repo; do not remove): `meowracle.space/impurrfect-bar*` → `https://impurrfect-bar.meowracle.space/$1` (301)
- No CI / no `.github` directory — all testing is local-only via `npm run check`.
