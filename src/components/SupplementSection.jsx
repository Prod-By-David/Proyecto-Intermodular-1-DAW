import { useState } from "react";
import { motion } from "framer-motion";
import SupplementWhatsAppModal from "./SupplementWhatsAppModal";
import { IMAGES } from "@/config/site";

const PABLO_IMG = IMAGES.pablo;

export default function SupplementSection() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section id="suplementacion" aria-label="Suplementación deportiva" className="py-24 md:py-32 border-b border-border">
      {showModal && <SupplementWhatsAppModal onClose={() => setShowModal(false)} />}
      <div className="w-[85%] max-w-[1100px] mx-auto flex flex-col md:flex-row-reverse items-center gap-16 md:gap-20">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex justify-center"
        >
          <img
            src={PABLO_IMG}
            alt="Pablo Rodríguez García - Asesor de suplementación deportiva en One Wound One Victory"
            loading="lazy"
            decoding="async"
            width={960}
            height={1092}
            className="w-full max-w-[450px] h-auto rounded-xl shadow-[0_0_40px_rgba(204,253,50,0.12)] hover:scale-[1.03] transition-transform duration-700"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 max-w-[520px]"
        >
          <p className="font-rajdhani text-primary/50 text-xs tracking-[4px] uppercase mb-3">Rendimiento · Nutrición · Resultados</p>
          <h2 className="font-bebas text-5xl md:text-6xl tracking-widest text-primary mb-6">
            Suplementación Deportiva
          </h2>
          <div className="h-px w-16 bg-primary/40 mb-7" />
          <p className="font-rajdhani text-primary text-base md:text-lg leading-relaxed mb-5 font-medium">
            <strong className="text-primary font-bold">Pablo Rodríguez García</strong> te
            asesora de forma personalizada en suplementación deportiva, ayudándote
            a encontrar lo mejor para tus objetivos físicos y de rendimiento.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-black font-bebas tracking-[2px] text-base rounded-lg hover:bg-accent hover:shadow-[0_0_20px_rgba(204,253,50,0.25)] transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Consultar por WhatsApp
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("contacto");
                if (el) window.scrollTo({ top: el.offsetTop - 90, behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-primary/40 text-primary font-bebas tracking-[2px] text-base rounded-lg hover:border-primary hover:bg-primary/10 transition-all duration-300"
            >
              Formulario de contacto
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}