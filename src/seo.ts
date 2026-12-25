import { allProjets } from "./components/data/realisations-data.tsx";

export const SITE_URL = "https://www.mathiasvacher.fr";
const SITE_NAME = "Mathias Vacher";
const DEFAULT_OG_IMAGE = "/og-image.jpg";

export type PageSeo = {
  title: string;
  description: string;
  /** Chemin canonique, toujours terminé par « / » (forme servie par GitHub Pages). */
  path: string;
  image?: string;
  type?: "website" | "article" | "profile";
  jsonLd?: Record<string, unknown>[];
  noindex?: boolean;
  /** Favicon propre à la page (celui du portfolio par défaut). */
  icon?: string;
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mathias Vacher",
  url: `${SITE_URL}/`,
  jobTitle: "Développeur web freelance",
  sameAs: [
    "https://www.linkedin.com/in/mathias-vacher/",
    "https://github.com/mathiasvacher/",
  ],
};

const staticPages: Record<string, PageSeo> = {
  "/": {
    title: "Mathias Vacher — Développeur web freelance, sites vitrines sur mesure",
    description:
      "Développeur web freelance, je crée des sites vitrines sur mesure pour les entreprises : un site rapide, à votre image, pensé pour être trouvé sur Google et attirer de nouveaux clients.",
    path: "/",
    type: "profile",
    jsonLd: [
      person,
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        inLanguage: "fr-FR",
      },
    ],
  },
  "/services": {
    title: "Création de site vitrine clé en main à 789 € — Mathias Vacher",
    description:
      "Site vitrine sur mesure pour restaurants, bars et commerces : design à votre image, SEO local, compatible Google et ChatGPT. 789 € puis 59 €/mois pour l'hébergement et le suivi.",
    path: "/services/",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Création de site vitrine clé en main",
        serviceType: "Création de site internet",
        provider: person,
        areaServed: { "@type": "Country", name: "France" },
        offers: [
          {
            "@type": "Offer",
            name: "Site vitrine clé en main",
            price: "789",
            priceCurrency: "EUR",
          },
          {
            "@type": "Offer",
            name: "Suivi du site (hébergement, maintenance, SEO local)",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "59",
              priceCurrency: "EUR",
              unitText: "MONTH",
            },
          },
        ],
      },
    ],
  },
  "/realisations": {
    title: "Réalisations — sites web, landing pages et création numérique | Mathias Vacher",
    description:
      "Sites WordPress, applications React, landing pages, maquettes, motion design : une sélection de projets de développement et de création numérique réalisés par Mathias Vacher.",
    path: "/realisations/",
  },
  "/showcase-clients": {
    title: "Démos de sites vitrines pour établissements | Mathias Vacher",
    description:
      "Des démonstrations de sites vitrines sur mesure pour vous projeter : bars, restaurants et commerces. Chaque univers peut être adapté à votre établissement.",
    path: "/showcase-clients/",
  },
  "/showcase-clients/gnome-et-rhone": {
    title: "Le Gnome et Rhône — démo de site vitrine | Mathias Vacher",
    description:
      "Démo de site vitrine pour Le Gnome et Rhône, bar-restaurant à Lyon 3e : déjeuner, ambiance, carte et informations pratiques.",
    path: "/showcase-clients/gnome-et-rhone/",
  },
  "/cv": {
    title: "CV — Mathias Vacher, développeur web",
    description:
      "Le CV de Mathias Vacher, développeur web front-end et freelance : expériences, formations et compétences. Consultable et téléchargeable en PDF.",
    path: "/cv/",
  },
  "/autres-sites": {
    title: "Autres sites — outils web développés par Mathias Vacher",
    description:
      "Une sélection de sites utilitaires imaginés et développés par Mathias Vacher : « Je sais pas » pour choisir quoi manger, une application météo, et d'autres.",
    path: "/autres-sites/",
  },
  // Voyages : pages personnelles, non indexées et absentes du sitemap.
  "/voyages/londres-2027": {
    title: "Londres en amoureux",
    description: "Notre carnet de voyage, du 14 au 17 février 2027.",
    path: "/voyages/londres-2027/",
    icon: "/voyages/londres-2027/favicon.svg",
    noindex: true,
  },
};

export const notFoundSeo: PageSeo = {
  title: "Page introuvable — Mathias Vacher",
  description: "Cette page n'existe pas ou a été déplacée.",
  path: "/404/",
  noindex: true,
};

const normalize = (pathname: string) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

export function getSeo(pathname: string): PageSeo {
  const path = normalize(pathname);
  if (staticPages[path]) return staticPages[path];

  const match = path.match(/^\/realisations\/([^/]+)$/);
  const projet = match && allProjets.find((p) => p.idRea === match[1]);
  if (projet) {
    return {
      title: `${projet.titre} | Réalisations de Mathias Vacher`,
      description: projet.shortDescription,
      path: `/realisations/${projet.idRea}/`,
      image: projet.imgMiniature,
      type: "article",
    };
  }

  return notFoundSeo;
}

/** Toutes les URL à pré-générer au build. */
export const prerenderRoutes = [
  ...Object.keys(staticPages),
  ...allProjets.map((p) => `/realisations/${p.idRea}`),
];

const absoluteUrl = (url: string) => (url.startsWith("http") ? url : `${SITE_URL}${url}`);

/** Balises <head> propres à une page, utilisées au pré-rendu. */
export function renderHeadTags(seo: PageSeo): string {
  const esc = (value: string) =>
    value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const url = `${SITE_URL}${seo.path}`;
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}">`,
    seo.noindex ? `<meta name="robots" content="noindex">` : `<link rel="canonical" href="${url}">`,
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:locale" content="fr_FR">`,
    `<meta property="og:type" content="${seo.type ?? "website"}">`,
    `<meta property="og:title" content="${esc(seo.title)}">`,
    `<meta property="og:description" content="${esc(seo.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ];
  if (seo.image) {
    tags.push(`<meta property="og:image" content="${absoluteUrl(seo.image)}">`);
  } else {
    // Capture du hero (public/og-image.jpg), utilisée par défaut pour les partages.
    tags.push(
      `<meta property="og:image" content="${SITE_URL}${DEFAULT_OG_IMAGE}">`,
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="630">`,
      `<meta property="og:image:alt" content="Mathias Vacher — Développeur web freelance">`,
    );
  }
  for (const data of seo.jsonLd ?? []) {
    tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`);
  }
  return tags.join("\n    ");
}
