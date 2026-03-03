"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { servicios } from "@/app/servicios/servicio";
import FeaturesRows, { Feature } from "@/app/servicios/FeaturesRows";
import { useLanguage } from "@/components/LanguageContext";
import { useBooking } from "@/components/BookingContext";

import {
    HeartPulse,
    ArrowRight,
    ChevronDown,
    CheckCircle2,
} from "lucide-react";

/* ─── Página Principal ─── */
export default function ServiciosPage() {
    const { t } = useLanguage();
    const { openModal } = useBooking();
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacityHero = useTransform(scrollYProgress, [0, 0.7], [1, 0]);


    const servicioFeatures: Feature[] = servicios.map((s: any, i) => ({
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

    return (
        <main className="bg-white min-h-screen font-sans overflow-x-hidden">

            {/* ── PORTADA (HERO) ── */}
            <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Fondo Parallax */}
                <motion.div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('/images/hero-servicios.png')",
                        y: yBg,
                        filter: "brightness(0.25) contrast(1.1)",
                    }}
                />

                {/* Gradientes de malla animados (Profundidad profesional) */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{
                            x: [0, 100, 0],
                            y: [0, -50, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-[#0173BC]/20 blur-[120px]"
                    />
                    <motion.div
                        animate={{
                            x: [0, -80, 0],
                            y: [0, 60, 0],
                            scale: [1, 1.3, 1],
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                        className="absolute -bottom-[10%] -right-[5%] w-[50%] h-[50%] rounded-full bg-[#10b5c5]/15 blur-[100px]"
                    />
                </div>

                {/* Capa de gradiente superpuesta */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

                {/* Patrón de cuadrícula */}
                <div
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                        backgroundSize: "80px 80px",
                    }}
                />

                {/* Contenido de la portada */}
                <motion.div
                    style={{ opacity: opacityHero }}
                    className="relative z-10 text-center px-6 max-w-5xl mx-auto"
                >


                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.21, 0.45, 0.32, 0.9] }}
                        className="text-6xl md:text-9xl font-bold text-white leading-[0.9] mb-8 tracking-tighter"
                    >
                        {t('services.title_start')}<br />{t('services.title_end')}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.4 }}
                        className="text-white/70 text-lg md:text-2xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed tracking-tight"
                    >
                        {t('serv.hero_subtitle')}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                    >
                        <button
                            onClick={openModal}
                            className="relative group px-10 py-5 bg-white text-[#0173BC] font-black rounded-full text-xs tracking-[0.2em] transition-all duration-500 overflow-hidden shadow-none"
                        >
                            <span className="relative z-10">{t('serv.btn_book')}</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-[#10b5c5] to-[#0173BC] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 z-20">{t('serv.btn_book')}</span>
                        </button>

                    </motion.div>
                </motion.div>

                {/* Indicador de desplazamiento (scroll) */}
                <motion.div
                    animate={{ y: [0, 12, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
                >
                    <span className="text-xs tracking-widest uppercase">Scroll</span>
                    <ChevronDown size={20} />
                </motion.div>
            </section>
            {/* ── FILAS DE SERVICIOS ── */}
            <FeaturesRows features={servicioFeatures} showLearnMore={false} />


            {/* ── SECCIÓN DE COMPROMISO ── */}
            <section className="py-24 px-6 bg-[#f8faff] relative overflow-hidden">
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.25em] text-[#10b5c5] bg-[#10b5c5]/10 border border-[#10b5c5]/30 mb-5 uppercase">
                                {t('serv.commitment_tag')}
                            </span>
                            <h2 className="text-4xl md:text-5xl font-black text-[#0173BC] mb-6 leading-tight">
                                {t('serv.commitment_title_start')}
                                <span style={{ color: "#10b5c5" }}>{t('serv.commitment_title_end')}</span>
                            </h2>
                            <p className="text-slate-500 leading-relaxed mb-8 text-lg">
                                {t('serv.commitment_p')}
                            </p>
                            <div className="space-y-4">
                                {[
                                    t('serv.c1'),
                                    t('serv.c2'),
                                    t('serv.c3'),
                                    t('serv.c4'),
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: false }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-center gap-3 text-slate-600"
                                    >
                                        <CheckCircle2 size={22} className="text-[#10b5c5] flex-shrink-0" />
                                        <span className="font-medium">{item}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            {/* Tarjeta de imagen */}
                            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(1,115,188,0.15)]">
                                <img
                                    src="images/clinicabellohorizonte_local.jpg"
                                    alt="Clínica Bello Horizonte"
                                    className="w-full h-[480px] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0173BC]/70 via-transparent to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-8">
                                    <p className="text-white font-bold text-xl">Clínica Bello Horizonte</p>
                                    <p className="text-[#10b5c5] text-sm mt-1">Primera clínica del sector oeste · Piura</p>
                                </div>
                            </div>
                            {/* Insignia flotante */}
                            <motion.div
                                animate={{ y: [-6, 6, -6] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="absolute -top-6 -right-6 w-28 h-28 bg-gradient-to-br from-[#0173BC] to-[#10b5c5] rounded-2xl flex flex-col items-center justify-center shadow-2xl text-white font-black"
                            >
                                <span className="text-3xl">7+</span>
                                <span className="text-xs text-center leading-tight mt-1">{t('serv.years_exp')}</span>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── SECCIÓN CTA ── */}
            <section className="relative py-24 bg-white overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f8fcfd] -skew-x-12 transform translate-x-20 pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto text-center relative z-10 px-6"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-[#0173BC] mb-6 leading-tight">
                        {t('serv.ready_title')}
                    </h2>

                    <p className="text-gray-600 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                        {t('serv.ready_p1')}
                        <span className="text-[#10b5c5] font-bold underline decoration-2 underline-offset-4">
                            {t('serv.ready_p2')}
                        </span>.
                    </p>

                    <button
                        onClick={openModal}
                        style={{
                            background: "linear-gradient(135deg, #0173BC 0%, #10b5c5 100%)",
                        }}
                        className="inline-flex items-center gap-3 px-12 py-5 text-white font-black rounded-full text-sm tracking-widest shadow-[0_10px_30px_rgba(1,115,188,0.3)] hover:shadow-[0_15px_40px_rgba(16,181,197,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 group"
                    >
                        {t('serv.ready_btn')}
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>
            </section>
        </main>
    );
}
