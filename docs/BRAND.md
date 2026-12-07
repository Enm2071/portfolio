# Brand: Ernesto Núñez

The site is a senior engineer's portfolio. Its readers are recruiters, hiring
managers and founders, mostly in daylight on a laptop between other tabs, or
on a phone between meetings. They need to know in seconds who this is, what
he builds, and how to reach him, and then find proof. The identity is built
for that reading: calm, precise, light, with the work drawn as systems.

## Concept: the stack, drawn

Ernesto builds whole systems: interface, API, data, cloud. So the brand's one
signature is the **layered architecture diagram**. Every project cover is
generated from that project's real tags, sorted into the layer each tool
lives in (`src/data/stack.ts`) and drawn as a spine with one node per layer
(`src/components/ProjectCover.astro`). No stock photos, no fake screenshots:
the cover states something true about each project, and it scales from the
grid to the detail page. The same "ledger" logic (rows with a label column
and a value column, a heavier rule on top) organizes the hero facts, the
tech stack, the experience timeline and the project stack lists.

What it replaces: a template look (pixel display font, "</> DevPortfolio"
logo, blue CTA, glass cards, purple glow, Unsplash photos, metric strip).

## Logo

- **Monogram "EÑ"**: navy tile, white letters, and a mint **tilde**. The ñ is
  the one letter that makes the name Spanish and Dominican; no generic dev
  logo can carry it. Drawn as SVG paths (no font dependency), so the same mark
  works as favicon (`public/favicon.svg`), Apple touch icon
  (`public/apple-touch-icon.png`, 180px, generated from the SVG) and inline
  (`src/components/Logo.astro`).
- **Wordmark**: "Ernesto Núñez" in the brand face at the wide display width.
- On navy fields the tile inverts (white tile, navy letters, teal tilde).

## Color

Restrained palette with navy as the committed field color. The navy and teal
come from Ernesto's CV, so the site and the PDF read as one identity.
Components only use the semantic tokens below (`src/styles/global.css`);
raw hex values live in that file alone.

### Light (default)

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--bg` | `#F4F6F4` | Page ground: cool neutral, faintly toward teal (not cream) | — |
| `--bg-raised` | `#FFFFFF` | Bands, panels, the form | — |
| `--text` | `#0E2235` | Navy ink | 14.9:1 on bg, 16.2:1 on raised |
| `--text-muted` | `#46576A` | Secondary text | 6.8:1 on bg, 7.4:1 on raised |
| `--accent` | `#0A7466` | Teal: hover, focus ring, company names | 5.2:1 on bg, 5.7:1 on raised |
| `--accent-2` | `#5FD0BC` | Mint: decorative underline highlight only | — |
| `--line` / `--line-strong` | `#CFD8DC` / `#7D8D9A` | Hairlines / input borders | 3.4:1 (non-text) |
| `--field` | `#0E2235` | Navy field: covers, stack card, contact, footer, CTAs | — |
| `--field-raised` | `#163049` | Raised on navy (cover nodes) | — |
| `--on-field-muted` | `#A9B9C8` | Secondary text on navy | 8.0:1 on field, 6.7:1 on raised |
| `--on-field-accent` | `#5FD0BC` | Mint on navy: buttons, spine, first-layer nodes | 8.6:1 on field |
| `--placeholder` | `#62717F` | Input placeholders | 5.0:1 on white |

### Dark

The scene is evening reading, or a visitor whose OS is set to dark. Dark is
not an inversion: the page sinks to a deeper navy than the brand field, so
the navy blocks (covers, stack card, contact) still read as raised objects,
and mint takes over from teal as the accent because teal is too dark to
carry text on navy.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--bg` | `#0B1826` | Page ground, deeper than the brand navy | — |
| `--bg-raised` | `#102235` | Bands, the form panel | — |
| `--text` | `#E6EDF2` | Body text | 15.1:1 on bg, 13.6:1 on raised |
| `--text-muted` | `#A2B2C1` | Secondary text | 8.3:1 on bg, 7.4:1 on raised |
| `--accent` | `#5FD0BC` | Mint: hover, focus ring, company names | 9.6:1 on bg, 8.6:1 on raised |
| `--accent-2` | `#2F9E8C` | Decorative underline highlight only | — |
| `--line` / `--line-strong` | `#23394E` / `#6A8196` | Hairlines / input borders | 4.4:1 on bg (non-text) |
| `--rule` | `#8FA3B5` | Heavy ledger rules (navy in light) | 6.9:1 on bg |
| `--field` | `#14304A` | Navy field, lifted above the page; 1px white/8% edge | — |
| `--field-raised` | `#1D3B59` | Raised on field | — |
| `--on-field-muted` | `#A9B9C8` | Secondary text on field | 6.7:1 on field, 5.7:1 on raised |
| `--on-field-accent` | `#5FD0BC` | Mint on field | 7.2:1 on field, 6.2:1 on raised |
| `--btn-bg` / `--btn-fg` | `#5FD0BC` / `#0B1826` | Primary button | 9.6:1 |
| `--placeholder` | `#8496A8` | Input placeholders | 5.9:1 on input bg |
| `--danger` | `#FF8F80` | Form errors | 8.1:1 on input bg |

- Logo in dark: light tile `#E6EDF2`, navy letters, teal tilde (4.8:1 on the tile).
- Segmented controls: muted labels on the track are 6.1:1 in light and 6.9:1 in
  dark; the selected label on its thumb is 16.2:1 in light and 9.8:1 in dark.
- Photos are unchanged in both themes. The focus ring is teal in light and mint
  in dark, and always mint on navy fields.

