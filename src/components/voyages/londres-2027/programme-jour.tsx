import type { Jour } from "../../data/voyages/londres-2027-data.ts";
import CarteJour from "./carte-jour.tsx";
import { LienExterne, LienLieu, LienTrajet } from "./liens.tsx";
import MeteoJour from "./meteo-jour.tsx";
import { enMinutes } from "./use-maintenant.ts";
import type { Prevision } from "./use-meteo.ts";

type Props = {
  jour: Jour;
  prevision?: Prevision;
  /** Heure de Londres en minutes si ce jour est en cours. */
  minutes?: number;
};

function ProgrammeJour({ jour, prevision, minutes }: Props) {
  const indexEnCours =
    minutes === undefined ? -1 : Math.max(0, jour.etapes.filter(({ heure }) => enMinutes(heure) <= minutes).length - 1);

  const classeEtape = (index: number) => {
    if (index === indexEnCours) return "en-cours";
    return index < indexEnCours ? "passee" : undefined;
  };

  return (
    <>
      <div className="encart-meteo">
        <h3>Météo</h3>
        <MeteoJour jour={jour} prevision={prevision} minutes={minutes} />
      </div>

      <ul className="etapes">
        {jour.etapes.map((etape, index) => (
          <li key={etape.heure} className={classeEtape(index)}>
            <time>{etape.heure}</time>
            <div>
              <b>{etape.fiche ? <LienLieu lieu={etape.fiche} className="fiche">{etape.titre}</LienLieu> : etape.titre}</b>
              {etape.note && <small>{etape.note}</small>}
              {etape.restaurants && (
                <div className="restaurants">
                  {etape.restaurants.map(({ nom, note }) => (
                    <div key={nom}>
                      <LienLieu lieu={`${nom}, London`}>{nom}</LienLieu>
                      <small>{note}</small>
                    </div>
                  ))}
                </div>
              )}
              {etape.trajets.map((trajet) => <LienTrajet key={trajet.libelle ?? trajet.lieu} trajet={trajet} />)}
            </div>
          </li>
        ))}
      </ul>

      <CarteJour carte={jour.carte} titre={jour.sousTitre} />
      <div className="actions">
        <LienExterne className="bouton-voyage" href={jour.itineraire}>Itinéraire dans Google Maps</LienExterne>
        <LienLieu className="bouton-voyage secondaire" lieu="restaurants near me">Restaurants autour de moi</LienLieu>
      </div>
    </>
  );
}

export default ProgrammeJour;
