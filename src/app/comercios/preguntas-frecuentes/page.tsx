import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { faqs, MERCHANT_FORM, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = { title: "Preguntas frecuentes" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Comercios" title="Preguntas frecuentes" />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Faq items={faqs} />
        <div className="mt-8 rounded-2xl bg-green-soft p-6">
          <h2 className="font-bold text-navy">¿Necesitas más ayuda?</h2>
          <p className="mt-1 text-muted">Contacta al equipo Fpay por el formulario de comercios o por WhatsApp.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={MERCHANT_FORM} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-xl bg-brand px-5 font-semibold text-white hover:bg-brand-dark">Formulario de comercios</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-green px-5 font-semibold text-green"><MessageCircle aria-hidden className="size-4" /> WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
