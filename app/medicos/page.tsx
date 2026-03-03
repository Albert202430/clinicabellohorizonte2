"use client";
import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import medicos from "./data";
import DoctorCard from "./DoctorCard";
import DoctorProfileModal from "./DoctorProfileModal";
import { Doctor } from "./types";
import Hero, { Slide } from "@/components/Hero";
import { useLanguage } from "@/components/LanguageContext";
import MedicalLoader from "@/components/MedicalLoader";

export default function MedicosPage() {
  const { t } = useLanguage();
  const [busqueda, setBusqueda] = useState("");
  const [especialidad, setEspecialidad] = useState("Todas");
  const [loading, setLoading] = useState(true);
  const [medicoActivo, setMedicoActivo] = useState<Doctor | null>(null);

  // Estado para controlar el dropdown personalizado
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Incrementado de 300 a 1200ms para mostrar la animación profesional
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const especialidades = useMemo(() => {
    return ["Todas", ...Array.from(new Set(medicos.map((m) => m.especialidad)))];
  }, []);

  const medicosFiltrados = useMemo(() => {
    return medicos.filter((m) => {
      const coincideNombre = m.nombre.toLowerCase().includes(busqueda.toLowerCase());
      const coincideEspecialidad = especialidad === "Todas" || m.especialidad === especialidad;
      return coincideNombre && coincideEspecialidad;
    });
  }, [busqueda, especialidad]);

  // Slides del hero de la sección de médicos
  const medicosSlides: Slide[] = [
    {
      id: 1,
      title: t('med.hero_title'),
      subtitle: t('med.hero_subtitle'),
      bgType: "image",
      bgSrc: "images/heromedicos2.png",
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero de la página de médicos */}
      <Hero slides={medicosSlides} showButtons={false} />

      {/* Espaciado antes del buscador */}
      <div className="h-16"></div>

      {/* BUSCADOR ACTUALIZADO */}
      <section className="max-w-6xl mx-auto -mt-16 px-4 sm:px-6 relative z-30">
        <div className="bg-white rounded-2xl shadow-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">

          {/* Input de búsqueda */}
          <input
            type="text"
            placeholder={t('med.search')}
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full bg-white text-gray-800 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0173BC] outline-none"
          />

          {/* DROPDOWN PERSONALIZADO*/}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-full bg-white text-gray-800 border border-gray-300 rounded-lg px-4 py-3 flex justify-between items-center focus:ring-2 focus:ring-[#0173BC] outline-none"
            >
              <span className="truncate">
                {especialidad === "Todas" ? t('med.filter_all') : t(`spec.${especialidad}`)}
              </span>
              <svg className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isOpen && (
              <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-2xl max-h-60 overflow-y-auto overflow-x-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                {especialidades.map((esp) => (
                  <div
                    key={esp}
                    onClick={() => {
                      setEspecialidad(esp);
                      setIsOpen(false);
                    }}
                    className={`px-4 py-2.5 text-sm cursor-pointer transition-colors hover:bg-blue-50 hover:text-[#0173BC] ${especialidad === esp ? 'bg-blue-50 text-[#0173BC] font-bold' : 'text-gray-700'}`}
                  >
                    {esp === "Todas" ? t('med.filter_all') : t(`spec.${esp}`)}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* BOTÓN CONOCE A TU MÉDICO */}
          <Link href="https://aplicaciones.cmp.org.pe/conoce_a_tu_medico/" target="_blank" className="relative group inline-block w-full">
            <div className="absolute -inset-0.5 bg-[#0173BC] rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-1000 animate-pulse"></div>
            <button className="relative w-full bg-[#0173BC] text-white rounded-lg py-3 px-4 font-bold flex items-center justify-center gap-2 shadow-xl hover:bg-[#005a94] transition-all">
              <span>{t('med.know_doctor')}</span>
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 group-hover:translate-x-1 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </Link>
        </div>
      </section>

      {/* SECCIÓN DE RESULTADOS*/}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className={loading ? "flex justify-center w-full" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"}>
          {loading ? (
            <MedicalLoader />
          ) : medicosFiltrados.length > 0 ? (
            medicosFiltrados.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              >
                <DoctorCard medico={m} onVerPerfil={setMedicoActivo} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-10">
              <p className="text-gray-500 text-xl">{t('med.not_found')}</p>
              <button
                onClick={() => { setBusqueda(""); setEspecialidad("Todas"); }}
                className="mt-4 text-[#0173BC] font-semibold underline"
              >
                {t('med.clear')}
              </button>
            </div>
          )}
        </div>
      </section>

      {medicoActivo && <DoctorProfileModal medico={medicoActivo} onClose={() => setMedicoActivo(null)} />}
    </main>
  );
}