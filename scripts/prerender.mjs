// Pré-génère le HTML de chaque page après le build Vite.
// GitHub Pages sert ainsi de vraies pages (statut 200, titre et meta propres à chaque URL)
// au lieu de passer par la redirection 404.html.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const ssrDir = join(root, ".ssr-build");

const { render, getSeo, notFoundSeo, prerenderRoutes, renderHeadTags, SITE_URL } = await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
);

const template = await readFile(join(distDir, "index.html"), "utf8");

const buildPage = async (url, seo) => {
  const appHtml = await render(url);
  return template
    .replace('href="/favicon.svg"', `href="${seo.icon ?? "/favicon.svg"}"`)
    .replace("<!--app-head-->", renderHeadTags(seo))
    .replace("<!--app-html-->", appHtml);
};

for (const route of prerenderRoutes) {
  const html = await buildPage(route, getSeo(route));
  const file = route === "/" ? join(distDir, "index.html") : join(distDir, route, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`  ✓ ${route}`);
}

// Page servie par GitHub Pages (avec un vrai statut 404) pour toute URL inconnue.
await writeFile(join(distDir, "404.html"), await buildPage("/404", notFoundSeo));
console.log("  ✓ 404.html");

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${prerenderRoutes
  .filter((route) => !getSeo(route).noindex)
  .map((route) => `  <url><loc>${SITE_URL}${getSeo(route).path}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
await writeFile(join(distDir, "sitemap.xml"), sitemap);
await writeFile(join(distDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log("  ✓ sitemap.xml, robots.txt");

await rm(ssrDir, { recursive: true, force: true });
console.log(`Pré-rendu terminé : ${prerenderRoutes.length + 1} pages.`);
