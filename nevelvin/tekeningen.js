/* Alle tekeningen van Nevelvin: eigen ontwerpen, inktlijn met arcering. */
const INKT = '#1b2433';
const rij = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const P = (d, f = 'none', x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const El = (x, y, a, b, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const oog = (x, y, r = 8) => C(x, y, r, '#fff') + C(x + r * .15, y + r * .1, r * .55, INKT, 'stroke="none"') + C(x + r * .35, y - r * .2, r * .2, '#fff', 'stroke="none"');
const ster = (x, y, r, f = '#f8d76b', e = '') => `<polygon points="${rij(10, i => { const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; return (x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a)).toFixed(1) + ' '; })}" fill="${f}" ${e}/>`;
const tandrad = (x, y, r, f) => rij(8, i => `<rect x="${x - r * .17}" y="${y - r * 1.2}" width="${r * .34}" height="${r * .5}" fill="${f}" transform="rotate(${i * 45} ${x} ${y})"/>`) + C(x, y, r, f);
/* korte arceerlijntjes langs een lijn */
const arc = (x, y, n, dx, dy, l = 9, s = 6) => `<g stroke-width="1.4" opacity=".65">${rij(n, i => P(`M${x + i * dx} ${y + i * dy}l${s} ${l}`))}</g>`;
const blad = (x, y, h, k, s = 1) => `<g transform="translate(${x} ${y}) rotate(${h}) scale(${s})">${P('M0 0C-13-14-11-34 0-46C11-34 13-14 0 0Z', k)}${P('M0 0V-36M0-12L-6-19M0-12L6-19M0-22L-5-28M0-22L5-28', 'none', 'stroke-width="1.3"')}</g>`;
const bloem = (x, y, k, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${rij(6, i => El(0, -10, 5.5, 10, k, `transform="rotate(${i * 60})"`))}${C(0, 0, 5, '#f8d76b')}</g>`;
const inkt = (vb, s, lab = '') => `<svg viewBox="${vb}" ${lab ? `role="img" aria-label="${lab}"` : 'aria-hidden="true"'}><g stroke="${INKT}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`;

const DIER = {
  /* Meester Borrel, octopus met ketel */
  breuk: P('M62 92C54 34 146 34 138 92C140 112 130 122 100 122S60 112 62 92Z', '#d9738a') + C(82, 58, 5, '#eb9daf') + C(97, 50, 3.5, '#eb9daf') + arc(118, 62, 5, 3, 7) +
    oog(86, 88, 9) + oog(114, 88, 9) + P('M92 106q8 7 16 0') + P('M70 74l20 4M130 74l-20 4') +
    P('M62 112C34 108 26 84 40 72c8-5 15 4 8 9c-4 12 8 14 24 16M138 112c28-4 36-28 22-40c-8-5-15 4-8 9c4 12-8 14-24 16', '#d9738a') +
    P('M44 128h112c4 38-16 56-56 56s-60-18-56-56Z', '#3c4a63') + El(100, 128, 60, 11, '#7fd0b5') + C(80, 126, 5, '#c4f0de') + C(118, 129, 4, '#c4f0de') + C(104, 124, 3, '#c4f0de') + arc(126, 146, 6, 4, 2, 12, 5) + P('M62 180l-7 12M138 180l7 12'),
  /* Juf Astra, egel met sterrenstekels */
  tafel: rij(11, i => { const a = Math.PI * (1.02 + i * .096), x = 100 + 66 * Math.cos(a), y = 118 + 74 * Math.sin(a); return P(`M100 118L${x} ${y}`, 'none', 'stroke-width="7"') + ster(x, y, 11); }) +
    El(100, 122, 52, 50, '#7a5a7c') + arc(66, 88, 8, 8, -1, 11, 3) + El(100, 134, 38, 36, '#f0d3b4') + oog(86, 126, 8) + oog(114, 126, 8) + El(100, 141, 6, 4.5, INKT) + P('M90 150q10 9 20 0') + C(74, 142, 5, '#e9a08c', 'stroke="none"') + C(126, 142, 5, '#e9a08c', 'stroke="none"') +
    P('M134 158L172 122', 'none', 'stroke-width="12"') + P('M134 158L172 122', 'none', 'stroke="#e2ab58" stroke-width="7"') + El(173, 121, 8, 10, '#bfe5ee', 'transform="rotate(45 173 121)"'),
  /* Heer Perkament, schildpad met boek als schild */
  getal: El(60, 164, 14, 11, '#8fae68') + El(128, 164, 14, 11, '#8fae68') + P('M28 156C22 92 60 62 96 74C130 62 160 92 154 156Q124 142 92 156Q60 142 28 156Z', '#a84a44') + P('M36 146C32 98 64 76 94 86C124 76 148 98 146 146Q120 132 92 146Q64 132 36 146Z', '#f7eed7') + P('M94 86L92 146') +
    `<g stroke-width="1.5" opacity=".7">${rij(5, i => P(`M${50 + i} ${102 + i * 8}q18-9 34-2M${102} ${100 + i * 8}q18-7 34 2`))}</g>` +
    P('M144 136C150 100 162 88 176 98C194 112 184 138 156 152Z', '#8fae68') + oog(170, 112, 7) + C(170, 112, 11, 'none') + P('M170 130q8 0 12-6') + arc(150, 122, 3, 3, 6, 5, 5) + P('M154 92q20-18 32 6q-16-8-32-6Z', '#34516f'),
  /* Madam Duit, ekster met beurs */
  geld: P('M56 150L18 184L46 184L82 164Z', '#24344f') + P('M58 112C54 70 92 56 116 76C142 98 134 168 92 170C62 170 58 142 58 112Z', '#24344f') + P('M96 104C122 104 128 160 94 166C84 142 84 120 96 104Z', '#f6f2e6') + P('M62 112C52 142 62 160 84 158C90 134 82 116 62 112Z', '#3f8f9b') + arc(64, 124, 5, 3, 6, 6, 9) +
    C(110, 78, 27, '#24344f') + P('M134 72L166 84L133 92Z', '#eaa83e') + oog(117, 74, 8) + P('M84 62q24-28 52-4q-26-4-52 4Z', '#c9504f') + ster(110, 50, 7) + P('M140 122c-16 14-18 40 6 42s30-20 8-42Z', '#b98549') + P('M136 122h20') + `<text x="147" y="153" font-size="20" font-family="Fondamento,serif" text-anchor="middle" fill="${INKT}" stroke="none">€</text>` + P('M80 170v16M98 169v17', 'none'),
  /* Tikkel, uurwerkslak */
  tijd: P('M34 172C34 148 66 150 98 150C128 150 134 124 142 104C150 88 176 94 174 116C172 158 152 174 122 174Z', '#e4a873') + P('M150 98L142 72M166 98L172 72') + oog(142, 68, 8) + oog(172, 68, 8) + P('M154 126q8 5 14-2') + tandrad(86, 108, 46, '#c98f3b') + C(86, 108, 36, '#fbf4e2') + rij(12, i => `<path d="M86 77v6" transform="rotate(${i * 30} 86 108)"/>`) + P('M86 108V86M86 108L103 116', 'none', 'stroke-width="4"') + C(86, 108, 4, '#c9504f') + arc(46, 162, 8, 9, 0, 6, 3),
  /* Graniet, mol met lantaarn */
  hoofd: P('M150 170l12-46l16 46ZM16 172l10-34l14 34Z', '#8fd3dc') + P('M52 174C42 90 66 56 96 56S152 90 140 174Z', '#5c5470') + arc(62, 100, 8, -.6, 8, 5, 8) + P('M70 174C70 128 122 128 122 174Z', '#d8c2b0') + El(96, 104, 17, 13, '#f0a9a0') + C(96, 98, 5, INKT) + C(78, 84, 11, '#d9f0f2') + C(114, 84, 11, '#d9f0f2') + P('M89 84h14') + C(79, 85, 4, INKT) + C(113, 85, 4, INKT) + P('M88 118q8 6 16 0') +
    P('M62 66C64 28 128 28 130 66Z', '#e2ab58') + C(96, 48, 9, '#fff4b8') + P('M138 126L160 112', 'none', 'stroke-width="9"') + P('M160 112v10M150 122h20v26h-20Z', '#ffe58a') + P('M160 142c-7-6 0-10 0-15c7 6 7 12 0 15Z', '#e8743b'),
  /* Professor Schraap, geit met krijt */
  cijfer: `<rect x="112" y="60" width="76" height="66" rx="4" fill="#2f5d52"/>` + `<g stroke="#f3f0e2" stroke-width="3">${P('M126 78h22M137 68v20M158 78h16M126 104h48M126 112h48')}</g>` + P('M46 178C44 134 60 124 80 124S118 134 116 178Z', '#3f5f8f') + P('M58 66C46 28 22 34 22 56C34 48 42 60 50 78M96 66C108 28 132 34 132 56C120 48 112 60 104 78', '#d8b67c') + P('M52 82L26 92L50 100M102 82L128 92L104 100', '#efe7da') + P('M50 74C56 54 98 54 104 74C108 104 92 134 77 134S46 104 50 74Z', '#f7f2e8') + P('M66 132q11 38 22 0Z', '#d9d0c2') + oog(64, 88, 8) + oog(90, 88, 8) + P('M70 112q7 7 14 0M77 106v8') + P('M58 74l12 2M96 74l-12 2') + arc(54, 146, 5, 2, 6, 6, 8) + P('M112 150L134 132', 'none', 'stroke-width="9"') + P('M132 134l8-12', 'none', 'stroke="#fff" stroke-width="6"'),
  /* Bramel, kikker in de haag */
  tuin: P('M14 178V120q12-18 26-6q10-22 28-8q14-20 32-6q16-16 32 4q18-14 28 8q18-10 24 10V178Z', '#3d7a55') + arc(24, 130, 14, 11, 0, 7, 4) + El(100, 140, 48, 38, '#9cc456') + El(100, 154, 30, 22, '#e6edb6') + C(74, 96, 18, '#9cc456') + C(126, 96, 18, '#9cc456') + oog(74, 94, 11) + oog(126, 94, 11) + P('M68 126q32 22 64 0') + C(66, 134, 5, '#e58d7d', 'stroke="none"') + C(134, 134, 5, '#e58d7d', 'stroke="none"') + P('M78 80Q100 34 122 80Q100 70 78 80Z', '#6fa04a') + bloem(100, 56, '#f3b7c8', .8) + El(58, 172, 18, 8, '#9cc456') + El(142, 172, 18, 8, '#9cc456'),
};
const krans = k => rij(7, i => blad(22 + i * 3, 186 - i * 23, -48 + i * 5, k[i % 2], .8) + blad(178 - i * 3, 186 - i * 23, 48 - i * 5, k[(i + 1) % 2], .8)) + bloem(24, 166, k[2]) + bloem(176, 166, k[2]) + bloem(38, 52, k[2], .7) + bloem(163, 54, k[2], .7);
const portret = (id, k, naam) => inkt('0 0 200 200', krans(k) + `<g transform="translate(18 14) scale(.82)">${DIER[id]}</g>`, naam);

/* Mistmonster */
const grommel = p => inkt('0 0 240 200', `<g transform="translate(120 110) scale(${.5 + p * .5})">${P('M-96 50C-120 20-92-10-70-6C-76-50-30-70-8-50C14-84 70-62 62-18C100-22 116 24 90 50C70 74 40 56 20 66C-10 82-34 62-50 66C-70 72-88 66-96 50Z', '#8b93b8')}${arc(-74, 20, 7, 4, 4, 12, 8)}${oog(-24, -8, 13)}${oog(24, -8, 13)}${P('M-42-28l26 8M42-28l-26 8', 'none', 'stroke-width="5"')}${P(p > .5 ? 'M-30 28Q0 6 30 28Q0 40-30 28Z' : 'M-18 26q18 12 36 0', p > .5 ? '#3b3557' : 'none')}</g>`, 'Grommelmist');

/* Toverdieren: ei, jong, groot */
const DIEREN = { vos: 'Vonkvos', draak: 'Mosdraak', haas: 'Maanhaas' };
function huisdier(s, fase) {
  const k = { vos: ['#e8743b', '#ffe3c2'], draak: ['#6fa04a', '#e6edb6'], haas: ['#a9b7dc', '#f4f3fb'] }[s] || ['#e8743b', '#ffe3c2'];
  if (!fase) return inkt('0 0 200 200', P('M50 162q50 34 100 0l8 18q-58 24-116 0Z', '#b98549') + arc(54, 168, 9, 10, 0, 10, 5) + P('M100 34C138 34 154 88 150 122C146 154 126 172 100 172S54 154 50 122C46 88 62 34 100 34Z', k[1]) + C(82, 84, 11, k[0]) + C(122, 104, 14, k[0]) + C(88, 136, 9, k[0]) + P('M58 112l14 8l10-12l12 14') + arc(128, 60, 6, 2.4, 11, 7, 6), 'Toverei');
  const oren = { vos: P('M62 74L56 22L92 54ZM138 74L144 22L108 54Z', k[0]) + P('M67 60L65 38L80 52ZM133 60L135 38L120 52Z', k[1]), draak: P('M70 60Q52 40 58 22Q76 30 84 52ZM130 60Q148 40 142 22Q124 30 116 52Z', '#d8b67c') + P('M100 46l-8-16l8-10l8 10Z', k[0]), haas: El(80, 32, 11, 32, k[0], 'transform="rotate(-9 80 32)"') + El(120, 32, 11, 32, k[0], 'transform="rotate(9 120 32)"') + El(80, 34, 5, 22, '#f0b9c4') + El(120, 34, 5, 22, '#f0b9c4') }[s] || '';
  const staart = { vos: P('M134 164C186 170 192 116 164 98C166 126 150 134 132 138Z', k[0]) + P('M164 98q20 12 16 36q-8-12-18-12Z', '#ffe58a'), draak: P('M132 166C176 178 188 144 170 126L186 120L166 108L160 128C162 146 148 148 132 144Z', k[0]), haas: C(146, 156, 14, k[1]) }[s] || '';
  const groot = fase > 1 ? P('M58 124C20 92 10 112 12 142C28 134 34 146 40 156C46 146 54 148 62 150ZM142 124C180 92 190 112 188 142C172 134 166 146 160 156C154 146 146 148 138 150Z', k[1]) : '';
  return inkt('0 0 200 200', staart + groot + El(100, 146, 40, 38, k[0]) + El(100, 154, 24, 26, k[1]) + arc(68, 132, 4, 0, 9, 4, 8) + oren + El(100, 84, 46, 40, k[0]) + P('M66 98Q100 76 134 98Q128 122 100 124Q72 122 66 98Z', k[1]) + oog(82, 82, 10) + oog(118, 82, 10) + El(100, 98, 6, 4.5, INKT) + P('M90 107q10 9 20 0') + El(80, 182, 15, 7, k[0]) + El(120, 182, 15, 7, k[0]) + (fase > 1 ? ster(100, 58, 9) + ster(30, 60, 7) + ster(172, 66, 6) : ''), DIEREN[s]);
}

/* Schatten: brons, zilver, goud */
const SCHAT = {
  breuk: k => P('M40 14h20v24l22 38q4 12-10 12H28q-14 0-10-12l22-38Z', '#e5f3f1') + P('M31 60h38l12 20q0 6-9 6H28q-9 0-9-6Z', k),
  tafel: k => P('M22 66L66 30L78 44L34 80Z', k) + C(74, 34, 12, '#bfe5ee') + P('M40 72l-8 18M46 68l14 20'),
  getal: k => P('M16 24Q34 14 50 26Q66 14 84 24V80Q66 70 50 82Q34 70 16 80Z', k) + P('M50 26V82') + ster(68, 48, 9, '#fff'),
  geld: k => C(50, 50, 34, k) + C(50, 50, 25, 'none') + P('M36 54q14-20 28 0q-14 10-28 0Z', '#fff'),
  tijd: k => tandrad(50, 52, 28, k) + C(50, 52, 18, '#fff') + P('M50 52V40M50 52l8 5'),
  hoofd: k => P('M50 10L74 36L62 88H38L26 36Z', k) + P('M26 36H74M50 10L42 36L50 88L58 36Z'),
  cijfer: k => P('M20 74L66 22L80 34L34 86Z', k) + P('M20 74l14 12'),
  tuin: k => C(34, 34, 19, k) + C(34, 34, 8, '#fff') + P('M46 46L82 82M70 70l9-9M61 61l9-9', 'none', 'stroke-width="7"'),
};
const schat = (id, n) => `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="${INKT}" stroke-width="3" stroke-linejoin="round" ${n ? '' : 'opacity=".28"'}>${SCHAT[id](['#ddd', '#c98a5b', '#c6d0dc', '#f2c33f'][n])}</g></svg>`;

/* Hoofdscène: walvis met acht toverhuizen */
function scene(open) {
  const huis = (id, naam, x, y, s) => `<a href="#" data-kamer="${id}" aria-label="${naam}"><g class="huis" transform="translate(${x} ${y})"><rect x="-44" y="-130" width="88" height="140" fill="transparent" stroke="none"/>${s}</g></a>`;
  const raam = (x, y, r = 7) => P(`M${x - r} ${y + r}V${y - r * .4}a${r} ${r} 0 0 1 ${2 * r} 0V${y + r}Z`, '#ffe58a') + P(`M${x} ${y - r}V${y + r}`, 'none', 'stroke-width="1.4"');
  const muur = '#d9cdb8';
  const h =
    huis('getal', 'Fluisterboekerij', 262, 334, P('M-34 6V-44H34V6Z', muur) + P('M-44-42Q-20-74 0-58Q20-74 44-42Q20-52 0-42Q-20-52-44-42Z', '#a84a44') + raam(-18, -18) + raam(18, -18) + P('M-6 6v-22h12v22Z', '#7a4a33')) +
    huis('geld', 'Zwevende markt', 340, 312, P('M-26 6V-30H26V6Z', muur) + P('M-34-30L-22-54H22L34-30q-8 12-17 0q-8 12-17 0q-8 12-17 0q-8 12-17 0Z', '#eaa83e') + P('M-12-54L-6-30M12-54L6-30') + El(0, -92, 20, 24, '#c9504f') + P('M-14-76L-8-54M14-76L8-54M0-68V-54') + raam(0, -8, 8)) +
    huis('tijd', 'Tandwieltoren', 418, 300, P('M-20 6L-15-90H15L20 6Z', '#c7b9a4') + P('M-24-88L0-126L24-88Z', '#34516f') + C(0, -66, 13, '#fbf4e2') + P('M0-66v-8M0-66l6 3') + tandrad(18, -30, 10, '#c98f3b') + raam(-3, -14) + arc(-15, -50, 5, -1, 9, 4, 7)) +
    huis('tafel', 'Sterrenkoepel', 500, 294, P('M-32 6V-46H32V6Z', muur) + P('M-36-46A36 36 0 0 1 36-46Z', '#3f8f9b') + P('M6-78L40-112L52-100L20-68Z', '#e2ab58') + raam(-14, -20) + raam(14, -20) + arc(-28, -64, 4, 4, -5, 9, 3)) +
    huis('breuk', 'Ketelkelder', 586, 298, P('M-34-44C-46-4-26 8 0 8S46-4 34-44Z', '#3c4a63') + El(0, -44, 38, 9, '#7fd0b5') + P('M-24-60q-12-14 0-26q10-12-2-24M4-58q12-14 0-26q-8-10 2-20', 'none', 'stroke="#c4f0de" stroke-width="5"') + raam(-14, -14) + raam(14, -14)) +
    huis('cijfer', 'Krijtzaal', 668, 312, P('M-26 6V-72H26V6Z', muur) + P('M-32-70L-8-104L34-70Z', '#7a5a7c') + `<rect x="-17" y="-60" width="34" height="24" fill="#2f5d52"/>` + P('M-10-48h8M-6-52v8M4-48h8', 'none', 'stroke="#fff" stroke-width="2"') + raam(0, -12)) +
    huis('hoofd', 'Kristalgang', 744, 334, P('M-36 6L-26-40L-14 6ZM-16 6L0-78L18 6ZM12 6L28-50L40 6Z', '#8fd3dc') + P('M0-78L4 6M28-50L26 6') + P('M-12 6a12 16 0 0 1 24 0Z', '#ffe58a')) +
    huis('tuin', 'Doolhoftuin', 186, 366, P('M-34 6Q-42-30-16-32Q-8-58 14-40Q40-38 34 6Z', '#3d7a55') + P('M-10 6v-18a10 10 0 0 1 20 0v18Z', '#ffe58a') + bloem(-20, -14, '#f3b7c8', .6) + bloem(22, -22, '#f3b7c8', .6) + arc(-14, -26, 4, 8, -2, 6, 3));
  const licht = (x, y) => `<g class="zweef">${P(`M${x - 6} ${y}h12l-2 16h-8Z`, '#ffe58a')}${P(`M${x} ${y}v-8`)}${C(x, y + 8, 18, '#ffe58a', 'opacity=".18" stroke="none"')}</g>`;
  return `<svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" role="group" aria-label="Nevelvin, de toverschool op de vliegende walvis">
<defs><linearGradient id="lu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#123c4a"/><stop offset=".62" stop-color="#3f7f86"/><stop offset="1" stop-color="#efa98a"/></linearGradient><linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b4a86"/><stop offset="1" stop-color="#3a2f63"/></linearGradient></defs>
<rect width="1000" height="560" fill="url(#lu)"/>
<g fill="#fff6d6">${rij(60, i => `<circle cx="${(i * 173) % 1000}" cy="${(i * 97) % 270}" r="${1 + i % 3 * .7}"/>`)}</g>
<circle cx="905" cy="118" r="46" fill="#fff0c9"/><circle cx="892" cy="108" r="8" fill="#ecd7a4"/><circle cx="920" cy="134" r="11" fill="#ecd7a4"/>
<g fill="#f7c9ae" opacity=".55"><ellipse cx="140" cy="490" rx="240" ry="42"/><ellipse cx="830" cy="506" rx="270" ry="46"/></g>
<g class="walvis" stroke="${INKT}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
${P('M838 392C900 372 916 330 908 282C936 306 952 300 984 270C986 330 954 352 930 366C906 412 870 440 820 446Z', 'url(#wa)')}
<g stroke-width="2.4">${h}</g>
${P('M96 408C100 352 190 336 260 334C340 304 420 294 510 294C640 294 760 326 850 390C862 408 850 430 820 446C700 508 420 536 250 500C150 480 94 456 96 408Z', 'url(#wa)')}
${P('M110 446C180 470 330 470 420 444C420 480 390 512 340 514C240 510 140 486 110 446Z', '#d9cfe6')}
<g stroke-width="1.8">${rij(6, i => P(`M${190 + i * 34} ${463 + (i > 3 ? -(i - 3) * 4 : 0)}q8 18 ${22} ${24 + (i > 1 ? 6 : 0)}`))}</g>
${P('M452 446C440 500 474 540 530 548C534 508 520 470 498 444Z', '#4b3c75')}
${P('M170 420q14-14 30 0q-15 9-30 0Z', '#fff')}${C(186, 419, 5, INKT)}${P('M164 404q20-12 42 2')}
<g opacity=".55">${arc(560, 470, 22, 11, -3, 14, 10)}${arc(570, 420, 24, 10, -.4, 9, 8)}${arc(250, 366, 14, 11, -3, 8, 6)}</g>
${rij(9, i => C(560 + i * 26, 386 + (i % 3) * 16, 4 - i % 2, '#8d7cc0', 'stroke="none"'))}
</g>
<g stroke="${INKT}" stroke-width="2">${licht(120, 210)}${licht(250, 130)}${licht(690, 110)}${licht(940, 235)}${licht(60, 90)}</g>
<g fill="#fbe3d2"><ellipse cx="300" cy="570" rx="300" ry="38"/><ellipse cx="760" cy="574" rx="320" ry="44"/></g></svg>`;
}

/* Figuren bij de sommen */
const FIG = {
  klok(u, m) { return inkt('0 0 200 200', C(100, 100, 92, '#c98f3b') + C(100, 100, 80, '#fffaf0') + rij(60, i => `<path d="M100 ${i % 5 ? 25 : 23}v${i % 5 ? 3 : 8}" stroke-width="${i % 5 ? 1.2 : 3}" transform="rotate(${i * 6} 100 100)"/>`) + rij(12, i => { const a = (i + 1) * Math.PI / 6; return `<text x="${100 + 60 * Math.sin(a)}" y="${107 - 60 * Math.cos(a)}" text-anchor="middle" font-size="19" font-family="Andika,sans-serif" font-weight="700" fill="${INKT}" stroke="none">${i + 1}</text>`; }) + `<path d="M100 104V62" stroke-width="8" transform="rotate(${u * 30 + m / 2} 100 100)"/><path d="M100 106V34" stroke="#b3403f" stroke-width="5" transform="rotate(${m * 6} 100 100)"/>` + C(100, 100, 6, INKT), 'Klok met wijzers'); },
  taart(t, n) { const p = i => { const a = i / n * 2 * Math.PI - Math.PI / 2; return `${100 + 84 * Math.cos(a)} ${100 + 84 * Math.sin(a)}`; }; return inkt('0 0 200 200', rij(n, i => P(`M100 100L${p(i)}A84 84 0 0 1 ${p(i + 1)}Z`, i < t ? '#3f9c84' : '#fffaf0')), `Schijf in ${n} gelijke delen`); },
  geld(l) { return `<div class="munten">${l.map(c => c >= 500 ? `<span class="briefje b${c / 100}">€ ${c / 100}</span>` : `<span class="munt ${c >= 100 ? 'euro' : c > 5 ? 'goud' : 'koper'}">${c >= 100 ? '€ ' + c / 100 : c + ' c'}</span>`).join('')}</div>`; },
  tuin(b, h, u, bh, hh) { // rechthoek, eventueel met hap van bh op hh rechtsboven
    const s = Math.min(230 / b, 130 / h), W = b * s, H = h * s, x = 45, y = 28, t = (X, Y, v) => `<text x="${X}" y="${Y}" text-anchor="middle" font-size="15" font-weight="700" font-family="Andika,sans-serif" fill="${INKT}" stroke="none">${v} ${u}</text>`;
    const d = bh ? `M${x} ${y}H${x + W - bh * s}V${y + hh * s}H${x + W}V${y + H}H${x}Z` : `M${x} ${y}h${W}v${H}h${-W}Z`;
    return inkt(`0 0 ${W + 100} ${H + 58}`, P(d, '#b9d98f', 'stroke="#3d7a55" stroke-width="6"') + t(x + W / 2, y + H + 23, b) + t(22, y + H / 2, h) + (bh ? t(x + W - bh * s / 2, y + hh * s - 9, bh) + t(x + W - bh * s + 28, y + hh * s / 2, hh) : ''), 'Tuin met afmetingen'); },
  cijfer(a, op, b) { return `<div class="cijferen"><span>${a}</span><span><i>${op}</i>${b}</span></div>`; },
};
