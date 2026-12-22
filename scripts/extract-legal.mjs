import fs from 'fs';
const pages = { terminos: 'comercios/terminos-y-condiciones', privacidad: 'comercios/politica-de-privacidad', cookies: 'comercios/politica-de-cookies' };
const clean = s => s
  .replace(/<(?!\/?(strong|b|em|i|a|br)\b)[^>]*>/gi, '')
  .replace(/<a\s[^>]*href="([^"]*)"[^>]*>/gi, (_, h) => `<a href="${h.replace(/^https?:\/\/(www\.)?fpay\.pe/, '')}">`)
  .replace(/<(strong|b|em|i)\s[^>]*>/gi, '<$1>')
  .replace(/&nbsp;|\u200b/g, ' ').replace(/\s+/g, ' ').trim();
for (const [k, p] of Object.entries(pages)) {
  const h = fs.readFileSync(`../site/pages/${p}/index.html`, 'utf8');
  const m = h.match(/<main>([\s\S]*?)<\/main>/)[1].replace(/<script[\s\S]*?<\/script>/g, '');
  const blocks = [];
  const re = /<(h[1-6]|p|li|tr)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let r;
  while ((r = re.exec(m))) {
    const tag = r[1].toLowerCase();
    const text = clean(tag === 'tr' ? r[2].replace(/<\/t[dh]>/gi, ' | ') : r[2]);
    if (!text.replace(/<[^>]*>/g, '').trim()) continue;
    blocks.push({ t: tag.startsWith('h') ? 'h' : tag === 'li' ? 'li' : 'p', text });
  }
  fs.writeFileSync(`src/content/${k}.json`, JSON.stringify(blocks, null, 1));
  console.log(k, blocks.length, blocks.filter(b => b.t === 'h').length);
}
