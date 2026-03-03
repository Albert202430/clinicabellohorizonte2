"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView, Variants } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import LikeButton from "./LikeButton";
import { useRef } from "react";
import { useLanguage } from "@/components/LanguageContext";

type BlogCardProps = {
  post: {
    id: number;
    slug: string;
    titulo: string;
    excerpt: string;
    imagen: string;
    fecha: string;
    autor: string;
    likes: number;
  };
  index: number;
};

export default function BlogCard({ post, index }: BlogCardProps) {
  const { t } = useLanguage();
  const ref = useRef(null);

  const isInView = useInView(ref, { once: false, margin: "-80px" });


  const tiempoLectura = Math.ceil(post.excerpt.split(" ").length / 200) + 2;

  const isEven = index % 2 === 0;


  const imageVariant: Variants = {
    hidden: { opacity: 0, x: isEven ? -60 : 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut", delay: index * 0.05 },
    },
  };
  const textVariant: Variants = {
    hidden: { opacity: 0, x: isEven ? 60 : -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
        delay: 0.15 + index * 0.05,
      },
    },
  };

  return (
    <article
      ref={ref}
      className="border-b border-gray-100 last:border-0 py-10 first:pt-0"
    >
      <div
        className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"
          } gap-8 items-center`}
      >
        {/* ── IMAGEN ── */}
        <motion.div
          variants={imageVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="w-full md:w-2/5 flex-shrink-0"
        >
          {/* Contenedor relativo para que el badge quede posicionado correctamente */}
          <div className="relative rounded-xl overflow-hidden shadow-md group">
            <Link href={`/blog/${post.slug}`} className="block">
              {/* Ratio 3:2 para la imagen */}
              <div className="relative w-full" style={{ paddingBottom: "66.66%" }}>
                <Image
                  src={post.imagen}
                  alt={post.titulo}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
            </Link>

            {/* Badge de tiempo de lectura superpuesto sobre la imagen */}
            <div className="absolute top-3 left-3 z-10 pointer-events-none">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-black/55 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                <Clock size={12} />
                {tiempoLectura} {t('blog.min_read')}
              </span>
            </div>
          </div>
        </motion.div>

        {/* ── TEXTO ── */}
        <motion.div
          variants={textVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="w-full md:w-3/5 flex flex-col justify-center"
        >
          {/* Fecha */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
            <Calendar size={13} className="text-[#0173BC]" />
            <span>{post.fecha}</span>
          </div>
          {/* Título clicable */}
          <Link href={`/blog/${post.slug}`}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 leading-tight mb-3 hover:text-[#0173BC] transition-colors cursor-pointer">
              {t(`blog.post${post.id}.title`) !== `blog.post${post.id}.title` ? t(`blog.post${post.id}.title`) : post.titulo}
            </h2>
          </Link>
          {/* Extracto del artículo */}
          <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-5 line-clamp-3">
            {t(`blog.post${post.id}.excerpt`) !== `blog.post${post.id}.excerpt` ? t(`blog.post${post.id}.excerpt`) : post.excerpt}
          </p>

          {/* Botón de likes */}
          <LikeButton postId={post.id} initialLikes={post.likes} />
        </motion.div>
      </div>
    </article>
  );
}