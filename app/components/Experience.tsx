"use client";

import { textVariant } from "@/utils/motion";
import { motion } from "framer-motion";
import Container from "./Container";
import { experiences } from "@/constants";
import ExperienceCard from "./ExperienceCard";
import SectionEyebrow from "./SectionEyebrow";
import NodeMesh from "./marks/NodeMesh";

const Experience = () => {
  return (
    <>
      <div className="hidden lg:block absolute -z-10 top-[-80px] left-[-100px] w-[420px] h-[420px] text-gold opacity-[0.1] pointer-events-none">
        <NodeMesh className="w-full h-full" />
      </div>

      <motion.div variants={textVariant()}>
        <SectionEyebrow glyph="commit">What I have done so far</SectionEyebrow>
        <h2 className="section-head-text">Experience.</h2>
      </motion.div>

      <div className="mt-16 flex flex-col gap-10 border-l border-line max-w-2xl">
        {experiences.map((exp, index) => (
          <ExperienceCard key={index} experience={exp} index={index} />
        ))}
      </div>
    </>
  );
};

export default Container(Experience, "experience");
