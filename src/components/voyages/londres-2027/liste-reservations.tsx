import { useEffect, useState } from "react";
import { reservations } from "../../data/voyages/londres-2027-data.ts";
import { LienExterne } from "./liens.tsx";

const CLE = "londres-2027-reservations";

function ListeReservations() {
  const [faites, setFaites] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      setFaites(JSON.parse(localStorage.getItem(CLE) ?? "{}"));
    } catch {
      // Stockage indisponible : les cases restent utilisables sans être mémorisées.
    }
  }, []);

  const cocher = (id: string, faite: boolean) => {
    const suivantes = { ...faites, [id]: faite };
    setFaites(suivantes);
    try {
      localStorage.setItem(CLE, JSON.stringify(suivantes));
    } catch {
      // Idem.
    }
  };

  return (
    <ul className="reservations">
      {reservations.map(({ id, titre, note, liens }) => (
        <li key={id}>
          <label>
            <input type="checkbox" checked={Boolean(faites[id])} onChange={(event) => cocher(id, event.target.checked)} />
            <span>
              <b>{titre}</b>
              {note && <small>{note}</small>}
            </span>
          </label>
          {liens.map((lien) => (
            <LienExterne key={lien} href={lien}>{new URL(lien).hostname.replace("www.", "")}</LienExterne>
          ))}
        </li>
      ))}
    </ul>
  );
}

export default ListeReservations;
