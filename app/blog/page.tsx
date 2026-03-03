"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { blogPosts } from "@/app/blog/data/blogPosts";
import { videos } from "@/app/blog/data/videos";
import BlogCard from "@/app/blog/BlogCard";
import VideoCard from "@/app/blog/VideoCard";
import VideoModal from "@/app/blog/VideoModal";
import { Search, Sparkles, TrendingUp, Youtube } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";

export default function BlogPage() {
  const { t } = useLanguage();
  const [busqueda, setBusqueda] = useState("");
  const [orden, setOrden] = useState<"reciente" | "popular">("reciente");
  const [videoSeleccionado, setVideoSeleccionado] = useState(null);

  const postsFiltrados = useMemo(() => {
    let filtrados = blogPosts.filter((post) =>
      post.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(busqueda.toLowerCase())
    );

    if (orden === "popular") {
      filtrados = [...filtrados].sort((a, b) => b.likes - a.likes);
    } else {
      filtrados = [...filtrados].sort((a, b) => {
        const fechaA = new Date(a.fecha).getTime();
        const fechaB = new Date(b.fecha).getTime();
        return fechaB - fechaA;
      });
    }

    return filtrados;
  }, [busqueda, orden]);

  return (
    <main className="min-h-screen bg-gray-50">

      {/* HERO SECCIÓN */}
      <section className="relative w-full h-[350px] md:h-[450px] bg-black overflow-hidden flex flex-col justify-center items-center px-4">

        {/* 1. Imagen de Fondo */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070&auto=format&fit=crop"
            alt="Blog Horizonte"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 z-[1]"></div>
        </div>

        {/* 2. Capas de Overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#0186db]/40 via-[#0173BC]/60 to-[#015a93]/80 z-[2]"></div>

        <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#4DB8E2] rounded-full blur-[100px] opacity-20 animate-pulse z-[2]"></div>
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-blue-900 rounded-full blur-[120px] opacity-30 z-[2]"></div>

        {/* 3. Contenido Central */}
        <div className="relative z-10 text-center max-w-4xl text-white mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-4">
              <span className="text-white uppercase font-bold tracking-[0.4em] text-[10px] md:text-xs bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/20">
                {t('blog.hero_subtitle')}
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-4 drop-shadow-2xl">
              BLOG
            </h1>
            <div className="h-2 bg-[#4DB8E2] w-24 mx-auto rounded-full shadow-lg" />
          </motion.div>
        </div>

        {/* 4. ONDA INTEGRADA */}
        <div className="absolute bottom-0 left-0 w-full z-20 leading-[0]">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="relative block w-full h-[60px] md:h-[100px] fill-gray-50"
          >
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              transform="rotate(180 600 60)"
            />
          </svg>
        </div>
      </section>

      {/* Barra de búsqueda y filtros */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-12 relative z-30">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-2xl p-4 border border-gray-100"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-xl px-4 bg-gray-50">
              <Search className="text-gray-400" size={20} />
              <input
                type="text"
                placeholder={t('blog.search_placeholder')}
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full py-4 bg-transparent focus:outline-none text-gray-700"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setOrden("reciente")}
                className={`flex-1 md:flex-none px-6 py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 ${orden === "reciente"
                  ? "bg-[#0173BC] text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
              >
                <Sparkles size={18} />
                {t('blog.recent')}
              </button>
              <button
                onClick={() => setOrden("popular")}
                className={`flex-1 md:flex-none px-6 py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 ${orden === "popular"
                  ? "bg-[#0173BC] text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
              >
                <TrendingUp size={18} />
                {t('blog.popular')}
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Sección de artículos */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {postsFiltrados.length > 0 ? (
            <div>
              {postsFiltrados.map((post, index) => (
                <BlogCard
                  key={post.id}
                  post={post}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {t('blog.not_found')}
              </h3>
              <p className="text-gray-500 mb-6">
                {t('blog.try_again')}
              </p>
              <button
                onClick={() => setBusqueda("")}
                className="px-8 py-3 bg-[#0173BC] text-white rounded-full font-semibold shadow-lg hover:bg-[#005a94] transition-all"
              >
                {t('blog.clear')}
              </button>
            </motion.div>
          )}
        </div>
      </section>


      {/* SECCIÓN DE VIDEOS */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-3 bg-[#0173BC]/10 px-6 py-3 rounded-full mb-4">
              <Youtube size={24} className="text-[#0173BC]" />
              <span className="text-[#0173BC] font-bold uppercase tracking-widest text-xs">{t('blog.video_tag')}</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-4">
              {t('blog.video_title_start')}
              <span className="text-[#0173BC]">
                {t('blog.video_title_end')}
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map((video, index) => (
              <VideoCard
                key={video.id}
                video={video}
                index={index}
                onPlay={setVideoSeleccionado}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mt-12"
          >
            <a
              href="https://www.youtube.com/@clinicabellohorizonte9825"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-white border-2 border-[#0173BC] text-[#0173BC] font-bold rounded-full hover:bg-[#0173BC] hover:text-white transition-all duration-300 shadow-lg"
            >
              {t('blog.video_link')}
            </a>
          </motion.div>
        </div>
      </section>

      <VideoModal
        video={videoSeleccionado}
        onClose={() => setVideoSeleccionado(null)}
      />
    </main>
  );
}