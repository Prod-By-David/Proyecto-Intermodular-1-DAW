import { useEffect, useRef } from "react";
import { CheckCircle, Hourglass } from "lucide-react";
import confetti from "canvas-confetti";
import useModalA11y from "@/hooks/useModalA11y";

export default function SuccessModal({ onClose, waitlist = false }) {
  const fired = useRef(false);
  const modalRef = useModalA11y(onClose);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    if (!waitlist) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#CCFD32", "#ffffff", "#a3e635"],
      });
    }
  }, [waitlist]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      <div ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="success-title" className="bg-[#0d0d0d] border border-primary/30 rounded-2xl w-full max-w-sm p-8 text-center shadow-[0_0_80px_rgba(204,253,50,0.12)]">
        <div className="flex justify-center mb-5">
          <div className={`w-16 h-16 rounded-full border flex items-center justify-center ${waitlist ? "bg-orange-500/10 border-orange-400/30" : "bg-primary/10 border-primary/30"}`}>
            {waitlist ? <Hourglass className="h-8 w-8 text-orange-300" /> : <CheckCircle className="h-8 w-8 text-primary" />}
          </div>
        </div>
        <h3 id="success-title" className="font-bebas text-3xl tracking-[4px] text-primary mb-2">
          {waitlist ? "Lista de espera" : "¡Inscripción enviada!"}
        </h3>
        <p className="font-rajdhani text-primary/70 text-sm leading-relaxed mb-7">
          {waitlist
            ? "El cupo de 300 plazas está completo. Te has añadido a nuestra lista de espera. Entrarás por orden de inscripción en cuanto se libere una plaza. Nos pondremos en contacto contigo cuando sea tu turno."
            : "Hemos recibido tus datos. Nos pondremos en contacto contigo muy pronto para confirmar tu plaza."}
        </p>
        <button
          onClick={onClose}
          className="w-full font-bebas tracking-[3px] text-lg py-3.5 bg-primary text-black rounded-xl hover:bg-accent transition-all duration-200"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}