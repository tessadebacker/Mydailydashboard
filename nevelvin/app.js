{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const h = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mooi = q => h(q).replace(/\{(\d+)\/(\d+)\}/g, '<span class="fr" role="img" aria-label="$1 op $2"><b>$1</b><i>$2</i></span>');
const KAMERS = [
  ['hoofd', 'Kristalgang', 'Hoofdrekenen', 'Graniet de mol', ['#4c9aa5', '#8fd3dc', '#e8a5b8'], ['plus en min tot 1 000', 'tot 10 000, × 10 en × 100', 'tot 100 000, × 5 en × 25'], 'Ssst, de kristallen luisteren mee.'],
  ['tafel', 'Sterrenkoepel', 'Tafels en delen', 'Juf Astra', ['#6c7fb8', '#a9b7dc', '#f0b9c4'], ['tafels tot 10', 'delen met rest', 'grote sprongen'], 'Elke tafel is een sterrenbeeld.'],
  ['getal', 'Fluisterboekerij', 'Grote getallen', 'Heer Perkament', ['#c0605a', '#e29a7c', '#f3d08a'], ['tot 10 000', 'tot 100 000', 'afronden op duizend'], 'Rustig aan. Cijfers lopen niet weg.'],
  ['geld', 'Zwevende markt', 'Geld en kommagetallen', 'Madam Duit', ['#d49a35', '#efc76f', '#c9504f'], ['geld tellen', 'wisselgeld en tienden', 'honderdsten'], 'Glimt het? Dan tel ik het.'],
  ['tijd', 'Tandwieltoren', 'Klok en tijd', 'Tikkel de slak', ['#a9743a', '#d9b36c', '#8fd3dc'], ['de klok lezen', 'hoe laat is het gedaan?', 'hoelang duurt het?'], 'Traag is ook een snelheid.'],
  ['breuk', 'Ketelkelder', 'Breuken en maten', 'Meester Borrel', ['#3f9c84', '#8ccfb4', '#d9738a'], ['stukken en maten', 'breuk van een getal', 'gelijkwaardige breuken'], 'Eén druppel te veel en het zingt.'],
  ['cijfer', 'Krijtzaal', 'Cijferen', 'Professor Schraap', ['#7a5a7c', '#b597bd', '#f3d08a'], ['optellen onder elkaar', 'aftrekken en vermenigvuldigen', 'grote maal en staartdeling'], 'Netjes onder elkaar, mèèèh.'],
  ['tuin', 'Doolhoftuin', 'Omtrek en oppervlakte', 'Bramel de kikker', ['#5f9a4a', '#a5cf74', '#f3b7c8'], ['omtrek', 'oppervlakte', 'tuinen met een hoek eruit'], 'Wie rekent, verdwaalt niet.'],
].map(([id, naam, vak, wie, k, lv, zin]) => ({ id, naam, vak, wie, k, lv, zin }));
const KM = Object.fromEntries(KAMERS.map(k => [k.id, k]));
const NACHT = { id: 'nacht', naam: 'Nachtwacht', vak: 'Alles door elkaar', wie: 'Grommelmist', k: ['#6c7299', '#8b93b8', '#f0b9c4'], lv: ['gemengd'], zin: 'Ik eet cijfers voor het ontbijt!' };
const kam = id => KM[id] || NACHT;
const GRAAD = ['Leerling', 'Gezel', 'Meester'];
const JA = ['Raak!', 'Vonken in de lucht!', 'De walvis zwaait met zijn staart.', 'Knap gerekend!', 'Dat zong juist.', 'Precies!'];
const pauze = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ik = null, les = null, klok = 0, scherm = 'wie';

/* ---- hulp ---- */
let ctx; const stil = () => { try { return localStorage.getItem('nevelvin-stil') === '1'; } catch { return false; } };
function toon(l) { if (stil()) return; try { ctx = ctx || new (window.AudioContext || webkitAudioContext)(); l.forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * .1; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .28); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .3); }); } catch { } }
const zeg = t => { const m = $('#melding'); m.textContent = t; m.className = 'aan'; clearTimeout(zeg.k); zeg.k = setTimeout(() => m.className = '', 3200); };
const vonken = () => Opslag.beurten(ik.id).reduce((s, b) => s + (+b.v || 0) + (+b.bonus || 0), 0);
const fase = v => v < 15 ? 0 : v < 150 ? 1 : 2;
const juist = b => b.a.filter(x => x.o === 1).length;
const gehaald = (id, n) => Opslag.beurten(ik.id).some(b => b.k === id && b.n === n && b.af && juist(b) / b.a.length >= .8);
const medaille = id => [3, 2, 1].find(n => gehaald(id, n)) || 0;
const magNiveau = (id, n) => n === 1 || !!ik.vrij || gehaald(id, n - 1);
const hoogste = id => [3, 2, 1].find(n => magNiveau(id, n));
const foto = () => { try { return localStorage.getItem('nevelvin-foto-' + ik.id) || ''; } catch { return ''; } };
const beeld = () => /^data:image\/(jpeg|png);base64,[\w+/=]+$/.test(foto()) ? `<img src="${foto()}" alt="">` : huisdier(ik.dier, fase(vonken()));
const dag = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const wanneer = t => new Date(t).toLocaleString('nl-BE', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const duur = s => s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60 ? s % 60 + ' s' : ''}`;
function toonScherm(naam, html, klas = '') { clearInterval(klok); scherm = naam; document.body.dataset.scherm = naam; const m = $('#scherm'); m.className = klas; m.innerHTML = html; kop(); scrollTo(0, 0); m.focus({ preventScroll: true }); }
const STAND = { toestel: 'Bewaard op dit toestel', online: 'Bewaard in je account', wacht: 'Bewaard op dit toestel, online volgt later', niet: 'Let op: bewaren lukt niet in deze browser' };
function kop() {
  $('#kop').innerHTML = `<button id="huis" class="naam">Nevelvin</button>` + (ik ? `<span class="teller"><svg viewBox="0 0 30 30" aria-hidden="true">${ster(15, 15, 13)}</svg>${vonken()}<span class="weg"> vonken</span></span><button id="logknop" class="stilknop">Logboek</button><button id="ikknop" class="gezicht" aria-label="Profiel van ${h(ik.naam)}">${beeld()}</button>` : '') + `<button id="geluid" class="stilknop" aria-pressed="${!stil()}">Geluid ${stil() ? 'uit' : 'aan'}</button>`;
  $('#huis').onclick = () => weg(ik ? thuis : wie);
  $('#geluid').onclick = () => { try { localStorage.setItem('nevelvin-stil', stil() ? '0' : '1'); } catch { } kop(); toon([660]); };
  if (ik) { $('#logknop').onclick = () => weg(logboek); $('#ikknop').onclick = () => weg(profiel); }
}
const weg = f => { if (les && les.i) bewaarLes(false); les = null; f(); };

/* ---- wie speelt er ---- */
function wie(nieuw) {
  ik = null; const l = Opslag.spelers();
  toonScherm('wie', `<div class="tafereel klein">${scene()}</div><section class="blad smal">` + (l.length && nieuw !== true
    ? `<h1>Wie komt er aan boord?</h1><div class="keuze">${l.map(p => `<button data-p="${h(p.id)}">${huisdier(p.dier, 1)}<b>${h(p.naam)}</b></button>`).join('')}</div><button id="extra" class="licht">Nieuwe leerling</button>`
    : `<h1>Welkom op Nevelvin</h1><p>Een toverschool op de rug van een walvis. Hij vliegt op vonken, en vonken maak je met rekenen.</p>
