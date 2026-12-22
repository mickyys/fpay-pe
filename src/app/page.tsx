import Link from "next/link";
import { ArrowRight, Wallet, Banknote, Zap, Mail, KeyRound, LogIn, MessageCircle } from "lucide-react";
import { Faq } from "@/components/Faq";
import { faqs, PORTAL_FORGOT, PORTAL_LOGIN, WHATSAPP } from "@/lib/site";

const benefits = [
  { icon: Wallet, title: "Revisa tus saldos", text: "Consulta en tiempo real el saldo disponible y el saldo por liquidar de tus ventas.", img: "/img/Saldos.png" },
  { icon: Banknote, title: "Retira tus pagos", text: "Retira a tu cuenta bancaria los pagos de los productos vendidos en falabella.com.", img: "/img/Retiros.png" },
  { icon: Zap, title: "Adelanta tus pagos", text: "Recibe el dinero de tus ventas sin esperar hasta 10 días.", img: "/img/Adelantos.png" },
];

const steps = [
  { icon: Mail, title: "Ingresa al portal", text: "Entra a “Recupera tu contraseña” desde la pantalla de ingreso." },
  { icon: KeyRound, title: "Usa el correo registrado", text: "Ingresa el correo del representante legal registrado en Falabella Seller Center." },
  { icon: LogIn, title: "Crea tu clave", text: "Sigue los pasos indicados y empieza a gestionar tus pagos." },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-surface to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center rounded-full bg-green-soft px-3 py-1 text-sm font-semibold text-green">Sellers Falabella.com</span>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl">Administra tus ventas de Falabella.com y adelanta tus pagos</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">Todo en un solo portal: revisa tus saldos, retira tu dinero y adelanta pagos futuros sin complicaciones.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={PORTAL_LOGIN} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 font-semibold text-white transition-colors hover:bg-brand-dark">Ingresar a mi portal <ArrowRight aria-hidden className="size-4" /></a>
              <a href={PORTAL_FORGOT} className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-white px-6 font-semibold text-navy transition-colors hover:bg-surface">Crear mi contraseña</a>
            </div>
          </div>
          <div aria-hidden className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-green-soft" />
            <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-line">
              <p className="text-sm font-semibold text-muted">Tus saldos</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-surface p-4"><p className="text-xs text-muted">Saldo por liquidar</p><p className="mt-1 text-xl font-extrabold text-navy">S/ 2,300</p></div>
                <div className="rounded-2xl bg-green-soft p-4"><p className="text-xs text-muted">Saldo disponible</p><p className="mt-1 text-xl font-extrabold text-green">S/ 1,402</p></div>
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between rounded-xl border border-line px-4 py-3"><span className="text-muted">Liquidación Falabella.com</span><span className="font-semibold text-green">+ S/ 990</span></div>
                <div className="flex justify-between rounded-xl border border-line px-4 py-3"><span className="text-muted">Retiro a cuenta bancaria</span><span className="font-semibold text-navy">− S/ 150</span></div>
              </div>
              <div className="mt-5 flex gap-2"><span className="flex h-11 flex-1 items-center justify-center rounded-xl bg-brand text-sm font-semibold text-white">Retirar dinero</span><span className="flex h-11 flex-1 items-center justify-center rounded-xl border border-line text-sm font-semibold text-navy">Adelantar pagos</span></div>
              <p className="mt-4 text-center text-xs text-muted">Vista ilustrativa del portal</p>
            </div>
          </div>
        </div>
      </section>

      <section id="beneficios" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy">En tu portal podrás</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {benefits.map((b) => (
            <article key={b.title} className="rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-lg">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand"><b.icon aria-hidden className="size-6" /></span>
              <h3 className="mt-4 text-lg font-bold text-navy">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{b.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy">Crea tu contraseña en 3 pasos</h2>
            <p className="mt-3 text-muted">Tu cuenta Fpay se crea automáticamente al registrarte como seller en falabella.com.</p>
            <a href={PORTAL_FORGOT} className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-green px-6 font-semibold text-white transition-colors hover:bg-green/90">Crear contraseña</a>
          </div>
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-navy font-bold text-white">{i + 1}</span>
                <div><h3 className="font-bold text-navy">{s.title}</h3><p className="mt-1 text-muted">{s.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-navy p-8 text-white">
            <h2 className="text-2xl font-extrabold">Tasas sin costo</h2>
            <p className="mt-3 text-slate-200">Los pagos de tus ventas por falabella.com a tu cuenta Fpay no tienen costo.</p>
            <Link href="/tasas" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline underline-offset-4">Ver tasas y plazos <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
          <div className="rounded-3xl bg-green-soft p-8">
            <h2 className="text-2xl font-extrabold text-navy">Simula tu adelanto</h2>
            <p className="mt-3 text-muted">Calcula cuánto recibirías hoy al adelantar tus pagos.</p>
            <Link href="/calculadora" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-green underline underline-offset-4">Ir a la calculadora <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-4 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy">Preguntas frecuentes</h2>
        <div className="mt-8"><Faq items={faqs.slice(0, 4)} /></div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link href="/comercios/preguntas-frecuentes" className="inline-flex min-h-11 items-center font-semibold text-brand-dark underline underline-offset-4">Ver todas las preguntas</Link>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-green"><MessageCircle aria-hidden className="size-4" /> Tengo otra duda</a>
        </div>
      </section>
    </>
  );
}
