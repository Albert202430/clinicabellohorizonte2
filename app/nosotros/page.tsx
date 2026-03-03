'use client';

import Hero, { Slide } from "@/components/Hero";
import NosotrosIdentidad from "./NosotrosIdentidad";
import MhyChooseUs from "@/components/WhyChooseUs";
import { useLanguage } from "@/components/LanguageContext";

export default function Nosotros() {
  const { t } = useLanguage();

  const nosotrosSlides: Slide[] = [
    {
      id: 1,
      title: t('about.hero_title'),
      subtitle: t('about.hero_subtitle'),
      bgType: 'image',
      bgSrc: '/images/hero-nostros.jpeg',
    }
  ];

  return (
    <>
      {/* Hero estático o animado para la página interna */}
      <Hero slides={nosotrosSlides} showButtons={false} />

      {/* Contenido de la página de nosotros */}
      <NosotrosIdentidad />
      <MhyChooseUs />
    </>
  );
}
