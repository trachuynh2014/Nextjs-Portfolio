interface CircuitTraceProps {
  className?: string;
}

// Traces route away from a central IC footprint with 45° bends — the
// standard PCB routing angle — each terminating in a pad (stroked circle)
// or a via (filled dot). All coordinates are hand-placed and deterministic
// (no randomness) so server and client render identically.
const TRACES = [
  // from the IC's top pins
  { d: "M148,126 V106 L132,90 H80", end: "pad", ex: 76, ey: 90 },
  { d: "M160,126 V72", end: "via", ex: 160, ey: 68 },
  { d: "M172,126 V106 L188,90 H240", end: "pad", ex: 244, ey: 90 },
  // bottom pins
  { d: "M148,194 V214 L132,230 H84", end: "pad", ex: 80, ey: 230 },
  { d: "M160,194 V246", end: "via", ex: 160, ey: 250 },
  { d: "M172,194 V214 L188,230 H236", end: "pad", ex: 240, ey: 230 },
  // left pins
  { d: "M126,148 H106 L90,132 V84", end: "pad", ex: 90, ey: 80 },
  { d: "M126,160 H72", end: "via", ex: 68, ey: 160 },
  { d: "M126,172 H106 L90,188 V236", end: "pad", ex: 90, ey: 240 },
  // right pins
  { d: "M194,148 H214 L230,132 V84", end: "pad", ex: 230, ey: 80 },
  { d: "M194,160 H248", end: "via", ex: 252, ey: 160 },
  { d: "M194,172 H214 L230,188 V236", end: "pad", ex: 230, ey: 240 },
  // free-standing corner traces so the texture fills its box
  { d: "M20,24 H56 L72,40 V64", end: "pad", ex: 72, ey: 68 },
  { d: "M296,20 V44 L280,60 H256", end: "pad", ex: 252, ey: 60 },
  { d: "M24,300 V276 L40,260 H64", end: "via", ex: 68, ey: 260 },
  { d: "M300,296 H260 L244,280 V260", end: "via", ex: 244, ey: 256 },
];

/**
 * A PCB-style circuit texture: an IC footprint with pin stubs, traces
 * routed at 45° bends, solder pads, and vias. The quiet background
 * texture for sections — same thin-line gold treatment as the other
 * marks, but unmistakably hardware/backend rather than ornamental.
 */
const CircuitTrace: React.FC<CircuitTraceProps> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1" opacity="0.85">
        {/* IC body + pin-1 marker */}
        <rect x="136" y="136" width="48" height="48" rx="2" />
        <circle cx="144" cy="144" r="1.5" fill="currentColor" stroke="none" />

        {/* pin stubs, 3 per side */}
        {[148, 160, 172].map((v) => (
          <g key={v}>
            <line x1={v} y1="136" x2={v} y2="126" />
            <line x1={v} y1="184" x2={v} y2="194" />
            <line x1="136" y1={v} x2="126" y2={v} />
            <line x1="184" y1={v} x2="194" y2={v} />
          </g>
        ))}

        {TRACES.map((trace, i) => (
          <g key={i}>
            <path d={trace.d} />
            {trace.end === "pad" ? (
              <circle cx={trace.ex} cy={trace.ey} r="3.5" />
            ) : (
              <circle
                cx={trace.ex}
                cy={trace.ey}
                r="1.8"
                fill="currentColor"
                stroke="none"
              />
            )}
          </g>
        ))}
      </g>
    </svg>
  );
};

export default CircuitTrace;
