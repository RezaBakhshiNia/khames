# Etekaf Design System

Single source of truth for the mosque website. Read this before changing any UI.
Tokens live in `app/styles/tokens.css`; public-site components in `app/styles/site.css`;
the registration wizard and admin styles remain in `app/globals.css`.

## 1. Brand idea

A neighborhood mosque that feels warm, trustworthy and quietly ceremonial — not a SaaS product.
Emerald + gold + cream, Persian typography, geometric Islamic lattice, generous spacing.
The memorable moment is the emerald hero with the gold star lattice and the arched mosque image.
Everything else stays quiet.

**Principles**
1. Emerald carries authority; gold marks the sacred/important; cream keeps it human.
2. Structure is information: the stepper, program dates, prices and status badges are real data, not decoration.
3. Arabic is set in the Quran face; Persian UI in Vazirmatn. Never mix them.
4. One bold surface per screen. Do not add gradients, shadows or ornaments everywhere.
5. RTL first; mobile first; keyboard focus always visible.

## 2. Color tokens

| Token | Hex | Use |
|---|---|---|
| `--green-950` | `#07251b` | footer, deepest ink |
| `--green-900` | `#0b3a2b` | headings, primary text on gold |
| `--green-800` | `#0d4633` | section titles |
| `--green-700` | `#0f5a41` | primary buttons, links |
| `--green-600` | `#17724f` | hover / focus |
| `--green-100` | `#e6f2ec` | tinted panels, success |
| `--green-50` | `#f1f8f4` | soft section background |
| `--gold` | `#c9a227` | rules, seals, accents |
| `--gold-700` | `#8a6d14` | gold text on light |
| `--gold-soft` | `#f1e3ae` | Arabic text on emerald |
| `--gold-50` | `#fbf5de` | badges |
| `--cream` | `#fbf8ef` | page background |
| `--sand` | `#f3ead3` | secondary surfaces |
| `--paper` | `#ffffff` | cards |
| `--ink` | `#1f2d27` | body text |
| `--muted` | `#5d6f66` | secondary text |
| `--line` | `#d6ddd8` | inputs |
| `--line-soft` | `#efe8d6` | card borders |
| `--err` | `#b3261e` | validation |

Rules: gold text on cream must use `--gold-700`; `--gold` is for borders/fills only.
Never use pure black or pure grey. Never use a second accent hue.

## 3. Signature surfaces (required)

### 3.1 Gold star lattice
Used on emerald heroes, page headers, call-to-action panels and admin header. It is 10% gold,
72px tile, deliberately faint. Token: `--pattern-lattice` / `--pattern-size`.
```css
background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Cg fill='none' stroke='%23c9a227' stroke-opacity='.1'%3E%3Crect x='18' y='18' width='36' height='36'/%3E%3Crect x='18' y='18' width='36' height='36' transform='rotate(45 36 36)'/%3E%3C/g%3E%3C/svg%3E");
background-size: 72px 72px;
```
The pattern always sits under content (`position:absolute; inset:0; pointer-events:none`).

### 3.2 Emerald hero gradient
Token: `--surface-hero`.
```css
background:
  radial-gradient(circle at 15% 10%, #c9a22738, #0000 45%),
  radial-gradient(circle at 90% 90%, #c9a22724, #0000 50%),
  linear-gradient(150deg, #0b3a2b, #0f5a41 65%, #082a20);
```
### 3.3 Deep panel gradient
Token: `--surface-deep`.
```css
background:
  radial-gradient(120% 170% at 100% 0%, rgba(201,162,39,.22), transparent 55%),
  linear-gradient(135deg, #0b3a2b 0%, #0f5a41 72%, #0b3a2b 100%);
```
Use `.hero`, `.page-hero`, `.cta-panel` and the admin header. Do not invent new hero gradients.

## 4. Typography

