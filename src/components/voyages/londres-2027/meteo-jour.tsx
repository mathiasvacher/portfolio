import type { Jour } from "../../data/voyages/londres-2027-data.ts";
import CourseSoleil from "./course-soleil.tsx";
import type { Prevision } from "./use-meteo.ts";

type Props = {
  jour: Jour;
  prevision?: Prevision;
  /** Heure de Londres en minutes si ce jour est en cours. */
  minutes?: number;
};

function MeteoJour({ jour, prevision, minutes }: Props) {
  return (
    <>
      <b>{prevision ? `${prevision.temps}, ${prevision.min} à ${prevision.max} °C` : "Prévision à venir"}</b>
      {prevision?.pluie != null && <small>{`Risque de pluie : ${prevision.pluie} %`}</small>}
      <CourseSoleil soleil={jour.soleil} minutes={minutes} />
    </>
  );
}

export default MeteoJour;
