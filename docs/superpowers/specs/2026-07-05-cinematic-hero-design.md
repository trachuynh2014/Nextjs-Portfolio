# Cinematic "Digital Brainstorm" Hero — Design Spec

**Date:** 2026-07-05
**Status:** Approved, ready for implementation

## Goal

Replace the current hero (headline + `IntegrationFlow`) with a two-act opening:
a WebGL "digital brainstorm" cinematic that resolves to **FINN HUYNH**, then a
scroll-scrubbed zoom through five beats, releasing cleanly into the existing
documented site.

## The two acts

**Act one — cinematic (WebGL, pinned + scroll-scrubbed):** a full-screen gold
particle field on near-black. Opens as a brain-shaped cloud of glowing points
with faint energy arcs, threaded with a sparse drift of literal `0`/`1` glyphs
so it reads *digital*. Scroll dollies the camera forward through five beats; the
particle target positions lerp between each:

1. **Name** — brain cloud morphs into the letterforms **FINN HUYNH**;
   subline *Software Developer · ServiceNow (Armis)*.
2. **Skills** — Python · Systems Integration · ITSM & Security Platforms ·
   Claude Code · Full-Stack Web.
3. **Platforms** — ServiceNow · Halo ITSM · Freshservice · CrowdStrike · Infoblox.
4. **Clients** — Red Bull · FedEx · Ingersoll Rand · ASFINAG.
5. **Contact** — a final "let's talk" beat; the field dissolves and the pin releases.

**Act two — documented site (normal scroll, unchanged):** About terminal →
Experience → Works case studies → Contact. The standalone **Skills** (`Tech`)
section and **Ecosystem** marquees retire — their content now lives in act one.
Nav, theme toggle, marks, and everything else stay.

## Architecture — fallback-first

The DOM content of act one is **always present** (accessible, indexable); WebGL
is a visual enhancement layered on top. This avoids the "blank screen if WebGL
fails" trap and satisfies SEO / screen-reader / no-WebGL / reduced-motion needs.

```
CinematicHero (client)
├─ beats: real DOM sections (name, skills, platforms, clients, contact) — the
│         accessible, always-rendered content. Under fallback they scroll
│         normally as a clean gold-on-theme hero stack.
├─ DigitalBrainstorm (client, dynamic import, ssr:false) — the three.js canvas,
│         mounted ONLY when WebGL-capable AND motion is allowed. Fixed behind
│         the beats.
└─ scroll wiring (GSAP ScrollTrigger): when enhanced, pins the container and
          scrubs camera z + particle morph + per-beat text opacity/scale.
          When not enhanced, no pin — beats just flow.
```

### Components / files

- `app/components/cinematic/CinematicHero.tsx` — orchestrator. Renders the beat
  DOM, decides enhancement, wires ScrollTrigger, renders the skip affordance.
- `app/components/cinematic/DigitalBrainstorm.tsx` — the three.js particle system
  in a client-only component. Custom `ShaderMaterial` (GLSL) for glowing gold
  points; exposes an imperative handle so the parent's ScrollTrigger can drive
  `progress` (0→1) which maps to camera dolly + morph target blend.
- `app/components/cinematic/scenes.ts` — the five beats as data (label, items).
- `app/components/cinematic/useEnhancement.ts` — hook returning whether to run
  the cinematic: `true` only if WebGL is available, `prefers-reduced-motion` is
  not set, and the device isn't obviously low-power (coarse pointer + small
  viewport → skip). Defaults to `false` during SSR/first paint, flips on after
  mount so the static version is what SSR emits.

### Morph technique

Each beat has a target position buffer (name letterforms, skill constellation,
etc.), generated on the CPU by sampling text/shapes to points. The shader
receives two position attributes (`aFrom`, `aTo`) and a uniform `uBlend`;
`position = mix(aFrom, aTo, smoothstep(uBlend))`. Advancing a beat swaps
`aFrom←aTo`, sets the next target, and tweens `uBlend` 0→1. Point count is fixed
(e.g. 6–12k) so buffers always align.

Text→points sampling: render each string to an offscreen 2D canvas, read pixels,
and scatter N points across the opaque texels. Deterministic seeding so server
and client (if ever compared) and re-renders are stable.

## Performance & accessibility (mandatory)

- **No SSR for WebGL** — `next/dynamic` with `ssr:false`; nothing three-related
  runs on the server.
- **Reduced-motion / no-WebGL / low-power** → cinematic never mounts; no pin; the
  static beat stack scrolls normally. `MotionConfig reducedMotion="user"` already
  covers framer-motion.
- **Skip affordance** — a persistent "skip intro ↓" control; nav stays fixed and
  functional throughout the pinned section.
- **Cleanup** — dispose geometries/materials/renderer and kill ScrollTriggers on
  unmount (useGSAP scope handles the triggers; the canvas component disposes in
  its effect return). `will-change` only on the pinned layer.
- **DPR cap** — clamp `renderer.setPixelRatio` to ≤2; pause the RAF loop when the
  canvas is scrolled out of view (act two) via an IntersectionObserver.

## Codebase changes

**Add:** `three` + `@types/three` to `package.json`; the four files above.
**Modify:** `app/page.tsx` — swap `Hero` → `CinematicHero`, drop `Tech` and
`Ecosystem` from the section flow.
**Retire:** `Tech.tsx`, `Ecosystem.tsx`, `Marquee.tsx`, `Hero.tsx`,
`IntegrationFlow.tsx` (content absorbed or replaced). `constants` stay — the
cinematic reads `integrationPlatforms` and `enterpriseBrands` from them.
**Docs:** update `DESIGN.md` to document the cinematic hero and the retired
sections after the build.

## Verification

- `tsc --noEmit` clean; production concerns checked via dev server 200 + a clean
  build once (not over a live dev server).
- The **static fallback** is verifiable via headless screenshots (SVG/DOM render
  there). The **WebGL layer is not** — software headless WebGL won't show the
  particles (same limit as the removed DottedSurface). The glow itself is
  eyeballed in a real browser and tuned iteratively with the user.

## Out of scope

- Literal legible falling-digit "Matrix" columns (the `0`/`1` glyphs are a sparse
  ambient accent, not the main form).
- Snap/slideshow scrolling (chosen: smooth scrub).
- Reworking act two's sections beyond removing Tech + Ecosystem.
