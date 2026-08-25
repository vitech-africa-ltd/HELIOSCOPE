import { memo, useMemo, type CSSProperties } from "react";

interface Star {
  x: number;
  y: number;
  s: number;
  minO: number;
  maxO: number;
  dur: number;
  delay: number;
  tint: string;
}

const makeStars = (count: number, sizeMin: number, sizeMax: number, salt: number): Star[] => {
  const rnd = (i: number, n: number) => {
    const x = Math.sin(i * 127.1 + n * 311.7 + salt * 74.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return Array.from({ length: count }, (_, i) => ({
    x: rnd(i, 1) * 100,
    y: rnd(i, 2) * 100,
    s: sizeMin + rnd(i, 3) * (sizeMax - sizeMin),
    minO: 0.08 + rnd(i, 4) * 0.15,
    maxO: 0.45 + rnd(i, 5) * 0.5,
    dur: 2.6 + rnd(i, 6) * 5.5,
    delay: -rnd(i, 7) * 8,
    tint: rnd(i, 8) > 0.82 ? (rnd(i, 9) > 0.5 ? "#ffe2b8" : "#cfe0ff") : "#ffffff",
  }));
};

const Layer = ({ stars, drift }: { stars: Star[]; drift: string }) => (
  <div className={`absolute inset-[-4%] ${drift}`}>
    {stars.map((st, i) => (
      <span
        key={i}
        className="star"
        style={
          {
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: `${st.s}px`,
            height: `${st.s}px`,
            background: st.tint,
            "--dur": `${st.dur}s`,
            "--delay": `${st.delay}s`,
            "--min-o": st.minO,
            "--max-o": st.maxO,
          } as CSSProperties
        }
      />
    ))}
  </div>
);

/** Layered deep-space backdrop: vignette, galactic band, two pointer-parallax starfields. */
const Starfield = memo(() => {
  const far = useMemo(() => makeStars(150, 0.6, 1.5, 1), []);
  const near = useMemo(() => makeStars(64, 1.4, 2.6, 2), []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* deep vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 38%, #0c1430 0%, #080d1c 46%, #05070f 100%)",
        }}
      />
      {/* galactic band */}
      <div
        className="absolute -inset-[20%] rotate-[24deg]"
        style={{
          background:
            "linear-gradient(180deg, transparent 34%, rgba(180,200,255,0.05) 46%, rgba(255,230,190,0.045) 52%, transparent 66%)",
        }}
      />
      {/* warm whisper near the sun zone */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(34% 30% at 50% 50%, rgba(255,157,46,0.055), transparent 70%)",
        }}
      />
      <div className="par-far absolute inset-0">
        <Layer stars={far} drift="star-drift-slow" />
      </div>
      <div className="par-near absolute inset-0">
        <Layer stars={near} drift="star-drift" />
      </div>
    </div>
  );
});

Starfield.displayName = "Starfield";
export default Starfield;
