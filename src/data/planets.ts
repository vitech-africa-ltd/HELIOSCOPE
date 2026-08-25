export interface Body {
  id: string;
  name: string;
  kind: "star" | "planet";
  typeLabel: string;
  color: string;
  colorDeep: string;
  hasRing?: boolean;
  detail?: "banded" | "capped" | "veiled";
  diameterKm: number;
  distanceAU: number;
  distanceNote?: string;
  periodDays: number; // 0 = does not orbit the Sun
  periodNote?: string;
  rotationLabel: string;
  moonsLabel: string;
  tempLabel: string;
  massLabel: string;
  gravityLabel: string;
  velocityLabel: string;
  tiltLabel: string;
  eccentricityLabel: string;
  discovered: string;
  fact: string;
  startAngleDeg: number;
}

export const SUN: Body = {
  id: "sun",
  name: "Sun",
  kind: "star",
  typeLabel: "G2V main-sequence star",
  color: "#ffdf8a",
  colorDeep: "#ff8a1e",
  diameterKm: 1392700,
  distanceAU: 0,
  distanceNote: "System centre · 0 AU",
  periodDays: 0,
  periodNote: "≈225 Myr · one galactic orbit",
  rotationLabel: "27 days (equator)",
  moonsLabel: "8 planets bound",
  tempLabel: "5,505 °C surface",
  massLabel: "1.989 × 10³⁰ kg",
  gravityLabel: "274 m/s²",
  velocityLabel: "≈230 km/s · galactic",
  tiltLabel: "7.25°",
  eccentricityLabel: "—",
  discovered: "Age · ≈4.6 billion years",
  fact: "The Sun holds 99.86% of the Solar System's mass — every planet, comet and asteroid is rounding error.",
  startAngleDeg: 0,
};

