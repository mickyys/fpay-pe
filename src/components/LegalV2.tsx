import { ChevronRight, FileText } from "lucide-react";
import SiteLink from "./SiteLink";
import { LegalToc } from "./LegalToc";

type Block = { t: "h" | "p" | "li"; text: string };
type Section = { id: string; title: string; items: (Block | { t: "sub"; text: string } | { t: "ul"; list: string[] })[] };

const plain = (s: string) => s.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, "");

export function LegalV2({ title, blocks }: { title: string; blocks: Block[] }) {
  const body = blocks[0]?.t === "h" ? blocks.slice(1) : blocks;
  const sections: Section[] = [];
  let cur: Section = { id: "s-intro", title: "", items: [] };
  sections.push(cur);
  body.forEach((b, i) => {
    if (b.t === "h" && plain(b.text).length < 90) { cur = { id: `s${i}`, title: b.text, items: [] }; sections.push(cur); return; }
    if (b.t === "h") { cur.items.push({ t: "sub", text: b.text }); return; }
    if (b.t === "li") {
      const last = cur.items[cur.items.length - 1];
      if (last && last.t === "ul") last.list.push(b.text); else cur.items.push({ t: "ul", list: [b.text] });
      return;
    }
    cur.items.push(b);
  });
  const visible = sections.filter((s) => s.items.length || s.title);
  const toc = visible.filter((s) => s.title).map((s) => ({ id: s.id, label: plain(s.title) }));
  const hasToc = toc.length > 1;
  return (
    <>
      <section className="border-b-[3px] border-b-green-bright bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
          <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-muted">
            <SiteLink href="/" className="hover:text-navy hover:underline">Inicio</SiteLink><ChevronRight aria-hidden className="size-4" /><span>Legal</span>
          </nav>
          <div className="mt-5 flex items-start gap-4">
            <span aria-hidden className="mt-1 hidden size-12 shrink-0 items-center justify-center rounded-full bg-green-soft text-brand-dark sm:flex"><FileText className="size-6" /></span>
            <div>
              <h1 className="max-w-3xl text-balance text-3xl font-bold text-navy sm:text-4xl">{plain(title)}</h1>
              <p className="mt-3 max-w-2xl text-lg text-muted">Plataforma Fpay para empresas · Digital Payments Perú S.A.C.</p>
            </div>
          </div>
        </div>
      </section>
      <div className={`mx-auto grid gap-8 px-5 py-10 sm:px-6 lg:py-14 ${hasToc ? "max-w-6xl lg:grid-cols-[280px_1fr]" : "max-w-4xl"}`}>
        {hasToc && <aside className="hidden lg:block"><LegalToc items={toc} /></aside>}
        {hasToc && <details className="rounded-[5px] bg-white shadow-[1px_1px_5px_rgba(0,0,0,0.08)] lg:hidden">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between px-5 font-bold text-navy">Contenido <ChevronRight aria-hidden className="size-4" /></summary>
          <ol className="space-y-1 px-5 pb-4">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="block py-1.5 text-sm text-muted">{t.label}</a></li>)}</ol>
        </details>}
        <div className="legal min-w-0 space-y-5">
          {visible.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={s.title ? `${s.id}-h` : undefined} className="scroll-mt-24 rounded-[5px] bg-white p-6 shadow-[1px_1px_5px_rgba(0,0,0,0.08)] sm:p-9">
              {s.title && <h2 id={`${s.id}-h`} className="border-l-4 border-brand pl-4 text-xl font-bold text-navy sm:text-2xl" dangerouslySetInnerHTML={{ __html: s.title }} />}
              <div className={s.title ? "mt-5" : ""}>
                {s.items.map((it, j) => {
                  if (it.t === "sub") return <h3 key={j} className="mt-7 text-lg font-bold text-navy" dangerouslySetInnerHTML={{ __html: it.text }} />;
                  if (it.t === "ul") return <ul key={j} className="my-4 space-y-2.5 text-muted">{it.list.map((l, k) => <li key={k} className="flex gap-3 leading-relaxed"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" /><span dangerouslySetInnerHTML={{ __html: l }} /></li>)}</ul>;
                  return <p key={j} className="mt-4 text-[17px] leading-[1.75] text-muted first:mt-0" dangerouslySetInnerHTML={{ __html: it.text }} />;
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
