import Link from "next/link";
import { Logo } from "./Logo";
import { footerMore, footerSellers } from "@/lib/site";

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const cls = "inline-flex min-h-9 items-center text-sm text-slate-300 transition-colors hover:text-white";
  return (
    <footer className="mt-24 bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-xl bg-white p-3"><Logo className="h-8 w-auto" /></div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">Fpay es la solución digital del Grupo Falabella para simplificar el cobro y pago de comercios y clientes.</p>
        </div>
        <nav aria-label="Sellers">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">Sellers</h2>
          <ul className="mt-3">{footerSellers.map((l) => <li key={l.href}><Link href={l.href} className={cls}>{l.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Más Fpay">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">Más Fpay</h2>
          <ul className="mt-3">
            {footerMore.map((l) => (
              <li key={l.href}>
                {l.external ? <a href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>{l.label}</a> : <Link href={l.href} className={cls}>{l.label}</Link>}
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-300">
        © <Year /> Digital Payments Perú S.A.C. · RUC 20605857605 · Av. Paseo de la República 3220, San Isidro, Lima
      </div>
    </footer>
  );
}
