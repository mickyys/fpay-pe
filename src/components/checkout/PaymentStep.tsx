"use client";
import { useId, useState } from "react";
import { Banknote, CreditCard, Gift, Landmark, Plus, ShoppingBag, Smartphone, Tag, Wallet } from "lucide-react";
import Image from "next/image";
import { asset } from "@/lib/site";

const clp = (n: number) => `$${n.toLocaleString("es-CL")}`;

const SUBTOTAL = 2449970;
const methods = [
  { id: "credit", name: "Otras tarjetas de crédito", price: 133980, icon: CreditCard },
  { id: "fpay", name: "Fpay", price: 93980, icon: Wallet, desc: "Paga con tu tarjeta Fpay en un solo lugar. Acepta Mastercard, Visa, Diners y Amex.", fpay: true },
  { id: "cmr", name: "CMR", price: 133980, icon: CreditCard },
  { id: "bank", name: "Banco Falabella", price: 133980, icon: Landmark },
  { id: "oneclick", name: "OneClick", price: 133980, icon: Smartphone },
  { id: "gift", name: "Gift Card", price: 133980, icon: Gift },
  { id: "servipag", name: "Servipag", price: 133980, icon: Banknote },
];

function Radio({ checked }: { checked: boolean }) {
  return (
    <span aria-hidden className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border ${checked ? "border-[#aad500]" : "border-[#d4d4d4] bg-white"}`}>
      {checked && <span className="size-2 rounded-full bg-[#aad500]" />}
    </span>
  );
}

export function PaymentStep() {
  const doc = useId();
  const [selected, setSelected] = useState("fpay");
  const [docType, setDocType] = useState("boleta");
  const method = methods.find((m) => m.id === selected)!;
  const total = SUBTOTAL - 28000;
  const card = "bg-white";
  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_355px]">
      <section className={`${card} p-[30px]`} aria-labelledby="pago-titulo">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 id="pago-titulo" className="text-2xl text-ck-gray-dark">Medio de pago</h1>
          <fieldset className="flex items-center gap-5 text-base">
            <legend className="sr-only">Tipo de documento</legend>
            {["boleta", "factura"].map((d) => (
              <label key={d} className="flex min-h-11 cursor-pointer items-center gap-2 capitalize">
                <input type="radio" name={doc} value={d} checked={docType === d} onChange={() => setDocType(d)} className="sr-only" />
                <Radio checked={docType === d} />{d}
              </label>
            ))}
          </fieldset>
        </div>

        <button type="button" className="mt-6 flex min-h-[46px] w-full items-center justify-between rounded bg-ck-soft px-5 text-base tracking-[-0.1px] focus-visible:outline-ck-pistachio">
          <span className="flex items-center gap-4"><Tag aria-hidden className="size-5" />Agrega un cupón de descuento</span>
          <Plus aria-hidden className="size-5" />
        </button>

        <div role="radiogroup" aria-label="Medios de pago" className="mt-[10px] grid gap-[10px]">
          {methods.map(({ id, name, price, icon: Icon, desc, fpay }) => {
            const on = selected === id;
            return (
              <label key={id} className={`relative flex cursor-pointer items-start gap-5 rounded-[5px] border bg-white px-5 py-[14px] transition-shadow has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ck-pistachio ${on ? "border-[1.5px] border-ck-pistachio shadow-[1px_1px_5px_rgba(0,0,0,0.14)]" : "border-ck-line hover:border-ck-pistachio/60"}`}>
                <input type="radio" name="metodo" value={id} checked={on} onChange={() => setSelected(id)} className="sr-only" />
                <span className="flex size-[60px] shrink-0 items-center justify-center">
                  {fpay ? <Image src={asset("/img/fpay-logo-v1.svg")} alt="" width={44} height={44} /> : <Icon aria-hidden className="size-9 text-ck-pistachio" strokeWidth={1.5} />}
                </span>
                <span className="min-h-[34px] flex-1 self-center">
                  <span className="block text-base font-bold tracking-[-0.1px]">{name}</span>
                  {desc && <span className="mt-1 block max-w-[544px] text-sm leading-[17px] text-ck-gray-dark">{desc}</span>}
                </span>
                <span className="self-center text-right text-base font-bold">{clp(price)}</span>
              </label>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-[#888]">Los precios mostrados corresponden al valor con el medio de pago seleccionado.</p>
      </section>

      <aside className="grid gap-5 lg:sticky lg:top-6" aria-label="Resumen">
        <section className={`${card} p-[30px]`}>
          <h2 className="text-2xl text-ck-gray-dark">Entrega</h2>
          <div className="mt-4 flex items-center justify-between text-sm"><span>Entrega 1</span><a href="#" className="text-[#888] underline">Ver detalle</a></div>
        </section>
        <section className={`${card} p-[30px]`}>
          <h2 className="text-2xl text-ck-gray-dark">Resumen de la orden</h2>
          <p className="mt-2 text-lg text-ck-gray">(2 productos)</p>
          <div className="mt-4 flex items-center gap-4">
            <span aria-hidden className="flex size-[62px] items-center justify-center bg-ck-soft text-ck-gray"><ShoppingBag className="size-7" /></span>
            <a href="#" className="ml-auto text-sm text-ck-gray underline">Ver detalle</a>
          </div>
          <a href="#" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-ck-gray underline">← Volver a la Bolsa</a>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt>Sub-Total:</dt><dd>{clp(SUBTOTAL)}</dd></div>
            <div className="flex justify-between"><dt>Retiro en tienda:</dt><dd>Gratis</dd></div>
            <div className="flex justify-between pt-2 text-base font-bold"><dt>Total:</dt><dd>{clp(total)}</dd></div>
            <div className="flex justify-between border-t border-ck-ink pt-2 text-base font-bold"><dt>Total con {method.name}:</dt><dd aria-live="polite">{clp(total - 20000)}</dd></div>
          </dl>
          <button type="button" className="mt-6 h-[45px] w-full rounded-md bg-ck-pistachio text-[13px] font-bold tracking-[1px] text-white uppercase transition-colors hover:bg-[#7db300] focus-visible:outline-ck-ink">Pagar</button>
        </section>
      </aside>
    </div>
  );
}