<form id="nieuw"><label for="naam">Hoe heet je?</label><input id="naam" maxlength="20" required autocomplete="off">
<fieldset><legend>Welk toverdier broed je uit?</legend><div class="keuze">${Object.entries(DIEREN).map(([k, n], i) => `<label><input type="radio" name="dier" value="${k}" ${i ? '' : 'checked'}>${huisdier(k, 1)}<b>${n}</b></label>`).join('')}</div></fieldset><button class="groot">Aan boord</button></form>`) + '</section>');
  $$('[data-p]').forEach(b => b.onclick = () => { ik = Opslag.spelers().find(p => p.id === b.dataset.p); thuis(); });
  if ($('#extra')) $('#extra').onclick = () => wie(true);
  if ($('#nieuw')) $('#nieuw').onsubmit = e => {
    e.preventDefault(); const naam = $('#naam').value.trim(); if (!naam) return;
    const id = 'p-' + Date.now().toString(36);
    Opslag.bewaar(id, { t: Date.now(), naam, dier: $('[name=dier]:checked').value, vrij: false, bel: [{ n: 100, w: 'Samen een hoofdstuk voorlezen' }, { n: 300, w: 'Filmavond' }] });
    ik = Opslag.spelers().find(p => p.id === id); toon([440, 550, 660]); thuis();
  };
}

/* ---- thuis ---- */
function thuis() {
  const v = vonken(), f = fase(v), doel = [15, 150][f], bel = (ik.bel || []).filter(b => b.n > v).sort((a, b) => a.n - b.n)[0];
  toonScherm('thuis', `<div class="tafereel">${scene()}<h1>Dag ${h(ik.naam)}, waar oefen je vandaag?</h1></div>
