"use client";

import { useEffect, useState } from "react";

/**
 * Decides whether to run the WebGL cinematic. Returns `false` during SSR and
 * first paint (so the server-rendered, accessible static hero is what ships),
 * then flips to `true` after mount only when the device can actually handle
 * and should show the effect:
 *
 *   - WebGL context is obtainable
 *   - the visitor hasn't asked for reduced motion
 *
 * The cinematic runs on phones too (the camera framing is responsive), so the
 * only opt-outs are reduced-motion and missing WebGL.
 *
 * Anything false → the static beat stack scrolls normally, nothing breaks.
 */
export function useEnhancement(): boolean {
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    // WebGL capability probe on a throwaway canvas
    let ok = false;
    try {
      const canvas = document.createElement("canvas");
      ok = !!(
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
      );
    } catch {
      ok = false;
    }
    if (ok) setEnhanced(true);
  }, []);

  return enhanced;
}
