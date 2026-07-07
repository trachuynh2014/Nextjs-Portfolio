// Ambient declaration for side-effect CSS imports (e.g. `import "./globals.css"`).
// Needed because `moduleResolution: "bundler"` in tsconfig is stricter than the
// old `node` resolution and Next.js does not ship a global `*.css` module type.
declare module "*.css";
