'use client';

import ContactSection from '@/components/ContactSection';
import { useLanguage } from '@/components/LanguageContext';

export default function ContactoPage() {
    const { t } = useLanguage();

    return (
        <main className="min-h-screen bg-gray-50 pt-24 md:pt-32">
            {/* Contenido de la página */}
            <ContactSection />

            {/* Additional FAQ or Map info */}
            <section className="py-16 bg-gray-50 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center p-6 bg-white rounded-3xl shadow-sm border border-gray-100">
                            <h4 className="font-bold text-gray-900 mb-2 underline decoration-[#10b5c5] decoration-2 underline-offset-4">{t('cont.eme_title')}</h4>
                            <p className="text-gray-600">{t('cont.eme_desc')}</p>
                        </div>
                        <div className="text-center p-6 bg-white rounded-3xl shadow-sm border border-gray-100">
                            <h4 className="font-bold text-gray-900 mb-2 underline decoration-[#10b5c5] decoration-2 underline-offset-4">{t('cont.lab_title')}</h4>
                            <p className="text-gray-600">{t('cont.lab_desc')}</p>
                        </div>
                        <div className="text-center p-6 bg-white rounded-3xl shadow-sm border border-gray-100">
                            <h4 className="font-bold text-gray-900 mb-2 underline decoration-[#10b5c5] decoration-2 underline-offset-4">{t('cont.online_title')}</h4>
                            <p className="text-gray-600">{t('cont.online_desc')}</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
