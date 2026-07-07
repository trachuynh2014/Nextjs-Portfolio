/**
 * Shared framer-motion variants. One easing curve (a smooth deceleration)
 * and short travel distances everywhere — reveals should read as content
 * "settling into place", not flying in. The old template values (50–100px
 * offsets, springy bounce) are what made scroll reveals feel janky.
 */
const EASE = [0.22, 1, 0.36, 1];

export const textVariant = (delay?: number) => {
  return {
    hidden: {
      y: 14,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: EASE,
        delay: delay,
      },
    },
  };
};

export const fadeIn = (
  direction: string,
  type: string,
  delay: number,
  duration: number
) => {
  return {
    hidden: {
      x: direction === "left" ? 24 : direction === "right" ? -24 : 0,
      y: direction === "up" ? 18 : direction === "down" ? -18 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: "tween",
        delay: delay,
        // Long durations + travel reads as lag; cap so fades stay crisp.
        duration: Math.min(duration, 0.7),
        ease: EASE,
      },
    },
  };
};

export const zoomIn = (delay: number, duration: number) => {
  return {
    hidden: {
      scale: 0.95,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "tween",
        delay: delay,
        duration: duration,
        ease: EASE,
      },
    },
  };
};

export const slideIn = (
  direction: string,
  type: string,
  delay: number,
  duration: number
) => {
  return {
    hidden: {
      x: direction === "left" ? -32 : direction === "right" ? 32 : 0,
      y: direction === "up" ? 32 : direction === "down" ? -32 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: "tween",
        delay: delay,
        duration: duration,
        ease: EASE,
      },
    },
  };
};

export const staggerContainer = (
  staggerChildren?: number,
  delayChildren?: number
) => {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: staggerChildren ?? 0.08,
        delayChildren: delayChildren || 0,
      },
    },
  };
};
