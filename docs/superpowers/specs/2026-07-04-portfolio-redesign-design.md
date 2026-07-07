# Portfolio Redesign — Design Spec

Date: 2026-07-04
Status: Approved (revised after review — see git history for the prior draft)

## Goal

Full visual and content redesign of the Next.js portfolio (deployed at https://finnh.vercel.app/), moving from the current dark-purple "JS Mastery" 3D template to a gold/black/white documentation-minimalist design, styled after `a.html` (a Claude-made mockup used purely as a visual/structural reference — its copy is not final content). Real content is updated to reflect Finn's current professional identity, which has shifted from general full-stack development to systems/integrations engineering.

## Content narrative

Finn currently works as an adapter/integration developer at Armis (a ServiceNow company), building Python integrations connecting Armis to external ITSM/security platforms (ServiceNow, Halo ITSM, Freshservice, CrowdStrike, Infoblox, and others). This is now his primary professional identity and leads the site's narrative. His earlier roles (Socast, GetQuorum — full-stack React/Vue/Node work) and four personal full-stack projects (Finn's Stays, Finn's Music, Colorify, Finn's Movies) remain on the site as secondary/earlier-career content, showing range.

**Confidentiality:** Armis and ServiceNow (as Armis's parent) may be named directly, and so may the specific integration platforms (ServiceNow, Halo ITSM, Freshservice, CrowdStrike, Infoblox) — confirmed with Finn as not confidential (publicly documented on Armis's own integrations/marketplace pages). Specific end-customer names (e.g. enterprise clients) and coworker names are **not** published — described generically by industry/scale instead (e.g. "enterprise security/ITSM deployments"). This constraint applies to all copy written for Experience and any Armis-related case study content.

## Visual system

### Color tokens

| Token                         | Dark                   | Light                                              |
| ----------------------------- | ---------------------- | -------------------------------------------------- |
| `--bg`                        | `#0c0c0d`              | `#ffffff`                                          |
| `--surface`                   | `#17171a`              | `#f7f5f0`                                          |
| `--line`                      | `#262626`              | `#e5e2da`                                          |
| `--text`                      | `#f2efe7` (warm ivory) | `#14130f` (near-black ink)                         |
| `--muted`                     | `#8a877d`              | `#6b6860`                                          |
| `--gold` (accent)             | `#c9a04e`              | `#8a6a1e` (deepened for AA text contrast on white) |
| `--gold-dim` (subtle borders) | `#6b5626`              | `#d9c48c`                                          |

Single accent color (gold), used consistently across both themes. No secondary accent colors.

**Contrast note:** `--gold` passes AA for normal text in light mode (5.05:1 on `--bg`, 4.63:1 on `--surface`). `--gold-dim` is **decorative only** — on light mode it's 1.72:1 against white, well under the 3:1 minimum for UI-component boundaries. It may be used for divider lines, faint motif strokes, and card hover borders that already have a redundant cue (e.g. accompanying text/icon change) — it must never be the _sole_ indicator of an interactive boundary. Functional boundaries (form input underlines, the theme-toggle outline) use `--gold` or `--text`/`--muted`, not `--gold-dim`.

### Typography

- **Display (headlines):** Newsreader (serif, italic used for in-line emphasis of the same family). Deliberately replaces `a.html`'s Fraunces, which is flagged by the installed `design-taste-frontend` ("tasteskill") skill as one of the two most overused AI-default display serifs. Newsreader keeps the editorial register without reading as templated.
- **Body:** IBM Plex Sans (kept from `a.html`).
- **Mono / labels:** IBM Plex Mono, used for nav wordmark, eyebrows, case-study labels, tags, and the About-section terminal mock.
- Fonts loaded via `next/font/google` (replacing the current Nunito + manual `<link>` approach in `layout.tsx`).

### Signature mark

One thin-line, single-continuous-stroke serpent/dragon mark, refined from the sketch in `a.html` so it reads clearly as a dragon rather than an abstract squiggle. Used exactly twice: as the nav wordmark icon, and echoed (smaller/mirrored) in the footer. Not used anywhere else in the page body — it's a signature, not a recurring content motif.

