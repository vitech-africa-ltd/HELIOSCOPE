import type { CSSProperties } from "react";
import {
  ALL_BODIES,
  AU_IN_MKM,
  EARTH_DIAMETER_KM,
  JUPITER_DIAMETER_KM,
  NEPTUNE_AU,
  NEPTUNE_PERIOD_DAYS,
  PLANETS,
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

function SectionHead({ index, title }: { index: string; title: string }) {
  return (
    <div className="stat-in mb-3 flex items-center gap-2.5" style={{ animationDelay: "60ms" }}>
      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-solar">{index}</span>
      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-dim">{title}</span>
      <span className="h-px flex-1 bg-linesoft" />
    </div>
  );
}

function Stat({ label, value, delay }: { label: string; value: string; delay: number }) {
  return (
    <div className="stat-in rounded-lg border border-linesoft bg-raised/50 px-3 py-2.5" style={{ animationDelay: `${delay}ms` }}>
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">{label}</div>
      <div className="mt-1 text-[13px] font-semibold leading-snug text-ink">{value}</div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-linesoft/70 py-[7px] last:border-b-0">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">{k}</span>
      <span className="text-right text-[12.5px] font-medium text-ink">{v}</span>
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
        <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-solar">Mission briefing</div>
        <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-ink">
          Survey the eight worlds
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-dim">
          Select any body on the chart — or from the register below — to open its data sheet.
          Motion runs on true relative orbital periods: Mercury laps 687 times per Neptune year.
        </p>
      </div>

      {/* system overview */}
      <div className="grid grid-cols-3 gap-px border-b border-linesoft bg-linesoft">
        {[
          { n: "1", l: "G2V STAR" },
          { n: "8", l: "PLANETS" },
          { n: "2", l: "MINOR BODIES*" },
        ].map((s, i) => (
          <div key={s.l} className="stat-in bg-panel px-3 py-3 text-center" style={{ animationDelay: `${80 + i * 60}ms` }}>
            <div className="font-display text-xl font-bold text-ink">{s.n}</div>
            <div className="mt-0.5 font-mono text-[8.5px] tracking-[0.18em] text-faint">{s.l}</div>
          </div>
        ))}
      </div>

      {/* body register */}
      <div className="slim-scroll min-h-0 flex-1 overflow-y-auto">
        <div className="flex items-center gap-2 px-5 pt-3.5 font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
          <span className="w-[38%]">Body</span>
          <span className="w-[26%] text-right">Dist · AU</span>
          <span className="flex-1 text-right">Period</span>
        </div>
        <div className="px-3 pb-2 pt-1">
          {ALL_BODIES.map((b, i) => (
            <button
              key={b.id}
              onClick={() => onSelect(b.id)}
              className="stat-in group flex w-full items-center gap-2 rounded-lg px-2 py-[7px] text-left transition-colors hover:bg-raised"
              style={{ animationDelay: `${140 + i * 40}ms` }}
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: `radial-gradient(circle at 32% 30%, ${b.color}, ${b.colorDeep})` }}
              />
              <span className="w-[38%] truncate text-[13px] font-semibold text-ink group-hover:text-white">
                {b.name}
              </span>
              <span className="w-[26%] text-right font-mono text-[11px] text-dim">
                {b.kind === "star" ? "0.00" : b.distanceAU.toFixed(2)}
              </span>
              <span className="flex-1 text-right font-mono text-[11px] text-dim">
                {b.kind === "star" ? "—" : formatPeriod(b.periodDays)}
              </span>
              <svg
                className="h-3 w-3 shrink-0 text-faint opacity-0 transition-opacity group-hover:opacity-100"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
        <div className="px-5 pb-3 font-mono text-[9px] tracking-[0.14em] text-faint">
          * ASTEROID BELT + SHORT-PERIOD COMET SHOWN ON CHART
        </div>
      </div>

      <div className="border-t border-linesoft p-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10px] tracking-[0.14em] text-faint">
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">SPACE</kbd> PAUSE</span>
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">1–8</kbd> SELECT</span>
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">T</kbd> TRAILS</span>
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">L</kbd> LABELS</span>
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">ESC</kbd> CLOSE</span>
        </div>
        <div className="mt-2.5 font-mono text-[9px] tracking-[0.16em] text-faint/80">
          DATA · NASA PLANETARY FACT SHEET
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
  const planetIndex = isStar ? null : PLANETS.findIndex((p) => p.id === body.id) + 1;

  const distanceText =
    body.distanceNote ??
    `${body.distanceAU.toFixed(2)} AU · ${(body.distanceAU * AU_IN_MKM).toFixed(1)} M km`;

  const angleDeg =
    !isStar && body.periodDays > 0
      ? (((body.startAngleDeg + (360 * simDays) / body.periodDays) % 360) + 360) % 360
      : null;

  return (
    <div key={body.id} className="slim-scroll h-full overflow-y-auto">
      <div className="p-5">
        {/* header */}
        <div className="rise-in flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              {planetIndex !== null && (
                <span className="rounded border border-line bg-raised px-1.5 py-0.5 font-mono text-[9.5px] tracking-[0.14em] text-dim">
                  {String(planetIndex).padStart(2, "0")} / 08
                </span>
              )}
              <span
                className="inline-block rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em]"
                style={{ borderColor: `${body.color}66`, color: body.color }}
              >
                {body.typeLabel}
              </span>
            </div>
            <h2 className="mt-3 font-display text-[28px] font-bold leading-none tracking-tight text-ink">
              {body.name}
            </h2>
            <div className="mt-1.5 font-mono text-[10px] tracking-[0.16em] text-faint">
              {body.discovered.toUpperCase()}
            </div>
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
          style={{ borderColor: body.color, animationDelay: "40ms" }}
        >
          {body.fact}
        </p>

        {/* 01 · vitals */}
        <div className="mt-6">
          <SectionHead index="01" title="Vitals" />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Diameter" value={formatKm(body.diameterKm)} delay={100} />
            <Stat label="Dist. from Sun" value={distanceText} delay={140} />
            <Stat label="Orbital period" value={body.periodNote ?? formatPeriod(body.periodDays)} delay={180} />
            <Stat label="Day length" value={body.rotationLabel} delay={220} />
          </div>
        </div>

        {/* 02 · physical profile */}
        <div className="mt-6">
          <SectionHead index="02" title="Physical profile" />
          <div className="stat-in rounded-lg border border-linesoft bg-raised/40 px-3.5 py-1" style={{ animationDelay: "260ms" }}>
            <Row k="Mass" v={body.massLabel} />
            <Row k="Gravity" v={body.gravityLabel} />
            <Row k="Orbital velocity" v={body.velocityLabel} />
            <Row k="Axial tilt" v={body.tiltLabel} />
            <Row k="Eccentricity" v={body.eccentricityLabel} />
            <Row k="Mean temp" v={body.tempLabel} />
            <Row k="Moons" v={body.moonsLabel} />
          </div>
        </div>

        {/* 03 · relative scale */}
        <div className="mt-6">
          <SectionHead index="03" title="Relative scale" />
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
              delay={320}
            />
            <Bar
              label="Distance"
              value={isStar ? "system centre" : `${((body.distanceAU / NEPTUNE_AU) * 100) | 0}% of Neptune's`}
              width={isStar ? 2 : (body.distanceAU / NEPTUNE_AU) * 100}
              color={body.color}
              delay={370}
            />
            <Bar
              label="Year length"
              value={isStar ? "galactic" : `${((body.periodDays / NEPTUNE_PERIOD_DAYS) * 100) | 0}% of Neptune's`}
              width={isStar ? 100 : Math.sqrt(body.periodDays / NEPTUNE_PERIOD_DAYS) * 100}
              color={body.color}
              delay={420}
            />
          </div>
        </div>

        {/* 04 · live telemetry */}
        {angleDeg !== null && (
          <div className="mt-6">
            <SectionHead index="04" title="Live telemetry" />
            <div className="stat-in rounded-lg border border-linesoft bg-raised/50 p-3.5" style={{ animationDelay: "460ms" }}>
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Orbit position</span>
                <span className="font-mono text-[20px] font-semibold leading-none text-solar">
                  {angleDeg.toFixed(0)}°
                </span>
              </div>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-raised">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(angleDeg / 360) * 100}%`,
                    background: "linear-gradient(90deg, #f08a2e, #ffc45e)",
                  }}
                />
              </div>
              <div className="mt-2.5 flex justify-between font-mono text-[10px] tracking-[0.14em] text-faint">
                <span>{((simDays / body.periodDays) | 0)} REV ELAPSED</span>
                <span>{(360 / body.periodDays).toFixed(3)}°/DAY</span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between pb-1">
          <span className="font-mono text-[9px] tracking-[0.16em] text-faint/80">
            DATA · NASA PLANETARY FACT SHEET
          </span>
          <button
            onClick={onClose}
            className="font-mono text-[10px] tracking-[0.18em] text-dim transition-colors hover:text-solar"
          >
            RETURN TO SURVEY →
          </button>
        </div>
      </div>
    </div>
  );
}
