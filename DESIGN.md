## Overview

Finn Huynh's portfolio is a **documentation-minimalist** engineering site — the visual language of a well-kept technical spec, not a marketing page. The base atmosphere is a **dual-theme canvas**: near-black warm ivory in dark mode (`{colors.bg}` — #0c0c0d) and pure white with warm-ink text in light mode. Unlike single-theme brand sites, both themes are first-class and driven by the same token set; the visitor toggles between them and the whole page follows.

Brand voltage comes from a **single gold accent** (`{colors.gold}` — #c9a04e dark / #8a6a1e light). Gold is warm and metallic, deliberately not the AI-purple or electric-blue that most developer portfolios reach for. It appears on eyebrows, links, the case-study labels, the theme toggle, and the thin-line infrastructure motifs (network mesh, circuit traces) — and nowhere as a filled hero button or gradient. The restraint is the point: gold reads as a hairline and a highlight, never a wash.

Typography is editorial-technical: a **serif display** (Newsreader) at weight 480–500 with tight leading for headlines, paired with **IBM Plex Sans** body and **IBM Plex Mono** for every label, eyebrow, tag, and the terminal mock. The serif/mono contrast is the personality — it reads as a systems engineer who writes clearly.

The system has three surface layers:

1. **Canvas** (`{colors.bg}`) — the default page floor, theme-aware.
2. **Surface cards** (`{colors.surface}`) — case-study cards, feature surfaces, one step off the canvas.
3. **Fixed-dark terminal** (`#0c0c0d`, never inverts) — the About-section Claude Code mock. This is the one surface that stays dark in both themes, the way a real terminal does. It is the site's single "product chrome" moment.

Behind everything sits a faint **technical grid** (graph-paper lines, fixed to the viewport), with per-section **infrastructure motifs** (network topology, PCB circuit traces) above it. The connective-infrastructure narrative is expressed literally in the texture — and the site opens on a WebGL **digital-brainstorm** cinematic (gold binary particles resolving to the name) before releasing into the calm documented body.

**Key Characteristics:**

- Dual light/dark theme from one CSS-variable token set, switched via `next-themes` (`.dark` class on `<html>`). Both themes are designed, not one derived from the other.
- Single gold accent (`{colors.gold}`), contrast-checked for AA, used as hairline/highlight — never as a filled CTA or gradient.
- Newsreader serif display (weight 480–500, italic for in-line emphasis) paired with IBM Plex Sans body and IBM Plex Mono labels — all public Google fonts, no licensed-font gaps.
- A fixed-dark **Claude Code terminal mock** as the About section — the site's signature "show the work" surface, and a deliberate signal of Claude Code fluency.
- Three technical motif families: the **NodeMesh** (network topology graph), the **CircuitTrace** (PCB routing texture), and a fixed **technical grid** — used as faint per-section backgrounds — plus the hero's **WebGL digital-brainstorm** (a gold binary-particle field, fallback-first).
- One **dragon signature mark** — a single-stroke serpent — used exactly twice (nav wordmark, footer echo) and nowhere else.
- Flat elevation, hairline borders (`{colors.line}`), blueprint-style corner-bracket registration marks on the terminal and case-study cards. Depth comes from surface contrast, not shadow.
- Section rhythm via the `.padding` utility (px 24/64, py 40/64), content capped at `max-w-7xl` (1280px).

## Colors

The palette is defined once as CSS custom properties and re-mapped per theme. Every hex below lists **dark / light**.

### Brand & Accent

- **Gold / Accent** (`{colors.gold}` — #c9a04e / #8a6a1e): The single brand color. Eyebrows, inline links, case-study labels, the active theme toggle, motif strokes at full presence. Light-mode value is deepened to #8a6a1e so it passes WCAG AA for normal text on white (≈5:1). The most-recognized element of the site after the dragon mark.
- **Gold Dim** (`{colors.gold-dim}` — #6b5626 / #d9c48c): **Decorative only.** Faint motif strokes, card hover borders, corner brackets, the scroll-cue outline. It does **not** meet the 3:1 UI-component minimum in light mode (≈1.7:1 on white), so it is never the sole indicator of an interactive boundary — always paired with a redundant cue (text, an arrow, a color shift).

### Surface

- **Canvas / Background** (`{colors.bg}` — #0c0c0d / #ffffff): The default page floor. Warm near-black in dark, pure white in light.
- **Surface** (`{colors.surface}` — #17171a / #f7f5f0): Case-study cards and feature surfaces. One step off the canvas; light-mode surface carries a warm cream tint rather than cool gray.
- **Terminal surface** (`#0c0c0d`, fixed): The About terminal mock. Hard-coded dark in both themes — the one surface that never inverts. Its own text is `#f2efe7` and its prompt is `#c9a04e`.
- **Line / Hairline** (`{colors.line}` — #262626 / #e5e2da): The 1px border tone on all cards, dividers, nav underline, and the vertical experience rail.
- **Grid Line** (`{colors.grid-line}` / `{colors.grid-line-strong}` — translucent ivory in dark, translucent ink in light): The two-tier fixed background grid — a fine 24px lattice with a stronger 120px lattice over it.

### Text

- **Text / Ink** (`{colors.text}` — #f2efe7 / #14130f): All headlines and primary text. Warm ivory in dark, warm near-black in light — never pure #fff or #000.
- **Muted** (`{colors.muted}` — #a19d92 / #57534a): Body paragraphs, sub-labels, captions, eyebrow secondary text. Both values are tuned to ≈7:1 contrast so body copy stays legible, not faint.
- **On Gold** (#ffffff / #0c0c0d): Text on the rare gold-filled surface (theme toggle knob, the "View project" pill on hover).

### Semantic

The site has no dashboards or forms with validation, so semantic status colors are intentionally absent. The contact form was removed in favor of direct links; toast/error states are out of scope. If a future feature needs status, derive it from gold (success = gold check) rather than introducing green/red and breaking the single-accent rule.

## Typography

### Font Family

The system runs **Newsreader** as the serif display face for headlines, **IBM Plex Sans** as the body/UI sans, and **IBM Plex Mono** for labels, eyebrows, tags, nav wordmark, and the terminal mock. All three are loaded via `next/font/google` and exposed as CSS variables (`--font-display`, `--font-body`, `--font-mono`). There are **no licensed-font gaps** — every face is public.

The display/body/mono split is the voice:

- Newsreader serif (weight 480–500, italic for emphasis) → h1, section headings, project names, resume header
- IBM Plex Sans (weight 400–500) → body paragraphs, sub-text
- IBM Plex Mono (weight 400–500) → eyebrows, section sub-labels, tags, case-study labels, nav, terminal, footer

### Hierarchy

| Token                            | Size (resp.)              | Weight | Line Height | Tracking | Use                                                     |
| -------------------------------- | ------------------------- | ------ | ----------- | -------- | ------------------------------------------------------- |
| `{typography.hero}`              | 34 → 46 → 54px            | 500    | 1.1         | normal   | Homepage h1 — Newsreader, with italic emphasis span     |
| `{typography.section-head}`      | 26 → 30 → 36 → 44px       | 480    | 1.08        | normal   | Section headings ("Overview.", "Work.") — Newsreader    |
| `{typography.project-title}`     | 24 → 28px                 | 500    | 1.15        | normal   | Case-study project names — Newsreader                   |
| `{typography.brand-marquee}`     | 26px                      | 500    | 1.2         | normal   | Enterprise-brand marquee items — Newsreader             |
| `{typography.body-lg}`           | 16 → 17px                 | 400    | 1.7         | normal   | Hero subtext, section intros — IBM Plex Sans            |
| `{typography.body}`              | 14.5 → 16px               | 400    | 1.6         | normal   | Case-study body, contact copy — IBM Plex Sans           |
| `{typography.eyebrow}`           | 12 → 13px                 | 400    | 1.4         | 0.04em   | Section eyebrows, hero `// …` label — Mono, gold, upper |
| `{typography.label}`             | 12px                      | 500    | 1.4         | 0.06em   | Sub-group labels ("Technical", "Problem") — Mono, upper |
| `{typography.tag}`               | 12 → 13px                 | 400    | 1.4         | normal   | Skill tags, project tags — Mono                         |
| `{typography.mono-body}`         | 13 → 14px                 | 400    | 1.6         | normal   | Terminal text, platform marquee — Mono                  |
| `{typography.nav}`               | 13 → 15px                 | 400    | 1.4         | 0.02em   | Nav links + wordmark — Mono                             |

### Principles

Display headlines use Newsreader at weight 480–500 — substantial but never bold-heavy. In-line emphasis is done with **italic of the same face** (the hero's "…talk to *each other*"), never by swapping to a second font. The serif is what keeps the site from reading like every other mono-only developer template.

Every structural/labelling element is **mono, uppercase, gold or muted** — eyebrows, section sub-labels, tags. This is the "documentation" texture: the mono labels are the schematic annotations around the serif prose.

Body stays IBM Plex Sans at 400, muted color, generous 1.6–1.7 line-height. Never justify; never drop below the muted contrast floor.

## Layout

### Spacing System

- **Base unit:** 4px (Tailwind scale).
- **Section padding:** the `.padding` utility — `px-6 sm:px-16`, `py-10 sm:py-16`. Applied by the `Container` HOC to every section.
- **Container:** `max-w-7xl` (1280px) centered, `mx-auto`, `relative` (so per-section motif backgrounds can absolutely-position against it).
- **Common internal rhythm:** heading → `mt-4` intro → `mt-10`/`mt-16` content block; card padding `p-8 sm:p-10`; inter-card gap `gap-8`.

### Grid & Container

- **Cinematic hero (act one):** a `height: N×100vh` scroll section with a `sticky top-0 h-screen` pinned viewport; a pinned WebGL canvas plus five absolutely-stacked, cross-faded beat blocks. Fallback path is normal document flow instead.
- **Case-study grid:** each card's problem/architecture/outcome is `grid sm:grid-cols-3 gap-7`, collapsing to one column on mobile.
- **Experience:** single column, left-bordered rail (`border-l`) with node dots, capped `max-w-2xl`.

### Whitespace Philosophy

The site breathes like a spec sheet: generous vertical space between sections, hairline dividers rather than boxes, and a single measured column of prose per section (`max-w-2xl` for reading text). The density is low on purpose — the geometry motifs fill negative space without adding content noise.

## Elevation & Depth

| Level               | Treatment                                              | Use                                                     |
| ------------------- | ------------------------------------------------------ | ------------------------------------------------------- |
| Flat                | No border, no shadow                                   | Body sections, tag rows, marquees                       |
| Hairline            | 1px `{colors.line}` border                             | Case-study cards, terminal, contact channel rows, nav   |
| Hairline + hover    | Border shifts to `{colors.gold-dim}` on hover          | Case-study cards, skill tags                            |
| Terminal shadow     | `0 20px 60px -25px rgba(0,0,0,0.5)`                     | The About terminal mock only                            |
| Corner brackets     | Four L-shaped `{colors.gold-dim}` marks in the corners | Terminal + case-study cards — blueprint registration    |

The elevation philosophy is **surface-and-hairline first, shadow almost never**. The only real shadow on the page is under the terminal, which reads as a floating device. Depth otherwise comes from the theme surface contrast and the corner-bracket "this is a technical artifact" framing.

### Decorative Depth

- **Digital brainstorm** (`DigitalBrainstorm`): the hero's WebGL thesis visual — a three.js additive-gold particle field (binary `0`/`1` glyphs + a point cloud) that morphs between beat targets and resolves to **FINN HUYNH**. Enhancement-only, on a forced-dark stage; see the Hero component section. The one place WebGL is used.
- **Technical grid** (`.tech-grid`): a fixed, pointer-events-none, `z-index:-1` graph-paper background — a 24px fine lattice with a 120px stronger lattice, both theme-aware translucent.
- **Node mesh** (`NodeMesh`): a network-topology graph — a ringed hub node, seven circular peers, two square "server" nodes, solid links plus dashed failover links, and in-flight packet dots. Sits faint behind the Experience section. Drawn from real infrastructure diagrams, not sacred geometry — the motif family is the backend engineer's own world.
- **Circuit trace** (`CircuitTrace`): a PCB texture — an IC footprint with pin stubs, traces routed at 45° bends, solder pads and vias. Faint behind About and Contact.
- **Corner brackets** (`CornerBrackets`): blueprint registration marks.
- **Motif connector** (`MotifConnector`): a data-bus hairline — a square–chevron–square signal tap between case-study cards.
- All motifs render at 0.10–0.14 opacity in gold, `pointer-events-none`, hidden on small screens where they'd crowd.

## Shapes

### Border Radius Scale

| Token            | Value    | Use                                                      |
| ---------------- | -------- | -------------------------------------------------------- |
| `{rounded.md}`   | 6px      | Case-study cards, mobile nav sheet                       |
| `{rounded.lg}`   | 8px      | The terminal mock                                        |
| `{rounded.2xl}`  | 16px     | Scroll-cue capsule                                       |
| `{rounded.pill}` | 9999px   | Skill/project tags, "View project" pill, theme toggle, node dots |

Interactive pills and tags are fully rounded; content cards are softly rounded (6px); the terminal is 8px. The scale is shallow and consistent — no card mixes radii.

### Marks & Illustration

The site uses **no photography** and no stock illustration. Its visual assets are all hand-built inline SVG in the same thin-line gold language:

- **DragonMark** — the single-stroke serpent signature. Nav wordmark + footer echo only.
- **NodeMesh**, **CircuitTrace**, **MotifGlyph** (terminal / commit / graph / stack / chip / signal — one devops glyph per section eyebrow), **MotifConnector**, **CornerBrackets**.
- The one exception to "all SVG" is the hero's **`DigitalBrainstorm`** — a WebGL/three.js gold particle field (still the same gold-on-dark language), used only in act one and always fallback-gated.
- The **OG image** (`opengraph-image.tsx`) is generated at build time in the dark palette — gold eyebrow, ivory serif headline on #0c0c0d.

## Components

### Navigation

**`navbar`** — Fixed top bar, `py-6`, `bg-bg/90` with `backdrop-blur-sm` and a `{colors.line}` bottom border. Left: `DragonMark` (gold) + "Finn Huynh" wordmark in mono. Right: nav links (About / Experience / Work / Contact), a Resume link, and the `theme-toggle`. Below `sm` it collapses to a mono "menu"/"close" button opening a `{colors.surface}` sheet.

**`theme-toggle`** — A gold-outlined pill (`h-6 w-12 rounded-full border-gold`) with a gold knob that slides and shows "D"/"N". Driven by `next-themes`; mounts guarded to avoid hydration mismatch. This replaces the generic sun/moon icon.

### Hero (cinematic)

**`CinematicHero`** — The opening act. **Fallback-first:** the DOM content of all
five beats is always rendered and accessible; WebGL is a visual enhancement
layered on top only when the device qualifies (`useEnhancement`: WebGL present,
motion allowed, not a small touch device). SSR and first paint emit the static
version, so nothing depends on the shader.

- **Enhanced path (`CinematicScroll`)** — a `sticky`-pinned, scroll-scrubbed
  full-screen stage on a forced-dark `#08080a` ground. A GSAP `ScrollTrigger`
  (scrub) reads scroll `progress` 0→1 and (a) drives the particle morph via a
  shared `progressRef`, (b) cross-fades the five beat text blocks. On load, the
  particles play a time-based brain→**FINN HUYNH** resolve, then scroll morphs
  through name → skills → platforms → clients → contact. A persistent "skip
  intro ↓" anchor jumps to act two; the fixed nav stays functional throughout.
- **`DigitalBrainstorm`** — the three.js layer (dynamic import, `ssr:false`).
  A `ShaderMaterial` `Points` cloud of ~12k additive gold points that `mix()`
  between per-beat target buffers (text sampled to points on an offscreen
  canvas; the opening state is a two-lobe "brain" ellipsoid), plus ~300 ambient
  drifting `0`/`1` glyph sprites from a 2-cell atlas. DPR capped at 2; the RAF
  loop pauses via `IntersectionObserver` when scrolled past; full GPU dispose on
  unmount.
- **Fallback path (`StaticHero`)** — normal document flow, theme-aware: a large
  Newsreader "Finn Huynh" + role, then the skills / platforms / clients as
  centered mono chip rows. All five beats' information survives without WebGL.

### About

**`terminal-card`** — The signature component. A **fixed-dark** (`#0c0c0d`) rounded-lg card with a mac-style traffic-light bar titled `claude — about.finn`, corner brackets, and a soft drop shadow. Content is a mock Claude Code session: a `who_am_i` command with bio output and a `tree ./stack` command rendering the focus areas as a directory tree, closed by a blinking caret. Its output is **syntax-highlighted** with an ANSI-style role palette (gold prompt, coral Claude accent, cyan directories/platforms, green status, dim punctuation) so it reads like a real terminal rather than flat text. The text is **real DOM text**, revealed line-by-line with framer-motion (instant under reduced-motion) — never typed character-by-character, so it stays screen-reader and crawler friendly. A faint `CircuitTrace` sits behind the section.

### Experience

**`experience-rail`** — A single left-bordered (`border-l {colors.line}`) vertical list, `max-w-2xl`. Each entry has a gold node dot on the rail, a Newsreader role title, a gold company link, a mono date, and muted bullet points. The lead (current) entry is marked with a gold "current" eyebrow and slightly larger type. A faint `NodeMesh` topology graph sits behind the section. This replaces the old third-party vertical-timeline library.

### Work

**`case-study-card`** — A `{colors.surface}` card, `rounded-md`, hairline border shifting to `{colors.gold-dim}` on hover, with corner brackets. Header: a gold `case study — NN` label and a right-aligned "View project ↗" gold pill (the explicit link — the title also links). Body: a three-column `Problem / Architecture / Outcome` grid over a hairline divider, then a mono tag row. Cards are separated by a `MotifConnector` hairline.

### Retired: standalone Skills + Ecosystem sections

The old `Tech` (skills) section and `Ecosystem` (platform/brand marquees) were
**absorbed into the cinematic hero** — skills, platforms, and clients are now the
act-one beats (and the fallback hero's chip rows). The `Marquee` component and the
scroll-velocity marquees retired with them. Note the old `Tech` section's
**Customer & communication** soft-skill group is not currently surfaced anywhere;
reintroducing it (e.g. as a lean strip in act two or a contact-beat line) is an
open item.

### Contact

**`contact-channels`** — No form. A hairline-divided list (`divide-y {colors.line}`) of three rows — Email, LinkedIn, GitHub — each a mono label on the left and a gold-on-hover link with a `↗` on the right. A faint `CircuitTrace` sits behind. The EmailJS form, its dependency, and the toast provider were removed with this change.

### Footer

**`footer`** — A hairline-topped row, `max-w-7xl`, with a smaller `DragonMark` echo (the mark's second and final appearance) and a mono location line.

### Resume (separate route)

**`resume-page`** (`/resume`) — A print-optimized document reusing the same `constants` data. On-screen it follows the site theme; a `@media print` block forces a light, black-on-white layout regardless of the visitor's theme (dark backgrounds waste ink). A "Download PDF" button triggers `window.print()`. Header, summary, experience, skills, and selected-project sections, capped `max-w-3xl`.

## Do's and Don'ts

### Do

- Keep both themes first-class. Every new color must be a token defined in **both** `:root` and `.dark`, never a one-off hex in a component (the fixed-dark terminal is the single documented exception).
- Reserve `{colors.gold}` for accents — eyebrows, links, labels, motif strokes, the toggle. Keep it a hairline/highlight.
- Use Newsreader serif for every heading and italic-of-the-same-face for emphasis. Use mono for every label, eyebrow, and tag.
- Let the technical motifs (NodeMesh, CircuitTrace, technical grid) fill negative space instead of adding content. Keep them faint (≤0.14 opacity), gold, and `pointer-events-none`.
- Frame "artifact" surfaces (terminal, case-study cards) with corner brackets.
- Respect `prefers-reduced-motion` everywhere — the cinematic hero and the terminal reveal have static fallbacks (framer-motion is globally set to `reducedMotion="user"` via `MotionConfig`; the WebGL cinematic never mounts under reduced-motion / no-WebGL / low-power).
- Keep the dragon mark to exactly two placements (nav, footer).

### Don't

- Don't introduce a second accent color. Gold is the only voltage; a green success badge or blue link breaks the system.
- Don't use `{colors.gold-dim}` as the sole signal of an interactive edge — it fails UI-contrast minimums and must always have a redundant cue.
- Don't fill a hero button or paint a gradient in gold. The accent is scarce and flat.
- Don't swap fonts for emphasis — italic the same serif instead of injecting a second family.
- Don't let the infrastructure motifs (NodeMesh, CircuitTrace) gain color fills or grow dense — they're thin-line, single-gold, and faint by design; more detail reads as noise.
- Don't reintroduce shadows as the depth mechanism. Surface contrast + hairlines carry hierarchy; the terminal's shadow is the only one.
- Don't type the terminal character-by-character or hide its text behind animation — the copy must be real, present DOM text.

## Responsive Behavior

### Breakpoints

Tailwind defaults plus a custom `xs` (450px): `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536.

| Name    | Width       | Key Changes                                                                                              |
| ------- | ----------- | ------------------------------------------------------------------------------------------------------- |
| Mobile  | < 640px     | Nav collapses to a mono menu button + surface sheet; small touch devices get the static hero (no WebGL); case-study grid 1-up; per-section motif backgrounds hidden; padding tightens to px-6 / py-10 |
| Tablet  | 640–1024px  | Nav returns to a single row; case-study grid goes 3-up; padding opens to px-16 / py-16                    |
| Desktop | ≥ 1024px    | Cinematic hero runs (WebGL-permitting); all section motifs render                                        |

### Motion & Touch

- The cinematic hero mounts WebGL only when qualified (`useEnhancement`); otherwise the static hero scrolls normally. Under reduced-motion it is always the static hero. It never scroll-jacks — the pin is a `sticky` element and scroll stays native.
- The theme toggle is a 24px-tall pill — visually centered; nav/menu targets clear 44px on mobile.
- Case-study cards keep their three-column grid legible by collapsing to one column rather than shrinking text.

## Iteration Guide

1. Work one component at a time; reference its key (`{component.case-study-card}`, `{component.terminal-card}`).
2. Every color is a token in **both** themes. Never inline a hex except the documented fixed-dark terminal.
3. Gold + ink + surface is the trinity, per theme. Don't add a fourth accent.
4. Headings stay Newsreader; labels stay IBM Plex Mono; body stays IBM Plex Sans. The split is unbreakable.
5. New motion must respect `prefers-reduced-motion` and degrade to a static state.
6. Keep the geometry motifs faint and gold; keep the dragon mark to two placements. The cinematic hero is the only WebGL surface and must stay fallback-first.
7. When in doubt about emphasis: larger Newsreader or italic-same-face before any second color or font.

## Known Gaps

- **Fonts:** all three faces (Newsreader, IBM Plex Sans, IBM Plex Mono) are public Google fonts loaded via `next/font` — there is no licensed-font substitution gap (unlike the Claude.com system this document was adapted from).
- **Semantic status colors** (success/warning/error) are intentionally undefined — the site has no forms or dashboards after the contact form's removal. Any future status UI should derive from gold, not introduce new hues.
- **Tech-stack logos** (Simple Icons) and the **Customer & communication soft-skill group** left with the retired `Tech` section — the tech logos and the soft skills are not currently surfaced. Reintroducing the soft skills somewhere in act two is an open item.
- **Motion timings** (GSAP scrub, particle morph durations, framer-motion stagger) live in the components; they are not yet extracted into named tokens.
- **The cinematic hero is not visually verifiable in the CI/headless screenshot path by default** — it needs real (or ANGLE/swiftshader) WebGL. Tune the shader against a real browser. The `constants` `technologies`/`softSkills` arrays are retained even though not all are rendered, pending the soft-skills reintroduction.
- The **resume route** shares tokens with the marketing surface but adds print-only overrides; those overrides are documented inline in `globals.css` rather than as tokens here.
