import { useMemo, useState } from "react";
import {
  ALL_BODIES,
  PLANETS,
  SUN,
  SUN_RADIUS,
  bodyRadius,
  orbitRadius,
} from "../data/planets";

const C = 500; // viewBox centre

/* comet (short-period, sun-focused ellipse) */
const CA = 285; // semi-major axis
const CE = 0.62; // eccentricity
const CPHI = (-32 * Math.PI) / 180; // orientation
const CT = 1400; // orbital period in sim days

interface OrreryProps {
  simDays: number;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export default function Orrery({ simDays, selectedId, onSelect }: OrreryProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const asteroids = useMemo(
    () =>
      Array.from({ length: 150 }, (_, i) => {
        const rnd = (n: number) => {
          const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
          return x - Math.floor(x);
        };
        const a = rnd(1) * Math.PI * 2;
        const r = 205 + rnd(2) * 38;
        return {
          x: C + r * Math.cos(a),
          y: C + r * Math.sin(a),
          s: 0.5 + rnd(3) * 1.1,
          o: 0.12 + rnd(4) * 0.33,
        };
      }),
    []
  );

  const ticks = useMemo(
    () =>
      Array.from({ length: 96 }, (_, i) => {
        const a = (i / 96) * Math.PI * 2;
        const long = i % 8 === 0;
        const r1 = long ? 473 : 479.5;
        return {
          x1: C + r1 * Math.cos(a),
          y1: C + r1 * Math.sin(a),
          x2: C + 486 * Math.cos(a),
          y2: C + 486 * Math.sin(a),
          long,
        };
      }),
    []
  );

  const cometOrbitPath = useMemo(() => {
    const parts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const th = (i / 120) * Math.PI * 2;
      const r = (CA * (1 - CE * CE)) / (1 + CE * Math.cos(th));
      parts.push(
        `${i === 0 ? "M" : "L"}${(C + r * Math.cos(th + CPHI)).toFixed(1)} ${(
          C + r * Math.sin(th + CPHI)
        ).toFixed(1)}`
      );
    }
    return parts.join(" ") + " Z";
  }, []);

  /* live comet state (Kepler-ish: equation of centre for variable speed) */
  const meanAnomaly = (2 * Math.PI * simDays) / CT + 1.35;
  const theta = meanAnomaly + 2 * CE * Math.sin(meanAnomaly);
  const cr = (CA * (1 - CE * CE)) / (1 + CE * Math.cos(theta));
  const cx = C + cr * Math.cos(theta + CPHI);
  const cy = C + cr * Math.sin(theta + CPHI);
  const tailLen = Math.min(120, Math.max(22, 9000 / cr));
  const tailOp = Math.min(0.85, Math.max(0.18, 1.25 - cr / 520));
  const tailAng = (Math.atan2(cy - C, cx - C) * 180) / Math.PI;

  const sunSelected = selectedId === SUN.id;

  return (
    <div className="relative h-full w-full">
      <svg
        viewBox="0 0 1000 1000"
        className="h-full w-full select-none"
        onClick={() => onSelect(null)}
        role="img"
        aria-label="Top-down map of the Solar System"
      >
        <defs>
          {ALL_BODIES.map((b) => (
            <radialGradient key={b.id} id={`grad-${b.id}`} cx="35%" cy="32%" r="78%">
              <stop offset="0%" stopColor={b.color} />
              <stop offset="100%" stopColor={b.colorDeep} />
            </radialGradient>
          ))}
          <radialGradient id="grad-sun-core" cx="42%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#fff7d1" />
            <stop offset="45%" stopColor="#ffd469" />
            <stop offset="80%" stopColor="#ff9d2e" />
            <stop offset="100%" stopColor="#f26d1d" />
          </radialGradient>
          <radialGradient id="sun-inner">
            <stop offset="0%" stopColor="#ffcf6e" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ffcf6e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sun-outer">
            <stop offset="0%" stopColor="#ff9d2e" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#ff9d2e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="comet-glow">
            <stop offset="0%" stopColor="#bfe8ff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#bfe8ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="comet-tail" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#cdeaff" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#cdeaff" stopOpacity="0" />
          </linearGradient>
          <filter id="soft-blur" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* instrument tick ring */}
        <g>
          <circle cx={C} cy={C} r={486} fill="none" stroke="#1c2848" strokeWidth="1" strokeOpacity="0.8" />
          {ticks.map((t, i) => (
            <line
              key={i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.long ? "#33427a" : "#22305c"}
              strokeWidth={t.long ? 1.4 : 1}
            />
          ))}
        </g>

        {/* orbit guides */}
        {PLANETS.map((p) => {
          const r = orbitRadius(p.distanceAU);
          const active = selectedId === p.id;
          const hovered = hoveredId === p.id;
          return (
            <g key={`orbit-${p.id}`}>
              {active && (
                <circle cx={C} cy={C} r={r} fill="none" stroke={p.color} strokeOpacity="0.13" strokeWidth="7" />
              )}
              <circle
                className="orbit-ring"
                cx={C}
                cy={C}
                r={r}
                fill="none"
                stroke={active || hovered ? p.color : "#243157"}
                strokeOpacity={active ? 0.95 : hovered ? 0.7 : 0.6}
                strokeWidth={active ? 1.5 : 1}
              />
            </g>
          );
        })}

