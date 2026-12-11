import assert from 'node:assert/strict';
import { VIS, getVisualHtml } from '../src/data/visuals';

// Computer Science diagrams that carry concept-specific motion (src/data/csMotion.ts).
const KEYS = ['switches', 'places', 'div2', 'units', 'asciitable', 'unicode', 'rgbmix', 'rle', 'hex', 'infowords', 'recipe', 'pixels',
  'ioflow', 'email', 'share', 'calendar', 'wp', 'ergo', 'sheetvis', 'pytypes', 'pyops', 'rangevis', 'powercut', 'props', 'badalgo', 'ct', 'sciences', 'feed', 'divide', 'hwsw', 'pyramid', 'both', 'earth', 'stack', 'osjobs', 'process', 'gui', 'fileops', 'apps', 'licences', 'networks', 'webnet', 'search', 'phishing', 'netiquette', 'iot', 'cia', 'pwdtips', 'malware', 'netsec', 'safeweb', 'backup', 'cloudmodels', 'videocall', 'wpformats', 'wpextra', 'autofill', 'sheetfn', 'slides', 'slidetips', 'slidefx', 'pioneers', 'langlevels', 'compinterp', 'climate', 'fifolifo',
  'flowex', 'structures', 'sampling', 'charts', 'ramstick', 'g5s-food-chains', 'g5s-scientific-investigation'];
const text = (h: string) => h.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

for (const key of KEYS) {
  for (const lang of ['en', 'it', 'pt', 'es', 'fr', 'de'] as const) {
    const html = getVisualHtml(key, lang, '');
    assert.ok(/class="[^"]*\b(cm-|scan\b)|<animate/.test(html), `${key} (${lang}) has its own motion`);
    assert.ok(!html.includes('vm-sweep') && !html.includes('vm-tour'), `${key} (${lang}) does not fall back to the generic motion`);
    // Motion only adds classes and variables: the words on the diagram must not change.
    getVisualHtml(key, lang, ''); // sets the language used by VIS[key]
    assert.equal(text(html), text(VIS[key]()), `${key} (${lang}) keeps exactly the same text`);
  }
}
console.log(`csMotion.test.ts ok! ${KEYS.length} Computer Science and Grade 5 science diagrams have concept-specific motion and unchanged text.`);

// The feed-algorithm diagram once printed "undefined" and single letters instead of its posts.
for (const lang of ['en', 'it', 'pt', 'es', 'fr', 'de'] as const) {
  const t = text(getVisualHtml('feed', lang, ''));
  assert.ok(!/undefined/.test(t) && /96/.test(t) && /22/.test(t), `feed (${lang}) lists its four posts`);
}
assert.notEqual(text(getVisualHtml('feed', 'pt', '')), text(getVisualHtml('feed', 'it', '')), 'feed is translated into Portuguese');
console.log('csMotion.test.ts ok! The feed diagram lists its posts in every language.');
