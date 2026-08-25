import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Starfield from "./components/Starfield";
import Orrery from "./components/Orrery";
import WeatherBoard from "./components/WeatherBoard";
import InfoPanel from "./components/InfoPanel";
import ControlDeck from "./components/ControlDeck";
import AboutPage from "./components/AboutPage";
import { ALL_BODIES, PLANETS, ROLES, type RoleId } from "./data/planets";

const BASE_DAYS_PER_SECOND = 20; // à ×1, une seconde réelle = 20 jours simulés

type Mode = "map" | "weather";

function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
      <circle cx="16" cy="16" r="14.5" stroke="#33427a" strokeWidth="1" />
      <ellipse cx="16" cy="16" rx="14.5" ry="6" stroke="#ffc45e" strokeOpacity="0.65" strokeWidth="1" transform="rotate(-18 16 16)" />
      <circle cx="16" cy="16" r="4.2" fill="#ffc45e" />
      <circle cx="27.4" cy="10.6" r="2" fill="#8fd8c7" />
    </svg>
  );
}

function RoleIcon({ id, className }: { id: RoleId; className?: string }) {
  const common = { className, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5 };
  switch (id) {
    case "astronaute":
      return (
        <svg {...common}>
          <circle cx="8" cy="8" r="5.2" />
          <path d="M4.6 9.6a3.6 3.6 0 016.8 0" strokeLinecap="round" />
          <path d="M8 2.8v-1M2.8 8h-1M14.2 8h-1" strokeLinecap="round" />
        </svg>
      );
    case "historien":
      return (
        <svg {...common}>
          <path d="M3.5 2.5h7a2 2 0 012 2v9h-7a2 2 0 01-2-2v-9z" strokeLinejoin="round" />
          <path d="M3.5 11.5a2 2 0 002 2h7" strokeLinecap="round" />
          <path d="M6 5.5h4M6 8h4" strokeLinecap="round" />
        </svg>
      );
    case "geographe":
      return (
        <svg {...common}>
          <circle cx="8" cy="8" r="5.5" />
          <ellipse cx="8" cy="8" rx="2.4" ry="5.5" />
          <path d="M2.8 6.2h10.4M2.8 9.8h10.4" strokeLinecap="round" />
        </svg>
      );
    case "astrophysicien":
      return (
        <svg {...common}>
          <circle cx="8" cy="8" r="1.6" fill="currentColor" stroke="none" />
          <ellipse cx="8" cy="8" rx="6" ry="2.4" />
          <ellipse cx="8" cy="8" rx="6" ry="2.4" transform="rotate(60 8 8)" />
          <ellipse cx="8" cy="8" rx="6" ry="2.4" transform="rotate(120 8 8)" />
        </svg>
      );
  }
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      title={`${label} (touche : ${label[0]})`}
      className={`flex h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-[10px] tracking-[0.18em] transition-colors ${
        on
          ? "border-solar/50 bg-raised text-solar"
          : "border-line text-dim hover:border-faint hover:text-ink"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full transition-colors ${on ? "bg-solar" : "bg-faint"}`} />
      {label}
    </button>
  );
}

