import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeo, SITE_URL } from "../seo.ts";

const setMeta = (selector: string, attribute: "name" | "property", key: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
};

/**
 * Met à jour le titre et les balises meta lors de la navigation côté client.
 * Le HTML de chaque page est déjà pré-généré avec ces balises au build.
 */
function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeo(pathname);
    const url = `${SITE_URL}${seo.path}`;

    document.title = seo.title;
    setMeta('meta[name="description"]', "name", "description", seo.description);
    setMeta('meta[property="og:title"]', "property", "og:title", seo.title);
    setMeta('meta[property="og:description"]', "property", "og:description", seo.description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical && !seo.noindex) canonical.href = url;
  }, [pathname]);

  return null;
}

export default SeoHead;