<section class="band dier"><div class="nest">${huisdier(ik.dier, f)}</div><div><h2>${f ? DIEREN[ik.dier] || 'Toverdier' : 'Je toverei'}</h2>
<p>${f === 0 ? `Het ei beweegt! Nog ${doel - v} vonken en het komt uit.` : f === 1 ? `Nog ${doel - v} vonken en je dier krijgt vleugels.` : 'Volgroeid, en erg trots op jou.'}</p><div class="meter"><i style="width:${Math.min(100, doel ? v / doel * 100 : 100)}%"></i></div>
${bel ? `<p>Volgende beloning bij ${bel.n} vonken: <b>${h(bel.w)}</b></p>` : ''}</div></section>
<section class="band"><h2>De acht kamers</h2><div class="kamers">${KAMERS.map(k => `<button data-kamer="${k.id}" style="--k:${k.k[0]};--l:${k.k[1]}">${portret(k.id, k.k)}<b>${k.vak}</b><span>${k.naam}</span><i class="schat">${schat(k.id, medaille(k.id))}</i></button>`).join('')}</div></section>
<section class="band nacht"><div>${grommel(1)}</div><div><h2>Nachtwacht</h2><p>Grommelmist wil de cijfers van de school opeten. Tien sommen uit alle kamers door elkaar, en elke juiste maakt hem kleiner.</p><button id="nacht" class="groot">Jaag hem weg</button></div></section>`);
  $$('[data-kamer]').forEach(b => b.onclick = e => { e.preventDefault(); kamer(b.dataset.kamer); });
  $('#nacht').onclick = () => begin('nacht', 1);
}
function kamer(id) {
  const k = KM[id], m = medaille(id);
  toonScherm('kamer', `<section class="blad breed" style="--k:${k.k[0]};--l:${k.k[1]}"><div class="gastheer">${portret(id, k.k, k.wie)}<p class="zegt">${k.zin}</p></div><div><h1>${k.naam}</h1><p>${k.vak} bij ${k.wie}. Haal 8 op 10 om de volgende graad te openen.</p>
<div class="graden">${k.lv.map((t, i) => { const open = magNiveau(id, i + 1); return `<button data-n="${i + 1}" ${open ? '' : 'disabled'}><i class="schat">${schat(id, m > i ? i + 1 : 0)}</i><span><b>${GRAAD[i]}</b>${open ? t : 'nog op slot'}</span></button>`; }).join('')}</div><button id="terug" class="licht">Terug naar de walvis</button></div></section>`);
  $$('[data-n]').forEach(b => b.onclick = () => begin(id, +b.dataset.n)); $('#terug').onclick = thuis;
}

/* ---- les ---- */
function begin(id, n) {
  les = { id: 's-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), k: id, n, t: Date.now(), s: maakLes(id, n, 10, hoogste), i: 0, a: [], v: 0 };
  vraag();
}
function bewaarLes(af) { Opslag.bewaar(les.id, { t: les.t, p: ik.id, k: les.k, n: les.n, d: Math.min(5400, Math.round((Date.now() - les.t) / 1000)), v: les.v, af, a: les.a, bonus: 0 }); }
function vraag() {
  const s = les.s[les.i], k = kam(les.k), nacht = les.k === 'nacht', g = juist(les);
  les.fout = []; les.klaar = false;
  toonScherm('les', `<section class="lesblad" style="--k:${k.k[0]};--l:${k.k[1]}"><aside>${nacht ? grommel(1 - g / 10) : portret(les.k, k.k, k.wie)}<p class="zegt" id="zegt">${les.i ? kies(['Volgende!', 'Klaar voor deze?', 'En nu deze.']) : k.zin}</p></aside>
