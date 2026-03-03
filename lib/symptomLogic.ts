// lib/symptomLogic.ts

export type SymptomMapping = {
    keywords: string[];
    enKeywords: string[];
    specialty: string;
    enSpecialty: string;
    advice: string;
    enAdvice: string;
};

export const symptomMappings: SymptomMapping[] = [
    {
        keywords: ["estomago", "panza", "gastritis", "diarrea", "vomito", "nauseas", "dolor de estomago", "acidez"],
        enKeywords: ["stomach", "belly", "gastritis", "diarrhea", "vomit", "nausea", "stomach ache", "heartburn"],
        specialty: "Gastroenterología",
        enSpecialty: "Gastroenterology",
        advice: "Basado en tus síntomas, podrías presentar un cuadro de Gastritis, Reflujo o Infección estomacal. Te recomendamos una cita en Gastroenterología.",
        enAdvice: "Based on your symptoms, you might have Gastritis, Reflux, or a stomach infection. We recommend an appointment in Gastroenterology."
    },
    {
        keywords: ["embarazo", "regla", "periodo", "gineco", "mujer", "utero", "ovarios", "ecografia ginecologica"],
        enKeywords: ["pregnancy", "period", "gyneco", "woman", "uterus", "ovaries", "gynecological ultrasound"],
        specialty: "Ginecología",
        enSpecialty: "Gynecology",
        advice: "Podría tratarse de un control ginecológico, desbalance hormonal o chequeo preventivo. Nuestra área de Ginecología es la indicada.",
        enAdvice: "It could be a gynecological check-up, hormonal imbalance, or preventive screening. Our Gynecology area is the right one."
    },
    {
        keywords: ["corazon", "pecho", "presion", "taquicardia", "latidos", "palpitaciones"],
        enKeywords: ["heart", "chest", "pressure", "tachycardia", "heartbeat", "palpitations"],
        specialty: "Cardiología",
        enSpecialty: "Cardiology",
        advice: "Estos síntomas sugieren posibles problemas de Presión Arterial o Arritmia. Debes ser revisado por un Cardiólogo con urgencia.",
        enAdvice: "These symptoms suggest possible Blood Pressure or Arrhythmia issues. You must be checked by a Cardiologist urgently."
    },
    {
        keywords: ["muela", "diente", "encina", "boca", "caries", "ortodoncia", "dentista"],
        enKeywords: ["tooth", "teeth", "gum", "mouth", "cavity", "orthodontics", "dentist"],
        specialty: "Odontología",
        enSpecialty: "Dentistry",
        advice: "Podrías tener Caries, Gingivitis o sensibilidad dental. Agenda una cita con nuestros especialistas en Odontología.",
        enAdvice: "You might have cavities, gingivitis, or tooth sensitivity. Schedule an appointment with our Dentistry specialists."
    },
    {
        keywords: ["niño", "bebe", "hijo", "vacuna", "pediatra"],
        enKeywords: ["child", "baby", "son", "daughter", "vaccine", "pediatrician"],
        specialty: "Pediatría",
        enSpecialty: "Pediatrics",
        advice: "Recomendamos un Control de Crecimiento o chequeo por síntomas virales comunes en niños a través de Pediatría.",
        enAdvice: "We recommend a growth check or a check-up for common viral symptoms in children through Pediatrics."
    },
    {
        keywords: ["tos", "gripe", "fiebre", "malestar", "cuerpo cortado", "resfriado", "garganta"],
        enKeywords: ["cough", "flu", "fever", "discomfort", "cold", "throat", "sore"],
        specialty: "Medicina General",
        enSpecialty: "General Medicine",
        advice: "Podría ser un cuadro de Gripe, Faringitis o Infección Viral. Un Médico General puede darte el diagnóstico exacto.",
        enAdvice: "It could be flu, pharyngitis, or a viral infection. A General Physician can give you an exact diagnosis."
    }
];

export function analyzeSymptoms(text: string, lang: 'es' | 'en' = 'es') {
    const lowerText = text.toLowerCase();
    for (const mapping of symptomMappings) {
        const keywords = lang === 'es' ? mapping.keywords : mapping.enKeywords;
        if (keywords.some(keyword => lowerText.includes(keyword))) {
            return {
                specialty: lang === 'es' ? mapping.specialty : mapping.enSpecialty,
                advice: lang === 'es' ? mapping.advice : mapping.enAdvice
            };
        }
    }
    return null;
}

export type IntentMapping = {
    keywords: string[];
    enKeywords: string[];
    response: string;
    enResponse: string;
    isGreeting?: boolean;
    isFarewell?: boolean;
};

