export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wide text-green">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">{title}</h1>
        {children && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{children}</p>}
      </div>
    </section>
  );
}
