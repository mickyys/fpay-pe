import Image from "next/image";
import { asset } from "@/lib/site";
import Link from "@/components/SiteLink";
import { ArrowRight, Banknote, Calculator, Check, KeyRound, LogIn, Mail, MessageCircle, ReceiptText, ShieldCheck, Wallet, Zap } from "lucide-react";
import { Faq } from "@/components/Faq";
import { faqs, PORTAL_FORGOT, PORTAL_LOGIN, WHATSAPP } from "@/lib/site";

const benefits = [
  { icon: Wallet, title: "Revisa tus saldos", text: "Consulta en tiempo real cuánto tienes disponible y cuánto está pendiente de liquidación." },
  { icon: Banknote, title: "Retira tus pagos", text: "Transfiere a tu cuenta bancaria el dinero de tus ventas en Falabella.com." },
  { icon: Zap, title: "Adelanta tus pagos", text: "Recibe antes el dinero de tus ventas sin esperar hasta 10 días." },
];

const steps = [
  { icon: Mail, title: "Ingresa al portal", text: "Entra a “Recupera tu contraseña” desde la pantalla de ingreso." },
  { icon: KeyRound, title: "Usa el correo registrado", text: "Ingresa el correo del representante legal registrado en Falabella Seller Center." },
  { icon: LogIn, title: "Crea tu clave", text: "Sigue los pasos indicados y empieza a gestionar tus pagos." },
];

const stats = [
  { value: "S/ 0", label: "costo por recibir pagos de falabella.com" },
  { value: "6 días", label: "desde la entrega al cliente" },
  { value: "3 en 1", label: "saldos, retiros y adelantos" },
];

const eyebrow = "text-xs font-bold uppercase tracking-[0.16em] text-brand-dark";
const heading = "mt-3 text-balance text-3xl font-bold leading-tight text-navy sm:text-4xl";
const card = "rounded-[5px] bg-white shadow-[1px_1px_5px_rgba(0,0,0,0.08)]";
const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 text-[13px] font-bold uppercase tracking-[1px] transition-colors";

