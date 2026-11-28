import { MISSIONS, ARCS } from '../src/data/gameData';
import { getVisualHtml } from '../src/data/visuals';

const SUBJECTS = new Set(['hist5', 'hist9', 'hist10', 'hist11']);
const text = (h: string) => h.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();

const keys = new Map<string, string>();
for (const m of MISSIONS as any[]) {
  if (!SUBJECTS.has(ARCS[m.arc]?.subject)) continue;
  for (const sc of m.scenes ?? []) if (sc.vis && !keys.has(sc.vis)) keys.set(sc.vis, m.id);
}
if (keys.size < 40) throw new Error(`expected the History diagrams, found ${keys.size}`);

for (const [key, mission] of keys) {
  const en = text(getVisualHtml(key, 'en', mission));
  const it = text(getVisualHtml(key, 'it', mission));
  if (!en || !it) continue;
  for (const lang of ['pt', 'es', 'fr', 'de'] as const) {
    const t = text(getVisualHtml(key, lang, mission));
    if (en !== it && (t === en || t === it)) throw new Error(`${key} (${lang}) is not translated`);
    if (/undefined|\$\{/.test(t)) throw new Error(`${key} (${lang}) has broken text`);
  }
}
console.log(`History diagrams checked: ${keys.size} x 4 languages`);
