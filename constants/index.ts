// Set your Upwork profile URL here; the "Hire me on Upwork" button shows once it's filled.
export const UPWORK_URL = "";

export const profile = {
  name: "Finn Huynh",
  headline: "AI Automation & Integration Engineer · Problem solver at heart",
  tagline:
    "I connect the systems your business already runs on, and put AI to work between them.",
  bio: "Technical Expert at ServiceNow, on the Armis integrations team. I build the Python pipelines that sync assets, alerts and tickets between enterprise platforms for global brands, and I use LLM agents to ship them faster. Before integrations, I spent years as a full stack developer building web apps, APIs and databases.",
  location: "Toronto, Canada",
  languages: [
    { name: "English", flag: "/flags/ca.svg" },
    { name: "Vietnamese", flag: "/flags/vn.svg" },
  ],
  email: "finnhuynhtech@gmail.com",
  links: [
    {
      label: "GitHub",
      href: "https://github.com/trachuynh2014",
      icon: "/icons/github.svg",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/finn-huynh/",
      icon: "/icons/linkedin.png",
    },
  ],
};

export const stats = [
  { value: "5+", label: "years shipping software" },
  { value: "2+", label: "years freelancing and contracting" },
  { value: "9", label: "enterprise platforms integrated" },
  { value: "28", label: "global brands served" },
  { value: "18", label: "skills earned on ServiceNow" },
];

export const pains = [
  "You need a forward deployed engineer: deeply technical, fluent in your business goals, and able to work inside your team.",
  "Your team moves data between tools by hand every week, and it should sync on its own.",
  "You want AI inside a real workflow, with its failure points mapped before launch.",
  "A vendor API is undocumented, rate limited or flaky, and the integration still has to work.",
  "You need a web app built end to end: frontend, backend, database and deployment.",
  "You need a clean API for your product, or an SDK so other developers can adopt it.",
  "You need one person who can explain the plan to engineers and executives alike.",
];

export const security = {
  lead: "I work in cyber security. Security isn't a feature I add at the end. It's the default in everything I build.",
  why: "In the AI era it matters more than ever. Agents read untrusted text, call real APIs and touch real data, so one weak spot can leak customer data or trigger actions nobody approved.",
  practices: [
    {
      icon: "filter",
      title: "Untrusted input stays data",
      body: "Emails, documents and user text never become instructions to the model, which shuts down prompt injection.",
    },
    {
      icon: "key",
      title: "Least privilege",
      body: "Every agent and integration gets only the access it needs, with keys kept server side.",
    },
    {
      icon: "eyeoff",
      title: "Private by design",
      body: "Sensitive data is minimized, masked where possible and never sent to a tool that doesn't need it.",
    },
    {
      icon: "checklist",
      title: "Guardrails you can audit",
      body: "Rate limits, spend caps, human approval for risky actions and a log of everything the AI did.",
    },
  ],
} as const;