- **Persian UI:** Vazirmatn (`--font-body`), weights 400/600/700/800/900.
- **Arabic / Quran / dua / hadith:** `me_quran` (`--font-quran`), loaded locally with `next/font/local`
  from `app/fonts/me_quran.ttf`; fallback Vazirmatn so Persian letters never disappear.
  Use the `.font-quran` utility or `font-family: var(--font-quran)`.
- **Numerals:** render Persian digits with `toFa()` / `formatToman()` from `lib/validate.ts`.
  Use tabular numerals for card numbers and tables.

Type scale (tokens): `--text-xs` 12, `--text-sm` 13.6, `--text-base` 16,
`--text-lg` 18.4, `--text-xl` 22.4, `--text-2xl` clamp(25.6→33.6),
`--text-3xl` clamp(32→51.2). Line heights: `--leading-tight` 1.35, `--leading-body` 1.9,
`--leading-quran` 2.05. Body line length max ~70ch; Arabic lines max ~60ch.

Arabic block recipe (`.ayah-arabic`): centered, gold-soft or green-800, 1.5–2.2rem,
`line-height: var(--leading-quran)`, followed by a Persian translation in Vazirmatn and a small reference.

Do not use all-caps labels, letter-spacing on Persian, or decorative fonts besides Vazirmatn/me_quran.

## 5. Space, shape, motion

- Spacing: 4, 8, 12, 16, 22, 30, 44, 64, 92px (`--space-1..9`). Sections use `--space-8` desktop / `--space-7` mobile.
- Radii: 10 / 14 / 20 / 26 / pill. Cards use 20–26; inputs 12–14; buttons pill only for nav/CTA chips.
- Shadows: `--shadow-sm` cards, `--shadow-md` raised panels, `--shadow-lg` hero media. Never use a grey `rgba(0,0,0,.1)` shadow on every card.
- Motion: 150ms hover/focus, 240ms reveals; ease `--ease`. No entrance animation on every section.
  Only user-triggered or one meaningful page moment. Respect `prefers-reduced-motion`.
- Containers: public `1120px`, wizard `720px`, admin `1180px`.
- Breakpoints: 900px (grids collapse), 760px (mobile nav), 520px (forms).

Focus: never remove outlines. Use a green ring (`0 0 0 3px rgba(23,114,79,.18)`) or a 2px gold outline on dark.

## 6. Components & classes

**Site chrome**
- `.site-header`, `.site-header-in`, `.brand-lockup`, `.brand-text`, `.site-nav`, `.nav-cta`, `.nav-toggle`
- `.site-footer`, `.site-footer-in`, `.footer-brand`, `.footer-links`, `.footer-contact`, `.footer-base`
- Sticky cream header, 72px tall. Active nav link = green-100 pill. Register link = filled green pill.

**Hero / page header**
- `.hero` + `.pattern-layer` + `.container.hero-inner` + `.hero-copy` / `.hero-media`
- `.hero-kicker` (context, not a generic eyebrow), `.hero-arabic.font-quran`, `.hero-title`, `.hero-lead`, `.hero-actions`
- `.hero-facts` (dl of real facts: price, companions, age), `.arch-frame` (3:4 gold-bordered arch), `.hero-seal`
- `.page-hero`, `.page-title`, `.page-lead` for inner pages.

**Content**
- `.section`, `.section-head`, `.text-link`
- `.program-grid` / `.program-card` / `.program-status` / `.program-when`
- `.program-list` / `.program-row` / `.program-action` (events page)
- `.cta-panel` (emerald panel with pattern), `.cta-actions`, `.cta-kicker`
- `.about-strip`, `.contact-tile`, `.contact-grid`, `.contact-card`, `.contact-big`, `.page-note`
- `.prose`, `.value-grid`, `.value-item`
- `.ayah-band`, `.ayah-inner`, `.ayah-arabic`, `.ayah-translation`, `.ayah-ref`