### Metatron's Cube motif

`a.html`'s hero graphic is actually a wireframe cube/hypercube net (vertices of a cube), not true Metatron's Cube. This redesign builds the real (simplified) geometry — center point + inner hexagon + outer hexagon, thin gold connecting lines — since the brief specifically asked for Metatron's Cube. Used in exactly the three placements the original brief asked for (background texture, loading states, connector lines) — no more:

- Faint animated background in the hero.
- The loading-state animation, **if a loading state ends up being needed at all** — see Risks below.
- A bare hairline connective line between Work case-study cards — a single thin stroke with small corner node dots, not a dense node web.

No separate section-divider usage: an earlier draft of this spec added a fourth placement (a divider motif between major sections) that was never part of the original brief. Cut, to keep the motif at three placements instead of drifting into a running theme.

## Content & information architecture

**Nav** — dragon-mark icon + name, links (About / Experience / Work / Contact), a resume/CV link (most recruiter traffic wants this within one click — missing from the current site and from earlier drafts of this spec), theme toggle.

**Hero** — eyebrow (`Software Developer · Armis, a ServiceNow company`), headline in the "quiet infrastructure that lets enterprise systems talk to each other" register (now literally accurate, not aspirational), subtext, faint animated Metatron's Cube background, scroll cue.

**About** — Claude Code CLI terminal mock (chosen over an IDE-file-view alternative): a black terminal pane with macOS traffic-light dots, titled `claude — about.finn`, gold `>` prompt. Animates in as a typewriter sequence, e.g. a `whoami`-style command whose output narrates Finn's identity and background, plus a second command revealing focus-area tags (e.g. `ls ./stack` style output listing Python / System Integrations / ITSM & Security Platforms / Full-Stack Web / Claude Code). This is the section's entire content — no separate plain bio paragraph or icon service-cards. Purpose: anchor Finn as a Claude Code power user, tying to his real work architecting a template-based adapter code-generation system on Claude Code (CLAUDE.md configuration, custom slash commands) at Armis. The hero and Experience/Work sections already carry the "what Finn builds" narrative in plain terms, so About is free to be tool-flavored without leaving that story untold.

**About — accessibility and skim requirements (non-negotiable, not a nice-to-have):**

- The bio and tag text must exist as real, immediately-present text in the DOM — the typewriter effect is a visual reveal layered over already-present content (e.g. a CSS/clip or opacity-based reveal), never characters injected progressively into the DOM. Screen readers and crawlers must not have to wait on or parse an animation to get the content.
- Under `prefers-reduced-motion`, the terminal renders fully instantly — no typewriter delay.
- A recruiter skimming for 10 seconds should not be blocked on an animation to read the bio; if the chosen animation timing can't guarantee the full text is legible within roughly a second or two, shorten the animation rather than the content.

**Experience** — compact case-study-lite entries (not the `react-vertical-timeline-component` library), reverse chronological:

- **Armis** (lead entry, most detail): Python integration adapters connecting Armis to ServiceNow, Halo ITSM, Freshservice, CrowdStrike, Infoblox — customers described generically, no names.
- **GetQuorum**, **Socast** below, shorter entries, same visual rhythm (thin connecting line with a small node dot per entry, echoing the Metatron motif style).

