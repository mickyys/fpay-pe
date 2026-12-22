import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Calculator } from "@/components/Calculator";

export const metadata: Metadata = { title: "Calculadora de adelanto" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Sellers Falabella.com" title="Simula el adelanto de tus pagos">Calcula cuánto recibirías hoy sin esperar el plazo estándar.</PageHero>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6"><Calculator /></section>
    </>
  );
}
