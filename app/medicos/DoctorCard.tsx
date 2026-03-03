"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Doctor } from "./types";
import { useLanguage } from '@/components/LanguageContext';
import { supabase } from "@/lib/supabaseClient";
import { useEffect } from "react";

type DoctorCardProps = {
  medico: Doctor;
  onVerPerfil: (medico: Doctor) => void;
};

export default function DoctorCard({ medico, onVerPerfil }: DoctorCardProps) {
  const { t } = useLanguage();
  // Estado local para los likes
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  // Cargar likes iniciales desde Supabase
  useEffect(() => {
    const fetchLikes = async () => {
      if (!supabase) return;
      const { data, error } = await supabase
        .from('doctor_likes')
        .select('likes_count')
        .eq('doctor_id', medico.id)
        .single();

      if (data) {
        setLikes(data.likes_count);
      } else if (error && error.code === 'PGRST116') {
        // Si no existe, los likes son 0 (o lo que definas como base)
        setLikes(0);
      }
    };

    fetchLikes();

    // Cargar si el usuario ya le dio like localmente
    const likedDoctors = JSON.parse(localStorage.getItem("likedDoctors") || "{}");
    setIsLiked(!!likedDoctors[medico.id]);
  }, [medico.id]);

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();

    const newIsLiked = !isLiked;
    const newLikesCount = newIsLiked ? likes + 1 : Math.max(0, likes - 1);

    // Optimistic UI update
    setLikes(newLikesCount);
    setIsLiked(newIsLiked);

    // Guardar estado local
    const likedDoctors = JSON.parse(localStorage.getItem("likedDoctors") || "{}");
    if (newIsLiked) {
      likedDoctors[medico.id] = true;
    } else {
      delete likedDoctors[medico.id];
    }
    localStorage.setItem("likedDoctors", JSON.stringify(likedDoctors));

    // Persistir en Supabase
    if (!supabase) return;
    try {
      await supabase
        .from('doctor_likes')
        .upsert(
          { doctor_id: medico.id, likes_count: newLikesCount },
          { onConflict: 'doctor_id' }
        );
    } catch (error) {
      console.error("Error al guardar like:", error);
    }
  };

  return (
    <div className="group bg-white rounded-2xl px-6 py-10 text-center flex flex-col items-center h-full relative transition-transform duration-500 hover:-translate-y-2 ease-out border border-transparent hover:border-[#0173BC]/10">

      {/* Contenedor de Imagen Optimizado */}
      <div className="relative w-28 h-28 mx-auto mb-6">
        <Image
          src={medico.imagen}
          alt={`Retrato de ${medico.nombre}`}
          fill
          sizes="112px"
          className="rounded-full object-cover border-4 border-[#0173BC]/10 group-hover:border-[#0173BC]/30 transition-colors"
        />
      </div>

      {/* BOTÓN DE LIKE INTERACTIVO */}
      <div className="mb-4">
        <button
          onClick={handleLike}
          className={`mx-auto flex items-center gap-1.5 px-3 py-1 rounded-full border transition-all duration-300 ${isLiked
            ? "bg-red-50 border-red-200 text-red-500"
            : "bg-gray-50 border-gray-100 text-gray-400 hover:text-red-400 hover:bg-red-50"
            }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isLiked ? "currentColor" : "none"}
            stroke="currentColor"
            className={`w-4 h-4 transition-transform ${isLiked ? "scale-110 animate-bounce" : ""}`}
            style={{ animationIterationCount: isLiked ? 1 : 0 }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span className="text-xs font-bold">{likes}</span>
        </button>
      </div>

      <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#0173BC] transition-colors leading-tight">
        {medico.nombre}
      </h3>

      <p className="text-[#0173BC] text-[11px] font-bold uppercase tracking-widest mt-2 mb-4">
        {t(`spec.${medico.especialidad}`)}
      </p>

      <p className="text-gray-500 text-sm mb-8 flex-grow line-clamp-3 leading-relaxed">
        {t(`desc.${medico.especialidad}`) !== `desc.${medico.especialidad}`
          ? t(`desc.${medico.especialidad}`)
          : medico.descripcion}
      </p>

      {/* BOTÓN ESTILO OUTLINED PRO */}
      <div className="px-2">
        <button
          onClick={() => onVerPerfil(medico)}
          className="group/btn mx-auto w-full max-w-[200px] py-2.5 px-4 rounded-full 
                     bg-white border-2 border-[#0173BC] text-[#0173BC] font-bold text-sm 
                     flex items-center justify-center gap-2
                     hover:bg-[#0173BC] hover:text-white active:scale-95 transition-all duration-300
                     shadow-sm hover:shadow-[0_8px_20px_-5px_rgba(1,115,188,0.4)]"
        >
          <span>{t('med.view_profile')}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1"
          >
            <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
}