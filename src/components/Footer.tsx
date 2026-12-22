import Link from "@/components/SiteLink";
import { Logo } from "./Logo";
import { asset, footerMore, footerSellers } from "@/lib/site";

function Year() {
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const cls = "inline-flex min-h-11 items-center text-sm text-blue-100 underline decoration-transparent underline-offset-4 transition-colors hover:text-white hover:decoration-current focus-visible:outline-white";
  return (
    <footer className="bg-navy text-white">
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
                {l.external ? <a href={l.href.startsWith("/") ? asset(l.href) : l.href} target="_blank" rel="noopener noreferrer" className={cls}>{l.label}</a> : <Link href={l.href} className={cls}>{l.label}</Link>}
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15 px-5 py-6 text-center text-sm text-blue-100">
        © <Year /> Digital Payments Perú S.A.C. · RUC 20605857605 · Av. Paseo de la República 3220, San Isidro, Lima
      </div>
    </footer>
  );
}