        {/* asteroid belt, slowly shepherded around */}
        <g transform={`rotate(${(simDays * 0.05) % 360} ${C} ${C})`}>
          {asteroids.map((a, i) => (
            <circle key={i} cx={a.x} cy={a.y} r={a.s} fill="#8b93a8" opacity={a.o} />
          ))}
        </g>

        {/* comet */}
        <path d={cometOrbitPath} fill="none" stroke="#7fb4f5" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="2 7" />
        <g transform={`translate(${cx} ${cy}) rotate(${tailAng})`} pointerEvents="none">
          <polygon points={`-2,-5.5 ${tailLen},-1.4 ${tailLen},1.4 -2,5.5`} fill="url(#comet-tail)" opacity={tailOp} />
        </g>
        <g pointerEvents="none">
          <circle cx={cx} cy={cy} r={9} fill="url(#comet-glow)" />
          <circle cx={cx} cy={cy} r={2.6} fill="#e8f7ff" />
        </g>

        {/* the Sun */}
        <g
          transform={`translate(${C} ${C})`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(SUN.id);
          }}
          onMouseEnter={() => setHoveredId(SUN.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <g className="planet-node">
            <circle r={SUN_RADIUS + 16} fill="transparent" pointerEvents="all" />
            <circle className="sun-halo" r={66} fill="url(#sun-outer)" />
            <circle r={44} fill="url(#sun-inner)" />
            <circle r={SUN_RADIUS} fill="url(#grad-sun-core)" />
            {sunSelected && (
              <circle r={SUN_RADIUS + 9} fill="none" stroke="#ffc45e" strokeOpacity="0.9" strokeWidth="1.2" strokeDasharray="3 6" strokeLinecap="round">
                <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="16s" repeatCount="indefinite" />
              </circle>
            )}
          </g>
          <text
            y={SUN_RADIUS + 26}
            textAnchor="middle"
            className="body-label font-mono"
            fontSize="12"
            letterSpacing="2.5"
            fill={sunSelected ? "#ffc45e" : "#8b93a8"}
            opacity={sunSelected || hoveredId === SUN.id ? 1 : 0.55}
          >
            SUN
          </text>
        </g>

        {/* planets */}
        {PLANETS.map((p) => {
          const r = orbitRadius(p.distanceAU);
          const angle = ((p.startAngleDeg + (360 * simDays) / p.periodDays) * Math.PI) / 180;
          const x = C + r * Math.cos(angle);
          const y = C + r * Math.sin(angle);
          const vr = bodyRadius(p.diameterKm);
          const selected = selectedId === p.id;
          const hovered = hoveredId === p.id;

          return (
            <g
              key={p.id}
              transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(p.id);
              }}
              onMouseEnter={() => setHoveredId(p.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <g className="planet-node">
                <circle r={Math.max(vr + 9, 16)} fill="transparent" pointerEvents="all" />
                <circle r={vr * 2.1} fill={p.color} opacity={selected ? 0.24 : hovered ? 0.18 : 0.09} filter="url(#soft-blur)" />
                {p.hasRing && (
                  <g transform="rotate(-16)" opacity={selected || hovered ? 1 : 0.85}>
                    <ellipse rx={vr * 2.05} ry={vr * 0.6} fill="none" stroke="#d9c08a" strokeOpacity="0.75" strokeWidth="2.6" />
                    <ellipse rx={vr * 1.58} ry={vr * 0.44} fill="none" stroke="#c4a86e" strokeOpacity="0.5" strokeWidth="1.2" />
                  </g>
                )}
                <circle r={vr} fill={`url(#grad-${p.id})`} />
                {selected && (
                  <circle r={vr + 6.5} fill="none" stroke={p.color} strokeOpacity="0.95" strokeWidth="1.1" strokeDasharray="3 6" strokeLinecap="round">
                    <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="14s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
              <text
                y={-(vr + 11)}
                textAnchor="middle"
                className="body-label font-mono"
                fontSize="13"
                letterSpacing="2"
                fill={selected ? p.color : "#94a0bc"}
                opacity={selected ? 1 : hovered ? 0.95 : 0.55}
              >
                {p.name.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>

      {/* cartographic HUD notes */}
      <div className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.22em] text-faint">
        ORBIT SPACING √-COMPRESSED · BODIES NOT TO SCALE
      </div>
      <div className="pointer-events-none absolute right-4 top-3 hidden font-mono text-[10px] tracking-[0.22em] text-faint sm:block">
        TOP-DOWN · ECLIPTIC PLANE
      </div>
      <div className="pointer-events-none absolute left-4 top-3 hidden items-center gap-4 font-mono text-[10px] tracking-[0.18em] text-faint md:flex">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-px w-5 border-t border-dashed border-signal/50" /> ASTEROID BELT
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal/80" /> SHORT-PERIOD COMET
        </span>
      </div>
    </div>
  );
}
