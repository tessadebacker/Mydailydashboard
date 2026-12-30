/* Historiek. Altijd op dit toestel; als de pagina op claude.ai draait ook online, privé per account. */
const Opslag = (() => {
  const SL = 'nevelvin-v1';
  let d = { docs: {}, open: {} }, col = null, bezig = false, stand = 'toestel', luister = () => {};
  try { const x = JSON.parse(localStorage.getItem(SL)); if (x && x.docs) d = { docs: x.docs, open: x.open || {} }; } catch { }
  const lokaal = () => { try { localStorage.setItem(SL, JSON.stringify(d)); return true; } catch { return false; } };
  const zet = s => { stand = s; luister(); };
  async function stuur() {
    if (!col || bezig) return;
    bezig = true;
    try {
      let id;
      while ((id = Object.keys(d.open)[0])) {
        const merk = d.open[id];
        if (d.docs[id]) await col.doc(id).set(d.docs[id]); else await col.doc(id).delete();
        if (d.open[id] === merk) delete d.open[id];
        lokaal();
      }
      zet('online');
    } catch { zet('wacht'); setTimeout(stuur, 30000); }
    bezig = false;
  }
  let teller = Date.now();
  const merk = id => { d.open[id] = ++teller; const ok = lokaal(); if (!ok && !col) zet('niet'); stuur(); };
  const naam = /^[ps]-[\w-]{1,60}$/;
  return {
    start: async cb => {
      luister = cb;
      if (!window.claude || !window.claude.use) return;
      try {
        const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
        const uid = db && user && await user.id();
        if (!uid) return;
        const c = db.collection('data/users/' + uid), alles = {};
        let q = c.orderBy('t', 'desc').limit(1000), s, laatst;
        do {
          s = await (laatst === undefined ? q : c.where('t', '<', laatst).orderBy('t', 'desc').limit(1000)).get();
          s.docs.forEach(x => { alles[x.id] = x.data(); laatst = x.data().t; });
        } while (s.docs.length === 1000);
        for (const id in d.open) if (d.docs[id]) alles[id] = d.docs[id]; else delete alles[id];
        d.docs = alles; col = c; lokaal(); zet('online'); stuur();
      } catch { zet('wacht'); }
    },
    stand: () => stand,
    spelers: () => Object.entries(d.docs).filter(([i]) => i[0] === 'p').map(([id, x]) => ({ ...x, id })).sort((a, b) => a.t - b.t),
    beurten: p => Object.entries(d.docs).filter(([i, x]) => i[0] === 's' && x.p === p).map(([id, x]) => ({ ...x, id })).sort((a, b) => b.t - a.t),
    bewaar(id, x) { const { id: _, ...y } = x; d.docs[id] = JSON.parse(JSON.stringify(y)); merk(id); },
    wis(id) { delete d.docs[id]; merk(id); },
    kopie: () => JSON.stringify({ nevelvin: 1, docs: d.docs }),
    herstel(tekst) {
      const x = JSON.parse(tekst); if (x.nevelvin !== 1) throw 0;
      let n = 0;
      for (const [id, v] of Object.entries(x.docs)) if (naam.test(id) && v && Number.isFinite(v.t) && (id[0] === 'p' ? typeof v.naam === 'string' : typeof v.k === 'string' && Array.isArray(v.a))) { d.docs[id] = v; d.open[id] = ++teller; n++; }
      lokaal(); stuur(); return n;
    },
  };
})();
