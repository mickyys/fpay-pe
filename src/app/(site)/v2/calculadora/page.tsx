import type { Metadata } from "next";
import { Calculator as CalcIcon } from "lucide-react";
import { PageHeroV2 } from "@/components/PageHeroV2";
import { Calculator } from "@/components/Calculator";

export const metadata: Metadata = { title: "Calculadora de adelanto" };

export default function Page() {
  return (
    <>
      <PageHeroV2 eyebrow="Calculadora" title="Simula el adelanto de tus pagos" icon={CalcIcon}>Calcula cuánto recibirías hoy sin esperar el plazo estándar.</PageHeroV2>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16"><Calculator /></section>
    </>
  );
}
