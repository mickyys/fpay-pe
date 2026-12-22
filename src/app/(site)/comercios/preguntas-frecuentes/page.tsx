import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { ArrowUpRight, ChevronRight, CircleHelp, FileText, MessageCircle } from "lucide-react";
import { FaqDirectory } from "./FaqDirectory";
import { faqs, MERCHANT_FORM, WHATSAPP } from "@/lib/site";

export const metadata: Metadata = { title: "Preguntas frecuentes" };

const supportLinks = [
  { icon: MessageCircle, label: "Escríbenos por WhatsApp", href: WHATSAPP, style: "border-green-soft bg-green-soft text-green hover:border-green" },
  { icon: FileText, label: "Formulario de comercios", href: MERCHANT_FORM, style: "border-line bg-white text-brand-dark hover:border-brand-dark" },
];

export default function Page() {
  return (
    <>
      <section className="overflow-hidden bg-linear-to-br from-navy via-[#0c3479] to-[#005fa7] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pt-4 pb-12 sm:px-6 sm:pb-14 md:grid-cols-[1fr_16rem] lg:grid-cols-[1fr_20rem]">
          <div>
            <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-x-2 text-sm text-blue-100">
              <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-transparent underline-offset-4 hover:decoration-current focus-visible:outline-white">Inicio</Link>
              <ChevronRight aria-hidden className="size-4" />
              <span aria-current="page">Preguntas frecuentes</span>
            </nav>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-2 text-sm font-bold"><CircleHelp aria-hidden className="size-4 text-[#c2f0ad]" /> Centro de ayuda Fpay</p>
            <h1 className="mt-4 text-balance text-4xl leading-[1.1] font-extrabold tracking-[-0.05em] sm:text-5xl lg:text-6xl">Preguntas frecuentes</h1>
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-blue-100 sm:text-lg">Encuentra respuestas sobre tu cuenta, tus pagos y cómo empezar a usar el portal Fpay.</p>
          </div>
          <svg aria-hidden="true" className="mt-6 hidden h-auto w-full md:block" viewBox="0 0 320 220" fill="none">
            <circle cx="164" cy="108" r="82" stroke="#77BDFF" strokeOpacity=".45" />
            <circle cx="164" cy="108" r="103" stroke="#77BDFF" strokeOpacity=".25" strokeDasharray="4 8" />
            <rect x="94" y="54" width="152" height="104" rx="25" fill="#061E52" fillOpacity=".28" transform="translate(7 9)" />
            <path d="M112 50h114a22 22 0 0 1 22 22v53a22 22 0 0 1-22 22h-53l-30 24v-24h-31a22 22 0 0 1-22-22V72a22 22 0 0 1 22-22Z" fill="#fff" />
            <path d="M123 84h81m-81 20h59m-59 20h36" stroke="#0071CE" strokeOpacity=".27" strokeWidth="6" strokeLinecap="round" />
            <circle cx="217" cy="134" r="33" fill="#DAF5CC" stroke="#fff" strokeWidth="4" />
            <path d="M208 124a9 9 0 1 1 14 7c-3 2-5 4-5 7m0 9h.01" stroke="#247019" strokeWidth="4" strokeLinecap="round" />
            <path d="M71 49v18m-9-9h18m182 110v20m-10-10h20" stroke="#B9F1A8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="266" cy="57" r="4" fill="#A7D8FF" />
            <circle cx="70" cy="153" r="4" fill="#A7D8FF" />
          </svg>
        </div>
      </section>
      <div className="bg-surface">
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
