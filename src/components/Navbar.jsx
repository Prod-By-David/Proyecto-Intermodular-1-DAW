import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IMAGES } from "@/config/site";

const LOGO_URL = IMAGES.logo;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 90;
      const top = el.offsetTop - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Navegación principal"
      className={`fixed top-0 w-full z-50 transition-all duration-[400ms] ${
        scrolled ? "py-4 bg-black/95 backdrop-blur-md shadow-lg shadow-primary/5" : "py-4 bg-black/95 backdrop-blur-md"
      }`}
    >
      <div className="w-[92%] max-w-[1100px] mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 no-underline" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <img src={LOGO_URL} alt="Logo OWOV" className="h-8 w-8 sm:h-10 sm:w-10 object-contain" />
          <span className="text-primary font-bebas tracking-[3px] text-base md:text-xl hidden sm:block">
            ONE WOUND ONE VICTORY
          </span>
        </Link>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          <span aria-hidden="true" className={`block w-6 h-0.5 bg-primary transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span aria-hidden="true" className={`block w-6 h-0.5 bg-primary transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span aria-hidden="true" className={`block w-6 h-0.5 bg-primary transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex list-none gap-10">
          {[
            { label: "Quiénes Somos", id: "quienes" },
            { label: "Actividades", id: "actividades" },
            { label: "Suplementación", id: "suplementacion" },
            { label: "Testimonios", id: "testimonios" },
            { label: "Contacto", id: "contacto" },
          ].map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollTo(item.id)}
                className="font-rajdhani text-primary text-sm tracking-[2px] font-semibold uppercase relative bg-transparent border-none cursor-pointer group"
              >
                {item.label}
                <span className="absolute left-0 -bottom-1.5 w-0 h-0.5 bg-accent transition-all duration-[400ms] group-hover:w-full" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-black/95 backdrop-blur-md border-t border-border overflow-hidden"
          >
            <ul className="list-none flex flex-col items-center gap-6 py-6">
              {[
                { label: "Quiénes Somos", id: "quienes" },
                { label: "Actividades", id: "actividades" },
                { label: "Suplementación", id: "suplementacion" },
                { label: "Testimonios", id: "testimonios" },
                { label: "Contacto", id: "contacto" },
              ].map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                >
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="font-rajdhani text-primary text-base tracking-[2px] font-semibold uppercase bg-transparent border-none cursor-pointer"
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}