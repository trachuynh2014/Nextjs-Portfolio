import Link from "next/link";
import { experiences, technologies, projects } from "@/constants";
import DragonMark from "@/app/components/marks/DragonMark";
import DownloadPdfButton from "./DownloadPdfButton";

export const metadata = {
  title: "Finn Huynh — Resume",
  description:
    "Resume for Finn Huynh, Software Engineer, Integrations at ServiceNow (Armis).",
};

export default function ResumePage() {
  return (
    <div className="min-h-[100dvh] bg-bg text-ink">
      <div className="print:hidden paddingX py-6 flex items-center justify-between border-b border-line max-w-7xl mx-auto">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-[15px] text-ink"
        >
          <DragonMark className="text-gold" size={22} />
          Finn
        </Link>
        <div className="flex items-center gap-6 font-mono text-[13px]">
          <Link
            href="/"
            className="text-muted hover:text-gold transition-colors"
          >
            ← Back to site
          </Link>
          <DownloadPdfButton />
        </div>
      </div>

      <article className="paddingX max-w-3xl mx-auto py-14 print:py-0 print:px-0 print:max-w-none print:text-black">
        <header>
          <h1 className="font-display text-[36px] sm:text-[42px]">
            Finn Huynh
          </h1>
          <p className="eyebrow mt-2 print:text-black">
            Software Engineer, Integrations · ServiceNow (Armis)
          </p>
          <p className="font-mono text-[13px] text-muted mt-3 print:text-black">
            finnhuynhtech@gmail.com · Toronto, ON, Canada · finnh.vercel.app
          </p>
        </header>

        <p className="mt-8 text-[15px] leading-[1.7] text-muted max-w-[62ch] print:text-black">
          Adapter developer building Python integrations that connect enterprise
          ITSM and security platforms. Currently focused on integration work
          between Armis and platforms including ServiceNow, Halo ITSM,
          Freshservice, CrowdStrike, and Infoblox, with a full-stack web
          development background in React, Vue, and Node.
        </p>

        <section className="mt-12">
          <h2 className="font-mono text-[12px] uppercase tracking-wider text-muted print:text-black border-b border-line pb-2">
            Experience
          </h2>
          <div className="mt-6 flex flex-col gap-7">
            {experiences.map((exp, i) => (
              <div key={i}>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h3 className="font-display text-[18px]">{exp.title}</h3>
                  <span className="text-gold print:text-black print:font-medium text-[14px]">
                    {exp.company_name}
                  </span>
                  <span className="font-mono text-[12px] text-muted print:text-black ml-auto">
                    {exp.date}
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-[14px] text-muted print:text-black leading-[1.6] list-disc list-inside">
                  {exp.points.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-mono text-[12px] uppercase tracking-wider text-muted print:text-black border-b border-line pb-2">
            Skills
          </h2>
          <p className="mt-4 text-[14px] text-muted print:text-black leading-[1.7]">
            {technologies.map((t) => t.name).join(" · ")}
          </p>
        </section>

        <section className="mt-12 print:break-inside-avoid">
          <h2 className="font-mono text-[12px] uppercase tracking-wider text-muted print:text-black border-b border-line pb-2">
            Selected projects
          </h2>
          <div className="mt-6 flex flex-col gap-4">
            {projects.map((project) => (
              <div key={project.name}>
                <a
                  href={project.source_code_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-[16px] hover:underline"
                >
                  {project.name}
                </a>
                <p className="text-[14px] text-muted print:text-black leading-[1.6]">
                  {project.outcome}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
