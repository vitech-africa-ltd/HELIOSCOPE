import {
  ALL_BODIES,
  AU_IN_MKM,
  RADIATION_LABELS,
  formatKm,
  formatPeriod,
  formatTemp,
  liveTemp,
  type Body,
  type WeatherTone,
} from "../data/planets";

interface RegistryViewProps {
  simDays: number;
  selectedId: string | null;
  onOpenBody: (id: string) => void;
}

const TONE: Record<WeatherTone, { text: string; border: string; bg: string }> = {
  ok: { text: "text-mint", border: "border-mint/40", bg: "bg-mint/10" },
  warn: { text: "text-solar", border: "border-solar/40", bg: "bg-solar/10" },
  danger: { text: "text-alert", border: "border-alert/40", bg: "bg-alert/10" },
};

const fmtAU = (au: number) =>
  au === 0 ? "—" : `${au.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} UA`;

function StatusChip({ b }: { b: Body }) {
  const t = TONE[b.weather.status.tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] ${t.text} ${t.border} ${t.bg}`}
    >
      <span className={`h-1 w-1 rounded-full ${b.weather.status.tone === "ok" ? "bg-mint" : b.weather.status.tone === "warn" ? "bg-solar" : "bg-alert"}`} />
      {b.weather.status.label}
    </span>
  );
}

export default function RegistryView({ simDays, selectedId, onOpenBody }: RegistryViewProps) {
  return (
    <div className="slim-scroll h-full overflow-y-auto">
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-12 pt-6 sm:px-6">
        {/* entête */}
        <div className="rise-in">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-solar">
                Registre du système
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
                Neuf corps, une famille
              </h2>
              <p className="mt-2 max-w-[520px] text-[13.5px] leading-relaxed text-dim">
                Comparatif complet du Soleil et des huit planètes. Cliquez sur une ligne pour ouvrir le corps
                sur la carte orbitale.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { n: "9", l: "CORPS SUIVIS" },
                { n: "288", l: "LUNES" },
                { n: "×77", l: "PLAGE DE DISTANCES" },
                { n: "1", l: "ÉTOILE G2V" },
              ].map((c, i) => (
                <div
                  key={c.l}
                  className="stat-in rounded-lg border border-linesoft bg-panel/80 px-3.5 py-2 text-center"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="font-display text-[17px] font-bold leading-none text-ink">{c.n}</div>
                  <div className="mt-1 font-mono text-[8px] tracking-[0.18em] text-faint">{c.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* table — écrans moyens et plus */}
        <div className="mt-6 hidden overflow-hidden rounded-xl border border-line bg-panel/60 md:block">
          {/* ligne de titres */}
          <div className="grid grid-cols-[48px_1.5fr_1fr_1.1fr_1.2fr_0.9fr_1fr_1.3fr_28px] items-center gap-3 border-b border-line bg-raised/60 px-4 py-2.5">
            {["Nº", "Corps", "Diamètre", "Distance", "Période orbitale", "Gravité", "Temp. live", "Statut météo", ""].map(
              (h, i) => (
                <span key={i} className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                  {h}
                </span>
              )
            )}
          </div>

          {ALL_BODIES.map((b, i) => {
            const selected = selectedId === b.id;
            const w = b.weather;
            const tempNow = liveTemp(w, simDays, i);
            const radColor =
              w.radiation >= 5 ? "#ff6d5e" : w.radiation >= 4 ? "#f08a2e" : w.radiation >= 3 ? "#ffc45e" : "#8fd8c7";

            return (
              <button
                key={b.id}
                onClick={() => onOpenBody(b.id)}
                className={`stat-in group grid w-full grid-cols-[48px_1.5fr_1fr_1.1fr_1.2fr_0.9fr_1fr_1.3fr_28px] items-center gap-3 border-b border-linesoft/70 px-4 py-3 text-left transition-all duration-200 last:border-b-0 hover:bg-raised/60 ${
                  selected ? "bg-raised/70" : ""
                }`}
                style={{ animationDelay: `${80 + i * 45}ms` }}
              >
                <span
                  className="font-mono text-[11px] font-semibold"
                  style={{ color: selected ? b.color : undefined }}
                >
                  {String(i).padStart(2, "0")}
                </span>

                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
                    style={{
                      background: `radial-gradient(circle at 32% 30%, ${b.color}, ${b.colorDeep})`,
                      boxShadow: `0 0 10px ${b.color}55`,
                    }}
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-[14px] font-semibold text-ink group-hover:text-white">
                      {b.name}
                    </span>
                    <span className="block truncate font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                      {b.typeLabel}
                    </span>
                  </span>
                </span>

                <span className="font-mono text-[12px] text-dim">{formatKm(b.diameterKm)}</span>

                <span className="font-mono text-[12px] text-dim">
                  {fmtAU(b.distanceAU)}
                  {b.distanceAU > 0 && (
                    <span className="block text-[9.5px] text-faint">
                      {(b.distanceAU * AU_IN_MKM).toLocaleString("fr-FR", { maximumFractionDigits: 0 })} M km
                    </span>
                  )}
                </span>

                <span className="font-mono text-[12px] text-dim">
                  {b.kind === "star" ? b.periodNote : formatPeriod(b.periodDays)}
                </span>

                <span className="font-mono text-[12px] text-dim">{b.gravityLabel}</span>

                <span className="font-mono text-[13px] font-semibold text-ink">
                  {formatTemp(tempNow)}
                  <span className="text-[10px] font-normal text-dim"> °C</span>
                </span>

                <span className="flex items-center gap-2">
                  <StatusChip b={b} />
                  <span className="hidden font-mono text-[8px] tracking-[0.1em] xl:inline" style={{ color: radColor }}>
                    {RADIATION_LABELS[w.radiation - 1]}
                  </span>
                </span>

                <svg
                  className="h-3.5 w-3.5 justify-self-end text-faint opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            );
          })}
        </div>

        {/* cartes — mobile */}
        <div className="mt-5 space-y-2.5 md:hidden">
          {ALL_BODIES.map((b, i) => {
            const selected = selectedId === b.id;
            const tempNow = liveTemp(b.weather, simDays, i);
            return (
              <button
                key={b.id}
                onClick={() => onOpenBody(b.id)}
                className={`stat-in w-full rounded-xl border p-4 text-left transition-colors active:bg-raised/70 ${
                  selected ? "border-faint bg-raised/70" : "border-line bg-panel/70"
                }`}
                style={{ animationDelay: `${60 + i * 50}ms` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{
                        background: `radial-gradient(circle at 32% 30%, ${b.color}, ${b.colorDeep})`,
                        boxShadow: `0 0 10px ${b.color}55`,
                      }}
                    />
                    <span>
                      <span className="block text-[15px] font-bold text-ink">{b.name}</span>
                      <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                        {b.typeLabel}
                      </span>
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-[16px] font-semibold leading-none text-ink">
                      {formatTemp(tempNow)}
                      <span className="text-[10px] font-normal text-dim"> °C</span>
                    </div>
                    <div className="mt-1">
                      <StatusChip b={b} />
                    </div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-linesoft pt-2.5">
                  {[
                    ["Diamètre", formatKm(b.diameterKm)],
                    ["Distance", fmtAU(b.distanceAU)],
                    ["Période", b.kind === "star" ? b.periodNote : formatPeriod(b.periodDays)],
                    ["Gravité", b.gravityLabel],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-faint">{k}</span>
                      <span className="truncate font-mono text-[11px] text-dim">{v}</span>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] tracking-[0.18em] text-faint">
          <span>TEMPÉRATURES LIÉES AU CHRONO DE SIMULATION</span>
          <span>SOURCES · NASA PLANETARY FACT SHEET</span>
        </div>
      </div>
    </div>
  );
}
