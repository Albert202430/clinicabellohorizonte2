"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldPlus, Clock, Stethoscope, Award } from 'lucide-react';

import { useLanguage } from './LanguageContext';

export default function WhyChooseUs() {
    const { t } = useLanguage();

    const features = [
        {
            icon: <Clock className="w-8 h-8 text-[#10b5c5]" />,
            title: t('why.feat1_title'),
            description: t('why.feat1_desc'),
        },
        {
            icon: <Stethoscope className="w-8 h-8 text-[#10b5c5]" />,
            title: t('why.feat2_title'),
            description: t('why.feat2_desc'),
        },
        {
            icon: <ShieldPlus className="w-8 h-8 text-[#10b5c5]" />,
            title: t('why.feat3_title'),
            description: t('why.feat3_desc'),
        },
        {
            icon: <Award className="w-8 h-8 text-[#10b5c5]" />,
            title: t('why.feat4_title'),
            description: t('why.feat4_desc'),
        },
    ];

    return (
        <section className="relative py-20 bg-gray-50 overflow-hidden">
            {/* Elementos decorativos de fondo */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-[#0173BC]/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#10b5c5]/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.5 }}
                        className="inline-block mb-4"
                    >
                        <span className="text-[#0173BC] uppercase font-bold tracking-widest text-sm bg-blue-50 px-4 py-2 rounded-full">
                            {t('why.tag')}
                        </span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black text-gray-900 mb-6"
                    >
                        {t('why.title').split('Bello Horizonte')[0]}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0173BC] to-[#10b5c5]">Bello Horizonte</span>
                        {t('why.title').split('Bello Horizonte')[1]}
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "80px" }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="h-1 bg-gradient-to-r from-[#0173BC] to-[#10b5c5] mx-auto rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group relative overflow-hidden"
                        >
                            {/* Efecto hover suave */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#0173BC]/5 to-[#10b5c5]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-blue-100">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#0173BC] transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-700 leading-relaxed font-medium">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
