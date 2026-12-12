# Content Management Guide

How to edit site content for **impurrfect (a cat dive bar)** / **impurrfect bar**.

---

## Pages (static text)

| What | Where |
|---|---|
| Landing page (`/`) | `src/pages/index.astro` |
| Contact (`/contact`) | `src/pages/contact.astro` |
| Privacy policy (`/privacy`) | `src/pages/privacy.astro` (static, VI + EN; states the site's own cookie/ad position and how Google review data is handled) |
| 404 page | `src/pages/404.astro` |
| Financial & Operating Blueprint (`/ops-finance`) | `public/ops-finance/index.html` (internal-only standalone HTML, synced from `../operation-finance/docs/financial-blueprint.html`). Since `IMP-19` the page is a client-side live dashboard: 3 tabs (Live Dashboard / Guidebook / Simulators), a 4-digit PIN gate stored in `localStorage` (`impurrfect_ops_pin`), and runtime data from the n8n webhook `https://n8n-zalo.meowracle.space/webhook/ops-finance-data` (`x-ops-pin` header, `?refresh=true` to force a sheet re-fetch). Data values are **not** in this HTML anymore — edit the Google Sheet, not the markup. |
| Internal handbook hub (`/handbook`) | `src/pages/handbook/index.astro` (hero + search/filter chrome) |
| Internal handbook guides (`/handbook/expense-bot`, `/bar-team`, `/co-founder-finance`, `/menu-bot`) | `src/content/handbook/*.md` — frontmatter + Markdown; see the handbook section below |
| SEO titles, descriptions | `title` and `description` props on `<MainLayout>` in each page |

The brand word "impurrfect" is a reusable component:

> `src/components/BrandNameWord.astro` — use `<BrandNameWord />` anywhere the brand name appears. Add the `normalCase` prop (e.g. `<BrandNameWord normalCase />`) when rendered inside a parent with `uppercase` text styling.

The venue info block (location, hours, email) is shared:

> `src/components/HoursLocation.astro` — edit in one place, it updates every page that uses it.

---

## Menu (drinks, prices, categories)

The live menu is driven by **Baserow** (`recipes` table `1258954`). The old YAML files still exist under `src/content/menu/`, but they now only feed the hidden `/menu-v0` archive route.

### The 3 menu routes

| Route | What it is | Data source | Indexed? |
|---|---|---|---|
| `/menu` | Live customer QR menu | Baserow rows with `status = active` / `unavailable` (46 items) | Yes — in sitemap + nav |
| `/menu-preview` | Permanent staging sandbox | Same Baserow table **plus** complete `status = testing` rows (65 items) | No — `noindex`, unlinked, excluded from sitemap |
| `/menu-v0` | Hidden backup of the pre-Baserow lineup | `src/content/menu/*.yaml` | No — `noindex`, unlinked, excluded from sitemap |

To change what guests see, edit the Baserow row. To change the backup archive only, edit the YAML.

### Drafting new drinks (bones first)

1. Create the drink in Baserow with `status = testing`.
2. Fill its web fields: `web_description`, `price` (or `price_display`), `menu_order`, and `menu_category`.
3. Once all web fields are complete, it appears on `/menu-preview` for review. Promote it to `status = active` when it is ready for guests.
4. Incomplete `testing` rows are skipped automatically, so a half-costed drink can never break a build.

Raw ideas can still go into `docs/menu-drafts/` as `.md` files (copy `DRAFT-TEMPLATE.md`) — free-form, no schema, never affects the build or live site. Never put `.yaml` files in `docs/menu-drafts/`.

### Photo zoom behavior

Menu items with `.webp` images show a zoom trigger. On `/menu` and `/menu-preview` it is also visible as a small 🔍 badge on the photo in mobile. Tap to open the image viewer:
- **Drag down** to dismiss (like mobile OS photo viewer)
- **Pinch** to zoom in/out (1x–3x)
- **Double-tap** to toggle 2x zoom
- **X button** (top-right) or **backdrop tap** to close
- **Escape** key closes (keyboard)

On `/menu` and `/menu-preview`, tapping the drink text expands the card; tapping the photo opens the viewer instead (it does not toggle the card).

### Editing a live drink

Edit the matching row in Baserow `recipes` (`1258954`):

| Baserow field | Effect on the site |
|---|---|
| `recipe_name` | Drink name |
| `price` | Standard price (`129000` → `VND 129k`) |
| `price_display` | Optional override for multi-size prices, e.g. `VND 79k / 109k` |
| `web_description` | Story shown in the tap-to-expand drawer (required) |
| `web_ingredients` | Concise guest-facing ingredient list |
| `web_description_vie` | Vietnamese story, shown when the guest picks `VI` on `/menu-preview`; blank falls back to `web_description` |
| `web_ingredients_vie` | Vietnamese ingredient list for the `VI` toggle; blank falls back to `web_ingredients` |
| `menu_category` | Must match a category in `src/data/categories.ts` |
| `menu_subcategory` | Optional grouping inside a category |
| `menu_order` | Sort position in its category; whole number, unique per category |
| `flavor_tags` | Flavor pills + taste filters |
| `featured` | ★ staff favorite stamp |
| `featured_tag` | Featured & Specials carousel slot (`New`, `Special`, `Promo`, `Seasonal`, `Limited`) |
| `promo_price` | Shows a struck-through original price when it is a real discount |
| `web_image` | Image key (`/drink.webp`, `/glass.svg`); blank falls back to the linked glassware |
| `status` | `active` (live), `unavailable` (live + badge), `testing` (preview only), `planning`/`retired` (hidden) |

Both `/menu` and `/menu-preview` are compiled at build time, so edits appear only after the site rebuilds (the Zalo bot's publish command or `npm run deploy:staging`).

### Editing the YAML archive (`/menu-v0`)

Open any `.yaml` file in `src/content/menu/`. These fields only affect the hidden archive route:

```yaml
name: string              # drink name (required, non-empty)
price: string             # "VND 180k", or "VND 79k / 109k" for two sizes (required, format enforced)
description: string       # description text (required, non-empty)
descriptionVie?: string   # optional Vietnamese story (rendered only when the EN | VI toggle is on)
ingredients?: string      # optional concise guest-facing list, e.g. "Bourbon · Simple syrup · Orange twist"
ingredientsVie?: string   # optional Vietnamese ingredient list
category: string          # must match a category name in src/data/categories.ts (enforced)
subcategory?: string    # optional grouping within a category, e.g. "Whiskey-based"
order: number             # sort position within category (lower = first); whole numbers only
tags?: string[]           # optional, e.g. ["Smoky", "Bitter"] — also drives preview mood pills
featured?: boolean        # shows ★ staff favorite badge (and the preview Staff Favorites filter)
featuredTag?: string      # New | Special | Promo | Seasonal | Limited — adds the drink to the Featured & Specials carousel
promoPrice?: string       # "VND 119k" — shows the standard price struck through next to it
image?: string          # "/cocktail-placeholder.svg" — must be .svg/.webp and exist in src/assets/images/
available?: boolean     # default true; set false to show "Currently unavailable"
```

### What the build refuses

`src/content.config.ts` validates every menu item — YAML archive and Baserow rows alike — so a typo stops the build instead of shipping a broken page:

- `price` / `price_display` not in `VND <number>k` form (`VND 79k / 109k` allowed) → error
- `category` / `menu_category` not in `categories.ts` → error
- `image` / `web_image` pointing at a file that isn't in `src/assets/images/`, or not `.svg`/`.webp` → error (image is optional; a blank image is fine)
- `order` / `menu_order` that isn't a whole number → error

One rule can't be checked per-item: two drinks in the **same category** with the same order. For YAML, `scripts/check-menu-order.mjs` reads the whole folder and stops the build. For Baserow, the loader enforces the same rule: canonical rows with a duplicate `menu_order` fail the build, while a colliding `testing` row is skipped from `/menu-preview` with a log notice. The same number in *different* categories is fine.

Run `npm run build` to check your edits before pushing, or rely on Vercel to reject the deploy.

### Adding a drink

**Live path (recommended):**

1. Create the row in Baserow `recipes` (`1258954`) with `status = testing`.
2. Fill in `menu_category`, `price`, `web_description`, `menu_order`, and optionally `web_image`, `web_ingredients`, `flavor_tags`, `featured_tag`.
3. Review it on `/menu-preview`, then set `status = active` to publish it on `/menu`.

**YAML archive path (`/menu-v0` only):**

1. Look at `src/content/menu/TEMPLATE.md` for a copy-ready template with examples.
2. Create a new `.yaml` file in `src/content/menu/` and fill in your drink's info.
3. Make sure `category` matches exactly with an entry in `src/data/categories.ts`.

### Adding / editing a category

Edit `src/data/categories.ts`. Each entry:

```ts
{
  name: "Category Name",       // must match the `category` field in Baserow / YAML
  nameVie: "Category Name",     // copy the English string — category headings stay English in VI
  description: "Description",  // shown on the menu page
  descriptionVie: "Description", // copy the English string — category subtext stays English in VI
  order: 1,                    // sort position (lower = first)
}
```

### Re-ordering drinks or categories

- **Drinks within a category (live menu)** — change `menu_order` on each Baserow row. Give every item in a category a **different** whole number; canonical duplicates fail the build.
- **Drinks within a category (YAML archive)** — change the `order` field in each YAML file, also unique per category.
- **Categories on the page** — change the `order` field in `src/data/categories.ts`.

### Menu routes & interactive UX (`/menu`, `/menu-preview`, `/menu-v0`)

All three routes share the exact same modern dive-bar menu UX:

- **Theme switch & control bar**: right-aligned `[ 🌙 Dark | ☀️ Light ]` switch sits below the header and above the filter bar. The active theme is highlighted, persists in `localStorage` (`impurrfect-menu-preview-theme`), and applies across menu sessions.
- **Language pill `/menu` + `/menu-preview` (IMP-12)**: a small floating `[ EN | VI ]` pill in the bottom-right corner switches the menu language with no reload. Drink stories (`web_description_vie`), ingredient lists (`web_ingredients_vie`), flavor tags, mood-pill labels and filter chrome (`src/data/menu-i18n-vie.ts`, `src/data/menu-moods.ts`) all switch together; drink names, prices and photo badges never change. **Category headers/subtext, the category tabs (`Signatures`) and the `★ Staff Favorites` label stay in English in both languages** (`nameVie` / `descriptionVie` in `src/data/categories.ts` copy the English strings; `menuSubcategoriesVie` maps each key to itself; the VI tab map mirrors the English one). A row with blank Vietnamese copy keeps its English text, so partial translation is safe. The choice is saved in `localStorage` (`impurrfect-menu-lang`) and a first visit follows the phone's language (`navigator.language` starting with `vi` → VI, otherwise EN). The pill is mounted on `/menu` and `/menu-preview` (`IMP-12` Phase 5 cut it over to the live route); `/menu-v0` carries no toggle.
- **Sticky filter bar** below the control bar: 6 compact category tabs (`All`, `Signatures`, `Zero Alcohol`, `Cocktails`, `Beers`, `Snacks`) — English in both languages (`Signature` shows as `Signatures`) — in a clean 3×2 grid on mobile screens (6-across on desktop) with zero horizontal drag. Drink filters feature dual triggers:
  - **`Taste ▾`**: opens a 2-column drawer of 6 taste moods (`★ Staff Favorites`, `Refreshing`, `Spirit-Forward`, `Sour & Tart`, `Sweet & Fruity`, `Savory & Spiced`).
  - **`Spirit ▾`**: opens a 2-column drawer of 6 base spirits (`Whiskey`, `Gin`, `Rum`, `Vodka`, `Tequila`, `Mixed Spirits`). Visible when viewing `All` or `Cocktails`; auto-clears when switching to `Zero Alcohol`, `Signature`, `Mixed Beers`, or `Snacks`.
  - **Drinks-only scope & dynamic faceted filtering**: selecting any taste or spirit filter strictly excludes food (`Snacks`), and viewing the `Snacks` category tab completely hides the filter trigger bar. Options with 0 matching drinks in the current category/spirit are hidden in real time, and switching categories auto-clears incompatible filters so guests never see a 0-result dead end.
  - Active filters show `Taste: <Label> ▾`, `Spirit: <Label> ▾`, `Clear ✕`, and `Showing N drinks`. Tapping a mood or category hides empty categories/subcategories and scrolls the list back under the bar if you were far down the page.
- **Tap-to-expand cards**: collapsed shows the drink name, price, concise ingredient list, and flavor tags. Tap the text row to reveal the storytelling description with distinctive italic styling and accent left border (`.pv-story`).
- **Featured & Specials carousel** (`/menu` and `/menu-preview`): drinks with a Baserow `featured_tag` (`New`, `Special`, `Promo`, `Seasonal`, `Limited`) appear as image-on-top vertical cards in a horizontal swipe row at the top of the `All` view. Each card has a promo badge + category label eyebrow, a full-bleed photo (or glassware illustration/vignette), and the drink info below with its own tap-to-expand story. The row hides itself as soon as any category, taste, or spirit filter is active, and the drinks still appear in their home categories below. A `promo_price` below the standard price shows `~~VND 149k~~ VND 119k`.
- **Ingredients**: concise guest-facing list (`ingredients:` in YAML; `web_ingredients` in Baserow). If a non-Snack drink leaves it blank on Baserow, the site derives a cleaned list from linked `recipe_ingredients`.
- **Mood & Spirit mapping**:
  - `★ Staff Favorites` → `featured: true` (or Baserow `featured = true`)
  - `Refreshing`, `Spirit-Forward`, `Sour & Tart`, `Sweet & Fruity`, `Savory & Spiced` → matching `tags` (`Sour & Tart`, etc. match either tag)
  - `Whiskey`, `Gin`, `Rum`, `Vodka`, `Tequila`, `Mixed Spirits` → matching `Cocktails` `subcategory` (`Whiskey-based`, etc.)
  - `Zero Alcohol` is a first-class main category (not a filter pill)
- **Uniform thumbnails**: photos and SVG glass icons share the same left column, so drink names align. Tapping a `.webp` photo opens the lightbox; it never toggles the card.

### Differences between the 3 menu routes

| Aspect | `/menu` (Live) | `/menu-preview` (Staging) | `/menu-v0` (Archive) |
|---|---|---|---|
| **Data source** | Baserow `recipes` (`1258954`), `active` + `unavailable` only | Baserow `recipes` + complete `testing` rows | `src/content/menu/*.yaml` |
| **Item count** | 46 canonical | 65 (46 canonical + 19 testing) | 47 YAML items |
| **SEO / indexing** | Indexed, in `sitemap-0.xml`, linked in Nav | `noindex, nofollow`, excluded from sitemap, unlinked | `noindex, nofollow`, excluded from sitemap, unlinked |
| **Purpose** | What real bar guests see right now | Review new drinks + soak-test Baserow/Zalo before promotion | Compare or restore the pre-Baserow lineup |
| **Featured & Specials carousel** | Shown above the list in the `All` view | Shown above the list in the `All` view | Not shown |
| **EN \| VI language pill** | Floating `[ EN \| VI ]` pill bottom-right | Floating `[ EN \| VI ]` pill bottom-right | Not mounted |

- The same validation rules apply on every route: a bad price, unknown category, or duplicate order inside a category fails the build with the drink's name.
- `/menu` shows only rows with `status` = `active` / `unavailable`; `planning` / `retired` never render, and `testing` is excluded.
- `/menu-preview` adds `testing` rows only when they have `menu_category`, a positive `price` (or `price_display`), a non-empty `web_description`, and a positive integer `menu_order` with no collision in its category. Incomplete rows are skipped with a log notice instead of failing the build.
- `active` and `testing` both render as orderable; only `unavailable` shows the "Currently unavailable" badge. If `web_image` is blank, the item falls back to its linked glassware's `image_key`.
- The build needs a Baserow token, so `npm run build` requires network access and either `BASEROW_TOKEN` in `.env` or a token file at `~/.secrets/baserow-token` (falls back to `~/.secrets/baserow-database-token`).

---

## Internal handbook (`/handbook`)

The crew & co-founder handbook is a set of four Markdown guides, reachable only by link (no login, no PIN). It is **not** a customer route: every page carries `noindex, nofollow, noarchive`, `/handbook` is disallowed in `public/robots.txt`, kept out of the sitemap by the `astro.config.mjs` filter, and never linked from `Nav.astro` / `Footer.astro`.

### The four guides

| File | Route | Audience |
|---|---|---|
| `src/content/handbook/expense-bot.md` | `/handbook/expense-bot` | Co-founders — ghi chi phí & sổ quỹ qua Zalo bot |
| `src/content/handbook/bar-team.md` | `/handbook/bar-team` | All crew — giao việc & vận hành nhóm qua Zalo |
| `src/content/handbook/co-founder-finance.md` | `/handbook/co-founder-finance` | Co-founders — quỹ cuốn chiếu, chốt sổ, chia lợi nhuận |
| `src/content/handbook/menu-bot.md` | `/handbook/menu-bot` | Staff · Manager · Owner — menu, giá, publish web/POS |

### Frontmatter

```yaml
---
title: 'Ghi Chi Phí & Sổ Quỹ Qua Zalo Bot'   # page H1 + hub card title
description: 'Một câu tóm tắt…'              # hub card summary + meta description
order: 1                                     # hub + sibling-pill order
badge: 'Co-Founders'                         # audience chip
icon: '💰'
readTime: '5 phút'
updatedAt: '2026-12'                         # display string, bump on re-sync
---
```

Do **not** add a `# H1` at the top of the Markdown body: the layout renders the title from frontmatter, and a second H1 would duplicate it. Start directly with a `>` intro or `##` section.

#### One command: `npm run sync:handbook`

The four It's a Plan Docs are the canonical copy the PO reviews; the `.md` files are the web render. `scripts/sync-handbook.mjs` pulls them and rewrites whatever drifted:

```bash
npm run sync:handbook
```

- Reads the API key from `~/.secrets/itsaplan-api-key` (falls back to `"impurrfect-site"` in `~/.secrets/itsaplan-agent-keys.json`).
- Fetches Docs `36`, `30`, `33`, `26` from `https://plan-api.meowracle.space/mcp` (`get_document`) and cleans the body: drops the duplicate leading `# …` H1, repairs editor noise (broken `****bold**`, stray `**` around inline code, `-→` arrows), decodes HTML entities, and composes Vietnamese diacritics to NFC.
- Compares with the file ignoring formatting only (blockquotes, blank lines, emphasis/code markers), so a Doc that changed only by editor noise never rewrites a hand-tuned page. A real content change rewrites the body, keeps the existing frontmatter, and bumps `updatedAt` to the current `YYYY-MM`.
- Idempotent: a second run reports `All 4 handbook pages are up to date.`
- **Edit the Doc first, then the page.** A local-only edit is undone by the next sync, because the Doc is the source of truth. Locked Docs must be unlocked (`unlock_document`) before they can be patched — re-lock afterwards.

Then review the diff and run `npm run check && npm run build` (the schema rejects a missing/empty field).

#### Manual fallback (if the API is unreachable)

1. Copy the Doc body into the matching file, keeping the existing frontmatter.
2. Strip the Doc's leading `# …` H1 and fix malformed Markdown from the source (for example the old `****Mục tiêu:**` run-on in the menu bot Doc).
3. Bump `updatedAt` if the snapshot is meaningfully newer.
4. Run `npm run check && npm run build`.

### Reading UX

- **Hub search** filters the four cards on title, summary, badge and a small Vietnamese keyword map in `src/pages/handbook/index.astro` (so “két”, “lương”, “publish” all match).
- **1-tap copy:** every fenced block gets a `Copy` button, and any inline `code` is tappable. Both copy via `navigator.clipboard`, falling back to `document.execCommand('copy')` for Zalo's in-app webview, and show `✓ Đã copy` for 2 seconds.
- **Dark / Paper** is a separate theme from the menu: `<html data-handbook-theme>`, saved under `localStorage` key `impurrfect-handbook-theme` (default `dark`). Changing it never affects `/menu` or `/menu-preview`.
- **TOC** is generated from the rendered `##` / `###` headings; `rehype-slug` supplies the anchor ids (configured in `astro.config.mjs`).

---

## General

- After any edit, run `npm run dev` to preview immediately.
- Commit and push — Vercel auto-deploys. No build step needed on your end.
- **If the menu item schema changes** (fields, defaults, categories), update all of these in sync: `src/content.config.ts`, `src/data/menu.ts`, `CONTENT-GUIDE.md`, and `src/content/menu/TEMPLATE.md`.
