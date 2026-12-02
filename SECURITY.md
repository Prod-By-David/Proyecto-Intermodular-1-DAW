# Seguridad

## Cómo informar de una vulnerabilidad

Escribe al responsable del club (teléfono en la web) o abre un
[aviso de seguridad privado](../../security/advisories/new) en GitHub.
No publiques detalles en un *issue* abierto.

---

## Arquitectura en 30 segundos

- **Front**: React + Vite, 100 % estático (sin servidor propio).
- **Backend**: Base44 (entidad `Inscription` + login de administradores).
- **Qué protege los datos**: las reglas RLS de `base44/entities/Inscription.jsonc`
  (lectura, edición y borrado solo para `role: admin`). **Todo lo que haga el código
  del navegador puede ser saltado por un atacante**; por eso el código del front es
  una capa de defensa adicional, nunca la única.

## Qué se ha endurecido en este repositorio

| # | Problema encontrado en el código original | Riesgo | Corrección |
|---|---|---|---|
| 1 | `app-params.js` aceptaba `app_base_url`, `app_id`, `functions_version` y `from_url` desde la URL y los **guardaba en localStorage** | Un enlace manipulado quedaba grabado y podía redirigir el login del admin a una web falsa (phishing) | Esos valores solo salen de variables de entorno. En `dev` se permiten por URL pero validados (y la URL base, solo `*.base44.app/com`) |
| 2 | `?clear_access_token=true` se **persistía** | Un enlace dejaba al admin sin poder mantener sesión (se borraba en cada carga) | Actúa una vez y no deja rastro |
| 3 | `access_token` de la URL sin validar | Valores arbitrarios en el almacenamiento / URL | Solo se acepta un alfabeto seguro y 16–4096 caracteres; se borra de la barra de direcciones al instante |
| 4 | Exportación CSV sin protección | **CSV/Formula Injection**: cualquiera podía enviar `=HYPERLINK(...)` en el formulario público y se ejecutaría al abrir el CSV en Excel | `csvSafe()` neutraliza `= + - @ \t \r` |
| 5 | El formulario enviaba `{...form}` tal cual | Campos sin límite de longitud ni saneado | Campos explícitos, `maxLength`, normalización Unicode, eliminación de caracteres de control y de marcas bidireccionales/invisibles |
| 6 | Sin protección anti-bots | Spam masivo de inscripciones | Honeypot invisible + limitador en navegador (5/hora y 30 s entre envíos) |
| 7 | Verificación de WhatsApp sin límites | Enumeración de qué personas están inscritas | Limitador (6 intentos / 10 min); URL de WhatsApp correctamente codificada |
| 8 | Panel `/admin` se pintaba antes de confirmar el rol | Parpadeo de interfaz privada; errores de red silenciosos | No se pinta nada hasta confirmar `role === "admin"`; errores visibles con *toast* |
| 9 | Plugin de Base44 inyectaba `analyticsTracker` y `visualEditAgent` también en producción | Scripts de terceros y analítica **antes** de que el visitante acepte cookies | Solo activos en `npm run dev` |
| 10 | Sin CSP ni cabeceras | XSS, clickjacking, sniffing | CSP estricta (`script-src 'self'`), `X-Frame-Options`, `nosniff`, HSTS, `Permissions-Policy`, `Referrer-Policy` (ver `vite.config.js`, `vercel.json`) + *frame guard* en JS como respaldo |
| 11 | `AuthContext` bloqueaba **toda** la web hasta contestar Base44 y redirigía a login desde el *render* | Si Base44 caía o respondía 403, la web pública no cargaba | Eliminado: la web pública no depende del backend para pintarse |
| 12 | ~45 componentes `ui/` y ~40 dependencias sin usar (three, quill, leaflet, stripe, lodash, moment…) | Superficie de ataque de cadena de suministro y peso | Eliminados |
| 13 | `jsPDF` en el *bundle* principal | Peso para todos los visitantes | El panel admin se carga bajo demanda (`React.lazy`) |
| 14 | Imágenes en CDN de terceros (`media.base44.com`) | Dependencia externa; 10 MB de imágenes | Locales y optimizadas (~1 MB) |
| 15 | 404 genérica en inglés que consultaba la sesión | Información innecesaria | 404 propia, sin consultas |
| 16 | `localStorage` sin `try/catch` | La app se rompía en modo privado de Safari | Protegido |
| 17 | ESLint sin reglas de seguridad | Regresiones | `no-danger`, `no-eval`, `no-script-url`, `jsx-no-target-blank`… |
| 18 | Sin CI ni Dependabot | Dependencias vulnerables sin avisar | CodeQL + `npm audit` + Dependabot semanales |

