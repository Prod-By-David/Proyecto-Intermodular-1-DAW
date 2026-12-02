import useSEO from "../hooks/useSEO";
import { DEFAULT_OG_IMAGE, absoluteUrl } from "@/config/site";
import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import AboutSection from "../components/AboutSection";
import ActivitiesSection from "../components/ActivitiesSection";
import SupplementSection from "../components/SupplementSection";
import TestimonialsSection from "../components/TestimonialsSection";
import FaqSection from "../components/FaqSection";
import ContactSection from "../components/ContactSection";
import LocationSection from "../components/LocationSection";
import Footer from "../components/Footer";
import MobileCtaButton from "../components/MobileCtaButton";
import CookieBanner from "../components/CookieBanner";

export default function Home() {
  useSEO({
    title: "Gimnasio en San Martín de Valdeiglesias",
    description:
      "Club Deportivo Elemental One Wound One Victory — Entrenamiento Funcional y suplementación deportiva personalizada en San Martín de Valdeiglesias, Madrid.",
    image: DEFAULT_OG_IMAGE,
    url: absoluteUrl("/"),
  });

  return (
    <div className="dot-pattern min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-black focus:px-4 focus:py-2 focus:rounded-lg focus:font-rajdhani">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <HeroSlider />
        <AboutSection />
        <ActivitiesSection />
        <SupplementSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
        <LocationSection />
      </main>
      <Footer />
      <MobileCtaButton />
      <CookieBanner />
    </div>
  );
}