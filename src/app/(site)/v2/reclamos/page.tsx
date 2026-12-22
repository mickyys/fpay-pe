import type { Metadata } from "next";
import { BookOpen, Building2 } from "lucide-react";
import { PageHeroV2 } from "@/components/PageHeroV2";
import { ClaimsForm } from "@/components/ClaimsForm";

export const metadata: Metadata = { title: "Libro de reclamaciones" };

export default function Page() {
  return (
    <>
      <PageHeroV2 eyebrow="Libro de reclamaciones" title="Libro de reclamaciones" icon={BookOpen}>Registra tu reclamo o queja. Lo atenderemos conforme a la normativa vigente.</PageHeroV2>
      <div className="mx-auto grid max-w-6xl items-start gap-6 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_320px]">
        <section aria-label="Formulario" className="order-2 min-w-0 lg:order-1 [&>form]:rounded-[5px] [&>form]:p-6 sm:[&>form]:p-9"><ClaimsForm /></section>
        <aside className="order-1 rounded-[5px] bg-white p-6 shadow-[1px_1px_5px_rgba(0,0,0,0.08)] lg:sticky lg:top-24 lg:order-2">
          <span aria-hidden className="inline-flex size-11 items-center justify-center rounded-full bg-green-soft text-brand-dark"><Building2 className="size-5" /></span>
          <h2 className="mt-4 text-lg font-bold text-navy">Proveedor del servicio</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">Digital Payments Perú S.A.C.<br />RUC 20605857605<br />Av. Paseo de la República 3220, San Isidro, Lima, Perú.</p>
        </aside>
      </div>
    </>
  );
}
