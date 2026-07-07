export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

const technologies: { name: string; slug?: string }[] = [
  { name: "Python", slug: "python" },
  { name: "TypeScript", slug: "typescript" },
  { name: "JavaScript", slug: "javascript" },
  { name: "React", slug: "react" },
  { name: "Redux Toolkit", slug: "redux" },
  { name: "Vue", slug: "vuedotjs" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "MongoDB", slug: "mongodb" },
  { name: "Redis", slug: "redis" },
  { name: "Docker", slug: "docker" },
  { name: "Figma", slug: "figma" },
  { name: "Git", slug: "git" },
  { name: "GitHub", slug: "github" },
  { name: "Linux", slug: "linux" },
  { name: "REST APIs" },
  { name: "SSH" },
  { name: "SQL" },
];

const softSkills = [
  "Stakeholder communication",
  "De-escalating technical incidents",
  "Translating technical issues for non-technical audiences",
  "Cross-functional collaboration",
  "Customer relationship management",
  "Requirements gathering",
];

const integrationPlatforms = [
  "ServiceNow",
  "Halo ITSM",
  "Freshservice",
  "CrowdStrike",
  "Infoblox",
  "Jira Assets",
  "Splunk",
];

const enterpriseBrands = [
  "Red Bull",
  "FedEx",
  "Ingersoll Rand",
  "ASFINAG",
  "BMW",
  "Caesars Entertainment",
  "Intel",
  "NVDIA",
  "AT&T",
  "Allegro",
];

const experiences = [
  {
    title: "Software Engineer, Integrations",
    company_name: "Armis → ServiceNow",
    date: "Nov 2024 — Present",
    url: "https://www.armis.com",
    lead: true,
    points: [
      "Design and build the Python integrations connecting Armis to enterprise ITSM and security platforms — ServiceNow, Halo ITSM, Freshservice, CrowdStrike, Infoblox, and more — engineering the bidirectional pipelines that sync assets, alerts, and records between systems in production.",
      "Own integrations end to end: reverse-engineering third-party REST APIs, modeling the data mappings and transforms between systems, and building resilient push/pull sync logic — pagination, rate-limit handling, retries, idempotent writes — that holds up at enterprise data volumes.",
      "Translate customer requirements into bespoke integration logic — custom field mappings, filtering, and workflow rules — partnering directly with enterprise security and IT-operations teams to deploy and support their environments.",
      "Built a template-driven code-generation system on Claude Code (CLAUDE.md configuration + custom slash commands) that scaffolds new adapters, standardizing patterns and eliminating boilerplate across the integration catalog.",
    ],
  },
  {
    title: "Full Stack Engineer",
    company_name: "PLAN0 AI",
    date: "Oct 2023 — Oct 2024",
    points: [
      "Owned design and delivery of the company's cloud platform end to end — client-facing products, backend services, and the AWS infrastructure beneath them — modernizing legacy digital experiences to move the business forward.",
      "Engineered event-driven data-processing pipelines on AWS, orchestrating Lambda functions, ONNX inference models, and SQS queues into a resilient workflow that streamlined data throughput and improved system performance and reliability.",
      "Built and integrated the platform's service APIs, composing multiple AWS services and ML models into cohesive, secure end-to-end data flows.",
      "Established CI/CD pipelines and deployment automation across frontend and backend, lifting deployment efficiency ~30% and materially cutting operational cost.",
    ],
  },
  {
    title: "Full Stack Web Developer",
    company_name: "GetQuorum",
    date: "Sep 2021 – Aug 2022",
    url: "https://www.getquorum.com",
    points: [
      "Designed and built new internal REST API endpoints, cutting data processing time by 30%.",
      "Built a responsive frontend for a new virtual-meeting platform, improving user engagement by 40% and cutting load times by 32%.",
    ],
  },
  {
    title: "Junior Web Developer",
    company_name: "Socast",
    date: "June 2021 – Aug 2021",
    url: "https://www.socastdigital.com",
    points: [
      "Spearheaded new platform features, contributing to design and architectural decisions that increased user engagement by 35%.",
      "Developed custom WordPress themes, widgets, and shortcodes, reducing page load times by 20% and improving SEO.",
    ],
  },
];

const projects = [
  {
    name: "Finn's Stays",
    problem:
      "Travelers needed a single place to search, book, and manage property rentals across providers without juggling multiple sites.",
    architecture:
      "Next.js frontend with a MongoDB-backed booking system and a Tailwind CSS UI, deployed on Vercel.",
    outcome:
      "A working end-to-end booking flow — search, reservation, and management.",
    tags: [{ name: "nextjs" }, { name: "mongodb" }, { name: "tailwind" }],
    source_code_link: "https://finn-stay.vercel.app/",
  },
  {
    name: "Finn's Music",
    problem:
      "Wanted to explore building a full audio-streaming experience — library browsing, playback, and personalized recommendations — from scratch.",
    architecture:
      "Next.js app backed by PostgreSQL, with a recommendation layer driven by listening history.",
    outcome:
      "A functional streaming interface covering playback, library management, and recommendations.",
    tags: [{ name: "nextjs" }, { name: "postgresql" }, { name: "tailwind" }],
    source_code_link: "https://finn-spotify.vercel.app",
  },
  {
    name: "Colorify",
    problem:
      "Designers needed a fast way to pull a usable color palette from a company's brand without manually sampling a logo.",
    architecture:
      "Next.js frontend calling the OpenAI API to infer brand colors from a company name, with axios handling requests.",
    outcome:
      "A simple tool that returns copyable hex codes for a brand's palette in one request.",
    tags: [{ name: "nextjs" }, { name: "openai" }, { name: "axios" }],
    source_code_link: "https://finn-colorify.vercel.app/",
  },
  {
    name: "Finn's Movies",
    problem:
      "Streaming's growth left a gap for a focused space to review and discuss recently watched movies and shows.",
    architecture:
      "PHP-based hub for reviews and commentary, styled with vanilla CSS/HTML for a lightweight, fast-loading community site.",
    outcome: "A working community review hub for movie and TV discussion.",
    tags: [{ name: "php" }, { name: "css" }, { name: "html" }],
    source_code_link: "https://raynorelgie.com/MovieCrunchers/",
  },
];

export {
  technologies,
  softSkills,
  experiences,
  projects,
  integrationPlatforms,
  enterpriseBrands,
};
