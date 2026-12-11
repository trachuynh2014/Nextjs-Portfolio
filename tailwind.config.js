/** @type {import('tailwindcss').Config} */
module.exports = {
  // hover: utilities only apply on devices with a real pointer (no sticky hover after taps)
  future: { hoverOnlyWhenSupported: true },
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        soft: "var(--soft)",
        line: "var(--line)",
        ink: "var(--text)",
        muted: "var(--muted)",
        gold: "var(--gold)",
        live: "var(--live)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      screens: {
        xs: "450px",
      },
    },
  },
  plugins: [],
};
