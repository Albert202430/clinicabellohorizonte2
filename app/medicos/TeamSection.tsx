"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

const destacados = [
    {
        id: 1,
        nombre: "Daniel Valera",
        especialidad: "GINECOLOGIA Y OBSTETRICIA",
        imagen: "/images/medicoespecializado.png",
    },
    {
        id: 2,
        nombre: "Steven Alarcón",
        especialidad: "GASTROENTEROLOGIA",
        imagen: "/images/medico5.png",
    },
    {
        id: 3,
        nombre: "Ricardo Castro",
        especialidad: "CIRUGIA TORAXICA Y CARDIOVASCULAR",
        imagen: "/images/medicoespecializado4.png",
    },

];

import { useLanguage } from '@/components/LanguageContext';

export default function TeamSection() {
    const { t } = useLanguage();
    const [currentIndex, setCurrentIndex] = useState(0);


    const translatedDestacados = useMemo(() => destacados.map(doc => ({
        ...doc,
        especialidad: t(`spec.${doc.especialidad}`)
    })), [t]);

    const itemsToShowRef = useRef(3);
    const [itemsToShow, setItemsToShow] = useState(3);
    const [isHovered, setIsHovered] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const handleResize = () => {
            if (window.innerWidth < 768) setItemsToShow(1);
            else if (window.innerWidth < 1024) setItemsToShow(2);
            else setItemsToShow(3);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const shouldScroll = translatedDestacados.length > itemsToShow;

    const nextSlide = useCallback(() => {
        if (!shouldScroll) return;
        setCurrentIndex((prev) => (prev + 1) % translatedDestacados.length);
    }, [translatedDestacados.length, shouldScroll]);

    useEffect(() => {
        if (isHovered || !shouldScroll) return;
        const timer = setInterval(nextSlide, 4000);
        return () => clearInterval(timer);
    }, [isHovered, nextSlide, shouldScroll]);

    if (!isMounted) return null;

    const visibleDoctors = [];
    for (let i = 0; i < itemsToShow; i++) {
        visibleDoctors.push({
            item: translatedDestacados[(currentIndex + i) % translatedDestacados.length],
            displayIndex: (currentIndex + i) % translatedDestacados.length
        });
    }

    return (
        <section className="py-24 px-4 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
            {/* Fondo decorativo opcional de antes */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute top-20 right-10 w-72 h-72 bg-[#10b5c5] rounded-full mix-blend-multiply filter blur-3xl" />
                <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#0173BC] rounded-full mix-blend-multiply filter blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Encabezado */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: false }}
                    className="text-center mb-16"
                >
                    <span className="text-[#10b5c5] font-semibold tracking-wider uppercase mb-2 block">
                        {t('team.tag')}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 px-4">
                        {t('team.title').split(' ').slice(0, 2).join(' ')} <span className="text-[#0173BC]">{t('team.title').split(' ').slice(2).join(' ')}</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-[#10b5c5] to-[#0173BC] mx-auto rounded-full" />
                </motion.div>

                {/* Grid del carrusel */}
                <div
                    className="overflow-hidden p-2"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative items-start`}>
                        <AnimatePresence mode="popLayout" initial={false}>
                            {visibleDoctors.map((doc) => (
                                <motion.div
                                    layout
                                    key={doc.item.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9, position: "absolute" }}
                                    transition={{
                                        opacity: { duration: 0.4 },
                                        layout: { duration: 0.6, ease: "easeInOut" }
                                    }}
                                    className="flex flex-col gap-4 group cursor-pointer"
                                    style={{
                                        gridColumn: 'span 1',
                                        width: '100%',
                                    }}
                                >
                                    <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-sm bg-gray-100 transition-all duration-300 group-hover:shadow-xl group-hover:scale-[1.02]">
                                        <img
                                            src={doc.item.imagen}
                                            alt={doc.item.nombre}
                                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                    <div className="flex flex-col px-1 text-center lg:text-left">
                                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 leading-snug">
                                            {doc.item.nombre}
                                        </h3>
                                        <p className="text-gray-500 text-sm md:text-base mt-2">
                                            {doc.item.especialidad}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Botón Ver todos los médicos */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    viewport={{ once: false }}
                    className="text-center mt-16"
                >
                    <Link href="/medicos">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-[#0173BC] to-[#10b5c5] rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                        >
                            <span className="relative z-10">{t('team.view_all')}</span>
                            <span className="absolute inset-0 bg-gradient-to-r from-[#10b5c5] to-[#0173BC] opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}