**Work** — the four real personal projects (Finn's Stays, Finn's Music, Colorify, Finn's Movies) as full `a.html`-style case studies: eyebrow label (`case study — 01` etc.), title, three-column problem/architecture/outcome grid, tags. Hover state is a border-color shift only (no tilt/3D gimmick — `react-parallax-tilt` is removed).

**Tech** — one wrapped row of mono pill tags (real stack: JS/TS, React, Vue, Node, Python, PostgreSQL, MongoDB, Redis, Docker, Figma, etc.), no icons, no 3D balls.

**Contact** — single restrained column: short CTA line, email/social links, simplified underline-style form (keeps existing EmailJS integration and react-hot-toast feedback, restyled). No second graphic/visual asset here — visual "boldness" is spent on the hero (and the loader, if one ends up being built), not duplicated in Contact.

**Footer** — dragon-mark echoed (smaller/mirrored), location line, theme toggle.

## Dark / light mode

- CSS custom properties + a `data-theme` attribute on `<html>`.
- Default to system preference (`prefers-color-scheme`) on first load; manual toggle overrides and persists via `next-themes` (new dependency — avoids hand-rolling flash-of-wrong-theme handling).
- Toggle is a custom thin-line gold pill switch, not a generic sun/moon icon.
- Tailwind config gets `darkMode: 'class'` (or the equivalent selector strategy compatible with `next-themes`).

## Motion

Two libraries, split by job:

- **GSAP** (`gsap` + `@gsap/react`'s `useGSAP` hook + `ScrollTrigger`) — for scroll-driven/scrubbed moments specifically: the Metatron's Cube line-draw in the hero. All usage is client-only, scoped via `useGSAP`, with cleanup via context revert (per the installed `gsap-react` / `gsap-scrolltrigger` skills).
- **framer-motion** (already a dependency, kept) — for everything state-driven: entrance fades/staggers (reusing and restyling the existing `fadeIn`/`textVariant` utils in `utils/motion.ts`), hover/border transitions on cards, the theme-toggle crossfade, and the About terminal's typewriter reveal.

**Mobile fallback (required, not optional):** a scroll-scrubbed animation tied to a large SVG can jank on mid-range phones. Below a defined breakpoint (or under `prefers-reduced-motion`), the hero Metatron's Cube renders as a static SVG or a simple CSS fade-in on load — no ScrollTrigger scrub. State this in the component from the start rather than discovering the jank during/after build.

## Dependency changes

**Remove:** `three`, `@react-three/fiber`, `@react-three/drei`, `maath` (+ `maath.d.ts`), `react-parallax-tilt`, `react-vertical-timeline-component` (+ its imported stylesheet). Also remove the now-unused canvas components (`Computers`, `Earth`, `Ball`, `Stars`, `Loader`) and `ExperienceCard`'s current timeline-library usage.

**Add:** `gsap`, `@gsap/react`, `next-themes`.

**Keep:** `framer-motion`, `@emailjs/browser`, `react-hot-toast`, `tailwindcss`.

## In scope but easy to miss

- **Resume/CV link** in the nav (see Content & information architecture above) — not on the current site at all.
- **Open Graph / social preview image**: `layout.tsx` currently has only a bare `title`/`description` in its metadata, no `og:image`. A new preview image matching the new visual identity (not the old purple 3D look) is needed, plus `og:title`, `og:description`, and a Twitter card, since the current metadata predates this redesign entirely.

## Out of scope

- No changes to the EmailJS backend/service configuration itself, only the form's visual presentation.
- No new pages/routes — this is a single-page redesign, structure unchanged at the routing level.
- No CMS or content-authoring system — content stays hardcoded in `constants/index.ts` equivalents.

## Risks / open considerations

- Newsreader + IBM Plex Sans + IBM Plex Mono is a three-family pairing; needs a real visual pass (not just a spec description) to confirm it doesn't feel busy — will be checked during implementation/build, not assumed correct up front.
- The simplified Metatron's Cube geometry needs to stay "simplified" per the original brief — full sacred-geometry Metatron's Cube (all 78 connecting lines between 13 circles) is visually dense; the implementation should thin this down (fewer connecting lines) to stay legible as a background element rather than becoming visual noise.
- Removing `react-vertical-timeline-component` means `ExperienceCard.tsx` needs a rewrite, not just a restyle.
- **Loading state is conditional, not assumed:** once the 3D dependencies are gone, this page likely has very little to load. Measure actual load time first (fonts, images); only build a dedicated loading animation (using the Metatron motif) if there's a real gap to fill (rough threshold ~300–500ms). Don't build a loader as decoration for a state that barely exists.
