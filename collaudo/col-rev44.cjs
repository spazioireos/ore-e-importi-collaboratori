// col-rev44 — Fase 1 (Christian: «Ok»): il «TS» dall'account di Fogli ore collegato in Anagrafiche (legami.fo, Anagrafiche rev 16), non dal nome.
// Banco comune (porta 8340, finta Firebase), confronto con la rev 43 congelata in /col43/. SOLO DATI INVENTATI.
// Uso: NODE_PATH=/opt/node-tools/node_modules node col-rev44.cjs [cartella-png]
const L = require('./col-a01-lib.cjs');
const { rec } = L;
const fs = require('fs');
const P = 'spazio-ireos-foglio-ore';
const PNG = process.argv[2] || '';
const z13 = () => [0,0,0,0,0,0,0,0,0,0,0,0,0];
const ana = (x) => Object.assign({ codice: '', dip: false, col: true, piva: false, archiviata: false, ver: 1, diff: [], cognome: '', nome: '' }, x);
const docs = {
  'users/ADMIN0001': { role: 'admin', name: 'AMMINISTRAZIONE PROVA', email: 'spazioireos@gmail.com' },
  'users/U5': { role: 'worker', cognome: 'BIANCHI', nome: 'ANNA' },
  'users/U6': { role: 'worker', cognome: 'BIANCHI', nome: 'ANNA' },
  'users/U2': { role: 'worker', cognome: 'ROSSO', nome: 'MARIO' },
  'users/U3': { role: 'worker', cognome: 'VERDI', nome: 'LUCA' },
  'users/U7': { role: 'disabled', cognome: 'GIALLI', nome: 'ZENO' },
  'users/U8': { role: 'worker', cognome: 'NERI', nome: 'PIA' },
  'users/U9': { role: 'worker', cognome: 'BLU', nome: 'ADA' },
  'timesheets/U5__2026_2_0': { workerUid: 'U5', year: 2026, month: 2, days: { 3: { t1f: '9:00', t1t: '12:00' } } },
  'timesheets/U6__2026_2_0': { workerUid: 'U6', year: 2026, month: 2, days: { 4: { t1f: '9:00', t1t: '14:00' } } },
  'timesheets/U2__2026_1_0': { workerUid: 'U2', year: 2026, month: 1, days: { 2: { t1f: '9:00', t1t: '13:00' } } },
  'timesheets/U3__2026_3_0': { workerUid: 'U3', year: 2026, month: 3, days: { 2: { t1f: '9:00', t1t: '11:00' } } },
  'timesheets/U7__2026_4_0': { workerUid: 'U7', year: 2026, month: 4, days: { 2: { t1f: '9:00', t1t: '12:00' } } },
  'timesheets/U8__2026_1_0': { workerUid: 'U8', year: 2026, month: 1, days: { 2: { t1f: '9:00', t1t: '10:00' } } },
  'lightsheets/L1': { name: 'NERI PIA', hours: { 2026: (() => { const a = z13(); a[0] = 5; a[1] = 6; return a; })() } },
  'anagrafiche/A1': ana({ cognome: 'BIANCHI', nome: 'ANNA', legami: { col: 'BIANCHI ANNA', fo: 'U6' } }),
  'anagrafiche/A2': ana({ cognome: 'ROSSI', nome: 'MARIO', legami: { col: 'ROSSI MARIO', fo: 'U2' } }),
  'anagrafiche/A3': ana({ cognome: 'VERDI', nome: 'LUCA', legami: { col: 'VERDI LUCA' } }),
  'anagrafiche/A4': ana({ cognome: 'GIALLI', nome: 'ZENO', legami: { col: 'GIALLI ZENO', fo: 'U7' } }),
  'anagrafiche/A5': ana({ cognome: 'NERI', nome: 'PIA', legami: { col: 'NERI PIA', fo: 'U8' } }),
  'anagrafiche/A6': ana({ cognome: 'BLU', nome: 'ADA', legami: { col: 'BLU ADA', fo: 'U9' } })
};
const fakeSeed = { id: 'rev44-1', [P]: { reset: true, users: [{ email: 'spazioireos@gmail.com', password: 'prova123', uid: 'ADMIN0001' }], docs } };
const yr = { '2026': { default_rate: 18, services: [{ name: 'S', residual: 0, hours: [0,0,0,0,0,0,0,0,0,0,0,0], rate: 18 }], payments: [] } };
const nomi = ['BIANCHI ANNA', 'ROSSI MARIO', 'VERDI LUCA', 'GIALLI ZENO', 'NERI PIA', 'BLU ADA'];
const seed = nomi.map(n => L.op(n, JSON.parse(JSON.stringify(yr))));
async function giro(url, etichetta) {
  const browser = await L.chromium.launch();
  const ctx = await L.nuovoContesto(browser, { id: 'rev44-' + etichetta, dati: seed, fakeSeed, dsf: PNG ? 2 : 1, viewport: { width: 1280, height: 900 } });
  const page = await L.nuovaPagina(ctx);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456');
  const targa = await page.evaluate(() => (document.querySelector('.revtag') || {}).textContent || '');
  const leggi = (n) => page.evaluate(async n => {
    openS(A.d.findIndex(o => o.name === n));
    for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 100)); if (!Object.keys(FOpending).some(k => FOpending[k])) break; }
    await new Promise(r => setTimeout(r, 250));
    const av = document.querySelector('.fo-nessuno'), acc = document.querySelector('.fo-acc');
    const ts = Array.from(document.querySelectorAll('.year-block th.month-hdr')).map((th, i) => { const s = th.querySelector('.fo-sugg'); return s ? i + ':' + s.textContent : ''; }).filter(x => x);
    const tit = (document.querySelector('.year-block th.month-hdr .fo-sugg') || {}).title || '';
    return { av: av ? av.textContent : '', acc: acc ? acc.textContent : '', ts, tit };
  }, n);
  await page.evaluate(() => { A.v = 'cover'; render(); });
  page._risposte.push('spazioireos@gmail.com', 'prova123');
  await page.click('button[onclick="foLogin()"]'); await page.waitForTimeout(1200);
  const out = { stato: await page.evaluate(() => foStato) };
  const prima = await L.ls(page, 'spazioireos_opoc');
  for (const n of nomi) out[n] = await leggi(n);
  out.scritture = await page.evaluate(() => __fakefb.log.filter(o => /set|update|delete|batch|transaction|add/.test(o.op)).length);
  out.datiUguali = prima === await L.ls(page, 'spazioireos_opoc');
  out.dirty = await page.evaluate(() => !!A.dirty);
  if (etichetta === 'rev44') {
    /* collegamento tolto in Anagrafiche (rilettura): si torna al nome, «TS ?» per gli omonimi */
    await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('__fakefb__spazio-ireos-foglio-ore')); }).catch(() => {});
    await page.evaluate(() => { __fakefb.seed('spazio-ireos-foglio-ore', { 'anagrafiche/A1': { codice: '', dip: false, col: true, piva: false, archiviata: false, ver: 2, diff: [], cognome: 'BIANCHI', nome: 'ANNA', legami: { col: 'BIANCHI ANNA' } } }); anaCenLeggi(true); });
    await page.waitForTimeout(800); out.tolto = await leggi('BIANCHI ANNA');
    for (const w of [1280, 390]) {
      await page.setViewportSize({ width: w, height: 900 }); await page.evaluate(() => { anaCenLeggi(true); }); await page.waitForTimeout(400);
      const r = await leggi('ROSSI MARIO');
      out['g' + w] = await page.evaluate(() => { const s = document.querySelector('.fo-acc'); if (!s) return null; const g = getComputedStyle(s); return { fs: parseFloat(g.fontSize), sw: document.documentElement.scrollWidth, ok: true }; });
      if (PNG) { fs.mkdirSync(PNG, { recursive: true }); const el = await page.$('.year-block'); await el.screenshot({ path: PNG + '/col-rev44-' + w + '.png', clip: undefined }); }
    }
  }
  out.targa = targa; out.errori = page._errori.slice();
  await browser.close();
  return out;
}
(async () => {
  const v43 = await giro('http://127.0.0.1:8340/col43/index.html', 'rev43');
  const v = await giro('http://127.0.0.1:8340/col/index.html', 'rev44');
  const RV = (fs.readFileSync(__dirname + '/../index.html', 'utf8').match(/var REV_FILE="rev(\d+)"/) || [])[1];
  rec('W00', 'Pagine giuste: rev 43 nel confronto, rev ' + RV + ' nella nuova; collegato', 'rev 43 / rev ' + RV, v43.targa + ' / ' + v.targa + ' / ' + v.stato, /rev 43/.test(v43.targa) && v.targa.indexOf('rev ' + RV) === 0 && v.stato === 'collegato');
  rec('W01', 'Omonimi BIANCHI ANNA: la rev 43 dice «TS ?», la rev 44 le ore dell\'account collegato (U6: 5 h a febbraio)', 'TS ? in tutti i mesi / 1:TS 5', v43['BIANCHI ANNA'].ts.join(',') + ' / ' + v['BIANCHI ANNA'].ts.join(','), v43['BIANCHI ANNA'].ts.length === 12 && v43['BIANCHI ANNA'].ts.every(x => /TS \?$/.test(x)) && v['BIANCHI ANNA'].ts.join(',') === '1:TS 5');
  rec('W02', 'Nome diverso in Fogli ore (ROSSO MARIO): la rev 43 avvisa «nessun operatore», la rev 44 mostra TS 4 senza avviso', 'avviso / 0:TS 4', (v43['ROSSI MARIO'].av ? 'avviso' : 'nessuno') + ' / ' + v['ROSSI MARIO'].ts.join(',') + ' ' + (v['ROSSI MARIO'].av ? 'avviso' : ''), !!v43['ROSSI MARIO'].av && v['ROSSI MARIO'].ts.join(',') === '0:TS 4' && !v['ROSSI MARIO'].av);
  rec('W03', 'Senza collegamento (VERDI LUCA): come prima, per nome, senza la scritta nuova', '2:TS 2 in tutte e due', v43['VERDI LUCA'].ts.join(',') + ' / ' + v['VERDI LUCA'].ts.join(',') + ' / ' + (v['VERDI LUCA'].acc || 'niente'), v43['VERDI LUCA'].ts.join(',') === '2:TS 2' && v['VERDI LUCA'].ts.join(',') === '2:TS 2' && !v['VERDI LUCA'].acc);
  rec('W04', 'Account disattivato collegato (GIALLI ZENO): le sue ore contano (TS 3 ad aprile)', '3:TS 3', v43['GIALLI ZENO'].ts.join(',') + ' / ' + v['GIALLI ZENO'].ts.join(','), v['GIALLI ZENO'].ts.join(',') === '3:TS 3');
  rec('W05', 'Account e riga light (NERI PIA): ogni mese l\'account se ha ore, altrimenti la riga light (come la rev 28)', '0:TS 1,1:TS 6', v43['NERI PIA'].ts.join(',') + ' / ' + v['NERI PIA'].ts.join(','), v['NERI PIA'].ts.join(',') === '0:TS 1,1:TS 6' && v43['NERI PIA'].ts.join(',') === '0:TS 1,1:TS 6');
  rec('W06', 'Account collegato senza ore nell\'anno (BLU ADA): nessun TS, nessun avviso', 'niente', v['BLU ADA'].ts.join(',') + ' ' + v['BLU ADA'].av, v['BLU ADA'].ts.length === 0 && !v['BLU ADA'].av);
  rec('W07', 'Riga «ORE EFFETTUATE»: «🔗 dall\'account collegato in Anagrafiche» per chi è collegato; il TS lo dice nel suggerimento', 'scritta + suggerimento', v['ROSSI MARIO'].acc + ' | ' + v['ROSSI MARIO'].tit.slice(0, 90), /dall.account collegato in Anagrafiche/.test(v['ROSSI MARIO'].acc) && /account collegato in Anagrafiche/.test(v['ROSSI MARIO'].tit) && !v43['ROSSI MARIO'].acc);
  rec('W08', 'Collegamento tolto in Anagrafiche: si torna al nome («TS ?» per gli omonimi), la scritta sparisce', 'TS ? in tutti i mesi', v.tolto.ts.join(',') + ' / ' + (v.tolto.acc || 'niente'), v.tolto.ts.length === 12 && v.tolto.ts.every(x => /TS \?$/.test(x)) && !v.tolto.acc);
  rec('W09', 'Nessuna scrittura in Firebase; dati di Collaboratori invariati, niente da salvare', '0 · uguali · no', v.scritture + ' · ' + v.datiUguali + ' · ' + v.dirty, v.scritture === 0 && v.datiUguali && !v.dirty);
  rec('W10', 'Scritta a 12,5px; 1280 e 390px senza scorrimento laterale', '≥12,5 · ≤1280 · ≤390', JSON.stringify([v.g1280, v.g390]), v.g1280 && v.g390 && v.g1280.fs >= 12.5 && v.g1280.sw <= 1280 && v.g390.sw <= 390);
  rec('W11', '0 errori di pagina', '0', v.errori.length + v43.errori.length, v.errori.length === 0 && v43.errori.length === 0);
  L.riepilogo('col-rev44');
})();
