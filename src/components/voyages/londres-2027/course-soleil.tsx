import type { Jour } from "../../data/voyages/londres-2027-data.ts";
import { enMinutes } from "./use-maintenant.ts";

// Demi-ellipse du lever (à gauche) au coucher (à droite), posée sur l'horizon.
const HORIZON = 74;
const CENTRE = 130;
const RAYON_X = 104;
const RAYON_Y = 58;

type Props = {
  soleil: Jour["soleil"];
  /** Heure de Londres en minutes si ce jour est en cours. */
  minutes?: number;
};

function CourseSoleil({ soleil: { lever, coucher, nuit }, minutes }: Props) {
  const debut = enMinutes(lever);
  const duree = enMinutes(coucher) - debut;
  // Le soleil suit l'heure pendant le séjour ; les autres jours, il reste au plus haut.
  const avancement = minutes === undefined ? 0.5 : (minutes - debut) / duree;
  const faitJour = avancement >= 0 && avancement <= 1;
  const angle = Math.PI * (1 - avancement);

  return (
    <div className="course-soleil">
      <svg viewBox="0 0 300 84" aria-hidden="true">
        <path className="ciel" d={`M${CENTRE - RAYON_X} ${HORIZON}a${RAYON_X} ${RAYON_Y} 0 0 1 ${RAYON_X * 2} 0z`} />
        <path className="arc" d={`M${CENTRE - RAYON_X} ${HORIZON}a${RAYON_X} ${RAYON_Y} 0 0 1 ${RAYON_X * 2} 0`} />
        <path className="horizon" d={`M4 ${HORIZON}h292`} />
        <circle className="borne" cx={CENTRE - RAYON_X} cy={HORIZON} r="3.5" />
        <circle className="borne" cx={CENTRE + RAYON_X} cy={HORIZON} r="3.5" />
        <text x={CENTRE} y={HORIZON - 14}>{`${Math.floor(duree / 60)} h ${String(duree % 60).padStart(2, "0")} de jour`}</text>
        {faitJour && (
          <g transform={`translate(${(CENTRE + RAYON_X * Math.cos(angle)).toFixed(1)} ${(HORIZON - RAYON_Y * Math.sin(angle)).toFixed(1)})`}>
            <circle className="halo" r="15" />
            <circle className="astre" r="9" />
          </g>
        )}
        <path className={faitJour ? "lune" : "lune levee"} d="M279 36a13 13 0 1 0 9 21 11 11 0 0 1-9-21z" />
      </svg>
      <dl>
        <div>
          <dt>Lever</dt>
          <dd>{lever}</dd>
        </div>
        <div>
          <dt>Coucher</dt>
          <dd>{coucher}</dd>
        </div>
        <div>
          <dt>Nuit</dt>
          <dd>{nuit}</dd>
        </div>
      </dl>
    </div>
  );
}

export default CourseSoleil;