<div class="som"><ol class="weg10" aria-label="Som ${les.i + 1} van ${les.s.length}">${les.s.map((_, i) => `<li class="${i < les.i ? 'o' + les.a[i].o : i === les.i ? 'nu' : ''}"></li>`).join('')}</ol>
<h1>${mooi(s.q)}</h1>${s.g ? `<div class="figuur">${s.g}</div>` : ''}
${s.k ? `<div class="kiezen">${s.k.map(x => `<button data-a="${h(x)}">${h(x)}</button>`).join('')}</div>`
      : `<form id="antw"><div class="vakken">${s.f.map((f, i) => `<label for="v${i}">${f.v ? `<span>${f.v}</span>` : ''}<input id="v${i}" inputmode="none" autocomplete="off" maxlength="8" aria-label="${f.v && f.v !== '€' ? f.v : 'antwoord'} ${f.n || ''}">${f.n ? `<span>${f.n}</span>` : ''}</label>`).join('')}</div>
<div class="toetsen">${['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', 'Wis'].map(t => `<button type="button" data-t="${t}">${t}</button>`).join('')}</div><button class="groot" id="ok">Klaar</button></form>`}
<div id="uitleg" aria-live="polite"></div><button class="licht" id="klad" aria-expanded="false">Kladblad</button><div id="kladvak" hidden><canvas id="doek" aria-label="Kladblad om op te tekenen"></canvas><button class="licht" id="veeg">Veeg schoon</button></div></div></section>`);
  if (s.k) $$('[data-a]').forEach(b => b.onclick = () => kijk([b.dataset.a], b));
  else {
    const v = $$('.vakken input'); let nu = v[0]; v.forEach(x => x.onfocus = () => nu = x); nu.focus({ preventScroll: true });
    $$('[data-t]').forEach(b => b.onclick = () => { if (les.klaar) return; const t = b.dataset.t; nu.value = t === 'Wis' ? nu.value.slice(0, -1) : (nu.value + t).slice(0, 8); });
    $('#antw').onsubmit = e => { e.preventDefault(); if (les.klaar) return; const leeg = v.find(x => !x.value.trim()); if (leeg) { leeg.focus({ preventScroll: true }); nu = leeg; return; } kijk(v.map(x => x.value.replace(/[\s\u00a0]/g, '').replace('.', ','))); };
  }
  klad();
}
function kijk(w, knop) {
  if (les.klaar) return;
  const s = les.s[les.i], goed = s.k ? w[0] === s.a : s.f.every((f, i) => klopt(f, w[i])), u = $('#uitleg');
  const tekst = s.k ? w[0] : w.map((x, i) => (s.f[i].v && s.f[i].v !== '€' ? s.f[i].v + ' ' : '') + x + (s.f[i].n ? ' ' + s.f[i].n : '')).join(' ');
  if (!goed) les.fout.push(tekst);
  if (!goed && les.fout.length < 2) {
    toon([220, 196]); $('#zegt').textContent = 'Bijna. Kijk nog eens goed.'; u.innerHTML = `<p class="tip"><b>Tip.</b> ${mooi(s.t)}</p>`;
    if (knop) knop.disabled = true; else { $$('.vakken input').forEach((x, i) => { if (!klopt(s.f[i], w[i])) x.value = ''; }); const x = $$('.vakken input').find(x => !x.value); x && x.focus({ preventScroll: true }); }
    return;
  }
  les.klaar = true; const o = goed ? les.fout.length ? 2 : 1 : 0; les.v += [0, 2, 1][o];
  les.a.push({ q: kaal(s.q) + (s.d ? ' ' + s.d : ''), g: goed ? tekst : '', f: [...les.fout], c: goedAntwoord(s), o, k: s.id }); les.i++; bewaarLes(false); kop();
  toon(goed ? [523, 659, 784] : [262, 220]); $('#zegt').textContent = goed ? kies(JA) : 'Geeft niets. Kijk even mee.';
  if (les.k === 'nacht' && goed) $('aside svg').outerHTML = grommel(1 - juist(les) / 10);
  $('.weg10 .nu').className = 'o' + o;
  u.innerHTML = `<div class="${goed ? 'goed' : 'mis'}"><p><b>${goed ? (o === 1 ? 'Juist, 2 vonken.' : 'Juist, 1 vonk.') : 'Het antwoord is ' + h(goedAntwoord(s)) + '.'}</b> ${mooi(s.u)}</p><button class="groot" id="verder">${les.i < les.s.length ? 'Volgende som' : 'Bekijk je resultaat'}</button></div>`;
  if ($('#antw')) { $('.toetsen').hidden = true; $('#ok').hidden = true; $$('.vakken input').forEach(x => x.readOnly = true); } else $$('[data-a]').forEach(b => { b.disabled = true; if (b.dataset.a === s.a) b.className = 'raak'; });
  $('#verder').onclick = () => les.i < les.s.length ? vraag() : klaar(); $('#verder').focus({ preventScroll: true }); $('#verder').scrollIntoView({ block: 'nearest', behavior: pauze ? 'auto' : 'smooth' });
}
function klad() {
  const c = $('#doek'), x = c.getContext('2d'); let p = null;
  const maat = () => { const q = devicePixelRatio || 1; c.width = c.clientWidth * q; c.height = c.clientHeight * q; x.scale(q, q); x.lineWidth = 3; x.lineCap = 'round'; x.strokeStyle = '#1b2433'; };
  $('#klad').onclick = () => { const v = $('#kladvak'); v.hidden = !v.hidden; $('#klad').setAttribute('aria-expanded', !v.hidden); if (!v.hidden) maat(); };
  $('#veeg').onclick = maat;
  c.onpointerdown = e => { p = [e.offsetX, e.offsetY]; c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => { if (!p) return; x.beginPath(); x.moveTo(...p); p = [e.offsetX, e.offsetY]; x.lineTo(...p); x.stroke(); };
  c.onpointerup = c.onpointercancel = () => p = null;
}
function klaar() {
  const l = les, voor = vonken() - l.v, had = l.k !== 'nacht' && medaille(l.k); bewaarLes(true); les = null;
  const g = juist(l), k = kam(l.k), nu = voor + l.v, nieuw = l.k !== 'nacht' && medaille(l.k) > had, gegroeid = fase(nu) > fase(voor), bel = (ik.bel || []).filter(b => b.n > voor && b.n <= nu);
  toonScherm('klaar', `<section class="blad breed" style="--k:${k.k[0]};--l:${k.k[1]}"><div class="gastheer">${gegroeid ? huisdier(ik.dier, fase(nu)) : nieuw ? `<div class="prijs">${schat(l.k, l.n)}</div>` : l.k === 'nacht' ? grommel(1 - g / 10) : portret(l.k, k.k, k.wie)}</div><div><h1>${g} op ${l.a.length} meteen juist</h1>
