import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Laura Blázquez",
    actividad: "Entrenamiento Funcional",
    texto: "Desde que empecé en OWOV he cambiado completamente mi forma de entrenar. El ambiente es increíble y los entrenadores te exigen al máximo pero siempre con cabeza.",
  },
  {
    name: "Juan Carlos Caride",
    actividad: "Entrenamiento Funcional",
    texto: "El trato es muy cercano y familiar. No eres un número más. Se nota que les importa tu progreso real, no solo que pagues la cuota.",
  },
  {
    name: "Carlos Blázquez",
    actividad: "Entrenamiento Funcional",
    texto: "Empecé buscando perder peso y me quedé por la comunidad. Aquí se respira energía positiva desde que entras. Los entrenadores saben motivarte en los momentos difíciles.",
  },
  {
    name: "Iván Fernández",
    actividad: "Entrenamiento Funcional",
    texto: "El precio es muy justo para la calidad que ofrecen. He probado varios gimnasios en la zona y este no tiene comparación en cuanto a atención y nivel de entrenamientos.",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);

  const getVisible = () => {
    const indices = [];
    for (let i = -1; i <= 1; i++) {
      indices.push((current + i + TESTIMONIALS.length) % TESTIMONIALS.length);
    }
    return indices;
  };

  const visible = getVisible();

  return (
    <section
      id="testimonios"
      aria-label="Testimonios de socios"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
        if (e.key === "ArrowRight") { e.preventDefault(); next(); }
      }}
      className="py-24 md:py-32 bg-secondary border-b border-border overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-4 focus:ring-offset-background rounded-lg"
    >
      <div className="w-[88%] max-w-[1100px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <p className="font-rajdhani text-primary/50 tracking-[5px] text-xs uppercase mb-3">Lo que dicen · Nuestros socios</p>
          <h2 className="font-bebas text-5xl md:text-6xl tracking-widest text-primary">Testimonios</h2>
          <div className="h-px w-24 bg-primary/40 mx-auto mt-5" />
        </motion.div>

        {/* Carrusel desktop: 3 visibles */}
        <div className="hidden md:block relative">
          <div className="flex gap-5 items-stretch">
            {visible.map((idx, pos) => {
              const t = TESTIMONIALS[idx];
              const isCenter = pos === 1;
              return (
                <motion.div
                  key={idx}
                  layout
                  animate={{ opacity: isCenter ? 1 : 0.35, scale: isCenter ? 1 : 0.93 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className={`flex-1 rounded-2xl p-7 border flex flex-col gap-4 ${
                    isCenter
                      ? "bg-primary/5 border-primary/40 shadow-[0_0_40px_rgba(204,253,50,0.07)]"
                      : "bg-black/20 border-primary/15"
                  }`}
                >
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="font-rajdhani text-primary/85 text-base leading-relaxed flex-1">"{t.texto}"</p>
                  <div>
                    <p className="font-bebas tracking-[2px] text-primary text-lg">{t.name}</p>
                    <p className="font-rajdhani text-primary/40 text-xs tracking-wider uppercase">{t.actividad}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Nav buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prev} aria-label="Testimonio anterior" className="w-10 h-10 rounded-full border border-primary/30 text-primary flex items-center justify-center hover:bg-primary/10 transition-all">
              <ChevronLeft className="h-5 w-5" />
            </button>
            {/* Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Ir al testimonio ${i + 1}`}
                  aria-current={i === current ? "true" : "false"}
                  className={`rounded-full transition-all duration-300 border-none cursor-pointer ${
                    i === current ? "w-6 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-primary/25"
                  }`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Testimonio siguiente" className="w-10 h-10 rounded-full border border-primary/30 text-primary flex items-center justify-center hover:bg-primary/10 transition-all">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carrusel móvil: 1 visible */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
              className="bg-primary/5 border border-primary/40 rounded-2xl p-6 flex flex-col gap-4"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-rajdhani text-primary/85 text-base leading-relaxed">"{TESTIMONIALS[current].texto}"</p>
              <div>
                <p className="font-bebas tracking-[2px] text-primary text-lg">{TESTIMONIALS[current].name}</p>
                <p className="font-rajdhani text-primary/40 text-xs tracking-wider uppercase">{TESTIMONIALS[current].actividad}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-6">
            <button onClick={prev} aria-label="Testimonio anterior" className="w-10 h-10 rounded-full border border-primary/30 text-primary flex items-center justify-center hover:bg-primary/10 transition-all">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Ir al testimonio ${i + 1}`}
                  aria-current={i === current ? "true" : "false"}
                  className={`rounded-full transition-all duration-300 border-none cursor-pointer ${
                    i === current ? "w-6 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-primary/25"
                  }`}
                />
              ))}
            </div>
            <button onClick={next} aria-label="Testimonio siguiente" className="w-10 h-10 rounded-full border border-primary/30 text-primary flex items-center justify-center hover:bg-primary/10 transition-all">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}