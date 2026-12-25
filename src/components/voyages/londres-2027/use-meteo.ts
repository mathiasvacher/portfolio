import { useEffect, useState } from "react";

export type Prevision = { temps: string; min: number; max: number; pluie: number | null };
export type Previsions = Record<string, Prevision>;

const CLE = "londres-2027-meteo";
const API =
  "https://api.open-meteo.com/v1/forecast?latitude=51.51&longitude=-0.13" +
  "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
  "&timezone=Europe%2FLondon&forecast_days=16";

/** Codes météo de l'OMC renvoyés par Open-Meteo. */
const libelleTemps = (code: number) => {
  if (code === 0) return "☀️ Soleil";
  if (code <= 2) return "🌤️ Éclaircies";
  if (code === 3) return "☁️ Nuageux";
  if (code <= 48) return "🌫️ Brouillard";
  if (code <= 57) return "🌦️ Bruine";
  if (code <= 67) return "🌧️ Pluie";
  if (code <= 77) return "🌨️ Neige";
  if (code <= 82) return "🌦️ Averses";
  if (code <= 86) return "🌨️ Averses de neige";
  return "⛈️ Orages";
};

type Reponse = {
  daily: {
    time: string[];
    weather_code: (number | null)[];
    temperature_2m_max: (number | null)[];
    temperature_2m_min: (number | null)[];
    precipitation_probability_max: (number | null)[];
  };
};

/** Prévisions par date, demandées à chaque ouverture ; les dernières reçues restent lisibles hors connexion. */
export function useMeteo() {
  const [previsions, setPrevisions] = useState<Previsions>({});

  useEffect(() => {
    const annulation = new AbortController();
    let enregistrees: Previsions = {};
    try {
      enregistrees = JSON.parse(localStorage.getItem(CLE) ?? "{}");
      setPrevisions(enregistrees);
    } catch {
      // Stockage indisponible : on attend l'API.
    }

    fetch(API, { signal: annulation.signal })
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`Open-Meteo : ${reponse.status}`);
        return reponse.json() as Promise<Reponse>;
      })
      .then(({ daily }) => {
        const recues: Previsions = {};
        daily.time.forEach((date, i) => {
          const code = daily.weather_code[i];
          const min = daily.temperature_2m_min[i];
          const max = daily.temperature_2m_max[i];
          if (code == null || min == null || max == null) return;
          recues[date] = {
            temps: libelleTemps(code),
            min: Math.round(min),
            max: Math.round(max),
            pluie: daily.precipitation_probability_max[i],
          };
        });
        const toutes = { ...enregistrees, ...recues };
        setPrevisions(toutes);
        try {
          localStorage.setItem(CLE, JSON.stringify(toutes));
        } catch {
          // Sans stockage, la météo sera simplement redemandée.
        }
      })
      .catch(() => {
        // Hors connexion ou API indisponible : on garde les dernières prévisions connues.
      });

    return () => annulation.abort();
  }, []);

  return previsions;
}
