import type { Language } from '../types';
import { C, T, arrow, anim, move, frame, pick, showDuring, card } from './sciViz';

type Builder = (lang: Language) => string;
const t2 = (lang: Language) => (en: string, it: string) => pick(lang, en, it);

export const G5_SCIENCE_SPACE_ENERGY_BUILDERS: Record<string, Builder> = {
  /* 1. g5u-sky — The sky, atmosphere & telescope */
  'g5u-sky': lang => {
    const p = t2(lang);
    return frame(
      p('Earth atmosphere and space sky', 'Atmosfera terrestre e cielo dello spazio'),
      `<path d="M24 276 Q320 220 616 276 L616 292 L24 292 Z" fill="${C.good}" fill-opacity="0.28" stroke="${C.good}" stroke-width="2.5"/>
       <path d="M24 236 Q320 170 616 236" fill="none" stroke="${C.data}" stroke-width="4" stroke-dasharray="10 7">
         ${anim('stroke-dashoffset', '0;-34', 2.4)}
       </path>
       ${T(115, 272, p('Earth', 'Terra'), { size: 22, fill: C.good, weight: 800 })}
       ${T(320, 198, p('Atmosphere', 'Atmosfera'), { size: 22, fill: C.data, weight: 800 })}
       <circle cx="145" cy="92" r="24" fill="${C.gold}">
         ${anim('r', '23;26;23', 3)}
       </circle>
       ${T(145, 142, p('Star', 'Stella'), { size: 20, fill: C.gold, weight: 700 })}
       <circle cx="320" cy="86" r="18" fill="${C.muted}">
         ${move('0 0;0 -6;0 0', 4)}
       </circle>
       ${T(320, 134, p('Moon', 'Luna'), { size: 20, fill: C.text, weight: 700 })}
       <g transform="translate(500 94)">
         <circle cx="0" cy="0" r="16" fill="${C.ember}"/>
         <ellipse cx="0" cy="0" rx="30" ry="8" fill="none" stroke="${C.gold}" stroke-width="3"/>
         ${move('0 0;0 -5;0 0', 3.4)}
       </g>
       ${T(500, 140, p('Planet', 'Pianeta'), { size: 20, fill: C.ember, weight: 700 })}
       <line x1="170" y1="110" x2="292" y2="232" stroke="${C.gold}" stroke-width="3" stroke-dasharray="7 6" opacity="0.8">
         ${anim('stroke-dashoffset', '0;-26', 1.8)}
       </line>
       <g transform="translate(310 232) rotate(-32)">
         <rect x="-26" y="-8" width="52" height="16" rx="5" fill="${C.panel}" stroke="${C.gold}" stroke-width="2.5"/>
       </g>
       ${T(450, 268, p('Telescope', 'Telescopio'), { size: 20, fill: C.gold, weight: 800 })}`,
      p('Atmosphere shields Earth; telescopes study stars', 'L’atmosfera protegge; il telescopio osserva')
    );
  },

  /* 2. g5u-big-bang — Origin and expansion of the Universe */
  'g5u-big-bang': lang => {
    const p = t2(lang);
    return frame(
      p('Big Bang expansion of the Universe', 'Big Bang ed espansione dell’Universo'),
      `<g transform="translate(110 155)">
         <circle r="18" fill="${C.gold}">
           ${anim('r', '10;26;10', 4.2)}
         </circle>
         <circle r="38" fill="none" stroke="${C.ember}" stroke-width="3" stroke-dasharray="6 5">
           ${anim('r', '22;44;22', 4.2)}
         </circle>
       </g>
       ${T(110, 234, p('Big Bang', 'Big Bang'), { size: 22, fill: C.gold, weight: 800 })}
       ${T(110, 264, p('13.8B yrs', '13,8 mld anni'), { size: 20, fill: C.muted })}
       ${arrow(165, 155, 255, 155, C.ember, 5)}
       <g transform="translate(345 155)">
         <ellipse rx="56" ry="20" fill="${C.data}" fill-opacity="0.18" stroke="${C.data}" stroke-width="3">
           ${move('0 0;18 -8;0 0', 4.5)}
         </ellipse>
         <circle cx="0" cy="0" r="8" fill="${C.gold}"/>
         <circle cx="-26" cy="-6" r="4" fill="${C.sakura}"/>
         <circle cx="28" cy="6" r="4" fill="${C.good}"/>
       </g>
       ${T(345, 234, p('Galaxies', 'Galassie'), { size: 22, fill: C.data, weight: 800 })}
       ${arrow(425, 155, 505, 155, C.data, 5)}
       <g transform="translate(555 155)">
         <circle r="14" fill="${C.gold}"/>
         <circle cx="-30" cy="-34" r="6" fill="${C.sakura}"/>
         <circle cx="26" cy="-38" r="5" fill="${C.data}"/>
         <circle cx="32" cy="30" r="7" fill="${C.good}"/>
         <circle cx="-26" cy="34" r="5" fill="${C.ember}"/>
         ${move('0 0;8 0;0 0', 4.5)}
       </g>
       ${T(555, 234, p('Stars', 'Stelle'), { size: 22, fill: C.sakura, weight: 800 })}
       ${T(320, 50, p('Universe expands outward', 'L’Universo si espande'), { size: 24, fill: C.ember, weight: 800 })}`,
      p('Space grows and galaxies drift apart', 'Lo spazio cresce e le galassie si allontanano')
    );
  },

  /* 3. g5u-solar-system — The Sun and 8 planets */
  'g5u-solar-system': lang => {
    const p = t2(lang);
    const planets = [
      { x: 162, r: 6, col: C.muted },
      { x: 204, r: 9, col: C.gold },
      { x: 252, r: 10, col: C.data },
      { x: 300, r: 8, col: C.ember },
      { x: 368, r: 22, col: C.gold },
      { x: 444, r: 17, col: C.ember, ring: true },
      { x: 514, r: 13, col: C.data },
      { x: 572, r: 12, col: C.good }
    ];
    return frame(
      p('Solar System Sun and eight planets', 'Sistema solare Sole e otto pianeti'),
      `<circle cx="72" cy="148" r="46" fill="${C.gold}" fill-opacity="0.28" stroke="${C.gold}" stroke-width="3">
         ${anim('r', '44;48;44', 3.2)}
       </circle>
       <circle cx="72" cy="148" r="28" fill="${C.gold}"/>
       ${T(72, 224, p('Sun', 'Sole'), { size: 22, fill: C.gold, weight: 800 })}
       <line x1="126" y1="148" x2="608" y2="148" stroke="${C.line}" stroke-width="2" stroke-dasharray="5 5"/>
       ${planets.map((pl, idx) => `
         <g>
           <circle cx="${pl.x}" cy="148" r="${pl.r}" fill="${pl.col}">
             ${move(`0 0;0 ${(idx % 2 === 0 ? -8 : 8)};0 0`, 3 + idx * 0.3)}
           </circle>
           ${pl.ring ? `<ellipse cx="${pl.x}" cy="148" rx="30" ry="7" fill="none" stroke="${C.gold}" stroke-width="3">${move('0 0;0 8;0 0', 3 + idx * 0.3)}</ellipse>` : ''}
         </g>`).join('')}
       ${card(142, 206, 178, 56, C.data, 0.08)}
       ${T(231, 241, p('4 rocky inner', '4 rocciosi interni'), { size: 20, fill: C.data, weight: 700 })}
       ${card(342, 206, 260, 56, C.ember, 0.08)}
       ${T(472, 241, p('4 giant outer', '4 giganti esterni'), { size: 20, fill: C.ember, weight: 700 })}
       ${T(320, 48, p('8 planets orbit the Sun', '8 pianeti orbitano il Sole'), { size: 24, fill: C.gold, weight: 800 })}`,
      p('Gravity holds the planets in orbit', 'La gravità tiene i pianeti in orbita')
    );
  },

  /* 4. g5u-earth-movements — Rotation (24h) and Revolution (365d) */
  'g5u-earth-movements': lang => {
    const p = t2(lang);
    return frame(
      p('Earth rotation and revolution', 'Rotazione e rivoluzione terrestre'),
      `${card(22, 24, 286, 248, C.data, 0.07)}
       ${T(165, 58, p('Rotation', 'Rotazione'), { size: 24, fill: C.data, weight: 800 })}
       <circle cx="165" cy="148" r="46" fill="${C.data}" fill-opacity="0.25" stroke="${C.data}" stroke-width="3"/>
       <path d="M165 102 A46 46 0 0 1 165 194 Z" fill="${C.gold}" fill-opacity="0.45"/>
       <line x1="146" y1="88" x2="184" y2="208" stroke="${C.gold}" stroke-width="3"/>
       <ellipse cx="165" cy="148" rx="64" ry="18" fill="none" stroke="${C.ember}" stroke-width="3" stroke-dasharray="8 6">
         ${anim('stroke-dashoffset', '0;-28', 2)}
       </ellipse>
       ${T(165, 242, p('24 h · Day & Night', '24 h · Dì e Notte'), { size: 20, fill: C.text, weight: 700 })}

       ${card(332, 24, 286, 248, C.good, 0.07)}
       ${T(475, 58, p('Revolution', 'Rivoluzione'), { size: 24, fill: C.good, weight: 800 })}
       <ellipse cx="475" cy="150" rx="108" ry="56" fill="none" stroke="${C.good}" stroke-width="3" stroke-dasharray="7 5"/>
       <circle cx="475" cy="150" r="24" fill="${C.gold}"/>
       <circle cx="583" cy="150" r="13" fill="${C.data}">
         <animateTransform attributeName="transform" type="rotate" from="0 475 150" to="360 475 150" dur="6s" repeatCount="indefinite"/>
       </circle>
       ${T(475, 242, p('365 d · Seasons', '365 g · Stagioni'), { size: 20, fill: C.text, weight: 700 })}`,
      p('Axis spin makes day; Sun orbit makes seasons', 'Rotazione crea il dì; orbita crea le stagioni')
    );
  },

  /* 5. g5u-moon — Phases of the Moon */
  'g5u-moon': lang => {
    const p = t2(lang);
    const dur = 8;
    return frame(
      p('Moon phases sunlight reflection', 'Fasi lunari e luce riflessa'),
      `${T(320, 48, p('Sun shines from left →', 'Il Sole illumina da sinistra →'), { size: 22, fill: C.gold, weight: 800 })}
       ${arrow(34, 148, 96, 148, C.gold, 5)}
       <g transform="translate(170 148)">
         <circle r="32" fill="${C.panel}" stroke="${C.muted}" stroke-width="3"/>
         ${T(0, 62, p('New', 'Nuova'), { size: 20, fill: C.muted, weight: 700 })}
       </g>
       <g transform="translate(290 148)">
         <circle r="32" fill="${C.panel}" stroke="${C.data}" stroke-width="3"/>
         <path d="M0 -32 A32 32 0 0 1 0 32 Z" fill="${C.gold}"/>
         ${T(0, 62, p('1st Qtr', '1° Quarto'), { size: 20, fill: C.data, weight: 700 })}
       </g>
       <g transform="translate(415 148)">
         <circle r="32" fill="${C.gold}" stroke="${C.gold}" stroke-width="3"/>
         ${T(0, 62, p('Full', 'Piena'), { size: 20, fill: C.gold, weight: 700 })}
       </g>
       <g transform="translate(540 148)">
         <circle r="32" fill="${C.panel}" stroke="${C.ember}" stroke-width="3"/>
         <path d="M0 -32 A32 32 0 0 0 0 32 Z" fill="${C.gold}"/>
         ${T(0, 62, p('Last Qtr', 'Ult. Quarto'), { size: 20, fill: C.ember, weight: 700 })}
       </g>
       ${showDuring(0.0, 0.22, dur, '<circle cx="170" cy="148" r="40" fill="none" stroke="' + C.gold + '" stroke-width="4"/>')}
       ${showDuring(0.24, 0.46, dur, '<circle cx="290" cy="148" r="40" fill="none" stroke="' + C.gold + '" stroke-width="4"/>')}
       ${showDuring(0.48, 0.70, dur, '<circle cx="415" cy="148" r="40" fill="none" stroke="' + C.gold + '" stroke-width="4"/>')}
       ${showDuring(0.72, 0.94, dur, '<circle cx="540" cy="148" r="40" fill="none" stroke="' + C.gold + '" stroke-width="4"/>')}`,
      p('We see the lit half as Moon orbits Earth', 'Vediamo la parte illuminata lungo l’orbita')
    );
  },

  /* 6. g5u-eclipses — Solar & Lunar eclipse alignments */
  'g5u-eclipses': lang => {
    const p = t2(lang);
    return frame(
      p('Solar and lunar eclipse alignment', 'Allineamento eclissi solare e lunare'),
      `${card(22, 24, 596, 114, C.gold, 0.08)}
       ${T(130, 56, p('Solar Eclipse', 'Eclissi Solare'), { size: 21, fill: C.gold, weight: 800 })}
       <circle cx="90" cy="96" r="24" fill="${C.gold}"/>
       <polygon points="310,82 310,110 475,96" fill="${C.muted}" fill-opacity="0.35"/>
       <circle cx="310" cy="96" r="14" fill="${C.muted}">
         ${move('0 0;0 -8;0 0;0 8;0 0', 4.5)}
       </circle>
       <circle cx="490" cy="96" r="26" fill="${C.data}"/>
       ${T(556, 103, p('S - M - E', 'S - L - T'), { size: 20, fill: C.text, weight: 700 })}

       ${card(22, 154, 596, 114, C.ember, 0.08)}
       ${T(130, 186, p('Lunar Eclipse', 'Eclissi Lunare'), { size: 21, fill: C.ember, weight: 800 })}
       <circle cx="90" cy="226" r="24" fill="${C.gold}"/>
       <polygon points="310,202 310,250 495,226" fill="${C.muted}" fill-opacity="0.35"/>
       <circle cx="310" cy="226" r="26" fill="${C.data}"/>
       <circle cx="490" cy="226" r="14" fill="${C.ember}">
         ${move('0 0;0 8;0 0;0 -8;0 0', 4.5)}
       </circle>
       ${T(556, 233, p('S - E - M', 'S - T - L'), { size: 20, fill: C.text, weight: 700 })}`,
      p('One body casts a shadow onto another', 'Un corpo proietta la sua ombra sull’altro')
    );
  },

  /* 7. g5u-gravity — Gravity pulls towards centre & orbits */
  'g5u-gravity': lang => {
    const p = t2(lang);
    return frame(
      p('Gravity attraction and orbital motion', 'Attrazione gravitazionale e moto orbitale'),
      `<circle cx="235" cy="152" r="62" fill="${C.data}" fill-opacity="0.24" stroke="${C.data}" stroke-width="3.5"/>
       ${T(235, 160, p('Earth', 'Terra'), { size: 24, fill: C.data, weight: 800 })}
       <circle cx="235" cy="52" r="12" fill="${C.ember}">
         ${move('0 0;0 28;0 0', 2.6)}
       </circle>
       ${arrow(235, 68, 235, 108, C.ember, 4)}
       <circle cx="115" cy="152" r="12" fill="${C.ember}">
         ${move('0 0;28 0;0 0', 2.6)}
       </circle>
       ${arrow(132, 152, 174, 152, C.ember, 4)}
       ${card(356, 36, 256, 224, C.gold, 0.08)}
       <ellipse cx="484" cy="144" rx="88" ry="44" fill="none" stroke="${C.gold}" stroke-width="3" stroke-dasharray="6 5"/>
       <circle cx="484" cy="144" r="22" fill="${C.gold}"/>
       <circle cx="572" cy="144" r="11" fill="${C.data}">
         <animateTransform attributeName="transform" type="rotate" from="0 484 144" to="360 484 144" dur="4.2s" repeatCount="indefinite"/>
       </circle>
       ${T(484, 72, p('Keeps orbits', 'Mantiene orbite'), { size: 22, fill: C.gold, weight: 800 })}
       ${T(484, 228, p('Mass creates pull', 'La massa attrae'), { size: 20, fill: C.text, weight: 700 })}`,
      p('Gravity pulls inward and curves orbital paths', 'La gravità attira al centro e curva le orbite')
    );
  },

  /* 8. g5u-constellations — Star patterns & Polaris */
  'g5u-constellations': lang => {
    const p = t2(lang);
    const pts = [[130, 180], [210, 150], [280, 175], [350, 145], [375, 85], [470, 95], [450, 165], [350, 145]];
    const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
    return frame(
      p('Constellation star lines and Polaris', 'Costellazione linee stellari e Stella Polare'),
      `<rect x="28" y="28" width="584" height="242" rx="16" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>
       <path d="${d}" fill="none" stroke="${C.data}" stroke-width="3.5" stroke-dasharray="10 6">
         ${anim('stroke-dashoffset', '0;-32', 2.4)}
       </path>
       ${pts.slice(0, 7).map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="8" fill="${C.gold}">${anim('r', '7;10;7', 1.8 + i * 0.2)}</circle>`).join('')}
       <line x1="468" y1="95" x2="538" y2="54" stroke="${C.good}" stroke-width="3" stroke-dasharray="6 5"/>
       <circle cx="545" cy="50" r="13" fill="${C.good}">
         ${anim('r', '11;16;11', 2)}
       </circle>
       ${T(535, 92, p('North Star', 'Stella Polare'), { size: 20, fill: C.good, weight: 800 })}
       ${T(200, 92, p('Star Pattern', 'Figura Stellare'), { size: 22, fill: C.data, weight: 800 })}
       ${T(320, 240, p('Sky compass guide', 'Guida per orientarsi'), { size: 22, fill: C.gold, weight: 700 })}`,
      p('Imaginary lines link bright stars for navigation', 'Linee immaginarie collegano stelle per orientarsi')
    );
  },

  /* 9. g5u-space-exploration — Rockets, satellites & probes */
  'g5u-space-exploration': lang => {
    const p = t2(lang);
    return frame(
      p('Rockets satellites and space probes', 'Razzi satelliti e sonde spaziali'),
      `${card(22, 30, 184, 236, C.ember, 0.08)}
       ${T(114, 66, p('Rocket', 'Razzo'), { size: 22, fill: C.ember, weight: 800 })}
       <g transform="translate(114 148)">
         <polygon points="0,-46 -18,16 18,16" fill="${C.data}"/>
         <polygon points="-10,18 10,18 0,44" fill="${C.gold}">
           ${anim('opacity', '1;0.35;1', 0.5)}
         </polygon>
         ${move('0 10;0 -14;0 10', 2.4)}
       </g>
       ${T(114, 244, p('Thrust upward', 'Spinta verso l’alto'), { size: 19, fill: C.text })}

       ${card(228, 30, 184, 236, C.data, 0.08)}
       ${T(320, 66, p('Satellite', 'Satellite'), { size: 22, fill: C.data, weight: 800 })}
       <ellipse cx="320" cy="148" rx="68" ry="38" fill="none" stroke="${C.data}" stroke-width="2.5" stroke-dasharray="5 5"/>
       <circle cx="320" cy="148" r="20" fill="${C.good}"/>
       <rect x="378" y="140" width="20" height="16" rx="4" fill="${C.gold}">
         <animateTransform attributeName="transform" type="rotate" from="0 320 148" to="360 320 148" dur="4s" repeatCount="indefinite"/>
       </rect>
       ${T(320, 244, p('Orbits Earth', 'Orbita la Terra'), { size: 19, fill: C.text })}

       ${card(434, 30, 184, 236, C.gold, 0.08)}
       ${T(526, 66, p('Space Probe', 'Sonda'), { size: 22, fill: C.gold, weight: 800 })}
       <circle cx="494" cy="148" r="14" fill="${C.ember}"/>
       ${arrow(512, 148, 594, 114, C.gold, 4)}
       <circle cx="598" cy="112" r="9" fill="${C.sakura}"/>
       ${T(526, 244, p('Deep space', 'Spazio profondo'), { size: 19, fill: C.text })}`,
      p('Tools launch, orbit Earth and send data back', 'Strumenti lanciano, orbitano e inviano dati')
    );
  },

  /* 10. g5u-foucault — Pendulum shows Earth rotating beneath */
  'g5u-foucault': lang => {
    const p = t2(lang);
    return frame(
      p('Foucault pendulum shows Earth rotation', 'Pendolo di Foucault e rotazione terrestre'),
      `<line x1="320" y1="30" x2="320" y2="46" stroke="${C.line}" stroke-width="5"/>
       <circle cx="320" cy="40" r="8" fill="${C.gold}"/>
       <g transform="translate(320 40)"><g>
         <line x1="0" y1="0" x2="0" y2="178" stroke="${C.text}" stroke-width="3.5"/>
         <circle cx="0" cy="186" r="24" fill="${C.ember}" stroke="${C.gold}" stroke-width="3"/>
         <animateTransform attributeName="transform" type="rotate" values="-28 0 0;28 0 0;-28 0 0" dur="3.4s" repeatCount="indefinite"/>
       </g></g>
       <ellipse cx="320" cy="260" rx="165" ry="26" fill="${C.data}" fill-opacity="0.16" stroke="${C.data}" stroke-width="3" stroke-dasharray="9 6">
         ${anim('stroke-dashoffset', '0;-30', 2.8)}
       </ellipse>
       ${arrow(130, 260, 175, 250, C.good, 4)}
       ${arrow(510, 260, 465, 270, C.good, 4)}
       ${T(152, 128, p('Steady swing', 'Piano stabile'), { size: 22, fill: C.ember, weight: 800 })}
       ${T(505, 198, p('Floor turns', 'Suolo ruota'), { size: 22, fill: C.data, weight: 800 })}`,
      p('Pendulum keeps plane while Earth turns under it', 'Il piano resta fisso mentre la Terra ruota')
    );
  },

  /* 11. g5u-review — Universe Hierarchy Map */
  'g5u-review': lang => {
    const p = t2(lang);
    const dur = 7.2;
    const boxes = [
      { x: 26, col: C.gold, label: p('Universe', 'Universo') },
      { x: 180, col: C.sakura, label: p('Galaxies', 'Galassie') },
      { x: 334, col: C.data, label: p('Solar System', 'Sist. Solare') },
      { x: 488, col: C.good, label: p('Earth & Moon', 'Terra e Luna') }
    ];
    return frame(
      p('Universe hierarchy from cosmos to Earth', 'Gerarchia dell’Universo dal cosmo alla Terra'),
      `${T(320, 56, p('Scale of Space', 'Scale nello Spazio'), { size: 25, fill: C.gold, weight: 800 })}
       ${boxes.map((b, i) => `
         ${card(b.x, 96, 128, 126, b.col, 0.12)}
         ${T(b.x + 64, 168, b.label, { size: 19, fill: b.col, weight: 800 })}
         ${showDuring(i * 0.23, i * 0.23 + 0.21, dur, `<rect x="${b.x}" y="96" width="128" height="126" rx="16" fill="none" stroke="${b.col}" stroke-width="5"/>`)}
         ${i < 3 ? arrow(b.x + 130, 159, b.x + 150, 159, C.muted, 4) : ''}
       `).join('')}`,
      p('Galaxies hold stars; gravity links Earth & Moon', 'Le galassie contengono stelle; la gravità le unisce')
    );
  },

  /* 12. g5e-what-is-energy — Forms & transformation */
  'g5e-what-is-energy': lang => {
    const p = t2(lang);
    const dur = 6;
    return frame(
      p('Energy transforms between forms', 'Trasformazione tra forme di energia'),
      `${T(320, 48, p('Energy Changes Form', 'L’Energia Cambia Forma'), { size: 24, fill: C.gold, weight: 800 })}
       ${card(32, 92, 164, 144, C.good, 0.10)}
       ${T(114, 144, p('Chemical', 'Chimica'), { size: 22, fill: C.good, weight: 800 })}
       ${T(114, 186, p('Battery', 'Batteria'), { size: 20, fill: C.text })}
       ${arrow(204, 164, 242, 164, C.gold, 5)}
       ${card(250, 92, 144, 144, C.data, 0.10)}
       ${T(322, 144, p('Electrical', 'Elettrica'), { size: 22, fill: C.data, weight: 800 })}
       ${T(322, 186, p('Wire', 'Filo'), { size: 20, fill: C.text })}
       ${arrow(402, 164, 440, 164, C.gold, 5)}
       ${card(448, 92, 160, 144, C.ember, 0.10)}
       ${T(528, 144, p('Light + Heat', 'Luce + Calore'), { size: 22, fill: C.ember, weight: 800 })}
       ${T(528, 186, p('Torch Lamp', 'Lampadina'), { size: 20, fill: C.text })}
       <circle cx="114" cy="164" r="9" fill="${C.gold}">
         ${move('0 0;208 0;414 0', dur)}
       </circle>`,
      p('Energy is conserved as it shifts forms', 'L’energia si conserva cambiando forma')
    );
  },

  /* 13. g5e-energy-sources — Renewable vs Non-renewable */
  'g5e-energy-sources': lang => {
    const p = t2(lang);
    return frame(
      p('Renewable and non-renewable energy sources', 'Fonti di energia rinnovabili e non rinnovabili'),
      `${card(24, 28, 286, 242, C.good, 0.08)}
       ${T(167, 66, p('Renewable', 'Rinnovabili'), { size: 24, fill: C.good, weight: 800 })}
       <circle cx="105" cy="138" r="24" fill="${C.gold}">
         ${anim('r', '22;27;22', 3)}
       </circle>
       <g transform="translate(225 138)"><g>
         <line x1="0" y1="0" x2="0" y2="-32" stroke="${C.data}" stroke-width="5"/>
         <line x1="0" y1="0" x2="28" y2="16" stroke="${C.data}" stroke-width="5"/>
         <line x1="0" y1="0" x2="-28" y2="16" stroke="${C.data}" stroke-width="5"/>
         <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="3.5s" repeatCount="indefinite"/>
       </g></g>
       ${T(167, 212, p('Sun · Wind · Water', 'Sole · Vento · Acqua'), { size: 20, fill: C.text, weight: 700 })}
       ${T(167, 244, p('Replenished fast', 'Si rigenerano'), { size: 19, fill: C.good })}

       ${card(330, 28, 286, 242, C.ember, 0.08)}
       ${T(473, 66, p('Non-Renewable', 'Non Rinnovabili'), { size: 24, fill: C.ember, weight: 800 })}
       <rect x="412" y="106" width="122" height="58" rx="10" fill="${C.panel}" stroke="${C.ember}" stroke-width="3"/>
       <rect x="416" y="110" width="90" height="50" rx="6" fill="${C.ember}" fill-opacity="0.5">
         ${anim('width', '96;24;96', 5.2)}
       </rect>
       ${T(473, 212, p('Coal · Oil · Gas', 'Carbone · Petrolio'), { size: 20, fill: C.text, weight: 700 })}
       ${T(473, 244, p('Limited supply', 'Quantità limitata'), { size: 19, fill: C.ember })}`,
      p('Clean renewable flows vs finite fossil reserves', 'Flussi puliti rinnovabili vs riserve esauribili')
    );
  },

  /* 14. g5e-electricity — Closed circuit with switch & lamp */
  'g5e-electricity': lang => {
    const p = t2(lang);
    return frame(
      p('Closed electric circuit current flow', 'Circuito elettrico chiuso e corrente'),
      `<rect x="130" y="68" width="380" height="164" rx="20" fill="none" stroke="${C.data}" stroke-width="5"/>
       <rect x="96" y="116" width="68" height="68" rx="12" fill="${C.panel}" stroke="${C.good}" stroke-width="3.5"/>
       ${T(130, 158, p('Battery', 'Pila'), { size: 20, fill: C.good, weight: 800 })}
       <circle cx="510" cy="150" r="34" fill="${C.gold}" fill-opacity="0.32" stroke="${C.gold}" stroke-width="4">
         ${anim('fill-opacity', '0.18;0.55;0.18', 2.2)}
       </circle>
       ${T(510, 158, p('Lamp', 'Lampada'), { size: 19, fill: C.gold, weight: 800 })}
       <rect x="260" y="42" width="120" height="48" rx="10" fill="${C.panel}" stroke="${C.good}" stroke-width="3"/>
       ${T(320, 74, p('Closed Switch', 'Chiuso'), { size: 20, fill: C.good, weight: 800 })}
       <circle cx="164" cy="68" r="9" fill="${C.gold}">
         ${anim('cx', '164;476;476;164;164', 4)}
         ${anim('cy', '68;68;232;232;68', 4)}
       </circle>
       ${T(320, 266, p('Conductors carry current', 'I conduttori portano corrente'), { size: 21, fill: C.text, weight: 700 })}`,
      p('Charges move only along a complete closed loop', 'Le cariche scorrono solo in un circuito chiuso')
    );
  },

  /* 15. g5e-light-colours — Prism splitting white light */
  'g5e-light-colours': lang => {
    const p = t2(lang);
    const cols = ['#ff5d8f', '#ff9248', '#ffd166', '#38ef7d', '#45d8ff', '#a78bfa'];
    return frame(
      p('White light spectrum through prism', 'Spettro della luce bianca nel prisma'),
      `<line x1="40" y1="150" x2="225" y2="150" stroke="#ffffff" stroke-width="7" stroke-dasharray="16 8">
         ${anim('stroke-dashoffset', '0;-24', 1.2)}
       </line>
       ${T(115, 126, p('White Light', 'Luce Bianca'), { size: 22, fill: C.text, weight: 800 })}
       <polygon points="215,215 290,72 365,215" fill="${C.data}" fill-opacity="0.20" stroke="${C.data}" stroke-width="4"/>
       ${T(290, 250, p('Prism', 'Prisma'), { size: 22, fill: C.data, weight: 800 })}
       ${cols.map((col, i) => `
         <line x1="330" y1="138" x2="585" y2="${78 + i * 28}" stroke="${col}" stroke-width="5" stroke-dasharray="14 6">
           ${anim('stroke-dashoffset', '0;-20', 1.4)}
         </line>`).join('')}
       ${T(500, 56, p('Spectrum', 'Spettro'), { size: 24, fill: C.gold, weight: 800 })}`,
      p('White light is a mixture of rainbow colours', 'La luce bianca è formata dai colori dell’arcobaleno')
    );
  },

  /* 16. g5e-light-phenomena — Reflection vs Refraction */
  'g5e-light-phenomena': lang => {
    const p = t2(lang);
    return frame(
      p('Light reflection and refraction', 'Riflessione e rifrazione della luce'),
      `${card(22, 26, 286, 244, C.gold, 0.08)}
       ${T(165, 62, p('Reflection', 'Riflessione'), { size: 24, fill: C.gold, weight: 800 })}
       <line x1="56" y1="210" x2="274" y2="210" stroke="${C.data}" stroke-width="6"/>
       <line x1="80" y1="98" x2="165" y2="208" stroke="${C.gold}" stroke-width="4.5" stroke-dasharray="10 6">
         ${anim('stroke-dashoffset', '0;-16', 1.4)}
       </line>
       ${arrow(165, 208, 250, 98, C.gold, 4.5)}
       ${T(165, 248, p('Mirror bounces', 'Specchio rimbalza'), { size: 20, fill: C.text })}

       ${card(332, 26, 286, 244, C.data, 0.08)}
       ${T(475, 62, p('Refraction', 'Rifrazione'), { size: 24, fill: C.data, weight: 800 })}
       <rect x="352" y="156" width="246" height="66" rx="10" fill="${C.data}" fill-opacity="0.22" stroke="${C.data}" stroke-width="2.5"/>
       <line x1="395" y1="90" x2="468" y2="156" stroke="${C.gold}" stroke-width="4.5" stroke-dasharray="10 6">
         ${anim('stroke-dashoffset', '0;-16', 1.4)}
       </line>
       ${arrow(468, 156, 514, 218, C.ember, 4.5)}
       ${T(475, 248, p('Water bends light', 'L’acqua piega'), { size: 20, fill: C.text })}`,
      p('Light bounces off mirrors and bends into water', 'La luce rimbalza negli specchi e si piega in acqua')
    );
  },

  /* 17. g5e-stem-light — Shadow formation & colour wheel */
  'g5e-stem-light': lang => {
    const p = t2(lang);
    return frame(
      p('Shadow cast by opaque object', 'Ombra dietro un oggetto opaco'),
      `<circle cx="96" cy="148" r="28" fill="${C.gold}">
         ${anim('r', '26;31;26', 2.4)}
       </circle>
       ${T(96, 206, p('Torch', 'Torcia'), { size: 21, fill: C.gold, weight: 800 })}
       <line x1="126" y1="136" x2="292" y2="96" stroke="${C.gold}" stroke-width="3" stroke-dasharray="8 6"/>
       <line x1="126" y1="160" x2="292" y2="200" stroke="${C.gold}" stroke-width="3" stroke-dasharray="8 6"/>
       <rect x="292" y="96" width="26" height="104" rx="6" fill="${C.ember}" stroke="${C.text}" stroke-width="2.5"/>
       ${T(305, 232, p('Opaque', 'Opaco'), { size: 20, fill: C.ember, weight: 800 })}
       <polygon points="318,96 520,66 520,230 318,200" fill="${C.panel}" fill-opacity="0.72" stroke="${C.muted}" stroke-width="2"/>
       <rect x="520" y="48" width="16" height="202" rx="6" fill="${C.data}"/>
       ${T(424, 154, p('Shadow', 'Ombra'), { size: 24, fill: C.muted, weight: 800 })}
       ${T(556, 154, p('Screen', 'Schermo'), { size: 19, fill: C.data, weight: 700, anchor: 'start' })}`,
      p('Light travels straight; opaque objects block rays', 'La luce va dritta; gli oggetti opachi creano ombra')
    );
  },

  /* 18. g5e-sound — Vibrations & waves */
  'g5e-sound': lang => {
    const p = t2(lang);
    return frame(
      p('Sound vibrations travel as waves', 'Vibrazioni sonore si propagano come onde'),
      `<rect x="64" y="64" width="24" height="170" rx="10" fill="${C.ember}" stroke="${C.text}" stroke-width="2.5"/>
       <path d="M92 64 Q108 148 92 234" fill="none" stroke="${C.gold}" stroke-width="4">
         ${anim('d', 'M92 64 Q112 148 92 234;M92 64 Q76 148 92 234;M92 64 Q112 148 92 234', 0.9)}
       </path>
       ${T(76, 266, p('Vibrate', 'Vibra'), { size: 20, fill: C.ember, weight: 800 })}
       ${[160, 235, 310, 385].map((cx, i) => `
         <path d="M${cx} 96 Q${cx + 26} 148 ${cx} 200" fill="none" stroke="${C.data}" stroke-width="4.5" opacity="${1 - i * 0.16}">
           ${move('0 0;22 0;0 0', 1.6, i * 0.2)}
         </path>`).join('')}
       ${card(458, 92, 148, 114, C.good, 0.10)}
       ${T(532, 144, p('Ear', 'Orecchio'), { size: 24, fill: C.good, weight: 800 })}
       ${T(532, 180, p('Detects waves', 'Rileva onde'), { size: 19, fill: C.text })}
       ${T(290, 54, p('Pitch & Loudness', 'Altezza e Intensità'), { size: 24, fill: C.gold, weight: 800 })}`,
      p('Vibrating sources send waves through air to ears', 'Le vibrazioni inviano onde nell’aria fino all’orecchio')
    );
  },

  /* 19. g5e-forces — Push, pull & friction */
  'g5e-forces': lang => {
    const p = t2(lang);
    return frame(
      p('Forces push pull and friction', 'Forze di spinta attrito e gravità'),
      `<line x1="40" y1="214" x2="600" y2="214" stroke="${C.line}" stroke-width="4"/>
       <g>
         <rect x="245" y="128" width="112" height="82" rx="12" fill="${C.data}" fill-opacity="0.28" stroke="${C.data}" stroke-width="3.5"/>
         ${T(301, 176, p('Object', 'Corpo'), { size: 22, fill: C.text, weight: 800 })}
         ${move('-18 0;28 0;-18 0', 3.2)}
       </g>
       ${arrow(96, 168, 224, 168, C.good, 6)}
       ${T(160, 144, p('Push (N)', 'Spinta (N)'), { size: 22, fill: C.good, weight: 800 })}
       ${arrow(525, 198, 415, 198, C.ember, 5)}
       ${T(486, 174, p('Friction', 'Attrito'), { size: 22, fill: C.ember, weight: 800 })}
       ${arrow(301, 56, 301, 112, C.gold, 5)}
       ${T(301, 44, p('Gravity', 'Gravità'), { size: 22, fill: C.gold, weight: 800 })}`,
      p('Forces measured in newtons change motion', 'Le forze in newton cambiano il movimento')
    );
  },

  /* 20. g5e-magnetism — Attract opposite poles, repel like poles */
  'g5e-magnetism': lang => {
    const p = t2(lang);
    return frame(
      p('Magnetic poles attract and repel', 'Poli magnetici attrazione e repulsione'),
      `${card(22, 26, 286, 244, C.good, 0.08)}
       ${T(165, 62, p('Attract', 'Attraggono'), { size: 24, fill: C.good, weight: 800 })}
       <g>
         <rect x="44" y="124" width="46" height="46" rx="6" fill="${C.data}"/><rect x="90" y="124" width="46" height="46" rx="6" fill="${C.ember}"/>
         ${T(67, 155, 'S', { size: 22, weight: 800 })}${T(113, 155, 'N', { size: 22, weight: 800 })}
         ${move('0 0;16 0;0 0', 2.8)}
       </g>
       <g>
         <rect x="194" y="124" width="46" height="46" rx="6" fill="${C.data}"/><rect x="240" y="124" width="46" height="46" rx="6" fill="${C.ember}"/>
         ${T(217, 155, 'S', { size: 22, weight: 800 })}${T(263, 155, 'N', { size: 22, weight: 800 })}
         ${move('0 0;-16 0;0 0', 2.8)}
       </g>
       ${T(165, 226, p('N + S pull', 'N + S attirano'), { size: 21, fill: C.text })}

       ${card(332, 26, 286, 244, C.bad, 0.08)}
       ${T(475, 62, p('Repel', 'Respingono'), { size: 24, fill: C.bad, weight: 800 })}
       <g>
         <rect x="358" y="124" width="44" height="46" rx="6" fill="${C.data}"/><rect x="402" y="124" width="44" height="46" rx="6" fill="${C.ember}"/>
         ${T(380, 155, 'S', { size: 22, weight: 800 })}${T(424, 155, 'N', { size: 22, weight: 800 })}
         ${move('0 0;-14 0;0 0', 2.8)}
       </g>
       <g>
         <rect x="504" y="124" width="44" height="46" rx="6" fill="${C.ember}"/><rect x="548" y="124" width="44" height="46" rx="6" fill="${C.data}"/>
         ${T(526, 155, 'N', { size: 22, weight: 800 })}${T(570, 155, 'S', { size: 22, weight: 800 })}
         ${move('0 0;14 0;0 0', 2.8)}
       </g>
       ${T(475, 226, p('N + N push', 'N + N respingono'), { size: 21, fill: C.text })}`,
      p('Opposite poles attract; matching poles push apart', 'Poli opposti attraggono; poli uguali respingono')
    );
  },

  /* 21. g5e-stem-magnets — Testing magnetic vs non-magnetic metals */
  'g5e-stem-magnets': lang => {
    const p = t2(lang);
    return frame(
      p('Testing magnetic and non-magnetic materials', 'Test di materiali magnetici e non magnetici'),
      `${card(28, 36, 276, 228, C.good, 0.09)}
       ${T(166, 74, p('Magnetic ✓', 'Magnetico ✓'), { size: 23, fill: C.good, weight: 800 })}
       <circle cx="105" cy="144" r="24" fill="${C.ember}"/>
       ${T(105, 152, 'N', { size: 22, weight: 800 })}
       ${arrow(136, 144, 184, 144, C.good, 4)}
       <rect x="192" y="122" width="76" height="44" rx="8" fill="${C.panel}" stroke="${C.good}" stroke-width="3">
         ${move('12 0;-10 0;12 0', 2.4)}
       </rect>
       ${T(166, 222, p('Iron & Steel', 'Ferro e Acciaio'), { size: 21, fill: C.text })}

       ${card(336, 36, 276, 228, C.muted, 0.09)}
       ${T(474, 74, p('Non-Magnetic ✕', 'Non Magnetico ✕'), { size: 23, fill: C.muted, weight: 800 })}
       <circle cx="404" cy="144" r="24" fill="${C.data}"/>
       ${T(404, 152, 'N', { size: 22, weight: 800 })}
       <rect x="494" y="122" width="84" height="44" rx="8" fill="${C.panel}" stroke="${C.line}" stroke-width="2.5"/>
       ${T(474, 222, p('Wood · Plastic', 'Legno · Plastica'), { size: 21, fill: C.text })}`,
      p('Iron and steel stick; plastic and wood do not', 'Ferro e acciaio attratti; legno e plastica no')
    );
  },

  /* 22. g5e-levers — Simple machine: Fulcrum, Effort & Load */
  'g5e-levers': lang => {
    const p = t2(lang);
    return frame(
      p('Lever fulcrum effort and load', 'Leva fulcro forza motrice e carico'),
      `<polygon points="240,236 270,180 300,236" fill="${C.gold}"/>
       ${T(270, 266, p('Fulcrum', 'Fulcro'), { size: 22, fill: C.gold, weight: 800 })}
       <g transform="translate(270 180)"><g>
         <line x1="-186" y1="0" x2="254" y2="0" stroke="${C.data}" stroke-width="10" stroke-linecap="round"/>
         <rect x="-176" y="-52" width="70" height="52" rx="8" fill="${C.ember}" stroke="${C.text}" stroke-width="2.5"/>
         ${T(-141, -19, p('Load', 'Carico'), { size: 20, weight: 800 })}
         <animateTransform attributeName="transform" type="rotate" values="10 0 0;-12 0 0;10 0 0" dur="3.6s" repeatCount="indefinite"/>
       </g></g>
       ${arrow(524, 92, 524, 156, C.good, 6)}
       ${T(524, 74, p('Effort', 'Forza'), { size: 23, fill: C.good, weight: 800 })}`,
      p('A longer arm lets less effort lift heavy loads', 'Braccio più lungo riduce la forza per sollevare')
    );
  },

  /* 23. g5e-geopark-review — Energy, Light, Sound & Forces Map */
  'g5e-geopark-review': lang => {
    const p = t2(lang);
    const dur = 7.2;
    const pillars = [
      { x: 26, col: C.good, title: p('Energy', 'Energia'), sub: p('Transforms', 'Trasforma') },
      { x: 180, col: C.gold, title: p('Light', 'Luce'), sub: p('Reflects', 'Riflette') },
      { x: 334, col: C.data, title: p('Sound', 'Suono'), sub: p('Vibrates', 'Vibra') },
      { x: 488, col: C.ember, title: p('Forces', 'Forze'), sub: p('Push/Pull', 'Spingono') }
    ];
    return frame(
      p('Energy light sound and forces summary', 'Sintesi energia luce suono e forze'),
      `${T(320, 52, p('Geopark Science Links', 'Scienza nel Geoparco'), { size: 24, fill: C.gold, weight: 800 })}
       ${pillars.map((b, i) => `
         ${card(b.x, 86, 128, 154, b.col, 0.11)}
         ${T(b.x + 64, 144, b.title, { size: 22, fill: b.col, weight: 800 })}
         ${T(b.x + 64, 188, b.sub, { size: 19, fill: C.text })}
         ${showDuring(i * 0.23, i * 0.23 + 0.21, dur, `<rect x="${b.x}" y="86" width="128" height="154" rx="16" fill="none" stroke="${b.col}" stroke-width="5"/>`)}
       `).join('')}`,
      p('Energy, waves and forces connect Earth systems', 'Energia, onde e forze collegano l’ambiente')
    );
  }
};
