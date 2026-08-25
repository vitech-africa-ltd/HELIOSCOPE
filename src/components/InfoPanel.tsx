import type { CSSProperties } from "react";
import {
  ALL_BODIES,
  AU_IN_MKM,
  EARTH_DIAMETER_KM,
  JUPITER_DIAMETER_KM,
  NEPTUNE_AU,
  NEPTUNE_PERIOD_DAYS,
  PLANETS,
  RADIATION_LABELS,
  ROLES,
  formatKm,
  formatPeriod,
  formatTemp,
  liveTemp,
  liveWind,
  type Body,
  type RoleId,
} from "../data/planets";

interface InfoPanelProps {
  body: Body | null;
  simDays: number;
  role: RoleId;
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

/** 5 segments de radiation, colorés selon la sévérité. */
function RadiationMeter({ level }: { level: number }) {
  const color = level >= 5 ? "#ff6d5e" : level >= 4 ? "#f08a2e" : level >= 3 ? "#ffc45e" : "#8fd8c7";
  return (
    <div className="flex items-center gap-2">
      <div className="flex flex-1 gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-1.5 flex-1 rounded-sm transition-colors"
            style={{ background: i <= level ? color : "#172140" }}
          />
        ))}
      </div>
      <span className="font-mono text-[10px] font-semibold tracking-[0.12em]" style={{ color }}>
        {RADIATION_LABELS[level - 1]}
      </span>
    </div>
  );
}

function GuidePanel({ role, onSelect }: { role: RoleId; onSelect: (id: string) => void }) {
  const activeRole = ROLES.find((r) => r.id === role) ?? ROLES[0];
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-linesoft p-5 pb-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-solar">Journal de bord</span>
          <span
            className="rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em]"
            style={{ borderColor: `${activeRole.color}66`, color: activeRole.color }}
          >
            {activeRole.label}
          </span>
        </div>
        <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-ink">
          Huit mondes, un regard
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-dim">{activeRole.tagline}</p>
      </div>

      {/* aperçu système */}
      <div className="grid grid-cols-3 gap-px border-b border-linesoft bg-linesoft">
        {[
          { n: "1", l: "ÉTOILE G2V" },
          { n: "8", l: "PLANÈTES" },
          { n: "2", l: "CORPS MINEURS*" },
        ].map((s, i) => (
          <div key={s.l} className="stat-in bg-panel px-3 py-3 text-center" style={{ animationDelay: `${80 + i * 60}ms` }}>
            <div className="font-display text-xl font-bold text-ink">{s.n}</div>
            <div className="mt-0.5 font-mono text-[8.5px] tracking-[0.18em] text-faint">{s.l}</div>
          </div>
        ))}
      </div>

      {/* registre */}
      <div className="slim-scroll min-h-0 flex-1 overflow-y-auto">
        <div className="flex items-center gap-2 px-5 pt-3.5 font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
          <span className="w-[38%]">Corps</span>
          <span className="w-[26%] text-right">Dist · UA</span>
          <span className="flex-1 text-right">Période</span>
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
                {b.kind === "star" ? "0,00" : b.distanceAU.toLocaleString("fr-FR")}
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
          * CEINTURE D'ASTÉROÏDES + COMÈTE PÉRIODIQUE SUR LA CARTE
        </div>
      </div>

      <div className="border-t border-linesoft p-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10px] tracking-[0.14em] text-faint">
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">ESPACE</kbd> PAUSE</span>
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">1–8</kbd> CHOISIR</span>
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">M</kbd> MÉTÉO</span>
          <span><kbd className="rounded border border-line bg-raised px-1.5 py-0.5 text-dim">ÉCHAP</kbd> FERMER</span>
        </div>
        <div className="mt-2.5 font-mono text-[9px] tracking-[0.16em] text-faint/80">
          DONNÉES · NASA PLANETARY FACT SHEET
        </div>
      </div>
    </div>
  );
}

