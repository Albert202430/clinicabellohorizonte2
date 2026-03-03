'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { usePathname } from 'next/navigation';

export default function GlobalLoader() {
    const [loading, setLoading] = useState(true);
    const { t } = useLanguage();
    const pathname = usePathname();


    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, [pathname]);

    return (
        <AnimatePresence mode="wait">
            {loading && (
                <motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FFFFFF]"
                >
                    {/* Contenedor central del corazón y rayitos */}
                    <div className="relative mb-8">
                        {/* Animación de latiendo (pulsing) */}
                        <motion.div
                            animate={{
                                scale: [1, 1.1, 1],
                            }}
                            transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="relative z-10"
                        >
                            <img
                                src="/images/corazon_loading.png"
                                alt="Loading..."
                                className="w-28 h-28 md:w-36 md:h-36 object-contain"
                            />
                        </motion.div>


                    </div>

                    {/* Línea de Pulso EKG (Heartbeat Line) */}
                    <div className="relative w-48 h-16 flex items-center justify-center -mt-4">
                        <svg
                            width="200"
                            height="60"
                            viewBox="0 0 200 60"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="drop-shadow-sm"
                        >
                            <motion.path
                                d="M0 30H40L45 15L55 45L60 30H100L105 15L115 45L120 30H140L145 5L155 55L160 30H200"
                                stroke="#10b5c5"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{
                                    pathLength: [0, 1, 1],
                                    opacity: [0, 1, 0],
                                    pathOffset: [0, 0, 1]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                            />
                        </svg>
                    </div>

                    {/* Texto de carga */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-4 text-center"
                    >
                        <p className="text-black font-bold tracking-[0.4em] text-xl uppercase">
                            {t('common.loading') || 'CARGANDO'}
                        </p>

                        {/* Pequeña luz de latido bajo el texto */}
                        <motion.div
                            animate={{ opacity: [0.2, 0.6, 0.2] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1 h-8 bg-[#10b5c5] mx-auto mt-2 blur-sm rounded-full"
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
