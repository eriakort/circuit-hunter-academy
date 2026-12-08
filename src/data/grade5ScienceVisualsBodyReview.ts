import type { Language } from '../types';
import { C, T, arrow, anim, move, frame, pick, showDuring, card } from './sciViz';

type Builder = (lang: Language) => string;
const t2 = (lang: Language) => (en: string, it: string) => pick(lang, en, it);

export const G5_SCIENCE_BODY_REVIEW_BUILDERS: Record<string, Builder> = {
  /* 24. g5h-one-amazing-organism — Organism hierarchy: Cell → Tissue → Organ → Organism */
  'g5h-one-amazing-organism': lang => {
    const p = t2(lang);
    const dur = 7.2;
    const levels = [
      { x: 24, col: C.data, label: p('Cell', 'Cellula') },
      { x: 178, col: C.good, label: p('Tissue', 'Tessuto') },
      { x: 332, col: C.gold, label: p('Organ', 'Organo') },
      { x: 486, col: C.ember, label: p('Organism', 'Organismo') }
    ];
    return frame(
      p('Body organization levels from cell to organism', 'Livelli di organizzazione dalla cellula all’organismo'),
      `${T(320, 56, p('Levels of Organization', 'Livelli del Corpo'), { size: 24, fill: C.gold, weight: 800 })}
       ${levels.map((b, i) => `
         ${card(b.x, 96, 130, 126, b.col, 0.11)}
         ${T(b.x + 65, 168, b.label, { size: 20, fill: b.col, weight: 800 })}
         ${showDuring(i * 0.23, i * 0.23 + 0.21, dur, `<rect x="${b.x}" y="96" width="130" height="126" rx="16" fill="none" stroke="${b.col}" stroke-width="5"/>`)}
         ${i < 3 ? arrow(b.x + 132, 159, b.x + 152, 159, C.muted, 4) : ''}
       `).join('')}`,
      p('Tiny cells build tissues, organs and systems', 'Piccole cellule formano tessuti, organi e apparati')
    );
  },

  /* 25. g5h-cells-building-blocks — Animal cell parts: membrane, cytoplasm, nucleus */
  'g5h-cells-building-blocks': lang => {
    const p = t2(lang);
    return frame(
      p('Animal cell membrane cytoplasm and nucleus', 'Cellula animale membrana citoplasma e nucleo'),
      `<ellipse cx="235" cy="158" rx="145" ry="96" fill="${C.data}" fill-opacity="0.16" stroke="${C.data}" stroke-width="5">
         ${anim('rx', '142;149;142', 3.4)}
       </ellipse>
       <circle cx="215" cy="158" r="38" fill="${C.ember}" fill-opacity="0.72" stroke="${C.gold}" stroke-width="3">
         ${anim('r', '36;41;36', 2.8)}
       </circle>
       <circle cx="290" cy="126" r="10" fill="${C.good}"/>
       <circle cx="298" cy="190" r="11" fill="${C.gold}"/>
       <circle cx="145" cy="196" r="9" fill="${C.sakura}"/>
       ${T(485, 92, p('Membrane', 'Membrana'), { size: 22, fill: C.data, weight: 800 })}
       ${arrow(418, 86, 368, 114, C.data, 3.5)}
       ${T(485, 164, p('Cytoplasm', 'Citoplasma'), { size: 22, fill: C.good, weight: 800 })}
       ${arrow(418, 158, 326, 158, C.good, 3.5)}
       ${T(485, 236, p('Nucleus', 'Nucleo'), { size: 22, fill: C.ember, weight: 800 })}
       ${arrow(418, 230, 256, 174, C.ember, 3.5)}`,
      p('The cell is the smallest living unit of the body', 'La cellula è la più piccola unità vivente')
    );
  },

  /* 26. g5h-tissues-and-organs — Tissues combine to form working organs */
  'g5h-tissues-and-organs': lang => {
    const p = t2(lang);
    return frame(
      p('Tissues combine to form organs and apparatuses', 'Tessuti diversi formano organi e apparati'),
      `${card(28, 46, 196, 62, C.ember, 0.11)}${T(126, 85, p('Muscle Tissue', 'Tess. Muscolare'), { size: 20, fill: C.ember, weight: 800 })}
       ${card(28, 126, 196, 62, C.data, 0.11)}${T(126, 165, p('Nerve Tissue', 'Tess. Nervoso'), { size: 20, fill: C.data, weight: 800 })}
       ${card(28, 206, 196, 62, C.good, 0.11)}${T(126, 245, p('Epithelial', 'Epiteliale'), { size: 20, fill: C.good, weight: 800 })}
       ${arrow(234, 77, 292, 134, C.ember, 4)}
       ${arrow(234, 157, 292, 157, C.data, 4)}
       ${arrow(234, 237, 292, 180, C.good, 4)}
       ${card(304, 92, 134, 130, C.gold, 0.14)}
       <circle cx="371" cy="144" r="22" fill="${C.ember}">
         ${anim('r', '19;25;19', 1.6)}
       </circle>
       ${T(371, 202, p('Heart Organ', 'Organo Cuore'), { size: 20, fill: C.gold, weight: 800 })}
       ${arrow(446, 157, 486, 157, C.gold, 4)}
       ${card(494, 92, 122, 130, C.sakura, 0.11)}
       ${T(555, 165, p('System', 'Apparato'), { size: 22, fill: C.sakura, weight: 800 })}`,
      p('Cooperating tissues make an organ perform its job', 'Tessuti diversi collaborano in ogni organo')
    );
  },

  /* 27. g5h-locomotor-system — Bones + Joints + Muscles move limb */
  'g5h-locomotor-system': lang => {
    const p = t2(lang);
    return frame(
      p('Locomotor system bones joint and muscle arm', 'Apparato locomotore ossa articolazione e muscoli'),
      `<line x1="170" y1="84" x2="290" y2="178" stroke="${C.text}" stroke-width="18" stroke-linecap="round"/>
       <circle cx="290" cy="178" r="16" fill="${C.gold}" stroke="${C.ember}" stroke-width="4"/>
       <g transform="translate(290 178)"><g>
         <line x1="0" y1="0" x2="148" y2="-44" stroke="${C.text}" stroke-width="15" stroke-linecap="round"/>
         <animateTransform attributeName="transform" type="rotate" values="18 0 0;-24 0 0;18 0 0" dur="3s" repeatCount="indefinite"/>
       </g></g>
       <ellipse cx="232" cy="112" rx="46" ry="18" transform="rotate(38 232 112)" fill="${C.ember}" fill-opacity="0.72" stroke="${C.ember}" stroke-width="3">
         ${anim('ry', '15;24;15', 3)}
       </ellipse>
       ${T(115, 68, p('Muscle', 'Muscolo'), { size: 22, fill: C.ember, weight: 800 })}
       ${T(290, 240, p('Joint', 'Articolazione'), { size: 22, fill: C.gold, weight: 800 })}
       ${T(495, 138, p('Bones', 'Ossa'), { size: 22, fill: C.data, weight: 800 })}`,
      p('Muscles pull bones around flexible joints', 'I muscoli tirano le ossa sulle articolazioni')
    );
  },

  /* 28. g5h-skeletal-system — Support, Protection (Skull/Ribs), Movement */
  'g5h-skeletal-system': lang => {
    const p = t2(lang);
    return frame(
      p('Skeletal system skull ribs and spine protection', 'Sistema scheletrico cranio gabbia toracica e colonna'),
      `<circle cx="195" cy="86" r="36" fill="${C.panel}" stroke="${C.text}" stroke-width="4"/>
       <circle cx="195" cy="86" r="22" fill="${C.sakura}" fill-opacity="0.4">
         ${anim('fill-opacity', '0.25;0.65;0.25', 2.4)}
       </circle>
       <line x1="195" y1="124" x2="195" y2="254" stroke="${C.text}" stroke-width="8" stroke-dasharray="10 6"/>
       <ellipse cx="195" cy="176" rx="44" ry="38" fill="none" stroke="${C.data}" stroke-width="4" stroke-dasharray="12 6"/>
       <ellipse cx="195" cy="176" rx="22" ry="18" fill="${C.ember}" fill-opacity="0.48">
         ${anim('rx', '20;26;20', 2)}
       </ellipse>
       ${card(322, 42, 290, 62, C.sakura, 0.09)}${T(467, 81, p('Skull → Brain', 'Cranio → Cervello'), { size: 21, fill: C.sakura, weight: 800 })}
       ${card(322, 122, 290, 62, C.data, 0.09)}${T(467, 161, p('Ribs → Heart/Lungs', 'Coste → Cuore/Polmoni'), { size: 20, fill: C.data, weight: 800 })}
       ${card(322, 202, 290, 62, C.gold, 0.09)}${T(467, 241, p('Spine → Support', 'Colonna → Sostegno'), { size: 21, fill: C.gold, weight: 800 })}`,
      p('206 bones shape the body and shield organs', 'Le ossa danno forma al corpo e proteggono gli organi')
    );
  },

  /* 29. g5h-muscular-system — Antagonistic pair: Contract & Relax */
  'g5h-muscular-system': lang => {
    const p = t2(lang);
    return frame(
      p('Antagonistic muscles contract and relax in pairs', 'Muscoli antagonisti contrazione e rilassamento'),
      `${card(28, 36, 276, 224, C.ember, 0.09)}
       ${T(166, 76, p('Muscle Contracts', 'Muscolo Contratto'), { size: 22, fill: C.ember, weight: 800 })}
       <ellipse cx="166" cy="148" rx="48" ry="30" fill="${C.ember}" fill-opacity="0.72" stroke="${C.gold}" stroke-width="3">
         ${anim('rx', '58;42;58', 2.8)}${anim('ry', '20;34;20', 2.8)}
       </ellipse>
       ${T(166, 220, p('Short & Thick', 'Corto e Gonfio'), { size: 21, fill: C.text })}

       ${card(336, 36, 276, 224, C.data, 0.09)}
       ${T(474, 76, p('Partner Relaxes', 'Opposto Rilassato'), { size: 22, fill: C.data, weight: 800 })}
       <ellipse cx="474" cy="148" rx="68" ry="18" fill="${C.data}" fill-opacity="0.55" stroke="${C.data}" stroke-width="3">
         ${anim('rx', '52;74;52', 2.8)}${anim('ry', '28;16;28', 2.8)}
       </ellipse>
       ${T(474, 220, p('Long & Thin', 'Lungo e Sottile'), { size: 21, fill: C.text })}`,
      p('Muscles pull in pairs: one contracts as one relaxes', 'Lavorano in coppia: uno si contrae, l’altro si rilassa')
    );
  },

  /* 30. g5h-circulatory-system — Heart pumps blood through vessels */
  'g5h-circulatory-system': lang => {
    const p = t2(lang);
    return frame(
      p('Circulatory system heart arteries and veins', 'Apparato circolatorio cuore arterie e vene'),
      `<rect x="150" y="68" width="340" height="164" rx="82" fill="none" stroke="${C.line}" stroke-width="10"/>
       <path d="M150 150 A82 82 0 0 1 232 68 L408 68 A82 82 0 0 1 490 150" fill="none" stroke="${C.ember}" stroke-width="6"/>
       <path d="M490 150 A82 82 0 0 1 408 232 L232 232 A82 82 0 0 1 150 150" fill="none" stroke="${C.data}" stroke-width="6"/>
       <circle cx="150" cy="150" r="40" fill="${C.ember}" stroke="${C.gold}" stroke-width="3">
         ${anim('r', '36;43;36', 1.4)}
       </circle>
       ${T(150, 158, p('Heart', 'Cuore'), { size: 22, weight: 800 })}
       ${card(436, 118, 160, 64, C.good, 0.14)}
       ${T(516, 157, p('Body Cells', 'Cellule'), { size: 21, fill: C.good, weight: 800 })}
       <circle cx="240" cy="68" r="10" fill="${C.gold}">
         ${anim('cx', '210;430;210', 3.4)}
         ${anim('cy', '68;68;232', 3.4)}
       </circle>
       ${T(320, 48, p('Arteries (out) · O₂', 'Arterie (uscita) · O₂'), { size: 20, fill: C.ember, weight: 800 })}
       ${T(320, 268, p('Veins (return)', 'Vene (ritorno)'), { size: 20, fill: C.data, weight: 800 })}`,
      p('The heart pumps blood carrying oxygen & nutrients', 'Il cuore pompa il sangue con ossigeno e nutrienti')
    );
  },

  /* 31. g5h-blood-stem — Blood components: Plasma, Red/White cells, Platelets */
  'g5h-blood-stem': lang => {
    const p = t2(lang);
    const dur = 7.2;
    const parts = [
      { x: 24, col: C.gold, t: p('Plasma', 'Plasma'), sub: p('Liquid carry', 'Parte liquida') },
      { x: 178, col: C.ember, t: p('Red Cells', 'Glob. Rossi'), sub: p('Carry O₂', 'Portano O₂') },
      { x: 332, col: C.data, t: p('White Cells', 'Glob. Bianchi'), sub: p('Defend body', 'Difendono') },
      { x: 486, col: C.good, t: p('Platelets', 'Piastrine'), sub: p('Clot wounds', 'Coagulano') }
    ];
    return frame(
      p('Four components of human blood', 'Quattro componenti del sangue umano'),
      `${T(320, 52, p('What Is Blood Made Of?', 'Composizione del Sangue'), { size: 24, fill: C.ember, weight: 800 })}
       ${parts.map((b, i) => `
         ${card(b.x, 86, 130, 160, b.col, 0.11)}
         <circle cx="${b.x + 65}" cy="130" r="14" fill="${b.col}">
           ${anim('r', '12;16;12', 2 + i * 0.25)}
         </circle>
         ${T(b.x + 65, 184, b.t, { size: 19, fill: b.col, weight: 800 })}
         ${T(b.x + 65, 218, b.sub, { size: 18, fill: C.text })}
         ${showDuring(i * 0.23, i * 0.23 + 0.21, dur, `<rect x="${b.x}" y="86" width="130" height="160" rx="16" fill="none" stroke="${b.col}" stroke-width="5"/>`)}
       `).join('')}`,
      p('Plasma and specialized cells serve the whole body', 'Plasma e cellule specializzate lavorano insieme')
    );
  },

  /* 32. g5h-respiratory-system — Breathing In (O2) and Out (CO2) */
  'g5h-respiratory-system': lang => {
    const p = t2(lang);
    return frame(
      p('Respiratory system lungs diaphragm breathing', 'Apparato respiratorio polmoni diaframma e gas'),
      `<line x1="250" y1="36" x2="250" y2="112" stroke="${C.data}" stroke-width="12" stroke-linecap="round"/>
       <ellipse cx="192" cy="166" rx="52" ry="64" fill="${C.sakura}" fill-opacity="0.28" stroke="${C.sakura}" stroke-width="4">
         ${anim('rx', '44;58;44', 3)}${anim('ry', '56;70;56', 3)}
       </ellipse>
       <ellipse cx="308" cy="166" rx="52" ry="64" fill="${C.sakura}" fill-opacity="0.28" stroke="${C.sakura}" stroke-width="4">
         ${anim('rx', '44;58;44', 3)}${anim('ry', '56;70;56', 3)}
       </ellipse>
       <path d="M126 254 Q250 232 374 254" fill="none" stroke="${C.gold}" stroke-width="6">
         ${anim('d', 'M126 254 Q250 230 374 254;M126 254 Q250 272 374 254;M126 254 Q250 230 374 254', 3)}
       </path>
       ${T(250, 286, p('Diaphragm', 'Diaframma'), { size: 20, fill: C.gold, weight: 800 })}
       ${card(408, 56, 206, 84, C.good, 0.11)}
       ${T(511, 92, p('Inhale → O₂', 'Inspira → O₂'), { size: 22, fill: C.good, weight: 800 })}
       ${T(511, 122, p('To alveoli', 'Agli alveoli'), { size: 19, fill: C.text })}
       ${card(408, 162, 206, 84, C.ember, 0.11)}
       ${T(511, 198, p('Exhale → CO₂', 'Espira → CO₂'), { size: 22, fill: C.ember, weight: 800 })}
       ${T(511, 228, p('Waste out', 'Scarto fuori'), { size: 19, fill: C.text })}`,
      p('Lungs exchange oxygen into blood and release CO₂', 'I polmoni portano ossigeno ed eliminano CO₂')
    );
  },

  /* 33. g5h-digestive-system — Food path: Mouth → Stomach → Intestine */
  'g5h-digestive-system': lang => {
    const p = t2(lang);
    const dur = 7.2;
    const steps = [
      { x: 24, col: C.gold, title: p('Mouth', 'Bocca'), sub: p('Chews food', 'Mastica') },
      { x: 178, col: C.data, title: p('Oesophagus', 'Esofago'), sub: p('Moves down', 'Spinge giù') },
      { x: 332, col: C.ember, title: p('Stomach', 'Stomaco'), sub: p('Breaks down', 'Scompone') },
      { x: 486, col: C.good, title: p('Intestine', 'Intestino'), sub: p('Absorbs', 'Assorbe') }
    ];
    return frame(
      p('Digestive pathway from mouth to intestine', 'Percorso digestivo dalla bocca all’intestino'),
      `${T(320, 52, p('Food → Nutrients', 'Cibo → Sostanze Nutritive'), { size: 24, fill: C.gold, weight: 800 })}
       ${steps.map((b, i) => `
         ${card(b.x, 96, 130, 140, b.col, 0.11)}
         ${T(b.x + 65, 148, b.title, { size: 20, fill: b.col, weight: 800 })}
         ${T(b.x + 65, 196, b.sub, { size: 19, fill: C.text })}
         ${showDuring(i * 0.23, i * 0.23 + 0.21, dur, `<rect x="${b.x}" y="96" width="130" height="140" rx="16" fill="none" stroke="${b.col}" stroke-width="5"/>`)}
         ${i < 3 ? arrow(b.x + 132, 166, b.x + 152, 166, C.gold, 4) : ''}
       `).join('')}`,
      p('Digestion breaks food small enough for the blood', 'La digestione riduce il cibo in nutrienti')
    );
  },

  /* 34. g5h-teeth-and-nutrition — Teeth jobs + balanced plate */
  'g5h-teeth-and-nutrition': lang => {
    const p = t2(lang);
    return frame(
      p('Types of teeth and balanced nutrition', 'Tipi di denti e alimentazione equilibrata'),
      `${card(26, 36, 286, 224, C.data, 0.09)}
       ${T(169, 76, p('Healthy Teeth', 'Denti Sani'), { size: 23, fill: C.data, weight: 800 })}
       ${T(169, 126, p('Incisors → Cut', 'Incisivi → Tagliano'), { size: 20, fill: C.gold, weight: 700 })}
       ${T(169, 168, p('Canines → Tear', 'Canini → Strappano'), { size: 20, fill: C.ember, weight: 700 })}
       ${T(169, 210, p('Molars → Grind', 'Molari → Triturano'), { size: 20, fill: C.good, weight: 700 })}

       ${card(332, 36, 282, 224, C.good, 0.09)}
       ${T(473, 76, p('Balanced Diet', 'Dieta Equilibrata'), { size: 23, fill: C.good, weight: 800 })}
       <circle cx="473" cy="166" r="56" fill="${C.panel}" stroke="${C.good}" stroke-width="4">
         ${anim('r', '53;58;53', 3)}
       </circle>
       <path d="M473 166 L473 110 A56 56 0 0 1 529 166 Z" fill="${C.gold}" fill-opacity="0.6"/>
       <path d="M473 166 L529 166 A56 56 0 0 1 417 166 Z" fill="${C.good}" fill-opacity="0.55"/>
       <path d="M473 166 L417 166 A56 56 0 0 1 473 110 Z" fill="${C.ember}" fill-opacity="0.55"/>
       ${T(473, 246, p('Varied food & water', 'Cibi vari e acqua'), { size: 19, fill: C.text })}`,
      p('Chewing starts digestion; balanced meals fuel growth', 'Masticare avvia la digestione; varietà nutre bene')
    );
  },

  /* 35. g5h-excretory-system — Kidneys filter blood & remove waste */
  'g5h-excretory-system': lang => {
    const p = t2(lang);
    return frame(
      p('Kidneys filter waste from blood', 'Reni filtrano il sangue ed eliminano scarti'),
      `${card(36, 92, 166, 114, C.ember, 0.11)}
       ${T(119, 144, p('Blood + Waste', 'Sangue + Scarti'), { size: 20, fill: C.ember, weight: 800 })}
       ${arrow(208, 149, 258, 149, C.ember, 5)}
       <ellipse cx="320" cy="149" rx="52" ry="66" fill="${C.gold}" fill-opacity="0.24" stroke="${C.gold}" stroke-width="4">
         ${anim('rx', '49;55;49', 2.6)}
       </ellipse>
       ${T(320, 156, p('Kidneys', 'Reni'), { size: 23, fill: C.gold, weight: 800 })}
       ${arrow(378, 120, 444, 96, C.good, 5)}
       ${card(452, 54, 156, 78, C.good, 0.12)}
       ${T(530, 100, p('Clean Blood', 'Sangue Pulito'), { size: 20, fill: C.good, weight: 800 })}
       ${arrow(378, 180, 444, 206, C.data, 5)}
       ${card(452, 168, 156, 78, C.data, 0.12)}
       ${T(530, 214, p('Urine Out', 'Urina Fuori'), { size: 20, fill: C.data, weight: 800 })}`,
      p('Kidneys clean blood and balance water levels', 'I reni depurano il sangue e regolano l’acqua')
    );
  },

  /* 36. g5h-reproductive-system — Life stages: Child → Growth → Adult */
  'g5h-reproductive-system': lang => {
    const p = t2(lang);
    const dur = 6.6;
    return frame(
      p('Human growth and development across life', 'Crescita sviluppo e continuità della vita'),
      `${T(320, 54, p('Growth & New Life', 'Crescita e Nuova Vita'), { size: 24, fill: C.good, weight: 800 })}
       ${card(38, 96, 166, 134, C.data, 0.11)}
       ${T(121, 154, p('Childhood', 'Infanzia'), { size: 22, fill: C.data, weight: 800 })}
       ${T(121, 194, p('Body grows', 'Il corpo cresce'), { size: 19, fill: C.text })}
       ${arrow(212, 163, 250, 163, C.gold, 4)}
       ${card(258, 96, 154, 134, C.gold, 0.11)}
       ${T(335, 154, p('Puberty', 'Pubertà'), { size: 22, fill: C.gold, weight: 800 })}
       ${T(335, 194, p('Body matures', 'Maturazione'), { size: 19, fill: C.text })}
       ${arrow(420, 163, 458, 163, C.good, 4)}
       ${card(466, 96, 146, 134, C.good, 0.11)}
       ${T(539, 154, p('Adulthood', 'Età Adulta'), { size: 21, fill: C.good, weight: 800 })}
       ${T(539, 194, p('New life', 'Nuova vita'), { size: 19, fill: C.text })}
       ${showDuring(0.0, 0.28, dur, `<rect x="38" y="96" width="166" height="134" rx="16" fill="none" stroke="${C.data}" stroke-width="5"/>`)}
       ${showDuring(0.32, 0.60, dur, `<rect x="258" y="96" width="154" height="134" rx="16" fill="none" stroke="${C.gold}" stroke-width="5"/>`)}
       ${showDuring(0.64, 0.92, dur, `<rect x="466" y="96" width="146" height="134" rx="16" fill="none" stroke="${C.good}" stroke-width="5"/>`)}`,
      p('Bodies mature gradually to continue human life', 'Il corpo cresce nel tempo e perpetua la vita')
    );
  },

  /* 37. g5h-immune-system — Barriers + White blood cells block pathogens */
  'g5h-immune-system': lang => {
    const p = t2(lang);
    return frame(
      p('Immune system shield defends against pathogens', 'Sistema immunitario difende dai patogeni'),
      `<circle cx="116" cy="152" r="24" fill="${C.bad}" stroke="${C.text}" stroke-width="2">
         ${move('0 0;96 0;0 0', 2.8)}
       </circle>
       ${T(116, 206, p('Pathogens', 'Patogeni'), { size: 21, fill: C.bad, weight: 800 })}
       <path d="M272 72 L352 96 L342 192 Q310 236 272 246 Q234 236 202 192 L192 96 Z" fill="${C.good}" fill-opacity="0.22" stroke="${C.good}" stroke-width="4.5">
         ${anim('fill-opacity', '0.16;0.38;0.16', 2.8)}
       </path>
       ${T(272, 162, p('Shield', 'Difesa'), { size: 23, fill: C.good, weight: 800 })}
       ${card(398, 48, 212, 86, C.data, 0.10)}
       ${T(504, 86, p('Skin Barrier', 'Barriera Pelle'), { size: 21, fill: C.data, weight: 800 })}
       ${T(504, 116, p('First block', 'Primo blocco'), { size: 19, fill: C.text })}
       ${card(398, 158, 212, 86, C.gold, 0.10)}
       ${T(504, 196, p('White Cells', 'Globuli Bianchi'), { size: 21, fill: C.gold, weight: 800 })}
       ${T(504, 226, p('Fight germs', 'Neutralizzano'), { size: 19, fill: C.text })}`,
      p('Skin and white blood cells protect our health', 'Pelle e globuli bianchi proteggono la salute')
    );
  },

  /* 38. g5h-nervous-system — Sense → Signal → Brain → Response */
  'g5h-nervous-system': lang => {
    const p = t2(lang);
    return frame(
      p('Nervous system signal pathway via spinal cord and brain', 'Sistema nervoso segnale lungo nervi e cervello'),
      `${card(26, 98, 140, 118, C.gold, 0.11)}
       ${T(96, 150, p('Sense', 'Senso'), { size: 22, fill: C.gold, weight: 800 })}
       ${T(96, 186, p('Input', 'Stimolo'), { size: 19, fill: C.text })}
       <line x1="170" y1="136" x2="250" y2="136" stroke="${C.data}" stroke-width="5"/>
       <circle cx="176" cy="136" r="8" fill="${C.gold}">
         ${anim('cx', '176;246;176', 2.2)}
       </circle>
       ${card(254, 86, 146, 142, C.sakura, 0.12)}
       ${T(327, 146, p('Brain', 'Cervello'), { size: 23, fill: C.sakura, weight: 800 })}
       ${T(327, 184, p('Spinal Cord', 'Midollo'), { size: 19, fill: C.text })}
       <line x1="404" y1="176" x2="482" y2="176" stroke="${C.good}" stroke-width="5"/>
       <circle cx="408" cy="176" r="8" fill="${C.good}">
         ${anim('cx', '408;476;408', 2.2)}
       </circle>
       ${card(486, 98, 128, 118, C.good, 0.11)}
       ${T(550, 150, p('Action', 'Risposta'), { size: 22, fill: C.good, weight: 800 })}
       ${T(550, 186, p('Muscles', 'Muscoli'), { size: 19, fill: C.text })}
       ${T(320, 48, p('Neurons carry rapid impulses', 'I neuroni trasmettono impulsi'), { size: 23, fill: C.data, weight: 800 })}`,
      p('Brain & nerves coordinate fast body responses', 'Cervello e nervi coordinano le risposte')
    );
  },

  /* 39. g5h-sense-organs — Five senses detect signals */
  'g5h-sense-organs': lang => {
    const p = t2(lang);
    const dur = 7.5;
    const senses = [
      { x: 24, col: C.gold, t: p('Sight', 'Vista') },
      { x: 146, col: C.data, t: p('Hearing', 'Udito') },
      { x: 268, col: C.good, t: p('Smell', 'Olfatto') },
      { x: 390, col: C.ember, t: p('Taste', 'Gusto') },
      { x: 512, col: C.sakura, t: p('Touch', 'Tatto') }
    ];
    return frame(
      p('Five human sense organs', 'I cinque organi di senso'),
      `${T(320, 56, p('Five Senses → Brain', 'Cinque Sensi → Cervello'), { size: 24, fill: C.gold, weight: 800 })}
       ${senses.map((s, i) => `
         ${card(s.x, 102, 104, 120, s.col, 0.12)}
         ${T(s.x + 52, 170, s.t, { size: 20, fill: s.col, weight: 800 })}
         ${showDuring(i * 0.18, i * 0.18 + 0.17, dur, `<rect x="${s.x}" y="102" width="104" height="120" rx="16" fill="none" stroke="${s.col}" stroke-width="5"/>`)}
       `).join('')}`,
      p('Eyes, ears, nose, tongue and skin sense the world', 'Occhi, orecchie, naso, lingua e pelle sentono')
    );
  },

  /* 40. g5h-stem-senses — Fair test: Change one factor, record safely */
  'g5h-stem-senses': lang => {
    const p = t2(lang);
    const dur = 6.6;
    return frame(
      p('Fair sensory science investigation steps', 'Indagine sensoriale controllata e sicura'),
      `${T(320, 52, p('Fair Sensory Test', 'Esperimento Controllato'), { size: 24, fill: C.data, weight: 800 })}
       ${card(32, 92, 174, 144, C.gold, 0.10)}
       ${T(119, 146, p('1 Factor', '1 Variabile'), { size: 22, fill: C.gold, weight: 800 })}
       ${T(119, 186, p('Change once', 'Cambia una sola'), { size: 19, fill: C.text })}
       ${arrow(214, 164, 244, 164, C.gold, 4)}
       ${card(250, 92, 152, 144, C.good, 0.10)}
       ${T(326, 146, p('Safe Clues', 'Prove Sicure'), { size: 21, fill: C.good, weight: 800 })}
       ${T(326, 186, p('Observe', 'Osserva bene'), { size: 19, fill: C.text })}
       ${arrow(410, 164, 440, 164, C.good, 4)}
       ${card(446, 92, 162, 144, C.data, 0.10)}
       ${T(527, 146, p('Compare', 'Confronta'), { size: 21, fill: C.data, weight: 800 })}
       ${T(527, 186, p('Record data', 'Registra dati'), { size: 19, fill: C.text })}
       ${showDuring(0.0, 0.28, dur, `<rect x="32" y="92" width="174" height="144" rx="16" fill="none" stroke="${C.gold}" stroke-width="5"/>`)}
       ${showDuring(0.32, 0.60, dur, `<rect x="250" y="92" width="152" height="144" rx="16" fill="none" stroke="${C.good}" stroke-width="5"/>`)}
       ${showDuring(0.64, 0.92, dur, `<rect x="446" y="92" width="162" height="144" rx="16" fill="none" stroke="${C.data}" stroke-width="5"/>`)}`,
      p('Change one condition safely to compare results', 'Cambia un fattore alla volta in sicurezza')
    );
  },

  /* 41. g5h-marvellous-machine — Lungs + Digestion feed Blood → Cells */
  'g5h-marvellous-machine': lang => {
    const p = t2(lang);
    return frame(
      p('Body systems work together as one team', 'Collaborazione tra sistemi del corpo umano'),
      `${card(30, 48, 174, 88, C.data, 0.11)}
       ${T(117, 100, p('Lungs (O₂)', 'Polmoni (O₂)'), { size: 21, fill: C.data, weight: 800 })}
       ${card(30, 166, 174, 88, C.gold, 0.11)}
       ${T(117, 218, p('Gut (Food)', 'Intestino'), { size: 21, fill: C.gold, weight: 800 })}
       ${arrow(212, 92, 266, 134, C.data, 4)}
       ${arrow(212, 210, 266, 168, C.gold, 4)}
       <circle cx="326" cy="152" r="52" fill="${C.ember}" fill-opacity="0.24" stroke="${C.ember}" stroke-width="4">
         ${anim('r', '49;56;49', 2)}
       </circle>
       ${T(326, 159, p('Blood', 'Sangue'), { size: 23, fill: C.ember, weight: 800 })}
       ${arrow(386, 152, 444, 152, C.good, 5)}
       ${card(452, 92, 158, 120, C.good, 0.12)}
       ${T(531, 146, p('Every Cell', 'Ogni Cellula'), { size: 21, fill: C.good, weight: 800 })}
       ${T(531, 182, p('Works well', 'Ha energia'), { size: 19, fill: C.text })}`,
      p('Respiration, digestion and circulation cooperate', 'Respirazione, digestione e sangue collaborano')
    );
  },

  /* 42. g5h-body-concept-map — Central hub connecting all systems */
  'g5h-body-concept-map': lang => {
    const p = t2(lang);
    return frame(
      p('Human body systems concept map', 'Mappa concettuale dei sistemi del corpo'),
      `${card(228, 114, 184, 72, C.gold, 0.16)}
       ${T(320, 158, p('Human Body', 'Corpo Umano'), { size: 22, fill: C.gold, weight: 800 })}
       ${card(36, 36, 166, 62, C.data, 0.1)}${T(119, 75, p('Movement', 'Movimento'), { size: 20, fill: C.data, weight: 800 })}
       ${card(438, 36, 166, 62, C.ember, 0.1)}${T(521, 75, p('Nutrition', 'Nutrizione'), { size: 20, fill: C.ember, weight: 800 })}
       ${card(36, 206, 166, 62, C.good, 0.1)}${T(119, 245, p('Protection', 'Difesa'), { size: 20, fill: C.good, weight: 800 })}
       ${card(438, 206, 166, 62, C.sakura, 0.1)}${T(521, 245, p('Control', 'Controllo'), { size: 20, fill: C.sakura, weight: 800 })}
       <line x1="204" y1="78" x2="242" y2="116" stroke="${C.data}" stroke-width="3.5" stroke-dasharray="6 4">
         ${anim('stroke-dashoffset', '0;-20', 2)}
       </line>
       <line x1="436" y1="78" x2="398" y2="116" stroke="${C.ember}" stroke-width="3.5" stroke-dasharray="6 4">
         ${anim('stroke-dashoffset', '0;-20', 2)}
       </line>
       <line x1="204" y1="224" x2="242" y2="184" stroke="${C.good}" stroke-width="3.5" stroke-dasharray="6 4">
         ${anim('stroke-dashoffset', '0;-20', 2)}
       </line>
       <line x1="436" y1="224" x2="398" y2="184" stroke="${C.sakura}" stroke-width="3.5" stroke-dasharray="6 4">
         ${anim('stroke-dashoffset', '0;-20', 2)}
       </line>`,
      p('Support, fuel, defence and control unite in life', 'Sostegno, energia, difesa e controllo uniti')
    );
  },

  /* 43. g5h-human-body-checkpoint — Final check across all 4 functions */
  'g5h-human-body-checkpoint': lang => {
    const p = t2(lang);
    const dur = 6.4;
    const checks = [
      { x: 34, y: 40, col: C.data, txt: p('Cells → Organs', 'Cellule → Organi') },
      { x: 334, y: 40, col: C.ember, txt: p('Heart & Lungs', 'Cuore e Polmoni') },
      { x: 34, y: 158, col: C.good, txt: p('Food & Kidneys', 'Cibo e Reni') },
      { x: 334, y: 158, col: C.gold, txt: p('Brain & Nerves', 'Cervello e Nervi') }
    ];
    return frame(
      p('Human body checkpoint summary', 'Verifica finale sul corpo umano'),
      `${checks.map((c, i) => `
         ${card(c.x, c.y, 272, 98, c.col, 0.11)}
         ${T(c.x + 136, c.y + 57, c.txt, { size: 22, fill: c.col, weight: 800 })}
         ${showDuring(i * 0.23, i * 0.23 + 0.21, dur, `<rect x="${c.x}" y="${c.y}" width="272" height="98" rx="16" fill="none" stroke="${c.col}" stroke-width="5"/>`)}
       `).join('')}`,
      p('Ready to explain how body systems cooperate', 'Pronti a spiegare come collaborano gli apparati')
    );
  },

  /* 44. g5x-science-self-assessment — Green / Yellow / Blue reflection guide */
  'g5x-science-self-assessment': lang => {
    const p = t2(lang);
    const dur = 6.6;
    const lights = [
      { x: 36, col: C.good, title: p('Green', 'Verde'), sub: p('Can explain', 'So spiegarlo') },
      { x: 234, col: C.gold, title: p('Yellow', 'Giallo'), sub: p('Partly clear', 'In parte') },
      { x: 432, col: C.data, title: p('Blue', 'Blu'), sub: p('Review next', 'Da ripassare') }
    ];
    return frame(
      p('Science self assessment reflection guide', 'Autovalutazione e guida alla riflessione'),
      `${T(320, 52, p('Check Your Learning', 'Controlla i Tuoi Progressi'), { size: 24, fill: C.gold, weight: 800 })}
       ${lights.map((b, i) => `
         ${card(b.x, 86, 172, 158, b.col, 0.11)}
         <circle cx="${b.x + 86}" cy="130" r="18" fill="${b.col}"/>
         ${T(b.x + 86, 182, b.title, { size: 22, fill: b.col, weight: 800 })}
         ${T(b.x + 86, 218, b.sub, { size: 19, fill: C.text })}
         ${showDuring(i * 0.30, i * 0.30 + 0.26, dur, `<rect x="${b.x}" y="86" width="172" height="158" rx="16" fill="none" stroke="${b.col}" stroke-width="5"/>`)}
       `).join('')}`,
      p('Mistakes guide what topic to practise next', 'Gli errori indicano cosa ripassare con cura')
    );
  },

  /* 45. g5x-science-workbook-challenge — Name, Compare, Explain, Draw */
  'g5x-science-workbook-challenge': lang => {
    const p = t2(lang);
    const dur = 7.2;
    const verbs = [
      { x: 24, col: C.good, t: p('Name', 'Nomina'), sub: p('Terms', 'Termini') },
      { x: 178, col: C.gold, t: p('Compare', 'Confronta'), sub: p('Alike/Diff', 'Simili/Diff') },
      { x: 332, col: C.ember, t: p('Explain', 'Spiega'), sub: p('Why/How', 'Come/Perché') },
      { x: 486, col: C.data, t: p('Draw', 'Disegna'), sub: p('Models', 'Modelli') }
    ];
    return frame(
      p('Scientific thinking verbs challenge', 'Azioni del pensiero scientifico nel quaderno'),
      `${T(320, 52, p('Think Like a Scientist', 'Pensa da Scienziato'), { size: 24, fill: C.data, weight: 800 })}
       ${verbs.map((v, i) => `
         ${card(v.x, 96, 130, 140, v.col, 0.11)}
         ${T(v.x + 65, 152, v.t, { size: 22, fill: v.col, weight: 800 })}
         ${T(v.x + 65, 198, v.sub, { size: 19, fill: C.text })}
         ${showDuring(i * 0.23, i * 0.23 + 0.21, dur, `<rect x="${v.x}" y="96" width="130" height="140" rx="16" fill="none" stroke="${v.col}" stroke-width="5"/>`)}
       `).join('')}`,
      p('Clear words and labelled sketches show mastery', 'Parole chiare e schizzi mostrano ciò che sai')
    );
  },

  /* 46. g5x-energy-smart-classroom — Audit → Waste → Action */
  'g5x-energy-smart-classroom': lang => {
    const p = t2(lang);
    return frame(
      p('Energy smart classroom observation and action', 'Classe attenta all’energia osserva e agisci'),
      `${card(28, 66, 174, 174, C.ember, 0.10)}
       <circle cx="115" cy="122" r="24" fill="${C.gold}" fill-opacity="0.35" stroke="${C.gold}" stroke-width="3">
         ${anim('fill-opacity', '0.2;0.7;0.2', 2)}
       </circle>
       ${T(115, 178, p('Notice Waste', 'Nota Sprechi'), { size: 20, fill: C.ember, weight: 800 })}
       ${T(115, 212, p('Empty lights', 'Luci accese'), { size: 18, fill: C.text })}
       ${arrow(210, 152, 246, 152, C.gold, 5)}
       ${card(254, 66, 156, 174, C.data, 0.10)}
       ${T(332, 134, p('Evidence', 'Prove'), { size: 21, fill: C.data, weight: 800 })}
       ${T(332, 178, p('Tally hours', 'Conta ore'), { size: 19, fill: C.text })}
       ${arrow(418, 152, 454, 152, C.good, 5)}
       ${card(462, 66, 150, 174, C.good, 0.12)}
       ${T(537, 134, p('Save Power', 'Risparmia'), { size: 21, fill: C.good, weight: 800 })}
       ${T(537, 178, p('Switch off', 'Spegni luci'), { size: 19, fill: C.text })}`,
      p('Daylight and switching off cut wasted energy', 'Luce naturale e interruttori riducono gli sprechi')
    );
  },

  /* 47. g5x-habitat-helper — Habitat needs: Food, Water, Shelter, Space */
  'g5x-habitat-helper': lang => {
    const p = t2(lang);
    const dur = 7.2;
    const needs = [
      { x: 24, col: C.good, t: p('Food', 'Cibo') },
      { x: 178, col: C.data, t: p('Water', 'Acqua') },
      { x: 332, col: C.gold, t: p('Shelter', 'Riparo') },
      { x: 486, col: C.sakura, t: p('Space', 'Spazio') }
    ];
    return frame(
      p('Four needs of every living habitat', 'Quattro bisogni di ogni habitat naturale'),
      `${T(320, 52, p('Healthy Local Habitat', 'Habitat Locale Sano'), { size: 24, fill: C.good, weight: 800 })}
       ${needs.map((n, i) => `
         ${card(n.x, 96, 130, 134, n.col, 0.12)}
         ${T(n.x + 65, 172, n.t, { size: 22, fill: n.col, weight: 800 })}
         ${showDuring(i * 0.23, i * 0.23 + 0.21, dur, `<rect x="${n.x}" y="96" width="130" height="134" rx="16" fill="none" stroke="${n.col}" stroke-width="5"/>`)}
       `).join('')}`,
      p('Simple school actions protect living spaces', 'Piccole azioni proteggono gli spazi dei viventi')
    );
  },

  /* 48. g5x-science-fair-capstone — Scientific inquiry loop */
  'g5x-science-fair-capstone': lang => {
    const p = t2(lang);
    const dur = 7.2;
    const steps = [
      { x: 24, col: C.gold, t: p('Question', 'Domanda') },
      { x: 178, col: C.data, t: p('Predict', 'Ipotesi') },
      { x: 332, col: C.good, t: p('Test', 'Prova') },
      { x: 486, col: C.ember, t: p('Share', 'Condividi') }
    ];
    return frame(
      p('Science fair inquiry cycle', 'Ciclo di ricerca per la fiera della scienza'),
      `${T(320, 52, p('Science Fair Method', 'Metodo Fiera Scientifica'), { size: 24, fill: C.gold, weight: 800 })}
       ${steps.map((s, i) => `
         ${card(s.x, 96, 130, 134, s.col, 0.11)}
         ${T(s.x + 65, 172, s.t, { size: 21, fill: s.col, weight: 800 })}
         ${showDuring(i * 0.23, i * 0.23 + 0.21, dur, `<rect x="${s.x}" y="96" width="130" height="134" rx="16" fill="none" stroke="${s.col}" stroke-width="5"/>`)}
         ${i < 3 ? arrow(s.x + 132, 163, s.x + 152, 163, C.gold, 4) : ''}
       `).join('')}`,
      p('Evidence from fair tests answers big questions', 'Le prove raccolte rispondono alle grandi domande')
    );
  },

  /* 49. g5x-stem-paper-bridge — Flat bends vs folded arch/accordion strength */
  'g5x-stem-paper-bridge': lang => {
    const p = t2(lang);
    return frame(
      p('Paper bridge flat versus folded arch strength', 'Ponte di carta piatto o piegato più resistente'),
      `${card(24, 34, 286, 232, C.bad, 0.08)}
       ${T(167, 72, p('Flat Sheet', 'Foglio Piatto'), { size: 23, fill: C.bad, weight: 800 })}
       <rect x="46" y="168" width="44" height="58" rx="6" fill="${C.muted}" fill-opacity="0.45"/>
       <rect x="244" y="168" width="44" height="58" rx="6" fill="${C.muted}" fill-opacity="0.45"/>
       <path d="M68 168 Q167 196 266 168" fill="none" stroke="${C.bad}" stroke-width="6">
         ${anim('d', 'M68 168 Q167 174 266 168;M68 168 Q167 212 266 168;M68 168 Q167 174 266 168', 2.8)}
       </path>
       ${arrow(167, 94, 167, 148, C.gold, 4)}
       ${T(167, 250, p('Bends easily', 'Si piega subito'), { size: 19, fill: C.text })}

       ${card(330, 34, 286, 232, C.good, 0.09)}
       ${T(473, 72, p('Folded / Arch', 'Pieghe / Arco'), { size: 23, fill: C.good, weight: 800 })}
       <rect x="352" y="168" width="44" height="58" rx="6" fill="${C.muted}" fill-opacity="0.45"/>
       <rect x="550" y="168" width="44" height="58" rx="6" fill="${C.muted}" fill-opacity="0.45"/>
       <polyline points="374,168 394,148 414,168 434,148 454,168 474,148 494,168 514,148 534,168 554,148 572,168" fill="none" stroke="${C.good}" stroke-width="5">
         ${anim('opacity', '0.75;1;0.75', 2.4)}
       </polyline>
       ${arrow(473, 94, 473, 134, C.gold, 4)}
       ${T(473, 250, p('Supports load', 'Sostiene il carico'), { size: 19, fill: C.good, weight: 800 })}`,
      p('Shape & folds spread weight across supports', 'Forma e pieghe distribuiscono il peso ai sostegni')
    );
  }
};
