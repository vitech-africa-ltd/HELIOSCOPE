/* ------------------------------------------------------------------ */
/* Profils d'observateur                                               */
/* ------------------------------------------------------------------ */

export type RoleId = "astronaute" | "historien" | "geographe" | "astrophysicien";

export interface PersonaNote {
  badge: string;
  text: string;
}

export interface Role {
  id: RoleId;
  label: string;
  short: string;
  color: string;
  tagline: string;
}

export const ROLES: Role[] = [
  {
    id: "astronaute",
    label: "Astronaute",
    short: "ASTRON.",
    color: "#8fd8c7",
    tagline: "Vous préparez une mission : gravité, radiations, fenêtres d'EVA et sites d'atterrissage.",
  },
  {
    id: "historien",
    label: "Historien·ne",
    short: "HIST.",
    color: "#ffc45e",
    tagline: "Vous retracez la conquête : qui a vu ce monde, quand, et ce que l'humanité en a appris.",
  },
  {
    id: "geographe",
    label: "Géographe",
    short: "GÉO.",
    color: "#7fb4f5",
    tagline: "Vous dressez l'atlas : reliefs, grandes structures, couverture cartographique.",
  },
  {
    id: "astrophysicien",
    label: "Astrophysicien·ne",
    short: "PHYS.",
    color: "#f08a2e",
    tagline: "Vous cherchez la mécanique : orbites, résonances, énergie interne et lois en jeu.",
  },
];

/* ------------------------------------------------------------------ */
/* Météo spatiale                                                      */
/* ------------------------------------------------------------------ */

export type WeatherTone = "ok" | "warn" | "danger";

export interface Weather {
  avgTempC: number;
  tempAmp: number;
  windKmh: number;
  windAmp: number;
  pressure: string;
  radiation: 1 | 2 | 3 | 4 | 5;
  status: { label: string; tone: WeatherTone };
  sky: { color: string; label: string };
  headline: string;
}

export const RADIATION_LABELS = ["FAIBLE", "MODÉRÉE", "ÉLEVÉE", "EXTRÊME", "MORTELLE"];

/** Valeur météo « en direct » : oscille doucement avec le chrono de simulation. */
export const liveTemp = (w: Weather, simDays: number, seed: number) =>
  Math.round(w.avgTempC + w.tempAmp * Math.sin(simDays * 0.55 + seed * 1.7));

export const liveWind = (w: Weather, simDays: number, seed: number) =>
  Math.max(0, Math.round(w.windKmh + w.windAmp * Math.sin(simDays * 0.9 + seed * 2.3)));

/* ------------------------------------------------------------------ */
/* Corps du système                                                    */
/* ------------------------------------------------------------------ */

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
  periodDays: number; // 0 = n'orbite pas autour du Soleil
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
  weather: Weather;
  personas: Record<RoleId, PersonaNote>;
  startAngleDeg: number;
}

export const SUN: Body = {
  id: "sun",
  name: "Soleil",
  kind: "star",
  typeLabel: "Étoile de type G2V",
  color: "#ffdf8a",
  colorDeep: "#ff8a1e",
  diameterKm: 1392700,
  distanceAU: 0,
  distanceNote: "0 UA — le centre du système",
  periodDays: 0,
  periodNote: "≈225 millions d'années (orbite galactique)",
  rotationLabel: "27 jours (équateur)",
  moonsLabel: "8 planètes liées",
  tempLabel: "5 505 °C en surface",
  massLabel: "1,989 × 10³⁰ kg",
  gravityLabel: "274 m/s²",
  velocityLabel: "≈230 km/s · galactique",
  tiltLabel: "7,25°",
  eccentricityLabel: "—",
  discovered: "Âge · ≈4,6 milliards d'années",
  fact: "Le Soleil concentre 99,86 % de la masse du système — chaque planète, comète et astéroïde n'est qu'un arrondi.",
  weather: {
    avgTempC: 5505,
    tempAmp: 0,
    windKmh: 1440000, // vent solaire ≈ 400 km/s
    windAmp: 0,
    pressure: "—",
    radiation: 5,
    status: { label: "SOURCE DU VENT SOLAIRE", tone: "danger" },
    sky: { color: "#ffc45e", label: "Photosphère" },
    headline: "Cycle 25 en cours : taches, éruptions et éjections de masse coronale rythment la météo de tout le système.",
  },
  personas: {
    astronaute: {
      badge: "APPROCHE MIN. 6,9 M KM",
      text: "Aucune combinaison n'y survit : la sonde Parker s'est approchée à 6,9 millions de km derrière un bouclier porté à 1 400 °C. C'est la limite absolue de l'exploration, même robotique.",
    },
    historien: {
      badge: "−800 · TACHES CHINOISES",
      text: "Des taches solaires notées en Chine dès 800 av. J.-C., l'héliocentrisme de Copernic en 1543 : le Soleil a déplacé l'humanité du centre du monde — avant que Parker ne le touche en 2021.",
    },
    geographe: {
      badge: "ROTATION 25 / 35 JOURS",
      text: "Aucune carte d'une surface gazeuse n'est possible : l'équateur tourne en 25 jours, les pôles en 35. On cartographie ses champs magnétiques et son cycle de taches de 11 ans.",
    },
    astrophysicien: {
      badge: "3,8 × 10²⁶ W",
      text: "Un réacteur à fusion qui convertit 600 millions de tonnes d'hydrogène par seconde. Sa luminosité définit la zone habitable de tout le système solaire.",
    },
  },
  startAngleDeg: 0,
};

