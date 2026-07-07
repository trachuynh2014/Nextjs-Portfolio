"use client";

import { motion } from "framer-motion";
import { fadeIn, textVariant } from "@/utils/motion";
import withContainer from "./Container";
import SectionEyebrow from "./SectionEyebrow";

const channels = [
  {
    label: "Email",
    value: "finnhuynhtech@gmail.com",
    href: "mailto:finnhuynhtech@gmail.com",
    external: false,
  },
  {
    label: "LinkedIn",
    value: "/in/finn-huynh",
    href: "https://www.linkedin.com/in/finn-huynh/",
    external: true,
  },
  {
    label: "GitHub",
    value: "/trachuynh2014",
    href: "https://github.com/trachuynh2014",
    external: true,
  },
];

const Contact = () => {
  return (
    <>
      <motion.div variants={textVariant()} className="max-w-2xl">
        <SectionEyebrow glyph="signal">Get in touch</SectionEyebrow>
        <h2 className="section-head-text">Contact.</h2>

        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-4 text-muted text-[16px] leading-[1.6]"
        >
          Open to conversations about integration work, systems engineering, or
          full-stack builds. The fastest way to reach me is below.
        </motion.p>

        <motion.ul
          variants={fadeIn("up", "tween", 0.2, 0.6)}
          className="mt-10 border-t border-line"
        >
          {channels.map((channel) => (
            <li key={channel.label} className="border-b border-line">
              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="group flex items-baseline justify-between gap-4 py-5 transition-colors"
              >
                <span className="font-mono text-[12px] uppercase tracking-wider text-muted">
                  {channel.label}
                </span>
                <span className="flex items-center gap-2 text-[17px] sm:text-[19px] text-ink group-hover:text-gold transition-colors">
                  {channel.value}
                  <span aria-hidden="true" className="text-gold">
                    ↗
                  </span>
                </span>
              </a>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </>
  );
};

export default withContainer(Contact, "contact");
