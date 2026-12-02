import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useSEO from "@/hooks/useSEO";
import { absoluteUrl } from "@/config/site";
import Footer from "@/components/Footer";

export default function LegalPageLayout({ title, description, path, children }) {
  useSEO({ title, description, url: path ? absoluteUrl(path) : undefined });

  const today = new Date().toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-background dot-pattern flex flex-col">
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 w-full max-w-[900px] mx-auto py-16 px-5 md:px-10 focus:outline-none"
      >
        <Link
          to="/"
          className="text-primary hover:text-accent transition-colors inline-flex items-center gap-2 text-sm no-underline font-rajdhani tracking-wider mb-8"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Volver al inicio
        </Link>

        <h1 className="font-bebas text-4xl md:text-5xl tracking-[4px] text-primary mb-2">{title}</h1>
        <p className="font-rajdhani text-primary/40 text-xs tracking-[2px] uppercase mb-8">
          Última actualización: {today}
        </p>

        <div className="h-px w-16 bg-primary/40 mb-8" />

        <div className="font-rajdhani text-primary/80 text-sm md:text-base leading-relaxed space-y-4">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}