export default function HomeV2() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:py-24">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-green-soft px-3.5 py-1.5 text-sm font-bold text-brand-dark"><ShieldCheck aria-hidden className="size-4" /> Para sellers de Falabella.com</span>
            <h1 className="mt-6 text-balance text-[clamp(2.25rem,4.6vw,3.6rem)] leading-[1.08] font-bold text-navy">Tus ventas y tus pagos, <span className="text-brand-dark">en un solo lugar.</span></h1>
            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted">Consulta tus saldos, retira el dinero de tus ventas y adelanta pagos desde el mismo portal Fpay.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={PORTAL_LOGIN} className={`${btn} bg-brand text-white hover:bg-brand-dark`}>Ingresar a mi portal <ArrowRight aria-hidden className="size-4" /></a>
              <a href={PORTAL_FORGOT} className={`${btn} border border-brand bg-white text-brand-dark hover:bg-green-soft`}>Crear mi contraseña</a>
            </div>
            <ul className="mt-8 grid gap-2 text-sm text-muted">
              {["Sin costo por recibir tus pagos", "Disponibilidad en 6 días desde la entrega"].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="flex size-5 items-center justify-center rounded-full bg-brand text-white"><Check aria-hidden className="size-3" strokeWidth={3} /></span>{t}</li>
              ))}
            </ul>
          </div>
          <figure className="relative mx-auto w-full max-w-xl">
            <div aria-hidden className="absolute -inset-3 -z-10 rounded-[10px] bg-green-soft" />
            <div className="overflow-hidden rounded-[5px] border border-line bg-white shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]">
              <div aria-hidden className="flex items-center gap-1.5 border-b border-line bg-[#fcfcfc] px-4 py-3"><span className="size-2.5 rounded-full bg-[#d4d4d4]" /><span className="size-2.5 rounded-full bg-[#d4d4d4]" /><span className="size-2.5 rounded-full bg-[#d4d4d4]" /></div>
              <div className="relative aspect-[1.38] bg-surface">
                <Image src={asset("/img/VitrinaDesk-Fpay_PE.png")} alt="Vista del portal Fpay" fill preload unoptimized className="object-cover object-right" />
              </div>
            </div>
            <figcaption className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-[5px] bg-white px-4 py-3 shadow-[1px_1px_12px_rgba(0,0,0,0.16)] sm:left-[-1.5rem]">
              <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-brand text-white"><Wallet className="size-4" /></span>
              <span className="text-sm leading-tight"><span className="block font-bold text-navy">Saldo disponible</span><span className="text-muted">Actualizado en tiempo real</span></span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-label="Datos clave" className="mx-auto -mt-px max-w-6xl px-5 pt-14 sm:px-6">
        <dl className="grid gap-px overflow-hidden rounded-[5px] bg-line md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.value} className="bg-white px-6 py-6 text-center md:text-left">
              <dt className="text-3xl font-bold text-brand-dark">{s.value}</dt>
              <dd className="mt-1 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="beneficios" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-6 sm:py-20">
        <div className="max-w-xl"><p className={eyebrow}>Beneficios</p><h2 className={heading}>¿Qué puedes hacer con Fpay?</h2></div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }, i) => (
            <article key={title} className={`${card} group border-t-[3px] border-t-transparent p-7 transition-all duration-200 hover:-translate-y-1 hover:border-t-brand hover:shadow-[1px_8px_24px_rgba(0,0,0,0.12)]`}>
              <div className="flex items-center justify-between">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-green-soft text-brand-dark transition-colors group-hover:bg-brand group-hover:text-white"><Icon aria-hidden className="size-6" /></span>
                <span aria-hidden className="text-4xl font-bold text-line">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-navy">{title}</h3>
              <p className="mt-2 text-pretty leading-relaxed text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
          <div className="max-w-xl"><p className={eyebrow}>Primer ingreso</p><h2 className={heading}>Crea tu contraseña en 3 pasos</h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted">Tu cuenta Fpay se crea automáticamente cuando te registras como seller en Falabella.com. Solo necesitas configurar tu contraseña.</p></div>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative flex gap-4 md:flex-col md:items-center md:px-6 md:text-center">
                {i > 0 && <span aria-hidden className="absolute top-5 right-1/2 left-[-50%] hidden h-0.5 bg-brand md:block" style={{ left: "calc(-50% + 28px)", right: "calc(50% + 28px)" }} />}
                <span aria-hidden className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-base font-bold text-white">{i + 1}</span>
                <div className="min-w-0"><Icon aria-hidden className="mb-2 hidden size-6 text-brand-dark md:mx-auto md:block" /><h3 className="font-bold text-navy">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{text}</p></div>
              </li>
            ))}
          </ol>
          <div className="mt-10 md:text-center"><a href={PORTAL_FORGOT} className={`${btn} bg-brand text-white hover:bg-brand-dark`}>Crear contraseña <ArrowRight aria-hidden className="size-4" /></a></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
        <p className={eyebrow}>Herramientas</p><h2 className={heading}>Planifica tus pagos</h2>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          <div className="rounded-[5px] bg-navy p-8 text-white">
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-white/15"><ReceiptText aria-hidden className="size-6" /></span>
            <h3 className="mt-6 text-2xl font-bold">Consulta tasas y plazos</h3>
            <p className="mt-2 max-w-sm leading-relaxed text-slate-300">Recibir los pagos de tus ventas en tu cuenta Fpay no tiene costo.</p>
            <Link href="/tasas" className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-green-bright underline-offset-4 hover:underline focus-visible:outline-white">Ver tasas y plazos <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
          <div className={`${card} p-8`}>
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-green-soft text-brand-dark"><Calculator aria-hidden className="size-6" /></span>
            <h3 className="mt-6 text-2xl font-bold text-navy">Simula un adelanto</h3>
            <p className="mt-2 max-w-sm leading-relaxed text-muted">Calcula cuánto podrías recibir hoy al adelantar los pagos de tus ventas.</p>
            <Link href="/calculadora" className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-brand-dark underline-offset-4 hover:underline">Ir a la calculadora <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className={eyebrow}>Centro de ayuda</p><h2 className={heading}>Preguntas frecuentes</h2>
            <p className="mt-3 text-muted">Encuentra respuestas sobre tu cuenta, tus pagos y cómo empezar a usar Fpay.</p>
            <div className="mt-4 flex flex-wrap gap-x-5">
              <Link href="/comercios/preguntas-frecuentes" className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-dark underline underline-offset-4">Ver todas las preguntas <ArrowRight aria-hidden className="size-4" /></Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-dark underline decoration-transparent underline-offset-4 hover:decoration-current"><MessageCircle aria-hidden className="size-4" /> Consultar por WhatsApp</a>
            </div>
          </div>
          <Faq items={faqs.slice(0, 4)} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[5px] bg-brand px-8 py-10 text-white md:flex-row md:items-center">
          <div><h2 className="text-2xl font-bold sm:text-3xl">Gestiona tus pagos hoy</h2><p className="mt-2 text-white/90">Ingresa al portal Fpay con tu cuenta de seller.</p></div>
          <a href={PORTAL_LOGIN} className={`${btn} bg-white text-brand-dark hover:bg-green-soft`}>Ingresar al portal <ArrowRight aria-hidden className="size-4" /></a>
        </div>
      </section>
    </>
  );
}
