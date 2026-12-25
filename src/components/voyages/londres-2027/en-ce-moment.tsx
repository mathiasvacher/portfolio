import { jours } from "../../data/voyages/londres-2027-data.ts";
import { LienTrajet } from "./liens.tsx";
import { enMinutes, type Maintenant } from "./use-maintenant.ts";

const dansCombien = (minutes: number) => {
  if (minutes < 60) return `dans ${minutes} min`;
  const reste = minutes % 60;
  return `dans ${Math.floor(minutes / 60)} h${reste ? ` ${String(reste).padStart(2, "0")}` : ""}`;
};

/** Étape en cours et étape suivante, pendant le séjour. */
function EnCeMoment({ maintenant: { jour, minutes } }: { maintenant: Maintenant }) {
  const { etapes } = jours[jour];
  const indexSuivante = etapes.findIndex(({ heure }) => enMinutes(heure) > minutes);
  const suivante = etapes[indexSuivante];
  const enCours = suivante ? etapes[indexSuivante - 1] : etapes[etapes.length - 1];
  const demain = jours[jour + 1]?.etapes[0];

  return (
    <div className="maintenant" aria-live="polite">
      <h2>{enCours ? "Maintenant" : "Prochaine étape"}</h2>
      {enCours && <p><b>{enCours.titre}</b></p>}
      {suivante && (
        <>
          <p>
            <small>
              {enCours && "Ensuite, "}
              {dansCombien(enMinutes(suivante.heure) - minutes)}, à {suivante.heure}
            </small>
            {suivante.titre}
          </p>
          <LienTrajet trajet={{ ...suivante.trajets[0], libelle: "Itinéraire" }} className="" />
        </>
      )}
      {!suivante && demain && (
        <p>
          <small>Demain, à {demain.heure}</small>
          {demain.titre}
        </p>
      )}
      {!suivante && !demain && (
        <>
          <p>Bon retour !</p>
          <LienTrajet trajet={{ ...enCours.trajets[0], libelle: "Itinéraire" }} className="" />
        </>
      )}
    </div>
  );
}

export default EnCeMoment;