export const PLANETS: Body[] = [
  {
    id: "mercury",
    name: "Mercury",
    kind: "planet",
    typeLabel: "Terrestrial planet",
    color: "#c9b8a2",
    colorDeep: "#6e6255",
    diameterKm: 4879,
    distanceAU: 0.39,
    periodDays: 87.97,
    rotationLabel: "59 Earth days",
    moonsLabel: "0 moons",
    tempLabel: "167 °C mean",
    massLabel: "0.330 × 10²⁴ kg",
    gravityLabel: "3.7 m/s²",
    velocityLabel: "47.4 km/s",
    tiltLabel: "0.03°",
    eccentricityLabel: "0.206",
    discovered: "Known since antiquity",
    fact: "Mercury's year lasts just 88 days — two of its years fit inside a single Mercurian day–night cycle.",
    startAngleDeg: 20,
  },
  {
    id: "venus",
    name: "Venus",
    kind: "planet",
    typeLabel: "Terrestrial planet",
    color: "#f5d488",
    colorDeep: "#b3812f",
    detail: "veiled",
    diameterKm: 12104,
    distanceAU: 0.72,
    periodDays: 224.7,
    rotationLabel: "243 days · retrograde",
    moonsLabel: "0 moons",
    tempLabel: "464 °C · hottest planet",
    massLabel: "4.87 × 10²⁴ kg",
    gravityLabel: "8.9 m/s²",
    velocityLabel: "35.0 km/s",
    tiltLabel: "177.4°",
    eccentricityLabel: "0.007",
    discovered: "Known since antiquity",
    fact: "Venus spins backwards, so its Sun rises in the west — and one Venus day outlasts its entire year.",
    startAngleDeg: 130,
  },
  {
    id: "earth",
    name: "Earth",
    kind: "planet",
    typeLabel: "Terrestrial planet",
    color: "#63b0f7",
    colorDeep: "#1d5c9e",
    detail: "capped",
    diameterKm: 12756,
    distanceAU: 1.0,
    periodDays: 365.25,
    rotationLabel: "23.9 hours",
    moonsLabel: "1 moon",
    tempLabel: "15 °C mean",
    massLabel: "5.97 × 10²⁴ kg",
    gravityLabel: "9.8 m/s²",
    velocityLabel: "29.8 km/s",
    tiltLabel: "23.4°",
    eccentricityLabel: "0.017",
    discovered: "Known since antiquity",
    fact: "The only world confirmed to host life — and the only one with stable liquid-water oceans on its surface.",
    startAngleDeg: 250,
  },
  {
    id: "mars",
    name: "Mars",
    kind: "planet",
    typeLabel: "Terrestrial planet",
    color: "#ef7f57",
    colorDeep: "#8f3a22",
    detail: "capped",
    diameterKm: 6792,
    distanceAU: 1.52,
    periodDays: 686.98,
    rotationLabel: "24.6 hours",
    moonsLabel: "2 moons",
    tempLabel: "−63 °C mean",
    massLabel: "0.642 × 10²⁴ kg",
    gravityLabel: "3.7 m/s²",
    velocityLabel: "24.1 km/s",
    tiltLabel: "25.2°",
    eccentricityLabel: "0.093",
    discovered: "Known since antiquity",
    fact: "Mars shelters Olympus Mons, a volcano 22 km tall — nearly three times the height of Everest.",
    startAngleDeg: 40,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    kind: "planet",
    typeLabel: "Gas giant",
    color: "#e5b183",
    colorDeep: "#8a5527",
    detail: "banded",
    diameterKm: 142984,
    distanceAU: 5.2,
    periodDays: 4332.6,
    rotationLabel: "9.9 h · fastest spin",
    moonsLabel: "95 moons",
    tempLabel: "−108 °C",
    massLabel: "1,898 × 10²⁴ kg",
    gravityLabel: "24.8 m/s²",
    velocityLabel: "13.1 km/s",
    tiltLabel: "3.1°",
    eccentricityLabel: "0.048",
    discovered: "Known since antiquity",
    fact: "The Great Red Spot is a storm wider than Earth that has been raging for at least 190 years.",
    startAngleDeg: 300,
  },
  {
    id: "saturn",
    name: "Saturn",
    kind: "planet",
    typeLabel: "Gas giant",
    color: "#f0d79e",
    colorDeep: "#a3823f",
    hasRing: true,
    detail: "banded",
    diameterKm: 120536,
    distanceAU: 9.58,
    periodDays: 10759.2,
    rotationLabel: "10.7 hours",
    moonsLabel: "146 moons",
    tempLabel: "−139 °C",
    massLabel: "568 × 10²⁴ kg",
    gravityLabel: "10.4 m/s²",
    velocityLabel: "9.7 km/s",
    tiltLabel: "26.7°",
    eccentricityLabel: "0.054",
    discovered: "Known since antiquity",
    fact: "Saturn is less dense than water — it would float, if you could find a big enough bathtub.",
    startAngleDeg: 190,
  },
  {
    id: "uranus",
    name: "Uranus",
    kind: "planet",
    typeLabel: "Ice giant",
    color: "#a5e3e4",
    colorDeep: "#478d97",
    detail: "banded",
    diameterKm: 51118,
    distanceAU: 19.2,
    periodDays: 30687.2,
    rotationLabel: "17.2 h · retrograde",
    moonsLabel: "28 moons",
    tempLabel: "−195 °C",
    massLabel: "86.8 × 10²⁴ kg",
    gravityLabel: "8.9 m/s²",
    velocityLabel: "6.8 km/s",
    tiltLabel: "97.8°",
    eccentricityLabel: "0.047",
    discovered: "1781 · William Herschel",
    fact: "Knocked almost fully onto its side long ago, Uranus rolls around the Sun tilted 98 degrees.",
    startAngleDeg: 95,
  },
  {
    id: "neptune",
    name: "Neptune",
    kind: "planet",
    typeLabel: "Ice giant",
    color: "#6b8bf2",
    colorDeep: "#27409c",
    detail: "banded",
    diameterKm: 49528,
    distanceAU: 30.05,
    periodDays: 60190,
    rotationLabel: "16.1 hours",
    moonsLabel: "16 moons",
    tempLabel: "−201 °C",
    massLabel: "102 × 10²⁴ kg",
    gravityLabel: "11.2 m/s²",
    velocityLabel: "5.4 km/s",
    tiltLabel: "28.3°",
    eccentricityLabel: "0.009",
    discovered: "1846 · Johann Galle",
    fact: "Neptune's supersonic winds top 2,000 km/h — the fastest measured anywhere in the Solar System.",
    startAngleDeg: 340,
  },
];

export const ALL_BODIES: Body[] = [SUN, ...PLANETS];

/* ---------- shared scale helpers ---------- */

export const EARTH_DIAMETER_KM = 12756;
export const JUPITER_DIAMETER_KM = 142984;
export const NEPTUNE_AU = 30.05;
export const NEPTUNE_PERIOD_DAYS = 60190;
export const AU_IN_MKM = 149.6;

/** Compressed orbital radius in viewBox units (real AU spacing is too extreme to display). */
export const orbitRadius = (au: number): number => 80 + 84 * Math.pow(au, 0.45);

/** Visual planet radius in viewBox units — sqrt-compressed so giants don't swallow the map. */
export const bodyRadius = (diameterKm: number): number =>
  5.2 + 15.8 * Math.pow(diameterKm / JUPITER_DIAMETER_KM, 0.45);

export const SUN_RADIUS = 30;

export const formatKm = (km: number): string => `${km.toLocaleString("en-US")} km`;

export const formatPeriod = (days: number): string => {
  if (days < 1000) return `${days.toFixed(days < 100 ? 1 : 0)} days`;
  const years = days / 365.25;
  return `${years >= 100 ? years.toFixed(0) : years.toFixed(1)} Earth years`;
};