<p>Je verdiende ${l.v} vonken${l.k === 'nacht' ? (g >= 8 ? ' en Grommelmist is een zuchtje mist geworden' : ', maar Grommelmist mompelt nog') : ''}.</p>
${gegroeid ? `<p class="feest">${fase(nu) === 1 ? 'Krak! Je ei is uitgekomen' : 'Je toverdier heeft vleugels gekregen'}!</p>` : ''}${nieuw ? `<p class="feest">Nieuwe schat: ${['brons', 'zilver', 'goud'][l.n - 1]} uit de ${k.naam}.</p>` : ''}${bel.map(b => `<p class="feest">Beloning verdiend: ${h(b.w)}!</p>`).join('')}
${l.a.some(x => x.o !== 1) ? `<h2>Nog eens bekijken</h2>${fouten(l.a)}` : ''}
<div class="knoppen"><button class="groot" id="spel">Speeltijd</button><button class="licht" id="weer">Nog tien sommen</button><button class="licht" id="terug">Naar de walvis</button></div></div></section>`);
  toon([523, 659, 784, 1047]);
  $('#spel').onclick = () => kies([vliegjes, brouwsel, raadsel])(l.id); $('#weer').onclick = () => begin(l.k, l.n); $('#terug').onclick = thuis;
}
const fouten = a => `<ul class="fouten">${a.filter(x => x.o !== 1).map(x => `<li><b>${h(x.q)}</b><span>${x.f.map(f => `<s>${h(f)}</s>`).join(' ')} ${h(x.c)}</span></li>`).join('')}</ul>`;

/* ---- tussendoor ---- */
function bonus(id, n, t) {
  const b = Opslag.beurten(ik.id).find(x => x.id === id); if (b && n && !b.bonus) Opslag.bewaar(id, { ...b, bonus: n });
  toonScherm('klaar', `<section class="blad smal midden">${huisdier(ik.dier, fase(vonken()))}<h1>${t}</h1><p>${n ? `${n} ${n === 1 ? 'extra vonk' : 'extra vonken'} voor de walvis.` : 'Volgende keer beter!'}</p><button class="groot" id="terug">Naar de walvis</button></section>`);
  toon([660, 880]); $('#terug').onclick = thuis;
}
function vliegjes(id) {
  const t = r(3, 9); let over = 25, raak = 0, mis = 0;
  toonScherm('spel', `<section class="spel"><h1>Vang de vuurvliegjes uit de tafel van ${t}</h1><p id="tel">Nog ${over} seconden</p><div class="veld">${rij(8, i => `<button class="vlieg" data-v="${i}"></button>`)}</div></section>`);
  const zet = b => { const goed = Math.random() < .5; let n = t * r(2, 10); if (!goed) do n = r(6, t * 10); while (n % t === 0); b.dataset.g = goed ? 1 : ''; b.textContent = n; b.className = 'vlieg'; };
  const plek = b => { const i = +b.dataset.v; b.style.left = i % 4 * 25 + r(1, 6) + '%'; b.style.top = (i > 3 ? 52 : 4) + r(0, 24) + '%'; };
  $$('.vlieg').forEach(b => { zet(b); plek(b); b.onclick = () => { if (/raak|mis/.test(b.className)) return; if (b.dataset.g) { raak++; toon([880]); b.className = 'vlieg raak'; } else { mis++; toon([196]); b.className = 'vlieg mis'; } setTimeout(() => zet(b), 500); }; });
  klok = setInterval(() => { over--; if (over <= 0) { clearInterval(klok); return bonus(id, Math.max(0, Math.min(3, Math.floor((raak - mis) / 4))), `${raak} vuurvliegjes gevangen`); } $('#tel').textContent = `Nog ${over} seconden, ${raak} gevangen`; if (!pauze && over % 2) plek($$('.vlieg')[r(0, 7)]); }, 1000);
}
function brouwsel(id) {
  const FL = [['Mosgroen', '#6fa04a', 262], ['Maanblauw', '#6c7fb8', 330], ['Gloeirood', '#c9504f', 392], ['Zongeel', '#f2c33f', 523]]; let rec = [r(0, 3), r(0, 3)], pos = 0, mag = false, ronde = 0;
  toonScherm('spel', `<section class="spel"><h1>Onthoud het recept van Borrel</h1><p id="tel">Kijk goed…</p><div class="ketel">${portret('breuk', KM.breuk.k)}</div><div class="flessen">${FL.map((f, i) => `<button data-f="${i}" style="--f:${f[1]}"><svg viewBox="0 0 60 80" aria-hidden="true"><g stroke="${INKT}" stroke-width="3" stroke-linejoin="round">${P('M22 6h16v20l16 30q6 18-10 18H16Q0 74 6 56l16-30Z', '#eef6f4')}${P('M14 44h32l8 14q4 14-10 14H16Q2 72 6 58Z', f[1])}</g></svg>${f[0]}</button>`).join('')}</div></section>`);
  const licht = i => { const b = $(`[data-f="${i}"]`); if (!b) return; b.classList.add('op'); toon([FL[i][2]]); setTimeout(() => b.classList.remove('op'), 420); };
  const speel = () => { mag = false; pos = 0; ronde++; rec.push(r(0, 3)); $('#tel').textContent = `Ronde ${ronde} van 3: kijk goed…`; let i = 0; clearInterval(klok); klok = setInterval(() => { if (i < rec.length) licht(rec[i++]); else { clearInterval(klok); mag = true; $('#tel').textContent = 'Nu jij, in dezelfde volgorde.'; } }, 750); };
  $$('[data-f]').forEach(b => b.onclick = () => { if (!mag) return; const i = +b.dataset.f; licht(i); if (i !== rec[pos]) { mag = false; return bonus(id, ronde - 1, 'Plof! Paarse rook overal'); } if (++pos === rec.length) { mag = false; if (ronde === 3) return bonus(id, 3, 'De drank zingt zuiver'); $('#tel').textContent = 'Juist!'; klok = setTimeout(speel, 700); } });
  speel();
}
const RAADSELS = [
  ['Ik heb twee wijzers maar kan niets aanwijzen op een kaart. Wat ben ik?', 'een klok', 'een verkeersbord', 'een kompas'],
  ['Hoe meer je ervan wegneemt, hoe groter ik word. Wat ben ik?', 'een put', 'een taart', 'een berg'],
  ['Ik ben een getal van twee cijfers. Samen zijn mijn cijfers 9 en ik zit in de tafel van 10. Wie ben ik?', '90', '45', '19'],
  ['Drie slakken eten samen in drie dagen drie slablaadjes. Hoeveel dagen doet één slak over één blaadje?', '3 dagen', '1 dag', '9 dagen'],
  ['Ik heb bladeren maar ben geen boom, en een rug maar geen buik. Wat ben ik?', 'een boek', 'een egel', 'een struik'],
  ['In een la liggen 5 rode en 5 blauwe sokken, in het donker. Hoeveel neem je er zodat je zeker een paar hebt?', '3', '2', '6'],
  ['Welk getal blijft gelijk als je het op zijn kop zet?', '88', '66', '17'],
];
function raadsel(id) {
  const x = kies(RAADSELS);
  toonScherm('spel', `<section class="blad smal midden"><div class="lijst">${portret('getal', KM.getal.k)}</div><p>Het schilderij schraapt zijn keel:</p><h1>${x[0]}</h1><div class="kiezen lang">${schud(x.slice(1)).map(a => `<button data-a="${h(a)}">${h(a)}</button>`).join('')}</div></section>`);
  $$('[data-a]').forEach(b => b.onclick = () => b.dataset.a === x[1] ? bonus(id, 2, 'Het schilderij knikt goedkeurend') : bonus(id, 0, `Het was: ${x[1]}`));
}

/* ---- profiel ---- */
function profiel() {
  toonScherm('profiel', `<section class="blad smal"><h1>${h(ik.naam)}</h1><div class="pasfoto">${beeld()}</div>
