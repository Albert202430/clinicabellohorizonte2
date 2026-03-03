'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useBooking } from './BookingContext';
import { useLanguage } from './LanguageContext';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const { openModal } = useBooking();
    const { language, setLanguage, t } = useLanguage();

    const navigation = [
        { name: t('nav.home'), href: '/' },
        { name: t('nav.about'), href: '/nosotros' },
        { name: t('nav.doctors'), href: '/medicos' },
        { name: t('nav.services'), href: '/servicios' },
        { name: t('nav.blog'), href: '/blog' },
        { name: t('nav.contact'), href: '/contacto' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isContactPage = pathname === '/contacto';

    return (
        <header
            className={`fixed top-0 w-full z-[150] transition-all duration-300 ${(isScrolled || isContactPage) ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
                }`}
        >
            {/* Gradiente sutil para legibilidad en el top cuando es transparente */}
            {!isScrolled && !isContactPage && (
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent pointer-events-none -z-10 h-24"></div>
            )}
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 lg:px-8 w-full" aria-label="Global">
                <div className="flex lg:flex-1 min-w-0">
                    <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-3 group">
                        <span className="sr-only">Clínica Bello Horizonte</span>

                        {/* CONTENEDOR DEL LOGO */}
                        <div className="relative h-12 w-12 flex-shrink-0">
                            <Image
                                src="/images/logoclinica.png" // 2. Asegúrate de que tu imagen esté en /public/logo.png
                                alt="Logo Clínica Bello Horizonte"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>

                        <div className="hidden sm:flex flex-col">
                            <span className={`font-bold text-xl uppercase tracking-tight leading-none transition-colors ${(isScrolled || isContactPage) ? 'text-[#0173BC]' : 'text-white'
                                }`}>
                                {t('header.clinic')}
                            </span>
                            <span className={`font-medium text-sm leading-tight transition-colors ${(isScrolled || isContactPage) ? 'text-[#10b5c5]' : 'text-white/90'
                                } ${!isScrolled && !isContactPage ? 'drop-shadow-md' : ''}`}>
                                {t('header.bello_horizonte')}
                            </span>
                        </div>
                    </Link>
                </div>

                {/* --- Resto del menú (Desktop) --- */}
                <div className="flex lg:hidden">
                    <button
                        type="button"
                        className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 transition-colors ${(isScrolled || isContactPage) ? 'text-[#0173BC]' : 'text-white drop-shadow-md'
                            }`}
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <span className="sr-only">Abrir menú principal</span>
                        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </button>
                </div>

                <div className="hidden lg:flex lg:gap-x-8 items-center">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`text-sm tracking-wide font-semibold leading-6 transition-all duration-300 relative group ${(isScrolled || isContactPage)
                                    ? (isActive ? 'text-[#0173BC]' : 'text-gray-700 hover:text-[#10b5c5]')
                                    : (isActive ? 'text-white drop-shadow-md' : 'text-white/80 hover:text-white drop-shadow-sm')
                                    }`}
                            >
                                {item.name}
                                <span className={`absolute -bottom-1 left-0 w-full h-0.5 transform origin-left transition-transform duration-300 ${(isScrolled || isContactPage) ? 'bg-[#10b5c5]' : 'bg-white'
                                    } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                            </Link>
                        )
                    })}
                </div>

                <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center gap-6">
                    {/* Botón de Idioma */}
                    <button
                        onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 font-bold text-xs uppercase tracking-widest ${(isScrolled || isContactPage)
                            ? 'border-[#0173BC]/20 text-[#0173BC] hover:bg-[#0173BC]/5'
                            : 'border-white/30 text-white hover:bg-white/10'
                            }`}
                    >
                        <span className={language === 'es' ? 'opacity-100' : 'opacity-40'}>ES</span>
                        <span className="w-[1px] h-3 bg-current opacity-30"></span>
                        <span className={language === 'en' ? 'opacity-100' : 'opacity-40'}>EN</span>
                    </button>

                    <button
                        onClick={openModal}
                        className={`rounded-full px-6 py-2.5 text-sm font-semibold shadow-md transition-all duration-300 ease-in-out transform hover:-translate-y-0.5 ${(isScrolled || isContactPage)
                            ? 'bg-[#0173BC] text-white hover:bg-[#10b5c5] hover:shadow-lg'
                            : 'bg-white text-[#0173BC] hover:bg-gray-100 hover:shadow-lg'
                            }`}
                    >
                        {t('nav.book')}
                    </button>
                </div>
            </nav>

            {/* --- Menú móvil --- */}
            {mobileMenuOpen && (
                <div className="lg:hidden" role="dialog" aria-modal="true" style={{ zIndex: 9999 }}>
                    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
                    <div className="fixed inset-y-0 right-0 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm shadow-2xl animate-in slide-in-from-right transition-transform">
                        <div className="flex items-center justify-between">
                            <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                                <div className="relative h-10 w-10">
                                    <Image src="/images/logoclinica.png" alt="Logo" fill className="object-contain" />
                                </div>
                                <div className="flex flex-col ml-1">
                                    <span className="font-bold text-lg text-[#0173BC] leading-tight">{t('header.clinic')}</span>
                                    <span className="font-medium text-xs text-[#10b5c5] leading-tight">{t('header.bello_horizonte')}</span>
                                </div>
                            </Link>
                            <button onClick={() => setMobileMenuOpen(false)} className="-m-2.5 rounded-md p-2.5 text-gray-700">
                                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="mt-8 flow-root">
                            <div className="space-y-2 py-6">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`-mx-3 block rounded-lg px-3 py-3 text-base font-semibold leading-7 ${pathname === item.href ? 'text-[#0173BC] bg-blue-50/50' : 'text-gray-900'
                                            } hover:bg-gray-50`}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                                <button
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        openModal();
                                    }}
                                    className="mt-4 block w-full rounded-xl py-3.5 text-base font-semibold text-white bg-gradient-to-r from-[#0173BC] to-[#10b5c5] text-center shadow-md"
                                >
                                    {t('nav.book')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}