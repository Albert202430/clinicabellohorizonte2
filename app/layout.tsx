import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppChat from "@/components/WhatsAppChat";
import { BookingProvider } from "@/components/BookingContext";
import BookingModal from "@/components/BookingModal";
import GlobalLoader from "@/components/GlobalLoader";

//fuente Montserrat
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Clínica Bello Horizonte",
  description: "Clínica Bello Horizonte - Tu salud es nuestra prioridad",
};

import { LanguageProvider } from "@/components/LanguageContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${montserrat.variable} ${montserrat.className} antialiased`} >
        <LanguageProvider>
          <GlobalLoader />
          <BookingProvider>
            <Header />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
            <WhatsAppChat />
            <BookingModal />
          </BookingProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
