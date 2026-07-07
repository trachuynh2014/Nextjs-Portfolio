"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { textVariant } from "@/utils/motion";
import Container from "./Container";
import SectionEyebrow from "./SectionEyebrow";
import CornerBrackets from "./marks/CornerBrackets";

/* Fixed terminal palette — the mock is always dark regardless of theme.
   ANSI-style roles: gold = prompt/role, coral = the Claude accent,
   cyan = directories & platform names (like real `ls` output),
   green = status, dim = punctuation and tree branches. */
const t = {
  gold: "text-[#80b6a1]", // primary accent = ServiceNow teal
  servicenow: "text-[#80b6a1]",
  armis: "text-[#9a6ad0]",
  coral: "text-[#d97757]",
  cyan: "text-[#56b6c2]",
  green: "text-[#98c379]",
  dim: "text-white/35",
  soft: "text-white/75",
  bright: "text-white font-medium",
};

const bioLines: React.ReactNode[] = [
  <Fragment key="name">
    <span className={t.bright}>Finn Huynh</span>
    <span className={t.dim}> — </span>
    <span className={t.gold}>Software Engineer, Integrations</span>
  </Fragment>,
  <Fragment key="role">
    <span className={`${t.servicenow} font-medium`}>ServiceNow </span>
    <span className={t.dim}>(</span>
    <span className={`${t.armis} font-medium`}>Armis</span>
    <span className={t.dim}>)</span>
    <span className={t.dim}> · since Nov 2024</span>
  </Fragment>,
  "",
  <Fragment key="lead">Builds integrations connecting enterprise</Fragment>,
  <Fragment key="platforms-label">
    ITSM and security platforms<span className={t.dim}>:</span>
  </Fragment>,
  <Fragment key="platforms-1">
    <span className={`${t.servicenow} font-medium`}>ServiceNow</span>
    <span className={t.dim}> · </span>
    <span className={t.cyan}>Halo ITSM</span>
    <span className={t.dim}> ·</span>
  </Fragment>,
  <Fragment key="platforms-2">
    <span className={t.cyan}>Freshservice</span>
    <span className={t.dim}> · </span>
    <span className={t.cyan}>CrowdStrike</span>
    <span className={t.dim}> · </span>
    <span className={t.cyan}>Infoblox</span>
  </Fragment>,
];

const dir = (key: string, branch: string, name: string, className = t.cyan) => (
  <Fragment key={key}>
    <span className={t.dim}>{branch}</span>
    <span className={`${className} font-medium`}>{name}</span>
  </Fragment>
);

const treeLines: React.ReactNode[] = [
  <span key="root" className={t.soft}>
    ./stack
  </span>,
  dir("py", "├── ", "python/"),
  dir("si", "├── ", "system-integrations/"),
  dir("itsm", "├── ", "itsm-security-platforms/"),
  dir("fs", "├── ", "full-stack-web/"),
  dir("cc", "└── ", "claude-code/", t.coral),
  "",
  <Fragment key="status">
    <span className={t.green}>✓</span>
    <span className={t.dim}> 5 directories, 0 issues</span>
  </Fragment>,
];

const lineVariants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const groupVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const TerminalOutput = ({ lines }: { lines: React.ReactNode[] }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={reduceMotion ? undefined : groupVariants}
      initial={reduceMotion ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className="pl-4"
    >
      {lines.map((line, i) => (
        <motion.p
          key={i}
          variants={reduceMotion ? undefined : lineVariants}
          className="whitespace-pre-wrap leading-[1.6]"
        >
          {line || " "}
        </motion.p>
      ))}
    </motion.div>
  );
};

const Prompt = ({ children }: { children: React.ReactNode }) => (
  <p>
    <span className={t.gold}>{"> "}</span>
    {children}
  </p>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <SectionEyebrow glyph="terminal">Introduction</SectionEyebrow>
        <h2 className="section-head-text">Overview.</h2>
      </motion.div>

      <div className="relative mt-10 rounded-lg border border-line overflow-hidden w-full bg-[#0c0c0d] text-[#f2efe7] font-mono text-[13px] sm:text-[14px] shadow-[0_20px_60px_-25px_rgba(0,0,0,0.5)]">
        <CornerBrackets className="text-[#80b6a1]/50" />
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/90" />
          <span className="ml-3 text-white/40 text-[12px]">
            claude — about.finn
          </span>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <div>
            <Prompt>
              <span className={t.bright}>who_am_i</span>
            </Prompt>
            <TerminalOutput lines={bioLines} />
          </div>

          <div>
            <Prompt>
              <span className={t.bright}>tree</span>
              <span className={t.cyan}> ./stack</span>
            </Prompt>
            <TerminalOutput lines={treeLines} />
          </div>

          <Prompt>
            <span className={`${t.gold} blink-caret`}>▍</span>
          </Prompt>
        </div>
      </div>
    </>
  );
};

export default Container(About, "about");
