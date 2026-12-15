import Image from "next/image";
import ProjectForm from "./ProjectForm";
import CountUp from "./CountUp";
import IntegrationHub from "./IntegrationHub";
import { Icon, type IconName } from "./icons";
import {
  UPWORK_URL,
  profile,
  stats,
  pains,
  services,
  security,
  workSteps,
  skillGroups,
  stack,
  experiences,
  integrationPlatforms,
  enterpriseBrands,
  caseStudy,
} from "@/constants";

const SERVICE_ICONS: IconName[] = [
  "bot",
  "plug",
  "layers",
  "presentation",
  "window",
  "braces",
];
const PAIN_ICONS: IconName[] = ["users", "plug", "shield", "layers", "rocket", "sparkles", "sync"];
const SECTION_ICONS: Record<string, IconName> = {
  security: "shield",
  hire: "target",
  services: "wrench",
  process: "checklist",
  work: "briefcase",
  clients: "building",
  platforms: "network",
  skills: "award",
  projects: "rocket",
  contact: "mail",
};

const Section = ({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section id={id} className="scroll-mt-10">
    <div className="mb-5 flex items-baseline justify-between gap-4">
      <h2 className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight">
        {SECTION_ICONS[id] && (
          <Icon
            name={SECTION_ICONS[id]}
            className="h-6 w-6 shrink-0 text-muted"
          />
        )}
        {title}
      </h2>
      {aside && (
        <span className="text-sm text-muted tabular-nums">{aside}</span>
      )}
    </div>
    {children}
  </section>
);

const Monogram = ({ text }: { text: string }) => (
  <span
    aria-hidden
    className="flex w-10 h-10 shrink-0 items-center justify-center rounded-lg bg-soft text-sm font-semibold"
  >
    {text
      .split(/[^A-Za-z0-9]+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)}
  </span>
);

const Profile = () => (
  <aside className="rise-children lg:sticky lg:top-10 lg:self-start">
    <Image
      src="/avatar.jpg"
      alt="Trac (Finn) Huynh"
      width={256}
      height={256}
      priority
      className="w-24 h-24 rounded-full object-cover outline outline-1 -outline-offset-1 outline-black/10 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.25)] dark:outline-white/10 lg:w-32 lg:h-32"
    />
    <h1 className="mt-6 text-2xl font-semibold tracking-tight lg:text-3xl">
      {profile.name}
    </h1>
    <p className="mt-1 font-medium">
      {profile.headline.split(" · ").map((part) => (
        <span key={part} className="block">
          {part}
        </span>
      ))}
    </p>
    <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#63df4e] bg-[#63df4e]/10 py-1 pl-1 pr-3 text-sm font-medium">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logos/servicenow.png"
        alt=""
        className="h-6 w-6 rounded-full"
      />
      Technical Expert at ServiceNow
    </p>
    <p className="mt-4 [text-wrap:balance] text-lg font-semibold tracking-tight">
      {profile.tagline}
    </p>
    <p className="mt-3 text-sm leading-relaxed text-muted [text-wrap:pretty]">
      {profile.bio}
    </p>

    <p className="mt-5 flex items-center gap-2 text-sm">
      <span className="relative flex w-2 h-2">
        <span className="pulse-ring absolute inline-flex w-full h-full rounded-full bg-live" />
        <span className="relative inline-flex w-2 h-2 rounded-full bg-live" />
      </span>
      Available for freelance projects
    </p>

    <div className="mt-5 grid max-w-xs grid-cols-2 gap-2">
      {UPWORK_URL && (
        <a
          href={UPWORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary col-span-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/icons/upwork.svg"
            alt=""
            className="w-4 h-4 invert dark:invert-0"
          />
          Hire me on Upwork
        </a>
      )}
      <ProjectForm
        label="Start a project"
        primary={!UPWORK_URL}
        className="col-span-2"
      />
      {profile.links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded bg-white p-0.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={l.icon} alt="" className="max-h-full max-w-full" />
          </span>
          {l.label}
        </a>
      ))}
    </div>
    <p className="mt-3 text-sm text-muted">{profile.location}</p>
    <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted">
      Works in
      {profile.languages.map((l, i) => (
        <span key={l.name} className="inline-flex items-center gap-1.5">
          {i > 0 && <span>&amp;</span>}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={l.flag}
            alt=""
            width={16}
            height={12}
            className="h-3 w-4 rounded-[2px] ring-1 ring-line"
          />
          {l.name}
        </span>
      ))}
    </p>
  </aside>
);

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 lg:py-16 xl:grid-cols-[21rem_minmax(0,1fr)] xl:gap-16">
      <Profile />

      <div className="mt-14 space-y-16 lg:mt-0">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5 [&>li:last-child]:col-span-2 sm:[&>li:last-child]:col-span-1">
          {stats.map((s, i) => (
            <li
              key={s.label}
              className="card rise p-4"
              style={{ "--i": i + 3 } as React.CSSProperties}
            >
              <p className="text-3xl font-semibold tracking-tight tabular-nums text-[color:var(--live-text)]">
                <CountUp value={s.value} />
              </p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </li>
          ))}
        </ul>

        <Section id="security" title="Security by default">
          <div
            className="card p-6 sm:p-8"
            style={{
              boxShadow:
                "var(--shadow), inset 0 0 0 1px color-mix(in srgb, var(--live) 40%, transparent)",
            }}
          >
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft text-live">
                <Icon name="shield" className="h-6 w-6" />
              </span>
              <div>
                <p className="text-lg font-medium leading-relaxed [text-wrap:pretty]">
                  {security.lead}
                </p>
                <p className="mt-3 leading-relaxed text-muted">
                  {security.why}
                </p>
              </div>
            </div>
            <ul className="mt-7 grid gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-2">
              {security.practices.map((p) => (
                <li key={p.title} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-soft text-live">
                    <Icon name={p.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {p.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="hire" title="Hire me when">
          <ul className="grid gap-3 sm:grid-cols-2">
            {pains.map((p, i) => (
              <li
                key={p}
                className={`card flex gap-3 p-4 text-sm leading-relaxed ${i === 0 ? "font-medium sm:col-span-2" : ""}`}
              >
                <Icon
                  name={PAIN_ICONS[i]}
                  className="mt-0.5 h-4 w-4 shrink-0 text-live"
                />
                {p}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="services" title="What I build">
          <ul className="grid gap-3 sm:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.title} className="card p-5">
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-soft">
                    <Icon name={SERVICE_ICONS[i]} />
                  </span>
                  <p className="font-mono text-xs text-muted">0{i + 1}</p>
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {s.body}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {s.tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-soft px-2.5 py-0.5 text-xs"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="process" title="How I work">
          <ol>
            {workSteps.map((p, i) => (
              <li key={p.title} className="relative flex gap-4 pb-7 last:pb-0">
                {i < workSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute bottom-1 left-4 top-9 w-px -translate-x-1/2 bg-muted opacity-40"
                  />
                )}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-semibold text-bg">
                  {i + 1}
                </span>
                <div className="pt-1 sm:grid sm:flex-1 sm:grid-cols-[15rem_minmax(0,1fr)] sm:gap-6">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted sm:mt-0.5">
                    {p.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="work" title="Work" aside={`${experiences.length} roles`}>
          <ul className="space-y-3">
            {experiences.map((e) => {
              const Row = e.url ? "a" : "div";
              return (
                <li key={e.company_name}>
                  <Row
                    {...(e.url
                      ? {
                          href: e.url,
                          target: "_blank",
                          rel: "noopener noreferrer",
                        }
                      : {})}
                    className="card flex gap-4 p-4"
                  >
                    <span className="relative h-10 w-10 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        loading="lazy"
                        src={e.logo}
                        alt=""
                        className="h-10 w-10 rounded-lg bg-white object-contain p-1 shadow-[0_0_0_1px_#0000000f]"
                      />
                      {e.badge && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          loading="lazy"
                          src={e.badge}
                          alt=""
                          className="absolute -bottom-1.5 -right-1.5 h-5 w-5 rounded-md bg-white object-contain p-0.5 ring-2 ring-surface"
                        />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold">
                        {e.title}{" "}
                        <span className="font-normal text-muted">
                          · {e.company_name}
                        </span>
                      </p>
                      <p className="text-sm text-muted tabular-nums">
                        {e.date}
                      </p>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed marker:text-muted">
                        {e.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </Row>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section
          id="clients"
          title="Brands I've worked with"
          aside={enterpriseBrands.length}
        >
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-5">
            {enterpriseBrands.map((b) => (
              <li
                key={b.name}
                className="card flex flex-col items-center gap-2 p-3 text-center"
              >
                <span className="flex h-14 w-full items-center justify-center rounded-lg bg-white px-3 py-2.5 shadow-[0_0_0_1px_#0000000f]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    loading="lazy"
                    src={b.logo}
                    alt=""
                    className="max-h-full max-w-full"
                  />
                </span>
                <span className="text-xs font-medium">{b.name}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="platforms"
          title="Platforms I've integrated"
          aside={integrationPlatforms.length}
        >
          <IntegrationHub />
        </Section>

        <Section id="skills" title="Skills & stack">
          <div className="space-y-5">
            <h3 className="flex flex-wrap items-center gap-2 font-semibold">
              Skills
              <span className="rounded-full bg-[#63df4e] px-2.5 py-1 text-xs font-semibold text-[#0a0a0a]">
                Earned on ServiceNow
              </span>
            </h3>
            {skillGroups.map((g) => (
              <div key={g.title}>
                <h4 className="mb-2 text-sm font-medium text-muted">{g.title}</h4>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-full bg-soft px-3 py-1 text-sm">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="mb-3 mt-10 font-semibold">Tools I&apos;m familiar with</h3>
          <ul className="flex flex-wrap gap-2">
            {stack.map((t) => (
              <li key={t.name} className="card flex items-center gap-2 py-1.5 pl-1.5 pr-3 text-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" src={`/icons/${t.icon}.svg`} alt="" className="max-h-full max-w-full" />
                </span>
                {t.name}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Case study: my startup">
          <article className="card overflow-hidden">
            <a
              href={caseStudy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 border-b border-line p-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                loading="lazy"
                src={caseStudy.logo}
                alt=""
                className="h-12 w-12 shrink-0 rounded-xl"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{caseStudy.name}</h3>
                <p className="text-sm text-muted">{caseStudy.tagline}</p>
              </div>
              <span className="hidden text-sm font-medium underline-offset-4 group-hover:underline sm:inline">
                Visit site ↗
              </span>
            </a>
            <ul className="grid grid-cols-2 gap-px border-b border-line bg-line lg:grid-cols-4">
              {caseStudy.stats.map((st) => (
                <li key={st.label} className="bg-surface p-5">
                  <p className="text-2xl font-semibold tracking-tight tabular-nums">
                    {st.value}
                  </p>
                  <p className="mt-1 text-sm text-muted">{st.label}</p>
                </li>
              ))}
            </ul>
            <div className="grid gap-5 p-5 md:grid-cols-2">
              {caseStudy.blocks.map((bl) => (
                <div key={bl.title}>
                  <h4 className="text-sm font-semibold">{bl.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {bl.body}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5">
              <ul className="flex flex-wrap gap-1.5">
                {caseStudy.tools.map((t) => (
                  <li
                    key={t}
                    className="rounded-full bg-soft px-2.5 py-0.5 text-xs"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href={caseStudy.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost h-8 px-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/icons/instagram.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4"
                />
                @levelup_words
              </a>
            </div>
          </article>
        </Section>

        <Section id="contact" title="Let's talk about your workflow">
          <div className="card p-6">
            <p className="max-w-prose leading-relaxed">
              Tell me what you do by hand today and which tools are involved. If
              a scheduled job and one API call solve it, that&apos;s what
              I&apos;ll build. If it needs an agent, I&apos;ll show you where it
              can fail before you pay for it.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <ProjectForm label="Start a project" />
              {UPWORK_URL && (
                <a
                  href={UPWORK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  Hire me on Upwork
                </a>
              )}
            </div>
          </div>
        </Section>

        <footer className="border-t border-line pt-6 text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
    </main>
  );
}
