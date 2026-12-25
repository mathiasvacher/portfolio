import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { budget, jours, raccourcis } from "../../components/data/voyages/londres-2027-data.ts";
import EnCeMoment from "../../components/voyages/londres-2027/en-ce-moment.tsx";
import Hero from "../../components/voyages/londres-2027/hero.tsx";
import { LienExterne } from "../../components/voyages/londres-2027/liens.tsx";
import ListeReservations from "../../components/voyages/londres-2027/liste-reservations.tsx";
import MeteoJour from "../../components/voyages/londres-2027/meteo-jour.tsx";
import ProgrammeJour from "../../components/voyages/londres-2027/programme-jour.tsx";
import { useMaintenant } from "../../components/voyages/londres-2027/use-maintenant.ts";
import { useMeteo } from "../../components/voyages/londres-2027/use-meteo.ts";

const menu = [
  ...jours.map(({ id, numero, abrege }) => ({ id, icone: numero, nom: abrege })),
  { id: "meteo", icone: "🌤️", nom: "Météo" },
  { id: "reserver", icone: "🎟️", nom: "Réserver" },
  { id: "budget", icone: "💷", nom: "Budget" },
];

function VoyageLondres2027() {
  const previsions = useMeteo();
  const maintenant = useMaintenant();
  const [ouvertes, setOuvertes] = useState<string[]>([]);
  const [cible, setCible] = useState<{ id: string } | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const initialisee = useRef(false);

  const ouvrir = (id: string) => {
    if (!menu.some((section) => section.id === id)) return;
    setOuvertes([id]);
    setCible({ id });
  };

  const aller = (event: MouseEvent, id: string) => {
    event.preventDefault();
    ouvrir(id);
    window.history.replaceState(window.history.state, "", `#${id}`);
  };

  // Une section choisie dans le menu s'ouvre, puis la page s'y place.
  useEffect(() => {
    if (cible) document.getElementById(cible.id)?.scrollIntoView({ behavior: "instant" });
  }, [cible]);

  // Lien direct vers une section (#mardi).
  useEffect(() => {
    if (window.location.hash) ouvrir(window.location.hash.slice(1));
  }, []);

  // Pendant le séjour, la page s'ouvre sur le jour en cours.
  useEffect(() => {
    if (!maintenant || initialisee.current) return;
    initialisee.current = true;
    if (!window.location.hash) setOuvertes([jours[maintenant.jour].id]);
  }, [maintenant]);

  // Onglet du menu correspondant à la section visible.
  useEffect(() => {
    const reperer = () => {
      const seuil = window.innerHeight * 0.35;
      const visible = ouvertes.find((id) => {
        const cadre = document.getElementById(id)?.getBoundingClientRect();
        return cadre && cadre.top <= seuil && cadre.bottom > seuil;
      });
      setActive(visible ?? null);
    };
    reperer();
    window.addEventListener("scroll", reperer, { passive: true });
    return () => window.removeEventListener("scroll", reperer);
  }, [ouvertes, cible]);

  const section = (id: string, titre: string, contenu: ReactNode, sousTitre?: string) => (
    <details
      key={id}
      id={id}
      open={ouvertes.includes(id)}
      onToggle={({ currentTarget: { open } }) =>
        setOuvertes((ids) => (ids.includes(id) === open ? ids : open ? [...ids, id] : ids.filter((autre) => autre !== id)))
      }
    >
      <summary>
        <h2>
          {titre}
          {sousTitre && <span>{sousTitre}</span>}
        </h2>
      </summary>
      {contenu}
    </details>
  );

  const previsionConnue = jours.some(({ date }) => previsions[date]);

  return (
    <div className="voyage-londres">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Figtree:wght@400;600&display=swap"
        precedence="default"
      />
      <Hero />

      <nav aria-label="Menu du voyage">
        <div>
          {menu.map(({ id, icone, nom }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={(event) => aller(event, id)}>
              <span>{icone}</span>
              {nom}
            </a>
          ))}
        </div>
      </nav>

      <main>
        {maintenant && <EnCeMoment maintenant={maintenant} />}

        <div className="raccourcis">
          <div>
            {raccourcis.map(({ emoji, nom, lien }) => (
              <LienExterne key={nom} href={lien}>
                <span aria-hidden="true">{emoji}</span>
                {nom}
              </LienExterne>
            ))}
          </div>
        </div>

        {jours.map((jour, index) => {
          const suivant = jours[index + 1];
          return section(
            jour.id,
            jour.titre,
            <>
              <ProgrammeJour
                jour={jour}
                prevision={previsions[jour.date]}
                minutes={maintenant?.jour === index ? maintenant.minutes : undefined}
              />
              <button type="button" className="suivant" onClick={(event) => aller(event, suivant?.id ?? "reserver")}>
                {suivant?.titre ?? "À réserver"}
              </button>
            </>,
            jour.sousTitre,
          );
        })}

        {section(
          "meteo",
          "Météo",
          <>
            <p>
              {previsionConnue
                ? "Prévisions actualisées à chaque ouverture de la page."
                : "Les prévisions s'afficheront ici automatiquement à partir du 30 janvier environ. En février à Londres, il fait d'habitude 8 à 9 °C le jour et 2 à 3 °C la nuit, avec de la pluie environ un jour sur trois."}
            </p>
            <ul className="etapes">
              {jours.map((jour, index) => (
                <li key={jour.id}>
                  <time>{`${jour.abrege} ${jour.numero}`}</time>
                  <div>
                    <MeteoJour
                      jour={jour}
                      prevision={previsions[jour.date]}
                      minutes={maintenant?.jour === index ? maintenant.minutes : undefined}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="source-meteo">
              Données : <LienExterne href="https://open-meteo.com/">Open-Meteo</LienExterne>
            </p>
          </>,
        )}

        {section("reserver", "À réserver", <ListeReservations />)}

        {section(
          "budget",
          "Budget pour deux",
          <ul className="budget">
            {budget.map(({ poste, montant }, index) => (
              <li key={poste}>
                {index === budget.length - 1 ? <b>{poste}</b> : poste}
                <b>{montant}</b>
              </li>
            ))}
          </ul>,
        )}
      </main>
    </div>
  );
}

export default VoyageLondres2027;
