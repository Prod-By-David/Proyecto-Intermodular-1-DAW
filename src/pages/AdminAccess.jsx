import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { ShieldAlert } from "lucide-react";
import { IMAGES } from "@/config/site";
import useSEO from "@/hooks/useSEO";

const LOGO_URL = IMAGES.logo;

export default function AdminAccess() {
  const [checking, setChecking] = useState(true);
  const [denied, setDenied] = useState(false);
  const navigate = useNavigate();
  useSEO({ title: "Acceso administradores", noindex: true });

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const user = await base44.auth.me();
        if (!active) return;
        if (user?.role === "admin") {
          navigate("/admin", { replace: true });
          return;
        }
        setDenied(true);
      } catch {
        // Sin sesión iniciada: se ofrece el acceso mediante la plataforma.
      } finally {
        if (active) setChecking(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background dot-pattern flex items-center justify-center px-4">
      <main id="main" className="w-full max-w-[380px]">
        <div className="flex flex-col items-center mb-8">
          <img src={LOGO_URL} alt="Logo OWOV" className="h-16 w-16 object-contain mb-4" />
          <h1 className="font-bebas text-3xl tracking-[4px] text-primary text-center">
            Acceso a Administradores
          </h1>
          <div className="h-px w-16 bg-primary/30 mt-3" />
        </div>

        {checking ? (
          <div className="flex justify-center py-8" role="status" aria-live="polite">
            <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <span className="sr-only">Comprobando la sesión</span>
          </div>
        ) : denied ? (
          <div role="alert" className="mb-5 px-4 py-4 rounded-lg bg-destructive/10 border border-destructive text-destructive font-rajdhani text-sm leading-relaxed flex gap-3">
            <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Tu cuenta no tiene permisos de administración. Si necesitas acceso, solicítalo al
              responsable del club.
            </span>
          </div>
        ) : (
          <p className="font-rajdhani text-primary/70 text-sm text-center leading-relaxed mb-5">
            Área restringida. El acceso está protegido por la autenticación de la plataforma y
            requiere una cuenta con rol de administrador.
          </p>
        )}

        {!checking && (
          <div className="flex flex-col gap-3">
            {denied ? (
              <button
                type="button"
                onClick={() => base44.auth.logout("/acceso")}
                className="font-bebas tracking-[3px] px-4 py-4 bg-primary text-black text-lg rounded-lg hover:bg-accent transition-all"
              >
                Cerrar sesión
              </button>
            ) : (
              <button
                type="button"
                onClick={() => base44.auth.redirectToLogin("/admin")}
                className="font-bebas tracking-[3px] px-4 py-4 bg-primary text-black text-lg rounded-lg hover:bg-accent hover:shadow-[0_0_25px_rgba(204,253,50,0.3)] transition-all"
              >
                Iniciar sesión
              </button>
            )}
            <Link
              to="/"
              className="text-center font-rajdhani text-sm tracking-wider text-primary/60 hover:text-primary transition-colors no-underline py-2"
            >
              Volver al sitio
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}