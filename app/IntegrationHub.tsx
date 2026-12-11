import { integrationPlatforms } from "@/constants";

// Left: ITSM tools flowing in. Right: security tools flowing out.
const LEFT = ["Armis Centrix", "ServiceNow", "Halo ITSM", "Freshservice", "Jira Assets"];
const RIGHT = ["CrowdStrike", "Infoblox", "Splunk", "Snowflake"];
const HUB = { x: 50, y: 30 }; // in the 100x60 viewBox

const byName = (n: string) => integrationPlatforms.find((p) => p.name === n)!;

const nodes = [
  ...LEFT.map((name, i) => ({ ...byName(name), x: 13, y: 7 + i * 11.5, side: "in" as const })),
  ...RIGHT.map((name, i) => ({ ...byName(name), x: 87, y: 9 + i * 14, side: "out" as const })),
];

export default function IntegrationHub() {
  return (
    <div className="card relative aspect-[5/3] w-full overflow-hidden" aria-label="Platforms I've integrated">
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        {nodes.map((n) => {
          const c1 = n.side === "in" ? n.x + 18 : n.x - 18;
          const c2 = n.side === "in" ? HUB.x - 14 : HUB.x + 14;
          const d = `M${n.x} ${n.y} C${c1} ${n.y} ${c2} ${HUB.y} ${HUB.x} ${HUB.y}`;
          return (
            <g key={n.name}>
              <path d={d} fill="none" stroke="var(--line)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <path
                d={d}
                fill="none"
                stroke="var(--muted)"
                strokeWidth="1.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className={n.side === "in" ? "flow-in" : "flow-out"}
                style={{ animationDelay: `${(n.y % 7) * -0.15}s` }}
              />
            </g>
          );
        })}
      </svg>

      {nodes.map((n) => (
        <div
          key={n.name}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-lg bg-surface p-1 text-xs font-medium shadow-[var(--shadow)] sm:pr-3"
          style={{ left: `${n.x}%`, top: `${(n.y / 60) * 100}%` }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white p-0.5 sm:h-7 sm:w-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" src={n.logo} alt={n.name} className="max-h-full max-w-full" />
          </span>
          <span className="hidden whitespace-nowrap sm:inline">{n.name}</span>
        </div>
      ))}

      <div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${HUB.x}%`, top: `${(HUB.y / 60) * 100}%` }}
      >
        <span aria-hidden className="hub-ring absolute inset-0 rounded-xl bg-ink" />
        <div className="relative flex items-center gap-2 rounded-xl bg-ink px-3 py-2 text-xs font-semibold text-bg sm:px-4 sm:py-3 sm:text-sm">
          <span aria-hidden>⇄</span>
          <span className="whitespace-nowrap">Sync + AI layer</span>
        </div>
      </div>
    </div>
  );
}
