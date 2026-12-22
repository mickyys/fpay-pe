import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lato } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ThemeScope } from "@/components/ThemeScope";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const lato = Lato({ variable: "--font-lato", subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Fpay Perú · Portal para sellers de Falabella.com", template: "%s · Fpay Perú" },
  description: "Administra tus ventas de falabella.com, retira tus pagos y adelanta tus saldos desde el portal Fpay.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${jakarta.variable} ${lato.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ThemeScope>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Saltar al contenido</a>
        <Header />
        <main id="contenido" className="flex-1">{children}</main>
        <Footer />
        </ThemeScope>
      </body>
    </html>
  );
}