### How the theme is chosen

- The default is **System**, which follows `prefers-color-scheme` and keeps
  following it live. The visitor can pick Light, System or Dark; the choice is
  stored in `localStorage` (`theme`).
- An inline script in `<head>` (Layout.astro) sets `data-theme` and
  `data-theme-pref` on `<html>` before first paint, so there is no flash of
  the wrong theme. It re-applies on every ClientRouter navigation
  (`astro:before-swap`) and also updates `<meta name="theme-color">`.
- Without JavaScript the CSS falls back to `prefers-color-scheme`, and the
  theme control is hidden with `visibility` (no layout shift).
- Switching themes cross-fades through a view transition (200ms) where
  supported, and switches instantly under reduced motion.

## Preferences control

Language and theme are one cluster, drawn as the same pill **segmented
control**, so they read as a pair: `ES | EN` and `☀ | ▭ | ☾` in the
header, and "Español | English" and "Claro / Sistema / Oscuro" (with
labels) in the mobile menu.
- **Language:** both options are always visible, and the current one carries
  the raised thumb plus `aria-current="true"`. Each option is a real link to
  the same page in that locale (`hreflang`/`lang` set), so it works without
  JS and keeps the visitor on the page they were reading. This replaces the
  single boxed "EN" button, which showed the language you were *not* in.
- **Theme:** three toggle buttons (`aria-pressed`) with one thumb that slides
  between them (220ms ease-out). The thumb's position comes from
  `html[data-theme-pref]`, so it's already correct on first paint.

## Type

**Archivo** (Omnibus-Type, SIL Open Font License), one variable file with
weight (100–900) and width (62–125%) axes, self-hosted at
`public/fonts/archivo-latin-var.woff2` (90 KB, Latin subset, includes ñ, á,
é, ú, —). It's preloaded and has a metric-matched fallback to limit layout
shift.

- **Two widths only:** display `--stretch-display: 118%` (name, page
  titles, statement headings, cover fields) and heading
  `--stretch-heading: 110%` (h2/h3). Body text uses normal width. The
  polish audit found seven widths in use (100–118%) and folded them into
  these.
- **Four weights only:** 400 body, 600 UI/labels, 700 headings, 800
  display. The audit found 550, 650 and 750 in use as well.
- Body is 17px / 1.6. Small text is 15px / 1.55 (`--lh-small`).
- Sentence case everywhere (no all-caps labels), `text-wrap: balance` on
  headings, tabular numerals for dates.
- A `.statement` class for the big closing headings (contact, about closing,
  project title): 36–60px, 800, display width.

Scale: 13 / 15 / 17 / 20 / fluid 22–28 / fluid 30–46 / fluid 36–60 /
display fluid 44–96px.

## Space and layout

- 4px base scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (`--s-1` … `--s-10`).
- Sections use a fluid `--section` of 64–96px. It was 64–128px, which put
  256px of air between consecutive bands on desktop.
- Two rhythm tokens: `--head-gap` (16px, heading → intro) and `--block-gap`
  (48px, section head → content). These are now the same on every page; the
  audit measured 16/24/32/48 before.
- Gutters are fluid at 16–48px, and the content max width is 76rem.
- Asymmetric 4/7 and 7/4 splits on desktop (heading column, content
  column), single column below 960px. The desktop header (links +
  preferences + contact) starts at 960px; below that the menu is used.
- Radius: 6px on controls, 12px on covers and panels, pills for segmented
  controls.

## Motion

One curve family and four durations (`global.css`):

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Everything that enters or responds |
| `--dur-press` | 140ms | `:active` scale (buttons 0.97, segments 0.94) |
| `--dur-fast` | 160ms | Color and border hovers |
| `--dur-base` | 220ms | Underline draws, thumb slide, menu open, icon morph |
| `--dur-slow` | 320ms | Cover "exploded view" on card hover |
| `--dur-enter` | 700ms | The hero portrait wipe |

- **First load ("the stack, drawn"):** the name and lead paint immediately
  (they are the LCP candidates and never wait on animation). Around them:
  the portrait wipes up, the core-stack card wipes in from the left, its
  spine draws down, its layers arrive in turn, the ledger rules under the
  hero draw left to right, and the availability dot pulses three times then
  stops. Role, buttons and links rise 8px in a 60–200ms stagger. It is all
  CSS, finishes in about 1.2s, runs without JS, and is off under reduced
  motion.
- **Hover vocabulary:** links that go somewhere (nav, card titles,
  previous/next project) draw an underline in from the left. Inline arrows
  nudge 3px toward where they point. Project covers "explode" their layers
  sideways. All of these are limited to pointer devices.
- **State:** the menu's three bars fold into an X, the panel drops in 8px
  over 220ms and closes instantly, and the theme thumb slides.
- **Page transitions:** the root cross-fade is off, so the header and
  footer stay still. Only `<main>` changes: the old page fades out in 120ms,
  then the new one rises 6px over 280ms (`src/lib/page-transition.ts`).
  Shared elements (portrait, project cover and title) morph between card and
  detail page.
- `prefers-reduced-motion` drops all movement; the content is the same.

## Copy rules

- Facts come only from the CV (`public/assets/…pdf`) or the existing project
  texts: 8+ years (since Feb 2018), current role at Thryv, industries
  (payments, healthcare, finance, insurance, public sector), languages.
- No invented metrics, clients or testimonials. The old "30+ projects / 100%
  commitment" strip was removed for that reason.
- Every string exists in both `es` and `en` (`src/i18n/ui.ts`).
