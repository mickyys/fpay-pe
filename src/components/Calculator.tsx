"use client";
import { useId, useState } from "react";
import { ADVANCE_MONTHLY_RATE, STANDARD_WAIT_DAYS } from "@/lib/advance";

const pen = (n: number) => new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" }).format(n);

export function Calculator() {
  const id = useId();
  const [amount, setAmount] = useState(10000);
  const [days, setDays] = useState(STANDARD_WAIT_DAYS);
  const cost = amount * (ADVANCE_MONTHLY_RATE / 30) * days;
  const net = Math.max(amount - cost, 0);
  const field = "mt-2 h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-ink";
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form className="space-y-6 rounded-3xl border border-line p-6 sm:p-8" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor={`${id}a`} className="font-semibold text-navy">Monto de tus ventas (S/)</label>
          <input id={`${id}a`} type="number" inputMode="decimal" min={0} step={100} value={amount} onChange={(e) => setAmount(Math.max(Number(e.target.value) || 0, 0))} className={field} />
        </div>
        <div>
          <label htmlFor={`${id}d`} className="font-semibold text-navy">Días que adelantas: <span className="text-brand-dark">{days}</span></label>
          <input id={`${id}d`} type="range" min={1} max={STANDARD_WAIT_DAYS} value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-4 h-2 w-full cursor-pointer accent-brand" />
          <p className="mt-2 text-sm text-muted">El plazo estándar es de {STANDARD_WAIT_DAYS} días desde la entrega al cliente.</p>
        </div>
      </form>
      <div className="rounded-3xl bg-navy p-6 text-white sm:p-8" aria-live="polite">
        <p className="text-sm font-medium text-slate-300">Recibirías hoy</p>
        <p className="mt-1 text-4xl font-extrabold sm:text-5xl">{pen(net)}</p>
        <dl className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
          <div className="flex justify-between"><dt className="text-slate-300">Monto de ventas</dt><dd className="font-semibold">{pen(amount)}</dd></div>
          <div className="flex justify-between"><dt className="text-slate-300">Costo estimado del adelanto</dt><dd className="font-semibold">− {pen(cost)}</dd></div>
        </dl>
        <p className="mt-6 rounded-xl bg-white/10 p-4 text-xs leading-relaxed text-slate-200">Simulación referencial con una tasa de {(ADVANCE_MONTHLY_RATE * 100).toFixed(1)}% mensual. Las condiciones reales se muestran en el portal Fpay al solicitar el adelanto.</p>
      </div>
    </div>
  );
}
