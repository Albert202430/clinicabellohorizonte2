'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Shield } from 'lucide-react';
import Image from 'next/image';
import { useLanguage } from './LanguageContext';

interface Aseguradora {
    id: number;
    name: string;
    logo: string;
}

const aseguradoras: Aseguradora[] = [
    { id: 1, name: "Pacífico Seguros", logo: "/aseguradoras/pacifico_seguros.png" },
    { id: 2, name: "Sabsa", logo: "/aseguradoras/sabsa.png" },
    { id: 3, name: "Mapfre", logo: "/aseguradoras/mapfre.png" },
    { id: 4, name: "AFOCAT TRANS REGION PIURA", logo: "/aseguradoras/afocatranstregionpiura.png" },
    { id: 5, name: "AFOCAT  REGION PIURA,", logo: "/aseguradoras/afocapiura.png" },
];

const VISIBLE_DESKTOP = 5;
const VISIBLE_TABLET = 3;
const VISIBLE_MOBILE = 2;

export default function AseguradorasCarousel() {
    const { t } = useLanguage();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [visibleCount, setVisibleCount] = useState(VISIBLE_DESKTOP);

    useEffect(() => {
        const updateVisible = () => {
            if (window.innerWidth < 640) setVisibleCount(VISIBLE_MOBILE);
            else if (window.innerWidth < 1024) setVisibleCount(VISIBLE_TABLET);
            else setVisibleCount(VISIBLE_DESKTOP);
        };
        updateVisible();
        window.addEventListener('resize', updateVisible);
        return () => window.removeEventListener('resize', updateVisible);
    }, []);

    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % aseguradoras.length);
        }, 4000);
        return () => clearInterval(timer);
    }, [isPaused]);

    const navigate = useCallback((dir: number) => {
        setCurrentIndex((prev) => {
            const next = prev + dir;
            if (next < 0) return aseguradoras.length - 1;
            return next % aseguradoras.length;
        });
    }, []);

    const visiblePartners = (() => {
        const items: Aseguradora[] = [];
        for (let i = 0; i < visibleCount; i++) {
            const index = (currentIndex + i) % aseguradoras.length;
            items.push(aseguradoras[index]);
        }
        return items;
    })();

    return (
        <section className="relative py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-5 border border-blue-100">
                        <Shield className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-semibold text-blue-700 tracking-wide uppercase">
                            {t('ins.tag')}
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        {t('ins.title')}
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        {t('ins.desc')}
                    </p>
                </motion.div>

                <div
                    className="relative"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <button
                        onClick={() => navigate(-1)}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-lg border border-gray-200 text-gray-600 hover:text-blue-600 transition-all -translate-x-1/2 sm:translate-x-0"
                        aria-label={t('common.prev')}
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div className="mx-12 sm:mx-16 overflow-hidden">
                        <motion.div
                            className="flex items-center justify-center gap-6 md:gap-10 py-8"
                            key={currentIndex}
                            initial={{ opacity: 0, x: 60 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            {visiblePartners.map((partner) => (
                                <motion.div
                                    key={partner.id}
                                    className="flex-shrink-0 group"
                                    whileHover={{ scale: 1.08 }}
                                >
                                    <div className="relative w-36 h-24 sm:w-44 sm:h-28 md:w-48 md:h-32 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center p-4">
                                        <div className="relative w-full h-full flex items-center justify-center">
                                            <Image
                                                src={partner.logo}
                                                alt={partner.name}
                                                fill
                                                className="object-contain grayscale group-hover:grayscale-0 transition-all duration-500 p-2"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    <button
                        onClick={() => navigate(1)}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-lg border border-gray-200 text-gray-600 hover:text-blue-600 transition-all translate-x-1/2 sm:translate-x-0"
                        aria-label={t('common.next')}
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex justify-center items-center gap-2 mt-8">
                    {aseguradoras.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`rounded-full transition-all duration-300 ${index === currentIndex ? 'w-8 h-2.5 bg-blue-600' : 'w-2.5 h-2.5 bg-gray-300'}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
