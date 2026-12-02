import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const HORARIOS_FUNCIONAL = [
  "9:30", "10:30", "14:00", "15:00",
  "16:00", "17:00", "18:00", "19:00",
  "20:00", "21:00",
];

function TimeSlot({ time }) {
  return (
    <div className="group relative flex flex-col items-center justify-center bg-black border border-primary/40 rounded-lg p-3 hover:border-primary hover:bg-primary/10 transition-all duration-300 cursor-default">
      <span className="font-rajdhani font-bold text-primary text-base leading-tight">{time}</span>
      <span className="font-rajdhani text-primary/60 text-xs mt-0.5">h</span>
    </div>
  );
}

function ActivityCard({ title, subtitle, horarios, badge, delay = 0 }) {
  return (
    <motion.div
      variants={itemVariants}
      className="relative bg-black border border-primary/20 rounded-2xl overflow-hidden hover:border-primary/60 transition-all duration-500 hover:shadow-[0_0_50px_rgba(204,253,50,0.08)] group"
    >
      {/* Top gradient bar */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="p-8 md:p-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="font-rajdhani text-primary/70 text-xs tracking-[4px] uppercase mb-1">{subtitle}</p>
            <h3 className="font-bebas text-3xl md:text-4xl tracking-widest text-primary">{title}</h3>
          </div>
          <span className="bg-primary/10 border border-primary/30 text-primary font-rajdhani font-bold text-xs px-3 py-1.5 rounded-full tracking-wider">
            {badge}
          </span>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-primary/30 to-transparent my-6" />

        {/* Time grid */}
        <p className="font-rajdhani text-primary/80 text-xs tracking-[3px] uppercase mb-4">Horarios disponibles</p>
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-5 gap-2 mb-8">
          {horarios.map((h, i) => <TimeSlot key={i} time={h} />)}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-4 border-t border-primary/10">
          <span className="font-rajdhani text-primary/80 text-sm tracking-wider uppercase">Precio mensual</span>
          <div className="flex items-baseline gap-1">
            <span className="font-bebas text-4xl text-primary tracking-wider">40</span>
            <span className="font-rajdhani text-primary font-bold text-lg">€</span>
            <span className="font-rajdhani text-primary/50 text-sm ml-1">/ persona</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ActivitiesSection() {
  return (
    <section id="actividades" aria-label="Actividades y horarios" className="py-24 md:py-32 bg-secondary border-b border-border">
      <div className="w-[88%] max-w-[1100px] mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <p className="font-rajdhani text-primary/50 tracking-[5px] text-xs uppercase mb-3">Disciplinas · Días · Precios</p>
          <h2 className="font-bebas text-5xl md:text-6xl tracking-widest text-primary">
            Actividades & Horarios
          </h2>
          <div className="h-px w-24 bg-primary/40 mx-auto mt-5" />
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="max-w-2xl mx-auto"
        >
          <ActivityCard
            title="Entrenamiento Funcional"
            subtitle="Lunes a Viernes"
            horarios={HORARIOS_FUNCIONAL}
            badge="L — V"
          />
        </motion.div>

      </div>
    </section>
  );
}