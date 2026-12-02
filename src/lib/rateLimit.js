/**
 * Limitador de intentos en el navegador (fricción contra spam y enumeración).
 *
 * OJO: es solo una barrera de cortesía; un script que no use el navegador la
 * ignora. El límite real de peticiones debe aplicarse en el servidor.
 */

function readTimestamps(key) {
  try {
    const raw = JSON.parse(window.localStorage.getItem(key) || "[]");
    return Array.isArray(raw) ? raw.filter((n) => Number.isFinite(n)) : [];
  } catch {
    return [];
  }
}

/**
 * Registra un intento y devuelve los ms que faltan para poder reintentar
 * (0 = permitido). `max` intentos por ventana de `windowMs`, con `minGapMs` mínimo entre ellos.
 */
export function attempt(key, { max, windowMs, minGapMs = 0 }) {
  const now = Date.now();
  const recent = readTimestamps(key).filter((t) => now - t < windowMs);

  if (recent.length && minGapMs) {
    const wait = minGapMs - (now - Math.max(...recent));
    if (wait > 0) return wait;
  }
  if (recent.length >= max) {
    return windowMs - (now - Math.min(...recent));
  }

  try {
    window.localStorage.setItem(key, JSON.stringify([...recent, now]));
  } catch {
    /* sin almacenamiento: se permite */
  }
  return 0;
}
