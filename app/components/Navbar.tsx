"use client";

import { useState } from "react";
import Link from "next/link";
import { navLinks } from "@/constants";
import DragonMark from "./marks/DragonMark";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="paddingX w-full flex items-center py-6 fixed top-0 z-20 bg-bg/90 backdrop-blur-sm border-b border-line">
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 font-mono text-[15px] tracking-wide text-ink"
        >
          <DragonMark className="text-gold" size={26} />
          Finn Huynh
        </button>

        <ul className="list-none hidden sm:flex flex-row items-center gap-8 font-mono text-[13px]">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title ? "text-gold" : "text-muted"
              } hover:text-gold transition-colors`}
            >
              <a href={`#${link.id}`} onClick={() => setActive(link.title)}>
                {link.title}
              </a>
            </li>
          ))}
          <li className="text-muted hover:text-gold transition-colors">
            <Link href="/resume" target="_blank">
              Resume
            </Link>
          </li>
        </ul>

        <div className="sm:hidden flex items-center gap-4">
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="font-mono text-[13px] text-ink"
          >
            {open ? "close" : "menu"}
          </button>
        </div>

        {open && (
          <div className="sm:hidden flex flex-col gap-4 absolute top-16 right-6 bg-surface border border-line rounded-md p-6 font-mono text-[13px]">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => {
                  setActive(link.title);
                  setOpen(false);
                }}
                className={`${
                  active === link.title ? "text-gold" : "text-muted"
                } hover:text-gold transition-colors`}
              >
                {link.title}
              </a>
            ))}
            <Link
              href="/resume"
              target="_blank"
              className="text-muted hover:text-gold transition-colors"
            >
              Resume
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
