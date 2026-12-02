import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import SuccessModal from "./SuccessModal";
import { LIMITS, cleanText } from "@/lib/validation";
import { attempt } from "@/lib/rateLimit";

function validate(name, value) {
  if (!value) return null; // not touched yet = neutral
  switch (name) {
    case "nombre":
    case "apellidos":
      return value.trim().length >= 2 ? "ok" : "error";
    case "telefono":
      return /^[0-9]{9,15}$/.test(value) ? "ok" : "error";
    default:
      return null;
  }
}

function FieldInput({ type = "text", label, placeholder, field, value, onChange, autoComplete }) {
  const state = validate(field, value);
  const id = `contacto-${field}`;
  const errorId = `${id}-error`;

  const borderClass =
    state === "ok"
      ? "border-primary focus:border-primary shadow-[0_0_10px_rgba(204,253,50,0.1)]"
      : state === "error"
      ? "border-red-500 focus:border-red-400"
      : "border-primary/60 focus:border-primary focus:shadow-[0_0_15px_rgba(204,253,50,0.15)]";

  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={LIMITS[field]}
        inputMode={field === "telefono" ? "numeric" : undefined}
        required
        aria-required="true"
        aria-invalid={state === "error"}
        aria-describedby={state === "error" ? errorId : undefined}
        value={value}
        onChange={(e) => onChange(field, e.target.value)}
        className={`w-full font-rajdhani px-4 py-3.5 bg-black border text-primary placeholder:text-primary/60 text-base transition-all rounded-lg tracking-wide ${borderClass}`}
      />
      {state === "ok" && (
        <span aria-hidden="true" className="absolute right-3 top-1/2 -translate-y-1/2 text-primary text-sm">
          ✓
        </span>
      )}
      {state === "error" && (
        <>
          <span aria-hidden="true" className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400 text-sm">
            ✗
          </span>
          <span id={errorId} className="sr-only">
            El valor introducido no es válido.
          </span>
        </>
      )}
    </div>
  );
}

