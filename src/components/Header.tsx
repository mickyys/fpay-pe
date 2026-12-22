"use client";
import Link from "@/components/SiteLink";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, ChevronRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav, PORTAL_LOGIN } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname().replace(/^\/v2(?=\/|$)/, "") || "/";
  const links = (mobile: boolean) => nav.map(({ href, label }) => {
    const active = pathname === href;
    return (
      <li key={href}>
        <Link href={href} aria-current={active ? "page" : undefined} onClick={() => {
          setOpen(false);
          if (mobile && active) menuButton.current?.focus();
        }} className={`flex min-h-11 items-center justify-between gap-2 rounded-xl px-3.5 text-sm font-bold transition-colors ${active ? "bg-blue-50 text-brand-dark" : "text-muted hover:bg-surface hover:text-navy"} ${mobile ? "min-h-12" : "whitespace-nowrap"}`}>
          {label}
          {mobile && <ChevronRight aria-hidden className="size-4 shrink-0" />}
        </Link>
      </li>
    );
  });
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 shadow-[0_4px_18px_-14px_#0b2a6b40] backdrop-blur" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div aria-hidden className="h-[3px] bg-linear-to-r from-brand from-70% to-green-bright" />
      <div className="mx-auto flex min-h-[4.5rem] max-w-6xl items-center justify-between gap-2 px-5 sm:gap-4 sm:px-6">
        <Link href="/" aria-label="Fpay Perú, inicio" onClick={() => setOpen(false)} className="inline-flex min-h-11 shrink-0 items-center gap-3">
          <Logo className="h-8 w-auto sm:h-9" />
          <span aria-hidden className="hidden border-l border-line pl-3 text-sm leading-snug font-semibold text-muted sm:block">Portal para<br />comercios</span>
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">{links(false)}</ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a href={PORTAL_LOGIN} aria-label="Ingresar al portal" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-dark px-3 text-sm font-bold text-white transition-colors hover:bg-navy sm:px-4">
            Ingresar<span className="-ml-1 hidden sm:inline"> al portal</span> <ArrowUpRight aria-hidden className="size-4 shrink-0" />
          </a>
          <button ref={menuButton} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-movil" aria-label={open ? "Cerrar menú" : "Abrir menú"} className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-surface text-navy lg:hidden">
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>
      <nav hidden={!open} id="menu-movil" aria-label="Navegación móvil" className="border-t border-line bg-white px-5 py-3 lg:hidden">
        <ul className="grid gap-1">{links(true)}</ul>
      </nav>
    </header>
  );
}
