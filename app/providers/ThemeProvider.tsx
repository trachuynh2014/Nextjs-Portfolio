"use client";

import { MotionConfig } from "framer-motion";

/**
 * The site is dark-only now (the `.dark` class is hard-set on <html> in the
 * layout), so there's no theme switching — this just carries the global
 * reduced-motion config for framer-motion.
 */
const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
};

export default ThemeProvider;
