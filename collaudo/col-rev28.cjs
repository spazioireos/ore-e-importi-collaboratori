// col-rev28.cjs (29/11/2026): (1) «TS»: ore dell'account e ore delle righe light della stessa persona NON si sommano (Christian: «non devono
// sommarsi»): per mese vale l'account se ha ore, altrimenti la riga light; (2) riquadro «Il credito viene da»: avviso quando le righe non tornano
// col credito. Confronto con la rev 27 in /col27/ (COL27_URL). SOLO DATI INVENTATI.
const L = require('./col-a01-lib.cjs');
const { rec } = L;
const P = 'spazio-ireos-foglio-ore';
const z13 = () => [0,0,0,0,0,0,0,0,0,0,0,0,0];
const lh = (m) => { const a = z13(); for (const k in m) a[k] = m[k]; return a; };
const docs = {
  'users/ADMIN0001': { role: 'admin', name: 'AMMINISTRAZIONE PROVA', email: 'spazioireos@gmail.com' },
  'users/U1': { role: 'worker', cognome: 'ROSSI', nome: 'LUCA', name: 'ROSSI LUCA' },
  'timesheets/U1__2026_10_0': { workerUid: 'U1', year: 2026, month: 10, days: { 5: { t1f: '9:00', t1t: '13:00' }, 6: { t1f: '9:00', t1t: '11:00' } } },
  'lightsheets/L1': { name: 'ROSSI LUCA', hours: { 2026: lh({ 10: 3, 11: 5 }) } },
  'lightsheets/L2': { name: 'ROSSI LUCA', hours: { 2026: lh({ 11: 2 }) } },
  'lightsheets/L3': { name: 'VERDI GIULIA', hours: { 2026: lh({ 0: 2 }) } },
  'lightsheets/L4': { name: 'VERDI GIULIA', hours: { 2026: lh({ 0: 4 }) } },
};
const fakeSeed = { id: 'r28-1', [P]: { reset: true, users: [{ email: 'spazioireos@gmail.com', password: 'prova123', uid: 'ADMIN0001' }], docs } };
const h12 = (m) => { const a = [0,0,0,0,0,0,0,0,0,0,0,0]; for (const k in m) a[k] = m[k]; return a; };
const yr = (svcs, pays, extra) => ({ '2026': Object.assign({ default_rate: 20, services: svcs, payments: pays || [] }, extra || {}) });
const seed = [
  L.op('ROSSI LUCA', yr([L.svc('S', 20)])),
  L.op('VERDI GIULIA', yr([L.svc('S', 20)])),
  L.op('NERI ANNA', yr([L.svc('LAB', 20, h12({ 0: 10, 1: 10 }))], [{ date: '10/03/2026', hours: 10, rate: 23 }], { rettOre: -2, rettImp: -40 })),
  L.op('BIANCHI SARA', yr([L.svc('LAB', 20, h12({ 0: 10, 1: 10 }))], [{ date: '10/03/2026', hours: 10, rate: 20 }])),
];
async function prova(url, tag) {
  const browser = await L.chromium.launch();
  const ctx = await L.nuovoContesto(browser, { id: 'r28-' + tag, dati: JSON.parse(JSON.stringify(seed)), fakeSeed });
  const page = await L.nuovaPagina(ctx);
  if (url) { await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(300); } else await L.apri(page);
  const ts = (n) => page.evaluate(async n => {
    openS(A.d.findIndex(o => o.name === n));
    for (let i = 0; i < 30; i++) { await new Promise(r => setTimeout(r, 100)); if (!Object.keys(FOpending).some(k => FOpending[k])) break; }
    await new Promise(r => setTimeout(r, 150));
    return Array.from(document.querySelectorAll('.year-block th.month-hdr')).map(t => { const s = t.querySelector('.fo-sugg'); return s ? s.textContent : ''; });
  }, n);
  const riq = (n) => page.evaluate(n => { openS(A.d.findIndex(o => o.name === n)); const d = Array.from(document.querySelectorAll('div')).find(x => /viene da:/.test(x.textContent) && x.children.length > 1 && /viene da:/.test(x.children[0].textContent)); return d ? d.innerText : ''; }, n);
  const r = { riqNeri: await riq('NERI ANNA'), riqBianchi: await riq('BIANCHI SARA') };
  page._risposte.push('spazioireos@gmail.com', 'prova123');
  await page.evaluate(() => { A.v = 'cover'; render(); });
  await page.click('button[onclick="foLogin()"]'); await page.waitForTimeout(600);
  r.rossi = await ts('ROSSI LUCA'); r.verdi = await ts('VERDI GIULIA');
  r.ver = await page.evaluate(() => typeof REV_FILE === 'string' ? REV_FILE.replace('rev', 'rev ') : '');
  r.err = page._errori ? page._errori.length : 0;
  r.scritture = await page.evaluate(() => __fakefb.log.filter(o => /set|update|delete|batch|add/.test(o.op)).length);
  await browser.close(); return r;
}
(async () => {
  const v27 = await prova(process.env.COL27_URL || 'http://127.0.0.1:8340/col27/index.html', '27');
  rec('R00', 'rev 27 (confronto): ROSSI LUCA ottobre = account 6 + light 3 sommati', 'Ott TS 9', 'Ott ' + v27.rossi[9], v27.rossi[9] === 'TS 9');
  rec('R00c', 'rev 27 (confronto): la versione caricata è la 27', 'rev 27', v27.ver, /rev 27/.test(v27.ver));
  rec('R00b', 'rev 27 (confronto): nessun avviso nel riquadro di NERI ANNA', 'nessun avviso', /non tornano/.test(v27.riqNeri) ? 'avviso' : 'nessun avviso', !/non tornano/.test(v27.riqNeri));
  const v = await prova(null, '28');
  rec('R01', 'Ottobre: l\'account ha ore → vale l\'account (6), la riga light (3) non si somma', 'Ott TS 6', 'Ott ' + v.rossi[9], v.rossi[9] === 'TS 6');
  rec('R02', 'Novembre: l\'account non ha ore → vale la riga light (5 + 2 di due materie)', 'Nov TS 7', 'Nov ' + v.rossi[10], v.rossi[10] === 'TS 7');
  rec('R03', 'Solo righe light (due materie): si sommano fra loro come prima', 'Gen TS 6', 'Gen ' + v.verdi[0], v.verdi[0] === 'TS 6');
  rec('R04', 'Nessuna scrittura su Fogli ore', '0', v.scritture, v.scritture === 0);
  rec('R05', 'Rettifica scritta a mano con ore e importo che non si corrispondono (NERI ANNA: −2 h e −40 €): avviso nel riquadro', 'avviso con la differenza', v.riqNeri.split('\n').filter(x => /non tornano/.test(x)).join(' ') || 'nessun avviso', /non tornano col credito residuo/.test(v.riqNeri));
  rec('R06', 'Liquidazione alla tariffa del servizio (BIANCHI SARA): nessun avviso', 'nessun avviso', /non tornano/.test(v.riqBianchi) ? 'avviso' : 'nessun avviso', !/non tornano/.test(v.riqBianchi) && /viene da:/.test(v.riqBianchi));
  rec('R07', 'Errori di pagina', '0', v.err, v.err === 0);
  L.riepilogo('col-rev28');
})();
