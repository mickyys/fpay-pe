import Link from "@/components/SiteLink";
import Image from "next/image";
import { asset } from "@/lib/site";
import { ArrowRight, Wallet, Banknote, Zap, Mail, KeyRound, LogIn, MessageCircle, Monitor, Calculator, ReceiptText, Store } from "lucide-react";
import { Faq } from "@/components/Faq";
import { faqs, PORTAL_FORGOT, PORTAL_LOGIN, WHATSAPP } from "@/lib/site";

const benefits = [
  { icon: Wallet, title: "Revisa tus saldos", text: "Consulta en tiempo real cuánto tienes disponible y cuánto está pendiente de liquidación.", tone: "bg-blue-50 text-brand-dark" },
  { icon: Banknote, title: "Retira tus pagos", text: "Transfiere a tu cuenta bancaria el dinero de tus ventas en Falabella.com.", tone: "bg-green-soft text-green" },
  { icon: Zap, title: "Adelanta tus pagos", text: "Recibe antes el dinero de tus ventas sin esperar hasta 10 días.", tone: "bg-blue-50 text-brand-dark" },
];

const steps = [
  { icon: Mail, title: "Ingresa al portal", text: "Entra a “Recupera tu contraseña” desde la pantalla de ingreso." },
  { icon: KeyRound, title: "Usa el correo registrado", text: "Ingresa el correo del representante legal registrado en Falabella Seller Center." },
  { icon: LogIn, title: "Crea tu clave", text: "Sigue los pasos indicados y empieza a gestionar tus pagos." },
];

const eyebrow = "text-sm font-bold uppercase tracking-[0.14em] text-brand-dark";
const heading = "text-balance text-3xl font-extrabold leading-tight tracking-[-0.04em] text-navy sm:text-4xl";

export default function Home() {
  return (
    <>
      <section className="hero-bg border-b border-line bg-linear-to-br from-[#ecf5ff] via-[#f6faff] to-[#eff8ee]">
        <div className="mx-auto grid max-w-6xl items-center gap-9 px-5 py-11 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:py-[4.5rem]">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d2e5f7] bg-white px-3.5 py-2 text-sm font-bold text-brand-dark"><Store aria-hidden className="size-4" /> Para sellers de Falabella.com</span>
            <h1 className="mt-5 text-balance text-[clamp(2.375rem,5vw,3.85rem)] leading-[1.07] font-extrabold tracking-[-0.055em] text-navy">Tus ventas y tus pagos, <span className="text-brand-dark">en un solo lugar.</span></h1>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted sm:text-lg">Con Fpay puedes consultar tus saldos, retirar el dinero de tus ventas y adelantar pagos desde el mismo portal.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={PORTAL_LOGIN} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-5 font-bold text-white shadow-sm transition-colors hover:bg-brand-dark">Ingresar a mi portal <ArrowRight aria-hidden className="size-4" /></a>
              <a href={PORTAL_FORGOT} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#c9dbee] bg-white px-5 font-bold text-navy transition-colors hover:bg-blue-50"><KeyRound aria-hidden className="size-4 text-brand-dark" /> Crear mi contraseña</a>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] border border-white bg-white/75 p-2 shadow-[0_22px_55px_-29px_#0b2a6b66]">
            <div className="relative isolate flex aspect-[1.38] items-center justify-center overflow-hidden rounded-[1.55rem] bg-green-soft">
              <Monitor aria-hidden className="size-20 text-green" />
              <Image src={asset("/img/VitrinaDesk-Fpay_PE.png")} alt="" fill preload unoptimized className="object-cover object-right" />
            </div>
            <figcaption className="absolute top-5 left-5 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-navy shadow-sm sm:top-6 sm:left-6"><span aria-hidden className="size-2 rounded-full bg-green-bright" /> Vista del portal Fpay</figcaption>
          </figure>
        </div>
      </section>

      <section id="beneficios" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-6 sm:py-20">
        <div className="text-center">
          <p className={eyebrow}>Beneficios</p>
          <h2 className={`mt-3 ${heading}`}>¿Qué puedes hacer con Fpay?</h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-5">
          {benefits.map(({ icon: Icon, title, text, tone }) => (
            <article key={title} className="rounded-3xl border border-line bg-white p-6 shadow-[0_6px_20px_-14px_#0b2a6b50] sm:p-7">
              <span className={`inline-flex size-12 items-center justify-center rounded-2xl ${tone}`}><Icon aria-hidden className="size-6" /></span>
              <h3 className="mt-5 text-xl font-extrabold tracking-tight text-navy">{title}</h3>
              <p className="mt-2 text-pretty leading-relaxed text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-9 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <p className={eyebrow}>Primer ingreso</p>
            <h2 className={`mt-3 ${heading}`}>Crea tu contraseña en 3 pasos</h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted">Tu cuenta Fpay se crea automáticamente cuando te registras como seller en Falabella.com. Solo necesitas configurar tu contraseña.</p>
            <a href={PORTAL_FORGOT} className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-brand-dark underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current">Crear contraseña <ArrowRight aria-hidden className="size-4" /></a>
          </div>
          <ol className="divide-y divide-line rounded-3xl border border-line bg-white px-5 sm:px-6">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex items-start gap-4 py-5">
                <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-extrabold text-brand-dark">0{i + 1}</span>
                <div className="min-w-0 flex-1"><h3 className="font-extrabold text-navy">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{text}</p></div>
                <Icon aria-hidden className="mt-2 hidden size-5 shrink-0 text-brand-dark sm:block" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
        <p className={eyebrow}>Herramientas</p>
        <h2 className={`mt-3 ${heading}`}>Planifica tus pagos</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-navy p-6 text-white sm:p-8">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/15"><ReceiptText aria-hidden className="size-6" /></span>
            <h3 className="mt-5 text-2xl font-extrabold">Consulta tasas y plazos</h3>
            <p className="mt-2 max-w-sm leading-relaxed text-blue-100">Recibir los pagos de tus ventas en tu cuenta Fpay no tiene costo.</p>
            <Link href="/tasas" className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold underline underline-offset-4 focus-visible:outline-white">Ver tasas y plazos <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
          <div className="rounded-3xl bg-green-soft p-6 sm:p-8">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white text-green"><Calculator aria-hidden className="size-6" /></span>
            <h3 className="mt-5 text-2xl font-extrabold text-navy">Simula un adelanto</h3>
            <p className="mt-2 max-w-sm leading-relaxed text-muted">Calcula cuánto podrías recibir hoy al adelantar los pagos de tus ventas.</p>
            <Link href="/calculadora" className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-green underline underline-offset-4">Ir a la calculadora <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl items-start gap-7 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className={eyebrow}>Centro de ayuda</p>
            <h2 className={`mt-3 ${heading}`}>Preguntas frecuentes</h2>
            <p className="mt-3 text-muted">Encuentra respuestas sobre tu cuenta, tus pagos y cómo empezar a usar Fpay.</p>
            <div className="mt-4 flex flex-wrap gap-x-5">
              <Link href="/comercios/preguntas-frecuentes" className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-dark underline underline-offset-4">Ver todas las preguntas <ArrowRight aria-hidden className="size-4" /></Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-bold text-green underline decoration-transparent underline-offset-4 hover:decoration-current"><MessageCircle aria-hidden className="size-4" /> Consultar por WhatsApp</a>
            </div>
          </div>
          <Faq items={faqs.slice(0, 4)} />
        </div>
      </section>
    </>
  );
}
