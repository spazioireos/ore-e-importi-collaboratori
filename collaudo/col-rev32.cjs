// col-rev32 — P2 dell'audit del 10/12/2026 (Christian: «sì»): con «☁ Fogli ore ✓» acceso, se in Fogli ore non c'è nessun
// operatore (account worker/editor o riga light) con lo stesso nome della scheda, la riga «ORE EFFETTUATE» lo dice.
// Banco comune (porta 8340, finta Firebase), confronto con la rev 31 congelata in /col31/. SOLO DATI INVENTATI.
// Uso: node col-rev32.cjs
const L = require('./col-a01-lib.cjs');
const { rec } = L;
const fs = require('fs');
const P = 'spazio-ireos-foglio-ore';
const z13 = () => [0,0,0,0,0,0,0,0,0,0,0,0,0];
const docs = {
  'users/ADMIN0001': { role: 'admin', name: 'AMMINISTRAZIONE PROVA', email: 'spazioireos@gmail.com' },
  'users/U1': { role: 'worker', cognome: 'ROSSI', nome: 'MARIO', name: 'ROSSI MARIO' },
  'users/U5': { role: 'worker', cognome: 'BIANCHI', nome: 'ANNA', name: 'BIANCHI ANNA' },
  'users/U6': { role: 'worker', cognome: 'BIANCHI', nome: 'ANNA', name: 'BIANCHI ANNA' },
  'users/U7': { role: 'viewer', cognome: 'NERI', nome: 'PAOLO', name: 'NERI PAOLO' },
  'users/U9': { role: 'worker', cognome: 'GIALLI', nome: 'ZENO', name: 'GIALLI ZENO' },
  'users/U8': { role: 'worker', cognome: 'NICOLÒ', nome: 'SARA', name: 'NICOLÒ SARA' },
  'timesheets/U1__2026_1_0': { workerUid: 'U1', year: 2026, month: 1, days: { 2: { t1f: '9:00', t1t: '13:00' } } },
  'timesheets/U5__2026_2_0': { workerUid: 'U5', year: 2026, month: 2, days: { 3: { t1f: '9:00', t1t: '12:00' } } },
  'timesheets/U6__2026_2_0': { workerUid: 'U6', year: 2026, month: 2, days: { 4: { t1f: '9:00', t1t: '14:00' } } },
  'timesheets/U8__2026_9_0': { workerUid: 'U8', year: 2026, month: 9, days: { 3: { t1f: '9:00', t1t: '11:00' } } },
  'lightsheets/L1': { name: 'VERDI GIULIA', hours: { 2025: (() => { const a = z13(); a[0] = 2; return a; })() } },
};
const fakeSeed = { id: 'rev32-1', [P]: { reset: true, users: [{ email: 'spazioireos@gmail.com', password: 'prova123', uid: 'ADMIN0001' }], docs } };
const yr = { '2026': { default_rate: 18, services: [{ name: 'S', residual: 0, hours: [0,0,0,0,0,0,0,0,0,0,0,0], rate: 18 }], payments: [] } };
const nomi = ['ROSSI MARIO', 'SCONOSCIUTO NESSUNO', 'NERI PAOLO', 'BIANCHI ANNA', 'VERDI GIULIA', 'GIALLI ZENO', 'NICOLO SARA', "D'ANGELO PIA"];
const seed = nomi.map(n => L.op(n, JSON.parse(JSON.stringify(yr))));
async function giro(url, etichetta) {
  process.env.COL_URL = url;
  const browser = await L.chromium.launch();
  const ctx = await L.nuovoContesto(browser, { id: 'rev32-' + etichetta, dati: seed, fakeSeed });
  const page = await L.nuovaPagina(ctx);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456');
  const targa = await page.evaluate(() => (document.querySelector('.revtag') || {}).textContent || '');
  const leggi = (n) => page.evaluate(async n => {
    openS(A.d.findIndex(o => o.name === n));
    for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 100)); if (!Object.keys(FOpending).some(k => FOpending[k])) break; }
    await new Promise(r => setTimeout(r, 200));
    const av = document.querySelector('.fo-nessuno');
    const ts = Array.from(document.querySelectorAll('.year-block th.month-hdr .fo-sugg')).map(s => s.textContent);
    return { av: av ? av.textContent : '', ts };
  }, n);
  const out = { scollegato: await leggi('SCONOSCIUTO NESSUNO') };
  await page.evaluate(() => { A.v = 'cover'; render(); });
  page._risposte.push('spazioireos@gmail.com', 'prova123');
  await page.click('button[onclick="foLogin()"]'); await page.waitForTimeout(700);
  out.stato = await page.evaluate(() => foStato);
  for (const n of nomi) out[n] = await leggi(n);
  const prima = await L.ls(page, 'spazioireos_opoc');
  out.dirty = await page.evaluate(() => A.dirty);
  out.scritture = await page.evaluate(() => __fakefb.log.filter(o => /set|update|delete|batch|transaction|add/.test(o.op)).length);
  // lettura caduta: nessun avviso falso
  await page.evaluate(() => { __fakefb.failReads = true; FOcacheAnno = {}; FOpending = {}; FOfallito = {}; FOletto = {}; });
  out.caduta = await leggi('SCONOSCIUTO NESSUNO');
  await page.evaluate(() => { __fakefb.failReads = false; FOcacheAnno = {}; FOpending = {}; FOfallito = {}; });
  out.datiUguali = prima === await L.ls(page, 'spazioireos_opoc');
  // grafica: 390 e 1280px, misura e colore
  for (const w of [1280, 390]) {
    await page.setViewportSize({ width: w, height: 900 });
    out['g' + w] = await leggi('SCONOSCIUTO NESSUNO').then(() => page.evaluate(() => { const s = document.querySelector('.fo-nessuno'); if (!s) return null; const g = getComputedStyle(s); const r = s.getBoundingClientRect(); return { fs: g.fontSize, col: g.color, dentro: r.right <= document.documentElement.clientWidth + 1, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }; }));
    if (process.env.COL_PNG && etichetta === 'rev32') await page.screenshot({ path: process.env.COL_PNG + '/col-rev32-' + w + '.png', clip: { x: 0, y: 0, width: w, height: 560 } });
  }
  out.targa = targa; out.errori = page._errori.slice();
  await browser.close();
  return out;
}
(async () => {
  const v31 = await giro('http://127.0.0.1:8340/col31/index.html', 'rev31');
  const v = await giro('http://127.0.0.1:8340/col/index.html', 'rev32');
  const RV = (fs.readFileSync(__dirname + '/../index.html', 'utf8').match(/rev (\d+) \\u00b7 (\w+)<\/span>/) || []).slice(1).join(' · ');
  rec('V0a', 'Pagine giuste: rev 31 nel confronto, quella del file nella nuova', 'rev 31 / rev ' + RV, v31.targa + ' / ' + v.targa, /rev 31/.test(v31.targa) && v.targa.indexOf('rev ' + RV) === 0);
  rec('V00', 'Confronto: la rev 31 non mostra mai l\'avviso', 'nessun avviso', nomi.map(n => v31[n].av ? n : '').filter(x => x).join(',') || 'nessuno', nomi.every(n => !v31[n].av));
  rec('V01', 'Scollegato: nessun avviso', 'nessuno', v.scollegato.av || 'nessuno', !v.scollegato.av);
  rec('V02', 'Collegato', 'collegato', v.stato, v.stato === 'collegato');
  rec('V03', 'Nome che non c\'è in Fogli ore → avviso col nome', '«SCONOSCIUTO NESSUNO»', v['SCONOSCIUTO NESSUNO'].av, /nessun operatore con il nome «SCONOSCIUTO NESSUNO»/.test(v['SCONOSCIUTO NESSUNO'].av));
  rec('V04', 'Solo account «viewer» (non compila) → avviso', 'avviso', v['NERI PAOLO'].av || 'nessuno', !!v['NERI PAOLO'].av);
  rec('V05', 'Nome con ore → nessun avviso, TS come prima', 'nessun avviso, TS 4', (v['ROSSI MARIO'].av || 'nessun avviso') + ' / ' + v['ROSSI MARIO'].ts.join(','), !v['ROSSI MARIO'].av && v['ROSSI MARIO'].ts.join(',') === 'TS 4');
  rec('V06', 'Omonimi → resta «TS ?», nessun avviso', 'TS ? senza avviso', (v['BIANCHI ANNA'].av || 'nessun avviso') + ' / ' + v['BIANCHI ANNA'].ts[0], !v['BIANCHI ANNA'].av && v['BIANCHI ANNA'].ts[0] === 'TS ?');
  rec('V07', 'Riga light di un altro anno (2025) → nome conosciuto, nessun avviso', 'nessun avviso, nessun TS nel 2026', (v['VERDI GIULIA'].av || 'nessun avviso') + ' / ' + (v['VERDI GIULIA'].ts.join(',') || 'nessun TS'), !v['VERDI GIULIA'].av && !v['VERDI GIULIA'].ts.length);
  rec('V08', 'Account senza ore nell\'anno → nessun avviso (zero ore non è un nome sbagliato)', 'nessun avviso', v['GIALLI ZENO'].av || 'nessun avviso', !v['GIALLI ZENO'].av);
  rec('V09', 'Accento diverso (NICOLÒ / NICOLO) → stesso nome, nessun avviso', 'nessun avviso, TS 2 a settembre', (v['NICOLO SARA'].av || 'nessun avviso') + ' / ' + v['NICOLO SARA'].ts.join(','), !v['NICOLO SARA'].av && v['NICOLO SARA'].ts.join(',') === 'TS 2');
  rec('V10', 'Nome con apostrofo: avviso scritto intero e senza rompere la pagina', "D'ANGELO PIA", v["D'ANGELO PIA"].av, /D'ANGELO PIA/.test(v["D'ANGELO PIA"].av));
  rec('V11', 'Lettura caduta → nessun avviso falso', 'nessun avviso', v.caduta.av || 'nessun avviso', !v.caduta.av);
  rec('V12', 'Nessun dato cambiato, nessuna scrittura su Fogli ore', 'archivio identico, dirty false, 0 scritture', `${v.datiUguali}, ${v.dirty}, ${v.scritture}`, v.datiUguali && !v.dirty && v.scritture === 0);
  for (const w of [1280, 390]) { const g = v['g' + w]; rec('V13-' + w, `Grafica a ${w}px: 12,5px ambra, dentro lo schermo, nessuno scorrimento laterale`, '12.5px rgb(178, 106, 0)', JSON.stringify(g), g && g.fs === '12.5px' && g.col === 'rgb(178, 106, 0)' && g.sw <= g.cw); }
  rec('V99', 'Nessun errore di pagina', '0', v.errori.join('|') || '0', !v.errori.length && !v31.errori.length);
  L.riepilogo('col-rev32');
})().catch(e => { console.error('ERRORE SCRIPT', e); process.exit(2); });
