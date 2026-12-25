import { useEffect, useState } from "react";
import { jours } from "../../data/voyages/londres-2027-data.ts";

export type Maintenant = { jour: number; minutes: number };

const lireHeureLondres = (): Maintenant | null => {
  const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const valeurs = Object.fromEntries(format.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  const jour = jours.findIndex(({ date }) => date === `${valeurs.year}-${valeurs.month}-${valeurs.day}`);
  return jour < 0 ? null : { jour, minutes: Number(valeurs.hour) * 60 + Number(valeurs.minute) };
};

/** Jour et heure de Londres pendant le séjour, sinon null (et toujours null au pré-rendu). */
export function useMaintenant() {
  const [maintenant, setMaintenant] = useState<Maintenant | null>(null);

  useEffect(() => {
    const actualiser = () => setMaintenant(lireHeureLondres());
    actualiser();
    const minuteur = setInterval(actualiser, 30_000);
    document.addEventListener("visibilitychange", actualiser);
    return () => {
      clearInterval(minuteur);
      document.removeEventListener("visibilitychange", actualiser);
    };
  }, []);

  return maintenant;
}

/** « 9 h 15 » en minutes depuis minuit. */
export const enMinutes = (heure: string) => {
  const [heures, minutes] = heure.match(/\d+/g)!.map(Number);
  return heures * 60 + minutes;
};
