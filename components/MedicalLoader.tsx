"use client";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

export default function MedicalLoader() {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] w-full">
            <div className="relative flex items-center justify-center w-32 h-32 mb-6">
                {/* Glow de fondo */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-gradient-to-tr from-[#0173BC]/20 to-[#10b5c5]/20 rounded-full blur-xl"
                />

                {/* Círculos pulse */}
                <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                    className="absolute w-full h-full border-2 border-[#10b5c5] rounded-full opacity-50"
                />
                <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                    className="absolute w-full h-full border-2 border-[#0173BC] rounded-full opacity-50"
                />

                {/* EKG / Heartbeat */}
                <svg
                    className="w-16 h-16 text-[#0173BC] relative z-10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <motion.path
                        d="M22 12h-4l-3 9L9 3l-3 9H2"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{
                            pathLength: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                            opacity: { duration: 0.2 }
                        }}
                    />
                </svg>
            </div>

            {/* Texto Loading */}
            <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-center"
            >
                <h3 className="text-[#0173BC] font-bold tracking-widest text-lg uppercase">
                    {t('common.loading')}
                </h3>
                <p className="text-gray-400 text-sm mt-1">{t('common.preparing')}</p>
            </motion.div>
        </div>
    );
}