export const services = [
  {
    title: "AI automation & agents",
    body: "LLM agents and prompt pipelines wired into your real data, with failure modes mapped and guardrails in place before launch.",
    tools: ["Claude", "LLMs", "Prompt engineering", "Python"],
  },
  {
    title: "API & platform integrations",
    body: "Bidirectional syncs between ITSM, security and SaaS tools. Pagination, rate limits, retries and idempotent writes handled.",
    tools: ["REST APIs", "Webhooks", "Python", "ServiceNow"],
  },
  {
    title: "Solution architecture",
    body: "Requirements turned into a system design you can build on: data mappings, workflows, privacy and risk called out up front.",
    tools: ["Requirements analysis", "Data privacy", "AWS"],
  },
  {
    title: "Technical consulting",
    body: "Process reviews, AI readiness assessments and clear technical presentations for teams deciding what to automate next.",
    tools: ["Process improvement", "AI risk", "Workshops"],
  },
  {
    title: "Full stack web apps",
    body: "Production web apps from database to UI: responsive frontends, solid backends and data models that hold up as you grow.",
    tools: ["React", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    title: "APIs & SDKs",
    body: "Well designed REST APIs with auth, versioning and docs, plus client SDKs that make your API easy to adopt.",
    tools: ["REST APIs", "TypeScript", "Python", "OpenAPI"],
  },
];

export const workSteps = [
  {
    title: "Understand the problem first",
    body: "I learn your use case and the real pain point before any work starts.",
  },
  {
    title: "Agree on scope",
    body: "We agree on what gets built, and what doesn't, before any code is written.",
  },
  {
    title: "Build in the open",
    body: "You see progress as it happens, with regular demos and no surprises.",
  },
  {
    title: "Hand over with docs",
    body: "You get the code plus clear docs, so your team can run it without me.",
  },
  {
    title: "Respect the timeline",
    body: "Dates I commit to are dates I hit. If something changes, you hear it early.",
  },
  {
    title: "Reply in hours, not days",
    body: "Questions get answers the same day, so your project never stalls waiting on me.",
  },
  {
    title: "Problem solver at heart",
    body: "If something is new to me, I research it until I'm the expert. I'm comfortable with uncertainty, and the finished work speaks for itself.",
  },
];

export const skillGroups = [
  {
    title: "AI",
    items: [
      "Agentic AI failure mode analysis",
      "AI risk management",
      "Large language models",
      "Prompt engineering",
      "Innovative problem solving for AI",
      "Strategic & conceptual AI expertise",
      "AI literacy",
      "AI augmented work",
    ],
  },
  {
    title: "Engineering",
    items: [
      "Platform integration",
      "Solution architecture",
      "Data privacy",
      "Agile development methods",
    ],
  },
  {
    title: "Consulting",
    items: [
      "Technical consulting",
      "Technical presentations",
      "Business requirements analysis",
      "Business process improvement",
      "Analytical thinking",
      "Critical thinking",
    ],
  },
];

// Level Up Words case study. Every figure is from the live site or the repo's own measurements
// (calibration note in levelupwords-site/src/check-engine.js). Add user/revenue numbers only when real.
export const caseStudy = {
  name: "Level Up Words",
  url: "https://levelupwords.com/",
  instagram: "https://www.instagram.com/levelup_words/",
  logo: "/logos/levelupwords.png",
  tagline: "An AI essay checker for IELTS Writing Task 2, built and run solo.",
  stats: [
    { value: "0.89", label: "correlation with examiner band scores" },
    { value: "39", label: "examiner scored essays used to calibrate it" },
    { value: "US$0.42", label: "per essay check, first check free" },
    { value: "11k", label: "Instagram followers in 1 month, grown solo" },
  ],
  blocks: [
    {
      title: "Problem",
      body: "IELTS candidates write practice essays but can't tell which mistakes cost them marks, and a human tutor for every essay is expensive.",
    },
    {
      title: "What I built",
      body: "A checker that gives an estimated band for each of the four official criteria, quotes every mistake with its fix and the rule behind it, then spots repeated mistake types and turns them into practice.",
    },
    {
      title: "How it stays reliable",
      body: "I measured the model against examiner scored essays and corrected its bias, which cut the average error from 0.92 to 0.64 of a band. Essays are treated as data, never instructions, and a daily AI spend cap plus rate limits keep costs safe.",
    },
    {
      title: "How it found users",
      body: "I grew the Instagram account from 0 to 11k followers in one month, solo, by automating content creation so new posts ship every day without a team.",
    },
  ],
  tools: ["Claude API", "Cloudflare Workers", "D1", "Stripe", "Resend"],
};

export const stack = [
  { name: "Python", icon: "python" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Docker", icon: "docker" },
  { name: "GitHub Actions", icon: "githubactions" },
  { name: "Claude Code", icon: "claude" },
  { name: "Splunk", icon: "splunk" },
  { name: "Jira", icon: "jira" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Vue", icon: "vuedotjs" },
  { name: "Redux", icon: "redux" },
  { name: "Redis", icon: "redis" },
  { name: "AWS", icon: "aws" },
  { name: "Cloudflare", icon: "cloudflare" },
  { name: "Stripe", icon: "stripe" },
  { name: "Resend", icon: "resend" },
  { name: "Git", icon: "git" },
  { name: "Linux", icon: "linux" },
  { name: "Figma", icon: "figma" },
  { name: "REST APIs", icon: "openapi" },
];

const integrationPlatforms = [
  { name: "Armis Centrix", logo: "/logos/armis.png" },
  { name: "ServiceNow", logo: "/logos/servicenow.png" },
  { name: "Halo ITSM", logo: "/logos/haloitsm.png" },
  { name: "Freshservice", logo: "/logos/freshservice.png" },
  { name: "CrowdStrike", logo: "/logos/crowdstrike.png" },
  { name: "Infoblox", logo: "/logos/infoblox.png" },
  { name: "Jira Assets", logo: "/logos/jira.svg" },
  { name: "Splunk", logo: "/logos/splunk.svg" },
  { name: "Snowflake", logo: "/logos/snowflake.svg" },
];

const enterpriseBrands = [
  { name: "NVIDIA", logo: "/logos/nvidia.svg" },
  { name: "BMW", logo: "/logos/bmw.svg" },
  { name: "Boeing", logo: "/logos/boeing.svg" },
  { name: "PayPal", logo: "/logos/paypal.svg" },
  { name: "Intel", logo: "/logos/intel.svg" },
  { name: "AT&T", logo: "/logos/atandt.svg" },
  { name: "FedEx", logo: "/logos/fedex.svg" },
  { name: "United Airlines", logo: "/logos/unitedairlines.svg" },
  { name: "Delta Air Lines", logo: "/logos/delta.svg" },
  { name: "Costco", logo: "/logos/costco.svg" },
  { name: "Red Bull", logo: "/logos/redbull.svg" },
  { name: "Abbott", logo: "/logos/abbott.svg" },
  { name: "Mondelēz", logo: "/logos/mondelez.svg" },
  { name: "Equinix", logo: "/logos/equinix.svg" },
  { name: "Brookfield", logo: "/logos/brookfield.svg" },
  { name: "Penguin Random House", logo: "/logos/penguinrandomhouse.svg" },
  { name: "Alcon", logo: "/logos/alcon.svg" },
  { name: "Ecolab", logo: "/logos/ecolab.svg" },
  { name: "Centene", logo: "/logos/centene.svg" },
  { name: "Cencora", logo: "/logos/cencora.png" },
  { name: "Elanco", logo: "/logos/elanco.svg" },
  { name: "Adient", logo: "/logos/adient.svg" },
  { name: "Ingersoll Rand", logo: "/logos/ingersollrand.svg" },
  { name: "Caesars Entertainment", logo: "/logos/caesars.png" },
  { name: "ASFINAG", logo: "/logos/asfinag.svg" },
  { name: "Allegro", logo: "/logos/allegro.svg" },
  { name: "USZ", logo: "/logos/usz.svg" },
  { name: "Allied REIT", logo: "/logos/alliedreit.png" },
];

const experiences: {
  title: string;
  company_name: string;
  logo: string;
  date: string;
  url?: string;
  lead?: boolean;
  points: string[];
}[] = [
  {
    title: "Software Engineer, Integrations",
    company_name: "Armis → ServiceNow",
    logo: "/logos/armis.png",
    date: "Nov 2024 to Present",
    url: "https://www.armis.com",
    lead: true,
    points: [
      "Build the Python integrations that connect Armis to ServiceNow, Halo ITSM, Freshservice, CrowdStrike, Infoblox and more, syncing assets, alerts and records in production.",
      "Work directly with enterprise customers to turn their requirements into field mappings and workflow rules that fit how their teams actually work.",
    ],
  },
  {
    title: "Full Stack Engineer",
    company_name: "PLAN0 AI",
    logo: "/logos/plan0.png",
    url: "https://plan0.ai/",
    date: "Oct 2023 to Oct 2024",
    points: [
      "Owned the cloud platform end to end: client products, backend services and the AWS infrastructure under them.",
      "Built event driven pipelines on AWS (Lambda, SQS, ONNX models) and CI/CD that made deployments about 30% more efficient.",
    ],
  },
  {
    title: "Full Stack Web Developer",
    company_name: "GetQuorum",
    logo: "/logos/getquorum.svg",
    date: "Sep 2021 to Aug 2022",
    url: "https://www.getquorum.com",
    points: [
      "Built internal REST APIs that cut data processing time by 30%, and a virtual meeting frontend that loads 32% faster.",
    ],
  },
  {
    title: "Junior Web Developer",
    company_name: "Socast",
    logo: "/logos/socast.png",
    date: "June 2021 to Aug 2021",
    url: "https://www.socastdigital.com",
    points: [
      "Shipped platform features and custom WordPress themes that lifted engagement by 35% and cut page load times by 20%.",
    ],
  },
];

export { experiences, integrationPlatforms, enterpriseBrands };
