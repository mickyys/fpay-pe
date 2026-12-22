import type { Metadata } from "next";
import { BadgeCheck, CalendarClock } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Tasas y plazos" };

export default function Tasas() {
  return (
    <>
      <PageHero eyebrow="Sellers Falabella.com" title="Tasas y disponibilidad de fondos">Aquí encontrarás las tarifas y plazos de pago asociados a tus ventas a través de falabella.com.</PageHero>
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2">
        <article className="rounded-3xl border border-line p-8">
          <BadgeCheck aria-hidden className="size-9 text-green" />
          <h2 className="mt-4 text-xl font-bold text-navy">Tasas</h2>
          <p className="mt-2 text-muted">Cuando vendes por falabella.com, los pagos que se realizan a tu cuenta Fpay</p>
          <p className="mt-3 text-4xl font-extrabold text-green">NO TIENEN COSTO</p>
        </article>
        <article className="rounded-3xl border border-line p-8">
          <CalendarClock aria-hidden className="size-9 text-brand" />
          <h2 className="mt-4 text-xl font-bold text-navy">Disponibilidad de fondos</h2>
          <p className="mt-2 text-muted">Los plazos en los que recibes tu dinero en el saldo disponible varían según tu canal de venta.</p>
          <dl className="mt-4 rounded-2xl bg-surface p-5">
            <dt className="text-sm font-medium text-muted">Ventas a través de falabella.com</dt>
            <dd className="mt-1 text-2xl font-extrabold text-navy">6 días desde la entrega al cliente</dd>
          </dl>
        </article>
      </section>
    </>
  );
}
