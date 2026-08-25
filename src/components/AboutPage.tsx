import type { ReactNode } from "react";
import { PLANETS, NEPTUNE_AU, ROLES } from "../data/planets";

const pct = (au: number) => (Math.sqrt(au) / Math.sqrt(NEPTUNE_AU)) * 100;

function SystemStrip() {
  return (
    <div>
      <div className="relative h-24">
        {/* ligne de base */}
        <div className="absolute left-0 right-0 top-1/2 h-px bg-line" />
        {/* soleil */}
        <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-4 w-4 rounded-full bg-solar shadow-[0_0_14px_rgba(255,196,94,0.8)]" />
        </div>
        {PLANETS.map((p, i) => {
          const above = i % 2 === 0;
          return (
            <div key={p.id} className="absolute top-1/2" style={{ left: `${pct(p.distanceAU)}%` }}>
              <div className="-translate-x-1/2 -translate-y-1/2">
                <div
                  className="mx-auto rounded-full"
                  style={{
                    width: `${7 + i * 0.9}px`,
                    height: `${7 + i * 0.9}px`,
                    background: `radial-gradient(circle at 32% 30%, ${p.color}, ${p.colorDeep})`,
                    boxShadow: `0 0 10px ${p.color}55`,
                  }}
                />
              </div>
              <div
                className={`absolute left-0 -translate-x-1/2 whitespace-nowrap text-center ${
                  above ? "bottom-[calc(50%+14px)]" : "top-[calc(50%+14px)]"
                }`}
              >
                <div className="text-[11px] font-semibold text-ink">{p.name}</div>
                <div className="font-mono text-[9px] tracking-wider text-faint">
                  {p.distanceAU.toLocaleString("fr-FR")} UA
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
        Positions √-compressées — les distances réelles varient de ×77 entre Mercure et Neptune
      </p>
    </div>
  );
}

function Section({
  index,
  title,
  children,
  delay,
}: {
  index: string;
  title: string;
  children: ReactNode;
  delay: number;
}) {
  return (
    <section className="stat-in" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[12px] font-semibold tracking-[0.2em] text-solar">{index}</span>
        <h2 className="font-display text-[19px] font-bold tracking-tight text-ink sm:text-[22px]">{title}</h2>
      </div>
      <div className="mt-4 space-y-4 pl-0 text-[14.5px] leading-relaxed text-dim sm:pl-12">{children}</div>
    </section>
  );
}

function Key({ k }: { k: string }) {
  return (
    <kbd className="inline-block min-w-[26px] rounded-md border border-line bg-raised px-1.5 py-0.5 text-center font-mono text-[11px] text-ink">
      {k}
    </kbd>
  );
}

export default function AboutPage({ onClose }: { onClose: () => void }) {
  return (
    <div className="slim-scroll absolute inset-0 z-40 overflow-y-auto bg-void/92 backdrop-blur-sm">
      <div className="mx-auto w-full max-w-[780px] px-5 pb-24 pt-6 sm:px-8">
        {/* barre supérieure */}
        <div className="rise-in flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-2 rounded-full border border-line px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] text-dim transition-colors hover:border-solar/60 hover:text-solar"
          >
            <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M10 3L5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            RETOUR À LA CARTE
          </button>
          <span className="font-mono text-[10px] tracking-[0.2em] text-faint">
            <Key k="Échap" />
          </span>
        </div>

        {/* planche d'ouverture : le système, en une ligne */}
        <div className="stat-in mt-14" style={{ animationDelay: "80ms" }}>
          <SystemStrip />
        </div>

        <div className="stat-in mt-12" style={{ animationDelay: "160ms" }}>
          <div className="font-mono text-[11px] uppercase tracking-[0.34em] text-solar">À propos</div>
          <h1 className="mt-3 font-display text-4xl font-black leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Helioscope,
            <br />
            un orrery pour apprendre
            <br />
            le système solaire.
          </h1>
          <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed text-dim">
            Un <span className="text-ink">orrery</span> est une horloge astronomique : un mécanisme qui
            reproduit le mouvement des planètes autour du Soleil. Helioscope en est la version numérique —
            carte orbitale vue de dessus, bulletin de météo spatiale, et quatre regards d'expert sur chaque
            monde, de Mercure à Neptune.
          </p>
        </div>

        <div className="mt-16 space-y-14">
          <Section index="01" title="Ce que fait l'application" delay={220}>
            <p>
              Chaque planète suit son orbite avec sa <span className="text-ink">période réelle</span> :
              Mercure boucle son tour en 88 jours simulés, la Terre en 365, Neptune en 165 ans. Le chrono de
              mission, en bas à droite, compte les années et les jours écoulés depuis le lancement.
            </p>
            <p>
              Trois vues composent le poste de pilotage : la <span className="text-ink">Carte</span> (l'orrery en temps
              réel), le bulletin <span className="text-ink">Météo</span> (huit mondes sous surveillance :
              températures, vents, pression, radiations, couleur du ciel) et le{" "}
              <span className="text-ink">Registre</span> (comparatif complet des neuf corps). Cliquez sur un
              corps — planète ou Soleil — pour ouvrir sa fiche : signes vitaux, profil physique, échelle
              relative, télémétrie en direct, bulletin météo et note d'expert selon le profil choisi.
            </p>
          </Section>

          <Section index="02" title="Des échelles honnêtement trichées" delay={280}>
            <p>
              Les distances réelles varient de <span className="text-ink">×77</span> entre Mercure et Neptune ;
              les diamètres de <span className="text-ink">×29</span> entre Mercure et Jupiter. À la vraie
              échelle, Mercure serait un pixel collé au Soleil et Neptune hors de l'écran. Aucune carte du
              système ne peut être à l'échelle sur un écran — celle-ci assume donc ses compromis :
            </p>
            <ul className="space-y-2 border-l-2 border-solar/50 pl-4">
              <li>
                <span className="text-ink">Rayons orbitaux compressés en √</span> — l'ordre et l'espacement
                relatif restent lisibles.
              </li>
              <li>
                <span className="text-ink">Diamètres compressés</span> — mais les géantes restent nettement
                plus grosses que les telluriques.
              </li>
              <li>
                <span className="text-ink">Périodes 100 % réelles</span> — les vitesses relatives sont exactes,
                c'est le cœur pédagogique de l'outil.
              </li>
            </ul>
            <p>
              La ceinture d'astéroïdes et la comète sont <span className="text-ink">illustratives</span> :
              elles montrent où se trouvent ces populations, pas des objets précis.
            </p>
          </Section>

          <Section index="03" title="D'où viennent les données" delay={340}>
            <p>
              Les fiches s'appuient sur le{" "}
              <a
                href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/"
                target="_blank"
                rel="noreferrer"
                className="text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:text-ink"
              >
                NASA Planetary Fact Sheet
              </a>{" "}
              (valeurs arrondies). Chaque fiche rassemble :
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 rounded-lg border border-linesoft bg-raised/40 p-4 font-mono text-[12px] sm:grid-cols-3">
              {[
                "Diamètre",
                "Masse",
                "Distance au Soleil",
                "Période orbitale",
                "Gravité",
                "Vitesse orbitale",
                "Inclinaison axiale",
                "Excentricité",
                "Température",
                "Lunes",
                "Durée du jour",
                "Découverte",
              ].map((f) => (
                <span key={f} className="text-dim">
                  <span className="mr-1.5 text-solar">·</span>
                  {f}
                </span>
              ))}
            </div>
          </Section>

          <Section index="04" title="La météo des mondes" delay={380}>
            <p>
              Le mode <span className="text-ink">Météo</span> (touche <Key k="M" />) présente un bulletin de
              surveillance pour les huit planètes : température relevée, vents, pression au sol, indice de
              radiation sur cinq niveaux et couleur du ciel. Les relevés oscillent doucement avec le chrono de
              simulation — mettez sur pause, tout se fige.
            </p>
            <ul className="space-y-2 border-l-2 border-solar/50 pl-4">
              <li>
                <span className="text-ink">Vénus</span> — 464 °C constants sous 92 bars, avec des éclairs
                d'acide sulfurique.
              </li>
              <li>
                <span className="text-ink">Neptune</span> — des vents de 2 100 km/h, les plus rapides du
                système solaire.
              </li>
              <li>
                <span className="text-ink">Jupiter</span> — la radiation la plus mortelle du système, et une
                Grande Tache Rouge qui dure depuis ~190 ans.
              </li>
            </ul>
            <p>
              Les ordres de grandeur sont réels (moyennes NASA) ; l'oscillation « en direct » est une mise en
              scène pédagogique, pas une prévision.
            </p>
          </Section>

          <Section index="05" title="Quatre regards sur chaque planète" delay={420}>
            <p>
              Le même monde ne raconte pas la même histoire selon qui l'observe. Choisissez un profil dans
              l'en-tête — la section finale de chaque fiche change :
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {ROLES.map((r) => (
                <div key={r.id} className="rounded-lg border border-linesoft bg-raised/40 p-3.5">
                  <div className="font-mono text-[11px] font-semibold tracking-[0.16em]" style={{ color: r.color }}>
                    {r.label.toUpperCase()}
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-dim">{r.tagline}</p>
                </div>
              ))}
            </div>
            <p>
              Trente-six notes d'expert au total — une par couple (profil, corps), Soleil compris.
            </p>
          </Section>

          <Section index="06" title="Les contrôles" delay={460}>
            <div className="overflow-hidden rounded-lg border border-linesoft">
              {[
                { k: ["Espace"], d: "Lecture / pause de la simulation" },
                { k: ["1", "…", "8"], d: "Sélectionner une planète, de Mercure à Neptune" },
                { k: ["0"], d: "Sélectionner le Soleil" },
                { k: ["M"], d: "Basculer Carte orbitale / Bulletin météo" },
                { k: ["R"], d: "Basculer Carte orbitale / Registre des corps" },
                { k: ["T"], d: "Afficher / masquer les traînées orbitales" },
                { k: ["L"], d: "Afficher / masquer les étiquettes" },
                { k: ["Échap"], d: "Fermer la fiche ou la page en cours" },
              ].map((row, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between gap-4 px-4 py-2.5 ${
                    i % 2 === 0 ? "bg-raised/40" : ""
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    {row.k.map((kk, j) =>
                      kk === "…" ? (
                        <span key={j} className="px-0.5 text-faint">
                          …
                        </span>
                      ) : (
                        <Key key={j} k={kk} />
                      )
                    )}
                  </div>
                  <span className="text-right text-[13px] text-dim">{row.d}</span>
                </div>
              ))}
            </div>
            <p className="text-[13px] text-faint">
              La souris fonctionne aussi : cliquez sur un corps, survolez pour le mettre en évidence, vide de
              l'espace pour tout désélectionner.
            </p>
          </Section>

          <Section index="07" title="Sous le capot" delay={500}>
            <p>
              Helioscope est une application <span className="text-ink">React</span> dessinée en{" "}
              <span className="text-ink">SVG</span> pur, animée par{" "}
              <span className="text-ink">requestAnimationFrame</span> : un chrono de simulation convertit
              chaque seconde réelle en jours simulés, et chaque planète déduit son angle de sa période. Pas de
              WebGL, pas de moteur 3D — juste des maths d'orbite, des cercles et du soin.
            </p>
            <p>
              Typographie : <span className="text-ink">Unbounded</span> (titres),{" "}
              <span className="text-ink">Space Grotesk</span> (texte) et{" "}
              <span className="text-ink">IBM Plex Mono</span> (instrumentation). Le tout respecte{" "}
              <span className="text-ink">prefers-reduced-motion</span>.
            </p>
          </Section>
        </div>

        {/* colophon */}
        <div className="stat-in mt-20 border-t border-linesoft pt-8" style={{ animationDelay: "540ms" }}>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-display text-[13px] font-bold tracking-[0.26em] text-ink">HELIOSCOPE</div>
              <p className="mt-1 max-w-[420px] text-[12px] leading-relaxed text-faint">
                Orrery pédagogique — données NASA Planetary Fact Sheet. Construit comme une pièce de
                portfolio : une seule page, zéro distraction, le système solaire pour contenu.
              </p>
            </div>
            <button
              onClick={onClose}
              className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-solar px-5 font-mono text-[11px] font-semibold tracking-[0.2em] text-void transition-transform duration-150 hover:scale-[1.03] hover:bg-[#ffd27d] active:scale-95"
            >
              LANCER LA SIMULATION
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4 2.5v11c0 .62.68 1 1.22.68l8.4-5.5a.8.8 0 000-1.36l-8.4-5.5A.8.8 0 004 2.5z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
