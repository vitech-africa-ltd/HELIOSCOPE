import { useEffect, useRef, useState } from "react";
import Starfield from "./components/Starfield";
import Orrery from "./components/Orrery";
import InfoPanel from "./components/InfoPanel";
import ControlDeck from "./components/ControlDeck";
import { ALL_BODIES } from "./data/planets";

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

export default function App() {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [simDays, setSimDays] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const playingRef = useRef(playing);
  const speedRef = useRef(speed);
  playingRef.current = playing;
  speedRef.current = speed;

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

  /* keyboard: space = play/pause, esc = deselect */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.code === "Space" && tag !== "BUTTON" && tag !== "INPUT") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === "Escape") {
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const selectedBody = ALL_BODIES.find((b) => b.id === selectedId) ?? null;

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-void font-sans text-ink">
      <Starfield />

      {/* header */}
      <header className="relative z-20 flex h-[58px] shrink-0 items-center justify-between border-b border-line bg-panel/70 px-4 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-3">
          <Logo />
          <div className="leading-tight">
            <div className="font-display text-[13px] font-bold tracking-[0.26em] text-ink">
              HELIOSCOPE
            </div>
            <div className="font-mono text-[9px] tracking-[0.3em] text-faint">
              INTERACTIVE ORRERY · 8 PLANETS
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden font-mono text-[10px] tracking-[0.18em] text-dim sm:block">
            1s = {BASE_DAYS_PER_SECOND * speed} SIM DAYS
          </div>
          <div className="flex h-8 items-center gap-2 rounded-full border border-line px-3">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                playing ? "status-blip bg-mint" : "bg-solar"
              }`}
            />
            <span className="font-mono text-[10px] tracking-[0.22em] text-dim">
              {playing ? "LIVE SIM" : "PAUSED"}
            </span>
          </div>
        </div>
      </header>

      {/* stage + panel */}
      <div className="relative z-10 flex min-h-0 flex-1">
        <main className="relative min-w-0 flex-1">
          <Orrery simDays={simDays} selectedId={selectedId} onSelect={setSelectedId} />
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
    </div>
  );
}
