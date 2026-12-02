import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { X, Loader2 } from "lucide-react";
import useModalA11y from "@/hooks/useModalA11y";
import { LIMITS, cleanText } from "@/lib/validation";
import { attempt } from "@/lib/rateLimit";
import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/config/site";

export default function SupplementWhatsAppModal({ onClose }) {
  const modalRef = useModalA11y(onClose);
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanNombre = cleanText(nombre, LIMITS.nombre);
    const cleanApellidos = cleanText(apellidos, LIMITS.apellidos);
    if (!cleanNombre || !cleanApellidos) {
      setError("Por favor, introduce tu nombre y apellidos.");
      return;
    }
    // Evita que el formulario se use para comprobar en bloque qué personas están inscritas.
    const wait = attempt("owov-verify-attempts", { max: 6, windowMs: 10 * 60 * 1000, minGapMs: 3000 });
    if (wait > 0) {
      setError(`Demasiados intentos. Espera ${Math.ceil(wait / 1000)} segundos antes de volver a probar.`);
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const all = await base44.entities.Inscription.list("-created_date", 500);
      const found = all.some(
        (i) =>
          (i.nombre || "").trim().toLowerCase() === cleanNombre.toLowerCase() &&
          (i.apellidos || "").trim().toLowerCase() === cleanApellidos.toLowerCase()
      );
      if (found) {
        window.open(
          `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
          "_blank",
          "noopener,noreferrer"
        );
        onClose();
      } else {
        setError("No encontramos tu registro. Verifica que tu nombre y apellidos coincidan con los que usaste al inscribirte.");
      }
    } catch {
      setError("Error al verificar. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="supplement-modal-title"
        className="bg-[#0d0d0d] border border-primary/30 rounded-xl w-full max-w-sm p-6 shadow-[0_0_60px_rgba(204,253,50,0.08)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 id="supplement-modal-title" className="font-bebas text-xl tracking-[3px] text-primary">Consultar con Pablo</h3>
          <button onClick={onClose} className="text-primary/40 hover:text-primary transition-colors" aria-label="Cerrar">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="font-rajdhani text-primary/60 text-sm mb-4 tracking-wide">
          Verifica que estás registrado en el sistema para contactar con Pablo por WhatsApp.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Nombre"
            aria-label="Nombre"
            maxLength={LIMITS.nombre}
            autoComplete="given-name"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full font-rajdhani px-4 py-3 bg-black border border-primary/30 text-primary placeholder:text-primary/40 text-sm focus:border-primary outline-none transition-all rounded-lg"
          />
          <input
            type="text"
            placeholder="Apellidos"
            aria-label="Apellidos"
            maxLength={LIMITS.apellidos}
            autoComplete="family-name"
            value={apellidos}
            onChange={(e) => setApellidos(e.target.value)}
            className="w-full font-rajdhani px-4 py-3 bg-black border border-primary/30 text-primary placeholder:text-primary/40 text-sm focus:border-primary outline-none transition-all rounded-lg"
          />
          {error && (
            <p className="font-rajdhani text-red-400 text-xs tracking-wide">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="font-bebas tracking-[2px] mt-1 px-4 py-3 bg-primary text-black text-sm rounded-lg hover:bg-accent transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Verificando...
              </>
            ) : (
              "Verificar y continuar"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}