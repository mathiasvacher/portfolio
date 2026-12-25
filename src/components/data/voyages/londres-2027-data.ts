import carte1 from "../../../assets/img/voyages/londres-2027/carte-j1.webp";
import carte2 from "../../../assets/img/voyages/londres-2027/carte-j2.webp";
import carte3 from "../../../assets/img/voyages/londres-2027/carte-j3.webp";
import carte4 from "../../../assets/img/voyages/londres-2027/carte-j4.webp";

export type Trajet = { lieu: string; mode: "walking" | "transit"; libelle?: string };

export type Etape = {
  heure: string;
  titre: string;
  note?: string;
  /** Recherche Google Maps ouverte au clic sur le titre. */
  fiche?: string;
  restaurants?: { nom: string; note: string }[];
  trajets: Trajet[];
};

/** Positions en pourcentage de la largeur et de la hauteur de l'image. */
export type Carte = {
  image: string;
  largeur: number;
  hauteur: number;
  trace: string[];
  reperes: { code: string; x: number; y: number; nom: string; texte: string; lieu: string }[];
  bateau?: number[][];
};

export type Jour = {
  id: string;
  date: string;
  abrege: string;
  numero: string;
  titre: string;
  sousTitre: string;
  soleil: { lever: string; coucher: string; nuit: string };
  etapes: Etape[];
  carte: Carte;
  itineraire: string;
};

export type Reservation = { id: string; titre: string; note: string; liens: string[] };

/** 7 h 50, heure française. */
export const DEPART = Date.UTC(2027, 1, 14, 6, 50);

