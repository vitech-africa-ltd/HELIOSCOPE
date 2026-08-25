import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Starfield from "./components/Starfield";
import Orrery from "./components/Orrery";
import WeatherBoard from "./components/WeatherBoard";
import RegistryView from "./components/RegistryView";
import InfoPanel from "./components/InfoPanel";
import ControlDeck from "./components/ControlDeck";
import AboutPage from "./components/AboutPage";
import { ALL_BODIES, PLANETS, ROLES, type RoleId } from "./data/planets";

const BASE_DAYS_PER_SECOND = 20; // à ×1, une seconde réelle = 20 jours simulés

type View = "carte" | "meteo" | "registre";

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

const ViewIcon = ({ v, className }: { v: View; className?: string }) => {
  const common = { className, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5 };
  if (v === "carte")
    return (
      <svg {...common}>
        <circle cx="8" cy="8" r="2" fill="currentColor" stroke="none" />
        <circle cx="8" cy="8" r="5.5" strokeDasharray="2.5 2" />
        <circle cx="13" cy="5.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  if (v === "meteo")
    return (
      <svg {...common}>
        <path d="M4.5 11.5a3 3 0 11.5-5.95A3.75 3.75 0 0112.3 7a2.5 2.5 0 01-.55 4.95z" strokeLinejoin="round" />
        <path d="M6.5 13.5l.8-1.6M9.7 13.5l.8-1.6" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M2.5 4h11M2.5 8h11M2.5 12h11" strokeLinecap="round" />
      <circle cx="5" cy="4" r="1" fill="currentColor" stroke="none" />
      <circle cx="5" cy="8" r="1" fill="currentColor" stroke="none" />
      <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
};

const VIEWS: { id: View; label: string; desc: string; key: string }[] = [
  { id: "carte", label: "Carte", desc: "L'orrery en temps réel", key: "—" },
  { id: "meteo", label: "Météo", desc: "Bulletin des huit mondes", key: "M" },
  { id: "registre", label: "Registre", desc: "Comparatif des neuf corps", key: "R" },
];

/** Menu des trois vues — indicateur ambre coulissant, réutilisé desktop et mobile. */
function ViewTabs({
  view,
  setView,
  className,
}: {
  view: View;
  setView: (v: View) => void;
  className?: string;
}) {
  const idx = VIEWS.findIndex((v) => v.id === view);
  return (
    <nav
      aria-label="Navigation principale"
      className={`relative grid grid-cols-3 rounded-full border border-line bg-panel p-1 ${className ?? ""}`}
    >
      <span
        aria-hidden
        className="absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/3)] rounded-full border border-faint/40 bg-raised shadow-[0_2px_12px_rgba(0,0,0,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,0.9,0.3,1)]"
        style={{ transform: `translateX(${idx * 100}%)` }}
      />
      {VIEWS.map((v) => (
        <button
          key={v.id}
          onClick={() => setView(v.id)}
          aria-current={view === v.id ? "page" : undefined}
          className={`relative z-10 flex h-9 items-center justify-center gap-1.5 rounded-full px-2 font-mono text-[10px] tracking-[0.14em] transition-colors sm:px-4 sm:text-[10px] sm:tracking-[0.18em] ${
            view === v.id ? "font-semibold text-solar" : "text-dim hover:text-ink"
          }`}
        >
          <ViewIcon v={v.id} className="h-3.5 w-3.5" />
          {v.label.toUpperCase()}
        </button>
      ))}
    </nav>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      title={`${label} (touche : ${label[0]})`}
      className={`flex h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-[10px] tracking-[0.18em] transition-colors ${
        on ? "border-solar/50 bg-raised text-solar" : "border-line text-dim hover:border-faint hover:text-ink"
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
  const [view, setView] = useState<View>("carte");
  const [role, setRole] = useState<RoleId>("astronaute");
  const [aboutOpen, setAboutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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

  /* clavier : espace · échap · m/r/t/l · 0–8 */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.code === "Space" && tag !== "BUTTON" && tag !== "INPUT") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === "Escape") {
        if (menuOpen) setMenuOpen(false);
        else if (aboutOpen) setAboutOpen(false);
        else setSelectedId(null);
      } else if (tag !== "INPUT" && tag !== "BUTTON") {
        if (e.key === "t" || e.key === "T") setShowTrails((v) => !v);
        else if (e.key === "l" || e.key === "L") setShowLabels((v) => !v);
        else if (e.key === "m" || e.key === "M") setView((v) => (v === "meteo" ? "carte" : "meteo"));
        else if (e.key === "r" || e.key === "R") setView((v) => (v === "registre" ? "carte" : "registre"));
        else if (e.key === "0") setSelectedId("sun");
        else {
          const n = parseInt(e.key, 10);
          if (n >= 1 && n <= PLANETS.length) setSelectedId(PLANETS[n - 1].id);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aboutOpen, menuOpen]);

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

  const openBodyOnMap = (id: string) => {
    setSelectedId(id);
    setView("carte");
  };

  return (
    <div
      ref={rootRef}
      onMouseMove={onPointerMove}
      className="relative flex h-dvh flex-col overflow-hidden bg-void font-sans text-ink"
    >
      <Starfield />

      {/* entête + navigation */}
      <header className="relative z-20 flex h-[58px] shrink-0 items-center justify-between gap-3 border-b border-line bg-panel/70 px-4 backdrop-blur-sm sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Logo />
          <div className="hidden min-w-0 leading-tight sm:block">
            <div className="truncate font-display text-[13px] font-bold tracking-[0.26em] text-ink">
              HELIOSCOPE
            </div>
            <div className="truncate font-mono text-[9px] tracking-[0.3em] text-faint">
              ORRERY · MÉTÉO SPATIALE
            </div>
          </div>
        </div>

        {/* menu principal — desktop */}
        <ViewTabs view={view} setView={setView} className="hidden md:grid" />

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* profils d'observateur */}
          <div className="hidden h-8 items-center rounded-full border border-line bg-panel p-[3px] lg:flex">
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
                <span className="hidden xl:inline">{r.short}</span>
              </button>
            ))}
          </div>

          <div className="hidden h-8 items-center gap-2 rounded-full border border-line px-3 xl:flex">
            <span className={`h-1.5 w-1.5 rounded-full ${playing ? "status-blip bg-mint" : "bg-solar"}`} />
            <span className="font-mono text-[10px] tracking-[0.22em] text-dim">
              {playing ? "LIVE" : "PAUSE"}
            </span>
          </div>

          <button
            onClick={() => setAboutOpen(true)}
            className="hidden h-8 items-center rounded-full border border-solar/50 bg-solar/10 px-3 font-mono text-[10px] font-semibold tracking-[0.18em] text-solar transition-colors hover:bg-solar/20 sm:flex"
          >
            À PROPOS
          </button>

          {/* bouton menu — mobile */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            className={`flex h-9 shrink-0 items-center gap-2.5 rounded-full border px-3.5 transition-colors lg:hidden ${
              menuOpen
                ? "border-solar/60 bg-solar/10 text-solar"
                : "border-line text-ink hover:border-faint"
            }`}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 right-0 top-1/2 h-[1.5px] rounded-full bg-current transition-transform duration-300 ${
                  menuOpen ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute left-0 right-0 top-1/2 h-[1.5px] rounded-full bg-current transition-transform duration-300 ${
                  menuOpen ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </span>
            <span className="font-mono text-[10px] font-semibold tracking-[0.22em]">MENU</span>
          </button>
        </div>
      </header>

      {/* barre de navigation — visible sous 768 px */}
      <div className="relative z-20 shrink-0 border-b border-line bg-panel/70 px-3 py-2 backdrop-blur-sm md:hidden">
        <ViewTabs view={view} setView={setView} className="w-full" />
      </div>

      {/* scène + panneau */}
      <div className="relative z-10 flex min-h-0 flex-1">
        <main className="relative min-w-0 flex-1">
          <div className={view === "carte" ? "h-full" : "hidden"}>
            <Orrery
              simDays={simDays}
              selectedId={selectedId}
              onSelect={setSelectedId}
              showLabels={showLabels}
              trailDays={trailDays}
            />
          </div>
          {view === "meteo" && (
            <WeatherBoard simDays={simDays} selectedId={selectedId} onSelect={openBodyOnMap} />
          )}
          {view === "registre" && (
            <RegistryView simDays={simDays} selectedId={selectedId} onOpenBody={openBodyOnMap} />
          )}
        </main>

        {view === "carte" &&
          (selectedBody ? (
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
          ))}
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
        onSelectId={(id) => {
          setSelectedId(id);
          setView("carte");
        }}
      />

      {/* tiroir de navigation — mobile */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fade-in absolute inset-0 bg-void/80 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="menu-in absolute inset-y-0 right-0 flex w-[88%] max-w-[360px] flex-col border-l border-line bg-abyss/95">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Logo />
                <span className="font-display text-[12px] font-bold tracking-[0.26em] text-ink">HELIOSCOPE</span>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Fermer le menu"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-dim"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* vues */}
            <nav aria-label="Navigation mobile" className="px-3 pt-4">
              {VIEWS.map((v, i) => (
                <button
                  key={v.id}
                  onClick={() => {
                    setView(v.id);
                    setMenuOpen(false);
                  }}
                  className={`stat-in flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors ${
                    view === v.id ? "bg-raised" : "hover:bg-raised/50"
                  }`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <span className={`font-mono text-[11px] font-semibold ${view === v.id ? "text-solar" : "text-faint"}`}>
                    0{i + 1}
                  </span>
                  <span className={`shrink-0 ${view === v.id ? "text-solar" : "text-dim"}`}>
                    <ViewIcon v={v.id} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block font-display text-[16px] font-bold ${view === v.id ? "text-solar" : "text-ink"}`}>
                      {v.label}
                    </span>
                    <span className="block text-[12px] text-dim">{v.desc}</span>
                  </span>
                  {view === v.id && <span className="h-1.5 w-1.5 rounded-full bg-solar" />}
                </button>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setAboutOpen(true);
                }}
                className="stat-in flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors hover:bg-raised/50"
                style={{ animationDelay: "180ms" }}
              >
                <span className="font-mono text-[11px] font-semibold text-faint">04</span>
                <svg className="h-5 w-5 text-dim" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="8" cy="8" r="5.8" />
                  <path d="M8 7.2v3.4" strokeLinecap="round" />
                  <circle cx="8" cy="5" r="0.9" fill="currentColor" stroke="none" />
                </svg>
                <span className="flex-1">
                  <span className="block font-display text-[16px] font-bold text-ink">À propos</span>
                  <span className="block text-[12px] text-dim">Sources, échelles & contrôles</span>
                </span>
              </button>
            </nav>

            {/* profils */}
            <div className="mt-4 border-t border-linesoft px-5 pt-4">
              <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-faint">Profil d'observateur</div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                      role === r.id ? "border-faint bg-raised" : "border-line bg-panel/60"
                    }`}
                  >
                    <span style={{ color: r.color }}>
                      <RoleIcon id={r.id} className="h-4 w-4" />
                    </span>
                    <span className={`text-[12px] font-semibold ${role === r.id ? "text-ink" : "text-dim"}`}>
                      {r.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* affichages */}
            <div className="mt-4 flex items-center gap-2 border-t border-linesoft px-5 pt-4">
              <Toggle on={showTrails} onClick={() => setShowTrails((v) => !v)} label="TRAILS" />
              <Toggle on={showLabels} onClick={() => setShowLabels((v) => !v)} label="LABELS" />
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-line px-5 py-4">
              <div className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${playing ? "status-blip bg-mint" : "bg-solar"}`} />
                <span className="font-mono text-[10px] tracking-[0.22em] text-dim">
                  {playing ? "LIVE SIM" : "PAUSE"}
                </span>
              </div>
              <span className="font-mono text-[9px] tracking-[0.18em] text-faint">
                AN {String(Math.floor(simDays / 365.25)).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      )}

      {aboutOpen && <AboutPage onClose={() => setAboutOpen(false)} />}
    </div>
  );
}