export const PLANETS: Body[] = [
  {
    id: "mercury",
    name: "Mercure",
    kind: "planet",
    typeLabel: "Planète tellurique",
    color: "#c9b8a2",
    colorDeep: "#6e6255",
    diameterKm: 4879,
    distanceAU: 0.39,
    periodDays: 87.97,
    rotationLabel: "59 jours terrestres",
    moonsLabel: "0 lune",
    tempLabel: "167 °C en moyenne",
    massLabel: "0,330 × 10²⁴ kg",
    gravityLabel: "3,7 m/s²",
    velocityLabel: "47,4 km/s",
    tiltLabel: "0,03°",
    eccentricityLabel: "0,206",
    discovered: "Connue depuis l'Antiquité",
    fact: "L'année de Mercure ne dure que 88 jours — deux de ses années tiennent dans un seul de ses cycles jour-nuit.",
    weather: {
      avgTempC: 167,
      tempAmp: 3,
      windKmh: 0,
      windAmp: 0,
      pressure: "— (vide)",
      radiation: 4,
      status: { label: "VIDE THERMIQUE", tone: "warn" },
      sky: { color: "#05070f", label: "Noir absolu" },
      headline: "Contraste jour/nuit de 600 °C — aucune atmosphère pour lisser la température.",
    },
    personas: {
      astronaute: {
        badge: "FENÊTRE EVA : AUBE",
        text: "Seule fenêtre d'exploration : l'aube ou le crépuscule local, quand le sol est tiède. La gravité à 0,38 g autoriserait de grands bonds — avec un bouclier thermique dans le dos.",
      },
      historien: {
        badge: "1631 · TRANSIT DE GASSENDI",
        text: "Observée par les Sumériens, son transit devant le Soleil fut prédit par Kepler puis vu par Gassendi en 1631. Mariner 10 la survole en 1974 ; Messenger ne s'y met en orbite qu'en 2011.",
      },
      geographe: {
        badge: "BASSIN CALORIS 1 550 KM",
        text: "Un monde de cratères dominé par le bassin Caloris (1 550 km) et ses anneaux concentriques. Grâce à Messenger, la planète entière est cartographiée depuis 2013.",
      },
      astrophysicien: {
        badge: "RÉSONANCE SPIN-ORBITE 3:2",
        text: "Verrouillée en résonance 3:2 : trois rotations pour deux orbites. L'avance de son périhélie — 43″ par siècle — fut la première preuve historique de la relativité générale.",
      },
    },
    startAngleDeg: 20,
  },
  {
    id: "venus",
    name: "Vénus",
    kind: "planet",
    typeLabel: "Planète tellurique",
    color: "#f5d488",
    colorDeep: "#b3812f",
    detail: "veiled",
    diameterKm: 12104,
    distanceAU: 0.72,
    periodDays: 224.7,
    rotationLabel: "243 jours · rétrograde",
    moonsLabel: "0 lune",
    tempLabel: "464 °C · la plus chaude",
    massLabel: "4,87 × 10²⁴ kg",
    gravityLabel: "8,9 m/s²",
    velocityLabel: "35,0 km/s",
    tiltLabel: "177,4°",
    eccentricityLabel: "0,007",
    discovered: "Connue depuis l'Antiquité",
    fact: "Vénus tourne à l'envers : son Soleil se lève à l'ouest — et une seule de ses journées dépasse toute son année.",
    weather: {
      avgTempC: 464,
      tempAmp: 1,
      windKmh: 360,
      windAmp: 14,
      pressure: "92 bar",
      radiation: 1,
      status: { label: "SERRE THERMIQUE", tone: "danger" },
      sky: { color: "#d8a24a", label: "Brume sulfurique" },
      headline: "Super-rotation : l'atmosphère fait le tour de la planète en 4 jours, la surface en 243.",
    },
    personas: {
      astronaute: {
        badge: "127 MIN DE SURVIE",
        text: "En surface : 464 °C et 92 bars — une sonde soviétique n'y a survécu que 127 minutes. L'habitat plausible flotte à 50 km d'altitude, où il fait 25 °C sous 1 bar.",
      },
      historien: {
        badge: "1970 · VENERA 7",
        text: "« Étoile du berger » depuis l'Antiquité, premier monde survolé par une sonde (Mariner 2, 1962) et théâtre du premier atterrissage extraterrestre réussi : Venera 7, en 1970.",
      },
      geographe: {
        badge: "98 % CARTOGRAPHIÉE AU RADAR",
        text: "Sous les nuages : volcans, tesserae et couronnes. Magellan a cartographié 98 % de la surface au radar dans les années 1990 ; Veritas et EnVision y retourneront.",
      },
      astrophysicien: {
        badge: "CO₂ 96,5 % · 92 BARS",
        text: "Une atmosphère de CO₂ à 96,5 % : l'effet de serre y est total et explique 500 °C d'écart avec la Terre. Sa rotation rétrograde et ultralente reste une énigme dynamique.",
      },
    },
    startAngleDeg: 130,
  },
  {
    id: "earth",
    name: "Terre",
    kind: "planet",
    typeLabel: "Planète tellurique",
    color: "#63b0f7",
    colorDeep: "#1d5c9e",
    detail: "capped",
    diameterKm: 12756,
    distanceAU: 1.0,
    periodDays: 365.25,
    rotationLabel: "23,9 heures",
    moonsLabel: "1 lune",
    tempLabel: "15 °C en moyenne",
    massLabel: "5,97 × 10²⁴ kg",
    gravityLabel: "9,8 m/s²",
    velocityLabel: "29,8 km/s",
    tiltLabel: "23,4°",
    eccentricityLabel: "0,017",
    discovered: "Connue depuis l'Antiquité",
    fact: "Le seul monde confirmé abriter la vie — et le seul doté d'océans d'eau liquide stables en surface.",
    weather: {
      avgTempC: 15,
      tempAmp: 2,
      windKmh: 42,
      windAmp: 9,
      pressure: "1,01 bar",
      radiation: 1,
      status: { label: "HABITABLE", tone: "ok" },
      sky: { color: "#5a9fe8", label: "Bleu de Rayleigh" },
      headline: "Seule biosphère connue. Indice UV modéré — surveillez l'équateur à midi.",
    },
    personas: {
      astronaute: {
        badge: "BASE DE RÉFÉRENCE · 1 g",
        text: "Le seul monde où s'entraîner en conditions réelles. Gravité 1 g, atmosphère respirable, météo capricieuse mais jamais mortelle à l'échelle globale. Tout le reste se mesure à cette aune.",
      },
      historien: {
        badge: "1972 · BLUE MARBLE",
        text: "Formée il y a 4,54 milliards d'années, mesurée par Ératosthène en −240 avec une précision stupéfiante, photographiée entière pour la première fois en 1972 par l'équipage d'Apollo 17.",
      },
      geographe: {
        badge: "71 % D'OCÉANS",
        text: "71 % d'océans, des plaques tectoniques actives, un réseau hydrographique vivant. C'est l'étalon-or de toute cartographie planétaire — et la seule carte que nous habitions.",
      },
      astrophysicien: {
        badge: "AXE STABILISÉ À 23,4°",
        text: "La Lune stabilise l'inclinaison axiale à 23,4°, condition d'un climat stable sur le long terme. Avec la dérive des continents, c'est la géodynamique la plus active connue.",
      },
    },
    startAngleDeg: 250,
  },
  {
    id: "mars",
    name: "Mars",
    kind: "planet",
    typeLabel: "Planète tellurique",
    color: "#ef7f57",
    colorDeep: "#8f3a22",
    diameterKm: 6792,
    distanceAU: 1.52,
    periodDays: 686.98,
    rotationLabel: "24,6 heures",
    moonsLabel: "2 lunes",
    tempLabel: "−63 °C en moyenne",
    massLabel: "0,642 × 10²⁴ kg",
    gravityLabel: "3,7 m/s²",
    velocityLabel: "24,1 km/s",
    tiltLabel: "25,2°",
    eccentricityLabel: "0,093",
    discovered: "Connue depuis l'Antiquité",
    fact: "Mars abrite Olympus Mons, un volcan de 22 km de haut — près de trois fois l'Everest.",
    weather: {
      avgTempC: -63,
      tempAmp: 4,
      windKmh: 30,
      windAmp: 26,
      pressure: "6 mbar",
      radiation: 3,
      status: { label: "POUSSIÈRE SAISONNIÈRE", tone: "warn" },
      sky: { color: "#d9976b", label: "Caramel poussiéreux" },
      headline: "Tempêtes de poussière capables d'envelopper la planète entière pendant des semaines.",
    },
    personas: {
      astronaute: {
        badge: "Δv RETOUR ≈ 6 KM/S",
        text: "Candidat n°1 au premier pas humain : gravité à 0,38 g, journées quasi terrestres, glace d'eau accessible. Reste le voyage — neuf mois sans protection magnétique.",
      },
      historien: {
        badge: "1976 · VIKING 1",
        text: "Les « canaux » de Schiaparelli (1877) ont nourri le mythe martien ; Mariner 4 (1965) a montré un désert criblé de cratères, et Viking 1 s'y est posé en 1976.",
      },
      geographe: {
        badge: "CANYON DE 4 000 KM",
        text: "Valles Marineris : un canyon de 4 000 km, large comme les États-Unis. Olympus Mons culmine à 22 km. Cartographie quasi complète grâce à Mars Express et MRO.",
      },
      astrophysicien: {
        badge: "e = 0,093",
        text: "Avec une excentricité de 0,093, ses saisons sont très asymétriques. La perte de son champ magnétique, il y a 4 milliards d'années, a laissé le vent solaire éroder son atmosphère.",
      },
    },
    startAngleDeg: 40,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    kind: "planet",
    typeLabel: "Géante gazeuse",
    color: "#e5b183",
    colorDeep: "#8a5527",
    detail: "banded",
    diameterKm: 142984,
    distanceAU: 5.2,
    periodDays: 4332.6,
    rotationLabel: "9,9 h · rotation record",
    moonsLabel: "95 lunes",
    tempLabel: "−108 °C",
    massLabel: "1 898 × 10²⁴ kg",
    gravityLabel: "24,8 m/s²",
    velocityLabel: "13,1 km/s",
    tiltLabel: "3,1°",
    eccentricityLabel: "0,048",
    discovered: "Connue depuis l'Antiquité",
    fact: "La Grande Tache Rouge est une tempête plus large que la Terre, enragée depuis au moins 190 ans.",
    weather: {
      avgTempC: -108,
      tempAmp: 2,
      windKmh: 600,
      windAmp: 22,
      pressure: "— (pas de surface)",
      radiation: 5,
      status: { label: "RADIATION MORTELLE", tone: "danger" },
      sky: { color: "#caa27a", label: "Brume d'ammoniac" },
      headline: "Grande Tache Rouge : un anticyclone large comme 1,3 Terre, suivi depuis ~1830.",
    },
    personas: {
      astronaute: {
        badge: "ÉLECTRONIQUE GRILLÉE EN HEURES",
        text: "Aucun atterrissage envisageable — pas de surface, et la ceinture de radiation la plus intense du système. On l'étudiera depuis ses lunes océans : Europe et Ganymède.",
      },
      historien: {
        badge: "1610 · LUNETTE DE GALILÉE",
        text: "Quatre lunes découvertes par Galilée en 1610 — la preuve que tout ne tourne pas autour de la Terre. La Tache Rouge est suivie depuis ~1830 ; Pioneer 10 la survole en 1973.",
      },
      geographe: {
        badge: "BANDES × 12",
        text: "Aucun sol : une atmosphère organisée en bandes et zones parallèles à l'équateur, dont les courants-jets séparent les couleurs. La Grande Tache Rouge = 1,3 Terre.",
      },
      astrophysicien: {
        badge: "LAPLACE 1:2:4",
        text: "Io, Europe et Ganymède sont en résonance de Laplace 1:2:4, source du volcanisme d'Io. Jupiter est à la fois le bouclier gravitationnel et le sculpteur du système interne.",
      },
    },
    startAngleDeg: 300,
  },
  {
    id: "saturn",
    name: "Saturne",
    kind: "planet",
    typeLabel: "Géante gazeuse",
    color: "#f0d79e",
    colorDeep: "#a3823f",
    hasRing: true,
    detail: "banded",
    diameterKm: 120536,
    distanceAU: 9.58,
    periodDays: 10759.2,
    rotationLabel: "10,7 heures",
    moonsLabel: "146 lunes",
    tempLabel: "−139 °C",
    massLabel: "568 × 10²⁴ kg",
    gravityLabel: "10,4 m/s²",
    velocityLabel: "9,7 km/s",
    tiltLabel: "26,7°",
    eccentricityLabel: "0,054",
    discovered: "Connue depuis l'Antiquité",
    fact: "Saturne est moins dense que l'eau — elle flotterait, si l'on trouvait une baignoire assez grande.",
    weather: {
      avgTempC: -139,
      tempAmp: 2,
      windKmh: 1800,
      windAmp: 30,
      pressure: "— (pas de surface)",
      radiation: 4,
      status: { label: "VENTS 1 800 KM/H", tone: "warn" },
      sky: { color: "#e0c892", label: "Or pâle" },
      headline: "Un hexagone parfait de 30 000 km de côté tourne en permanence au pôle Nord.",
    },
    personas: {
      astronaute: {
        badge: "PLONGÉE CASSINI · 2017",
        text: "Comme Jupiter : pas de sol. Cassini a terminé en se désintégrant dans l'atmosphère en 2017. Les cibles d'exploration humaine seraient Titan et son azote épais, ou Encelade et ses geysers.",
      },
      historien: {
        badge: "1655 · TITAN PAR HUYGENS",
        text: "Galilée voit « des oreilles » en 1610 ; Huygens comprend les anneaux et découvre Titan en 1655. Cassini-Huygens y a livré treize ans d'orbite, conclus en 2017.",
      },
      geographe: {
        badge: "ANNEAUX 280 000 KM",
        text: "La plus grande structure fine connue : 280 000 km de large pour moins d'un kilomètre d'épaisseur. L'hexagone du pôle Nord mesure 30 000 km de côté.",
      },
      astrophysicien: {
        badge: "ρ = 0,69 G/CM³",
        text: "Densité moyenne 0,69 g/cm³ : la seule planète qui flotterait. La division de Cassini est entretenue par la résonance 2:1 avec Mimas — de la mécanique céleste visible à l'œil nu.",
      },
    },
    startAngleDeg: 190,
  },
  {
    id: "uranus",
    name: "Uranus",
    kind: "planet",
    typeLabel: "Géante de glaces",
    color: "#a5e3e4",
    colorDeep: "#478d97",
    diameterKm: 51118,
    distanceAU: 19.2,
    periodDays: 30687.2,
    rotationLabel: "17,2 h · rétrograde",
    moonsLabel: "28 lunes",
    tempLabel: "−195 °C",
    massLabel: "86,8 × 10²⁴ kg",
    gravityLabel: "8,9 m/s²",
    velocityLabel: "6,8 km/s",
    tiltLabel: "97,8°",
    eccentricityLabel: "0,047",
    discovered: "Herschel · 13 mars 1781",
    fact: "Couchée sur le flanc depuis un choc ancien, Uranus roule autour du Soleil inclinée à 98 degrés.",
    weather: {
      avgTempC: -195,
      tempAmp: 2,
      windKmh: 900,
      windAmp: 15,
      pressure: "— (pas de surface)",
      radiation: 3,
      status: { label: "FROID RECORD", tone: "warn" },
      sky: { color: "#7fc6c9", label: "Cyan de méthane" },
      headline: "Record de froid atmosphérique mesuré dans le système : −224 °C.",
    },
    personas: {
      astronaute: {
        badge: "NUITS POLAIRES DE 42 ANS",
        text: "Une nuit polaire dure 42 ans : impossible d'y hiverner au solaire. Aucun projet habité — mais un orbiteur uranien est la priorité n°1 de la planétologie pour la décennie.",
      },
      historien: {
        badge: "1781 · 1ʳᴱ AU TÉLESCOPE",
        text: "Première planète découverte au télescope, par William Herschel en 1781 — doublant d'un coup la taille connue du système. Voyager 2 reste la seule sonde à l'avoir frôlée, en 1986.",
      },
      geographe: {
        badge: "AXE À 98°",
        text: "Inclinée à 98°, elle « roule » sur son orbite : ses anneaux et ses lunes orbitent à la verticale. Carte atmosphérique quasi vierge — une seule visite, en 1986.",
      },
      astrophysicien: {
        badge: "AIMANT INCLINÉ À 59°",
        text: "Son axe à 98° trahit probablement un impact géant primordial. Ses saisons extrêmes en font un laboratoire unique de dynamique atmosphérique — et son champ magnétique est incliné à 59°.",
      },
    },
    startAngleDeg: 95,
  },
  {
    id: "neptune",
    name: "Neptune",
    kind: "planet",
    typeLabel: "Géante de glaces",
    color: "#6b8bf2",
    colorDeep: "#27409c",
    diameterKm: 49528,
    distanceAU: 30.05,
    periodDays: 60190,
    rotationLabel: "16,1 heures",
    moonsLabel: "16 lunes",
    tempLabel: "−201 °C",
    massLabel: "102 × 10²⁴ kg",
    gravityLabel: "11,2 m/s²",
    velocityLabel: "5,4 km/s",
    tiltLabel: "28,3°",
    eccentricityLabel: "0,009",
    discovered: "Le Verrier & Galle · 1846",
    fact: "Les vents supersoniques de Neptune dépassent 2 000 km/h — les plus rapides mesurés du système solaire.",
    weather: {
      avgTempC: -201,
      tempAmp: 2,
      windKmh: 2100,
      windAmp: 40,
      pressure: "— (pas de surface)",
      radiation: 3,
      status: { label: "SUPERSONIQUE", tone: "danger" },
      sky: { color: "#3f63d0", label: "Bleu profond" },
      headline: "Vents de 2 100 km/h — les plus rapides du système solaire, alimentés par son énergie interne.",
    },
    personas: {
      astronaute: {
        badge: "CIBLE : TRITON",
        text: "La planète elle-même est hors de portée ; sa lune Triton, avec ses geysers d'azote et son orbite rétrograde, est l'objectif de concepts de mission comme Trident.",
      },
      historien: {
        badge: "1846 · LE VERRIER & GALLE",
        text: "Position calculée par Le Verrier à Paris, observée par Galle à Berlin le soir même, en 1846 — le triomphe de la mécanique céleste. Voyager 2, unique visite, en 1989.",
      },
      geographe: {
        badge: "TACHE SOMBRE 13 000 KM",
        text: "Cartographiée uniquement par Voyager 2 : la Grande Tache Sombre (13 000 km) a depuis disparu. Triton, sa lune, exhibe la plus jeune surface connue du système.",
      },
      astrophysicien: {
        badge: "RAYONNE 2,6× CE QU'ELLE REÇOIT",
        text: "Dernier triomphe du calcul : découverte par la perturbation d'Uranus. Son énergie interne — elle rayonne 2,6 fois ce qu'elle reçoit du Soleil — alimente les vents les plus rapides du système.",
      },
    },
    startAngleDeg: 340,
  },
];

