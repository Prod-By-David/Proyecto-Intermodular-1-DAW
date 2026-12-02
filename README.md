# 🏆 Club Deportivo Elemental - One Wound One Victory | Web del club

[![UAX](https://img.shields.io/badge/UAX-Universidad%20Alfonso%20X%20el%20Sabio-blue)](https://www.uax.com)
[![DAW](https://img.shields.io/badge/1º%20DAW-Desarrollo%20Aplicaciones%20Web-green)](https://www.uax.com)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Mención](https://img.shields.io/badge/🏆%20Mención%20Especial-Universidad-gold)](https://www.uax.com)

> **Proyecto Intermodular de 1º de DAW** desarrollado en la Universidad Alfonso X el Sabio (UAX), galardonado con **Mención Especial** por parte de la universidad.

---

## 📋 Descripción del Proyecto

Web del Club Deportivo Elemental **One Wound One Victory** (San Martín de Valdeiglesias, Madrid): presentación del club, actividades, inscripción online y panel de administración.

El proyecto nace como trabajo intermodular de 1º de DAW y cubre el ciclo completo de una aplicación web real: diseño de interfaz, maquetación responsive, validación de datos, persistencia, control de acceso, exportación de información y despliegue. Demuestra la integración de capas front-end, back-end como servicio y seguridad aplicada, siguiendo buenas prácticas de desarrollo y control de versiones.

**Stack**: React 18 · Vite · Tailwind CSS · Framer Motion · Base44 (backend de inscripciones y login de admin).

> **Nota sobre la evolución**: la primera entrega del intermodular se construyó sobre PHP 8 + MySQL con XAMPP. La versión actual es una SPA estática con React y Vite que delega los datos y la autenticación en Base44, lo que permite desplegarla en cualquier CDN sin servidor propio.

> 🔐 Antes de publicar lee [SECURITY.md](./SECURITY.md): explica qué se ha endurecido y qué **debe** completarse en el servidor.

## ✨ Características Principales

- **🎨 Diseño responsive**: adaptable a móviles, tablets y escritorio (Mobile First)
- **📝 Formulario de inscripción**: captura de datos con validación en cliente y rate limiting
- **📊 Panel de administración**: listado de inscritos en `/admin`, protegido con login (`/acceso`)
- **📤 Exportación**: descarga de inscritos en CSV y PDF
- **🔒 Seguridad**: CSP, `app-params`, consentimiento de cookies, validación y reglas RLS en el backend
- **⚡ Optimización**: imágenes en WebP, build estático, PWA y metadatos Open Graph
- **♿ Accesibilidad y motion**: componentes accesibles y animaciones con Framer Motion respetando `prefers-reduced-motion`

## 🛠️ Tecnologías Utilizadas

| Capa | Tecnologías |
|------|-------------|
| **Front-end** | React 18, JSX, Tailwind CSS, Framer Motion, componentes shadcn/ui |
| **Build y tooling** | Vite, ESLint, PostCSS |
| **Back-end (BaaS)** | Base44 (entidad `Inscription`, login de admin, RLS) |
| **Librerías auxiliares** | Generación de PDF, utilidades de validación y rate limiting |
| **Entorno de Desarrollo** | Visual Studio Code, Node.js 20.19+ (recomendado 22, hay `.nvmrc`) |
| **Despliegue** | Cloudflare Pages / Netlify / Vercel (hosting estático con cabeceras) |

## 📁 Estructura del Proyecto

```
public/
  images/            Imágenes optimizadas (WebP / JPG / PNG), logo y favicons
  manifest.json      PWA
  _redirects         Rutas SPA (Netlify / Cloudflare)
src/
  config/site.js     Dominio, rutas de imágenes, WhatsApp… (un único sitio donde cambiarlos)
  api/               Cliente de Base44
  lib/               app-params (seguridad), validation, rateLimit, exportPDF, consent…
  components/        Secciones de la web (ui/ = solo los componentes shadcn que se usan)
  pages/             Home, Admin, AdminAccess, páginas legales
base44/              Esquema de la entidad Inscription y RLS (reglas de acceso)
```

## 🚀 Instalación y Configuración

### Requisitos Previos
- **Node.js 20.19+** (recomendado 22; el repo incluye `.nvmrc`)
- Navegador web moderno
- Visual Studio Code (recomendado)

### Pasos de Instalación

```bash
npm install
cp .env.example .env.local   # y rellena los valores
npm run dev                  # http://localhost:5173
```

## 2. Primera subida a GitHub

```bash
npm install                          # genera package-lock.json (¡hay que subirlo!)
npm run check                        # lint + build; deben pasar sin errores

git init -b main
git add .
git status                           # comprueba que NO aparece .env.local ni node_modules
git commit -m "Versión inicial"
git remote add origin git@github.com:<usuario>/<repo>.git
git push -u origin main
```

Después, en GitHub → *Settings*: activa la protección de la rama `main`, *Secret scanning*, *Push protection* y *Dependabot alerts*, y la verificación en dos pasos en tu cuenta.

## 3. Variables de entorno

Se definen en `.env.local` (desarrollo) y en el panel de tu hosting (producción). Todas las `VITE_*` terminan en el JavaScript público: **nunca pongas secretos**.

| Variable | Para qué |
|---|---|
| `VITE_BASE44_APP_ID` | ID de la app en Base44 |
| `VITE_BASE44_APP_BASE_URL` | URL de la app en Base44 (login de admin) |
| `VITE_BASE44_SERVER_URL` | Vacío si la web se sirve desde Base44. **`https://base44.app` si se aloja fuera** (Vercel, Netlify, Cloudflare…) |
| `VITE_SITE_URL` | Dominio público definitivo (canonical, Open Graph, sitemap, robots) |
| `VITE_ALLOW_FRAMING` | `true` solo si necesitas incrustar la web en un iframe |

## 4. Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` (genera también `sitemap.xml`, `robots.txt` y `_headers`) |
| `npm run preview` | Sirve el build para probarlo |
| `npm run lint` | ESLint con reglas de seguridad |
| `npm run audit:prod` | `npm audit` de las dependencias de producción |
| `npm run check` | `lint` + `build` |

## 5. Despliegue

La web es estática. Elige un hosting que permita **cabeceras HTTP** (la CSP y el resto de protecciones van ahí):

| Hosting | Configuración incluida |
|---|---|
| **Cloudflare Pages** / **Netlify** | `public/_redirects` (rutas SPA) y `_headers` (se genera en el build) |
| **Vercel** | `vercel.json` (rutas + cabeceras) |
| GitHub Pages | ⚠️ No admite cabeceras personalizadas ni rutas SPA sin trucos; solo valdría con dominio propio y la CSP del `<meta>` |

Comando de build: `npm run build` · Carpeta de salida: `dist`.

Tras desplegar, abre la consola del navegador y prueba: inscripción, `/acceso`, exportar CSV/PDF, mapa y cookies. Cualquier bloqueo de la CSP aparece ahí como `Refused to ...`.

> **Hosting fuera de Base44**: pon `VITE_BASE44_SERVER_URL=https://base44.app`. Si se deja vacío, la web intentará llamar a `/api/...` en tu propio dominio y las inscripciones fallarán. Si cambias la CSP de `vite.config.js`, repítela en `vercel.json`.

## 6. Imágenes

Los originales (PNG de ~2 MB) se convirtieron a WebP (~1 MB en total). Si quieres cambiar una, sustituye el fichero en `public/images/` con **el mismo nombre**:

| Fichero | Dónde se usa |
|---|---|
| `hero-ventana`, `hero-gimnasio`, `hero-entrenamiento`, `hero-fachada` `.webp` | Carrusel de portada (1920×1080) |
| `entrenadores.webp`, `pablo-suplementacion.webp` | Secciones "Quiénes somos" y "Suplementación" |
| `logo-192.png`, `logo-512.png`, `apple-touch-icon.png`, `favicon.ico` | Logo, PWA e iconos |
| `og-image.jpg` | Vista previa al compartir en redes (1200×630) |

## 7. Base44

El backend (entidad `Inscription` y login de admin) sigue en Base44. Los administradores se definen allí (rol `admin`); el acceso es `/acceso`. Las reglas de quién puede leer/editar están en `base44/entities/Inscription.jsonc`. Ver [SECURITY.md](./SECURITY.md) para los refuerzos de servidor recomendados.

---

## 🎓 Contexto académico

| | |
|---|---|
| **Centro** | Universidad Alfonso X el Sabio (UAX) |
| **Curso** | 1º de Desarrollo de Aplicaciones Web (DAW) |
| **Tipo** | Proyecto intermodular |
| **Distinción** | 🏆 Mención Especial |
| **Ámbito** | San Martín de Valdeiglesias, Madrid |

## 📄 Licencia

Proyecto académico de uso educativo. Las imágenes y la marca del club pertenecen a sus titulares.