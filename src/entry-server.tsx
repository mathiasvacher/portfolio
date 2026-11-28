// react-dom/static est un module CommonJS : sous Node, on passe par l'export par défaut.
import ReactDOMStatic from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App.tsx";

export { getSeo, notFoundSeo, prerenderRoutes, renderHeadTags, SITE_URL } from "./seo.ts";

/** Génère le HTML d'une page au build (attend les pages chargées à la demande). */
export async function render(url: string): Promise<string> {
  const { prelude } = await ReactDOMStatic.prerenderToNodeStream(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );

  // Sous Node, `prelude` est un flux Node lisible chunk par chunk.
  const decoder = new TextDecoder();
  let html = "";
  for await (const chunk of prelude as unknown as AsyncIterable<Uint8Array | string>) {
    html += typeof chunk === "string" ? chunk : decoder.decode(chunk, { stream: true });
  }
  return html;
}
