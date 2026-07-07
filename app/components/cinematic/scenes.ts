import { integrationPlatforms, enterpriseBrands } from "@/constants";

export interface Beat {
  /** stable key + anchor id */
  id: string;
  /** mono eyebrow above the beat */
  eyebrow: string;
  /** the large display line for the beat */
  title?: string;
  /** list items rendered as text under the title (skills/platforms/clients) */
  items?: string[];
  /** subline / supporting copy */
  sub?: string;
}

/**
 * The five cinematic beats — the always-present, accessible DOM content that
 * the scroll cross-fades through. The WebGL layer resolves a brain into
 * "FINN HUYNH" on load and then fades that away; it no longer morphs into
 * per-beat words, so the beats carry the later content on their own.
 */
export const beats: Beat[] = [
  {
    id: "intro",
    eyebrow: "",
    title: "Finn Huynh",
    // sub: "Software Engineer, Integrations · ServiceNow (Armis)",
  },
  {
    id: "Who I Am",
    eyebrow: "",
    title: "Software Engineer, Integrations · ServiceNow (Armis)",
    sub: "(Since 2024)",
  },
  {
    id: "skills",
    eyebrow: "// what I work in",
    title: "Core skills",
    items: [
      "Python",
      "Systems Integration",
      "ITSM & Security Platforms",
      "Data Engineering",
      "Internal Dev Tools",
      "Full-Stack Web",
    ],
  },
  {
    id: "platforms",
    eyebrow: "// systems I connect",
    title: "Platforms",
    items: integrationPlatforms,
  },
  {
    id: "clients",
    eyebrow: "// who it ships to",
    title: "Enterprise clients",
    items: enterpriseBrands,
  },
  {
    id: "contact",
    eyebrow: "// let's talk",
    title: "Let's build the connective layer.",
    sub: "Scroll on for the full story — or reach out.",
  },
];
