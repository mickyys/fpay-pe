"use client";

import { useRef, useState, type ReactNode } from "react";
import { ChevronDown, CircleHelp, LayoutGrid, Search, Store, UserRound, Wallet, X } from "lucide-react";
import type { FaqTopic } from "@/lib/site";

const topics = [
  { id: "all", label: "Todas las preguntas", icon: LayoutGrid },
  { id: "start", label: "Primeros pasos", icon: Store },
  { id: "account", label: "Mi cuenta", icon: UserRound },
  { id: "payments", label: "Pagos y retiros", icon: Wallet },
] as const;

type Topic = FaqTopic | "all";
type Question = { q: string; a: string; topic: FaqTopic };

function normalize(text: string) {
  return text.toLocaleLowerCase("es").normalize("NFD").replace(/\p{M}/gu, "");
}

export function FaqDirectory({ items, support }: { items: Question[]; support: ReactNode }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<Topic>("all");
  const search = useRef<HTMLInputElement>(null);
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  const results = items.filter((item) => {
    if (topic !== "all" && topic !== item.topic) return false;
    const text = normalize(`${item.q} ${item.a}`);
    return words.every((word) => text.includes(word));
  });

  return (
    <div className="grid items-start gap-6 md:grid-cols-[14rem_minmax(0,1fr)] md:grid-rows-[auto_1fr] lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-8">
      <section className="rounded-2xl border border-line bg-white p-4 md:col-start-1 md:row-start-1 md:p-5" aria-labelledby="faq-temas">
        <h2 id="faq-temas" className="text-sm font-bold uppercase tracking-[0.12em] text-muted">Explora por tema</h2>
        <div className="mt-3 flex flex-wrap gap-2 md:grid" role="group" aria-labelledby="faq-temas">
          {topics.map(({ id, label, icon: Icon }) => {
            const selected = id === topic;
            return (
              <button key={id} type="button" aria-pressed={selected} onClick={() => setTopic(id)} className={`inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border px-3 text-left text-sm font-bold transition-colors ${selected ? "border-[#c9def7] bg-blue-50 text-brand-dark" : "border-line text-muted hover:bg-surface hover:text-navy md:border-transparent"}`}>
                <Icon aria-hidden className="size-4 shrink-0" /> {label}
              </button>
            );
          })}
        </div>
      </section>
      <section className="min-w-0 md:col-start-2 md:row-span-2 md:row-start-1" aria-labelledby="faq-resultados">
        <label htmlFor="faq-busqueda" className="block text-sm font-bold text-navy">Buscar en preguntas frecuentes</label>
        <div className="relative mt-2">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-brand-dark" />
          <input ref={search} id="faq-busqueda" type="text" inputMode="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ej.: contraseña, pagos o cuenta bancaria" className="h-13 w-full rounded-xl border border-[#b7cce1] bg-white pr-12 pl-12 text-base text-navy placeholder:text-muted" />
          {query && <button type="button" aria-label="Borrar búsqueda" onClick={() => { setQuery(""); search.current?.focus(); }} className="absolute top-1 right-1 inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-brand-dark hover:bg-blue-50"><X aria-hidden className="size-5" /></button>}
        </div>
        <div className="mt-7 mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="faq-resultados" className="text-2xl font-extrabold tracking-tight text-navy">{topics.find(({ id }) => id === topic)?.label}</h2>
          <p role="status" className="text-sm font-semibold text-muted">{results.length} {results.length === 1 ? "pregunta" : "preguntas"}</p>
        </div>
        {results.length ? (
          <div className="grid gap-3">
            {results.map(({ q, a }) => (
              <details key={q} className="group rounded-2xl border border-line bg-white open:border-[#b8d4f3]">
                <summary className="flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 font-bold text-navy transition-colors hover:bg-blue-50/60 sm:px-5">
                  <CircleHelp aria-hidden className="hidden size-5 shrink-0 text-brand-dark sm:block" />
                  <span className="min-w-0 flex-1">{q}</span>
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-brand-dark"><ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" /></span>
                </summary>
                <p className="px-4 pt-1 pb-5 leading-relaxed text-muted sm:pr-8 sm:pl-[3.25rem]">{a}</p>
              </details>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#b7cce1] bg-white p-6 text-center">
            <p className="font-bold text-navy">No encontramos preguntas que coincidan</p>
            <p className="mt-2 text-sm text-muted">Prueba con otra palabra o vuelve a ver todas las preguntas.</p>
            <button type="button" onClick={() => { setQuery(""); setTopic("all"); search.current?.focus(); }} className="mt-2 inline-flex min-h-11 cursor-pointer items-center font-bold text-brand-dark underline underline-offset-4">Ver todas las preguntas</button>
          </div>
        )}
      </section>
      <div className="md:col-start-1 md:row-start-2">{support}</div>
    </div>
  );
}
