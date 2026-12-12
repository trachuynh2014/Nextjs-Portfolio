import { integrationPlatforms } from "@/constants";

// Platforms I've worked with: the two from my current role featured, the rest as tiles, all on a dot field.
const FEATURED = ["ServiceNow", "Armis Centrix"];

const Logo = ({ src, size }: { src: string; size: string }) => (
  <span className={`flex ${size} shrink-0 items-center justify-center rounded-md bg-white p-1`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img loading="lazy" src={src} alt="" className="max-h-full max-w-full" />
  </span>
);

export default function IntegrationHub() {
  const featured = integrationPlatforms.filter((p) => FEATURED.includes(p.name));
  const rest = integrationPlatforms.filter((p) => !FEATURED.includes(p.name));
  return (
    <div className="dot-field rounded-xl border border-line p-3 sm:p-4">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-6">
        {featured.map((p) => (
          <li key={p.name} className="card col-span-2 flex flex-col justify-between gap-6 p-6 sm:col-span-3">
            <Logo src={p.logo} size="h-14 w-14" />
            <div>
              <p className="text-lg font-semibold">{p.name}</p>
              <p className="text-sm text-muted">Daily, in my current role</p>
            </div>
          </li>
        ))}
        {rest.map((p) => (
          <li key={p.name} className="card flex items-center gap-3 p-4 text-sm font-medium sm:col-span-2">
            <Logo src={p.logo} size="h-7 w-7" />
            {p.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
