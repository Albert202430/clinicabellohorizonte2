"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, User, ChevronRight, HelpCircle } from "lucide-react";
import { analyzeSymptoms, analyzeIntent, SymptomMapping } from "@/lib/symptomLogic";
import { useLanguage } from "./LanguageContext";

type Message = {
    id: string;
    text: string;
    sender: "bot" | "user";
    timestamp: Date;
};

export default function WhatsAppChat() {
    const { t, language } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);


    useEffect(() => {
        setMessages([
            {
                id: "initial-1",
                text: t('chat.initial'),
                sender: "bot",
                timestamp: new Date(),
            },
        ]);
    }, [language]);

    const [inputValue, setInputValue] = useState("");
    const [step, setStep] = useState<"specialty_1" | "specialty_2" | "personal_data" | "finish">("specialty_1");
    const [loading, setLoading] = useState(false);
    const [userData, setUserData] = useState<{ dni: string, nombreCompleto: string } | null>(null);
    const [detectedSpecialties, setDetectedSpecialties] = useState<string[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    const WHATSAPP_NUMBER = "+51947052846";

    useEffect(() => {
        if (scrollRef.current) {
            if (messages.length <= 1) {
                scrollRef.current.scrollTop = 0;
            } else {
                scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
            }
        }
    }, [messages, isOpen]);

    const addMessage = (text: string, sender: "bot" | "user") => {
        setMessages((prev) => [
            ...prev,
            {
                id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                text,
                sender,
                timestamp: new Date()
            },
        ]);
    };

    const hospitalSpecialties = [
        "Anestesiología", "Cardiología", "Cirugía de Cabeza y Cuello", "Cirugía General",
        "Cirugía General y Laparoscopia", "Cirugía Oncológica", "Cirugía Tóraxica y Cardiovascular",
        "Dermatología", "Endocrinología", "Gastroenterología", "Ginecología y Obstetricia",
        "Hematología", "Infectología", "Medicina Física y Rehabilitación", "Medicina General",
        "Medicina Intensiva", "Medicina Interna", "Nefrología", "Neumología", "Neurocirugía",
        "Neurología", "Nutrición", "Odontología", "Oftalmología", "Oncología Médica",
        "Pediatría", "Psicología", "Radiología", "Reumatología", "Traumatología", "Urología"
    ];

    const removeAccents = (str: string) => {
        return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    };

    const handleSend = async () => {
        if (!inputValue.trim()) return;

        const userText = inputValue.trim();
        const userTextClean = removeAccents(userText);
        addMessage(userText, "user");
        setInputValue("");

        if (step === "specialty_1" || step === "specialty_2") {
            setLoading(true);
            setTimeout(() => {
                const isAskingSpecialties = userTextClean.includes('especialidad');
                const matchedSpecialty = hospitalSpecialties.find(s => userTextClean.includes(removeAccents(s)));
                const intent = analyzeIntent(userText, language);

                let currentSpec: string | null = null;

                if (matchedSpecialty) {
                    currentSpec = matchedSpecialty;
                } else if (!isNaN(Number(userTextClean))) {
                    const num = parseInt(userTextClean);
                    if (num >= 1 && num <= hospitalSpecialties.length) {
                        currentSpec = hospitalSpecialties[num - 1];
                    }
                } else {
                    const analysis = analyzeSymptoms(userText, language);
                    if (analysis) {
                        currentSpec = analysis.specialty;
                    }
                }

                if (isAskingSpecialties && !matchedSpecialty) {
                    const listText = language === 'es'
                        ? `Contamos con las siguientes especialidades:\n\n${hospitalSpecialties.join(", ")}\n\nSelecciona una escribiendo su número o el nombre de la especialidad.`
                        : `We offer the following specialties:\n\n${hospitalSpecialties.join(", ")}\n\nPlease select one.`;
                    addMessage(listText, "bot");
                } else if (step === "specialty_2" && (userTextClean === "no" || userTextClean.includes("gracias") || userTextClean.includes("ninguna"))) {
                    addMessage(t('chat.ask_data'), "bot");
                    setStep("personal_data");
                } else if (currentSpec) {
                    const newSpecs = [...detectedSpecialties, currentSpec];
                    setDetectedSpecialties(newSpecs);

                    if (step === "specialty_1") {
                        addMessage(t('chat.spec_selected').replace('{spec}', currentSpec), "bot");
                        setStep("specialty_2");
                    } else {
                        addMessage(t('chat.ask_data'), "bot");
                        setStep("personal_data");
                    }
                } else if (intent) {
                    addMessage(intent.response, "bot");
                } else {
                    const fallbackText = language === 'es'
                        ? "Por favor, selecciona un número del 1 al 31 o escribe la especialidad que necesitas buscar."
                        : "Please select a number from 1 to 31 or write the specialty you need.";
                    addMessage(fallbackText, "bot");
                }
                setLoading(false);
            }, 1000);
        } else if (step === "personal_data") {
            const hasNumbers = /\d/.test(userText);

            setUserData({
                dni: hasNumbers ? userText.match(/\d{8,12}/)?.[0] || 'DNI Incluido' : 'No especificado',
                nombreCompleto: userText
            });

            const joinedSpecs = detectedSpecialties.join(" y ");
            addMessage(t('chat.final_confirm').replace('{spec}', joinedSpecs || t('chat.clinic')), "bot");
            setStep("finish");
        }
    };

    const handleWhatsAppRedirect = () => {
        const specs = detectedSpecialties.length > 0 ? detectedSpecialties.join(', ') : "General";
        const message = language === 'es'
            ? `Hola Clínica Bello Horizonte, deseo agendar una cita.%0A%0A*Datos del Paciente:*%0A- DNI: ${userData?.dni !== 'No especificado' ? userData?.dni : 'Adjunto en el nombre'}%0A- Nombre Completo: ${userData?.nombreCompleto}%0A- Especialidad(es): ${specs}%0A%0A¡Muchas gracias!`
            : `Hello Bello Horizonte Clinic, I would like to book an appointment.%0A%0A*Patient Data:*%0A- ID: ${userData?.dni !== 'No especificado' ? userData?.dni : 'Attached below'}%0A- Full Name: ${userData?.nombreCompleto}%0A- Specialty(ies): ${specs}%0A%0AThank you!`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}?text=${message}`, "_blank");
    };

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20, transformOrigin: "bottom right" }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="w-[350px] md:w-[400px] h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-4 border border-gray-100"
                    >
                        {/* Header del Chat */}
                        <div className="bg-gradient-to-r from-[#0173BC] to-[#10b5c5] p-4 text-white flex items-center justify-between shadow-lg">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                                    <MessageCircle size={22} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm">{t('chat.assistant')}</h3>
                                    <div className="flex items-center gap-1.5 text-[10px] opacity-80">
                                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                        {t('chat.online')}
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Cuerpo del Chat */}
                        <div
                            ref={scrollRef}
                            className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 scroll-smooth"
                        >
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm whitespace-pre-wrap ${msg.sender === "user"
                                            ? "bg-[#0173BC] text-white rounded-tr-none"
                                            : "bg-white text-gray-700 border border-gray-100 rounded-tl-none"
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </motion.div>
                            ))}
                            {loading && (
                                <div className="flex justify-start">
                                    <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" />
                                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-75" />
                                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-150" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* / Acciones */}
                        <div className="p-4 bg-white border-t border-gray-100">
                            {step !== "finish" ? (
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        onKeyPress={(e) => e.key === "Enter" && handleSend()}
                                        placeholder={
                                            step === "specialty_1" || step === "specialty_2" ? t('chat.placeholder') :
                                                t('chat.placeholder_name')
                                        }
                                        className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#10b5c5] transition-all"
                                    />
                                    <button
                                        onClick={handleSend}
                                        disabled={loading}
                                        className="p-2 bg-[#0173BC] text-white rounded-xl hover:bg-[#005a94] transition-all disabled:opacity-50"
                                    >
                                        <Send size={18} />
                                    </button>
                                </div>
                            ) : (
                                <motion.button
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    onClick={handleWhatsAppRedirect}
                                    className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 rounded-xl hover:shadow-xl transition-all active:scale-95"
                                >
                                    <MessageCircle size={20} />
                                    {t('chat.send_wa')}
                                </motion.button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Botón Flotante */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="relative group bg-[#25D366] text-white p-4 rounded-full shadow-2xl transition-all duration-300 overflow-hidden"
            >
                <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full" />
                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                    alt="WhatsApp Logo"
                    className="w-8 h-8 relative z-10"
                />
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 border-2 border-white rounded-full flex items-center justify-center text-[10px] font-bold">
                        1
                    </span>
                )}
            </motion.button>
        </div>
    );
}
