/**
 * Gestión del consentimiento de cookies y almacenamiento local.
 * Emite la señal de Google Consent Mode v2 para que cualquier script de
 * analítica o publicidad espere la decisión del visitante.
 */

export const CONSENT_KEY = "owov-consent-v1";
export const CONSENT_EVENT = "owov-consent-change";
export const OPEN_CONSENT_EVENT = "owov-open-consent";

const ALL_DENIED = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

function pushConsent(command, payload) {
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };
  gtag("consent", command, payload);
}

/** Estado por defecto: todo denegado hasta que el visitante decida. */
export function ensureConsentDefault() {
  if (typeof window === "undefined" || window.__owovConsentDefault) return;
  window.__owovConsentDefault = true;
  pushConsent("default", ALL_DENIED);
}

export function applyConsent(consent) {
  pushConsent("update", {
    analytics_storage: consent?.analytics ? "granted" : "denied",
    ad_storage: consent?.ads ? "granted" : "denied",
    ad_user_data: consent?.ads ? "granted" : "denied",
    ad_personalization: consent?.ads ? "granted" : "denied",
  });
}

export function readConsent() {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return {
      necessary: true,
      analytics: parsed.analytics === true,
      ads: parsed.ads === true,
      date: parsed.date || null,
    };
  } catch {
    return null;
  }
}

export function saveConsent({ analytics = false, ads = false } = {}) {
  const value = {
    necessary: true,
    analytics: analytics === true,
    ads: ads === true,
    date: new Date().toISOString(),
  };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {
    /* almacenamiento bloqueado: la decisión rige solo durante esta visita */
  }
  applyConsent(value);
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
  return value;
}

/** Reabre el panel de configuración desde el footer o la política de cookies. */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}