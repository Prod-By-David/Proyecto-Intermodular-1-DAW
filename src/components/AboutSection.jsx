import { motion } from "framer-motion";
import { IMAGES } from "@/config/site";

const TRAINERS_IMG = IMAGES.trainers;

export default function AboutSection() {
  return (
    <section id="quienes" aria-label="Quiénes somos" className="py-24 md:py-32 border-b border-border">
      <div className="w-[85%] max-w-[1100px] mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex justify-center"
        >
          <img
            src={TRAINERS_IMG}
            alt="Entrenadores del Club Deportivo One Wound One Victory en San Martín de Valdeiglesias"
            loading="lazy"
            decoding="async"
            width={960}
            height={1092}
            className="w-full max-w-[450px] h-auto rounded-xl shadow-[0_0_40px_rgba(204,253,50,0.12)] hover:scale-[1.03] transition-transform duration-700"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 max-w-[520px]"
        >
          <p className="font-rajdhani text-primary/50 text-xs tracking-[4px] uppercase mb-3">Nuestra historia · Nuestros valores</p>
          <h2 className="font-bebas text-5xl md:text-6xl tracking-widest text-primary mb-6">
            Quiénes Somos
          </h2>
          <div className="h-px w-16 bg-primary/40 mb-7" />
          <p className="font-rajdhani text-primary text-base md:text-lg leading-relaxed mb-4 font-medium">
            Somos un grupo de personas de la Sierra Oeste de Madrid:{" "}
            <strong className="text-primary font-bold">San Martín de Valdeiglesias</strong>.
            Creamos un gimnasio local por y para personas que buscan mejorar su
            forma física en un entorno cercano, profesional y motivador.
          </p>
          <p className="font-rajdhani text-primary text-base md:text-lg leading-relaxed font-medium">
            Desde el primer día que comienzas en{" "}
            <strong className="text-primary font-bold">One Wound One Victory</strong>, ya
            formas parte de nuestra familia.
          </p>
        </motion.div>
      </div>
    </section>
  );
}