import { PageHero } from "./PageHero";

type Block = { t: "h" | "p" | "li"; text: string };

export function Legal({ title, blocks }: { title: string; blocks: Block[] }) {
  const [first, ...rest] = blocks;
  const body = first?.t === "h" ? rest : blocks;
  const heads = body.map((b, i) => ({ b, i })).filter(({ b }) => b.t === "h" && b.text.replace(/<[^>]*>/g, "").length < 90);
  const plain = (s: string) => s.replace(/<[^>]*>/g, "");
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => {
    if (list.length) {
      out.push(<ul key={`ul${k}`} className="my-4 list-disc space-y-2 pl-6 text-muted">{list.map((t, j) => <li key={j} dangerouslySetInnerHTML={{ __html: t }} />)}</ul>);
      list = [];
    }
  };
  body.forEach((b, i) => {
    if (b.t === "li") { list.push(b.text); return; }
    flush(i);
    if (b.t === "h") out.push(<h2 key={i} id={`s${i}`} className="mt-10 scroll-mt-24 text-xl font-bold text-navy sm:text-2xl" dangerouslySetInnerHTML={{ __html: b.text }} />);
    else out.push(<p key={i} className="mt-4 leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: b.text }} />);
  });
  flush(9999);
  return (
    <>
      <PageHero eyebrow="Legal" title={plain(title)} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[260px_1fr]">
        {heads.length > 1 && (
          <aside className="hidden lg:block">
            <nav aria-label="En esta página" className="sticky top-24 max-h-[75vh] overflow-auto rounded-2xl border border-line p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">En esta página</p>
              <ul className="space-y-1">
                {heads.map(({ b, i }) => <li key={i}><a href={`#s${i}`} className="block rounded-md px-2 py-1.5 text-sm text-muted hover:bg-surface hover:text-navy">{plain(b.text)}</a></li>)}
              </ul>
            </nav>
          </aside>
        )}
        <article className="legal max-w-3xl">{out}</article>
      </div>
    </>
  );
}