export default function ContactSection() {
  const [form, setForm] = useState({ nombre: "", apellidos: "", telefono: "", actividad: "funcional", mensaje: "" });
  const [acepta, setAcepta] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [waitlist, setWaitlist] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot anti-bots: un humano nunca lo ve

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
  };

  const isFormValid = () => {
    return (
      validate("nombre", form.nombre) === "ok" &&
      validate("apellidos", form.apellidos) === "ok" &&
      validate("telefono", form.telefono) === "ok"
    );
  };

  const resetForm = () => {
    setForm({ nombre: "", apellidos: "", telefono: "", actividad: "funcional", mensaje: "" });
    setAcepta(false);
    setWebsite("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!isFormValid()) {
      setSubmitError("Por favor, revisa los campos marcados en rojo.");
      return;
    }
    if (!acepta) {
      setSubmitError("Debes aceptar la Política de Privacidad para enviar tu inscripción.");
      return;
    }

    // Honeypot: si un bot rellenó el campo oculto, simulamos éxito sin enviar nada.
    if (website) {
      resetForm();
      setShowSuccess(true);
      return;
    }

    // Freno de spam en el navegador (el límite real debe estar en el servidor).
    const wait = attempt("owov-form-attempts", { max: 5, windowMs: 60 * 60 * 1000, minGapMs: 30 * 1000 });
    if (wait > 0) {
      const when = wait > 90_000 ? `${Math.ceil(wait / 60_000)} minutos` : `${Math.ceil(wait / 1000)} segundos`;
      setSubmitError(`Has enviado varias solicitudes seguidas. Inténtalo de nuevo en ${when} o llámanos al 622 36 06 11.`);
      return;
    }

    setSubmitError(null);
    setLoading(true);
    try {
      // Solo se envían campos conocidos y saneados (nunca el objeto del formulario tal cual).
      const payload = {
        nombre: cleanText(form.nombre, LIMITS.nombre),
        apellidos: cleanText(form.apellidos, LIMITS.apellidos),
        telefono: form.telefono,
        actividad: "funcional",
        mensaje: cleanText(form.mensaje, LIMITS.mensaje, { multiline: true }),
      };

      // Aforo: si no se puede leer el recuento (los visitantes no tienen permiso de
      // lectura por RLS), la inscripción se registra igualmente y la gestiona el admin.
      let isWaitlist = false;
      try {
        const all = await base44.entities.Inscription.list("-created_date", 500);
        isWaitlist = all.filter((i) => i.estado !== "lista_espera").length >= 300;
      } catch {
        /* recuento no disponible para visitantes */
      }

      await base44.entities.Inscription.create({ ...payload, estado: isWaitlist ? "lista_espera" : "pendiente" });
      resetForm();
      setWaitlist(isWaitlist);
      setShowSuccess(true);
    } catch {
      setSubmitError("Error al enviar. Inténtalo de nuevo o llámanos al 622 36 06 11.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacto" aria-label="Contacto e inscripción" className="py-24 md:py-32 bg-secondary border-b border-border">
      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} waitlist={waitlist} />}

      <div className="w-[88%] max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <p className="font-rajdhani text-primary/50 tracking-[5px] text-xs uppercase mb-3">Inscríbete · Empieza hoy</p>
          <h2 className="font-bebas text-5xl md:text-6xl tracking-widest text-primary mb-4">Contacto</h2>
          <div className="h-px w-24 bg-primary/40 mx-auto mb-5" />
          <p className="font-rajdhani text-primary text-base tracking-wide">
            Teléfonos: 622 36 06 11 / 637 44 95 05
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[440px] mx-auto"
        >
          {submitError && (
            <div
              role="alert"
              className="px-5 py-4 rounded-xl text-center mb-6 font-rajdhani tracking-wide bg-destructive/10 border border-destructive text-destructive"
            >
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
            <FieldInput label="Nombre" placeholder="Nombre" field="nombre" value={form.nombre} onChange={handleChange} autoComplete="given-name" />
            <FieldInput label="Apellidos" placeholder="Apellidos" field="apellidos" value={form.apellidos} onChange={handleChange} autoComplete="family-name" />
            <FieldInput label="Teléfono" placeholder="Teléfono" field="telefono" type="tel" value={form.telefono} onChange={handleChange} autoComplete="tel" />

            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="contacto-website">No rellenar este campo</label>
              <input
                id="contacto-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <label htmlFor="contacto-mensaje" className="sr-only">
              Mensaje o consulta
            </label>
            <textarea
              id="contacto-mensaje"
              placeholder="Mensaje o consulta (opcional)"
              value={form.mensaje}
              onChange={(e) => handleChange("mensaje", e.target.value)}
              rows={3}
              maxLength={LIMITS.mensaje}
              className="w-full font-rajdhani px-4 py-3.5 bg-black border border-primary/60 text-primary placeholder:text-primary/60 text-base transition-all rounded-lg tracking-wide focus:border-primary focus:shadow-[0_0_15px_rgba(204,253,50,0.15)] resize-none"
            />

            <div className="flex items-start gap-3 mt-1">
              <input
                id="contacto-privacidad"
                type="checkbox"
                checked={acepta}
                onChange={(e) => setAcepta(e.target.checked)}
                aria-required="true"
                aria-invalid={!acepta && submitError ? true : undefined}
                className="mt-0.5 h-5 w-5 shrink-0 accent-primary cursor-pointer"
              />
              <label htmlFor="contacto-privacidad" className="font-rajdhani text-primary/70 text-xs leading-relaxed cursor-pointer">
                He leído y acepto la{" "}
                <Link to="/politica-privacidad" className="text-primary underline hover:text-accent transition-colors">
                  Política de Privacidad
                </Link>{" "}
                y el tratamiento de mis datos para gestionar mi inscripción.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="font-bebas tracking-[3px] mt-2 px-4 py-4 bg-primary text-black text-lg border-none cursor-pointer hover:bg-accent hover:shadow-[0_0_25px_rgba(204,253,50,0.3)] transition-all duration-300 disabled:opacity-50 rounded-lg"
            >
              {loading ? "Enviando..." : "Enviar inscripción"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}