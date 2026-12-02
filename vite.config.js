import base44 from "@base44/vite-plugin"
import react from '@vitejs/plugin-react'
import path from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig, loadEnv } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DEFAULT_SITE_URL = "https://onewoundonevictory.base44.app"

/** Devuelve solo el origen de una URL https, o null si no es válida. */
const originOf = (value) => {
  try {
    const url = new URL(value)
    return url.protocol === "https:" ? url.origin : null
  } catch {
    return null
  }
}

/**
 * Content-Security-Policy.
 * Es la defensa más importante contra XSS: el navegador solo ejecuta scripts de
 * este mismo dominio y solo se conecta a los orígenes listados aquí.
 *
 * - 'unsafe-inline' solo en estilos: framer-motion/Radix escriben estilos en línea.
 *   Los SCRIPTS en línea siguen bloqueados.
 * - Si algún día añades analítica (Google Analytics, etc.) hay que autorizar su
 *   dominio en script-src y connect-src.
 * - Si cambias esta política, repítela en vercel.json.
 */
function buildCsp({ extraConnect = [], asHeader = false } = {}) {
  const directives = {
    "default-src": ["'self'"],
    "script-src": ["'self'"],
    "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
    "font-src": ["'self'", "https://fonts.gstatic.com", "data:"],
    "img-src": ["'self'", "data:", "blob:"],
    "connect-src": [...new Set(["'self'", "https://base44.app", "https://*.base44.app", "https://*.base44.com", ...extraConnect])],
    "frame-src": ["https://www.google.com", "https://maps.google.com"],
    "worker-src": ["'self'", "blob:"],
    "manifest-src": ["'self'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
  }
  // Estas dos solo funcionan como cabecera HTTP, no en <meta>.
  if (asHeader) {
    directives["frame-ancestors"] = ["'none'"]
    directives["upgrade-insecure-requests"] = []
  }
  return Object.entries(directives)
    .map(([name, values]) => [name, ...values].join(" "))
    .join("; ")
}

/**
 * Plugin del sitio:
 *  - sustituye __SITE_URL__ en index.html por VITE_SITE_URL
 *  - inyecta la CSP como <meta> SOLO en el build (en desarrollo, Vite necesita
 *    scripts en línea para el hot-reload)
 *  - genera sitemap.xml, robots.txt y _headers (Netlify / Cloudflare Pages)
 *    con el dominio real, para no editarlos a mano al cambiar de hosting
 */
function owovSite({ siteUrl, extraConnect }) {
  const buildDate = new Date().toISOString().slice(0, 10)
  const pages = [
    { path: "/", lastmod: buildDate, changefreq: "weekly", priority: "1.0" },
    { path: "/politica-privacidad", lastmod: "2026-09-02", changefreq: "yearly", priority: "0.3" },
    { path: "/politica-cookies", lastmod: "2026-09-02", changefreq: "yearly", priority: "0.3" },
    { path: "/aviso-legal", lastmod: "2026-09-02", changefreq: "yearly", priority: "0.3" },
    { path: "/terminos", lastmod: "2026-11-02", changefreq: "yearly", priority: "0.3" },
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${siteUrl}${p.path}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`

  const robots = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /acceso

Sitemap: ${siteUrl}/sitemap.xml
`

  const headers = `/*
  Content-Security-Policy: ${buildCsp({ extraConnect, asHeader: true })}
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Strict-Transport-Security: max-age=63072000; includeSubDomains
  Cross-Origin-Opener-Policy: same-origin-allow-popups

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`

  return {
    name: "owov-site",
    transformIndexHtml(html, ctx) {
      const out = html.replaceAll("__SITE_URL__", siteUrl)
      if (ctx.server) return out // desarrollo: sin CSP
      return {
        html: out,
        tags: [
          {
            tag: "meta",
            attrs: { "http-equiv": "Content-Security-Policy", content: buildCsp({ extraConnect }) },
            injectTo: "head-prepend",
          },
        ],
      }
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap })
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots })
      this.emitFile({ type: "asset", fileName: "_headers", source: headers })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_")
  const siteUrl = (originOf(env.VITE_SITE_URL) ?? DEFAULT_SITE_URL).replace(/\/+$/, "")
  const extraConnect = [env.VITE_BASE44_APP_BASE_URL, env.VITE_BASE44_SERVER_URL]
    .map(originOf)
    .filter(Boolean)

  // Las herramientas del editor de Base44 (visual edit, notificaciones de HMR/navegación
  // y su analítica) solo se activan en desarrollo. En producción NO se inyectan:
  // añaden scripts de terceros y la analítica enviaba datos sin esperar al consentimiento de cookies.
  const isDevServer = command === "serve"

  return {
    logLevel: 'error', // Suppress warnings, only show errors
    resolve: {
      alias: { "@": path.resolve(__dirname, "src") },
    },
    build: {
      sourcemap: false, // no publicar el código fuente original en producción
    },
    plugins: [
      base44({
        // Support for legacy code that imports the base44 SDK with @/integrations, @/entities, etc.
        // can be removed if the code has been updated to use the new SDK imports from @base44/sdk
        legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
        hmrNotifier: isDevServer,
        navigationNotifier: isDevServer,
        analyticsTracker: isDevServer,
        visualEditAgent: isDevServer,
      }),
      react(),
      owovSite({ siteUrl, extraConnect }),
    ],
  }
})
