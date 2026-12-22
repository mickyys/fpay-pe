import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, CalendarClock, Package, Truck, Wallet } from "lucide-react";
import Link from "@/components/SiteLink";
import { PageHeroV2 } from "@/components/PageHeroV2";

export const metadata: Metadata = { title: "Tasas y plazos" };

const card = "rounded-[5px] bg-white p-7 shadow-[1px_1px_5px_rgba(0,0,0,0.08)] sm:p-9";

export default function Page() {
  return (
    <>
      <PageHeroV2 eyebrow="Tasas y plazos" title="Tasas y disponibilidad de fondos" icon={BadgeCheck}>Aquí encontrarás las tarifas y plazos de pago asociados a tus ventas a través de falabella.com.</PageHeroV2>
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-6 sm:py-16 md:grid-cols-2">
        <article className={`${card} border-t-4 border-t-brand`}>
          <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-full bg-green-soft text-brand-dark"><BadgeCheck className="size-6" /></span>
          <h2 className="mt-5 text-xl font-bold text-navy">Tasas</h2>
          <p className="mt-2 leading-relaxed text-muted">Cuando vendes por falabella.com, los pagos que se realizan a tu cuenta Fpay</p>
          <p className="mt-5 text-4xl font-bold text-brand-dark sm:text-5xl">NO TIENEN COSTO</p>
        </article>
        <article className={card}>
          <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-full bg-green-soft text-brand-dark"><CalendarClock className="size-6" /></span>
          <h2 className="mt-5 text-xl font-bold text-navy">Disponibilidad de fondos</h2>
          <p className="mt-2 leading-relaxed text-muted">Los plazos en los que recibes tu dinero en el saldo disponible varían según tu canal de venta.</p>
          <dl className="mt-5 rounded-[5px] bg-surface p-5">
            <dt className="text-sm font-medium text-muted">Ventas a través de falabella.com</dt>
            <dd className="mt-1 text-2xl font-bold text-navy">6 días desde la entrega al cliente</dd>
          </dl>
        </article>
        <section aria-labelledby="linea" className={`${card} md:col-span-2`}>
          <h2 id="linea" className="text-xl font-bold text-navy">Así llega tu dinero</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0">
            {[{ i: Package, t: "Vendes", d: "Un cliente compra en falabella.com." }, { i: Truck, t: "Entregas", d: "El pedido llega al cliente." }, { i: Wallet, t: "Recibes", d: "A los 6 días el dinero está en tu saldo disponible." }].map(({ i: Icon, t, d }, n) => (
              <li key={t} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                {n > 0 && <span aria-hidden className="absolute top-5 hidden h-0.5 bg-brand md:block" style={{ left: "calc(-50% + 28px)", right: "calc(50% + 28px)" }} />}
                <span aria-hidden className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-white"><Icon className="size-5" /></span>
                <div><h3 className="font-bold text-navy">{n + 1}. {t}</h3><p className="mt-1 text-sm text-muted md:px-6">{d}</p></div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted">¿Necesitas el dinero antes? <Link href="/calculadora" className="inline-flex items-center gap-1 font-bold text-brand-dark underline underline-offset-4">Simula un adelanto <ArrowRight aria-hidden className="size-4" /></Link></p>
        </section>
      </div>
    </>
  );
}
