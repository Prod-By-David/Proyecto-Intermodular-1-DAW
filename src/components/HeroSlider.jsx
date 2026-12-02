import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IMAGES } from "@/config/site";

const SLIDES = IMAGES.heroSlides;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    // Preload remaining slides after mount
    SLIDES.slice(1).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="h-screen h-dvh relative overflow-hidden" aria-label="Hero - One Wound One Victory">

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ backgroundImage: `url('${SLIDES[current]}')` }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/90 flex justify-center items-center text-center">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="font-rajdhani text-primary/70 text-xs md:text-sm tracking-[6px] uppercase mb-4"
          >
            Club Deportivo Elemental
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-bebas text-5xl md:text-7xl lg:text-8xl text-primary tracking-[6px] animate-glow leading-none"
          >
            ONE WOUND<br />ONE VICTORY
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="font-rajdhani text-primary/80 text-base md:text-lg tracking-[6px] mt-5 font-medium uppercase"
          >
            Entrena · Respeta · Avanza
          </motion.p>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Ir a la diapositiva ${i + 1}`}
            aria-current={i === current ? "true" : "false"}
            className={`h-0.5 rounded-full transition-all duration-700 border-none cursor-pointer ${
              i === current ? "w-10 bg-primary" : "w-3 bg-primary/25"
            }`}
          />
        ))}
      </div>
    </section>
  );
}