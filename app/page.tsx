import Hero from "@/components/Hero";
import Estadisticas from "@/components/Estadisticas";
import FeaturesRows from "@/app/servicios/FeaturesRows";
import TeamSection from "@/app/medicos/TeamSection";
import AseguradorasCarousel from "@/components/AseguradorasCarousel";
import ContactSection from "@/components/ContactSection";
import PromoModal from "@/components/PromoModal";

export default function Home() {
  return (
    <>
      <Hero />
      <Estadisticas />
      <FeaturesRows />
      <TeamSection />
      <AseguradorasCarousel />
      <PromoModal />
    </>
  );
}
