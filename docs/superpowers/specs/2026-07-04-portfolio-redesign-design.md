# Portfolio Redesign — Design Spec

Date: 2026-07-04
Status: Approved pending final user review

## Goal

Full visual and content redesign of the Next.js portfolio (deployed at https://finnh.vercel.app/), moving from the current dark-purple "JS Mastery" 3D template to a gold/black/white documentation-minimalist design, styled after `a.html` (a Claude-made mockup used purely as a visual/structural reference — its copy is not final content). Real content is updated to reflect Finn's current professional identity, which has shifted from general full-stack development to systems/integrations engineering.

## Content narrative

Finn currently works as an adapter/integration developer at Armis (a ServiceNow company), building Python integrations connecting Armis to external ITSM/security platforms (ServiceNow, Halo ITSM, Freshservice, CrowdStrike, Infoblox, and others). This is now his primary professional identity and leads the site's narrative. His earlier roles (Socast, GetQuorum — full-stack React/Vue/Node work) and four personal full-stack projects (Finn's Stays, Finn's Music, Colorify, Finn's Movies) remain on the site as secondary/earlier-career content, showing range.

**Confidentiality:** Armis and ServiceNow (as Armis's parent) may be named directly. Specific end-customer names (e.g. enterprise clients) and coworker names are **not** published — described generically by industry/scale instead (e.g. "enterprise security/ITSM deployments"). This constraint applies to all copy written for Experience and any Armis-related case study content.

## Visual system

### Color tokens

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#0c0c0d` | `#ffffff` |
| `--surface` | `#17171a` | `#f7f5f0` |
| `--line` | `#262626` | `#e5e2da` |
| `--text` | `#f2efe7` (warm ivory) | `#14130f` (near-black ink) |
| `--muted` | `#8a877d` | `#6b6860` |
| `--gold` (accent) | `#c9a04e` | `#8a6a1e` (deepened for AA text contrast on white) |
| `--gold-dim` (subtle borders) | `#6b5626` | `#d9c48c` |

Single accent color (gold), used consistently across both themes. No secondary accent colors.

### Typography

- **Display (headlines):** Newsreader (serif, italic used for in-line emphasis of the same family). Deliberately replaces `a.html`'s Fraunces, which is flagged by the installed `design-taste-frontend` ("tasteskill") skill as one of the two most overused AI-default display serifs. Newsreader keeps the editorial register without reading as templated.
- **Body:** IBM Plex Sans (kept from `a.html`).
- **Mono / labels:** IBM Plex Mono, used for nav wordmark, eyebrows, case-study labels, tags, and the About-section terminal mock.
- Fonts loaded via `next/font/google` (replacing the current Nunito + manual `<link>` approach in `layout.tsx`).

### Signature mark

One thin-line, single-continuous-stroke serpent/dragon mark, refined from the sketch in `a.html` so it reads clearly as a dragon rather than an abstract squiggle. Used exactly twice: as the nav wordmark icon, and echoed (smaller/mirrored) in the footer. Not used anywhere else in the page body — it's a signature, not a recurring content motif.

### Metatron's Cube motif

`a.html`'s hero graphic is actually a wireframe cube/hypercube net (vertices of a cube), not true Metatron's Cube. This redesign builds the real (simplified) geometry — center point + inner hexagon + outer hexagon, thin gold connecting lines — since the brief specifically asked for Metatron's Cube. Used as:
- Faint animated background in the hero.
- The section-divider line motif (between major sections).
- The loading-state animation (lines draw themselves on via stroke-dasharray, replacing the current spinner/3D loader).
- A thin connective line motif between Work case-study cards.

## Content & information architecture

**Nav** — dragon-mark icon + name, links (About / Experience / Work / Contact), theme toggle.

**Hero** — eyebrow (`adapter developer · Armis, a ServiceNow company`), headline in the "quiet infrastructure that lets enterprise systems talk to each other" register (now literally accurate, not aspirational), subtext, faint animated Metatron's Cube background, scroll cue.

**About** — Claude Code CLI terminal mock (chosen over an IDE-file-view alternative): a black terminal pane with macOS traffic-light dots, titled `claude — about.finn`, gold `>` prompt. Animates in as a typewriter sequence, e.g. a `whoami`-style command whose output narrates Finn's identity and background, plus a second command revealing focus-area tags (e.g. `ls ./stack` style output listing Python / System Integrations / ITSM & Security Platforms / Full-Stack Web / Claude Code). This is the section's entire content — no separate plain bio paragraph or icon service-cards. Purpose: anchor Finn as a Claude Code power user, tying to his real work architecting a template-based adapter code-generation system on Claude Code (CLAUDE.md configuration, custom slash commands) at Armis.

**Experience** — compact case-study-lite entries (not the `react-vertical-timeline-component` library), reverse chronological:
- **Armis** (lead entry, most detail): Python integration adapters connecting Armis to ServiceNow, Halo ITSM, Freshservice, CrowdStrike, Infoblox — customers described generically, no names.
- **GetQuorum**, **Socast** below, shorter entries, same visual rhythm (thin connecting line with a small node dot per entry, echoing the Metatron motif style).

**Work** — the four real personal projects (Finn's Stays, Finn's Music, Colorify, Finn's Movies) as full `a.html`-style case studies: eyebrow label (`case study — 01` etc.), title, three-column problem/architecture/outcome grid, tags. Hover state is a border-color shift only (no tilt/3D gimmick — `react-parallax-tilt` is removed).

**Tech** — one wrapped row of mono pill tags (real stack: JS/TS, React, Vue, Node, Python, PostgreSQL, MongoDB, Redis, Docker, Figma, etc.), no icons, no 3D balls.

**Contact** — single restrained column: short CTA line, email/social links, simplified underline-style form (keeps existing EmailJS integration and react-hot-toast feedback, restyled). No second graphic/visual asset here — visual "boldness" is spent on the hero, loader, and dividers, not duplicated in Contact.

**Footer** — dragon-mark echoed (smaller/mirrored), location line, theme toggle.

## Dark / light mode

- CSS custom properties + a `data-theme` attribute on `<html>`.
- Default to system preference (`prefers-color-scheme`) on first load; manual toggle overrides and persists via `next-themes` (new dependency — avoids hand-rolling flash-of-wrong-theme handling).
- Toggle is a custom thin-line gold pill switch, not a generic sun/moon icon.
- Tailwind config gets `darkMode: 'class'` (or the equivalent selector strategy compatible with `next-themes`).

## Motion

Two libraries, split by job:
- **GSAP** (`gsap` + `@gsap/react`'s `useGSAP` hook + `ScrollTrigger`) — for scroll-driven/scrubbed moments specifically: the Metatron's Cube line-draw in the hero, and any pin/scrub behavior on the section-divider motif. All usage is client-only, scoped via `useGSAP`, with cleanup via context revert (per the installed `gsap-react` / `gsap-scrolltrigger` skills).
- **framer-motion** (already a dependency, kept) — for everything state-driven: entrance fades/staggers (reusing and restyling the existing `fadeIn`/`textVariant` utils in `utils/motion.ts`), hover/border transitions on cards, the theme-toggle crossfade, and the About terminal's typewriter reveal.

## Dependency changes

**Remove:** `three`, `@react-three/fiber`, `@react-three/drei`, `maath` (+ `maath.d.ts`), `react-parallax-tilt`, `react-vertical-timeline-component` (+ its imported stylesheet). Also remove the now-unused canvas components (`Computers`, `Earth`, `Ball`, `Stars`, `Loader`) and `ExperienceCard`'s current timeline-library usage.

**Add:** `gsap`, `@gsap/react`, `next-themes`.

**Keep:** `framer-motion`, `@emailjs/browser`, `react-hot-toast`, `tailwindcss`.

## Out of scope

- No changes to the EmailJS backend/service configuration itself, only the form's visual presentation.
- No new pages/routes — this is a single-page redesign, structure unchanged at the routing level.
- No SEO/metadata overhaul beyond what naturally follows from the new title/description (current `layout.tsx` metadata may need a copy update to match the new narrative, but this isn't a distinct workstream).
- No CMS or content-authoring system — content stays hardcoded in `constants/index.ts` equivalents.

## Risks / open considerations

- Newsreader + IBM Plex Sans + IBM Plex Mono is a three-family pairing; needs a real visual pass (not just a spec description) to confirm it doesn't feel busy — will be checked during implementation/build, not assumed correct up front.
- The simplified Metatron's Cube geometry needs to stay "simplified" per the original brief — full sacred-geometry Metatron's Cube (all 78 connecting lines between 13 circles) is visually dense; the implementation should thin this down (fewer connecting lines) to stay legible as a background/divider element rather than becoming visual noise.
- Removing `react-vertical-timeline-component` means `ExperienceCard.tsx` needs a rewrite, not just a restyle.
