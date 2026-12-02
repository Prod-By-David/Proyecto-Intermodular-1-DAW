/**
 * Configuración central del sitio.
 *
 * Cambiar de dominio o de rutas de imágenes se hace SOLO aquí (y en las
 * variables de entorno), no repartido por 15 ficheros.
 */

const rawSiteUrl = import.meta.env.VITE_SITE_URL || "https://onewoundonevictory.base44.app";

/** URL pública del sitio, sin barra final. Ej.: https://onewoundonevictory.es */
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SITE_NAME = "One Wound One Victory";

/** Imágenes locales (carpeta /public/images). */
export const IMAGES = {
  logo: "/images/logo-192.png",
  heroSlides: [
    "/images/hero-ventana.webp",
    "/images/hero-gimnasio.webp",
    "/images/hero-entrenamiento.webp",
    "/images/hero-fachada.webp",
  ],
  trainers: "/images/entrenadores.webp",
  pablo: "/images/pablo-suplementacion.webp",
  ogImage: "/images/og-image.jpg",
};

/** Convierte una ruta ("/aviso-legal") en URL absoluta del sitio. */
export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const DEFAULT_OG_IMAGE = absoluteUrl(IMAGES.ogImage);

/** WhatsApp de Pablo (suplementación). */
export const WHATSAPP_NUMBER = "34622360611";
export const WHATSAPP_MESSAGE = "Hola, me gustaría información sobre suplementación deportiva.";
