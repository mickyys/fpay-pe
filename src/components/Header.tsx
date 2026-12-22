"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav, PORTAL_LOGIN } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Fpay Perú, inicio"><Logo /></Link>
        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-navy">{n.label}</Link>
          ))}
          <a href={PORTAL_LOGIN} className="ml-2 inline-flex min-h-11 items-center rounded-xl bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">Ingresar al portal</a>
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-movil" aria-label={open ? "Cerrar menú" : "Abrir menú"} className="inline-flex size-11 items-center justify-center rounded-lg text-navy md:hidden">
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>
      {open && (
        <nav id="menu-movil" aria-label="Móvil" className="border-t border-line bg-white px-4 pb-4 md:hidden">
          <ul className="flex flex-col py-2">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-base font-medium text-ink">{n.label}</Link></li>
            ))}
          </ul>
          <a href={PORTAL_LOGIN} className="flex min-h-12 items-center justify-center rounded-xl bg-brand font-semibold text-white">Ingresar al portal</a>
        </nav>
      )}
    </header>
  );
}
