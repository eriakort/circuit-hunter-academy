import assert from 'node:assert/strict';
import { MISSIONS, ARCS } from '../src/data/gameData';
import { getVisualHtml } from '../src/data/visuals';
import { G5_SCIENCE_BUILDERS } from '../src/data/grade5ScienceVisuals';

const LANGS = ['en', 'it', 'pt', 'es', 'fr', 'de'] as const;
const MOTION = /<animate|<set\b/;
const labelOf = (html: string) => html.match(/aria-label="([^"]*)"/)?.[1] ?? '';

const scienceMissions = (MISSIONS as any[]).filter(m => ARCS[m.arc]?.subject === 'science');
assert.equal(scienceMissions.length, 57, `expected 57 Grade 5 Science missions, got ${scienceMissions.length}`);

for (const m of scienceMissions) {
  const visKey = m.scenes?.[0]?.vis;
  assert.ok(visKey, `mission ${m.id} is missing scenes[0].vis`);
  for (const lang of LANGS) {
    const html = getVisualHtml(visKey, lang, m.id);
    assert.ok(html.includes('<svg'), `${m.id} (${lang}) should render an SVG`);
    assert.ok(MOTION.test(html), `${m.id} (${lang}) should include SMIL motion`);
    assert.ok(!/\$\{|undefined|NaN/.test(html), `${m.id} (${lang}) has unresolved text`);
  }
}

for (const key of Object.keys(G5_SCIENCE_BUILDERS)) {
  const en = getVisualHtml(key, 'en');
  const it = getVisualHtml(key, 'it');
  const enLabel = labelOf(en);
  const itLabel = labelOf(it);
  assert.ok(enLabel && itLabel && enLabel !== itLabel, `${key} aria-label differs between EN and IT`);
  for (const fontMatch of en.matchAll(/font-size="(\d+(?:\.\d+)?)"/g)) {
    assert.ok(Number(fontMatch[1]) >= 18, `${key} font-size ${fontMatch[1]} is below 18`);
  }
  for (const kt of en.matchAll(/keyTimes="([^"]*)"/g)) {
    const vals = kt[1].split(';').map(Number);
    for (let i = 1; i < vals.length; i++) {
      assert.ok(vals[i] >= vals[i - 1] && vals[i] <= 1, `${key} has invalid keyTimes ${kt[1]}`);
    }
  }
  for (const lang of ['pt', 'es', 'fr', 'de'] as const) {
    const html = getVisualHtml(key, lang);
    assert.ok(html !== en && html !== it, `${key} (${lang}) must be translated`);
    const label = labelOf(html);
    assert.ok(label && label !== enLabel && label !== itLabel, `${key} (${lang}) aria-label not translated: ${label}`);
  }
}

console.log(`Grade 5 Science opening visuals verified: ${scienceMissions.length} missions (${Object.keys(G5_SCIENCE_BUILDERS).length} new builders) across ${LANGS.length} languages.`);
