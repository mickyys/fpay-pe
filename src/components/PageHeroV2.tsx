import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SiteLink from "./SiteLink";

export function PageHeroV2({ eyebrow, title, icon: Icon, children }: { eyebrow: string; title: string; icon: LucideIcon; children?: React.ReactNode }) {
  return (
    <section className="border-b-[3px] border-b-green-bright bg-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-muted">
          <SiteLink href="/" className="inline-flex min-h-8 items-center hover:text-navy hover:underline">Inicio</SiteLink><ChevronRight aria-hidden className="size-4" /><span aria-current="page">{eyebrow}</span>
        </nav>
        <div className="mt-5 flex items-start gap-4">
          <span aria-hidden className="mt-1 hidden size-12 shrink-0 items-center justify-center rounded-full bg-green-soft text-brand-dark sm:flex"><Icon className="size-6" /></span>
          <div>
            <h1 className="max-w-3xl text-balance text-3xl font-bold text-navy sm:text-4xl">{title}</h1>
            {children && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{children}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
