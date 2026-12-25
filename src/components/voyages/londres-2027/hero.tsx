import { useEffect, useState } from "react";
import { DEPART } from "../../data/voyages/londres-2027-data.ts";
import { Coeur, Logo, Tamise } from "./illustrations.tsx";

const DUREE_SEJOUR = 4 * 24 * 60 * 60 * 1000;

const texteDepart = () => {
  const reste = DEPART - Date.now();
  if (reste <= 0) return reste > -DUREE_SEJOUR ? "Bon voyage !" : "";
  const minutes = Math.ceil(reste / 60_000);
  const jours = Math.floor(minutes / 1440);
  const prefixe = jours ? `${jours} ${jours > 1 ? "jours" : "jour"}, ` : "";
  return `Départ dans ${prefixe}${Math.floor((minutes % 1440) / 60)} h et ${minutes % 60} min`;
};

function Hero() {
  // Calculé après l'affichage : le HTML pré-généré ne connaît pas l'heure du visiteur.
  const [depart, setDepart] = useState("\u00a0");

  useEffect(() => {
    const actualiser = () => setDepart(texteDepart());
    actualiser();
    const minuteur = setInterval(actualiser, 10_000);
    return () => clearInterval(minuteur);
  }, []);

  return (
    <div className="hero-voyage">
      <div>
        <Logo />
        <h1>
          Londres <span>en amoureux<Coeur /></span>
        </h1>
        <p>Du 14 au 17 février 2027</p>
        <p className="compte-a-rebours" role="timer">{depart}</p>
      </div>
      <Tamise />
    </div>
  );
}

export default Hero;