<label class="knop" for="foto">Kies een eigen afbeelding<input type="file" id="foto" accept="image/*"></label><p class="fijn">Bijvoorbeeld een foto van een eigen tekening. Ze blijft alleen op dit toestel.</p>${foto() ? '<button class="licht" id="geenfoto">Toon weer mijn toverdier</button>' : ''}
<h2>Wonderkabinet</h2><div class="kabinet">${KAMERS.map(k => `<figure>${schat(k.id, medaille(k.id))}<figcaption>${k.naam}</figcaption></figure>`).join('')}</div>
<div class="knoppen"><button class="groot" id="terug">Naar de walvis</button><button class="licht" id="wissel">Andere leerling</button></div></section>`);
  $('#terug').onclick = thuis; $('#wissel').onclick = () => wie();
  if ($('#geenfoto')) $('#geenfoto').onclick = () => { try { localStorage.removeItem('nevelvin-foto-' + ik.id); } catch { } profiel(); };
  $('#foto').onchange = e => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f), i = new Image(); i.onerror = () => zeg('Die afbeelding kan ik niet openen.'); i.onload = () => { const m = Math.min(i.width, i.height), c = document.createElement('canvas'); c.width = c.height = 360; c.getContext('2d').drawImage(i, (i.width - m) / 2, (i.height - m) / 2, m, m, 0, 0, 360, 360); URL.revokeObjectURL(u); try { localStorage.setItem('nevelvin-foto-' + ik.id, c.toDataURL('image/jpeg', .85)); profiel(); } catch { zeg('Er is geen plaats om de afbeelding te bewaren.'); } }; i.src = u; };
}

/* ---- logboek ---- */
function logboek() {
  const B = Opslag.beurten(ik.id), alle = B.flatMap(b => b.a), d14 = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return d; }), per = d14.map(d => B.filter(b => dag(b.t) === dag(d)).reduce((s, b) => s + b.a.length, 0)), mx = Math.max(10, ...per);
  const vak = KAMERS.map(k => { const a = alle.filter(x => x.k === k.id); return { k, n: a.length, p: a.length ? Math.round(a.filter(x => x.o === 1).length / a.length * 100) : 0 }; }), zwak = vak.filter(x => x.n >= 5 && x.p < 80).sort((a, b) => a.p - b.p)[0];
  const min = Math.round(B.reduce((s, b) => s + (+b.d || 0), 0) / 60);
  toonScherm('logboek', `<section class="band"><h1>Logboek van ${h(ik.naam)}</h1><p class="fijn" id="stand">${STAND[Opslag.stand()]}</p>
