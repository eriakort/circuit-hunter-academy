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
};

export function csMotion(key: string, html: string): string {
  const t = TRANSFORMS[key];
  if (!t) return html;
  try {
    return t(html);
  } catch {
    return html;
  }
}
