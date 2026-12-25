import type { ReactNode } from "react";
import type { Trajet } from "../../data/voyages/londres-2027-data.ts";

export const LienExterne = ({ href, className, children }: { href: string; className?: string; children: ReactNode }) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

/** Fiche ou recherche Google Maps. */
export const LienLieu = ({ lieu, className, children }: { lieu: string; className?: string; children: ReactNode }) => (
  <LienExterne className={className} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lieu)}`}>
    {children}
  </LienExterne>
);

/** Itinéraire Google Maps depuis la position actuelle. */
export const LienTrajet = ({ trajet, className = "lien" }: { trajet: Trajet; className?: string }) => (
  <LienExterne
    className={className}
    href={`https://www.google.com/maps/dir/?api=1&travelmode=${trajet.mode}&destination=${encodeURIComponent(trajet.lieu)}`}
  >
    {trajet.libelle ?? "Itinéraire"}
  </LienExterne>
);
