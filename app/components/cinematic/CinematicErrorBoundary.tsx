"use client";

import { Component, ReactNode } from "react";

interface Props {
  fallback: ReactNode;
  children: ReactNode;
}

/**
 * The WebGL cinematic is decorative and heavier than the rest of the site —
 * on some devices (low-end mobile, restricted WebGL) it can throw during
 * render. Without a boundary, that error propagates to the root `error.tsx`
 * and takes the whole page down ("Something went wrong"). This isolates it:
 * if the cinematic throws, we silently render the static hero instead, so the
 * site still loads everywhere.
 */
export default class CinematicErrorBoundary extends Component<
  Props,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    // decorative layer — log and degrade, don't surface to the user
    console.error("Cinematic hero failed; using static fallback:", error);
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
