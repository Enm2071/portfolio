# Brand: Ernesto Nuñez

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
- **Wordmark**: "Ernesto Nuñez" in the brand face at the wide display width.
- On navy fields the tile inverts (white tile, navy letters, teal tilde).

## Color

Restrained palette with navy as the committed field color. The navy and teal
come from Ernesto's CV, so the site and the PDF read as one identity.

| Token | Hex | Role |
|---|---|---|
| `--ink` | `#0E2235` | Text on light; solid brand fields (project covers, contact, footer, buttons) |
| `--ink-2` | `#163049` | Raised surface on navy (cover nodes) |
| `--paper` | `#F4F6F4` | Page ground: cool neutral, faintly toward teal (not cream) |
| `--surface` | `#FFFFFF` | Reading bands, the form |
| `--muted` | `#46576A` | Secondary text on light (6.8:1 on paper) |
| `--line` | `#CFD8DC` | Hairlines |
| `--line-strong` | `#7D8D9A` | Input borders (3.4:1 on white) |
| `--teal` | `#0A7466` | Accent on light: hover, focus ring, company names (5.2:1 on paper) |
| `--mint` | `#5FD0BC` | Accent on navy: buttons, tilde, diagram spine (8.6:1 on navy) |
| `--mist` | `#A9B9C8` | Secondary text on navy (8:1) |

Every text pairing meets WCAG AA; ratios were computed, not eyeballed.
Light theme only, chosen for the daytime reading scene above.

## Type

**Archivo** (Omnibus-Type, SIL Open Font License), one variable file with
weight (100–900) and width (62–125%) axes, self-hosted at
`public/fonts/archivo-latin-var.woff2` (90 KB, Latin subset, includes ñ, á,
é, —). It's preloaded and has a metric-matched fallback to limit layout
shift.

- Display: Archivo at 112–118% width, weight 700–800, tight tracking
  (−0.02 to −0.035em). Wide grotesque reads as engineered and sturdy, and
  is fully legible (unlike the old pixel font, which broke words such as
  "Develop-er").
- Body: Archivo at normal width, 400, 17px / 1.6.
- One family, two widths: one font request, character from the width axis.
- Sentence case everywhere (no all-caps labels), `text-wrap: balance` on
  headings, tabular numerals for dates.

Scale: 13 / 15 / 17 / 20 / fluid 22–28 / fluid 30–46 / fluid 36–60 /
display fluid 44–96px.

## Space and layout

- 4px base scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (`--s-1` … `--s-10`).
- Sections use a fluid `--section` (64–128px); gutters are fluid at 16–48px; content max width is 76rem.
- Asymmetric 4/7 and 7/4 splits on desktop (heading column, content
  column). Single column, mobile first, below 960px.
- Radius: 6px on controls, 12px on covers and panels. Elevation is used once,
  on the form panel.

## Motion

- One authored moment: the hero portrait reveals with a `clip-path` wipe on
  load (CSS only).
- One signature interaction: hovering a project card "explodes" the cover's
  layers sideways, like an exploded view (pointer devices only).
- Buttons press to `scale(0.97)`; custom ease-out curves; durations under
  300ms.
- Nothing depends on JavaScript to be visible. The old scroll reveals are
  gone. `prefers-reduced-motion` disables all of the above.

## Copy rules

- Facts come only from the CV (`public/assets/…pdf`) or the existing project
  texts: 8+ years (since Feb 2018), current role at Thryv, industries
  (payments, healthcare, finance, insurance, public sector), languages.
- No invented metrics, clients or testimonials. The old "30+ projects / 100%
  commitment" strip was removed for that reason.
- Every string exists in both `es` and `en` (`src/i18n/ui.ts`).