${B.length ? `<dl class="cijfers"><div><dt>sommen gemaakt</dt><dd>${alle.length}</dd></div><div><dt>meteen juist</dt><dd>${Math.round(alle.filter(x => x.o === 1).length / (alle.length || 1) * 100)}%</dd></div><div><dt>minuten geoefend</dt><dd>${min}</dd></div><div><dt>dagen geoefend</dt><dd>${new Set(B.map(b => dag(b.t))).size}</dd></div></dl>
<h2>Sommen per dag, laatste twee weken</h2><div class="dagen">${d14.map((d, i) => `<div title="${per[i]} sommen"><span>${per[i] || ''}</span><i style="height:${per[i] / mx * 110}px"></i><small>${d.getDate()}/${d.getMonth() + 1}</small></div>`).join('')}</div>
<h2>Meteen juist per onderdeel</h2>${zwak ? `<p>Extra oefenen kan helpen bij <b>${zwak.k.vak.toLowerCase()}</b>.</p>` : ''}<div class="staven">${vak.map(x => `<div><span>${x.k.vak}</span><i><b style="width:${x.p}%;background:${x.k.k[0]}"></b></i><em>${x.n ? x.p + '%' : 'nog niet'}</em></div>`).join('')}</div>
<h2>Alle oefenbeurten</h2><div id="beurten"></div>` : '<p>Nog geen oefenbeurten. Elke som die je oplost, komt hier vanzelf in te staan.</p>'}</section>
<section class="band ouders"><h2>Voor ouders</h2><label class="vink"><input type="checkbox" id="vrij" ${ik.vrij ? 'checked' : ''}> Alle graden openzetten</label>
<h3>Beloningen</h3><div id="bel">${(ik.bel || []).concat({ n: '', w: '' }).map((b, i) => `<div class="belrij"><input id="bn${i}" type="number" min="1" value="${h(b.n)}" aria-label="Aantal vonken" placeholder="vonken"><input id="bw${i}" maxlength="60" value="${h(b.w)}" aria-label="Beloning" placeholder="nieuwe beloning"></div>`).join('')}</div><button id="belok">Beloningen bewaren</button>
<h3>Reservekopie</h3><p>Kopieer de historiek naar een notitie, of plak een kopie van een ander toestel.</p><textarea id="kopie" rows="3" aria-label="Reservekopie"></textarea><div class="knoppen"><button id="maak">Kopieer historiek</button><button id="zet">Plakken en toevoegen</button><button id="wis" class="licht">Leerling wissen</button></div></section>`);
  let n = 20;
  const lijst = () => { $('#beurten').innerHTML = B.slice(0, n).map(b => { const k = kam(b.k); return `<details><summary><b>${k.vak}</b><span>${wanneer(b.t)}</span><span>${juist(b)}/${b.a.length} juist</span><span>${duur(+b.d || 0)}</span></summary><p>${b.k === 'nacht' ? 'Nachtwacht' : GRAAD[b.n - 1] || ''}${b.af ? '' : ', vroeger gestopt'}, ${(+b.v || 0) + (+b.bonus || 0)} vonken</p><ul class="fouten">${b.a.map(x => `<li><b>${h(x.q)}</b><span>${(x.f || []).map(f => `<s>${h(f)}</s>`).join(' ')} ${h(x.c)}${x.o === 1 ? ' ✓' : ''}</span></li>`).join('')}</ul></details>`; }).join('') + (B.length > n ? '<button id="meer" class="licht">Toon oudere beurten</button>' : ''); if ($('#meer')) $('#meer').onclick = () => { n += 40; lijst(); }; };
  if (B.length) lijst();
  const bewaar = x => { Opslag.bewaar(ik.id, { ...ik, ...x }); ik = Opslag.spelers().find(p => p.id === ik.id); };
  $('#vrij').onchange = e => bewaar({ vrij: e.target.checked });
  $('#belok').onclick = () => { bewaar({ bel: $$('.belrij').map(x => { const [a, b] = x.querySelectorAll('input'); return { n: Math.round(+a.value), w: b.value.trim() }; }).filter(x => x.n > 0 && x.w) }); logboek(); zeg('Beloningen bewaard.'); };
  $('#maak').onclick = async () => { const t = $('#kopie'); t.value = Opslag.kopie(); t.select(); try { await navigator.clipboard.writeText(t.value); zeg('Gekopieerd. Plak het in een notitie.'); } catch { zeg('Kopieer de geselecteerde tekst zelf.'); } };
  $('#zet').onclick = () => { try { const n = Opslag.herstel($('#kopie').value); logboek(); zeg(`${n} onderdelen toegevoegd.`); } catch { zeg('Dit is geen geldige reservekopie.'); } };
  $('#wis').onclick = e => { const b = e.target; if (!b.dataset.zeker) { b.dataset.zeker = 1; b.textContent = `Zeker? Alles van ${ik.naam} verdwijnt`; b.className = 'gevaar'; return; } try { localStorage.removeItem('nevelvin-foto-' + ik.id); } catch { } B.forEach(x => Opslag.wis(x.id)); Opslag.wis(ik.id); wie(); };
}

/* fysiek toetsenbord: Enter op een gekozen antwoord werkt vanzelf */
const opstart = Opslag.start(() => { const s = $('#stand'); if (s) s.textContent = STAND[Opslag.stand()]; if (Opslag.stand() === 'niet') zeg(STAND.niet); });
if (Opslag.spelers().length || !window.claude) wie();
else { kop(); Promise.race([opstart, new Promise(o => setTimeout(o, 10000))]).then(() => wie()); }
opstart.then(() => { if (scherm === 'wie' && !($('#naam') && $('#naam').value)) wie(); });
}
