"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from '@/components/LanguageContext';
import { servicios } from "@/app/servicios/servicio";

// Exportamos el tipo para que servicios/page.tsx pueda construir el mismo formato desde servicio.ts
export type Feature = {
    tag: string;
    title: string;
    description: string;
    bullets: string[];
    image: string;
    imageCaption: string;
    imageSub: string;
    accent: string;
};

// Datos internos que se usan cuando no se pasan datos externos (por ejemplo, desde app/page.tsx)
const defaultFeatures: Feature[] = [
    {
        tag: "Diagnóstico",
        title: "Laboratorio",
        description:
            "Es el lugar donde se analizan muestras biológicas (sangre, orina, tejidos). Su función es proporcionar datos objetivos para confirmar diagnósticos, monitorear enfermedades o realizar chequeos preventivos.",
        bullets: [
            "Pruebas de sangre y orina",
            "Análisis de tejidos",
            "Resultados rápidos",
        ],
        image: "/images/serviciospecialización.png",
        imageCaption: "Laboratorio",
        imageSub: "Resultados confiables · Piura",
        accent: "#0173BC",
    },
    {
        tag: "Urgencias",
        title: "Emergencia",
        description:
            "Es la puerta de entrada para pacientes con condiciones críticas o agudas que requieren atención inmediata. Aquí se estabiliza al paciente antes de decidir si se va a casa o se interna.",
        bullets: [
            "Atención 24/7",
            "Médicos especialistas",
            "Ambulancia equipada",
        ],
        image: "/images/servicioemergencia.png",
        imageCaption: "Emergencia",
        imageSub: "Atención inmediata · Piura",
        accent: "#10b5c5",
    },
    {
        tag: "Cuidado Continuo",
        title: "Hospitalización",
        description:
            "Área donde los pacientes permanecen internados en cama para recibir tratamiento continuo, cuidados de enfermería y observación médica que no puede realizarse de forma ambulatoria.",
        bullets: [
            "Habitaciones cómodas",
            "Cuidado 24 horas",
            "Monitoreo constante",
        ],
        image: "/images/serviciohospitalizacion.png",
        imageCaption: "Hospitalización",
        imageSub: "Atención personalizada · Piura",
        accent: "#0173BC",
    },
];

interface FeaturesRowsProps {
    // Si se pasan features desde afuera (servicios/page.tsx), se usan esos; si no, se usan los internos
    features?: Feature[];
    showLearnMore?: boolean;
}