export default function App() {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [simDays, setSimDays] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showTrails, setShowTrails] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [mode, setMode] = useState<Mode>("map");
  const [role, setRole] = useState<RoleId>("astronaute");
  const [aboutOpen, setAboutOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const playingRef = useRef(playing);
  const speedRef = useRef(speed);
  playingRef.current = playing;
  speedRef.current = speed;

  /* chrono de simulation */
  useEffect(() => {
    let raf = 0;
    let last: number | null = null;
    const loop = (t: number) => {
      if (last !== null && playingRef.current) {
        const dt = Math.min((t - last) / 1000, 0.1);
        setSimDays((d) => d + dt * BASE_DAYS_PER_SECOND * speedRef.current);
      }
      last = t;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* clavier : espace = lecture/pause · échap = fermer · t/l/m = vues · 0–8 = corps */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.code === "Space" && tag !== "BUTTON" && tag !== "INPUT") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === "Escape") {
        if (aboutOpen) setAboutOpen(false);
        else setSelectedId(null);
      } else if (tag !== "INPUT" && tag !== "BUTTON") {
        if (e.key === "t" || e.key === "T") setShowTrails((v) => !v);
        else if (e.key === "l" || e.key === "L") setShowLabels((v) => !v);
        else if (e.key === "m" || e.key === "M") setMode((m) => (m === "map" ? "weather" : "map"));
        else if (e.key === "0") setSelectedId("sun");
        else {
          const n = parseInt(e.key, 10);
          if (n >= 1 && n <= PLANETS.length) setSelectedId(PLANETS[n - 1].id);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aboutOpen]);

  /* parallaxe ambiante du champ d'étoiles */
  const onPointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--par-x", ((e.clientX - r.left) / r.width - 0.5).toFixed(4));
    el.style.setProperty("--par-y", ((e.clientY - r.top) / r.height - 0.5).toFixed(4));
  };

  const selectedBody = ALL_BODIES.find((b) => b.id === selectedId) ?? null;
  const trailDays = showTrails ? Math.min(simDays, 30 + 8 * speed) : 0;

  const modeBtn = (m: Mode, label: string, icon: ReactNode) => (
    <button
      key={m}
      onClick={() => setMode(m)}
      className={`flex h-8 items-center gap-1.5 px-3 font-mono text-[10px] tracking-[0.18em] transition-colors first:rounded-l-full last:rounded-r-full ${
        mode === m ? "bg-solar font-semibold text-void" : "text-dim hover:text-ink"
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div
      ref={rootRef}
      onMouseMove={onPointerMove}
      className="relative flex h-dvh flex-col overflow-hidden bg-void font-sans text-ink"
    >
      <Starfield />

      {/* entête */}
      <header className="relative z-20 flex h-[58px] shrink-0 items-center justify-between gap-3 border-b border-line bg-panel/70 px-4 backdrop-blur-sm sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Logo />
          <div className="min-w-0 leading-tight">
            <div className="truncate font-display text-[13px] font-bold tracking-[0.26em] text-ink">
              HELIOSCOPE
            </div>
            <div className="truncate font-mono text-[9px] tracking-[0.3em] text-faint">
              ORRERY · MÉTÉO SPATIALE
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* mode carte / météo */}
          <div className="flex h-8 items-center rounded-full border border-line bg-panel p-[3px]">
            {modeBtn(
              "map",
              "CARTE",
              <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="8" cy="8" r="2" fill="currentColor" stroke="none" />
                <circle cx="8" cy="8" r="5.5" strokeDasharray="2.5 2" />
                <circle cx="13" cy="5.5" r="1.2" fill="currentColor" stroke="none" />
              </svg>
            )}
            {modeBtn(
              "weather",
              "MÉTÉO",
              <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4.5 11.5a3 3 0 11.5-5.95A3.75 3.75 0 0112.3 7a2.5 2.5 0 01-.55 4.95z" strokeLinejoin="round" />
                <path d="M6.5 13.5l.8-1.6M9.7 13.5l.8-1.6" strokeLinecap="round" />
              </svg>
            )}
          </div>

          {/* profils d'observateur */}
          <div className="hidden h-8 items-center rounded-full border border-line bg-panel p-[3px] md:flex">
            {ROLES.map((r) => (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                title={r.label}
                className={`flex h-full items-center gap-1.5 rounded-full px-2.5 font-mono text-[9.5px] tracking-[0.14em] transition-colors ${
                  role === r.id ? "bg-raised font-semibold" : "text-dim hover:text-ink"
                }`}
                style={role === r.id ? { color: r.color } : undefined}
              >
                <RoleIcon id={r.id} className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">{r.short}</span>
              </button>
            ))}
          </div>

          <div className="hidden xl:flex xl:items-center xl:gap-2">
            <Toggle on={showTrails} onClick={() => setShowTrails((v) => !v)} label="TRAILS" />
            <Toggle on={showLabels} onClick={() => setShowLabels((v) => !v)} label="LABELS" />
          </div>

          <div className="hidden h-8 items-center gap-2 rounded-full border border-line px-3 sm:flex">
            <span className={`h-1.5 w-1.5 rounded-full ${playing ? "status-blip bg-mint" : "bg-solar"}`} />
            <span className="font-mono text-[10px] tracking-[0.22em] text-dim">
              {playing ? "LIVE" : "PAUSE"}
            </span>
          </div>

          <button
            onClick={() => setAboutOpen(true)}
            className="flex h-8 items-center gap-1.5 rounded-full border border-solar/50 bg-solar/10 px-3 font-mono text-[10px] font-semibold tracking-[0.18em] text-solar transition-colors hover:bg-solar/20"
          >
            À PROPOS
          </button>
        </div>
      </header>

      {/* barre de profils (mobile) */}
      <div className="slim-scroll relative z-20 flex gap-1.5 overflow-x-auto border-b border-line bg-panel/70 px-3 py-2 backdrop-blur-sm md:hidden">
        {ROLES.map((r) => (
          <button
            key={r.id}
            onClick={() => setRole(r.id)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] transition-colors ${
              role === r.id ? "border-faint bg-raised font-semibold" : "border-line text-dim"
            }`}
            style={role === r.id ? { color: r.color } : undefined}
          >
            <RoleIcon id={r.id} className="h-3.5 w-3.5" />
            {r.label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* scène + panneau */}
      <div className="relative z-10 flex min-h-0 flex-1">
        <main className="relative min-w-0 flex-1">
          <div className={mode === "map" ? "h-full" : "hidden"}>
            <Orrery
              simDays={simDays}
              selectedId={selectedId}
              onSelect={setSelectedId}
              showLabels={showLabels}
              trailDays={trailDays}
            />
          </div>
          {mode === "weather" && (
            <WeatherBoard simDays={simDays} selectedId={selectedId} onSelect={setSelectedId} />
          )}
        </main>

        {selectedBody ? (
          <aside className="sheet-up absolute inset-x-3 bottom-3 z-30 max-h-[58%] overflow-hidden rounded-xl border border-line bg-panel/95 shadow-2xl shadow-black/60 backdrop-blur-md lg:static lg:inset-auto lg:max-h-none lg:w-[360px] lg:shrink-0 lg:animate-none lg:rounded-none lg:border-0 lg:border-l lg:border-line lg:bg-panel/75 lg:backdrop-blur-sm xl:w-[384px]">
            <InfoPanel
              body={selectedBody}
              simDays={simDays}
              role={role}
              onClose={() => setSelectedId(null)}
              onSelect={setSelectedId}
            />
          </aside>
        ) : (
          <aside className="relative z-10 hidden w-[360px] shrink-0 border-l border-line bg-panel/75 lg:block xl:w-[384px]">
            <InfoPanel
              body={null}
              simDays={simDays}
              role={role}
              onClose={() => setSelectedId(null)}
              onSelect={setSelectedId}
            />
          </aside>
        )}
      </div>

      <ControlDeck
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        speed={speed}
        onSpeedChange={setSpeed}
        simDays={simDays}
        onReset={() => {
          setSimDays(0);
          setPlaying(true);
        }}
        selectedId={selectedId}
        onSelectId={setSelectedId}
      />

      {aboutOpen && <AboutPage onClose={() => setAboutOpen(false)} />}
    </div>
  );
}
