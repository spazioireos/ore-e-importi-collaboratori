// col-rev45 — Christian (26/12/2026): «Se metto un nome in anagrafica lo voglio già inserito nella pagina propria; non farmi fare +crea scheda».
// Le persone «Collaboratore» di Anagrafiche hanno la scheda da sole dopo la lettura di Anagrafiche (serve ✔ Salva); chi si elimina non torna.
// Banco comune (porta 8340, finta Firebase), confronto con la rev 44 congelata in /col44/. SOLO DATI INVENTATI.
// Uso: NODE_PATH=/opt/node-tools/node_modules node col-rev45.cjs
const L = require('./col-a01-lib.cjs');
const R0 = L.rec; const rec = (id, f, ok, eff) => R0(id, f, 'sì', eff === undefined ? (ok ? 'sì' : 'no') : eff, !!ok);
const P = 'spazio-ireos-foglio-ore';
const ana = (x) => Object.assign({ codice: '', dip: false, col: true, piva: false, archiviata: false, ver: 1, diff: [], cognome: '', nome: '', luogoNascita: '', dataNascita: '', sesso: '', cf: '', email: '' }, x);
const docs = {
  'users/ADMIN0001': { role: 'admin', name: 'AMMINISTRAZIONE PROVA', email: 'spazioireos@gmail.com' },
  'anagrafiche/A1': ana({ cognome: 'ROSSI', nome: 'MARIO', legami: { col: 'ROSSI MARIO' } }),
  'anagrafiche/A2': ana({ cognome: 'VERDI', nome: 'LUCA', email: 'luca@esempio.it', legami: { col: 'VERDI LUCA' } }),
  'anagrafiche/A3': ana({ cognome: 'NERO', nome: 'ZOE', archiviata: true, legami: { col: 'NERO ZOE' } }),
  'anagrafiche/A4': ana({ cognome: 'BLU', nome: 'ADA', col: false, legami: { col: 'BLU ADA' } })
};
const fakeSeed = { id: 'rev45-1', [P]: { reset: true, users: [{ email: 'spazioireos@gmail.com', password: 'prova123', uid: 'ADMIN0001' }], docs } };
const yr = { '2026': { default_rate: 20, services: [{ name: 'S', residual: 0, hours: [0,0,0,0,0,0,0,0,0,0,0,0], rate: 20 }], payments: [] } };
const seed = [L.op('ROSSI MARIO', JSON.parse(JSON.stringify(yr)))];
async function apri(browser, cart, id) {
  const ctx = await L.nuovoContesto(browser, { id, dati: seed, fakeSeed: Object.assign({}, fakeSeed, { id }), viewport: { width: 1280, height: 900 } });
  const page = await L.nuovaPagina(ctx);
  await page.goto(L.URL.replace('/col/index.html', '/' + cart + '/index.html'), { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456');
  await page.evaluate(() => { A.v = 'cover'; render(); });
  page._risposte.push('spazioireos@gmail.com', 'prova123');
  await page.click('button[onclick="foLogin()"]'); await page.waitForTimeout(1500);
  return { ctx, page };
}
const nomi = p => p.evaluate(() => A.d.map(o => o.name));
(async () => {
  const browser = await L.chromium.launch();
  const V = await apri(browser, 'col44', 'rev45-v'), N = await apri(browser, 'col', 'rev45-n'); const p = N.page;
  rec('Y01', 'rev 44: VERDI LUCA non c\'è finché non si preme «+ Crea scheda»', JSON.stringify(await nomi(V.page)) === '["ROSSI MARIO"]' && await V.page.locator('button.ana-crea').count() === 1);
  const n1 = await nomi(p), box = (await p.locator('.ana-crea-box').innerText().catch(() => '')).replace(/\s+/g, ' ');
  rec('Y02', 'rev 45: la scheda di VERDI LUCA c\'è già, nessun «+ Crea scheda», riga «Creata da sola, da Anagrafiche»', JSON.stringify(n1) === '["ROSSI MARIO","VERDI LUCA"]' && await p.locator('button.ana-crea').count() === 0 && /Creata da sola, da Anagrafiche, la scheda di VERDI LUCA/.test(box), JSON.stringify(n1) + ' · ' + box);
  rec('Y03', 'archiviata (NERO ZOE) e non segnata «Collaboratore» (BLU ADA): niente scheda', !n1.includes('NERO ZOE') && !n1.includes('BLU ADA'));
  const op = await p.evaluate(() => { const o = A.d.find(x => x.name === 'VERDI LUCA'); return { anaId: o.anaId, email: (o.anag || {}).email, anni: Object.keys(o.years), rate: o.years[Object.keys(o.years)[0]].default_rate, sv: o.years[Object.keys(o.years)[0]].services.length }; });
  rec('Y04', 'collegata ad Anagrafiche (dati personali copiati), anno di oggi, tariffa 18, una riga di servizio', op.anaId === 'A2' && op.email === 'luca@esempio.it' && op.anni[0] === String(new Date().getFullYear()) && op.rate === 18 && op.sv === 1, JSON.stringify(op));
  const ls0 = JSON.parse(await L.ls(p, 'spazioireos_opoc') || '[]');
  rec('Y05', 'prima del ✔ Salva i dati salvati non cambiano; «NON SALVATO» acceso', ls0.length === 1 && await p.evaluate(() => !!A.dirty));
  await p.evaluate(() => sv()); await p.waitForTimeout(400);
  const ls1 = JSON.parse(await L.ls(p, 'spazioireos_opoc') || '[]');
  rec('Y06', 'col ✔ Salva la scheda arriva nei dati', ls1.length === 2 && ls1.some(o => o.name === 'VERDI LUCA'));
  await p.evaluate(() => { const i = A.d.findIndex(o => o.name === 'VERDI LUCA'); delOp(i); sv(); }); await p.waitForTimeout(400);
  const es = JSON.parse(await L.ls(p, 'spazioireos_opoc_anaesclusi') || '[]');
  rec('Y07', 'eliminata qui: tolta e messa fra gli esclusi', JSON.parse(await L.ls(p, 'spazioireos_opoc') || '[]').length === 1 && es.indexOf('VERDI LUCA') >= 0, JSON.stringify(es));
  await p.evaluate(() => { anaCenLeggi(true); }); await p.waitForTimeout(900); await p.evaluate(() => { A.v = 'cover'; render(); });
  rec('Y08', 'riletta Anagrafiche: non torna da sola, c\'è il suo «+ Crea scheda VERDI LUCA»', JSON.stringify(await nomi(p)) === '["ROSSI MARIO"]' && await p.locator('button.ana-crea').filter({ hasText: 'VERDI LUCA' }).count() === 1);
  rec('Y09', 'nessun errore di pagina', p._errori.length === 0 && V.page._errori.length === 0, p._errori.concat(V.page._errori).join(' | '));
  await browser.close(); L.riepilogo('col-rev45');
})().catch(e => { console.error(e); process.exit(2); });
