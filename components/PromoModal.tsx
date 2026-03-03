"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function PromoModal() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // El modal aparecerá 1.5 segundos después de cargar la página inicial
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    // Función para cerrar
    const closeModal = () => setIsOpen(false);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={closeModal}
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.8, opacity: 0, y: 50 }}
                        transition={{ type: "spring", bounce: 0.4 }}
                        className="relative z-10 w-full max-w-[420px] flex flex-col items-center"
                    >
                        {/* Close Button ("X") */}
                        <button
                            onClick={closeModal}
                            className="absolute -top-3 -right-3 w-10 h-10 bg-[#ff4c6a] hover:bg-[#ff3054] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-20"
                            aria-label="Cerrar"
                        >
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="white"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>

                        {/* Main Container */}
                        <div className="bg-[#10b5c5] w-full rounded-t-[2rem] pt-10 pb-16 px-6 flex flex-col items-center shadow-xl relative overflow-visible">

                            <h3 className="text-white text-[2rem] font-semibold mb-2 tracking-tight">
                                Aprovecha el
                            </h3>

                            <div className="flex items-stretch justify-center relative w-full mb-2">
                                {/* Text */}
                                <span className="text-white text-[12rem] font-bold leading-[0.75] tracking-tighter" style={{ fontFamily: 'sans-serif' }}>
                                    10
                                </span>

                                {/* "%" and "de dscto." */}
                                <div className="flex flex-col flex-1 justify-end ml-1 pb-[0.2rem]">
                                    <span className="text-white text-[6.5rem] font-bold leading-[0.75] -ml-2">
                                        %
                                    </span>
                                    <span className="text-white text-[1.4rem] font-bold leading-none mt-1 whitespace-nowrap -ml-2">
                                        de dscto.
                                    </span>
                                </div>
                            </div>

                            {/* Blue Pill "por x meses" */}
                            <div className="absolute -bottom-7 max-w-[85%] w-[85%] bg-[#0173BC] text-white py-3 md:py-4 px-4 rounded-2xl shadow-lg flex justify-center z-10">
                                <p className="text-3xl md:text-[2.2rem] font-bold tracking-tight m-0">
                                    por 1 meses
                                </p>
                            </div>

                        </div>

                        {/* Bottom Banner "¡Afíliate aquí!" */}
                        {/* Replace href with actual link or whatsapp trigger */}
                        <Link
                            href="/#contacto"
                            onClick={closeModal}
                            className="bg-[#ffffff] w-full rounded-b-[2rem] pt-12 pb-6 flex justify-center items-center shadow-xl cursor-pointer hover:bg-gray-50 transition-colors group z-0"
                        >
                            <h4 className="text-[#0173BC] text-3xl font-medium tracking-tight group-hover:scale-105 transition-transform flex gap-2">
                                ¡Clinica  <span className="font-extrabold">Bello Horizonte!</span>
                            </h4>
                        </Link>

                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
