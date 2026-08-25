import { useEffect, useRef, useState, type MouseEvent } from "react";
import Starfield from "./components/Starfield";
import Orrery from "./components/Orrery";
import InfoPanel from "./components/InfoPanel";
import ControlDeck from "./components/ControlDeck";
import AboutPage from "./components/AboutPage";
import { ALL_BODIES, PLANETS, SUN } from "./data/planets";

const BASE_DAYS_PER_SECOND = 20; // at ×1, one real second = 20 simulated days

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

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      title={`Toggle ${label.toLowerCase()} (key: ${label[0]})`}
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
  const [showAbout, setShowAbout] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const playingRef = useRef(playing);
  const speedRef = useRef(speed);
  const aboutRef = useRef(showAbout);
  playingRef.current = playing;
  speedRef.current = speed;
  aboutRef.current = showAbout;

  /* simulation clock */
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

  /* keyboard: space = play/pause · esc = close · t = trails · l = labels · 0–8 = select body */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.code === "Space" && tag !== "BUTTON" && tag !== "INPUT") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === "Escape") {
        if (aboutRef.current) setShowAbout(false);
        else setSelectedId(null);
      } else if ((e.key === "t" || e.key === "T") && tag !== "INPUT") {
        setShowTrails((v) => !v);
      } else if ((e.key === "l" || e.key === "L") && tag !== "INPUT") {
        setShowLabels((v) => !v);
      } else if (/^[0-8]$/.test(e.key) && tag !== "INPUT") {
        const n = Number(e.key);
        setSelectedId(n === 0 ? SUN.id : PLANETS[n - 1].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ambient pointer parallax on the starfield (instrument stays fixed) */
  const onPointerMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--par-x", ((e.clientX - r.left) / r.width - 0.5).toFixed(4));
    el.style.setProperty("--par-y", ((e.clientY - r.top) / r.height - 0.5).toFixed(4));
  };

  const selectedBody = ALL_BODIES.find((b) => b.id === selectedId) ?? null;
  const trailDays = showTrails ? Math.min(simDays, 30 + 8 * speed) : 0;

  return (
    <div
      ref={rootRef}
      onMouseMove={onPointerMove}
      className="relative flex h-dvh flex-col overflow-hidden bg-void font-sans text-ink"
    >
      <Starfield />

      {/* header */}
      <header className="relative z-20 flex h-[58px] shrink-0 items-center justify-between gap-2 border-b border-line bg-panel/70 px-4 backdrop-blur-sm sm:gap-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Logo />
          <div className="min-w-0 leading-tight">
            <div className="truncate font-display text-[13px] font-bold tracking-[0.26em] text-ink">
              HELIOSCOPE
            </div>
            <div className="truncate font-mono text-[9px] tracking-[0.3em] text-faint">
              SOL SYSTEM · ORBITAL SURVEY
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden font-mono text-[10px] tracking-[0.18em] text-dim md:block">
            1s = {BASE_DAYS_PER_SECOND * speed} SIM DAYS
          </div>
          <div className="hidden sm:flex sm:gap-2">
            <Toggle on={showTrails} onClick={() => setShowTrails((v) => !v)} label="TRAILS" />
            <Toggle on={showLabels} onClick={() => setShowLabels((v) => !v)} label="LABELS" />
          </div>
          <div className="hidden h-8 items-center gap-2 rounded-full border border-line px-3 md:flex">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                playing ? "status-blip bg-mint" : "bg-solar"
              }`}
            />
            <span className="font-mono text-[10px] tracking-[0.22em] text-dim">
              {playing ? "LIVE SIM" : "PAUSED"}
            </span>
          </div>
          <button
            onClick={() => setShowAbout(true)}
            className="flex h-8 items-center rounded-full border border-solar/40 px-3 font-mono text-[10px] tracking-[0.18em] text-solar transition-colors hover:bg-solar hover:text-void"
          >
            À PROPOS
          </button>
        </div>
      </header>

      {/* stage + panel */}
      <div className="relative z-10 flex min-h-0 flex-1">
        <main className="relative min-w-0 flex-1">
          <Orrery
            simDays={simDays}
            selectedId={selectedId}
            onSelect={setSelectedId}
            showLabels={showLabels}
            trailDays={trailDays}
          />
        </main>

        {selectedBody ? (
          <aside className="sheet-up absolute inset-x-3 bottom-3 z-30 max-h-[58%] overflow-hidden rounded-xl border border-line bg-panel/95 shadow-2xl shadow-black/60 backdrop-blur-md lg:static lg:inset-auto lg:max-h-none lg:w-[360px] lg:shrink-0 lg:animate-none lg:rounded-none lg:border-0 lg:border-l lg:border-line lg:bg-panel/75 lg:backdrop-blur-sm xl:w-[384px]">
            <InfoPanel
              body={selectedBody}
              simDays={simDays}
              onClose={() => setSelectedId(null)}
              onSelect={setSelectedId}
            />
          </aside>
        ) : (
          /* desktop guide rail (nothing selected) */
          <aside className="relative z-10 hidden w-[360px] shrink-0 border-l border-line bg-panel/75 lg:block xl:w-[384px]">
            <InfoPanel body={null} simDays={simDays} onClose={() => setSelectedId(null)} onSelect={setSelectedId} />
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

      {/* about overlay */}
      {showAbout && <AboutPage onClose={() => setShowAbout(false)} />}
    </div>
  );
}
