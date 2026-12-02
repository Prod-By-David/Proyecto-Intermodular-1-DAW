import { Link } from "react-router-dom";
import { Instagram, Phone } from "lucide-react";
import { openConsentSettings } from "@/lib/consent";
import { IMAGES } from "@/config/site";

const LOGO_URL = IMAGES.logo;

export default function Footer() {
  return (
    <footer className="bg-primary text-black w-full">
      <div className="max-w-[1100px] mx-auto px-6 py-5">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link to="/acceso" className="no-underline cursor-pointer hover:opacity-80 transition-opacity">
              <img src={LOGO_URL} alt="Logo OWOV" className="h-16 w-16 object-contain" loading="lazy" />
            </Link>
            <div>
              <p className="font-bebas text-2xl tracking-[3px] leading-tight">ONE WOUND ONE VICTORY</p>
              <p className="font-rajdhani text-black/60 text-xs tracking-[3px] mt-1 uppercase">Club Deportivo Elemental</p>
            </div>
            <p className="font-rajdhani text-black/50 text-sm italic">San Martín de Valdeiglesias, Madrid</p>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <p className="font-bebas tracking-[3px] text-sm uppercase mb-1">Contacto</p>
            <a href="tel:+34622360611" className="flex items-center gap-2 font-rajdhani text-sm font-semibold no-underline hover:opacity-70 transition-opacity">
              <Phone className="h-4 w-4" aria-hidden="true" />
              622 36 06 11
            </a>
            <a href="tel:+34637449505" className="flex items-center gap-2 font-rajdhani text-sm font-semibold no-underline hover:opacity-70 transition-opacity">
              <Phone className="h-4 w-4" aria-hidden="true" />
              637 44 95 05
            </a>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <p className="font-bebas tracking-[3px] text-sm uppercase mb-1">Síguenos</p>
            <a
              href="https://www.instagram.com/onewoundonevictory"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-black font-rajdhani font-semibold text-sm hover:text-black/60 transition-colors no-underline"
            >
              <Instagram className="h-5 w-5" />
              @onewoundonevictory
            </a>
          </div>

          {/* Legal */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <p className="font-bebas tracking-[3px] text-sm uppercase mb-1">Legal</p>
            <Link to="/politica-privacidad" className="font-rajdhani font-semibold text-sm text-black hover:text-black/60 transition-colors no-underline">
              Política de Privacidad
            </Link>
            <Link to="/politica-cookies" className="font-rajdhani font-semibold text-sm text-black hover:text-black/60 transition-colors no-underline">
              Política de Cookies
            </Link>
            <Link to="/aviso-legal" className="font-rajdhani font-semibold text-sm text-black hover:text-black/60 transition-colors no-underline">
              Aviso Legal
            </Link>
            <Link to="/terminos" className="font-rajdhani font-semibold text-sm text-black hover:text-black/60 transition-colors no-underline">
              Términos y Condiciones
            </Link>
            <button
              type="button"
              onClick={openConsentSettings}
              className="font-rajdhani font-semibold text-sm text-black hover:text-black/60 transition-colors underline underline-offset-2"
            >
              Configuración de cookies
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-black/20 px-6 py-3">
        <div className="max-w-[1100px] mx-auto flex justify-center">
          <p className="font-rajdhani text-black/50 text-xs tracking-wider">
            © {new Date().getFullYear()} One Wound One Victory — Todos los derechos reservados
          </p>
        </div>
      </div>
    </footer>
  );
}