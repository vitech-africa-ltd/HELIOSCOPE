import { ALL_BODIES } from "../data/planets";

export const SPEEDS = [0.5, 1, 2, 5, 10, 20];

interface ControlDeckProps {
  playing: boolean;
  onTogglePlay: () => void;
  speed: number;
  onSpeedChange: (s: number) => void;
  simDays: number;
  onReset: () => void;
  selectedId: string | null;
  onSelectId: (id: string) => void;
}

const PlayIcon = () => (
  <svg className="ml-0.5 h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5.14v13.72c0 .8.87 1.3 1.56.88l10.02-6.86a1.04 1.04 0 000-1.76L9.56 4.26A1.04 1.04 0 008 5.14z" />
  </svg>
);

const PauseIcon = () => (
  <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor">
    <rect x="6.4" y="5" width="3.6" height="14" rx="1" />
    <rect x="14" y="5" width="3.6" height="14" rx="1" />
  </svg>
);

const ResetIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 5V1.8L6.8 6 12 10.2V7a5 5 0 11-5 5H4.6A7.4 7.4 0 1012 4.6V5z" />
  </svg>
);

export default function ControlDeck({
  playing,
  onTogglePlay,
  speed,
  onSpeedChange,
  simDays,
  onReset,
  selectedId,
  onSelectId,
}: ControlDeckProps) {
  const years = Math.floor(simDays / 365.25);
  const days = Math.floor(simDays - years * 365.25);

  return (
    <div className="relative z-20 border-t border-line bg-panel/85 backdrop-blur-sm">
      <div className="flex min-h-16 flex-wrap items-center gap-x-2 gap-y-1.5 px-3 py-2 sm:h-16 sm:flex-nowrap sm:gap-3 sm:px-5 sm:py-0">
        {/* transport */}
        <button
          onClick={onTogglePlay}
          aria-label={playing ? "Pause simulation" : "Play simulation"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-solar text-void shadow-[0_0_22px_rgba(255,196,94,0.35)] transition-transform duration-150 hover:scale-105 hover:bg-[#ffd27d] active:scale-95"
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button
          onClick={onReset}
          aria-label="Reset simulation"
          title="Reset time"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-dim transition-colors hover:border-faint hover:text-ink"
        >
          <ResetIcon />
        </button>

        <div className="hidden h-6 w-px shrink-0 bg-line sm:block" />

        {/* rate */}
        <div className="flex shrink-0 items-center gap-0.5">
          <span className="mr-1.5 hidden font-mono text-[10px] tracking-[0.24em] text-faint md:block">
            VITESSE
          </span>
          {SPEEDS.map((s) => (
            <button
              key={s}
              onClick={() => onSpeedChange(s)}
              className={`h-8 rounded-md px-1.5 font-mono text-[11px] transition-colors sm:px-2 ${
                s === speed
                  ? "bg-solar font-semibold text-void"
                  : "text-dim hover:bg-raised hover:text-ink"
              }`}
            >
              ×{s}
            </button>
          ))}
        </div>

        <div className="hidden h-6 w-px shrink-0 bg-line lg:block" />

        {/* body quick-nav */}
        <nav className="slim-scroll hidden min-w-0 flex-1 items-center gap-1 overflow-x-auto lg:flex">
          {ALL_BODIES.map((b) => {
            const active = selectedId === b.id;
            return (
              <button
                key={b.id}
                onClick={() => onSelectId(b.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs transition-colors ${
                  active
                    ? "border-faint bg-raised text-ink"
                    : "border-transparent text-dim hover:bg-raised hover:text-ink"
                }`}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: b.color }} />
                {b.name}
              </button>
            );
          })}
        </nav>
        <div className="flex-1 lg:hidden" />

        {/* mission clock */}
        <div className="ml-auto shrink-0 text-right leading-tight">
          <div className="font-mono text-[12px] font-medium tracking-[0.12em] text-solar">
            YR {String(years).padStart(2, "0")} · DAY {String(days).padStart(3, "0")}
          </div>
          <div className="font-mono text-[9px] tracking-[0.22em] text-faint">
            {playing ? "EN COURS" : "EN PAUSE"} · ×{speed}
          </div>
        </div>
      </div>
    </div>
  );
}
