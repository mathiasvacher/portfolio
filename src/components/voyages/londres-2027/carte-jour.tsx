import { useState } from "react";
import type { Carte } from "../../data/voyages/londres-2027-data.ts";
import { LienExterne, LienLieu } from "./liens.tsx";

const enPoints = (points: number[][]) => points.map((point) => point.join(",")).join(" ");

function CarteJour({ carte, titre }: { carte: Carte; titre: string }) {
  const [codeActif, setCodeActif] = useState<string | null>(null);
  const actif = carte.reperes.find(({ code }) => code === codeActif);
  const trace = carte.trace.map((code) => {
    const { x, y } = carte.reperes.find((repere) => repere.code === code)!;
    return [x, y];
  });

  return (
    <>
      <div className="carte">
        <img src={carte.image} width={carte.largeur} height={carte.hauteur} alt={`Carte : ${titre}`} loading="lazy" />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={enPoints(trace)} fill="none" stroke="#8a1c3b" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          {carte.bateau && (
            <polyline points={enPoints(carte.bateau)} fill="none" stroke="#1f5f7a" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          )}
        </svg>
        {carte.reperes.map(({ code, x, y, nom }) => (
          <button
            key={code}
            type="button"
            className={code === "H" ? "repere repere-hotel" : "repere"}
            style={{ left: `${x}%`, top: `${y}%` }}
            aria-label={nom}
            aria-pressed={code === codeActif}
            onClick={() => setCodeActif(code)}
          >
            {code}
          </button>
        ))}
        <LienExterne className="credit-carte" href="https://www.openstreetmap.org/copyright">© OpenStreetMap</LienExterne>
      </div>
      <div className="carte-info" aria-live="polite">
        {actif ? (
          <>
            <b>{actif.nom}</b>
            <small>{actif.texte}</small>
            <LienLieu lieu={actif.lieu} className="lien">Voir sur Google Maps</LienLieu>
          </>
        ) : (
          `Touchez un repère pour voir le lieu.${carte.bateau ? " En bleu, le bateau." : ""}`
        )}
      </div>
    </>
  );
}

export default CarteJour;
