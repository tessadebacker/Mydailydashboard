/* Sommenmaker voor het vierde leerjaar. Elke som: {q, f:[{a,v,n}] of k:[keuzes]+a, t:tip, u:uitleg, g:figuur}
   In teksten wordt {3/4} als breuk getekend. */
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const kies = l => l[r(0, l.length - 1)];
const schud = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = r(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const nl = n => { const [h, d] = String(+n.toFixed(3)).split('.'); return h.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (d ? ',' + d : ''); };
const eur = c => '€\u00a0' + (c % 100 ? nl(Math.floor(c / 100)) + ',' + String(c % 100).padStart(2, '0') : nl(c / 100));
const ggd = (a, b) => b ? ggd(b, a % b) : a;
const S = (q, a, t, u, x = {}) => ({ q, f: Array.isArray(a) ? a : [{ a, ...(x.n ? { n: x.n } : {}), ...(x.v ? { v: x.v } : {}) }], t, u, g: x.g, d: x.d });
const K = (q, k, a, t, u, g) => ({ q, k, a, t, u, g });

const SOM = {
  hoofd: [
    () => kies([
      () => { const a = r(12, 80) * 10, b = r(2, 19) * 10; return S(`${nl(a)} + ${b} =`, a + b, 'Reken eerst met tientallen.', `${a / 10} tientallen + ${b / 10} tientallen = ${(a + b) / 10} tientallen, dus ${nl(a + b)}.`); },
      () => { const a = r(30, 99) * 10, b = r(3, 25) * 10; return S(`${a} − ${b} =`, a - b, 'Trek eerst de honderdtallen af, dan de tientallen.', `${a / 10} − ${b / 10} = ${(a - b) / 10} tientallen, dus ${a - b}.`); },
      () => { const a = r(120, 880), b = kies([9, 19, 29, 99]); return S(`${a} + ${b} =`, a + b, `Doe eerst + ${b + 1} en dan 1 terug.`, `${a} + ${b + 1} = ${a + b + 1}, min 1 is ${a + b}.`); },
      () => { const a = r(11, 89) * 10; return S(`Graniet heeft ${a} kristallen. Hoeveel ontbreken er nog tot 1${'\u00a0'}000?`, 1000 - a, 'Spring eerst naar het volgende honderdtal.', `${a} + ${1000 - a} = 1 000.`); }])(),
    () => kies([
      () => { const a = r(12, 70) * 100, b = r(5, 29) * 100; return S(`${nl(a)} + ${nl(b)} =`, a + b, 'Reken met honderdtallen.', `${a / 100} + ${b / 100} = ${(a + b) / 100} honderdtallen, dus ${nl(a + b)}.`); },
      () => { const a = r(40, 99) * 100, b = r(5, 35) * 100; return S(`${nl(a)} − ${nl(b)} =`, a - b, 'Reken met honderdtallen.', `${a / 100} − ${b / 100} = ${(a - b) / 100} honderdtallen, dus ${nl(a - b)}.`); },
      () => { const a = r(12, 99), m = kies([10, 100]); return S(`${a} × ${m} =`, a * m, `Bij × ${m} schuift elk cijfer ${m === 10 ? 'één plaats' : 'twee plaatsen'} op.`, `${a} × ${m} = ${nl(a * m)}.`); },
      () => { const a = r(1200, 8800), b = kies([99, 199, 98]), c = b === 98 ? 100 : b + 1; return S(`${nl(a)} − ${b} =`, a - b, `Doe eerst − ${c} en tel dan ${c - b} terug bij.`, `${nl(a)} − ${c} = ${nl(a - c)}, plus ${c - b} is ${nl(a - b)}.`); }])(),
    () => kies([
      () => { const a = r(12, 70) * 1000, b = r(5, 28) * 1000; return S(`${nl(a)} + ${nl(b)} =`, a + b, 'Reken met duizendtallen.', `${a / 1000} + ${b / 1000} = ${(a + b) / 1000} duizendtallen, dus ${nl(a + b)}.`); },
      () => { const a = r(4, 48) * 2; return S(`${a} × 5 =`, a * 5, 'Doe × 10 en neem de helft.', `${a} × 10 = ${a * 10}, de helft is ${a * 5}.`); },
      () => { const a = r(3, 20) * 4; return S(`${a} × 25 =`, a * 25, 'Doe × 100 en deel door 4.', `${a} × 100 = ${nl(a * 100)}, gedeeld door 4 is ${nl(a * 25)}.`); },
      () => { const a = r(12, 98) * 100; return S(`${nl(a)} : 100 =`, a / 100, 'Hoeveel honderdtallen zitten erin?', `${nl(a)} : 100 = ${a / 100}.`); },
      () => { const a = r(21, 79) * 1000, b = r(2, 9) * 100; return S(`${nl(a)} − ${b} =`, a - b, 'Leen één duizendtal.', `${nl(a)} − 1 000 = ${nl(a - 1000)}, plus ${1000 - b} is ${nl(a - b)}.`); }])()],
  tafel: [
    () => { const a = r(2, 10), b = r(2, 10); return kies([
      () => S(`${a} × ${b} =`, a * b, `Denk aan ${a > 5 ? '5 × ' + b + ' = ' + 5 * b : 'de tafel van ' + b} en ga verder.`, `${a} × ${b} = ${a * b}.`),
      () => S(`${a * b} : ${b} =`, a, `Hoeveel keer past ${b} in ${a * b}?`, `${a} × ${b} = ${a * b}, dus ${a * b} : ${b} = ${a}.`),
      () => S(`Astra ziet ${a} sterrenbeelden met elk ${b} sterren. Hoeveel sterren zijn dat?`, a * b, `Dat is ${a} × ${b}.`, `${a} × ${b} = ${a * b} sterren.`)])(); },
    () => { const b = r(3, 9), a = r(3, 10); return kies([
      () => { const s = r(1, b - 1), n = a * b + s; return S(`${n} : ${b} =`, [{ a }, { a: s, v: 'rest' }], `Zoek het grootste getal uit de tafel van ${b} dat niet groter is dan ${n}.`, `${a} × ${b} = ${a * b}. Er blijft ${n} − ${a * b} = ${s} over.`); },
      () => S(`${b} × … = ${a * b}`, a, `Hoeveel keer past ${b} in ${a * b}?`, `${b} × ${a} = ${a * b}.`),
      () => S(`… : ${b} = ${a}`, a * b, 'Doe het omgekeerde: vermenigvuldig.', `${a} × ${b} = ${a * b}, dus ${a * b} : ${b} = ${a}.`)])(); },
    () => { const a = r(3, 9), b = r(3, 9); return kies([
      () => S(`${a} × ${b * 10} =`, a * b * 10, `Reken eerst ${a} × ${b}.`, `${a} × ${b} = ${a * b}, en dan × 10 is ${a * b * 10}.`),
      () => S(`${nl(a * b * 100)} : ${a} =`, b * 100, `Reken eerst ${a * b} : ${a}.`, `${a * b} : ${a} = ${b}, dus ${b * 100}.`),
      () => { const c = r(12, 29); return S(`${a} × ${c} =`, a * c, `Splits ${c} in ${Math.floor(c / 10) * 10} en ${c % 10}.`, `${a} × ${Math.floor(c / 10) * 10} = ${a * Math.floor(c / 10) * 10} en ${a} × ${c % 10} = ${a * (c % 10)}, samen ${a * c}.`); },
      () => S(`${a * b * 10} : ${b * 10} =`, a, 'Laat bij allebei één nul weg.', `${a * b} : ${b} = ${a}.`)])(); }],
  getal: [1e4, 1e5, 1e5].map((max, i) => () => { const n = r(max / 10 + 11, max - 1), pl = [['eenheden', 1], ['tientallen', 10], ['honderdtallen', 100], ['duizendtallen', 1000], ...(i ? [['tienduizendtallen', 10000]] : [])]; return kies([
    () => { const [p, w] = kies(pl); return S(`Welk cijfer staat op de plaats van de ${p} in ${nl(n)}?`, Math.floor(n / w) % 10, 'Begin rechts: eenheden, tientallen, honderdtallen, duizendtallen…', `In ${nl(n)} staat er een ${Math.floor(n / w) % 10} bij de ${p}.`); },
    () => { const m = kies([n, n + kies([-90, -9, 9, 90, 900])]), a = n < m ? '<' : n > m ? '>' : '='; return K(`${nl(n)} … ${nl(m)}`, ['<', '=', '>'], a, 'Vergelijk van links naar rechts.', `${nl(n)} ${a} ${nl(m)}.`); },
    () => { const w = i === 2 ? 1000 : i ? 100 : 10, x = Math.round(n / w) * w; return S(`Rond ${nl(n)} af op het dichtste ${{ 10: 'tiental', 100: 'honderdtal', 1000: 'duizendtal' }[w]}.`, x, 'Kijk naar het cijfer net rechts ervan: vanaf 5 rond je naar boven af.', `${nl(n)} ligt het dichtst bij ${nl(x)}.`); },
    () => { const st = kies(i ? [100, 500, 1000] : [10, 50, 100]), b = r(3, 60) * st; return S(`Het boek fluistert: ${[0, 1, 2].map(j => nl(b + j * st)).join(' … ')} … Welk getal volgt?`, b + 3 * st, 'Hoeveel komt er telkens bij?', `Er komt telkens ${nl(st)} bij, dus ${nl(b + 3 * st)}.`); },
    () => { const d = r(2, i ? 89 : 9), h = r(1, 9), e = r(1, 9); return S(`${d} duizendtallen, ${h} honderdtallen en ${e} eenheden. Welk getal is dat?`, d * 1000 + h * 100 + e, 'Vergeet de nul bij de tientallen niet.', `${nl(d * 1000)} + ${h * 100} + ${e} = ${nl(d * 1000 + h * 100 + e)}.`); }])(); }),
  geld: [
    () => { const l = Array.from({ length: r(3, 5) }, () => kies([10, 20, 50, 100, 200, 500, 1000])).sort((a, b) => b - a), t = l.reduce((a, b) => a + b); return S('Hoeveel geld ligt er op de toonbank?', t / 100, 'Tel eerst de briefjes, dan de euro’s, dan de centen.', `Samen is dat ${eur(t)}.`, { v: '€', g: FIG.geld(l) }); },
    () => kies([
      () => { const p = r(11, 190) * 10, b = [500, 1000, 2000].find(x => x > p) || 2000; return S(`Een potje maanstof kost ${eur(p)}. Je betaalt met ${eur(b)}. Hoeveel krijg je terug?`, (b - p) / 100, 'Tel door van de prijs tot het briefje.', `${eur(b)} − ${eur(p)} = ${eur(b - p)}.`, { v: '€' }); },
      () => { const a = r(11, 79) * 5, b = r(11, 79) * 5; return S(`Een lint kost ${eur(a)} en een belletje ${eur(b)}. Hoeveel betaal je samen?`, (a + b) / 100, 'Tel de euro’s en de centen apart op.', `${eur(a)} + ${eur(b)} = ${eur(a + b)}.`, { v: '€' }); },
      () => { const a = r(11, 89), b = r(2, 9); return S(`${nl(a / 10)} + ${nl(b / 10)} =`, (a + b) / 10, '10 tienden zijn samen 1 geheel.', `${a} tienden + ${b} tienden = ${a + b} tienden, dus ${nl((a + b) / 10)}.`); }])(),
    () => kies([
      () => { const n = r(3, 6), p = r(5, 39) * 10; return S(`Duit verkoopt ${n} veren van ${eur(p)} per stuk. Hoeveel is dat samen?`, n * p / 100, 'Vermenigvuldig eerst de euro’s, dan de centen.', `${n} × ${eur(p)} = ${eur(n * p)}.`, { v: '€' }); },
      () => { const a = r(1, 9), b = r(1, 9), c = r(1, 9), x = a + b / 10, y = a + c / 100, s = x < y ? '<' : '>'; return K(`${nl(x)} … ${nl(y)}`, ['<', '=', '>'], s, 'Vergelijk eerst de tienden.', `${nl(x)} is ${a} en ${b} tienden, ${nl(y)} is ${a} en 0 tienden. Dus ${nl(x)} ${s} ${nl(y)}.`); },
      () => { const a = r(101, 899), b = r(11, 99); return S(`${nl(a / 100)} − ${nl(b / 100)} =`, (a - b) / 100, 'Zet de komma’s netjes onder elkaar.', `${a} − ${b} = ${a - b} honderdsten, dus ${nl((a - b) / 100)}.`); },
      () => { const a = r(11, 99), m = kies([10, 100]); return S(`${nl(a / 10)} × ${m} =`, a * m / 10, `Bij × ${m} schuift de komma ${m === 10 ? 'één plaats' : 'twee plaatsen'} naar rechts.`, `${nl(a / 10)} × ${m} = ${nl(a * m / 10)}.`); }])()],
  tijd: [
    () => { const u = r(1, 12), m = r(0, 11) * 5; return S('Hoe laat is het op de klok?', [{ a: [u, u % 12 + 12, u === 12 ? 0 : u], n: 'u' }, { a: m }], 'De korte dikke wijzer toont het uur, de lange rode de minuten.', `Het is ${u}.${String(m).padStart(2, '0')} uur.`, { g: FIG.klok(u, m) }); },
    () => kies([
      () => { const u = r(7, 18), m = r(0, 6) * 5, d = r(2, 11) * 5, e = u * 60 + m + d; return S(`De les start om ${u}.${String(m).padStart(2, '0')} uur en duurt ${d} minuten. Hoe laat is ze gedaan?`, [{ a: Math.floor(e / 60), n: 'u' }, { a: e % 60 }], 'Spring eerst naar het volgende volle uur.', `Dan is het ${Math.floor(e / 60)}.${String(e % 60).padStart(2, '0')} uur.`); },
      () => { const n = r(2, 6); return S(`${n} uur = … minuten`, n * 60, '1 uur is 60 minuten.', `${n} × 60 = ${n * 60} minuten.`); },
      () => { const n = r(2, 5), k = kies([['weken', 7, 'dagen'], ['dagen', 24, 'uur'], ['minuten', 60, 'seconden'], ['jaar', 12, 'maanden']]); return S(`${n} ${k[0]} = … ${k[2]}`, n * k[1], `Reken met ${k[1]} ${k[2]}.`, `${n} × ${k[1]} = ${n * k[1]} ${k[2]}.`); }])(),
    () => kies([
      () => { const s = r(8, 16) * 60 + r(1, 11) * 5, d = r(13, 40) * 5, e = s + d, f = x => `${Math.floor(x / 60)}.${String(x % 60).padStart(2, '0')}`; return S(`De walvis vertrekt om ${f(s)} uur en landt om ${f(e)} uur. Hoelang vliegt hij?`, [{ a: Math.floor(d / 60), n: 'u' }, { a: d % 60, n: 'min' }], 'Tel eerst de volle uren, dan de minuten.', `De vlucht duurt ${Math.floor(d / 60)} uur en ${d % 60} minuten.`); },
      () => { const n = r(62, 235); return S(`${n} minuten =`, [{ a: Math.floor(n / 60), n: 'u' }, { a: n % 60, n: 'min' }], 'Haal er telkens 60 minuten af.', `${n} = ${Math.floor(n / 60)} × 60 + ${n % 60}.`); },
      () => { const q = r(3, 11); return S(`${q} kwartier = … minuten`, q * 15, 'Een kwartier is 15 minuten.', `${q} × 15 = ${q * 15} minuten.`); }])()],
  breuk: [
    () => kies([
      () => { const n = r(3, 10), t = r(1, n - 1); return S('Welk deel van de drankschijf is groen?', [{ a: t, v: 'teller' }, { a: n, v: 'noemer' }], 'Noemer: alle stukken samen. Teller: de groene stukken.', `${t} van de ${n} stukken zijn groen: {${t}/${n}}.`, { g: FIG.taart(t, n), breuk: 1 }); },
      () => { const n = r(2, 10), m = r(2, 9); return S(`{1/${n}} van ${n * m} =`, m, `Deel ${n * m} door ${n}.`, `${n * m} : ${n} = ${m}.`); },
      () => { const n = r(2, 9), k = kies([['l', 'dl', 10], ['m', 'cm', 100], ['kg', 'g', 1000], ['cm', 'mm', 10]]); return S(`${n} ${k[0]} = … ${k[1]}`, n * k[2], `1 ${k[0]} is ${nl(k[2])} ${k[1]}.`, `${n} × ${nl(k[2])} = ${nl(n * k[2])} ${k[1]}.`); }])(),
    () => kies([
      () => { const n = r(3, 10), t = r(2, n - 1), m = r(2, 9); return S(`Borrel giet {${t}/${n}} van ${n * m} druppels in de ketel. Hoeveel druppels zijn dat?`, t * m, `Zoek eerst {1/${n}} van ${n * m}.`, `${n * m} : ${n} = ${m}, en ${t} × ${m} = ${t * m}.`); },
      () => { const n = r(4, 10), a = r(1, n - 2), b = r(1, n - 1 - a); return S(`{${a}/${n}} + {${b}/${n}} = een breuk met noemer ${n}. Wat is de teller?`, a + b, 'De noemer blijft gelijk, tel de tellers op.', `${a} + ${b} = ${a + b}, dus {${a + b}/${n}}.`); },
      () => { const n = r(3, 9), a = r(1, n - 1), b = a === n - 1 ? 1 : n - 1, s = a < b ? '<' : a > b ? '>' : '='; return K(`{${a}/${n}} … {${b}/${n}}`, ['<', '=', '>'], s, 'Zelfde noemer: vergelijk de tellers.', `{${a}/${n}} ${s} {${b}/${n}}.`); },
      () => { const h = r(1, 6), k = kies([['l', 'cl', 100], ['kg', 'g', 1000], ['m', 'cm', 100], ['km', 'm', 1000]]); return S(`${h},5 ${k[0]} = … ${k[1]}`, (h + .5) * k[2], `Een half is ${k[2] / 2} ${k[1]}.`, `${nl(h * k[2])} + ${k[2] / 2} = ${nl((h + .5) * k[2])} ${k[1]}.`); }])(),
    () => kies([
      () => { const n = r(2, 5), t = r(1, n - 1), m = r(2, 4); return S(`{${t}/${n}} is evenveel als een breuk met noemer ${n * m}. Wat is de teller?`, t * m, `De noemer werd × ${m}. Doe hetzelfde met de teller.`, `{${t}/${n}} = {${t * m}/${n * m}}.`); },
      () => { const a = r(2, 9), b = a === 9 ? 2 : r(a + 1, 10), [x, y] = schud([a, b]), s = x < y ? '>' : '<'; return K(`{1/${x}} … {1/${y}}`, ['<', '=', '>'], s, 'Hoe meer stukken, hoe kleiner elk stuk.', `{1/${x}} ${s} {1/${y}}.`); },
      () => { const n = r(3, 9), a = r(1, n - 1); return S(`1 − {${a}/${n}} = een breuk met noemer ${n}. Wat is de teller?`, n - a, `1 geheel is {${n}/${n}}.`, `${n} − ${a} = ${n - a}, dus {${n - a}/${n}}.`); },
      () => { const g = r(3, 19) * 50, h = r(1, 4) * 1000; return S(`Een ketel weegt ${nl(h / 1000)} kg en ${g} g. Hoeveel gram is dat samen?`, h + g, '1 kg is 1 000 g.', `${nl(h)} + ${g} = ${nl(h + g)} g.`, { n: 'g' }); },
      () => { const n = kies([4, 5, 8, 10]), t = r(2, n - 1), m = r(5, 12) * 10; return S(`{${t}/${n}} van ${n * m} =`, t * m, `Zoek eerst {1/${n}} van ${n * m}.`, `${n * m} : ${n} = ${m}, en ${t} × ${m} = ${t * m}.`); }])()],
  cijfer: [
    () => { const a = r(1234, 6789), b = r(345, 2999); return S('Tel op.', a + b, 'Begin bij de eenheden en vergeet niet te onthouden.', `${nl(a)} + ${nl(b)} = ${nl(a + b)}.`, { d: `${nl(a)} + ${nl(b)}`, g: FIG.cijfer(a, '+', b) }); },
    () => kies([
      () => { const a = r(3000, 9800), b = r(567, 2899); return S('Trek af.', a - b, 'Gaat het niet? Leen bij de buur links.', `${nl(a)} − ${nl(b)} = ${nl(a - b)}. Controleer met een optelling!`, { d: `${nl(a)} − ${nl(b)}`, g: FIG.cijfer(a, '−', b) }); },
      () => { const a = r(123, 989), b = r(3, 9); return S('Vermenigvuldig.', a * b, 'Begin bij de eenheden en onthoud de tientallen.', `${a} × ${b} = ${nl(a * b)}.`, { d: `${nl(a)} × ${nl(b)}`, g: FIG.cijfer(a, '×', b) }); }])(),
    () => kies([
      () => { const a = r(23, 189), b = r(12, 39); return S('Vermenigvuldig.', a * b, `Reken eerst × ${b % 10}, dan × ${b - b % 10}, en tel op.`, `${nl(a * (b % 10))} + ${nl(a * (b - b % 10))} = ${nl(a * b)}.`, { d: `${nl(a)} × ${nl(b)}`, g: FIG.cijfer(a, '×', b) }); },
      () => { const b = r(3, 9), a = r(42, 149); return S(`Maak de staartdeling: ${a * b} : ${b}`, a, 'Begin links: hoeveel keer past de deler in het eerste cijfer of de eerste twee?', `${a} × ${b} = ${a * b}, dus het quotiënt is ${a}.`); },
      () => { const b = r(3, 9), a = r(23, 119), s = r(1, b - 1); return S(`Maak de staartdeling: ${a * b + s} : ${b}`, [{ a, v: 'quotiënt' }, { a: s, v: 'rest' }], 'De rest is altijd kleiner dan de deler.', `${a} × ${b} = ${a * b}, rest ${s}.`); }])()],
  tuin: [
    () => { const b = r(4, 15), h = r(2, 9); return S('Bramel zet een haag rond de hele tuin. Hoeveel meter haag is nodig?', 2 * (b + h), 'Omtrek: tel alle zijden op, ook die zonder getal.', `2 × (${b} + ${h}) = ${2 * (b + h)} m.`, { n: 'm', d: `(${b} m op ${h} m)`, g: FIG.tuin(b, h, 'm') }); },
    () => { const b = r(4, 12), h = r(3, 9); return kies([
      () => S('Hoe groot is de oppervlakte van deze tuin?', b * h, 'Oppervlakte: lengte × breedte.', `${b} × ${h} = ${b * h} m².`, { n: 'm²', d: `(${b} m op ${h} m)`, g: FIG.tuin(b, h, 'm') }),
      () => S(`Een vierkant perk heeft een omtrek van ${b * 4} m. Hoe lang is één zijde?`, b, 'Een vierkant heeft vier gelijke zijden.', `${b * 4} : 4 = ${b} m.`, { n: 'm' })])(); },
    () => { const b = r(7, 12), h = r(5, 9), x = r(2, 4), y = r(2, 3); return kies([
      () => S('Uit deze tuin is een hoek geknipt. Hoe groot is de oppervlakte?', b * h - x * y, 'Reken de volle rechthoek uit en trek de hoek eraf.', `${b} × ${h} = ${b * h}, min ${x} × ${y} = ${x * y}, dus ${b * h - x * y} m².`, { n: 'm²', d: `(${b} m op ${h} m, hoek ${x} m op ${y} m)`, g: FIG.tuin(b, h, 'm', x, y) }),
      () => S(`Een rechthoekig perk is ${b} m lang en heeft een oppervlakte van ${b * h} m². Hoe breed is het?`, h, 'Deel de oppervlakte door de lengte.', `${b * h} : ${b} = ${h} m.`, { n: 'm' }),
      () => S(`Een rechthoek heeft een omtrek van ${2 * (b + h)} m en is ${b} m lang. Hoe breed is hij?`, h, 'Neem eerst de helft van de omtrek.', `${b + h} − ${b} = ${h} m.`, { n: 'm' })])(); }],
};

const kaal = q => q.replace(/[{}]/g, '');
function maakLes(kamer, niveau, n, haalNiveau) {
  const uit = [], gezien = new Set(), ids = schud(Object.keys(SOM));
  for (let p = 0; uit.length < n && p < 500; p++) {
    const id = kamer === 'nacht' ? ids[uit.length % 8] : kamer, s = SOM[id][(kamer === 'nacht' ? haalNiveau(id) : niveau) - 1]();
    const sl = kaal(s.q) + JSON.stringify(s.f || s.a) + (s.g || '');
    if (!gezien.has(sl)) { gezien.add(sl); uit.push({ ...s, id }); }
  }
  return uit;
}
const goedAntwoord = s => s.k ? s.a : s.f.map(f => (f.v && f.v !== '€' ? f.v + ' ' : '') + (f.v === '€' ? eur(Math.round(f.a * 100)) : nl(Array.isArray(f.a) ? f.a[0] : f.a)) + (f.n ? ' ' + f.n : '')).join(' ');
const klopt = (f, w) => { if (!/^\d+(,\d+)?$/.test(w)) return false; const x = +w.replace(',', '.'); return [].concat(f.a).some(a => Math.abs(a - x) < 1e-6); };
if (typeof module !== 'undefined') module.exports = { SOM, maakLes, klopt, goedAntwoord, kaal };
