export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="hero-bg border-b border-line bg-linear-to-br from-[#ecf5ff] via-[#f6faff] to-[#eff8ee]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
        {eyebrow && <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-dark">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold tracking-[-0.04em] text-navy sm:text-5xl">{title}</h1>
        {children && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{children}</p>}
      </div>
    </section>
  );
}
