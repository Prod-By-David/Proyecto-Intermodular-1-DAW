import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function LocationSection() {
  return (
    <section id="ubicacion" aria-label="Ubicación y cómo llegar" className="py-24 md:py-32 border-b border-border">
      <div className="w-[88%] max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <p className="font-rajdhani text-primary/50 tracking-[5px] text-xs uppercase mb-3">Dónde estamos · Cómo llegar</p>
          <h2 className="font-bebas text-5xl md:text-6xl tracking-widest text-primary">Ubicación</h2>
          <div className="h-px w-24 bg-primary/40 mx-auto mt-5" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[900px] mx-auto"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
            <p className="font-rajdhani text-primary text-sm md:text-base tracking-wide">
              San Martín de Valdeiglesias, Madrid · Sierra Oeste
            </p>
          </div>
          <div className="rounded-xl overflow-hidden border border-primary/30 shadow-[0_0_40px_rgba(204,253,50,0.08)]">
            <iframe
              title="Mapa de ubicación de One Wound One Victory en San Martín de Valdeiglesias"
              src="https://maps.google.com/maps?q=40.3609706,-4.3967137&z=16&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}