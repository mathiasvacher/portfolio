import type { Jour } from "../../data/voyages/londres-2027-data.ts";
import type { Prevision } from "./use-meteo.ts";

function MeteoJour({ jour, prevision }: { jour: Jour; prevision?: Prevision }) {
  const { lever, coucher, nuit } = jour.soleil;
  return (
    <>
      <b>{prevision ? `${prevision.temps}, ${prevision.min} à ${prevision.max} °C` : "Prévision à venir"}</b>
      <small>
        {prevision?.pluie != null && `Risque de pluie : ${prevision.pluie} %. `}
        {`Lever ${lever}, coucher ${coucher}, nuit vers ${nuit}.`}
      </small>
    </>
  );
}

export default MeteoJour;
