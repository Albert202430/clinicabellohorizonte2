'use client';

import Link from 'next/link';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ChevronRight, Heart, Linkedin, Youtube } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export default function Footer() {
    const { t } = useLanguage();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-[#00609C] text-white pt-32 pb-0 overflow-hidden font-sans">

            {/* Separador de onda blanca - Coincide con la curvatura de la imagen */}
            <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
                <svg className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[120px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="#ffffff" fillOpacity="1"></path>
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 mb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">

                    {/* Sección de Marca - Abarca 4 columnas */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="flex items-center space-x-3">
                            <div className="bg-white/10 rounded-full p-1">
                                <div className="bg-white rounded-full p-2 w-16 h-16 flex items-center justify-center">
                                    <img src="/images/Logo-bello-horizonte.png" alt="Clinica Bello Horizonte" className="h-10 w-auto object-contain" />
                                </div>
                            </div>
                            <div className="flex flex-col justify-center">
                                <h2 className="text-2xl font-bold tracking-wide leading-none">{t('footer.brand_title_1')}</h2>
                                <h2 className="text-xl font-light tracking-wider text-blue-100 leading-none mt-1">{t('footer.brand_title_2')}</h2>
                            </div>
                        </div>
                        <p className="text-blue-100 text-sm leading-relaxed max-w-sm">
                            {t('footer.brand_desc')}
                        </p>
                    </div>

                    {/* Enlaces - Abarca 2 columnas */}
                    <div className="lg:col-span-2 mt-4 lg:mt-0">
                        <h3 className="text-lg font-bold mb-6 relative">
                            {t('footer.links')}
                            <span className="absolute -bottom-2 left-0 w-8 h-1 bg-cyan-400 rounded-full"></span>
                        </h3>
                        <ul className="space-y-3 text-sm">
                            {[
                                { name: t('nav.home'), path: '/' },
                                { name: t('nav.about'), path: '/nosotros' },
                                { name: t('nav.doctors'), path: '/medicos' },
                                { name: t('nav.services'), path: '/servicios' },
                                { name: t('nav.blog'), path: '/blog' },
                                { name: t('nav.contact'), path: '/contacto' },
                            ].map((link, idx) => (
                                <li key={idx}>
                                    <Link href={link.path} className="group flex items-center text-blue-100 hover:text-white transition-all duration-300">
                                        <ChevronRight size={14} className="mr-2 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                                        <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Servicios - Abarca 3 columnas */}
                    <div className="lg:col-span-3 mt-4 lg:mt-0">
                        <h3 className="text-lg font-bold mb-6 relative">
                            {t('footer.med_services')}
                            <span className="absolute -bottom-2 left-0 w-8 h-1 bg-cyan-400 rounded-full"></span>
                        </h3>
                        <ul className="space-y-3 text-sm">
                            {[
                                t('footer.s_lab'), t('footer.s_tom'), t('footer.s_rx'), t('footer.s_eco'),
                                t('footer.s_eme'), t('footer.s_sala'), t('footer.s_hosp'), t('footer.s_uci'),
                                t('footer.s_far'), t('footer.s_banco')
                            ].map((service, idx) => (
                                <li key={idx} className="flex items-center text-blue-100 group cursor-default">
                                    <Heart size={10} className="mr-2 text-cyan-400 fill-cyan-400" />
                                    <span className="group-hover:text-white transition-colors">{service}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Información de Contacto - Abarca 3 columnas */}
                    <div className="lg:col-span-3 mt-4 lg:mt-0">
                        <h3 className="text-lg font-bold mb-6 relative">
                            {t('footer.contact_us')}
                            <span className="absolute -bottom-2 left-0 w-8 h-1 bg-cyan-400 rounded-full"></span>
                        </h3>
                        <div className="space-y-3">
                            {/* Tarjeta de Dirección */}
                            <div className="flex items-start bg-[#005082]/50 p-4 rounded-lg border border-white/5 backdrop-blur-sm group hover:bg-[#005082]/70 transition-colors">
                                <MapPin className="mr-3 mt-1 text-cyan-400 flex-shrink-0" size={18} />
                                <span className="text-blue-100 text-xs leading-relaxed">
                                    {t('footer.address')}
                                </span>
                            </div>

                            {/* Tarjeta de Teléfono */}
                            <div className="flex items-center bg-[#005082]/50 p-4 rounded-lg border border-white/5 backdrop-blur-sm group hover:bg-[#005082]/70 transition-colors">
                                <Phone className="mr-3 text-cyan-400 flex-shrink-0" size={18} />
                                <span className="text-white text-sm font-semibold tracking-wide">+51 947 052 846 <br /> +51 947 052 792</span>
                            </div>

                            {/* Tarjeta de Correo Electrónico */}
                            <div className="flex items-center bg-[#005082]/50 p-4 rounded-lg border border-white/5 backdrop-blur-sm group hover:bg-[#005082]/70 transition-colors">
                                <Mail className="mr-3 text-cyan-400 flex-shrink-0" size={18} />
                                <span className="text-blue-100 text-xs">info@clinicabellohorizonte.com.pe</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Barra Social Inferior de Ancho Completo */}
            <div className="w-full bg-[#004e80] border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Fila de Iconos Sociales - Estilo de ancho completo */}
                        <div className="w-full flex justify-center items-center divide-x divide-white/10">
                            {[
                                { Icon: Facebook, href: "https://www.facebook.com/clinicabellohorizontepiura/" },
                                { Icon: Instagram, href: "https://www.instagram.com/clinicabellohorizonte.piura/" },
                                { Icon: Youtube, href: "https://www.youtube.com/@clinicabellohorizonte9825" },

                            ].map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="flex-1 flex justify-center items-center h-12 text-white/70 hover:text-white hover:bg-white/5 transition-all duration-300 group"
                                >
                                    <social.Icon size={28} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Barra de Copyright Mínima */}
            <div className="bg-[#004570] py-2">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-blue-300/60 text-[10px]">
                        &copy; {currentYear} Clínica Bello Horizonte. {t('footer.rights')}
                    </p>
                </div>
            </div>
        </footer>
    );
}
