import { PLANETS, RADIATION_LABELS, formatTemp, liveTemp, liveWind, type WeatherTone } from "../data/planets";

interface WeatherBoardProps {
  simDays: number;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const TONE: Record<WeatherTone, { text: string; border: string; bg: string; dot: string }> = {
  ok: { text: "text-mint", border: "border-mint/40", bg: "bg-mint/10", dot: "bg-mint" },
  warn: { text: "text-solar", border: "border-solar/40", bg: "bg-solar/10", dot: "bg-solar" },
  danger: { text: "text-alert", border: "border-alert/40", bg: "bg-alert/10", dot: "bg-alert" },
};

const FLARES = ["C3.2", "M1.4", "X1.1", "M5.8", "C7.9", "M2.6"];

function SolarTile({ label, value, unit, delay }: { label: string; value: string; unit?: string; delay: number }) {
  return (
    <div className="stat-in rounded-lg border border-linesoft bg-panel/80 px-3.5 py-2.5" style={{ animationDelay: `${delay}ms` }}>
      <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">{label}</div>
      <div className="mt-1 font-mono text-[15px] font-semibold text-ink">
        {value}
        {unit && <span className="ml-1 text-[10px] font-normal text-dim">{unit}</span>}
      </div>
    </div>
  );
}

export default function WeatherBoard({ simDays, selectedId, onSelect }: WeatherBoardProps) {
  const years = Math.floor(simDays / 365.25);
  const days = Math.floor(simDays - years * 365.25);

  /* activité solaire « en direct » */
  const sunspots = Math.round(108 + 48 * Math.sin(simDays * 0.013 + 1.7));
  const solarWind = Math.round(402 + 38 * Math.sin(simDays * 0.07 + 0.4));
  const kp = Math.max(1, Math.min(6, 3 + Math.round(2 * Math.sin(simDays * 0.031 + 2))));
  const flare = FLARES[Math.floor(simDays / 27) % FLARES.length];

  return (
    <div className="slim-scroll h-full overflow-y-auto">
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-10 pt-5 sm:px-6">
        {/* bulletin général */}
        <div className="rise-in">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-solar">
                Bulletin météorologique
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
                Système solaire · {PLANETS.length} mondes sous surveillance
              </h2>
            </div>
            <div className="text-right">
              <div className="font-mono text-[13px] font-medium tracking-[0.14em] text-solar">
                AN {String(years).padStart(2, "0")} · J {String(days).padStart(3, "0")}
              </div>
              <div className="font-mono text-[9px] tracking-[0.22em] text-faint">
                RELEVÉS LIÉS AU CHRONO DE SIMULATION
              </div>
            </div>
          </div>

          {/* activité solaire */}
          <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
            <SolarTile label="Taches solaires" value={String(sunspots)} delay={60} />
            <SolarTile label="Vent solaire" value={String(solarWind)} unit="km/s" delay={100} />
            <div className="stat-in rounded-lg border border-linesoft bg-panel/80 px-3.5 py-2.5" style={{ animationDelay: "140ms" }}>
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">Indice géomagnétique Kp</div>
              <div className="mt-2 flex items-center gap-1">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="h-2.5 flex-1 rounded-sm"
                    style={{ background: i <= kp ? (kp >= 5 ? "#ff6d5e" : kp >= 4 ? "#f08a2e" : "#ffc45e") : "#172140" }}
                  />
                ))}
                <span className="ml-1.5 font-mono text-[13px] font-semibold text-ink">{kp}</span>
              </div>
            </div>
            <SolarTile label="Dernière éruption" value={`Classe ${flare}`} delay={180} />
          </div>
        </div>

        {/* cartes planétaires */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {PLANETS.map((p, i) => {
            const w = p.weather;
            const selected = selectedId === p.id;
            const tone = TONE[w.status.tone];
            const tempNow = liveTemp(w, simDays, i + 1);
            const windNow = liveWind(w, simDays, i + 1);
            const warming = Math.cos(simDays * 0.55 + (i + 1) * 1.7) > 0;
            const radColor =
              w.radiation >= 5 ? "#ff6d5e" : w.radiation >= 4 ? "#f08a2e" : w.radiation >= 3 ? "#ffc45e" : "#8fd8c7";
            const wide = p.id === "venus" || p.id === "jupiter";

            return (
              <button
                key={p.id}
                onClick={() => onSelect(p.id)}
                className={`stat-in group relative rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                  selected
                    ? "border-faint bg-raised/70 shadow-[0_10px_36px_rgba(0,0,0,0.5)]"
                    : "border-line bg-panel/70 hover:bg-raised/60"
                } ${wide ? "xl:col-span-2" : ""}`}
                style={{ animationDelay: `${140 + i * 60}ms`, ["--glow" as never]: `${p.color}22` }}
              >
                {/* halo au survol */}
                <span
                  className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ boxShadow: `inset 0 0 0 1px ${p.color}55, 0 12px 40px ${p.color}1a` }}
                />

                {/* entête */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full"
                      style={{
                        background: `radial-gradient(circle at 32% 30%, ${p.color}, ${p.colorDeep})`,
                        boxShadow: `0 0 10px ${p.color}66`,
                      }}
                    />
                    <span className="font-display text-[15px] font-bold tracking-tight text-ink">{p.name}</span>
                  </div>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] ${tone.text} ${tone.border} ${tone.bg}`}
                  >
                    {w.status.label}
                  </span>
                </div>

                {/* température + ciel */}
                <div className="mt-3.5 flex items-end justify-between gap-3">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">Température</div>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="font-mono text-[26px] font-semibold leading-none text-ink">
                        {formatTemp(tempNow)}
                        <span className="text-[13px] font-normal text-dim"> °C</span>
                      </span>
                      <span className="font-mono text-[12px]" style={{ color: warming ? "#f08a2e" : "#7fb4f5" }}>
                        {warming ? "▲" : "▼"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pb-1">
                    <span
                      className="h-4 w-4 rounded-full border border-line"
                      style={{ background: w.sky.color, boxShadow: `0 0 10px ${w.sky.color}44` }}
                    />
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-dim">{w.sky.label}</span>
                  </div>
                </div>

                {/* vent */}
                <div className="mt-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">Vent</span>
                    <span className="font-mono text-[11px] font-medium text-ink">
                      {windNow.toLocaleString("fr-FR")} km/h
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-raised">
                    <div
                      className="h-full rounded-full transition-[width] duration-300"
                      style={{
                        width: `${Math.max(2, (windNow / 2100) * 100)}%`,
                        background: `linear-gradient(90deg, ${p.colorDeep}, ${p.color})`,
                      }}
                    />
                  </div>
                </div>

                {/* pression + radiation */}
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                    Pression <span className="ml-1 text-[10.5px] normal-case tracking-normal text-ink">{w.pressure}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span
                        key={s}
                        className="h-1.5 w-2.5 rounded-sm"
                        style={{ background: s <= w.radiation ? radColor : "#172140" }}
                      />
                    ))}
                    <span className="ml-1 font-mono text-[8.5px] font-semibold tracking-[0.1em]" style={{ color: radColor }}>
                      {RADIATION_LABELS[w.radiation - 1]}
                    </span>
                  </span>
                </div>

                {/* manchette */}
                <p className="mt-3 border-t border-linesoft pt-2.5 text-[12px] leading-relaxed text-dim">
                  {w.headline}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] tracking-[0.18em] text-faint">
          <span>CLIQUEZ SUR UNE CARTE POUR OUVRIR LA FICHE COMPLÈTE</span>
          <span>TEMPÉRATURES & VENTS OSCILLENT AVEC LE CHRONO · VALEURS NASA PFS</span>
        </div>
      </div>
    </div>
  );
}
