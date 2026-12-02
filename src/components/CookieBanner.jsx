import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie, X } from "lucide-react";
import {
  OPEN_CONSENT_EVENT,
  applyConsent,
  ensureConsentDefault,
  readConsent,
  saveConsent,
} from "@/lib/consent";

function CategoryRow({ id, label, description, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-primary/10 last:border-0">
      <div>
        <p id={`${id}-label`} className="font-rajdhani text-primary text-sm font-semibold">
          {label}
        </p>
        <p id={`${id}-desc`} className="font-rajdhani text-primary/60 text-xs mt-0.5 leading-relaxed">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-desc`}
        onClick={() => onChange(!checked)}
        className={`relative shrink-0 w-11 h-6 rounded-full border transition-colors ${
          checked ? "bg-primary border-primary" : "bg-transparent border-primary/40"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute top-0.5 h-4 w-4 rounded-full transition-all ${
            checked ? "left-6 bg-black" : "left-0.5 bg-primary/70"
          }`}
        />
      </button>
    </div>
  );
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    ensureConsentDefault();

    const saved = readConsent();
    if (saved) {
      applyConsent(saved);
      setAnalytics(saved.analytics);
    } else {
      setOpen(true);
    }

    const handleOpen = () => {
      const current = readConsent();
      setAnalytics(current ? current.analytics : false);
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (open && settings && panelRef.current) panelRef.current.focus();
  }, [open, settings]);

  const commit = (value) => {
    saveConsent(value);
    setAnalytics(!!value.analytics);
    setOpen(false);
    setSettings(false);
  };

  if (!open) return null;

  const buttonBase =
    "font-bebas tracking-[2px] text-sm px-5 py-3 rounded-lg transition-all text-center";

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="region"
      aria-label="Consentimiento de cookies"
      className="fixed bottom-0 left-0 right-0 z-[9999] bg-black/95 backdrop-blur-md border-t border-primary/30 px-4 py-4 md:py-5 focus:outline-none"
    >
      <div className="max-w-[1100px] mx-auto flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <Cookie className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1">
            <p className="font-bebas tracking-[2px] text-primary text-lg">Cookies</p>
            <p className="font-rajdhani text-primary/80 text-sm leading-relaxed">
              Usamos cookies técnicas necesarias para el funcionamiento del sitio y, solo si lo
              aceptas, cookies analíticas para medir las visitas. Puedes cambiar tu decisión cuando
              quieras desde{" "}
              <Link
                to="/politica-cookies"
                className="text-primary font-semibold underline hover:text-accent transition-colors"
              >
                la política de cookies
              </Link>
              .
            </p>
          </div>
          {settings && (
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar la configuración de cookies sin cambiar"
              className="shrink-0 text-primary/60 hover:text-primary transition-colors p-1"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {settings && (
          <div className="border-t border-primary/20 pt-2">
            <div className="flex items-start justify-between gap-4 py-3 border-b border-primary/10">
              <div>
                <p className="font-rajdhani text-primary text-sm font-semibold">Técnicas</p>
                <p className="font-rajdhani text-primary/60 text-xs mt-0.5 leading-relaxed">
                  Imprescindibles para el funcionamiento del sitio. Siempre activas.
                </p>
              </div>
              <span className="shrink-0 font-rajdhani text-[10px] uppercase tracking-[2px] text-primary/70 border border-primary/30 rounded-full px-3 py-1">
                Siempre activas
              </span>
            </div>

            <CategoryRow
              id="cookie-analytics"
              label="Analíticas"
              description="Nos permiten medir de forma agregada cuántas personas visitan el sitio y qué secciones usan."
              checked={analytics}
              onChange={setAnalytics}
            />
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:justify-end gap-3">
          {settings ? (
            <>
              <button
                type="button"
                onClick={() => commit({ analytics: false })}
                className={`${buttonBase} border border-primary text-primary hover:bg-primary/10`}
              >
                Rechazar todas
              </button>
              <button
                type="button"
                onClick={() => commit({ analytics })}
                className={`${buttonBase} border border-primary/60 text-primary hover:bg-primary/10`}
              >
                Guardar selección
              </button>
              <button
                type="button"
                onClick={() => commit({ analytics: true })}
                className={`${buttonBase} bg-primary text-black hover:bg-accent`}
              >
                Aceptar todas
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setSettings(true)}
                className="font-rajdhani text-sm text-primary/80 underline underline-offset-2 hover:text-primary transition-colors px-2 py-3"
              >
                Configurar
              </button>
              <button
                type="button"
                onClick={() => commit({ analytics: false })}
                className={`${buttonBase} border border-primary text-primary hover:bg-primary/10`}
              >
                Rechazar todas
              </button>
              <button
                type="button"
                onClick={() => commit({ analytics: true })}
                className={`${buttonBase} bg-primary text-black hover:bg-accent`}
              >
                Aceptar todas
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}