export const jours: Jour[] = [
  {
    id: "dimanche",
    date: "2027-02-14",
    abrege: "Dim",
    numero: "14",
    titre: "Dimanche 14",
    sousTitre: "Westminster, Kensington, Soho",
    soleil: {
      lever: "7 h 17",
      coucher: "17 h 13",
      nuit: "17 h 48",
    },
    etapes: [
      {
        heure: "9 h 15",
        titre: "Départ de Gatwick",
        note: "Train Southern direct jusqu'à Victoria. 10,70 £ par personne.",
        fiche: "Gatwick Airport",
        trajets: [
          {
            lieu: "Gatwick Airport Station",
            mode: "transit",
          },
        ],
      },
      {
        heure: "10 h 15",
        titre: "Bagages en consigne à Victoria",
        note: "Consigne de la gare, ou point Stasher ou Bounce à côté, dès 5 £ environ par sac.",
        fiche: "Left Luggage Victoria Station London",
        trajets: [
          {
            lieu: "Victoria Station, London",
            mode: "transit",
          },
        ],
      },
      {
        heure: "11 h 00",
        titre: "Big Ben",
        fiche: "Big Ben London",
        trajets: [
          {
            lieu: "Big Ben, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "11 h 45",
        titre: "St James's Park et ses écureuils",
        fiche: "St James's Park London",
        trajets: [
          {
            lieu: "St James's Park, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "12 h 45",
        titre: "Déjeuner près de Victoria",
        fiche: "Market Halls Victoria London",
        restaurants: [
          {
            nom: "Market Halls Victoria",
            note: "Neuf cuisines face à la gare. Moins de 30 £.",
          },
          {
            nom: "Market Place Food Hall Victoria",
            note: "Dix stands dans la gare même, dès 11 h.",
          },
        ],
        trajets: [
          {
            lieu: "Victoria Station, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "14 h 15",
        titre: "Récupérer les bagages",
        fiche: "Left Luggage Victoria Station London",
        trajets: [
          {
            lieu: "Victoria Station, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "15 h 00",
        titre: "Check-in et pause",
        fiche: "Kula London Kensington, 25 Courtfield Gardens, London SW5 0PG",
        trajets: [
          {
            lieu: "25 Courtfield Gardens, London SW5 0PG",
            mode: "transit",
          },
        ],
      },
      {
        heure: "16 h 00",
        titre: "Natural History Museum",
        note: "Ferme à 17 h 50.",
        fiche: "Natural History Museum London",
        trajets: [
          {
            lieu: "Natural History Museum, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "18 h 15",
        titre: "Piccadilly Circus et Chinatown",
        fiche: "Piccadilly Circus London",
        trajets: [
          {
            lieu: "Piccadilly Circus, London",
            mode: "transit",
          },
        ],
      },
      {
        heure: "19 h 30",
        titre: "Dîner de Saint-Valentin à Soho",
        fiche: "Soho London",
        restaurants: [
          {
            nom: "Browns Covent Garden",
            note: "Menu Saint-Valentin dès 50 £.",
          },
          {
            nom: "Sussex British Bistro Soho",
            note: "Cuisine britannique, menu à 78 £.",
          },
          {
            nom: "Bocconcino Soho",
            note: "Italien avec musique, menu à 95 £.",
          },
        ],
        trajets: [
          {
            lieu: "Soho, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "21 h 30",
        titre: "Outernet",
        fiche: "Outernet London",
        trajets: [
          {
            lieu: "Outernet London",
            mode: "walking",
          },
          {
            lieu: "25 Courtfield Gardens, London SW5 0PG",
            mode: "transit",
            libelle: "Rentrer à l'hôtel",
          },
        ],
      },
    ],
    carte: {
      image: carte1,
      largeur: 770,
      hauteur: 490,
      trace: ["1", "2", "3", "1", "H", "4", "5", "6"],
      reperes: [
        {
          code: "1",
          x: 71.08,
          y: 78.54,
          nom: "Gare de Victoria",
          texte: "Arrivée de Gatwick et consigne à bagages.",
          lieu: "Victoria Station, London",
        },
        {
          code: "2",
          x: 94.55,
          y: 61.83,
          nom: "Big Ben",
          texte: "La tour de l'horloge du Parlement, au bord de la Tamise.",
          lieu: "Big Ben, London",
        },
        {
          code: "3",
          x: 83.23,
          y: 56.06,
          nom: "St James's Park",
          texte: "Le parc aux écureuils et aux pélicans, devant Buckingham.",
          lieu: "St James's Park, London",
        },
        {
          code: "4",
          x: 32.21,
          y: 73.98,
          nom: "Natural History Museum",
          texte: "Dinosaures, minéraux et un hall spectaculaire. Gratuit.",
          lieu: "Natural History Museum, London",
        },
        {
          code: "5",
          x: 83.23,
          y: 33.27,
          nom: "Piccadilly Circus",
          texte: "La place aux écrans géants, à voir de nuit.",
          lieu: "Piccadilly Circus, London",
        },
        {
          code: "6",
          x: 88.05,
          y: 15.34,
          nom: "Outernet",
          texte: "Écrans immersifs sur quatre étages. Gratuit.",
          lieu: "Outernet London",
        },
        {
          code: "H",
          x: 15.24,
          y: 84.31,
          nom: "Hôtel",
          texte: "Kula London, 25 Courtfield Gardens, SW5 0PG.",
          lieu: "25 Courtfield Gardens, London SW5 0PG",
        },
      ],
    },
    itineraire:
      "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Victoria%20Station%2C%20London&destination=Victoria%20Station%2C%20London&waypoints=Big%20Ben%2C%20London%7CSt%20James's%20Park%2C%20London",
  },
  {
    id: "lundi",
    date: "2027-02-15",
    abrege: "Lun",
    numero: "15",
    titre: "Lundi 15",
    sousTitre: "Relève, Covent Garden et bateau",
    soleil: {
      lever: "7 h 15",
      coucher: "17 h 15",
      nuit: "17 h 50",
    },
    etapes: [
      {
        heure: "10 h 15",
        titre: "Buckingham Palace et relève de la garde",
        note: "Cérémonie à 11 h, à confirmer : le calendrier de février n'est pas encore publié.",
        fiche: "Buckingham Palace London",
        trajets: [
          {
            lieu: "Buckingham Palace, London",
            mode: "transit",
          },
        ],
      },
      {
        heure: "13 h 00",
        titre: "Déjeuner à Seven Dials, puis Neal's Yard",
        fiche: "Neal's Yard London",
        restaurants: [
          {
            nom: "Seven Dials Market",
            note: "Une vingtaine de stands, plats à moins de 15 £. Burgers de Bleecker, fromages sur tapis roulant chez Pick & Cheese.",
          },
        ],
        trajets: [
          {
            lieu: "Seven Dials Market, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "14 h 45",
        titre: "Covent Garden et King Street",
        note: "Partez à 16 h 15 pour le bateau.",
        fiche: "Covent Garden London",
        trajets: [
          {
            lieu: "Covent Garden Market, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "17 h 25",
        titre: "Uber Boat, de Canary Wharf à Westminster",
        note: "Le soleil se couche à 17 h 15. Asseyez-vous devant, à droite. Arrivée à 18 h 01. Bateau suivant : 17 h 42.",
        fiche: "Uber Boat by Thames Clippers Canary Wharf Pier",
        trajets: [
          {
            lieu: "Canary Wharf Pier, London",
            mode: "transit",
          },
        ],
      },
      {
        heure: "18 h 00",
        titre: "Big Ben illuminé, puis soirée libre",
        fiche: "Big Ben London",
        restaurants: [
          {
            nom: "Dishoom Covent Garden",
            note: "Indien, environ 35 £. Sans réservation après 18 h, donc attente possible.",
          },
          {
            nom: "Seven Dials Market",
            note: "Plan B, ouvert jusqu'à 22 h.",
          },
        ],
        trajets: [
          {
            lieu: "Big Ben, London",
            mode: "walking",
          },
          {
            lieu: "25 Courtfield Gardens, London SW5 0PG",
            mode: "transit",
            libelle: "Rentrer à l'hôtel",
          },
        ],
      },
    ],
    carte: {
      image: carte2,
      largeur: 890,
      hauteur: 370,
      trace: ["H", "1", "2", "3"],
      reperes: [
        {
          code: "1",
          x: 29.88,
          y: 60.09,
          nom: "Buckingham Palace",
          texte: "La résidence du roi, et la relève de la garde à 11 h.",
          lieu: "Buckingham Palace, London",
        },
        {
          code: "2",
          x: 38,
          y: 37.96,
          nom: "Covent Garden et Neal's Yard",
          texte: "Halles couvertes, King Street et une petite cour très colorée.",
          lieu: "Covent Garden Market, London",
        },
        {
          code: "3",
          x: 88.34,
          y: 53.05,
          nom: "Canary Wharf Pier",
          texte: "Départ de l'Uber Boat à 17 h 25.",
          lieu: "Canary Wharf Pier, London",
        },
        {
          code: "4",
          x: 38.94,
          y: 59.89,
          nom: "Westminster Pier",
          texte: "Arrivée du bateau à 18 h 01, au pied de Big Ben.",
          lieu: "Westminster Pier, London",
        },
        {
          code: "H",
          x: 3.91,
          y: 77.18,
          nom: "Hôtel",
          texte: "Kula London, 25 Courtfield Gardens, SW5 0PG.",
          lieu: "25 Courtfield Gardens, London SW5 0PG",
        },
      ],
      bateau: [
        [88.34, 53.05],
        [85.11, 47.62],
        [82.25, 46.61],
        [78.09, 51.64],
        [73.92, 55.26],
        [69.24, 56.47],
        [65.07, 54.66],
        [61.43, 50.63],
        [57.26, 48.62],
        [52.58, 46.21],
        [47.37, 44.6],
        [42.43, 47.62],
        [40.24, 54.66],
        [38.94, 59.89],
      ],
    },
    itineraire:
      "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Buckingham%20Palace%2C%20London&destination=Covent%20Garden%20Market%2C%20London&waypoints=Piccadilly%20Circus%2C%20London%7CNeal's%20Yard%2C%20London",
  },
  {
    id: "mardi",
    date: "2027-02-16",
    abrege: "Mar",
    numero: "16",
    titre: "Mardi 16",
    sousTitre: "Camden et Sky Garden",
    soleil: {
      lever: "7 h 13",
      coucher: "17 h 17",
      nuit: "17 h 52",
    },
    etapes: [
      {
        heure: "10 h 00",
        titre: "Rollercoaster souterrain, Babylon Park",
        note: "8 Castlehaven Road. Petit parc surtout familial, environ 30 £ chacun en illimité.",
        fiche: "Babylon Park London",
        trajets: [
          {
            lieu: "Babylon Park, 8 Castlehaven Road, London",
            mode: "transit",
          },
        ],
      },
      {
        heure: "11 h 15",
        titre: "Camden Market et rue des parapluies",
        fiche: "Camden Market London",
        trajets: [
          {
            lieu: "Camden Market, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "12 h 00",
        titre: "Lyna London",
        note: "Dans Camden Market, à Hawley Wharf. Une fiche la dit fermée le mardi : appelez avant, +44 7449 021545.",
        fiche: "Lyna London Camden Market",
        trajets: [
          {
            lieu: "Hawley Wharf, Camden Market, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "13 h 15",
        titre: "Déjeuner à Borough Market",
        fiche: "Borough Market London",
        restaurants: [
          {
            nom: "Padella Borough Market",
            note: "Pâtes fraîches, 13 à 17 £. Rejoignez la file sur l'appli Dojo dès 11 h 45.",
          },
          {
            nom: "Kappacasein Borough Market",
            note: "Toast au fromage fondu, environ 8,50 £.",
          },
        ],
        trajets: [
          {
            lieu: "Borough Market, London",
            mode: "transit",
          },
        ],
      },
      {
        heure: "14 h 45",
        titre: "Quais et Tower Bridge",
        fiche: "Tower Bridge London",
        trajets: [
          {
            lieu: "Tower Bridge, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "16 h 30",
        titre: "Sky Garden au coucher du soleil",
        note: "Créneau visé : 16 h 45. Soleil couché à 17 h 17.",
        fiche: "Sky Garden London",
        trajets: [
          {
            lieu: "Sky Garden, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "18 h 00",
        titre: "Leadenhall Market, puis dîner libre",
        fiche: "Leadenhall Market London",
        restaurants: [
          {
            nom: "La Viña Leadenhall",
            note: "Tapas dans le marché, 30 à 49 £. Horaires à vérifier.",
          },
          {
            nom: "Osteria del Mercato Leadenhall",
            note: "Italien, 30 à 49 £. Horaires à vérifier.",
          },
        ],
        trajets: [
          {
            lieu: "Leadenhall Market, London",
            mode: "walking",
          },
          {
            lieu: "25 Courtfield Gardens, London SW5 0PG",
            mode: "transit",
            libelle: "Rentrer à l'hôtel",
          },
        ],
      },
    ],
    carte: {
      image: carte3,
      largeur: 610,
      hauteur: 530,
      trace: ["H", "1", "2"],
      reperes: [
        {
          code: "1",
          x: 39.12,
          y: 8.81,
          nom: "Camden",
          texte: "Babylon Park, le marché, la rue des parapluies et Lyna.",
          lieu: "Camden Market, London",
        },
        {
          code: "2",
          x: 86.59,
          y: 55.88,
          nom: "La City et London Bridge",
          texte: "Borough Market, Tower Bridge et Sky Garden, à distance de marche.",
          lieu: "Sky Garden, London",
        },
        {
          code: "H",
          x: 5.7,
          y: 76.52,
          nom: "Hôtel",
          texte: "Kula London, 25 Courtfield Gardens, SW5 0PG.",
          lieu: "25 Courtfield Gardens, London SW5 0PG",
        },
      ],
    },
    itineraire:
      "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=Borough%20Market%2C%20London&destination=Sky%20Garden%2C%20London&waypoints=Tower%20Bridge%2C%20London",
  },
  {
    id: "mercredi",
    date: "2027-02-17",
    abrege: "Mer",
    numero: "17",
    titre: "Mercredi 17",
    sousTitre: "Notting Hill et Kensington",
    soleil: {
      lever: "7 h 11",
      coucher: "17 h 18",
      nuit: "17 h 54",
    },
    etapes: [
      {
        heure: "9 h 30",
        titre: "Check-out et bagages",
        note: "À l'hôtel s'il accepte, sinon dans un point Stasher ou Bounce vers Earl's Court.",
        fiche: "Kula London Kensington, 25 Courtfield Gardens, London SW5 0PG",
        trajets: [
          {
            lieu: "25 Courtfield Gardens, London SW5 0PG",
            mode: "transit",
          },
        ],
      },
      {
        heure: "10 h 15",
        titre: "Kyoto Garden, Holland Park",
        note: "Jardin japonais avec cascade.",
        fiche: "Kyoto Garden Holland Park London",
        trajets: [
          {
            lieu: "Kyoto Garden, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "11 h 15",
        titre: "Notting Hill et Portobello Road",
        note: "Maisons colorées et boutiques. Lyna y a une deuxième adresse, au 281 Portobello Road.",
        fiche: "Portobello Road London",
        trajets: [
          {
            lieu: "Portobello Road, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "12 h 30",
        titre: "Déjeuner à Notting Hill",
        fiche: "Notting Hill London",
        restaurants: [
          {
            nom: "The Hayden Notting Hill",
            note: "Pub, plat et boisson à 15 £ le midi en semaine.",
          },
          {
            nom: "Gold Notting Hill",
            note: "Cuisine européenne sur Portobello Road, 26 à 40 £.",
          },
        ],
        trajets: [
          {
            lieu: "Notting Hill Gate, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "13 h 45",
        titre: "Kensington Gardens et Hyde Park",
        fiche: "Kensington Gardens London",
        trajets: [
          {
            lieu: "Kensington Gardens, London",
            mode: "walking",
          },
        ],
      },
      {
        heure: "15 h 30",
        titre: "Départ pour Gatwick",
        note: "Grève du métro annoncée dès 12 h : marchez jusqu'à West Brompton, puis Overground jusqu'à Clapham Junction et train Southern. Pour un vol à 22 h 25, partez à 18 h 40.",
        fiche: "Gatwick Airport",
        trajets: [
          {
            lieu: "West Brompton Station, London",
            mode: "walking",
            libelle: "Aller à West Brompton",
          },
          {
            lieu: "Gatwick Airport Station",
            mode: "transit",
            libelle: "Puis aller à Gatwick",
          },
        ],
      },
    ],
    carte: {
      image: carte4,
      largeur: 460,
      hauteur: 475,
      trace: ["H", "1", "2", "3", "H", "4"],
      reperes: [
        {
          code: "1",
          x: 20.75,
          y: 41.84,
          nom: "Kyoto Garden",
          texte: "Jardin japonais avec cascade, dans Holland Park.",
          lieu: "Kyoto Garden, London",
        },
        {
          code: "2",
          x: 25.18,
          y: 13,
          nom: "Notting Hill",
          texte: "Maisons colorées et boutiques de Portobello Road.",
          lieu: "Portobello Road, London",
        },
        {
          code: "3",
          x: 62.04,
          y: 34.63,
          nom: "Kensington Gardens",
          texte: "Le parc du palais de Kensington, qui prolonge Hyde Park.",
          lieu: "Kensington Gardens, London",
        },
        {
          code: "4",
          x: 38.07,
          y: 91.34,
          nom: "Gare de West Brompton",
          texte: "Départ vers Gatwick sans prendre le métro.",
          lieu: "West Brompton Station, London",
        },
        {
          code: "H",
          x: 48.34,
          y: 72.23,
          nom: "Hôtel",
          texte: "Kula London, 25 Courtfield Gardens, SW5 0PG.",
          lieu: "25 Courtfield Gardens, London SW5 0PG",
        },
      ],
    },
    itineraire:
      "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=25%20Courtfield%20Gardens%2C%20London%20SW5%200PG&destination=25%20Courtfield%20Gardens%2C%20London%20SW5%200PG&waypoints=Kyoto%20Garden%2C%20London%7CPortobello%20Road%2C%20London%7CRound%20Pond%2C%20London",
  },
];

export const reservations: Reservation[] = [
  {
    id: "eta",
    titre: "Maintenant : ETA",
    note: "20 £ chacun, avec un passeport.",
    liens: ["https://www.gov.uk/eta"],
  },
  {
    id: "resto",
    titre: "Début janvier : dîner du 14 février",
    note: "",
    liens: ["https://www.designmynight.com/london/valentines-day-restaurants-london"],
  },
  {
    id: "consigne",
    titre: "Janvier : consigne à Victoria",
    note: "Dimanche, de 10 h à 14 h 30.",
    liens: ["https://stasher.com/luggage-storage/united-kingdom/london/victoria-station"],
  },
  {
    id: "nhm",
    titre: "14 janvier : Natural History Museum",
    note: "Gratuit, dimanche à 16 h.",
    liens: ["https://www.nhm.ac.uk/visit.html"],
  },
  {
    id: "sg2",
    titre: "25 janvier : Sky Garden",
    note: "Gratuit, mardi à 16 h 45. Connectez-vous avant 10 h, heure française.",
    liens: ["https://skygarden.london/booking/"],
  },
  {
    id: "h22",
    titre: "8 février : Horizon 22",
    note: "Gratuit, seulement si Sky Garden est complet. Ouverture à 11 h, heure française.",
    liens: ["https://horizon22.co.uk/"],
  },
  {
    id: "babylon",
    titre: "Début février : Babylon Park",
    note: "Mardi à 10 h, vacances scolaires.",
    liens: ["https://camdenmarket.com/things-to-do/babylon-park"],
  },
  {
    id: "boat",
    titre: "Début février : Uber Boat",
    note: "Lundi, Canary Wharf à Westminster. 10,60 à 12,20 £ en ligne, plus cher au ponton.",
    liens: ["https://www.thamesclippers.com/plan-your-journey/ticket-information"],
  },
  {
    id: "greve",
    titre: "Semaine du 8 février : grève et relève de la garde",
    note: "Vérifiez que rien n'a changé. Regardez aussi les horaires du bateau.",
    liens: [
      "https://tfl.gov.uk/status-updates/strikes",
      "https://www.householddivision.org.uk/changing-the-guard-calendar",
    ],
  },
];

export const budget: { poste: string; montant: string }[] = [
  {
    poste: "Transports, bateau et ETA",
    montant: "≈ 166 £",
  },
  {
    poste: "Consigne, deux sacs",
    montant: "10 à 40 £",
  },
  {
    poste: "Babylon Park",
    montant: "≈ 60 £",
  },
  {
    poste: "Dîner de Saint-Valentin",
    montant: "113 à 214 £",
  },
  {
    poste: "Autres repas (estimation)",
    montant: "280 à 400 £",
  },
  {
    poste: "Autres visites",
    montant: "gratuites",
  },
  {
    poste: "Total, hors vol, hôtel et achats",
    montant: "630 à 880 £",
  },
];

export const raccourcis: { emoji: string; nom: string; lien: string }[] = [
  {
    emoji: "🏨",
    nom: "Rentrer à l'hôtel",
    lien: "https://www.google.com/maps/dir/?api=1&travelmode=transit&destination=25%20Courtfield%20Gardens%2C%20London%20SW5%200PG",
  },
  {
    emoji: "🚇",
    nom: "Métro en direct",
    lien: "https://tfl.gov.uk/tube-dlr-overground/status/",
  },
  {
    emoji: "🍽️",
    nom: "Restaurants",
    lien: "https://www.google.com/maps/search/?api=1&query=restaurants%20near%20me",
  },
  {
    emoji: "☕",
    nom: "Cafés",
    lien: "https://www.google.com/maps/search/?api=1&query=coffee%20near%20me",
  },
  {
    emoji: "🚻",
    nom: "Toilettes",
    lien: "https://www.google.com/maps/search/?api=1&query=public%20toilets%20near%20me",
  },
  {
    emoji: "💊",
    nom: "Pharmacie",
    lien: "https://www.google.com/maps/search/?api=1&query=pharmacy%20near%20me",
  },
];
