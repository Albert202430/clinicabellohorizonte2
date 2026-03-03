'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useBooking } from './BookingContext';
import { useLanguage } from './LanguageContext';

// Exportamos la interfaz para poder usarla en otras páginas
export interface Slide {
    id: number;
    title: string;
    subtitle: string;
    bgType: 'image' | 'video';
    bgSrc: string;
}

// Lista de imágenes/videos por defecto (para el inicio)
const defaultSlides: Slide[] = [
    {
        id: 1,
        title: 'hero.title1',
        subtitle: 'hero.subtitle1',
        bgType: 'image',
        bgSrc: '/images/clinicabellohorizonte_local.jpg',
    },
    {
        id: 2,
        title: 'hero.title2',
        subtitle: 'hero.subtitle2',
        bgType: 'image',
        bgSrc: '/images/hero4.jpg',
    },
    {
        id: 3,
        title: 'hero.title3',
        subtitle: 'hero.subtitle3',
        bgType: 'image',
        bgSrc: '/images/hero5.jpg',
    }
];

interface HeroProps {
    slides?: Slide[];
    showButtons?: boolean;
}

export default function Hero({ slides = defaultSlides, showButtons = true }: HeroProps) {

    const [currentSlide, setCurrentSlide] = useState(0);
    const { openModal } = useBooking();
    const { t } = useLanguage();


    useEffect(() => {

        if (slides.length <= 1) return;

        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <div className="relative h-[60vh] lg:h-screen w-full overflow-hidden min-h-[500px]">
            {/* Carrusel de fondos */}
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                >
                    {/* Capa oscura superpuesta para que el texto resalte (overlay) */}
                    <div className="absolute inset-0 bg-black/50 z-10"></div>

                    {slide.bgType === 'image' ? (
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url('${slide.bgSrc}')` }}
                        />
                    ) : (
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute w-full h-full object-cover"
                        >
                            <source src={slide.bgSrc} type="video/mp4" />
                        </video>
                    )}

                    {/* Contenido (Textos y Botones) */}
                    <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto mt-16 lg:mt-0">
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-lg transform transition-transform duration-1000 translate-y-0">
                            {t(slide.title)}
                        </h1>
                        <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-3xl drop-shadow-md font-medium">
                            {t(slide.subtitle)}
                        </p>

                        {/* Botones opcionales */}
                        {showButtons && (
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={openModal}
                                    className="rounded-full bg-[#0173BC] hover:bg-[#10b5c5] text-white px-8 py-4 font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                                >
                                    {t('hero.btn_book')}
                                </button>
                                <Link
                                    href="/servicios"
                                    className="rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/50 text-white px-8 py-4 font-bold text-lg transition-all duration-300"
                                >
                                    {t('hero.btn_services')}
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            ))}

            {/* Indicadores (Puntitos) en la parte inferior, solo si hay más de 1 slide */}
            {slides.length > 1 && (
                <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center gap-3">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-[#10b5c5] w-10' : 'bg-white/50 hover:bg-white/80'
                                }`}
                            aria-label={`Ir a la diapositiva ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
