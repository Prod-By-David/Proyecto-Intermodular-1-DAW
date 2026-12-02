/**
 * Parámetros de la aplicación (Base44).
 *
 * SEGURIDAD — qué cambió respecto a la versión generada por Base44:
 *
 *  1. Antes, `app_id`, `app_base_url`, `functions_version` y `from_url` se leían de la
 *     URL y se guardaban en localStorage DE FORMA PERSISTENTE. Un enlace manipulado
 *     (…/?app_base_url=https://sitio-falso.com) quedaba grabado en el navegador de la
 *     víctima y redirigía el login del administrador a una página de phishing.
 *     Ahora esos valores salen únicamente de variables de entorno (build).
 *     En desarrollo (`npm run dev`) se permite sobrescribirlos por URL, pero solo
 *     con valores bien formados y, para la URL base, solo dominios de Base44.
 *
 *  2. `clear_access_token=true` antes se guardaba en localStorage, de modo que a partir
 *     de ese momento se borraba la sesión en CADA carga (denegación de servicio al
 *     login del admin con un solo enlace). Ahora actúa una vez y no deja rastro.
 *
 *  3. El `access_token` de la URL (flujo de login de Base44) se valida (alfabeto y
 *     longitud) y se elimina de la barra de direcciones inmediatamente.
 *
 *  4. Todo acceso a localStorage va protegido: en modo privado de Safari o con el
 *     almacenamiento bloqueado lanza excepciones y rompía la carga de la app.
 */

const isBrowser = typeof window !== "undefined";
const isDev = import.meta.env.DEV;

// Claves compatibles con el SDK de Base44.
const TOKEN_KEY = "base44_access_token";
const LEGACY_TOKEN_KEY = "token";

const TOKEN_RE = /^[A-Za-z0-9._~+/=-]{16,4096}$/; // JWT u opaco; rechaza HTML/espacios/comillas
const APP_ID_RE = /^[A-Za-z0-9_-]{8,64}$/;
const TRUSTED_BASE44_HOST_RE = /(^|\.)base44\.(app|com)$/i;

function getStorage() {
  if (!isBrowser) return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function storageGet(key) {
  try {
    return getStorage()?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    getStorage()?.setItem(key, value);
  } catch {
    /* almacenamiento no disponible: la sesión durará solo esta pestaña */
  }
}

function storageRemove(key) {
  try {
    getStorage()?.removeItem(key);
  } catch {
    /* noop */
  }
}

const cleanToken = (value) => (typeof value === "string" && TOKEN_RE.test(value) ? value : null);
const cleanAppId = (value) => (typeof value === "string" && APP_ID_RE.test(value) ? value : null);

/** Devuelve solo el origen (https://host) si la URL es https válida y sin credenciales. */
function cleanOrigin(value, { allowLocalhost = false } = {}) {
  if (!value || typeof value !== "string") return null;
  try {
    const url = new URL(value);
    const isLocal = allowLocalhost && (url.hostname === "localhost" || url.hostname === "127.0.0.1");
    if (url.protocol !== "https:" && !(isLocal && url.protocol === "http:")) return null;
    if (url.username || url.password) return null;
    return url.origin;
  } catch {
    return null;
  }
}

/** Lee y elimina de la URL los parámetros sensibles. */
function consumeUrlParams() {
  const result = { accessToken: null, clearToken: false, devOverrides: {} };
  if (!isBrowser) return result;

  const url = new URL(window.location.href);
  const params = url.searchParams;
  let changed = false;

  if (params.has("access_token")) {
    result.accessToken = cleanToken(params.get("access_token"));
    params.delete("access_token");
    changed = true;
  }

  if (params.has("clear_access_token")) {
    result.clearToken = params.get("clear_access_token") === "true";
    params.delete("clear_access_token");
    changed = true;
  }

  if (isDev) {
    result.devOverrides = {
      appId: cleanAppId(params.get("app_id")),
      functionsVersion: params.get("functions_version"),
      appBaseUrl: (() => {
        const origin = cleanOrigin(params.get("app_base_url"), { allowLocalhost: true });
        return origin && TRUSTED_BASE44_HOST_RE.test(new URL(origin).hostname) ? origin : null;
      })(),
    };
  }

  if (changed) {
    const query = params.toString();
    window.history.replaceState({}, document.title, `${url.pathname}${query ? `?${query}` : ""}${url.hash}`);
  }
  return result;
}

function resolveAppParams() {
  const fromUrl = consumeUrlParams();

  if (fromUrl.clearToken) {
    storageRemove(TOKEN_KEY);
    storageRemove(LEGACY_TOKEN_KEY);
  }

  let token = null;
  if (fromUrl.accessToken) {
    token = fromUrl.accessToken;
    storageSet(TOKEN_KEY, token);
  } else {
    token = cleanToken(storageGet(TOKEN_KEY));
    if (!token) storageRemove(TOKEN_KEY); // valor corrupto o manipulado
  }

  const env = import.meta.env;
  return {
    appId: fromUrl.devOverrides.appId || cleanAppId(env.VITE_BASE44_APP_ID) || undefined,
    token,
    functionsVersion: fromUrl.devOverrides.functionsVersion || env.VITE_BASE44_FUNCTIONS_VERSION || undefined,
    appBaseUrl:
      fromUrl.devOverrides.appBaseUrl ||
      cleanOrigin(env.VITE_BASE44_APP_BASE_URL, { allowLocalhost: isDev }) ||
      undefined,
    // "" = mismo origen (cuando el sitio se sirve desde Base44).
    // En hosting externo (Vercel, Netlify, Cloudflare…) debe ser https://base44.app
    serverUrl: cleanOrigin(env.VITE_BASE44_SERVER_URL, { allowLocalhost: isDev }) || "",
  };
}

export const appParams = resolveAppParams();
