'use client';

import { motion } from 'framer-motion';
import { MessageCircle, MapPin, ChevronRight, Facebook, Instagram, Linkedin, Youtube, Send } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from './LanguageContext';

export default function ContactSection() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Redirección de WhatsApp para el formulario
        let waMsg = t('contact.wa_form_msg')
            .replace('{name}', formData.name)
            .replace('{email}', formData.email)
            .replace('{phone}', formData.phone)
            .replace('{subject}', formData.subject)
            .replace('{message}', formData.message);

        window.open(`https://wa.me/51947052846?text=${waMsg}`, "_blank");
    };

    const socialLinks = [
        { Icon: Facebook, href: "https://www.facebook.com/clinicabellohorizontepiura/" },
        { Icon: Instagram, href: "https://www.instagram.com/clinicabellohorizonte.piura/" },
        { Icon: Youtube, href: "https://www.youtube.com/@clinicabellohorizonte9825" },
    ];

    return (
        <section className="relative py-24 bg-white overflow-hidden font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight"
                    >
                        {t('contact.title')}
                    </motion.h2>
                    <div className="w-20 h-1.5 bg-[#10b5c5] mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* Columna Izquierda: Tarjetas de Acción Directa */}
                    <div className="lg:col-span-5 space-y-6">

                        {/* Tarjeta de WhatsApp */}
                        <motion.a
                            href="https://wa.me/51947052846"
                            target="_blank"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            whileHover={{ y: -5 }}
                            viewport={{ once: true }}
                            className="flex items-center justify-between p-6 bg-[#0173BC] rounded-[2rem] text-white shadow-xl group transition-all duration-300"
                        >
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                                    <MessageCircle size={32} />
                                </div>
                                <div>
                                    <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] opacity-80 uppercase">{t('contact.whatsapp')}</p>
                                    <p className="text-2xl md:text-3xl font-black tracking-tight">WHATSAPP</p>
                                </div>
                            </div>
                            <ChevronRight size={32} className="opacity-50 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                        </motion.a>

                        {/* Tarjeta de Ubicación */}
                        <motion.a
                            href="https://maps.app.goo.gl/E8i7it8gMYF7P1kx7"
                            target="_blank"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            whileHover={{ y: -5 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="flex items-center justify-between p-6 bg-[#262626] rounded-[2rem] text-white shadow-xl group transition-all duration-300"
                        >
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                                    <MapPin size={32} />
                                </div>
                                <div>
                                    <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] opacity-80 uppercase">{t('contact.sede')}</p>
                                    <p className="text-2xl md:text-3xl font-black tracking-tight uppercase">{t('contact.sede_title')}</p>
                                </div>
                            </div>
                            <ChevronRight size={32} className="opacity-50 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                        </motion.a>

                        {/* Sección Social */}
                        <div className="pt-8 pl-4">
                            <h3 className="text-2xl font-black text-gray-900 mb-6 tracking-tighter uppercase">{t('contact.follow')}</h3>
                            <div className="flex gap-4">
                                {socialLinks.map((social, idx) => (
                                    <motion.a
                                        key={idx}
                                        href={social.href}
                                        target="_blank"
                                        whileHover={{ scale: 1.1, backgroundColor: '#0173BC' }}
                                        className="w-14 h-14 bg-[#262626] rounded-full flex items-center justify-center text-white transition-colors shadow-lg"
                                    >
                                        <social.Icon size={24} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Columna Derecha: Contenedor de Mapa y Formulario */}
                    <div className="lg:col-span-7 space-y-8">
                        {/* Tarjeta de Mapa estilizada como referencia */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative aspect-[16/9] bg-gray-100 rounded-[2.5rem] border-[12px] border-gray-50 shadow-2xl overflow-hidden group"
                        >
                            {/* Iframe real de Google Maps */}
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7947.044970805835!2d-80.6524033!3d-5.1802093!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x904a1b00177c8c23%3A0x2a3bac83cf93ab2b!2sCl%C3%ADnica%20Bello%20Horizonte%20-%20PIURA!5e0!3m2!1ses!2spe!4v1772223789944!5m2!1ses!2spe"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                title={t('contact.view_maps')}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700 h-full w-full"
                            ></iframe>

                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
}
