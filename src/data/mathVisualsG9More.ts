import type { Language } from '../types';
import { C, T, arrow, anim, move, frame, pick, showDuring, card } from './sciViz';

type Builder = (lang: Language) => string;
const t2 = (lang: Language) => (en: string, it: string) => pick(lang, en, it);

export const MATH9_MORE_BUILDERS: Record<string, Builder> = {
  /* 1. m1m2 — Order of operations in expressions */
  'math-expressions-order': lang => {
    const p = t2(lang);
    const dur = 7.5;
    const steps: Array<[string, string, string]> = [
      [p('Multiply & divide first', 'Prima moltiplicazioni e divisioni'), '10 − (2 × 3) + 4 = 10 − 6 + 4', C.ember],
      [p('Then left to right', 'Poi da sinistra a destra'), '(10 − 6) + 4 = 4 + 4', C.data],
      [p('Final value', 'Risultato finale'), '4 + 4 = 8', C.good]
    ];
    const rows = steps.map(([label, expr, col], i) => {
      const y = 78 + i * 74;
      const from = i * 0.32;
      const to = from + 0.30;
      return `${card(24, y, 592, 60, col, 0.09)}
        ${T(44, y + 37, label, { size: 20, anchor: 'start', fill: col, weight: 800 })}
        ${T(598, y + 38, expr, { size: 24, anchor: 'end', weight: 800 })}
        ${showDuring(from, to, dur, `<rect x="24" y="${y}" width="592" height="60" rx="16" fill="none" stroke="${col}" stroke-width="5"/>`)}`;
    }).join('');
    return frame(
      p('Order of operations', 'Ordine delle operazioni'),
      `${T(320, 44, p('Priority: Powers → × ÷ → + −', 'Priorità: Potenze → × ÷ → + −'), { size: 22, fill: C.gold, weight: 800 })}
       ${rows}`,
      p('Never ignore multiplication priority', 'Fai sempre × e ÷ prima di + e −'),
      340
    );
  },

  /* 2. m1m3 — Commutative and distributive properties */
  'math-operation-props': lang => {
    const p = t2(lang);
    return frame(
      p('Properties of operations', 'Proprietà delle operazioni'),
      `${card(18, 22, 294, 266, C.data, 0.08)}
       ${T(165, 58, p('Commutative', 'Commutativa'), { size: 24, fill: C.data, weight: 800 })}
       <rect x="44" y="90" width="90" height="42" rx="10" fill="${C.data}" fill-opacity="0.35" stroke="${C.data}" stroke-width="3">${move('0 0;150 0;150 0;0 0', 5, 0, '0;.35;.85;1')}</rect>
       <rect x="142" y="90" width="144" height="42" rx="10" fill="${C.gold}" fill-opacity="0.35" stroke="${C.gold}" stroke-width="3">${move('0 0;-98 0;-98 0;0 0', 5, 0, '0;.35;.85;1')}</rect>
       ${T(165, 178, '3 + 5 = 5 + 3', { size: 28, weight: 800 })}
       ${T(165, 218, p('Order changes,', 'Cambia l’ordine,'), { size: 20, fill: C.muted })}
       ${T(165, 246, p('sum stays equal', 'la somma non cambia'), { size: 20, fill: C.muted })}
       ${card(328, 22, 294, 266, C.gold, 0.08)}
       ${T(475, 58, p('Distributive', 'Distributiva'), { size: 24, fill: C.gold, weight: 800 })}
       ${T(475, 108, '6 × (10 + 2)', { size: 28, weight: 800 })}
       ${arrow(435, 118, 405, 160, C.good, 4)}
       ${arrow(495, 118, 535, 160, C.ember, 4)}
       ${T(475, 194, '= 60 + 12 = 72', { size: 26, weight: 800, fill: C.good })}
       ${T(475, 246, p('Multiply each term', 'Moltiplica ogni termine'), { size: 20, fill: C.muted })}`,
      '',
      316
    );
  },

  /* 3. m1m4 — Powers as repeated multiplication */
  'math-powers-growth': lang => {
    const p = t2(lang);
    const dur = 6;
    const cols: Array<[string, string, string, number]> = [
      ['2¹', '2', C.data, 0.0],
      ['2²', '2 × 2 = 4', C.gold, 0.33],
      ['2³', '2 × 2 × 2 = 8', C.good, 0.66]
    ];
    const cards = cols.map(([pw, eq, col, from], i) => {
      const x = 24 + i * 202;
      return `${card(x, 128, 188, 134, col, 0.1)}
        ${T(x + 94, 178, pw, { size: 36, weight: 800, fill: col })}
        ${T(x + 94, 228, eq, { size: 22, weight: 700 })}
        ${showDuring(from, from + 0.30, dur, `<rect x="${x}" y="128" width="188" height="134" rx="16" fill="none" stroke="${col}" stroke-width="5"/>`)}`;
    }).join('');
    return frame(
      p('Powers of natural numbers', 'Potenze dei numeri naturali'),
      `${T(270, 86, '2', { size: 68, weight: 800, fill: C.data })}
       ${T(306, 52, '3', { size: 36, weight: 800, fill: C.gold })}
       ${T(350, 82, '= 8', { size: 42, weight: 800 })}
       ${T(172, 74, p('base', 'base'), { size: 22, fill: C.data, weight: 800 })}
       ${T(424, 48, p('exponent', 'esponente'), { size: 22, fill: C.gold, weight: 800 })}
       ${cards}`,
      p('Repeated multiplication of the same base', 'Moltiplicazione ripetuta della stessa base'),
      318
    );
  },

  /* 4. m1m5 — Chapter 1 toolkit review */
  'math-chapter1-map': lang => {
    const p = t2(lang);
    const dur = 8;
    const boxes: Array<[number, number, string, string, string]> = [
      [24, 34, p('Powers', 'Potenze'), '3² = 9', C.data],
      [330, 34, p('Divisibility', 'Divisibilità'), '÷ 2, 3, 5, 9', C.gold],
      [24, 166, p('GCD & LCM', 'MCD e mcm'), '6 · 36', C.good],
      [330, 166, p('Order of ops', 'Ordine operazioni'), '× ÷ → + −', C.ember]
    ];
    const items = boxes.map(([x, y, title, sub, col], i) => {
      const from = i * 0.25;
      return `${card(x, y, 286, 112, col, 0.1)}
        ${T(x + 143, y + 48, title, { size: 26, weight: 800, fill: col })}
        ${T(x + 143, y + 86, sub, { size: 24, weight: 700 })}
        ${showDuring(from, from + 0.21, dur, `<rect x="${x}" y="${y}" width="286" height="112" rx="16" fill="none" stroke="${col}" stroke-width="5"/>`)}`;
    }).join('');
    return frame(
      p('Chapter 1 review', 'Ripasso del Capitolo 1'),
      items,
      p('Four tools for natural numbers', 'Quattro strumenti per i numeri naturali'),
      330
    );
  },

  /* 5. m1m8 — Quick divisibility checks on 246 */
  'math-divisibility-rules': lang => {
    const p = t2(lang);
    const dur = 6;
    const checks: Array<[string, string, string, string]> = [
      ['÷ 2', p('Last digit 6 (even)', 'Ultima cifra 6 (pari)'), p('YES', 'SÌ'), C.good],
      ['÷ 3', p('Sum 2 + 4 + 6 = 12', 'Somma 2 + 4 + 6 = 12'), p('YES', 'SÌ'), C.data],
      ['÷ 5', p('Ends in 6 (not 0 or 5)', 'Finisce per 6 (no 0 o 5)'), p('NO', 'NO'), C.ember]
    ];
    const rows = checks.map(([rule, desc, badge, col], i) => {
      const y = 84 + i * 74;
      const from = i * 0.33;
      return `${card(20, y, 600, 60, col, 0.08)}
        ${T(64, y + 38, rule, { size: 26, weight: 800, fill: col })}
        ${T(130, y + 38, desc, { size: 21, anchor: 'start' })}
        ${T(586, y + 38, badge, { size: 24, anchor: 'end', fill: col, weight: 800 })}
        ${showDuring(from, from + 0.30, dur, `<rect x="20" y="${y}" width="600" height="60" rx="16" fill="none" stroke="${col}" stroke-width="5"/>`)}`;
    }).join('');
    return frame(
      p('Divisibility rules', 'Regole di divisibilità'),
      `${T(320, 48, p('Testing the number 246', 'Controlliamo il numero 246'), { size: 28, weight: 800, fill: C.gold })}${rows}`,
      '',
      324
    );
  },

  /* 6. m2m2 — Multiplying fractions */
  'math-fraction-ops': lang => {
    const p = t2(lang);
    const cells = Array.from({ length: 12 }, (_, k) => {
      const col = k % 4;
      const row = Math.floor(k / 4);
      const hit = col < 3 && row < 2;
      return `<rect x="${400 + col * 50}" y="${76 + row * 50}" width="44" height="44" rx="6" fill="${hit ? C.good : C.panel}" fill-opacity="${hit ? 0.55 : 0.9}" stroke="${hit ? C.good : C.line}" stroke-width="3">${hit ? anim('fill-opacity', '0.2;0.75;0.2', 3.6, (col + row) * 0.25) : ''}</rect>`;
    }).join('');
    return frame(
      p('Multiplying fractions', 'Moltiplicazione di frazioni'),
      `${T(72, 118, '2', { size: 34, weight: 800, fill: C.data })}<line x1="48" y1="132" x2="96" y2="132" stroke="${C.text}" stroke-width="4"/>${T(72, 168, '3', { size: 34, weight: 800, fill: C.gold })}
       ${T(124, 144, '×', { size: 32, weight: 800, fill: C.muted })}
       ${T(176, 118, '3', { size: 34, weight: 800, fill: C.data })}<line x1="152" y1="132" x2="200" y2="132" stroke="${C.text}" stroke-width="4"/>${T(176, 168, '4', { size: 34, weight: 800, fill: C.gold })}
       ${T(232, 144, '=', { size: 34, weight: 800 })}
       ${T(310, 118, '2 × 3', { size: 28, weight: 800, fill: C.data })}<line x1="264" y1="132" x2="356" y2="132" stroke="${C.text}" stroke-width="4"/>${T(310, 168, '3 × 4', { size: 28, weight: 800, fill: C.gold })}
       ${T(204, 248, '= 6/12 = 1/2', { size: 32, weight: 800, fill: C.good })}
       ${cells}`,
      p('Top times top, bottom times bottom', 'Numeratore per numeratore, denominatore per denominatore'),
      310
    );
  },

  /* 7. m2m3 — Decimals and the Real numbers R */
  'math-decimals-real': lang => {
    const p = t2(lang);
    const dur = 6;
    const rows: Array<[string, string, string]> = [
      ['1/4 = 0.25', p('Terminating decimal', 'Decimale finito'), C.data],
      ['1/3 = 0.333…', p('Repeating decimal', 'Decimale periodico'), C.gold],
      ['√2 = 1.4142…', p('Irrational number', 'Numero irrazionale'), C.ember]
    ];
    const items = rows.map(([num, kind, col], i) => {
      const y = 30 + i * 76;
      return `${card(24, y, 592, 62, col, 0.08)}
        ${T(46, y + 39, num, { size: 26, anchor: 'start', weight: 800, fill: col })}
        ${T(594, y + 39, kind, { size: 22, anchor: 'end', fill: C.muted })}
        ${showDuring(i * 0.32, i * 0.32 + 0.29, dur, `<rect x="24" y="${y}" width="592" height="62" rx="16" fill="none" stroke="${col}" stroke-width="5"/>`)}`;
    }).join('');
    return frame(
      p('Decimals and real numbers', 'Decimali e numeri reali'),
      `${items}
       ${T(320, 294, p('All together form the real numbers ℝ', 'Tutti insieme formano i numeri reali ℝ'), { size: 24, weight: 800, fill: C.good })}`,
      '',
      324
    );
  },

  /* 8. m2m4 — Comparing fractions with common denominator */
  'math-comparing-fractions': lang => {
    const p = t2(lang);
    const dur = 6;
    const wA = 420 * (2 / 3);
    const wB = 420 * (3 / 5);
    const cuts15 = Array.from({ length: 14 }, (_, k) => {
      const x = 160 + ((k + 1) * 420) / 15;
      return `<line x1="${x}" y1="68" x2="${x}" y2="116" stroke="${C.panel2}" stroke-width="2"/><line x1="${x}" y1="158" x2="${x}" y2="206" stroke="${C.panel2}" stroke-width="2"/>`;
    }).join('');
    return frame(
      p('Comparing fractions', 'Confronto tra frazioni'),
      `${T(92, 102, '2/3', { size: 32, weight: 800, fill: C.data })}
       <rect x="160" y="68" width="420" height="48" rx="8" fill="${C.panel}" stroke="${C.line}" stroke-width="3"/>
       <rect x="160" y="68" width="${wA}" height="48" rx="8" fill="${C.data}">${anim('fill-opacity', '0.55;0.95;0.55', dur)}</rect>
       ${T(92, 192, '3/5', { size: 32, weight: 800, fill: C.gold })}
       <rect x="160" y="158" width="420" height="48" rx="8" fill="${C.panel}" stroke="${C.line}" stroke-width="3"/>
       <rect x="160" y="158" width="${wB}" height="48" rx="8" fill="${C.gold}">${anim('fill-opacity', '0.55;0.95;0.55', dur)}</rect>
       ${showDuring(0.45, 0.96, dur, `${cuts15}${T(370, 146, '10/15 > 9/15', { size: 22, fill: C.good, weight: 800 })}`)}
       ${T(320, 266, '2/3 > 3/5', { size: 34, weight: 800, fill: C.good })}`,
      p('Rewrite with the same denominator to compare', 'Riscrivi con lo stesso denominatore per confrontare'),
      324
    );
  },

  /* 9. m2m5 — Percentages out of 100 */
  'math-percent-grid': lang => {
    const p = t2(lang);
    const barW = 480;
    const fillW = barW * 0.4;
    const ticks = [0, 20, 40, 60, 80, 100].map(pct => {
      const x = 80 + (barW * pct) / 100;
      return `<line x1="${x}" y1="146" x2="${x}" y2="164" stroke="${C.muted}" stroke-width="3"/>${T(x, 194, `${pct}%`, { size: 20, fill: pct === 40 ? C.gold : C.muted, weight: 700 })}`;
    }).join('');
    return frame(
      p('Percentages', 'Percentuali'),
      `${T(320, 60, '40% = 40/100 = 0.4', { size: 34, weight: 800, fill: C.gold })}
       <rect x="80" y="90" width="${barW}" height="52" rx="10" fill="${C.panel}" stroke="${C.line}" stroke-width="3"/>
       <rect x="80" y="90" height="52" rx="10" fill="${C.data}">${anim('width', `0;${fillW};${fillW};0`, 5, 0, 'keyTimes="0;.35;.9;1"')}</rect>
       ${ticks}
       ${T(320, 252, p('25% of 60 = 15', '25% di 60 = 15'), { size: 26, weight: 800, fill: C.good })}`,
      p('Percent means out of 100', 'Percento significa su 100'),
      310
    );
  },

  /* 10. m2m6 — Proportions a:b = c:d */
  'math-proportions': lang => {
    const p = t2(lang);
    const dur = 6;
    return frame(
      p('Fundamental property of proportions', 'Proprietà fondamentale delle proporzioni'),
      `${T(320, 140, '2 : 3 = 4 : 6', { size: 46, weight: 800 })}
       <path d="M262 154 Q320 202 378 154" fill="none" stroke="${C.data}" stroke-width="4">${anim('opacity', '0.3;1;0.3', dur)}</path>
       <path d="M188 92 Q320 26 452 92" fill="none" stroke="${C.gold}" stroke-width="4">${anim('opacity', '0.3;1;0.3', dur, 1.5)}</path>
       ${T(320, 44, p('extremes: 2 × 6 = 12', 'estremi: 2 × 6 = 12'), { size: 24, fill: C.gold, weight: 800 })}
       ${T(320, 224, p('means: 3 × 4 = 12', 'medi: 3 × 4 = 12'), { size: 24, fill: C.data, weight: 800 })}
       ${T(320, 276, 'a × d = b × c', { size: 30, weight: 800, fill: C.good })}`,
      p('Product of means equals product of extremes', 'Prodotto dei medi uguale al prodotto degli estremi'),
      330
    );
  },

  /* 11. m2m7 — Negative exponents ladder */
  'math-negative-exponents': lang => {
    const p = t2(lang);
    const dur = 7.5;
    const steps: Array<[string, string, string]> = [
      ['2²', '4', C.muted],
      ['2¹', '2', C.data],
      ['2⁰', '1', C.gold],
      ['2⁻¹', '1/2', C.good],
      ['2⁻²', '1/4', C.ember]
    ];
    const items = steps.map(([pw, val, col], i) => {
      const x = 24 + i * 120;
      return `${card(x, 76, 108, 128, col, 0.1)}
        ${T(x + 54, 126, pw, { size: 28, weight: 800, fill: col })}
        ${T(x + 54, 178, `= ${val}`, { size: 24, weight: 800 })}
        ${showDuring(i * 0.19, i * 0.19 + 0.17, dur, `<rect x="${x}" y="76" width="108" height="128" rx="16" fill="none" stroke="${col}" stroke-width="5"/>`)}`;
    }).join('');
    return frame(
      p('Powers with negative exponents', 'Potenze con esponente negativo'),
      `${T(320, 46, p('Each step right divides by 2', 'Ogni passo a destra divide per 2'), { size: 24, fill: C.gold, weight: 800 })}
       ${items}
       ${T(320, 256, 'a⁻ⁿ = 1 / aⁿ', { size: 32, weight: 800, fill: C.good })}`,
      p('Reciprocal of positive power, not negative', 'Reciproco della potenza positiva, non negativo'),
      316
    );
  },

  /* 12. m2m8 — Rounding on a number line */
  'math-rounding-line': lang => {
    const p = t2(lang);
    const x = (v: number) => 80 + (v - 3) * 480;
    return frame(
      p('Rounding numbers', 'Arrotondamento'),
      `${T(320, 56, '3.74 → 4', { size: 42, weight: 800, fill: C.good })}
       <line x1="60" y1="168" x2="580" y2="168" stroke="${C.muted}" stroke-width="5" stroke-linecap="round"/>
       <line x1="${x(3)}" y1="150" x2="${x(3)}" y2="186" stroke="${C.data}" stroke-width="5"/>
       <line x1="${x(3.5)}" y1="154" x2="${x(3.5)}" y2="182" stroke="${C.gold}" stroke-width="4"/>
       <line x1="${x(4)}" y1="150" x2="${x(4)}" y2="186" stroke="${C.good}" stroke-width="5"/>
       ${T(x(3), 218, '3', { size: 28, weight: 800, fill: C.data })}
       ${T(x(3.5), 218, '3.5', { size: 24, weight: 700, fill: C.gold })}
       ${T(x(4), 218, '4', { size: 28, weight: 800, fill: C.good })}
       <circle cy="168" r="14" fill="${C.ember}">${anim('cx', `${x(3.74)};${x(3.74)};${x(4)};${x(4)};${x(3.74)}`, 5.5, 0, 'keyTimes="0;.25;.6;.9;1"')}</circle>
       ${T(320, 266, p('0–4 stay · 5–9 round up', '0–4 resta · 5–9 aumenta di 1'), { size: 24, fill: C.gold, weight: 800 })}`,
      '',
      306
    );
  },

  /* 13. m3m3 — Subsets and power set */
  'math-subsets': lang => {
    const p = t2(lang);
    return frame(
      p('Subsets and power set', 'Sottoinsiemi e insieme delle parti'),
      `<circle cx="170" cy="150" r="110" fill="${C.data}" fill-opacity="0.1" stroke="${C.data}" stroke-width="4"/>
       <circle cx="152" cy="158" r="64" fill="${C.good}" fill-opacity="0.2" stroke="${C.good}" stroke-width="4">${anim('fill-opacity', '0.15;0.45;0.15', 3.5)}</circle>
       ${T(152, 166, 'A = {1, 2}', { size: 24, weight: 800, fill: C.good })}
       ${T(234, 114, '3', { size: 24, weight: 800 })}
       ${T(170, 74, 'B = {1, 2, 3}', { size: 22, weight: 800, fill: C.data })}
       ${card(320, 44, 296, 212, C.gold, 0.08)}
       ${T(468, 86, 'A ⊂ B', { size: 32, weight: 800, fill: C.good })}
       ${T(468, 134, p('Power set of {a, b}:', 'Insieme delle parti {a, b}:'), { size: 21, fill: C.muted })}
       ${T(468, 174, '∅, {a}, {b}, {a, b}', { size: 24, weight: 800 })}
       ${T(468, 224, '2ⁿ → 2² = 4', { size: 28, weight: 800, fill: C.gold })}`,
      p('Every element of A belongs to B', 'Ogni elemento di A appartiene a B'),
      316
    );
  },

  /* 14. m3m4 — Set difference and complement inside U */
  'math-venn-complement': lang => {
    const p = t2(lang);
    const dur = 6;
    return frame(
      p('Set difference and complement', 'Differenza e complementare tra insiemi'),
      `<rect x="44" y="34" width="552" height="224" rx="18" fill="${C.panel}" stroke="${C.muted}" stroke-width="3"/>
       ${T(74, 68, 'U', { size: 26, weight: 800, fill: C.muted })}
       <defs><clipPath id="clipB"><circle cx="380" cy="148" r="76"/></clipPath></defs>
       <circle cx="260" cy="148" r="76" fill="${C.data}" fill-opacity="0.35" stroke="${C.data}" stroke-width="4">${anim('fill-opacity', '0.45;0.1;0.45', dur)}</circle>
       <circle cx="380" cy="148" r="76" fill="${C.ember}" fill-opacity="0.18" stroke="${C.ember}" stroke-width="4"/>
       <circle cx="260" cy="148" r="76" clip-path="url(#clipB)" fill="${C.panel}"/>
       ${T(228, 156, 'A \\ B', { size: 28, weight: 800, fill: C.data })}
       ${T(414, 156, 'B', { size: 28, weight: 800, fill: C.ember })}
       ${T(520, 80, 'A′', { size: 28, weight: 800, fill: C.gold })}`,
      p('A \\ B holds elements in A outside B', 'A \\ B contiene gli elementi di A fuori da B'),
      310
    );
  },

  /* 15. m3m5 — Logic truth values */
  'math-logic-gates': lang => {
    const p = t2(lang);
    const dur = 6;
    const rows: Array<[string, string, string]> = [
      ['¬p', p('False', 'Falsa'), C.ember],
      ['p ∧ q', p('False (AND needs both)', 'Falsa (E vuole entrambe)'), C.gold],
      ['p ∨ q', p('True (OR needs one)', 'Vera (O ne basta una)'), C.good]
    ];
    const items = rows.map(([op, res, col], i) => {
      const y = 84 + i * 74;
      return `${card(24, y, 592, 58, col, 0.09)}
        ${T(84, y + 37, op, { size: 28, weight: 800, fill: col })}
        ${T(366, y + 37, res, { size: 22, weight: 700 })}
        ${showDuring(i * 0.32, i * 0.32 + 0.29, dur, `<rect x="24" y="${y}" width="592" height="58" rx="16" fill="none" stroke="${col}" stroke-width="5"/>`)}`;
    }).join('');
    return frame(
      p('Basic logic connectives', 'Connettivi logici di base'),
      `${T(320, 48, p('If p = True and q = False:', 'Se p = Vera, q = Falsa:'), { size: 24, weight: 800, fill: C.data })}${items}`,
      '',
      320
    );
  },

  /* 16. m3m6 — Relations with arrow diagrams */
  'math-relations-arrows': lang => {
    const p = t2(lang);
    const dur = 6;
    return frame(
      p('Relations between two sets', 'Relazioni tra due insiemi'),
      `<ellipse cx="160" cy="150" rx="84" ry="104" fill="${C.data}" fill-opacity="0.1" stroke="${C.data}" stroke-width="4"/>
       <ellipse cx="480" cy="150" rx="84" ry="104" fill="${C.gold}" fill-opacity="0.1" stroke="${C.gold}" stroke-width="4"/>
       ${T(160, 40, 'A', { size: 26, weight: 800, fill: C.data })}
       ${T(480, 40, 'B', { size: 26, weight: 800, fill: C.gold })}
       ${T(160, 114, '2', { size: 32, weight: 800 })}${T(160, 198, '4', { size: 32, weight: 800 })}
       ${T(480, 114, '1', { size: 32, weight: 800 })}${T(480, 198, '3', { size: 32, weight: 800 })}
       <g>${arrow(194, 108, 444, 108, C.good, 4)}${anim('opacity', '0.25;1;0.25', dur, 0)}</g>
       <g>${arrow(194, 186, 444, 118, C.good, 4)}${anim('opacity', '0.25;1;0.25', dur, 0.8)}</g>
       <g>${arrow(194, 194, 444, 194, C.good, 4)}${anim('opacity', '0.25;1;0.25', dur, 1.6)}</g>`,
      p('Relation: x is greater than y', 'Relazione: x è maggiore di y'),
      306
    );
  },

  /* 17. m3m7 — Quantifiers ∀ and ∃ */
  'math-quantifiers': lang => {
    const p = t2(lang);
    const allDots = [0, 1, 2, 3].map(i =>
      `<circle cx="${72 + i * 54}" cy="176" r="18" fill="${C.good}">${anim('fill-opacity', '0.35;1;0.35', 3.5)}</circle>`
    ).join('');
    const oneDots = [0, 1, 2, 3].map(i =>
      `<circle cx="${386 + i * 54}" cy="176" r="18" fill="${i === 2 ? C.gold : C.muted}" fill-opacity="${i === 2 ? 1 : 0.25}">${i === 2 ? anim('r', '16;22;16', 2.4) : ''}</circle>`
    ).join('');
    return frame(
      p('Universal and existential quantifiers', 'Quantificatori universale ed esistenziale'),
      `${card(20, 26, 286, 250, C.good, 0.08)}
       ${T(163, 76, '∀', { size: 46, weight: 800, fill: C.good })}
       ${T(163, 118, p('For all', 'Per ogni'), { size: 26, weight: 800 })}
       ${allDots}
       ${T(163, 240, p('Holds for every element', 'Vale per tutti'), { size: 20, fill: C.muted })}
       ${card(334, 26, 286, 250, C.gold, 0.08)}
       ${T(477, 76, '∃', { size: 46, weight: 800, fill: C.gold })}
       ${T(477, 118, p('There exists', 'Esiste almeno uno'), { size: 24, weight: 800 })}
       ${oneDots}
       ${T(477, 240, p('At least one matches', 'Almeno uno verifica'), { size: 20, fill: C.muted })}`,
      '',
      306
    );
  },

  /* 18. m4m1 — Letters as variables */
  'algebra-variables-intro': lang => {
    const p = t2(lang);
    const dur = 6;
    return frame(
      p('Variables as number boxes', 'Variabili come scatole numeriche'),
      `<rect x="50" y="96" width="120" height="86" rx="14" fill="${C.data}" fill-opacity="0.2" stroke="${C.data}" stroke-width="4"/>
       ${T(110, 82, 'x', { size: 30, weight: 800, fill: C.data })}
       ${showDuring(0.0, 0.46, dur, T(110, 152, '2', { size: 44, weight: 800 }))}
       ${showDuring(0.5, 0.96, dur, T(110, 152, '5', { size: 44, weight: 800, fill: C.gold }))}
       ${arrow(182, 139, 268, 139, C.muted, 4)}
       ${card(280, 90, 316, 98, C.gold, 0.09)}
       ${T(438, 128, '3x + 2', { size: 32, weight: 800, fill: C.gold })}
       ${showDuring(0.0, 0.46, dur, T(438, 172, '3(2) + 2 = 8', { size: 26, weight: 800, fill: C.good }))}
       ${showDuring(0.5, 0.96, dur, T(438, 172, '3(5) + 2 = 17', { size: 26, weight: 800, fill: C.good }))}`,
      p('A variable holds a number that can change', 'Una variabile contiene un numero che può variare'),
      290
    );
  },

  /* 19. m5m2 — Solving equations with brackets */
  'math-brackets-equation': lang => {
    const p = t2(lang);
    const dur = 7.5;
    const rows: Array<[string, string, string]> = [
      [p('1. Remove brackets', '1. Togli le parentesi'), '2(x + 3) = 10', C.data],
      [p('2. Expand', '2. Svolgi il prodotto'), '2x + 6 = 10', C.gold],
      [p('3. Solve for x', '3. Isola la x'), '2x = 4 → x = 2', C.good]
    ];
    const items = rows.map(([label, eq, col], i) => {
      const y = 32 + i * 78;
      return `${card(24, y, 592, 62, col, 0.08)}
        ${T(46, y + 39, label, { size: 22, anchor: 'start', fill: col, weight: 800 })}
        ${T(594, y + 40, eq, { size: 28, anchor: 'end', weight: 800 })}
        ${showDuring(i * 0.32, i * 0.32 + 0.29, dur, `<rect x="24" y="${y}" width="592" height="62" rx="16" fill="none" stroke="${col}" stroke-width="5"/>`)}`;
    }).join('');
    return frame(
      p('Equations with brackets', 'Equazioni con parentesi'),
      items,
      p('Distribute the factor outside before solving', 'Moltiplica prima di spostare i termini'),
      308
    );
  },

  /* 20. m7m1 — Angles and parallel lines */
  'math-angles-parallel': lang => {
    const p = t2(lang);
    return frame(
      p('Angles and parallel lines', 'Angoli e rette parallele'),
      `<line x1="60" y1="100" x2="580" y2="100" stroke="${C.data}" stroke-width="5"/>
       <line x1="60" y1="200" x2="580" y2="200" stroke="${C.data}" stroke-width="5"/>
       <line x1="170" y1="260" x2="470" y2="40" stroke="${C.gold}" stroke-width="5"/>
       <path d="M388 100 A34 34 0 0 1 416 80" fill="none" stroke="${C.good}" stroke-width="5">${anim('stroke-width', '3;7;3', 2.8)}</path>
       <path d="M252 200 A34 34 0 0 1 280 180" fill="none" stroke="${C.good}" stroke-width="5">${anim('stroke-width', '3;7;3', 2.8)}</path>
       ${T(432, 82, '65°', { size: 26, weight: 800, fill: C.good })}
       ${T(296, 182, '65°', { size: 26, weight: 800, fill: C.good })}
       ${T(192, 182, '115°', { size: 24, weight: 800, fill: C.ember })}
       ${T(556, 86, 'r', { size: 22, fill: C.data })}${T(556, 186, 's', { size: 22, fill: C.data })}`,
      p('Corresponding angles equal · Straight angle = 180°', 'Angoli corrispondenti uguali · Piatto = 180°'),
      316
    );
  },

  /* 21. m7m2 — Triangles and 180° angle sum */
  'math-triangles-sum': lang => {
    const p = t2(lang);
    return frame(
      p('Triangle angle sum', 'Somma degli angoli di un triangolo'),
      `<polygon points="150,210 490,210 340,66" fill="${C.data}" fill-opacity="0.14" stroke="${C.data}" stroke-width="4"/>
       ${T(210, 196, '50°', { size: 24, weight: 800, fill: C.gold })}
       ${T(340, 126, '70°', { size: 24, weight: 800, fill: C.good })}
       ${T(430, 196, '60°', { size: 24, weight: 800, fill: C.ember })}
       <rect x="110" y="238" width="116" height="28" rx="6" fill="${C.gold}" fill-opacity="0.75">${anim('fill-opacity', '0.4;0.95;0.4', 4)}</rect>
       <rect x="230" y="238" width="164" height="28" rx="6" fill="${C.good}" fill-opacity="0.75">${anim('fill-opacity', '0.4;0.95;0.4', 4, 0.5)}</rect>
       <rect x="398" y="238" width="132" height="28" rx="6" fill="${C.ember}" fill-opacity="0.75">${anim('fill-opacity', '0.4;0.95;0.4', 4, 1)}</rect>
       ${T(320, 304, '50° + 70° + 60° = 180°', { size: 28, weight: 800 })}`,
      p('Interior angles always add to 180°', 'Gli angoli interni sommano sempre 180°'),
      354
    );
  },

  /* 22. m7m3 — Pythagorean theorem 3-4-5 */
  'math-pythagoras': lang => {
    const p = t2(lang);
    return frame(
      p('Pythagorean theorem', 'Teorema di Pitagora'),
      `<rect x="128" y="102" width="72" height="72" rx="6" fill="${C.data}" fill-opacity="0.3" stroke="${C.data}" stroke-width="3">${anim('fill-opacity', '0.2;0.6;0.2', 4)}</rect>
       <rect x="200" y="174" width="96" height="96" rx="6" fill="${C.gold}" fill-opacity="0.3" stroke="${C.gold}" stroke-width="3">${anim('fill-opacity', '0.2;0.6;0.2', 4, 0.6)}</rect>
       <polygon points="200,102 200,174 296,174" fill="${C.panel}" stroke="${C.text}" stroke-width="4"/>
       <rect x="200" y="158" width="16" height="16" fill="none" stroke="${C.good}" stroke-width="3"/>
       ${T(164, 146, '3²=9', { size: 20, weight: 800, fill: C.data })}
       ${T(248, 230, '4²=16', { size: 20, weight: 800, fill: C.gold })}
       ${T(262, 128, 'c=5', { size: 22, weight: 800, fill: C.good })}
       ${card(352, 76, 260, 152, C.good, 0.1)}
       ${T(482, 126, 'a² + b² = c²', { size: 32, weight: 800, fill: C.good })}
       ${T(482, 174, '9 + 16 = 25', { size: 26, weight: 800 })}
       ${T(482, 210, 'c = √25 = 5', { size: 24, weight: 800, fill: C.gold })}`,
      p('Sum of legs squared equals hypotenuse squared', 'Somma dei quadrati dei cateti uguale al quadrato dell’ipotenusa'),
      316
    );
  },

  /* 23. m7m4 — Quadrilaterals perimeter vs area */
  'math-quadrilaterals': lang => {
    const p = t2(lang);
    return frame(
      p('Perimeter and area', 'Perimetro e area'),
      `<rect x="120" y="70" width="240" height="120" rx="6" fill="${C.data}" fill-opacity="0.22" stroke="${C.gold}" stroke-width="5">${anim('fill-opacity', '0.1;0.45;0.1', 4)}</rect>
       ${T(240, 54, '6 cm', { size: 24, weight: 800, fill: C.gold })}
       ${T(84, 138, '3 cm', { size: 24, weight: 800, fill: C.gold })}
       <circle r="10" fill="${C.ember}">
         <animate attributeName="cx" values="120;360;360;120;120" dur="5s" repeatCount="indefinite"/>
         <animate attributeName="cy" values="70;70;190;190;70" dur="5s" repeatCount="indefinite"/>
       </circle>
       ${card(396, 56, 216, 152, C.good, 0.08)}
       ${T(504, 100, p('Perimeter', 'Perimetro'), { size: 22, weight: 800, fill: C.gold })}
       ${T(504, 128, '2(6 + 3) = 18 cm', { size: 21, weight: 800 })}
       ${T(504, 166, p('Area', 'Area'), { size: 22, weight: 800, fill: C.data })}
       ${T(504, 194, '6 × 3 = 18 cm²', { size: 21, weight: 800 })}`,
      p('Perimeter is the boundary · Area is the surface', 'Il perimetro è il contorno · L’area è la superficie'),
      290
    );
  },

  /* 24. m7m5 — Circles: radius, diameter, circumference */
  'math-circle-measure': lang => {
    const p = t2(lang);
    return frame(
      p('Circles and circumference', 'Cerchio e circonferenza'),
      `<circle cx="190" cy="144" r="96" fill="${C.data}" fill-opacity="0.16" stroke="${C.data}" stroke-width="5"/>
       <circle cx="190" cy="144" r="96" fill="none" stroke="${C.gold}" stroke-width="6" stroke-dasharray="603" stroke-dashoffset="603">${anim('stroke-dashoffset', '603;0;603', 5)}</circle>
       <line x1="94" y1="144" x2="286" y2="144" stroke="${C.muted}" stroke-width="3" stroke-dasharray="8 6"/>
       <line x1="190" y1="144" x2="286" y2="144" stroke="${C.ember}" stroke-width="5"/>
       <circle cx="190" cy="144" r="7" fill="${C.text}"/>
       ${T(238, 132, 'r', { size: 26, weight: 800, fill: C.ember })}
       ${T(142, 132, 'd = 2r', { size: 22, weight: 700, fill: C.muted })}
       ${card(330, 56, 282, 176, C.gold, 0.08)}
       ${T(471, 102, p('Circumference', 'Circonferenza'), { size: 22, weight: 800, fill: C.gold })}
       ${T(471, 136, 'C = 2πr', { size: 30, weight: 800 })}
       ${T(471, 182, p('Area', 'Area'), { size: 22, weight: 800, fill: C.data })}
       ${T(471, 214, 'A = πr²', { size: 30, weight: 800 })}`,
      '',
      284
    );
  },

  /* 25. m7m6 — Statistics: mean, median, mode */
  'math-statistics-mmm': lang => {
    const p = t2(lang);
    const vals = [2, 3, 3, 7, 10];
    const bars = vals.map((v, i) => {
      const h = v * 16;
      const x = 66 + i * 74;
      const y = 224 - h;
      const col = i === 2 ? C.good : (v === 3 ? C.gold : C.data);
      return `<rect x="${x}" y="${y}" width="48" height="${h}" rx="6" fill="${col}" fill-opacity="0.75">${anim('fill-opacity', '0.45;0.95;0.45', 3.5, i * 0.25)}</rect>
        ${T(x + 24, 252, String(v), { size: 22, weight: 800 })}`;
    }).join('');
    return frame(
      p('Mean, median and mode', 'Media, mediana e moda'),
      `<line x1="48" y1="144" x2="430" y2="144" stroke="${C.ember}" stroke-width="4" stroke-dasharray="10 6"/>
       ${bars}
       ${card(448, 44, 172, 200, C.gold, 0.08)}
       ${T(534, 88, p('Mean = 5', 'Media = 5'), { size: 22, weight: 800, fill: C.ember })}
       ${T(534, 144, p('Median = 3', 'Mediana = 3'), { size: 22, weight: 800, fill: C.good })}
       ${T(534, 200, p('Mode = 3', 'Moda = 3'), { size: 22, weight: 800, fill: C.gold })}`,
      p('Sorted data: 2, 3, 3, 7, 10', 'Dati ordinati: 2, 3, 3, 7, 10'),
      310
    );
  }
};
