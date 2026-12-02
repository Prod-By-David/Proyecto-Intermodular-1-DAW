import { Link } from "react-router-dom";
import useSEO from "@/hooks/useSEO";

export default function PageNotFound() {
  useSEO({ title: "Página no encontrada", noindex: true });

  return (
    <div className="min-h-screen bg-background dot-pattern flex items-center justify-center px-4">
      <main id="main" className="w-full max-w-md text-center">
        <p className="font-bebas text-8xl tracking-[8px] text-primary/30 leading-none">404</p>
        <div className="h-px w-16 bg-primary/30 mx-auto my-5" />
        <h1 className="font-bebas text-3xl tracking-[4px] text-primary mb-3">Página no encontrada</h1>
        <p className="font-rajdhani text-primary/70 text-base leading-relaxed mb-8">
          La dirección que buscas no existe o ha cambiado de sitio.
        </p>
        <Link
          to="/"
          className="inline-block font-bebas tracking-[3px] px-6 py-3 bg-primary text-black text-lg rounded-lg hover:bg-accent transition-all no-underline"
        >
          Volver al inicio
        </Link>
      </main>
    </div>
  );
}
