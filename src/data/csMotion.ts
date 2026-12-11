/**
 * Concept-specific motion for Computer Science diagrams in visuals.ts.
 *
 * Each transform adds classes and custom properties (--i, --g, ...) to the diagram's own markup;
 * the keyframes live in index.css under the `cm-` prefix. The resting state of every element is
 * its final, readable state, so the stylesheet's reduced-motion rule (animation: none) leaves a
 * complete still picture. Labels and text are never touched, only wrapped.
 */

type Transform = (html: string) => string;

/** Give each match of `re` an increasing `--i` (and optional extra variables) in its style. */
function number(html: string, re: RegExp, extra?: (i: number, whole: string) => string): string {
  let i = 0;
  return html.replace(re, (whole) => {
    const vars = `--i:${i};${extra ? extra(i, whole) : ''}`;
    i++;
    if (/style="/.test(whole)) return whole.replace('style="', `style="${vars}`);
    return whole.replace(/>$/, ` style="${vars}">`);
  });
}

/** Add a class to the first element carrying `class="<existing>"`. */
function tag(html: string, existing: string, added: string): string {
  return html.replace(`class="${existing}"`, `class="${existing} ${added}"`);
}


// ---- SVG helpers: a token that travels along a path, and shapes that light up as it passes ----
const addToSvg = (svg: string, extra: string) => svg.replace(/<\/svg>\s*$/, `<g aria-hidden="true">${extra}</g></svg>`);

const token = (path: string, dur: number, color = '#ffd166', extra = '') =>
  `<circle r="6" cx="0" cy="0" fill="${color}" stroke="#fff" stroke-width="1.5">${extra}<animateMotion path="${path}" dur="${dur}s" repeatCount="indefinite"/></circle>`;

/** Shown during the first half of a 2-phase loop (phase 0) or the second half (phase 1). */
const phase = (n: 0 | 1, dur: number) =>
  `<animate attributeName="opacity" values="${n ? '0;0;1;1' : '1;1;0;0'}" keyTimes="0;.49;.5;1" dur="${dur}s" repeatCount="indefinite"/>`;

/** Make a shape's outline swell for a moment, `begin` seconds into every `dur`-second loop. */
const glow = (begin: number, dur: number, from = 2) =>
  `<animate attributeName="stroke-width" values="${from};${from * 2.6};${from};${from}" keyTimes="0;.08;.2;1" dur="${dur}s" begin="${begin.toFixed(1)}s" repeatCount="indefinite"/>`;

function glowRects(svg: string, re: RegExp, begins: number[], dur: number, from: number): string {
  let i = 0;
  return svg.replace(re, (whole) => {
    const b = begins[i++];
    if (b === undefined) return whole;
    return whole.endsWith('/>') ? whole.replace(/\s*\/>$/, `>${glow(b, dur, from)}</rect>`) : whole.replace(/<\/rect>$/, `${glow(b, dur, from)}</rect>`);
  });
}

const TRANSFORMS: Record<string, Transform> = {
  // 8 switches: each one flips off and on again in turn, like a byte being written
  switches: (h) => tag(number(h, /<div class="z?">(?=<svg)/g), 'bitrow', 'cm-switches'),

  // place values light up from the left; the 1s add up
  places: (h) => tag(number(h, /<div class="z?">(?=<small>)/g), 'bitrow', 'cm-places'),

  // long division: the steps appear one by one, then the remainders flash from the bottom up
  div2: (h) => {
    let n = 0;
    const out = h.replace(/<span( class="r")?>/g, (_w, r) => {
      const i = n++;
      return `<span${r || ''} style="--i:${Math.floor(i / 3)};--k:${3 - Math.floor(i / 3)}">`;
    });
    return tag(out, 'div2', 'cm-div2');
  },

  // each unit is bigger than the last: the bars grow in step
  units: (h) => tag(number(h, /<div class="rung">/g, (i) => `--w:${Math.round(((i + 1) / 6) * 100)}%;`), 'ladder', 'cm-units'),

  // a reading head scans the table, one code at a time
  asciitable: (h) => tag(number(h, /<span>(?=<b>)/g), 'atab', 'cm-scan-table'),

  // the characters of every writing system arrive one after another
  unicode: (h) => tag(number(h, /<span class="chip"/g), 'cats', 'cm-cascade'),

  // red and green light drift in to meet the blue one: the overlap mixes into white
  rgbmix: (h) =>
    h
      .replace('<circle cx="270" cy="95" r="70" fill="#ff0000"/>', '<circle cx="270" cy="95" r="70" fill="#ff0000"><animate attributeName="cx" values="205;270;270;205" keyTimes="0;.35;.75;1" dur="7s" repeatCount="indefinite"/></circle>')
      .replace('<circle cx="370" cy="95" r="70" fill="#00ff00" style="mix-blend-mode:screen"/>', '<circle cx="370" cy="95" r="70" fill="#00ff00" style="mix-blend-mode:screen"><animate attributeName="cx" values="435;370;370;435" keyTimes="0;.35;.75;1" dur="7s" repeatCount="indefinite"/></circle>'),

  // run-length encoding: each run of equal cells lights up together with its code
  rle: (h) => {
    const run = (i: number) => (i < 5 ? 0 : i < 8 ? 1 : 2);
    let c = 0;
    let out = h.replace(/<span style="width:26px;height:26px;/g, (w) => {
      const i = c++;
      return `<span class="cm-cell cm-g${run(i)}" style="width:26px;height:26px;`;
    });
    out = out.replace(/(<div class="codes" style="color:var\(--gold\)">)([^<]*)(<\/div>)/, (_w, a, text, z) => {
      const parts = text.split(' ');
      return a + parts.map((p: string, g: number) => `<span class="cm-seg cm-g${g}">${p}</span>`).join(' ') + z;
    });
    return `<div class="cm-rle">${out}</div>`;
  },

  // the new digits A-F glow in turn, then the colours they build pulse one by one
  hex: (h) => {
    let n = 0;
    let out = h.replace(/<span><b>/g, (w) => {
      const i = n++;
      return i >= 10 ? `<span class="cm-new" style="--i:${i - 10}"><b>` : w;
    });
    out = number(out, /<div class="swb">/g);
    return `<div class="cm-hex">${out}</div>`;
  },

  // INFORmation + autoMATIC meet in the middle and merge into one word
  infowords: (h) => tag(h, 'wordfx', 'cm-words'),

  // the recipe runs step by step, from the input to the output
  recipe: (h) => tag(number(h, /<div( class="io")?>/g), 'recipe', 'cm-steps'),

  // a scan line sweeps over the pixels row by row
  pixels: (h) => {
    let n = 0;
    const out = h.replace(/<span class="(b[01])">/g, (_w, b) => `<span class="${b}" style="--r:${Math.floor(n++ / 8)}">`);
    return tag(out, 'pix', 'cm-pixels');
  },

  // data flows from the input device, through the computer, to the output device
  ioflow: (h) => tag(h, 'ioflow', 'cm-ioflow'),

  // the message is composed field by field; the @ in the address pops
  email: (h) => tag(h, 'panel', 'cm-steps').replace('<span>@</span>', '<span class="cm-at">@</span>'),

  // the three access roles appear in order, from reading up to editing
  share: (h) => tag(tag(h, 'legend', 'cm-steps'), 'badge go', 'cm-beat'),

  // events pop up in the shared calendar, one after another
  calendar: (h) => {
    let n = 0;
    return tag(h.replace(/<div>(\d+)(<em>[^<]*<\/em>)?<\/div>/g, (_w, d, em) => `<div class="${em ? 'cm-ev' : ''}" style="--i:${n++}">${d}${em || ''}</div>`), 'cal', 'cm-cal');
  },

  // the toolbar buttons are pressed in turn and the matching words change
  wp: (h) =>
    h
      .replace('<button>B</button>', '<button class="cm-fmt cm-fb">B</button>')
      .replace('<button><i>I</i></button>', '<button class="cm-fmt cm-fi"><i>I</i></button>')
      .replace('<button><u>U</u></button>', '<button class="cm-fmt cm-fu"><u>U</u></button>')
      .replace('<b>bold</b>', '<b class="cm-wb">bold</b>')
      .replace('<i>italic</i>', '<i class="cm-wi">italic</i>')
      .replace('<u>underline</u>', '<u class="cm-wu">underline</u>'),

  // the dashed sight-lines flow and the head nods slightly
  ergo: (h) =>
    h
      .replace('stroke-dasharray="6 6"/>', 'stroke-dasharray="6 6"><animate attributeName="stroke-dashoffset" values="0;-24" dur="1.6s" repeatCount="indefinite"/></path>')
      .replace('<circle cx="160" cy="70" r="24" fill="#e8c4a8"/>', '<circle cx="160" cy="70" r="24" fill="#e8c4a8"><animate attributeName="cy" values="70;67;70" dur="3s" repeatCount="indefinite"/></circle>')
      .replace('<path d="M184 120 L380 120" stroke="#45d8ff" stroke-width="2"/>', '<path d="M184 120 L380 120" stroke="#45d8ff" stroke-width="2"><animate attributeName="stroke-opacity" values="1;.35;1" dur="2.4s" repeatCount="indefinite"/></path>'),

  // the three prices are added up in the formula bar: B2, B3, B4, then the total in B5
  sheetvis: (h) => {
    let row = 0;
    const out = h.replace(/<tr><th[^>]*>(\d)<\/th>(.*?)<\/tr>/g, (whole, r) => {
      row = +r;
      if (row >= 2 && row <= 4) return whole.replace(/<td class="([^"]*)"/g, (w, c, off) => (off > 20 && !/txt/.test(c) ? `<td class="${c} cm-sum${row - 1}"` : w));
      return whole;
    });
    return out.replace('<td class="task"', '<td class="task cm-total"');
  },

  pytypes: (h) => tag(h, 'ops', 'cm-cascade'),
  pyops: (h) => tag(h, 'ops', 'cm-cascade'),

  // range(5) counts 0 to 4 and stops before 5
  rangevis: (h) => tag(number(h, /<div>(?=<b>)/g), 'idx', 'scan'),


  // energy moves along the arrows: grass -> locust -> frog -> heron
  'g5s-food-chains': (h) =>
    addToSvg(glowRects(h, /<rect x="[\d.]+" y="54"[^>]*><\/rect>/g, [0, 2.1, 4.1, 5.8], 6, 1), token('M83 102 H568', 6)),

  // question -> predict -> observe -> conclude
  'g5s-scientific-investigation': (h) =>
    addToSvg(glowRects(h, /<rect x="[\d.]+" y="58"[^>]*><\/rect>/g, [0, 2, 4, 5.8], 6, 2), token('M83 104 H557', 6)),

  // a value follows the flowchart; it takes the "yes" branch, then the "no" branch
  flowex: (h) =>
    addToSvg(h, token('M320 30 V190 H140 V370 H320', 8, '#ffd166', phase(0, 8)) + token('M320 30 V190 H500 V370 H320', 8, '#ff8fc0', phase(1, 8))),

  // sequence runs straight through, selection picks one branch, iteration loops back
  structures: (h) =>
    addToSvg(
      h,
      token('M110 36 V184', 3.5) +
        token('M340 40 V80 H280 V200 H340', 8, '#ffd166', phase(0, 8)) +
        token('M340 40 V80 H400 V200 H340', 8, '#ff8fc0', phase(1, 8)) +
        token('M540 40 V80 V150 V200 H610 V60 H540 V80', 5, '#4be39a'),
    ),

  // a scan line reads the wave and each sample lights up as it is taken
  sampling: (h) => {
    const out = h.replace(/<circle cx="([\d.]+)" cy="([\d.]+)" r="5" fill="#ffd166"\/>/g, (_w, cx, cy) => {
      const begin = (((+cx - 20) / 600) * 6).toFixed(2);
      return `<circle cx="${cx}" cy="${cy}" r="5" fill="#ffd166"><animate attributeName="r" values="5;10;5;5" keyTimes="0;.06;.14;1" dur="6s" begin="${begin}s" repeatCount="indefinite"/></circle>`;
    });
    return addToSvg(out, '<line x1="20" y1="30" x2="20" y2="215" stroke="#ffffff" stroke-opacity=".55" stroke-width="2"><animate attributeName="x1" values="20;620" dur="6s" repeatCount="indefinite"/><animate attributeName="x2" values="20;620" dur="6s" repeatCount="indefinite"/></line>');
  },

  // bars grow, pie slices appear one by one, the line draws itself
  charts: (h) => {
    let b = 0;
    let out = h.replace(/<rect x="(\d+)" y="(\d+)" width="34" height="(\d+)" fill="(#[0-9a-f]+)"><\/rect>/g, (_w, x, y, ht, f) => {
      const begin = (b++ * 0.5).toFixed(1);
      return `<rect x="${x}" y="${y}" width="34" height="${ht}" fill="${f}"><animate attributeName="height" values="${ht};0;${ht};${ht}" keyTimes="0;.25;.5;1" dur="6s" begin="${begin}s" repeatCount="indefinite"/><animate attributeName="y" values="${y};160;${y};${y}" keyTimes="0;.25;.5;1" dur="6s" begin="${begin}s" repeatCount="indefinite"/></rect>`;
    });
    let sl = 0;
    out = out.replace(/(<path d="M320 100 L[^"]*" fill="#[0-9a-f]+")><\/path>/g, (_w, a) => `${a}><animate attributeName="opacity" values="1;.2;1;1" keyTimes="0;.25;.5;1" dur="6s" begin="${(sl++ * 0.6 + 1).toFixed(1)}s" repeatCount="indefinite"/></path>`);
    return out.replace('<polyline points="450,140 490,120 530,130 570,80 610,60" fill="none"', '<polyline points="450,140 490,120 530,130 570,80 610,60" fill="none" stroke-dasharray="200"').replace(/(<polyline points="450,140[^>]*)><\/polyline>/, '$1><animate attributeName="stroke-dashoffset" values="0;200;0;0" keyTimes="0;.3;.6;1" dur="6s" repeatCount="indefinite"/></polyline>');
  },

  // programs are opened one after another and fill the memory slots
  ramstick: (h) => {
    let i = 0;
    return h.replace(/(<rect x="\d+" y="48" width="56" height="58" rx="3" fill="#15161f" stroke="#45d8ff" stroke-width="2")\/?>(<\/rect>)?/g, (_w, a) => `${a}><animate attributeName="opacity" values="1;.2;1;1" keyTimes="0;.15;.3;1" dur="7s" begin="${(i++ * 0.8).toFixed(1)}s" repeatCount="indefinite"/></rect>`);
  },

  // the power light blinks while the computer is on
  powercut: (h) => tag(h, 'power', 'cm-beat'),
};

/** Card sets, ladders and stacks: the cards build up one after another and their icons come alive. */
const BUILD_KEYS = [
  'props', 'badalgo', 'ct', 'sciences', 'feed', 'divide', 'hwsw', 'pyramid', 'both', 'earth', 'stack', 'osjobs', 'process', 'gui', 'fileops', 'apps',
  'licences', 'networks', 'webnet', 'search', 'phishing', 'netiquette', 'iot', 'cia', 'pwdtips', 'malware', 'netsec', 'safeweb', 'backup', 'cloudmodels',
  'videocall', 'wpformats', 'wpextra', 'autofill', 'sheetfn', 'slides', 'slidetips', 'slidefx', 'pioneers', 'langlevels', 'compinterp', 'climate', 'fifolifo',
];
const BUILD_CONTAINER = /<div class="(grid3|twocol|stack|pyr|ladder)"/;
for (const key of BUILD_KEYS) {
  TRANSFORMS[key] ??= (h) => (BUILD_CONTAINER.test(h) ? h.replace(BUILD_CONTAINER, '<div class="$1 cm-build"') : h);
}

/** Diagrams whose transform expects `<rect ...></rect>` rather than `<rect .../>`. */
const EXPAND = new Set(['g5s-food-chains', 'g5s-scientific-investigation', 'charts', 'ramstick']);
const expand = (svg: string) => svg.replace(/<(rect|polyline|path)\b([^>]*?)\s*\/>/g, '<$1$2></$1>');

export function csMotion(key: string, html: string): string {
  const t = TRANSFORMS[key];
  if (!t) return html;
  try {
    return t(EXPAND.has(key) ? expand(html) : html);
  } catch {
    return html;
  }
}
