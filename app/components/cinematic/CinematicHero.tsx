"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { beats, Beat } from "./scenes";
import { useEnhancement } from "./useEnhancement";
import DigitalBrainstorm from "./DigitalBrainstorm";
import BrandText from "../BrandText";
import CinematicErrorBoundary from "./CinematicErrorBoundary";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* -------------------------------------------------------------------------- */
/* Shared beat body — the accessible content, rendered in both modes.         */
/* -------------------------------------------------------------------------- */

function BeatBody({ beat, dark }: { beat: Beat; dark: boolean }) {
  const titleColor = dark ? "text-[#eef2f0]" : "text-ink";
  const subColor = dark ? "text-[#c7d3ce]" : "text-muted";
  const chip = dark
    ? "border-gold/40 text-gold"
    : "border-gold-dim text-ink";

  return (
    <div className="text-center px-6 max-w-3xl mx-auto">
      <p className="eyebrow">{beat.eyebrow}</p>

      {beat.id === "intro" ? (
        <>
          {/* particles render the name; keep it in the DOM for a11y/SEO */}
          <h1 className="sr-only">Finn Huynh — Software Engineer, Integrations</h1>
          <p
            className={`mt-5 font-display text-[22px] sm:text-[26px] ${subColor}`}
            aria-hidden={dark ? "true" : undefined}
          >
            {beat.sub}
          </p>
        </>
      ) : (
        <h2
          className={`mt-4 font-display font-medium leading-[1.1] text-[30px] sm:text-[42px] ${titleColor}`}
        >
          <BrandText>{beat.title ?? ""}</BrandText>
        </h2>
      )}

      {beat.items && (
        <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
          {beat.items.map((item) => (
            <li
              key={item}
              className={`font-mono text-[13px] sm:text-[14px] border rounded-full px-4 py-1.5 ${chip}`}
            >
              {item}
            </li>
          ))}
        </ul>
      )}

      {beat.id === "contact" && (
        <a
          href="#contact"
          className="inline-block mt-8 font-mono text-[13px] text-[#0b0d0d] bg-servicenow rounded-full px-5 py-2.5 hover:bg-[#9ccbba] transition-colors"
        >
          Get in touch ↗
        </a>
      )}

      {beat.sub && beat.id !== "intro" && (
        <p className={`mt-5 text-[15px] ${subColor}`}>{beat.sub}</p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Fallback: no WebGL / reduced-motion. Normal document flow, theme-aware.     */
/* -------------------------------------------------------------------------- */

function StaticHero() {
  return (
    <section className="relative w-full pt-[150px] pb-24">
      <div className="paddingX max-w-4xl mx-auto text-center">
        <p className="eyebrow">{beats[0].eyebrow}</p>
        <h1 className="mt-4 font-display font-medium leading-[1.05] text-[44px] sm:text-[68px] text-ink">
          Finn Huynh
        </h1>
        <p className="mt-4 font-display text-[20px] sm:text-[24px] text-muted">
          {beats[0].sub}
        </p>
      </div>

      <div className="paddingX max-w-4xl mx-auto mt-16 flex flex-col gap-10">
        {beats
          .filter((b) => b.items)
          .map((beat) => (
            <div key={beat.id} className="text-center">
              <p className="font-mono text-[12px] uppercase tracking-wider text-muted mb-4">
                {beat.title}
              </p>
              <ul className="flex flex-wrap justify-center gap-2.5">
                {beat.items!.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-[13px] text-ink border border-line rounded-full px-4 py-1.5"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Enhanced: pinned canvas + scrubbed beats.                                   */
/* -------------------------------------------------------------------------- */

function CinematicScroll() {
  const rootRef = useRef<HTMLDivElement>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progress = useRef(0);
  const introDone = useRef(false);

  useGSAP(
    () => {
      const N = beats.length;
      const setters = beatRefs.current.map((el) =>
        el
          ? {
              opacity: gsap.quickSetter(el, "opacity"),
              y: gsap.quickSetter(el, "y", "px"),
              scale: gsap.quickSetter(el, "scale"),
            }
          : null
      );

      // intro: first beat's text fades in with the particle name resolve
      beatRefs.current.forEach((el, i) => el && gsap.set(el, { opacity: i === 0 ? 0 : 0 }));
      gsap.to(beatRefs.current[0], {
        opacity: 1,
        duration: 0.9,
        delay: 2.6, // let the brain→name resolve first (INTRO_MS 3.2s)
        onComplete: () => {
          introDone.current = true;
        },
      });

      const paint = (p: number) => {
        const scaled = p * (N - 1);
        setters.forEach((s, i) => {
          if (!s) return;
          if (i === 0 && !introDone.current && p < 0.01) return; // intro owns beat 0
          const d = Math.abs(scaled - i);
          const o = gsap.utils.clamp(0, 1, 1 - d * 1.4);
          s.opacity(o);
          s.y((scaled - i) * -40);
          s.scale(0.96 + o * 0.04);
        });
      };
      paint(0);

      const st = ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          paint(self.progress);
        },
      });

      return () => st.kill();
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="relative"
      style={{ height: `${beats.length * 100}vh` }}
    >
      {/* sticky pin: one viewport that stays put while the section scrolls */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#08080a]">
        <div className="absolute inset-0">
          <DigitalBrainstorm progressRef={progress} />
        </div>

        {beats.map((beat, i) => (
          <div
            key={beat.id}
            ref={(el) => {
              beatRefs.current[i] = el;
            }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none [&_a]:pointer-events-auto"
          >
            <BeatBody beat={beat} dark />
          </div>
        ))}

        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[12px] text-[#c7d3ce] hover:text-gold transition-colors"
        >
          skip intro ↓
        </a>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

export default function CinematicHero() {
  const enhanced = useEnhancement();
  if (!enhanced) return <StaticHero />;
  // if the WebGL cinematic throws while rendering, fall back to the static
  // hero instead of crashing the whole page (root error.tsx)
  return (
    <CinematicErrorBoundary fallback={<StaticHero />}>
      <CinematicScroll />
    </CinematicErrorBoundary>
  );
}
