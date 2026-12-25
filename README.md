# MATHIAS VACHER - Portfolio

## React + TypeScript + Vite

Ce site a été développé avec une combinaison d'outils : React / TypeScript / Vite.
Le style est réalisé en Sass & bootstrap.

## Faire fonctionner le projet

La première étape est d'installer et de setup le projet.

### Pour setup le projet :

1. Le cloner depuis ce repo
2. Lancer un terminal et installer les packages node avec : `npm install`
3. Lancer un éditeur de code et travailler sur les fichiers dans le dossier : `src/`


### Pour travailler sur le projet :

1. Une fois le setup effectué, lancer un terminal et faire : `npm run dev`
2. Puis se rendre à l'adresse indiquée dans le terminal.

### Pour publier les changements :

1. Add les changements : `git add .`
2. Commit les changements : `git commit -m "Informations concernants les changements"`
3. Push les changements : `git push`

Le push sur `main` suffit : GitHub Actions construit le site et le publie automatiquement (`.github/workflows/deploy.yml`). `npm run deploy` reste possible en secours, après un `git pull`.


## Informations concernant le projet

- Les informations affichées dans chacune des catégories du site sont toutes référencées dans des fichiers dédiés dans le dossier `src/components/data`, elles sont donc à modifier directement depuis ces fichiers data.

- Le build pré-génère le HTML de chaque page (`scripts/prerender.mjs`) : GitHub Pages sert ainsi de vraies pages (statut 200), avec un titre, une description, une URL canonique et des balises Open Graph propres à chaque URL. Le `sitemap.xml`, le `robots.txt` et la page `404.html` sont générés au même moment. Les titres et descriptions se modifient dans `src/seo.ts` ; une nouvelle réalisation ajoutée dans les données est pré-générée automatiquement.

- Les voyages sont des pages dans `src/pages/voyages`, avec leur style dans `src/scss/voyages`. Elles s'affichent sans header ni footer (`standalonePages` dans `src/App.tsx`) et ne sont pas indexées (`noindex` dans `src/seo.ts`).

- Les images sont en WebP (1600 px de large maximum). Pour en ajouter une : `cwebp -q 80 -resize 1600 0 image.jpg -o image.webp`.

- Ce site a été développé en février 2025 par moi-même, en utiisants diverses ressources accessibles publiquement (script de redirection etc...), et est surtout pour moi une introduction à React, tout en me permettant d'enfin créer un projet ayant du sens et une réelle utilité.