export const intentMappings: IntentMapping[] = [
    {
        keywords: ["hola", "buenas", "buenos dias", "buenas tardes", "buenas noches", "saludos"],
        enKeywords: ["hello", "hi", "good morning", "good afternoon", "good evening", "greetings"],
        response: "¡Hola! 👋 Soy el asistente virtual inteligente de la Clínica Bello Horizonte. Puedo ayudarte a agendar una cita, decirte nuestras especialidades, médicos, horarios o ubicación. ¿En qué te puedo ayudar hoy?",
        enResponse: "Hello! 👋 I am the intelligent virtual assistant at Bello Horizonte Clinic. I can help you book an appointment, tell you our specialties, doctors, hours, or location. How can I help you today?",
        isGreeting: true
    },
    {
        keywords: ["donde", "ubicacion", "direccion", "llegar", "sitio", "lugar", "encuentran", "ubican"],
        enKeywords: ["where", "location", "address", "get there", "place", "found", "located"],
        response: "📍 Estamos ubicados en Mz B lote 01 - 3ra. etapa urb. Bello Horizonte - Piura. ¡Te esperamos!",
        enResponse: "📍 We are located at Mz B lote 01 - 3rd stage urb. Bello Horizonte - Piura. We look forward to seeing you!"
    },
    {
        keywords: ["horario", "hora", "abren", "cierran", "atencion", "horarios"],
        enKeywords: ["hours", "time", "open", "close", "attention"],
        response: "🕒 Nuestra área de *Emergencia, Hospitalización, Laboratorio, Farmacia e Imagenología* atiende las 24 horas, todos los días.\n\nLas consultas ambulatorias (especialidades) dependen del horario de cada médico. ¿Deseas agendar una cita?",
        enResponse: "🕒 Our *Emergency, Hospitalization, Laboratory, Pharmacy, and Imaging* areas are open 24/7.\n\nOutpatient consultations (specialties) depend on each doctor's schedule. Would you like to book an appointment?"
    },
    {
        keywords: ["telefono", "celular", "llamar", "numero", "contacto", "telefonos"],
        enKeywords: ["phone", "cell", "call", "number", "contact"],
        response: "📞 Puedes comunicarte con nosotros llamando al (073) 304856 o al celular 947 052 846.",
        enResponse: "📞 You can reach us by calling (073) 304856 or on cell phone 947 052 846."
    },
    {
        keywords: ["gracias", "muchas gracias", "ok", "vale", "perfecto", "listo", "adios", "chau", "hasta luego", "nos vemos"],
        enKeywords: ["thanks", "thank you", "ok", "okay", "perfect", "done", "bye", "goodbye", "see you", "cya"],
        response: "¡De nada! Ha sido un placer conversar contigo. Si necesitas algo más, aquí estaré. ¡Que tengas un excelente día, cuidamos tu salud! 💙",
        enResponse: "You're welcome! It's been a pleasure chatting with you. If you need anything else, I'll be here. Have a great day, we care for your health! 💙",
        isFarewell: true
    },
    {
        keywords: ["cita", "agendar", "reserva", "reservar", "consulta", "sacar", "turno", "citas"],
        enKeywords: ["appointment", "book", "reserve", "consultation", "get", "shift", "appointments"],
        response: "¡Claro! Con gusto te ayudaré a agendar tu cita 📅. \n\nPor favor, dime para qué **especialidad** buscas o descríbeme tus **síntomas** para sugerirte el especialista adecuado.",
        enResponse: "Sure! I'd be happy to help you book your appointment 📅. \n\nPlease tell me which **specialty** you are looking for or describe your **symptoms** so I can suggest the right specialist."
    },
    {
        keywords: ["quien eres", "eres humano", "bot", "inteligencia", "ia", "asistente", "quien habla"],
        enKeywords: ["who are you", "are you human", "bot", "intelligence", "ai", "assistant", "who is speaking"],
        response: "Soy un asistente virtual con inteligencia de reglas, diseñado especialmente para ayudarte a resolver tus dudas sobre la Clínica Bello Horizonte y facilitar tu agendamiento de citas de forma rápida y sencilla. 😊",
        enResponse: "I am a rule-based intelligent virtual assistant, specially designed to help you resolve your questions about Bello Horizonte Clinic and make your appointment booking quick and easy. 😊"
    },
    {
        keywords: ["precio", "costo", "cuanto cuesta", "precios", "tarifas", "cobran"],
        enKeywords: ["price", "cost", "how much", "prices", "rates", "charge"],
        response: "💳 Los costos varían dependiendo de la especialidad médica, el estudio a realizar o si cuentas con algún seguro afiliado. ¿A qué especialidad o servicio deseas acudir para ayudarte mejor?",
        enResponse: "💳 Costs vary depending on the medical specialty, the study to be performed, or if you have any affiliated insurance. Which specialty or service do you want to visit so I can help you better?"
    }
];

export function analyzeIntent(text: string, lang: 'es' | 'en' = 'es') {
    const lowerText = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (const mapping of intentMappings) {
        const keywords = lang === 'es' ? mapping.keywords : mapping.enKeywords;

        // Se usa regex con límites de palabra para evitar emparejamientos accidentales (ej. 'hora' dentro de 'ahora')
        if (keywords.some(keyword => new RegExp(`\\b${keyword.normalize("NFD").replace(/[\u0300-\u036f]/g, "")}\\b`, 'i').test(lowerText))) {
            return {
                response: lang === 'es' ? mapping.response : mapping.enResponse,
                isGreeting: mapping.isGreeting,
                isFarewell: mapping.isFarewell
            };
        }
    }
    return null;
}
