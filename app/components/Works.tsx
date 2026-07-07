"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import { fadeIn, textVariant } from "@/utils/motion";
import { projects } from "@/constants";
import React from "react";
import MotifConnector from "./marks/MotifConnector";
import SectionEyebrow from "./SectionEyebrow";
import CornerBrackets from "./marks/CornerBrackets";

interface ProjectCardProps {
  index: number;
  name: string;
  problem: string;
  architecture: string;
  outcome: string;
  tags: { name: string }[];
  source_code_link: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  index,
  name,
  problem,
  architecture,
  outcome,
  tags,
  source_code_link,
}) => {
  return (
    <motion.div variants={fadeIn("up", "tween", index * 0.1, 0.6)}>
      <div className="relative border border-line rounded-md bg-surface p-8 sm:p-10 transition-[border-color,transform,box-shadow] duration-300 hover:border-gold-dim hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.35)]">
        <CornerBrackets />
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-[13px] text-gold tracking-wide">
            case study — {String(index + 1).padStart(2, "0")}
          </p>
          <a
            href={source_code_link}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 whitespace-nowrap font-mono text-[12px] text-gold border border-gold-dim rounded-full px-3 py-1 hover:bg-gold hover:text-bg transition-colors"
          >
            View project ↗
          </a>
        </div>
        <h3 className="font-display text-[24px] sm:text-[28px] mt-2">
          <a
            href={source_code_link}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {name}
          </a>
        </h3>

        <div className="grid sm:grid-cols-3 gap-7 mt-8 pt-7 border-t border-line">
          <div>
            <h4 className="font-mono text-[12px] uppercase tracking-wider text-muted mb-2">
              Problem
            </h4>
            <p className="text-[14.5px] leading-[1.6]">{problem}</p>
          </div>
          <div>
            <h4 className="font-mono text-[12px] uppercase tracking-wider text-muted mb-2">
              Architecture
            </h4>
            <p className="text-[14.5px] leading-[1.6]">{architecture}</p>
          </div>
          <div>
            <h4 className="font-mono text-[12px] uppercase tracking-wider text-muted mb-2">
              Outcome
            </h4>
            <p className="text-[14.5px] leading-[1.6]">{outcome}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 mt-7">
          {tags.map((tag) => (
            <span
              key={tag.name}
              className="font-mono text-[12px] text-gold border border-gold-dim rounded-full px-3 py-1"
            >
              #{tag.name}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <SectionEyebrow glyph="stack">My works</SectionEyebrow>
        <h2 className="section-head-text">Work.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-muted text-[16px] max-w-2xl leading-[1.6]"
      >
        Personal projects built end-to-end — full-stack range, presented as
        case studies rather than a screenshot gallery.
      </motion.p>

      <div className="mt-16 flex flex-col gap-8">
        {projects.map((project, index) => (
          <React.Fragment key={project.name}>
            {index > 0 && (
              <MotifConnector className="w-full h-4 text-gold-dim" />
            )}
            <ProjectCard {...project} index={index} />
          </React.Fragment>
        ))}
      </div>
    </>
  );
};

export default Container(Works, "work");