El código de la aplicación **no usa** `dangerouslySetInnerHTML`, `eval` ni `innerHTML`
(React escapa todo el contenido), y todos los `target="_blank"` llevan `noopener noreferrer`.

## ⚠️ Lo que NO se puede arreglar desde el front (acción pendiente en el servidor)

Estos puntos requieren cambios en Base44 (funciones de backend / reglas). El código
del navegador **no puede** garantizarlos.

1. **`estado` lo elige el cliente.** La entidad permite crear a cualquiera
   (`"create": null`) y el formulario envía `estado: "pendiente" | "lista_espera"`.
   Un atacante puede llamar a la API y crear inscripciones con `estado: "pagado"`.
   **Solución**: una función de backend `createInscription` que valide los campos,
   fuerce `estado`, aplique el aforo y limite peticiones por IP; y restringir
   `create` de la entidad a esa función / administradores.
2. **Aforo (300 plazas) calculado en el navegador.** Con RLS de lectura solo-admin,
   un visitante recibe una lista vacía (o un 403), así que la lista de espera
   no se activa para el público. Debe calcularlo la función anterior.
3. **"Verificación" de WhatsApp en el navegador.** Lee las inscripciones para
   comprobar si el nombre existe. Con RLS actual no puede funcionar para
   visitantes y, si se abriera la lectura, **expondría datos personales de todos**.
   Además, el teléfono de Pablo ya es público en la web (`tel:`), así que la
   "puerta" no protege nada. Opciones: eliminarla, o moverla a una función
   que devuelva solo `true/false` con límite de intentos.
4. **Límite de peticiones real** (rate limiting) y CAPTCHA (Turnstile/hCaptcha)
   en esa función. Los límites del navegador solo frenan a un usuario normal.
5. **Token de sesión en `localStorage`.** Lo gestiona el SDK de Base44. Es legible
   por cualquier script que se ejecute en la página; por eso la CSP estricta es
   importante. Si Base44 ofrece sesión por cookie `HttpOnly`, es preferible.
6. **Lockfile.** Ejecuta `npm install` y **sube `package-lock.json`**: sin él,
   cada instalación puede traer versiones distintas (riesgo de cadena de suministro).

## Checklist de despliegue

- [ ] `npm install` → commit de `package-lock.json`
- [ ] `npm run lint && npm run build` sin errores
- [ ] Hosting con **cabeceras** (Cloudflare Pages, Netlify o Vercel). GitHub Pages no
      permite cabeceras personalizadas: solo funcionaría la CSP del `<meta>`
- [ ] Variables `VITE_*` configuradas en el hosting (ver `.env.example`)
- [ ] Probar en el navegador (consola abierta): inscripción, login `/acceso`,
      exportar CSV/PDF, mapa y banner de cookies; no debe haber errores de CSP
- [ ] Probar en https://securityheaders.com y https://observatory.mozilla.org
- [ ] GitHub → Settings → activar: 2FA en todas las cuentas, protección de la rama
      `main` (PR obligatorio), *secret scanning*, *push protection* y Dependabot alerts
- [ ] Si usas un dominio propio: HSTS activo y redirección http → https

## Privacidad y cumplimiento (no es código, pero conviene revisar)

- `Aviso Legal`: NIF/CIF, domicilio completo, correo y número de registro deportivo aparecen como "pendiente de completar" (la LSSI exige esos datos).
- `Política de privacidad` dice que no se ceden datos a terceros, pero los datos
  se almacenan en Base44 (encargado del tratamiento) → conviene mencionarlo.
- La web carga **Google Fonts** y el **mapa de Google** antes de pedir consentimiento.
  Opciones: autoalojar las fuentes (`@fontsource/*`) y mostrar el mapa con botón
  "Cargar mapa".
- `Política de cookies` cita a Base44 como proveedor de alojamiento: actualizar si cambias de hosting.
- Las páginas legales muestran como "Última actualización" la **fecha de hoy**
  (se calcula en cada visita); fija la fecha real de cada texto.
