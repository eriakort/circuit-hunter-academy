import assert from 'node:assert/strict';
import { ARCS, MISSIONS } from '../src/data/gameData';
import { getVisualHtml } from '../src/data/visuals';

const g9Math = MISSIONS.filter(m => ARCS[m.arc]?.subject === 'math');
assert.equal(g9Math.length, 34, 'Expected 34 Grade 9 Mathematics missions');

for (const mission of g9Math) {
  const vis = mission.scenes[0]?.vis;
  assert.ok(vis && vis !== 'demon', `${mission.id} has an opening-scene diagram`);
  for (const lang of ['en', 'it', 'pt', 'es', 'fr', 'de'] as const) {
    const html = getVisualHtml(vis, lang, mission.id);
    assert.ok(html.startsWith('<svg') && html.includes('class="sv"'), `${mission.id} (${vis}, ${lang}) renders SVG diagram`);
    assert.ok(/<animate/.test(html), `${mission.id} (${vis}, ${lang}) is animated`);
  }
}

console.log(`grade9MathOpeningVisuals.test.ts ok! Verified opening diagrams across all ${g9Math.length} Grade 9 Mathematics missions.`);