export const ALL_BODIES: Body[] = [SUN, ...PLANETS];

/* ---------- constantes d'échelle partagées ---------- */

export const EARTH_DIAMETER_KM = 12756;
export const JUPITER_DIAMETER_KM = 142984;
export const NEPTUNE_AU = 30.05;
export const NEPTUNE_PERIOD_DAYS = 60190;
export const AU_IN_MKM = 149.6;

/** Rayon orbital compressé en unités viewBox (l'espacement réel en UA est trop extrême). */
export const orbitRadius = (au: number): number => 80 + 84 * Math.pow(au, 0.45);

/** Rayon visuel — compression en racine pour garder les géantes lisibles. */
export const bodyRadius = (diameterKm: number): number =>
  5.2 + 15.8 * Math.pow(diameterKm / JUPITER_DIAMETER_KM, 0.45);

export const SUN_RADIUS = 30;

export const formatKm = (km: number): string => `${km.toLocaleString("fr-FR")} km`;

export const formatPeriod = (days: number): string => {
  if (days < 1000)
    return `${days.toLocaleString("fr-FR", { maximumFractionDigits: days < 100 ? 1 : 0 })} jours`;
  const years = days / 365.25;
  return `${years.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} années terrestres`;
};

export const formatTemp = (c: number): string =>
  `${c < 0 ? "−" : ""}${Math.abs(c).toLocaleString("fr-FR")}`;
