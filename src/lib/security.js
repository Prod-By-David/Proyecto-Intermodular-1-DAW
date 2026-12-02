/**
 * Defensas de navegador de respaldo.
 *
 * Las defensas principales (CSP, X-Frame-Options, HSTS…) van como CABECERAS HTTP
 * (ver public/_headers y vercel.json). Esto es la red de seguridad para hosts que
 * no permiten cabeceras personalizadas, como GitHub Pages.
 */

/**
 * Anti-clickjacking: si la web se carga dentro de un <iframe> ajeno, oculta el
 * contenido e intenta salir del marco. Evita que un tercero superponga botones
 * invisibles sobre el panel de administración.
 */
export function installFrameGuard() {
  if (!import.meta.env.PROD || import.meta.env.VITE_ALLOW_FRAMING === "true") return;

  let framed = false;
  try {
    framed = window.self !== window.top;
  } catch {
    framed = true; // acceso cruzado bloqueado => estamos enmarcados por otro origen
  }
  if (!framed) return;

  document.documentElement.style.display = "none";
  try {
    window.top.location.href = window.self.location.href;
  } catch {
    /* iframe con sandbox: se queda oculto */
  }
}
