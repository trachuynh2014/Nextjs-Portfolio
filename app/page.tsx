import Image from "next/image";
import ProjectForm from "./ProjectForm";
import CountUp from "./CountUp";
import IntegrationHub from "./IntegrationHub";
import {
  UPWORK_URL,
  profile,
  stats,
  pains,
  services,
  skillGroups,
  stack,
  experiences,
  integrationPlatforms,
  enterpriseBrands,
  caseStudy,
} from "@/constants";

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
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      {aside && <span className="text-sm text-muted tabular-nums">{aside}</span>}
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
      .split(/[^A-Za-z0-9]+/).filter(Boolean)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)}
  </span>
);

const Profile = () => (
  <aside className="rise-children lg:sticky lg:top-10 lg:self-start">
    <Image
      src="/avatar.jpg"
      alt="Finn Huynh"
      width={256}
      height={256}
      priority
      className="w-24 h-24 rounded-full object-cover outline outline-1 -outline-offset-1 outline-black/10 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.25)] dark:outline-white/10 lg:w-32 lg:h-32"
    />
    <h1 className="mt-6 text-2xl font-semibold tracking-tight lg:text-3xl">
      {profile.name}
    </h1>
    <p className="mt-1 font-medium">{profile.headline}</p>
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

    <div className="mt-5 flex flex-wrap gap-2">
      {UPWORK_URL && (
        <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/upwork.svg" alt="" className="w-4 h-4 invert dark:invert-0" />
          Hire me on Upwork
        </a>
      )}
      <ProjectForm label="Start a project" primary={!UPWORK_URL} />
    </div>

    <ul className="mt-5 flex flex-wrap gap-2">
      {profile.links.map((l) => (
        <li key={l.label}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost h-8 px-3">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-white p-0.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.icon} alt="" className="max-h-full max-w-full" />
            </span>
            {l.label}
          </a>
        </li>
      ))}
    </ul>
    <p className="mt-3 text-sm text-muted">{profile.location}</p>
  </aside>
);

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 lg:py-16 xl:grid-cols-[21rem_minmax(0,1fr)] xl:gap-16">
      <Profile />

      <div className="mt-14 space-y-16 lg:mt-0">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s, i) => (
            <li key={s.label} className="card rise p-4" style={{ "--i": i + 3 } as React.CSSProperties}>
              <p className="text-3xl font-semibold tracking-tight tabular-nums">
                <CountUp value={s.value} />
              </p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </li>
          ))}
        </ul>

        <Section id="hire" title="Hire me when">
          <ul className="grid gap-3 sm:grid-cols-2">
            {pains.map((p, i) => (
              <li
                key={p}
                className={`card flex gap-3 p-4 text-sm leading-relaxed ${i === 0 ? "font-medium sm:col-span-2" : ""}`}
              >
                <span aria-hidden className="text-live">✓</span>
                {p}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="services" title="What I build">
          <ul className="grid gap-3 sm:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.title} className="card p-5">
                <p className="font-mono text-xs text-muted">0{i + 1}</p>
                <h3 className="mt-2 font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {s.tools.map((t) => (
                    <li key={t} className="rounded-full bg-soft px-2.5 py-0.5 text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="work" title="Work" aside={`${experiences.length} roles`}>
          <ul className="space-y-3">
            {experiences.map((e) => {
              const Row = e.url ? "a" : "div";
              return (
                <li key={e.company_name}>
                  <Row
                    {...(e.url ? { href: e.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="card flex gap-4 p-4"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img loading="lazy" src={e.logo} alt="" className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-1 shadow-[0_0_0_1px_#0000000f]" />
                    <div className="min-w-0">
                      <p className="font-semibold">
                        {e.title} <span className="font-normal text-muted">· {e.company_name}</span>
                      </p>
                      <p className="text-sm text-muted tabular-nums">{e.date}</p>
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

        <Section id="clients" title="Brands I've delivered for" aside={enterpriseBrands.length}>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-5">
            {enterpriseBrands.map((b) => (
              <li key={b.name} className="card flex flex-col items-center gap-2 p-3 text-center">
                <span className="flex h-14 w-full items-center justify-center rounded-lg bg-white px-3 py-2.5 shadow-[0_0_0_1px_#0000000f]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" src={b.logo} alt="" className="max-h-full max-w-full" />
                </span>
                <span className="text-xs font-medium">{b.name}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="platforms" title="Platforms I've integrated" aside={integrationPlatforms.length}>
          <IntegrationHub />
        </Section>

        <Section id="skills" title="Skills" aside={
            <span className="rounded-full bg-[#63df4e] px-2.5 py-1 text-xs font-semibold text-[#0a0a0a]">
              Earned on ServiceNow
            </span>
          }>
          <div className="space-y-5">
            {skillGroups.map((g) => (
              <div key={g.title}>
                <h3 className="mb-2 text-sm font-medium text-muted">{g.title}</h3>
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
        </Section>

        <Section id="stack" title="Stack">
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 xl:grid-cols-6">
            {stack.map((t) => (
              <li key={t.name} className="card flex flex-col items-center gap-2 p-4 text-center text-xs">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white p-1.5">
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
              <img loading="lazy" src={caseStudy.logo} alt="" className="h-12 w-12 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{caseStudy.name}</h3>
                <p className="text-sm text-muted">{caseStudy.tagline}</p>
              </div>
              <span className="hidden text-sm font-medium underline-offset-4 group-hover:underline sm:inline">
                Visit site ↗
              </span>
            </a>
            <ul className="grid grid-cols-1 divide-y divide-line border-b border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {caseStudy.stats.map((st) => (
                <li key={st.label} className="p-5">
                  <p className="text-2xl font-semibold tracking-tight tabular-nums">{st.value}</p>
                  <p className="mt-1 text-sm text-muted">{st.label}</p>
                </li>
              ))}
            </ul>
            <div className="grid gap-5 p-5 md:grid-cols-3">
              {caseStudy.blocks.map((bl) => (
                <div key={bl.title}>
                  <h4 className="text-sm font-semibold">{bl.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{bl.body}</p>
                </div>
              ))}
            </div>
            <ul className="flex flex-wrap gap-1.5 px-5 pb-5">
              {caseStudy.tools.map((t) => (
                <li key={t} className="rounded-full bg-soft px-2.5 py-0.5 text-xs">
                  {t}
                </li>
              ))}
            </ul>
          </article>
        </Section>

        <Section id="contact" title="Let's talk about your workflow">
          <div className="card p-6">
            <p className="max-w-prose leading-relaxed">
              Tell me what you do by hand today and which tools are involved. If a scheduled job and
              one API call solve it, that&apos;s what I&apos;ll build. If it needs an agent,
              I&apos;ll show you where it can fail before you pay for it.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <ProjectForm label="Start a project" />
              {UPWORK_URL && (
                <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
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
