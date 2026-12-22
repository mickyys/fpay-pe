import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "../globals.css";

const lato = Lato({ variable: "--font-lato", subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = { title: "Pago · Checkout v2" };

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${lato.variable} h-full antialiased`}>
      <body className="min-h-full bg-ck-bg font-[family-name:var(--font-lato)] text-ck-ink">{children}</body>
    </html>
  );
}
