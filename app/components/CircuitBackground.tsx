/**
 * A site-wide PCB texture: the `CircuitTrace` motif (IC footprint, 45°-routed
 * traces, pads and vias) tiled edge-to-edge as an SVG `<pattern>` so the whole
 * page reads like the surface of a circuit board. One pattern def, GPU-tiled —
 * cheap regardless of how many cells are on screen (~100+ at typical sizes).
 * Fixed behind all content, faint gold, non-interactive, hidden in print.
 */
// ── Tune this ───────────────────────────────────────────────────────────────
// How many circuit tiles span the width of a desktop screen. Higher = more,
// smaller tiles; lower = fewer, larger tiles. (On narrower/wider screens the
// count scales proportionally — this is calibrated to a ~1440px-wide screen.)
const TILES_ACROSS = 30;
// ─────────────────────────────────────────────────────────────────────────────

const DESIGN = 128; // the cell's internal coordinate space — leave as-is
const CELL = Math.round(1440 / TILES_ACROSS); // tile size in px, derived

// pin stubs on each side of the central IC
const stubs = [56, 64, 72];

// 45°-routed traces fanning out to pads (stroked ring) / vias (filled dot),
// plus two full-span rails that tile seamlessly into continuous bus lines
const traces = [
  { d: "M56,42 V28 L44,16 H16", end: "via", x: 16, y: 16 },
  { d: "M72,42 V30 L84,18 H112", end: "pad", x: 112, y: 18 },
  { d: "M86,56 H104 L116,44 V20", end: "pad", x: 116, y: 20 },
  { d: "M86,72 H110", end: "via", x: 110, y: 72 },
  { d: "M56,86 V100 L44,112 H18", end: "via", x: 18, y: 112 },
  { d: "M72,86 V104", end: "via", x: 72, y: 104 },
  { d: "M42,64 H24 L12,52 V24", end: "via", x: 12, y: 24 },
  { d: "M42,72 H28", end: "pad", x: 28, y: 72 },
];

const CircuitBackground = () => {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none print:hidden text-gold"
      aria-hidden="true"
    >
      <svg className="w-full h-full opacity-[0.10]" fill="none">
        <defs>
          <pattern
            id="pcb-cell"
            width={CELL}
            height={CELL}
            viewBox={`0 0 ${DESIGN} ${DESIGN}`}
            patternUnits="userSpaceOnUse"
          >
            <g
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="square"
              strokeLinejoin="round"
            >
              {/* seamless bus rails */}
              <line x1="0" y1="120" x2={DESIGN} y2="120" opacity="0.55" />
              <line x1="8" y1="0" x2="8" y2={DESIGN} opacity="0.55" />

              {/* central IC + pin-1 marker */}
              <rect x="48" y="48" width="32" height="32" rx="2" />
              <circle
                cx="52"
                cy="52"
                r="1.1"
                fill="currentColor"
                stroke="none"
              />

              {/* pin stubs, 3 per side */}
              {stubs.map((v) => (
                <g key={v}>
                  <line x1={v} y1="48" x2={v} y2="42" />
                  <line x1={v} y1="80" x2={v} y2="86" />
                  <line x1="48" y1={v} x2="42" y2={v} />
                  <line x1="80" y1={v} x2="86" y2={v} />
                </g>
              ))}

              {/* routed traces + their terminations */}
              {traces.map((t, i) => (
                <g key={i}>
                  <path d={t.d} />
                  {t.end === "pad" ? (
                    <circle cx={t.x} cy={t.y} r="3" />
                  ) : (
                    <circle
                      cx={t.x}
                      cy={t.y}
                      r="1.6"
                      fill="currentColor"
                      stroke="none"
                    />
                  )}
                </g>
              ))}
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pcb-cell)" />
      </svg>
    </div>
  );
};

export default CircuitBackground;