**Registration wizard (globals.css)**
- `.shell` 720px, `.card` paper with dashed inner gold line, `.stepper` / `.dot`, `.field` / `.lbl` / `.req` / `.err` / `.hint`, `.dates`, `.count`, `.group`, `.sum`, `.drop` (block-level dashed upload, 26px padding, hidden-but-focusable input, `.drop-preview`), `.nav`.
- Card number is a `CardNumber` component: LTR digits + copy pill + "کپی شد ✓" feedback.
- Progress is persisted in `localStorage` (`etekaf-wizard-v1`); stage 4 clears it.

**Admin (globals.css)**
- `.admin-head` (deep emerald + lattice), `.stats` strip, `.toolbar` / `.search` / `.seg`, `.ledger` / `.reg` (`<details>` rows), `.reg-body`, `.details`, `.table-wrap`, `.empty`, `.admin-login` / `.login-card`.

**Buttons**
- Base `.btn` = green gradient, white text, pill radius.
- `.btn.gold` = gold gradient, dark green text (primary CTA on emerald).
- `.btn.ghost` = green outline on light; `.btn.ghost-light` = light outline on emerald.
- `.btn.sm` = compact admin/table action. Anchor buttons need `text-decoration:none`.

## 7. Page patterns

- **Home:** emerald hero (Arabic phrase + Persian headline + arch image + facts) → Quran band → programs (2 cards) → emerald registration CTA → about + contact tile.
- **Register:** site chrome → `Wizard` (welcome, parent, companions, receipt). Keep the 720px card; do not widen it.
- **Events:** page hero → vertical program rows with price + register action → note.
- **About:** page hero → prose + three value cards → contact CTA.
- **Contact:** page hero → three cards (phone, address/map, registration).
- **Admin:** login screen or dashboard only; no site header/footer (it lives outside the `(site)` group).

## 8. Writing & content

Persian, conversational, respectful. Verbs first: «ثبت‌نام اعتکاف» not «فرم ثبت‌نام». Explain errors and how to fix them.
Use Persian digits everywhere. Keep prices as `formatToman`. Dates are Jalali. Do not invent exact prayer times or addresses:
site-wide editable facts live in `lib/site.ts` (`SITE`). Update that file rather than hard-coding copy in pages.

## 9. RTL & accessibility

`<html lang="fa" dir="rtl">`. Use logical properties (`margin-inline`, `inset-inline`). Phone/card numbers are `dir="ltr"`.
Every icon-only button needs `aria-label`. Menus use `aria-expanded` + `aria-controls`. `<details>` is preferred for expandable rows.
Minimum touch target 42px. Test at 390px. Keep focus rings. `me_quran` may lack some Persian glyphs — always keep the Vazirmatn fallback.

## 10. File map

```
app/styles/tokens.css      design tokens (colors, type, space, surface recipes)
app/styles/site.css        public site components
app/globals.css            base, wizard, admin, existing keyframes
app/fonts/me_quran.ttf     Quran face (see note below)
lib/site.ts                mosque name, phone, address, nav, programs, ayah
components/site/           SiteHeader, SiteFooter
app/(site)/                home, register, events, about, contact + site layout
app/admin/                 admin (outside site chrome)
docs/design-system.md      this file
```

## 11. Rules for AI agents

1. Read this file and `app/styles/tokens.css` before editing UI.
2. Reuse tokens and existing classes; do not add a new color, gradient, shadow or font without a reason.
3. New public sections go in the `(site)` route group and use `SiteHeader`/`SiteFooter`.
4. Keep the registration wizard and admin visually in the same family but do not copy site chrome into them.
5. Arabic text must use `.font-quran`; Persian must stay in Vazirmatn.
6. If you need a new surface, reuse `--surface-hero` or `--surface-deep` + `--pattern-lattice`; don't invent.
7. Copy: update `lib/site.ts`, not repeated literals. Never fabricate mosque facts.

## 12. me_quran note

Source: `https://erfan.ir/fonts/me_quran.ttf` (the face used by erfan.ir for Quran/dua text).
It is included locally at the client's request; verify the font license before redistributing the repo publicly.