function FeatureRow({
    feature,
    index,
    showLearnMore = true,
}: {
    feature: Feature;
    index: number;
    showLearnMore?: boolean;
}) {
    const { t } = useLanguage();
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-60px" });
    const isEven = index % 2 === 0;

    return (
        <div
            ref={ref}
            className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"
                } items-center gap-12 md:gap-20 px-6 md:px-16 lg:px-32 py-20 md:py-28 ${isEven ? "bg-white" : "bg-gray-50/50"
                } border-b border-gray-100 last:border-0`}
        >
            {/* ── LADO DEL TEXTO ── */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full md:flex-1 min-w-0"
            >
                {/* Etiqueta (pill) */}
                <motion.span
                    initial={{ opacity: 0, y: -10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-widest mb-5 border"
                    style={{
                        color: feature.accent,
                        borderColor: feature.accent + "55",
                        backgroundColor: feature.accent + "11",
                    }}
                >
                    {feature.tag}
                </motion.span>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.35, duration: 0.6 }}
                    className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight mb-4"
                    style={{ color: "#0173BC" }}
                >
                    {feature.title}
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="text-gray-700 text-base md:text-lg leading-relaxed mb-8 font-medium"
                >
                    {feature.description}
                </motion.p>

                {/* Lista de puntos destacados del servicio */}
                <ul className="space-y-2.5 mb-8">
                    {feature.bullets.map((b: string, i: number) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -12 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.65 + i * 0.12, duration: 0.5 }}
                            className="flex items-center gap-4 text-gray-800 text-sm md:text-base font-semibold"
                        >
                            <svg
                                className="w-5 h-5 flex-shrink-0"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                style={{ color: feature.accent }}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2.5}
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            {b}
                        </motion.li>
                    ))}
                </ul>

                {showLearnMore && (
                    <motion.a
                        href="/servicios"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 1.1, duration: 0.5 }}
                        whileHover={{ x: 4, scale: 1.02 }}
                        className="inline-flex items-center gap-3 font-black text-xs md:text-sm tracking-widest uppercase group px-6 py-3 rounded-xl border-2 transition-all"
                        style={{
                            color: feature.accent,
                            borderColor: feature.accent + '33',
                            backgroundColor: feature.accent + '08'
                        }}
                    >
                        <span>{t('services.learn_more')}</span>
                        <svg className="w-4 h-4 transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </motion.a>
                )}
            </motion.div>

            {/* ── LADO DE LA TARJETA DE IMAGEN ── */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                className="w-full md:flex-1 min-w-0 relative"
            >
                {/* Tarjeta */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] w-full max-w-md mx-auto">
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                        style={{ backgroundImage: `url('${feature.image}')` }}
                    />
                    {/* Capa de subtítulo inferior */}
                    <div
                        className="absolute bottom-0 left-0 right-0 px-5 py-4"
                        style={{
                            background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)",
                        }}
                    >
                        <p className="text-white font-bold text-sm">{feature.imageCaption}</p>
                        <p className="text-white/70 text-xs mt-0.5">{feature.imageSub}</p>
                    </div>
                </div>


            </motion.div>
        </div>
    );
}


export default function FeaturesRows({ features, showLearnMore = true }: FeaturesRowsProps = {}) {
    const { t } = useLanguage();

    // Mapeamos los primeros 3 servicios de servicio.ts para que usen traducciones
    const translatedDefaultFeatures: Feature[] = servicios.slice(0, 3).map((s, i) => ({
        tag: s.tag || t('services.tag'),
        title: t(`serv.item${i}_title`) !== `serv.item${i}_title` ? t(`serv.item${i}_title`) : s.title,
        description: t(`serv.item${i}_desc`) !== `serv.item${i}_desc` ? t(`serv.item${i}_desc`) : s.description,
        bullets: (s.bullets || []).map((_: any, bIdx: number) => {
            const bulletKey = `serv.item${i}.b${bIdx}`;
            return t(bulletKey) !== bulletKey ? t(bulletKey) : (s.bullets[bIdx]);
        }),
        image: s.image,
        imageCaption: t(`serv.item${i}_title`) !== `serv.item${i}_title` ? t(`serv.item${i}_title`) : s.title,
        imageSub: s.imageSub || "Clínica Bello Horizonte · Piura",
        accent: s.accent || (i % 2 === 0 ? "#0173BC" : "#10b5c5"),
    }));

    // Usamos los datos externos si se proveen, de lo contrario usamos los internos traducidos
    const data = features && features.length > 0 ? features : translatedDefaultFeatures;
    return (
        <section className="w-full bg-white">
            {/* Header de la sección */}
            <div className="text-center pt-20 pb-10">
                <motion.span
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6 }}
                    className="inline-block px-4 py-1 rounded-full text-[12px] font-bold tracking-[0.2em] text-[#10b5c5] bg-[#10b5c5]/10 mb-4 uppercase"
                >
                    {t('services.tag')}
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="text-4xl md:text-5xl font-extrabold text-[#0173BC] mb-4 tracking-tight"
                >
                    {t('services.title_start')} <span className="text-[#10b5c5]">{t('services.title_end')}</span>
                </motion.h2>
                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    whileInView={{ width: "80px", opacity: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="h-1.5 bg-gradient-to-r from-[#0173BC] to-[#10b5c5] mx-auto rounded-full"
                />
            </div>

            {data.map((feature, index) => (
                <FeatureRow key={index} feature={feature} index={index} showLearnMore={showLearnMore} />
            ))}
        </section>
    );
}
