"use client";
import { useState } from "react";

const input = "mt-2 h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-ink";
const docTypes = ["DNI", "CE", "Cédula", "Pasaporte"];

function Field({ label, name, type = "text", required = true }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold text-navy">{label}{required && <span aria-hidden className="text-red-600"> *</span>}</label>
      <input id={name} name={name} type={type} required={required} className={input} />
    </div>
  );
}

function Select({ label, name }: { label: string; name: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold text-navy">{label} <span aria-hidden className="text-red-600">*</span></label>
      <select id={name} name={name} required className={input} defaultValue="">
        <option value="" disabled>Selecciona</option>
        {docTypes.map((d) => <option key={d}>{d}</option>)}
      </select>
    </div>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <fieldset className="rounded-2xl border border-line p-4">
      <legend className="px-2 text-sm font-semibold text-navy">{label}</legend>
      <div className="flex gap-3">
        {[true, false].map((v) => (
          <label key={String(v)} className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-xl border font-semibold ${value === v ? "border-brand bg-brand/10 text-brand-dark" : "border-line text-muted"}`}>
            <input type="radio" className="sr-only" checked={value === v} onChange={() => onChange(v)} />{v ? "Sí" : "No"}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ClaimsForm() {
  const [minor, setMinor] = useState(false);
  const [company, setCompany] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-10">
      <div className="grid gap-4 sm:grid-cols-2">
        <Toggle label="¿Eres menor de edad?" value={minor} onChange={setMinor} />
        <Toggle label="¿Representas a una empresa?" value={company} onChange={setCompany} />
      </div>
      <section aria-labelledby="h-sol" className="space-y-4">
        <h2 id="h-sol" className="text-xl font-bold text-navy">Datos del solicitante</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nombre" name="nombre" /><Field label="Apellido paterno" name="ap" />
          <Field label="Apellido materno" name="am" /><Select label="Tipo de documento" name="tipodoc" />
          <Field label="Número de documento" name="doc" />
        </div>
      </section>
      {minor && (
        <section aria-labelledby="h-apo" className="space-y-4">
          <h2 id="h-apo" className="text-xl font-bold text-navy">Datos del apoderado</h2>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Nombre" name="anombre" /><Field label="Apellido paterno" name="aap" /><Field label="Apellido materno" name="aam" /></div>
        </section>
      )}
      {company && (
        <section aria-labelledby="h-emp" className="space-y-4">
          <h2 id="h-emp" className="text-xl font-bold text-navy">Datos de la empresa</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Razón social" name="razon" /><Select label="Tipo de documento empresa" name="etipo" />
            <Field label="Número de documento empresa" name="edoc" /><Field label="Domicilio empresa" name="edom" />
            <Field label="Nombres del representante legal" name="rnom" /><Field label="Apellidos del representante legal" name="rape" />
            <Select label="Tipo de documento del representante" name="rtipo" /><Field label="Número de documento del representante" name="rdoc" />
          </div>
        </section>
      )}
      <section aria-labelledby="h-con" className="space-y-4">
        <h2 id="h-con" className="text-xl font-bold text-navy">Datos de contacto</h2>
        <div className="grid gap-4 sm:grid-cols-2"><Field label="Teléfono" name="tel" type="tel" /><Field label="E-mail" name="email" type="email" /><Field label="Dirección" name="dir" /></div>
      </section>
      <section aria-labelledby="h-rec" className="space-y-4">
        <h2 id="h-rec" className="text-xl font-bold text-navy">Detalle del reclamo</h2>
        <div>
          <label htmlFor="detalle" className="text-sm font-semibold text-navy">Describe tu reclamo o queja <span aria-hidden className="text-red-600">*</span></label>
          <textarea id="detalle" name="detalle" required rows={5} className="mt-2 w-full rounded-xl border border-line p-4 text-base" />
        </div>
      </section>
      <button type="submit" className="inline-flex min-h-12 items-center rounded-xl bg-brand px-8 font-semibold text-white transition-colors hover:bg-brand-dark">Enviar reclamo</button>
      {sent && (
        <p role="status" className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          El envío de este formulario aún no está conectado al sistema de Fpay. Por ahora presenta tu reclamo en el <a className="font-semibold underline" href="https://fpay.pe/reclamos/formulario/">formulario oficial</a>.
        </p>
      )}
    </form>
  );
}
