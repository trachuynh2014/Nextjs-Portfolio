type GlyphVariant =
  | "terminal"
  | "commit"
  | "graph"
  | "stack"
  | "chip"
  | "signal";

interface MotifGlyphProps {
  variant: GlyphVariant;
  className?: string;
  size?: number;
}

/**
 * Thin-line devops glyphs marking each section eyebrow — drawn from the
 * backend engineer's toolbox (a terminal prompt, a git commit, a service
 * graph, a layer stack, an IC chip, a broadcast signal) so each section
 * reads distinctly while staying in one visual language.
 */
const MotifGlyph: React.FC<MotifGlyphProps> = ({
  variant,
  className,
  size = 14,
}) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (variant) {
    // terminal window with a prompt and cursor line
    case "terminal":
      return (
        <svg {...common} className={className}>
          <rect x="2.5" y="4" width="19" height="16" rx="2" />
          <polyline points="6.5,9.5 10,12 6.5,14.5" />
          <line x1="12.5" y1="15" x2="17" y2="15" />
        </svg>
      );
    // git commit on a branch line, with a branched-off node
    case "commit":
      return (
        <svg {...common} className={className}>
          <line x1="12" y1="2.5" x2="12" y2="8" />
          <circle cx="12" cy="12" r="3.8" />
          <line x1="12" y1="16" x2="12" y2="21.5" />
          <line x1="14.8" y1="9.4" x2="18.4" y2="5.8" />
          <circle cx="19.5" cy="4.5" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      );
    // small service graph — four nodes, meshed
    case "graph":
      return (
        <svg {...common} className={className}>
          <line x1="12" y1="3.5" x2="3.5" y2="12" />
          <line x1="12" y1="3.5" x2="20.5" y2="12" />
          <line x1="3.5" y1="12" x2="12" y2="20.5" />
          <line x1="20.5" y1="12" x2="12" y2="20.5" />
          <line x1="12" y1="3.5" x2="12" y2="20.5" />
          <circle cx="12" cy="3.5" r="1.9" fill="currentColor" stroke="none" />
          <circle cx="3.5" cy="12" r="1.9" fill="currentColor" stroke="none" />
          <circle cx="20.5" cy="12" r="1.9" fill="currentColor" stroke="none" />
          <circle cx="12" cy="20.5" r="1.9" fill="currentColor" stroke="none" />
        </svg>
      );
    // layered stack (deployments / case-study layers)
    case "stack":
      return (
        <svg {...common} className={className}>
          <path d="M12 3 L21 7.5 L12 12 L3 7.5 Z" />
          <polyline points="3,12 12,16.5 21,12" />
          <polyline points="3,16.5 12,21 21,16.5" />
        </svg>
      );
    // IC chip with pins — raw technical capability
    case "chip":
      return (
        <svg {...common} className={className}>
          <rect x="7" y="7" width="10" height="10" rx="1" />
          <rect x="10.75" y="10.75" width="2.5" height="2.5" />
          <line x1="9.5" y1="7" x2="9.5" y2="3.5" />
          <line x1="14.5" y1="7" x2="14.5" y2="3.5" />
          <line x1="9.5" y1="17" x2="9.5" y2="20.5" />
          <line x1="14.5" y1="17" x2="14.5" y2="20.5" />
          <line x1="7" y1="9.5" x2="3.5" y2="9.5" />
          <line x1="7" y1="14.5" x2="3.5" y2="14.5" />
          <line x1="17" y1="9.5" x2="20.5" y2="9.5" />
          <line x1="17" y1="14.5" x2="20.5" y2="14.5" />
        </svg>
      );
    // broadcast signal — a node emitting (contact / get in touch)
    case "signal":
      return (
        <svg {...common} className={className}>
          <circle cx="12" cy="18" r="1.8" fill="currentColor" stroke="none" />
          <path d="M7.5 13.5 A6.4 6.4 0 0 1 16.5 13.5" />
          <path d="M4.5 10.5 A10.6 10.6 0 0 1 19.5 10.5" />
        </svg>
      );
  }
};

export default MotifGlyph;
