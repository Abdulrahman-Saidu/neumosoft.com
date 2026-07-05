import { useMemo, useState } from "react";
import { motion } from "framer-motion";

/**
 * Nigeria-focused reach map. Origin: Kaduna. Highlights the northern
 * corridor plus federal capital and a north-central node.
 *
 * Projection: simple equirectangular clipped to Nigeria bbox.
 *   lon 2.7 → 14.7   (12°)
 *   lat 4.0 → 14.0   (10°)
 */
const W = 1000;
const H = 780;
const LON_MIN = 2.7;
const LON_MAX = 14.7;
const LAT_MIN = 4.0;
const LAT_MAX = 14.0;
const project = (lat: number, lon: number) => ({
  x: ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * W,
  y: ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * H,
});

const ORIGIN = { name: "Kaduna", region: "HQ · Kaduna State", lat: 10.5222, lon: 7.4383 };

type City = { name: string; region: string; lat: number; lon: number; note: string };
const DESTINATIONS: City[] = [
  { name: "Abuja",       region: "FCT",             lat: 9.0765,  lon: 7.3986,  note: "Federal capital · gov & enterprise deployments" },
  { name: "Kano",        region: "Kano State",      lat: 12.0022, lon: 8.5920,  note: "Northern commerce hub · fintech rollouts" },
  { name: "Sokoto",      region: "Sokoto State",    lat: 13.0059, lon: 5.2476,  note: "North-west identity & utility programs" },
  { name: "Maiduguri",   region: "Borno State",     lat: 11.8311, lon: 13.1510, note: "North-east field operations & resilience" },
  { name: "Jos",         region: "Plateau State",   lat: 9.8965,  lon: 8.8583,  note: "Cross-industry SaaS · engineering community" },
  { name: "Ilorin",      region: "Kwara State",     lat: 8.4966,  lon: 4.5421,  note: "North-central gateway · logistics" },
  { name: "Lagos",       region: "Lagos State",     lat: 6.5244,  lon: 3.3792,  note: "Commercial capital · fintech & platform partners" },
  { name: "Ibadan",      region: "Oyo State",       lat: 7.3776,  lon: 3.9470,  note: "South-west enterprise & academic deployments" },
  { name: "Benin City",  region: "Edo State",       lat: 6.3350,  lon: 5.6037,  note: "Mid-west utility & government systems" },
  { name: "Port Harcourt", region: "Rivers State",  lat: 4.8156,  lon: 7.0498,  note: "Energy corridor · industrial automation" },
  { name: "Enugu",       region: "Enugu State",     lat: 6.5244,  lon: 7.5086,  note: "South-east SaaS & developer community" },
  { name: "Calabar",     region: "Cross River",     lat: 4.9589,  lon: 8.3269,  note: "South-south trade & tourism platforms" },
];

/** Nigeria outline — traced from official state-boundary reference. [lat, lon] pairs, clockwise from NW. */
const NIGERIA_OUTLINE: Array<[number, number]> = [
  // North-west (Sokoto / Kebbi border with Niger Republic)
  [13.35, 4.05], [13.75, 5.10], [13.70, 6.00], [13.30, 6.75],
  // North (Katsina / Jigawa / Yobe border)
  [13.55, 7.35], [13.30, 8.20], [13.10, 9.10], [13.45, 10.10],
  // North-east (Borno horn around Lake Chad)
  [13.30, 11.05], [12.85, 12.30], [13.15, 13.05], [13.60, 13.65],
  [12.90, 14.05], [12.30, 14.55], [11.65, 14.20], [11.00, 13.70],
  // East (Adamawa / Taraba border with Cameroon)
  [10.50, 13.85], [10.15, 13.30], [9.55, 13.10], [8.80, 12.85],
  [8.10, 12.00], [7.20, 11.55], [6.55, 11.10], [6.20, 10.15],
  // South-east (Cross River / Akwa Ibom coast)
  [5.55, 9.10], [4.80, 8.55], [4.40, 8.30], [4.30, 7.85],
  // South coast (Bayelsa / Delta / Lagos)
  [4.25, 7.15], [4.35, 6.35], [4.50, 5.55], [5.60, 5.05],
  [5.40, 4.55], [4.65, 4.10], [4.20, 3.55], [4.35, 2.85],
  // West (Ogun / Oyo / Kwara border with Benin)
  [5.40, 2.75], [6.90, 2.75], [8.20, 2.80], [9.10, 3.20],
  [10.05, 3.55], [10.85, 3.55], [11.55, 3.60], [12.30, 3.75],
  [12.75, 4.00], [13.35, 4.05],
];

/** Interior dot field for texture (uses a rough bbox and cheap point-in-polygon). */
function pointInPolygon(px: number, py: number, poly: Array<[number, number]>) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [yi, xi] = poly[i];
    const [yj, xj] = poly[j];
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

const INTERIOR_DOTS = (() => {
  const pts: Array<[number, number]> = [];
  const step = 0.45;
  for (let lat = LAT_MIN; lat <= LAT_MAX; lat += step) {
    for (let lon = LON_MIN; lon <= LON_MAX; lon += step) {
      if (pointInPolygon(lon, lat, NIGERIA_OUTLINE)) {
        // sprinkle
        const h = Math.abs(Math.sin(lat * 12.9898 + lon * 78.233) * 43758.5453) % 1;
        if (h < 0.75) {
          const { x, y } = project(lat, lon);
          pts.push([x, y]);
        }
      }
    }
  }
  return pts;
})();

