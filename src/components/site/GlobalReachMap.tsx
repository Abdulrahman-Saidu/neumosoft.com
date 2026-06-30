import { useMemo, useState } from "react";
import { motion } from "framer-motion";

/**
 * Stylized world map. Equirectangular projection on a 1000x500 viewBox.
 * x = (lon + 180) / 360 * 1000
 * y = (90 - lat) / 180 * 500
 */
const W = 1000;
const H = 500;
const project = (lat: number, lon: number) => ({
  x: ((lon + 180) / 360) * W,
  y: ((90 - lat) / 180) * H,
});

const ORIGIN = { name: "Lagos", country: "Nigeria", lat: 6.5244, lon: 3.3792 };

type City = { name: string; country: string; lat: number; lon: number; note: string };
const DESTINATIONS: City[] = [
  { name: "London",     country: "United Kingdom", lat: 51.5074, lon: -0.1278,  note: "EU fintech partnerships · multi-region failover" },
  { name: "New York",   country: "United States",  lat: 40.7128, lon: -74.0060, note: "Ledger systems · low-latency payment rails" },
  { name: "São Paulo",  country: "Brazil",         lat: -23.5505, lon: -46.6333, note: "Cross-border remittance corridors" },
  { name: "Dubai",      country: "UAE",            lat: 25.2048, lon: 55.2708,  note: "Enterprise automation · trade infrastructure" },
  { name: "Nairobi",    country: "Kenya",          lat: -1.2921, lon: 36.8219,  note: "East-Africa workflow deployments" },
  { name: "Singapore",  country: "Singapore",      lat: 1.3521,  lon: 103.8198, note: "APAC platform engineering hub" },
  { name: "Tokyo",      country: "Japan",          lat: 35.6762, lon: 139.6503, note: "Realtime observability stack" },
  { name: "Sydney",     country: "Australia",      lat: -33.8688, lon: 151.2093, note: "Edge cache · APAC reliability" },
];

/** Curved path from origin to destination — bulges toward the equator-ish midpoint. */
function arcPath(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy);
  // perpendicular offset, scaled by distance for a graceful curve
  const nx = -dy / dist;
  const ny = dx / dist;
  const lift = Math.min(180, dist * 0.35);
  const cx = mx + nx * lift;
  const cy = my + ny * lift - 30; // bias upward for a globe-like feel
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
}

/** Tiny stylized continent dot field — hand-tuned clusters, not a real map. */
const CONTINENT_DOTS = (() => {
  const pts: Array<[number, number]> = [];
  // [latMin, latMax, lonMin, lonMax, step, density]
  const regions: Array<[number, number, number, number, number]> = [
    // North America
    [25, 65, -130, -65, 7],
    // Central + South America
    [-55, 15, -82, -35, 7],
    // Europe
    [36, 65, -10, 40, 6],
    // Africa
    [-35, 35, -18, 50, 6],
    // Middle East / Central Asia
    [12, 45, 40, 75, 7],
    // East + South Asia
    [5, 50, 75, 140, 7],
    // SE Asia / Indonesia
    [-10, 20, 95, 140, 7],
    // Australia
    [-40, -12, 112, 154, 7],
  ];
  for (const [latA, latB, lonA, lonB, step] of regions) {
    for (let lat = latA; lat <= latB; lat += step) {
      for (let lon = lonA; lon <= lonB; lon += step) {
        // pseudo-random thinning to feel hand-drawn
        const h = Math.abs(Math.sin(lat * 12.9898 + lon * 78.233) * 43758.5453) % 1;
        if (h < 0.55) {
          const { x, y } = project(lat, lon);
          pts.push([x, y]);
        }
      }
    }
  }
  return pts;
})();