export default function InfoPanel({ body, simDays, role, onClose, onSelect }: InfoPanelProps) {
  if (!body) return <GuidePanel role={role} onSelect={onSelect} />;

  const isStar = body.kind === "star";
  const earthRatio = body.diameterKm / EARTH_DIAMETER_KM;
  const jupiterRatio = body.diameterKm / JUPITER_DIAMETER_KM;
  const planetIndex = isStar ? null : PLANETS.findIndex((p) => p.id === body.id) + 1;
  const activeRole = ROLES.find((r) => r.id === role) ?? ROLES[0];
  const note = body.personas[role];
  const w = body.weather;
  const seed = planetIndex ?? 0;
  const tempNow = liveTemp(w, simDays, seed);
  const windNow = liveWind(w, simDays, seed);
  const warming = Math.cos(simDays * 0.55 + seed * 1.7) > 0;

  const distanceText =
    body.distanceNote ??
    `${body.distanceAU.toLocaleString("fr-FR")} UA · ${(body.distanceAU * AU_IN_MKM).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} M km`;

  const angleDeg =
    !isStar && body.periodDays > 0
      ? (((body.startAngleDeg + (360 * simDays) / body.periodDays) % 360) + 360) % 360
      : null;

  return (
    <div key={body.id} className="slim-scroll h-full overflow-y-auto">
      <div className="p-5">
        {/* entête */}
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
            aria-label="Fermer le panneau"
            className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-dim transition-colors hover:border-faint hover:text-ink"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* note de terrain */}
        <p
          className="stat-in mt-4 border-l-2 pl-3 text-[13px] leading-relaxed text-dim"
          style={{ borderColor: body.color, animationDelay: "40ms" }}
        >
          {body.fact}
        </p>

        {/* 01 · signes vitaux */}
        <div className="mt-6">
          <SectionHead index="01" title="Signes vitaux" />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Diamètre" value={formatKm(body.diameterKm)} delay={100} />
            <Stat label="Dist. au Soleil" value={distanceText} delay={140} />
            <Stat label="Période orbitale" value={body.periodNote ?? formatPeriod(body.periodDays)} delay={180} />
            <Stat label="Durée du jour" value={body.rotationLabel} delay={220} />
          </div>
        </div>

        {/* 02 · profil physique */}
        <div className="mt-6">
          <SectionHead index="02" title="Profil physique" />
          <div className="stat-in rounded-lg border border-linesoft bg-raised/40 px-3.5 py-1" style={{ animationDelay: "260ms" }}>
            <Row k="Masse" v={body.massLabel} />
            <Row k="Gravité" v={body.gravityLabel} />
            <Row k="Vitesse orbitale" v={body.velocityLabel} />
            <Row k="Inclinaison axiale" v={body.tiltLabel} />
            <Row k="Excentricité" v={body.eccentricityLabel} />
            <Row k="Temp. moyenne" v={body.tempLabel} />
            <Row k="Lunes" v={body.moonsLabel} />
          </div>
        </div>

        {/* 03 · échelle relative */}
        <div className="mt-6">
          <SectionHead index="03" title="Échelle relative" />
          <div className="space-y-4">
            <Bar
              label="Taille"
              value={
                isStar
                  ? "9,7× Jupiter"
                  : `${earthRatio >= 10 ? earthRatio.toFixed(0).replace(".", ",") : earthRatio.toFixed(2).replace(".", ",")}× la Terre`
              }
              width={isStar ? 100 : Math.sqrt(jupiterRatio) * 100}
              color={body.color}
              delay={320}
            />
            <Bar
              label="Distance"
              value={isStar ? "centre du système" : `${((body.distanceAU / NEPTUNE_AU) * 100) | 0} % de Neptune`}
              width={isStar ? 2 : (body.distanceAU / NEPTUNE_AU) * 100}
              color={body.color}
              delay={370}
            />
            <Bar
              label="Durée d'année"
              value={isStar ? "galactique" : `${((body.periodDays / NEPTUNE_PERIOD_DAYS) * 100) | 0} % de Neptune`}
              width={isStar ? 100 : Math.sqrt(body.periodDays / NEPTUNE_PERIOD_DAYS) * 100}
              color={body.color}
              delay={420}
            />
          </div>
        </div>

        {/* 04 · télémétrie */}
        {angleDeg !== null && (
          <div className="mt-6">
            <SectionHead index="04" title="Télémétrie en direct" />
            <div className="stat-in rounded-lg border border-linesoft bg-raised/50 p-3.5" style={{ animationDelay: "460ms" }}>
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Position orbitale</span>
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
                <span>{((simDays / body.periodDays) | 0)} RÉVOLUTIONS ÉCOULÉES</span>
                <span>{(360 / body.periodDays).toLocaleString("fr-FR", { maximumFractionDigits: 3 })}°/JOUR</span>
              </div>
            </div>
          </div>
        )}

        {/* 05 · météo */}
        <div className="mt-6">
          <SectionHead index="05" title="Bulletin météo" />
          <div
            className="stat-in rounded-lg border border-linesoft bg-raised/50 p-3.5"
            style={{ animationDelay: "500ms", borderLeftColor: body.color, borderLeftWidth: 2 }}
          >
            {isStar ? (
              <>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Vent solaire</span>
                  <span className="font-mono text-[18px] font-semibold text-solar">
                    ≈ {Math.round(400 + 14 * Math.sin(simDays * 0.07))} km/s
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px] tracking-[0.12em] text-dim">
                  <div className="rounded border border-linesoft bg-panel px-2 py-1.5">CYCLE 25 · EN COURS</div>
                  <div className="rounded border border-linesoft bg-panel px-2 py-1.5">RAYONNEMENT : SOURCE</div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Température</span>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="font-mono text-[22px] font-semibold leading-none text-ink">
                        {formatTemp(tempNow)}
                        <span className="text-[12px] text-dim"> °C</span>
                      </span>
                      <span
                        className="font-mono text-[11px]"
                        style={{ color: warming ? "#f08a2e" : "#7fb4f5" }}
                        title={warming ? "réchauffement" : "refroidissement"}
                      >
                        {warming ? "▲" : "▼"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-line"
                      style={{ background: w.sky.color }}
                    />
                    <span className="font-mono text-[10px] tracking-[0.1em] text-dim">{w.sky.label}</span>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">Vent</span>
                    <span className="font-mono text-[11px] text-ink">
                      {windNow.toLocaleString("fr-FR")} km/h
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">Pression</span>
                    <span className="font-mono text-[11px] text-ink">{w.pressure}</span>
                  </div>
                </div>
                <div className="mt-3">
                  <RadiationMeter level={w.radiation} />
                </div>
              </>
            )}
            <p className="mt-3 border-t border-linesoft pt-2.5 text-[12px] leading-relaxed text-dim">
              {w.headline}
            </p>
          </div>
        </div>

        {/* 06 · regard du profil */}
        <div className="mt-6">
          <SectionHead index="06" title={`Regard ${activeRole.label}`} />
          <div
            className="stat-in rounded-lg border border-linesoft bg-raised/50 p-3.5"
            style={{ animationDelay: "540ms", borderLeftColor: activeRole.color, borderLeftWidth: 2 }}
          >
            <span
              className="inline-block rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em]"
              style={{ borderColor: `${activeRole.color}66`, color: activeRole.color }}
            >
              {note.badge}
            </span>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-dim">{note.text}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between pb-1">
          <span className="font-mono text-[9px] tracking-[0.16em] text-faint/80">
            DONNÉES · NASA PLANETARY FACT SHEET
          </span>
          <button
            onClick={onClose}
            className="font-mono text-[10px] tracking-[0.18em] text-dim transition-colors hover:text-solar"
          >
            RETOUR AU REGISTRE →
          </button>
        </div>
      </div>
    </div>
  );
}