const OUTLINE_PATH = (() => {
  const first = project(NIGERIA_OUTLINE[0][0], NIGERIA_OUTLINE[0][1]);
  let d = `M ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  for (let i = 1; i < NIGERIA_OUTLINE.length; i++) {
    const p = project(NIGERIA_OUTLINE[i][0], NIGERIA_OUTLINE[i][1]);
    d += ` L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }
  return d + " Z";
})();

/** Curved arc from origin to destination. */
function arcPath(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;
  const lift = Math.min(200, dist * 0.4);
  const cx = mx + nx * lift;
  const cy = my + ny * lift - 20;
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
}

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
            Reach · Origin Kaduna, Nigeria
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Built in Kaduna. Deployed nationwide.
          </h3>
        </div>
        <p className="text-xs text-muted-foreground sm:text-right">
          Tap a state capital to inspect the corridor.
        </p>
      </div>

      <div className="relative mt-6">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full"
          role="img"
          aria-label="Map of Nigeria showing Neumosoft delivery corridors from Kaduna"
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
            <linearGradient id="landGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--blue-glow)" stopOpacity="0.10" />
              <stop offset="100%" stopColor="var(--blue-glow)" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Nigeria filled outline */}
          <path
            d={OUTLINE_PATH}
            fill="url(#landGrad)"
            stroke="var(--blue-glow)"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />

          {/* Interior dot texture */}
          <g fill="currentColor" className="text-foreground" opacity="0.28">
            {INTERIOR_DOTS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={1.2} />
            ))}
          </g>

          {/* Coverage band callout */}
          <text
            x={W - 12} y={24}
            fontSize="11" fontFamily="var(--font-mono)"
            textAnchor="end"
            fill="currentColor" className="text-muted-foreground"
            opacity="0.8"
          >
            NATIONWIDE COVERAGE · NIGERIA
          </text>

          {/* Arcs */}
          <g fill="none" strokeLinecap="round">
            {dests.map((d, i) => {
              const path = arcPath(origin, d.pt);
              const isActive = active === i;
              return (
                <g key={d.name}>
                  <path d={path} stroke="var(--hairline)" strokeWidth={isActive ? 1.6 : 0.9} />
                  <motion.path
                    d={path}
                    stroke="url(#arcGrad)"
                    strokeWidth={isActive ? 2.2 : 1.3}
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: isActive ? 1 : 0.6 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{
                      duration: 1.6,
                      delay: 0.15 + i * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </g>
              );
            })}
          </g>

          {/* Origin — Kaduna */}
          <g>
            <circle cx={origin.x} cy={origin.y} r="50" fill="url(#originGlow)" />
            <motion.circle
              cx={origin.x} cy={origin.y} r="8"
              fill="var(--blue-glow)"
              animate={{ r: [8, 14, 8], opacity: [0.9, 0.4, 0.9] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle cx={origin.x} cy={origin.y} r="4.2" fill="currentColor" className="text-foreground" />
            <text
              x={origin.x + 12} y={origin.y - 10}
              fontSize="13" fontFamily="var(--font-display)"
              fontWeight="600"
              fill="currentColor" className="text-foreground"
            >
              KADUNA · HQ
            </text>
            <text
              x={origin.x + 12} y={origin.y + 6}
              fontSize="10" fontFamily="var(--font-mono)"
              fill="currentColor" className="text-muted-foreground"
            >
              Hafsat Plaza 4 · Constitution Rd
            </text>
          </g>

          {/* Destinations */}
          {dests.map((d, i) => {
            const isActive = active === i;
            // dodge label based on relative x so labels stay inside frame
            const labelLeft = d.pt.x > W * 0.75;
            return (
              <g
                key={d.name}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                tabIndex={0}
              >
                <circle cx={d.pt.x} cy={d.pt.y} r={isActive ? 16 : 11} fill="transparent" />
                <motion.circle
                  cx={d.pt.x} cy={d.pt.y}
                  r={isActive ? 6 : 4}
                  fill="var(--foreground)"
                  animate={{ scale: isActive ? [1, 1.25, 1] : 1 }}
                  transition={{ duration: 1.4, repeat: isActive ? Infinity : 0 }}
                />
                <circle
                  cx={d.pt.x} cy={d.pt.y}
                  r={isActive ? 12 : 7}
                  fill="none"
                  stroke="var(--blue-glow)"
                  strokeOpacity={isActive ? 0.9 : 0.4}
                  strokeWidth="1"
                />
                <text
                  x={d.pt.x + (labelLeft ? -10 : 10)}
                  y={d.pt.y - 8}
                  fontSize="12"
                  fontFamily="var(--font-mono)"
                  textAnchor={labelLeft ? "end" : "start"}
                  fill="currentColor" className="text-foreground"
                  opacity={isActive ? 1 : 0.85}
                >
                  {d.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Corridor readout */}
      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Active corridor
          </div>
          <div className="mt-2 text-lg font-semibold tracking-tight">
            Kaduna <span className="text-muted-foreground">→</span> {current?.name ?? "—"}
            {current && (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                · {current.region}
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
