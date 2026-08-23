import type { CSSProperties } from "react";
import {
  ALL_BODIES,
  AU_IN_MKM,
  EARTH_DIAMETER_KM,
  JUPITER_DIAMETER_KM,
  NEPTUNE_AU,
  NEPTUNE_PERIOD_DAYS,
  formatKm,
  formatPeriod,
  type Body,
} from "../data/planets";

interface InfoPanelProps {
  body: Body | null;
  simDays: number;
  onClose: () => void;
  onSelect: (id: string) => void;
}

function Stat({ label, value, delay }: { label: string; value: string; delay: number }) {
  return (
    <div className="stat-in rounded-lg border border-linesoft bg-raised/50 px-3 py-2.5" style={{ animationDelay: `${delay}ms` }}>
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">{label}</div>
      <div className="mt-1 text-[13px] font-semibold leading-snug text-ink">{value}</div>
    </div>
  );
}

function Bar({
  label,
  value,
  width,
  color,
  delay,
}: {
  label: string;
  value: string;
  width: number;
  color: string;
  delay: number;
}) {
  return (
    <div className="stat-in" style={{ animationDelay: `${delay}ms` }}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">{label}</span>
        <span className="font-mono text-[11px] text-dim">{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-raised">
        <div
          className="grow-bar h-full rounded-full"
          style={{ "--w": `${Math.max(2, Math.min(100, width))}%`, background: color } as CSSProperties}
        />
      </div>
    </div>
  );
}

function GuidePanel({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-linesoft p-5 pb-4">
        <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-solar">Mission log</div>
        <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-ink">
          Chart the eight worlds
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-dim">
          Click any planet — or the Sun itself — to pull up its vital statistics. Watch a full
          orbit, then crank the rate and send Neptune laps around while Mercury blurs.
        </p>
      </div>
      <div className="slim-scroll min-h-0 flex-1 overflow-y-auto p-3">
        {ALL_BODIES.map((b, i) => (
          <button
            key={b.id}
            onClick={() => onSelect(b.id)}
            className="stat-in group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-raised"
            style={{ animationDelay: `${80 + i * 45}ms` }}
          >
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ background: `radial-gradient(circle at 32% 30%, ${b.color}, ${b.colorDeep})` }}
            />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-ink">{b.name}</span>
              <span className="block truncate font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                {b.typeLabel}
              </span>
            </span>
            <span className="font-mono text-[11px] text-dim">
              {b.kind === "star" ? "STAR" : `${b.distanceAU.toFixed(2)} AU`}
            </span>
            <svg
              className="h-3.5 w-3.5 text-faint opacity-0 transition-opacity group-hover:opacity-100"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
      </div>
      <div className="border-t border-linesoft p-4">
        <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.16em] text-faint">
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">SPACE</kbd> PAUSE</span>
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">ESC</kbd> CLOSE</span>
        </div>
      </div>
    </div>
  );
}

export default function InfoPanel({ body, simDays, onClose, onSelect }: InfoPanelProps) {
  if (!body) return <GuidePanel onSelect={onSelect} />;

  const isStar = body.kind === "star";
  const earthRatio = body.diameterKm / EARTH_DIAMETER_KM;
  const jupiterRatio = body.diameterKm / JUPITER_DIAMETER_KM;

  const distanceText =
    body.distanceNote ??
    `${body.distanceAU.toFixed(2)} AU · ${(body.distanceAU * AU_IN_MKM).toFixed(1)} M km`;

  const progress =
    !isStar && body.periodDays > 0
      ? (((body.startAngleDeg + (360 * simDays) / body.periodDays) % 360) + 360) % 360 / 3.6
      : null;

  return (
    <div key={body.id} className="slim-scroll h-full overflow-y-auto">
      <div className="p-5">
        {/* header */}
        <div className="rise-in flex items-start justify-between gap-3">
          <div>
            <span
              className="inline-block rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ borderColor: `${body.color}66`, color: body.color }}
            >
              {body.typeLabel}
            </span>
            <h2 className="mt-3 font-display text-[28px] font-bold leading-none tracking-tight text-ink">
              {body.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close panel"
            className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-dim transition-colors hover:border-faint hover:text-ink"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* field note */}
        <p
          className="stat-in mt-4 border-l-2 pl-3 text-[13px] leading-relaxed text-dim"
          style={{ borderColor: body.color, animationDelay: "60ms" }}
        >
          {body.fact}
        </p>

        {/* vitals */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Stat label="Diameter" value={formatKm(body.diameterKm)} delay={100} />
          <Stat label="Dist. from Sun" value={distanceText} delay={150} />
          <Stat label="Orbital period" value={body.periodNote ?? formatPeriod(body.periodDays)} delay={200} />
          <Stat label="Day length" value={body.rotationLabel} delay={250} />
          <Stat label="Moons" value={body.moonsLabel} delay={300} />
          <Stat label="Temperature" value={body.tempLabel} delay={350} />
        </div>

        {/* relative scale */}
        <div className="mt-6">
          <div className="stat-in mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-faint" style={{ animationDelay: "380ms" }}>
            Relative scale
          </div>
          <div className="space-y-4">
            <Bar
              label="Size"
              value={
                isStar
                  ? "9.7× Jupiter"
                  : `${earthRatio >= 10 ? earthRatio.toFixed(0) : earthRatio.toFixed(2)}× Earth`
              }
              width={isStar ? 100 : Math.sqrt(jupiterRatio) * 100}
              color={body.color}
              delay={420}
            />
            <Bar
              label="Distance"
              value={isStar ? "system centre" : `${(body.distanceAU / NEPTUNE_AU) * 100 | 0}% of Neptune's`}
              width={isStar ? 2 : (body.distanceAU / NEPTUNE_AU) * 100}
              color={body.color}
              delay={470}
            />
            <Bar
              label="Year length"
              value={isStar ? "galactic" : `${(body.periodDays / NEPTUNE_PERIOD_DAYS) * 100 | 0}% of Neptune's`}
              width={isStar ? 100 : Math.sqrt(body.periodDays / NEPTUNE_PERIOD_DAYS) * 100}
              color={body.color}
              delay={520}
            />
          </div>
        </div>

        {/* live orbital position */}
        {progress !== null && (
          <div className="mt-6 rounded-lg border border-linesoft bg-raised/50 p-3.5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                Orbit position · live
              </span>
              <span className="font-mono text-[12px] font-semibold text-solar">
                {(progress * 3.6).toFixed(0)}°
              </span>
            </div>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-raised">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #f08a2e, #ffc45e)",
                }}
              />
            </div>
            <div className="mt-2 font-mono text-[10px] tracking-[0.14em] text-faint">
              {((simDays / body.periodDays) | 0)} FULL {body.name.toUpperCase()} YEARS ELAPSED
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
