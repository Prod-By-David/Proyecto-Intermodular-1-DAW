import { useEffect } from "react";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/config/site";

const BASE_URL = `${SITE_URL}/`;

function upsertMeta(attr, key, value) {
  if (!value) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

/**
 * Actualiza <title> y las metaetiquetas clave de la página.
 * - `noindex: true` marca la página como no indexable (panel y acceso de admin).
 * @param {{ title?: string, description?: string, image?: string, url?: string, noindex?: boolean }} opts
 */
export default function useSEO({ title, description, image, url, noindex = false } = {}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : `Gimnasio San Martín de Valdeiglesias | ${SITE_NAME}`;
    const canonicalUrl = url || BASE_URL;

    document.title = fullTitle;

    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:image", image || (url ? undefined : DEFAULT_OG_IMAGE));
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image || (url ? undefined : DEFAULT_OG_IMAGE));

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
  }, [title, description, image, url]);

  useEffect(() => {
    if (!noindex) return undefined;
    let robots = document.head.querySelector('meta[name="robots"]');
    const previous = robots ? robots.getAttribute("content") : null;
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", "noindex, nofollow");
    return () => {
      if (previous === null) robots.remove();
      else robots.setAttribute("content", previous);
    };
  }, [noindex]);
}
