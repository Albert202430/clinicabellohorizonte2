'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, CreditCard, Stethoscope, Clock, CheckCircle2, MessageSquare, ShieldCheck } from 'lucide-react';
import { useBooking } from './BookingContext';
import { useLanguage } from './LanguageContext';

const specialtiesKeys = [
    "ANESTESIOLOGÍA",
    "CARDIOLOGIA",
    "CIRUGIA DE CABEZA Y CUELLO",
    "CIRUGÍA GENERAL",
    "CIRUGÍA GENERAL Y LAPAROSCOPIA",
    "CIRUGIA ONCOLÓGICA",
    "CIRUGIA TORAXICA Y CARDIOVASCULAR",
    "DERMATOLOGÍA",
    "ENDOCRINOLOGÍA",
    "GASTROENTEROLOGIA",
    "GINECOLOGIA Y OBSTETRICIA",
    "HEMATOLOGÍA",
    "INFECTOLOGIA",
    "MEDICINA FÍSICA Y REHABILITACIÓN",
    "MEDICINA GENERAL",
    "MEDICINA INTENSIVA",
    "MEDICINA INTERNA",
    "NEFROLOGÍA",
    "NEUMOLOGIA",
    "NEUROCIRUGIA",
    "NEUROLOGÍA",
    "NUTRICION",
    "ODONTOLOGÍA",
    "OFTALMOLOGÍA",
    "ONCOLOGÍA MÉDICA",
    "PEDIATRIA",
    "PSICOLOGIA",
    "RADIOLOGÍA",
    "REUMATOLOGIA",
    "TRAUMATOLOGÍA",
    "UROLOGÍA"
];

export default function BookingModal() {
    const { isModalOpen, closeModal } = useBooking();
    const { t, language } = useLanguage();
    const [formData, setFormData] = useState({
        dni: '',
        name: '',
        specialty: ''
    });

    const WHATSAPP_NUMBER = "51947052846";

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const translatedSpec = t(`spec.${formData.specialty}`);
        const message = language === 'es'
            ? `Hola Clínica Bello Horizonte, deseo agendar una cita.%0A%0A*Datos del Paciente:*%0A- DNI: ${formData.dni}%0A- Nombre: ${formData.name}%0A- Especialidad: ${translatedSpec}%0A%0A¡Muchas gracias!`
            : `Hello Bello Horizonte Clinic, I would like to book an appointment.%0A%0A*Patient Data:*%0A- ID/DNI: ${formData.dni}%0A- Name: ${formData.name}%0A- Specialty: ${translatedSpec}%0A%0AThank you!`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
        closeModal();
    };

    return (
        <AnimatePresence>
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                    {/* Fondo oscuro (Backdrop) */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeModal}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Contenido del Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[450px]"
                    >
                        {/* Lado Izquierdo: Información y Marca */}
                        <div className="md:w-5/12 bg-gradient-to-br from-[#0173BC] via-[#0173BC] to-[#10b5c5] p-6 md:p-8 text-white flex flex-col justify-between">
                            <div>
                                <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                                    {t('book.title')}
                                </h2>
                                <p className="text-white/80 mb-6 text-base">
                                    {t('book.desc')}
                                </p>

                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm">{t('book.fast')}</h4>
                                            <p className="text-xs text-white/70">{t('book.fast_desc')}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
                                            <CheckCircle2 className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm">{t('book.expert')}</h4>
                                            <p className="text-xs text-white/70">{t('book.expert_desc')}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-white/20">
                                <div className="flex items-center gap-2 text-[10px] text-white/60 uppercase tracking-wider font-semibold">
                                    <ShieldCheck className="w-3.5 h-3.5" />
                                    <span>{t('book.privacy')}</span>
                                </div>
                            </div>
                        </div>

                        {/* Lado Derecho: Formulario */}
                        <div className="md:w-7/12 p-6 md:p-10 bg-white flex flex-col">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold text-gray-800">{t('book.complete')}</h3>
                                <button
                                    onClick={closeModal}
                                    className="p-1.5 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5 flex-1">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1.5 ml-1 uppercase">{t('book.dni_label')}</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <CreditCard className="h-4 w-4 text-gray-400 group-focus-within:text-[#0173BC] transition-colors" />
                                        </div>
                                        <input
                                            required
                                            type="text"
                                            name="dni"
                                            value={formData.dni}
                                            onChange={handleInputChange}
                                            placeholder={t('book.dni_placeholder')}
                                            className="block w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-[#0173BC] focus:border-transparent outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1.5 ml-1 uppercase">{t('book.name_label')}</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <User className="h-4 w-4 text-gray-400 group-focus-within:text-[#0173BC] transition-colors" />
                                        </div>
                                        <input
                                            required
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            placeholder={t('book.name_placeholder')}
                                            className="block w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-[#0173BC] focus:border-transparent outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1.5 ml-1 uppercase">{t('book.spec_label')}</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Stethoscope className="h-4 w-4 text-gray-400 group-focus-within:text-[#0173BC] transition-colors" />
                                        </div>
                                        <select
                                            required
                                            name="specialty"
                                            value={formData.specialty}
                                            onChange={handleInputChange}
                                            className="block w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-[#0173BC] focus:border-transparent outline-none transition-all appearance-none"
                                        >
                                            <option value="" disabled>{t('book.spec_placeholder')}</option>
                                            {specialtiesKeys.map((key) => (
                                                <option key={key} value={key}>{t(`spec.${key}`)}</option>
                                            ))}
                                        </select>
                                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 active:scale-95 text-sm"
                                    >
                                        <MessageSquare className="w-5 h-5" />
                                        {t('book.btn')}
                                    </button>
                                    <p className="center text-[10px] text-gray-400 mt-3 px-4 text-center">
                                        {t('book.redirect')}
                                    </p>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
