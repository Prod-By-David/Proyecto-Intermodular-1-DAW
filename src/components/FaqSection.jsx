import { motion } from "framer-motion";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const FAQS = [
  {
    q: "¿Necesito tener experiencia previa o un nivel físico mínimo para empezar?",
    a: "No. Nuestras clases de entrenamiento funcional están adaptadas a todos los niveles, desde principiantes hasta avanzados. Nuestros entrenadores ajustan los ejercicios a tu capacidad para que progreses de forma segura y gradual.",
  },
  {
    q: "¿Puedo probar una clase antes de inscribirme?",
    a: "Sí. Ofrecemos una clase de prueba gratuita para que conozcas nuestras instalaciones, el ambiente y nuestra forma de entrenar. Contáctanos por teléfono o a través del formulario para reservar tu plaza.",
  },
  {
    q: "¿Qué necesito llevar a mi primera sesión?",
    a: "Solo necesitas ropa deportiva cómoda, calzado adecuado y una botella de agua. Nosotros nos encargamos del resto del material necesario para el entrenamiento funcional.",
  },
  {
    q: "¿Hay un periodo mínimo de permanencia en la cuota?",
    a: "No hay un periodo mínimo de permanencia. La cuota es mensual y puedes gestionar tu inscripción según tus necesidades. Te recomendamos contactarnos para conocer las condiciones detalladas.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" aria-label="Preguntas frecuentes" className="py-24 md:py-32 bg-black border-b border-border">
      <div className="w-[88%] max-w-[800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <p className="font-rajdhani text-primary/50 tracking-[5px] text-xs uppercase mb-3">Dudas · Respuestas</p>
          <h2 className="font-bebas text-5xl md:text-6xl tracking-widest text-primary">Preguntas Frecuentes</h2>
          <div className="h-px w-24 bg-primary/40 mx-auto mt-5" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-black border border-primary/20 rounded-xl px-5 border-b-0 overflow-hidden"
              >
                <AccordionTrigger className="font-rajdhani text-primary text-base md:text-lg font-semibold text-left hover:no-underline hover:text-accent transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="font-rajdhani text-primary/70 text-sm md:text-base leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}