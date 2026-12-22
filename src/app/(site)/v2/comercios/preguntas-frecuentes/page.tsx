import type { Metadata } from "next";
import { ArrowUpRight, CircleHelp, FileText, MessageCircle } from "lucide-react";
import { PageHeroV2 } from "@/components/PageHeroV2";
import { FaqDirectory } from "@/app/(site)/comercios/preguntas-frecuentes/FaqDirectory";
import { faqs, MERCHANT_FORM, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = { title: "Preguntas frecuentes" };

const supportLinks = [
  { icon: MessageCircle, label: "Escríbenos por WhatsApp", href: WHATSAPP, style: "border-green-soft bg-green-soft text-green hover:border-green" },
  { icon: FileText, label: "Formulario de comercios", href: MERCHANT_FORM, style: "border-line bg-white text-brand-dark hover:border-brand-dark" },
];

export default function Page() {
  return (
    <>
      <PageHeroV2 eyebrow="Preguntas frecuentes" title="Preguntas frecuentes" icon={CircleHelp}>Encuentra respuestas sobre tu cuenta, tus pagos y cómo empezar a usar el portal Fpay.</PageHeroV2>
      <div>
        <div className="mx-auto max-w-6xl px-5 pt-8 pb-14 sm:px-6 sm:pt-12 sm:pb-20">
          <FaqDirectory items={faqs} support={
            <aside className="rounded-2xl border border-line bg-white p-5" aria-labelledby="faq-soporte">
              <MessageCircle aria-hidden className="mb-3 size-6 text-green" />
              <h2 id="faq-soporte" className="text-lg font-extrabold tracking-tight text-navy">¿Necesitas más ayuda?</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">Si no encuentras tu respuesta, contacta al equipo Fpay.</p>
              <div className="mt-4 grid gap-2">
                {supportLinks.map(({ icon: Icon, label, href, style }) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={`flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition-colors ${style}`}>
                    <Icon aria-hidden className="size-4 shrink-0" /><span className="flex-1">{label}</span><ArrowUpRight aria-hidden className="size-4 shrink-0" />
                  </a>
                ))}
              </div>
            </aside>
          } />
        </div>
      </div>
    </>
  );
}