export function GlobalReachMap() {
  const origin = useMemo(() => project(ORIGIN.lat, ORIGIN.lon), []);
  const dests = useMemo(
    () => DESTINATIONS.map((d) => ({ ...d, pt: project(d.lat, d.lon) })),
    [],
  );
  const [active, setActive] = useState<number | null>(0);
  const current = active === null ? null : dests[active];

  return (
    <div className="card-surface relative overflow-hidden p-5 sm:p-8">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Global reach · Origin Lagos
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            From West Africa to the rest of the world.
          </h3>
        </div>
        <p className="text-xs text-muted-foreground sm:text-right">
          Tap a city to inspect the corridor.
        </p>
      </div>

      <div className="relative mt-6">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full"
          role="img"
          aria-label="World map showing Neumosoft delivery corridors from Lagos"
        >
          <defs>
            <radialGradient id="originGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--blue-glow)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--blue-glow)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--blue-glow)" stopOpacity="0.0" />
              <stop offset="20%" stopColor="var(--blue-glow)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--cyan-glow)" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* faint lat/long grid */}
          <g stroke="var(--hairline)" strokeWidth="0.5" opacity="0.55">
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={(i + 1) * (H / 8)} x2={W} y2={(i + 1) * (H / 8)} />
            ))}
            {Array.from({ length: 11 }).map((_, i) => (
              <line key={`v${i}`} x1={(i + 1) * (W / 12)} y1="0" x2={(i + 1) * (W / 12)} y2={H} />
            ))}
          </g>

          {/* continents as dot fields */}
          <g fill="currentColor" className="text-foreground" opacity="0.35">
            {CONTINENT_DOTS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={1.1} />
            ))}
          </g>

          {/* arcs */}
          <g fill="none" strokeLinecap="round">
            {dests.map((d, i) => {
              const path = arcPath(origin, d.pt);
              const isActive = active === i;
              return (
                <g key={d.name}>
                  {/* base arc */}
                  <path d={path} stroke="var(--hairline)" strokeWidth={isActive ? 1.4 : 0.8} />
                  {/* animated highlight */}
                  <motion.path
                    d={path}
                    stroke="url(#arcGrad)"
                    strokeWidth={isActive ? 2 : 1.2}
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: isActive ? 1 : 0.55 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{
                      duration: 1.8,
                      delay: 0.15 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </g>
              );
            })}
          </g>

          {/* origin */}
          <g>
            <circle cx={origin.x} cy={origin.y} r="36" fill="url(#originGlow)" />
            <motion.circle
              cx={origin.x}
              cy={origin.y}
              r="6"
              fill="var(--blue-glow)"
              animate={{ r: [6, 11, 6], opacity: [0.9, 0.4, 0.9] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle cx={origin.x} cy={origin.y} r="3.2" fill="currentColor" className="text-foreground" />
            <text
              x={origin.x + 10}
              y={origin.y + 4}
              fontSize="11"
              fontFamily="var(--font-mono)"
              fill="currentColor"
              className="text-foreground"
            >
              LOS · Lagos
            </text>
          </g>

          {/* destinations */}
          {dests.map((d, i) => {
            const isActive = active === i;
            return (
              <g
                key={d.name}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                tabIndex={0}
              >
                <circle cx={d.pt.x} cy={d.pt.y} r={isActive ? 14 : 9} fill="transparent" />
                <motion.circle
                  cx={d.pt.x}
                  cy={d.pt.y}
                  r={isActive ? 5.5 : 3.5}
                  fill="var(--foreground)"
                  animate={{ scale: isActive ? [1, 1.2, 1] : 1 }}
                  transition={{ duration: 1.4, repeat: isActive ? Infinity : 0 }}
                />
                <circle
                  cx={d.pt.x}
                  cy={d.pt.y}
                  r={isActive ? 10 : 6}
                  fill="none"
                  stroke="var(--blue-glow)"
                  strokeOpacity={isActive ? 0.9 : 0.35}
                  strokeWidth="1"
                />
                <text
                  x={d.pt.x + 9}
                  y={d.pt.y - 7}
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  fill="currentColor"
                  className="text-foreground"
                  opacity={isActive ? 1 : 0.7}
                >
                  {d.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* corridor readout */}
      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Active corridor
          </div>
          <div className="mt-2 text-lg font-semibold tracking-tight">
            Lagos <span className="text-muted-foreground">→</span> {current?.name ?? "—"}
            {current && (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                · {current.country}
              </span>
            )}
          </div>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            {current?.note ?? "Hover a node to inspect a route."}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {dests.map((d, i) => (
            <button
              key={d.name}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className="rounded-full border hairline px-3 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors"
              style={{
                background: active === i ? "var(--gradient-brand)" : "transparent",
                color: active === i ? "var(--primary-foreground)" : "var(--muted-foreground)",
              }}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
