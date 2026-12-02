export default function MobileCtaButton() {
  const scrollToContact = () => {
    const el = document.getElementById("contacto");
    if (el) {
      const top = el.offsetTop - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-5 left-0 right-0 flex justify-center z-40 md:hidden px-6">
      <button
        onClick={scrollToContact}
        aria-label="Ir al formulario de inscripción"
        className="w-full max-w-sm font-bebas tracking-[4px] text-lg px-6 py-4 bg-primary text-black rounded-2xl shadow-[0_4px_30px_rgba(204,253,50,0.35)] hover:bg-accent hover:shadow-[0_4px_40px_rgba(204,253,50,0.5)] active:scale-95 transition-all duration-200"
      >
        Inscríbete ahora
      </button>
    </div>
  );
}