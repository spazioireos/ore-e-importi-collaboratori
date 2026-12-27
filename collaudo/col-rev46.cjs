// col-rev46 — Christian (26/12/2026): «Prepara il passo 2c» (Fase 2: il registro di Collaboratori resta nel browser, 25/12: «Browser»).
// Dopo ogni ✔ Salva righe nel registro di QUESTO browser («spazioireos_opoc_registro»), nel backup e nel ripristino.
// Banco comune (porta 8340), confronto con la rev 45 congelata in /col45/. SOLO DATI INVENTATI.
// Uso: NODE_PATH=/opt/node-tools/node_modules node col-rev46.cjs
const L = require('./col-a01-lib.cjs');
const fs = require('fs'), path = require('path');
const R0 = L.rec; const rec = (id, f, ok, eff) => R0(id, f, 'sì', eff === undefined ? (ok ? 'sì' : 'no') : eff, !!ok);
const RK = 'spazioireos_opoc_registro';
const yr = () => ({ '2026': { default_rate: 20, services: [{ name: 'DOPOSCUOLA', residual: 0, hours: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], rate: 20 }], payments: [] } });
const seed = [L.op('ROSSI MARIO', yr()), L.op('BIANCHI ANNA', yr())];
async function apri(browser, cart, id, opz) {
  opz = opz || {};
  const ctx = await L.nuovoContesto(browser, { id, dati: seed, extra: opz.extra, viewport: opz.viewport || { width: 1280, height: 900 } });
  if (opz.senzaLib) await ctx.route('**/gestionale-v*.js', r => r.abort());
  const page = await L.nuovaPagina(ctx);
  await page.goto(L.URL.replace('/col/index.html', '/' + cart + '/index.html'), { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456');
  await page.evaluate(() => { A.v = 'cover'; render(); });
  return { ctx, page };
}
const reg = async p => JSON.parse(await L.ls(p, RK) || '[]');
const salva = async p => { await p.evaluate(() => sv()); await p.waitForTimeout(400); };
const ultima = (rr, az) => rr.filter(r => r.azione === az).slice(-1)[0];
const testo = r => r ? r.oggetto.nome + ' · ' + (r.campi || []).map(c => c.c + ': ' + c.p + '→' + c.d).join(' | ') : '-';
(async () => {
  const browser = await L.chromium.launch(); let err = [];
  // 1. rev 45: nessun registro
  { const V = await apri(browser, 'col45', 'r46-v'); await V.page.evaluate(() => { A.d.find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[2] = 5; markD(); }); await salva(V.page);
    rec('Z01', 'rev 45: il ✔ Salva funziona e non scrive nessun registro', (await L.ls(V.page, RK)) === null && JSON.parse(await L.ls(V.page, 'spazioireos_opoc')).find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[2] === 5);
    err = err.concat(V.page._errori); await V.ctx.close(); }
  const N = await apri(browser, 'col', 'r46-n'); const p = N.page;
  rec('Z02', 'rev 46 (o successiva): libreria v2 o v3 caricata e all\'apertura il registro è vuoto', await p.evaluate(() => !!(window.GSI && GSI.registro)) && (await L.ls(p, RK)) === null);
  // 2. modifica
  await p.evaluate(() => { const o = A.d.find(x => x.name === 'ROSSI MARIO'); o.years['2026'].services[0].hours[2] = 5; o.years['2026'].services[0].rate = 22.5; markD(); }); await salva(p);
  let rr = await reg(p), r = ultima(rr, 'modifica collaboratore');
  rec('Z03', 'modifica: UNA riga «modifica collaboratore» con ore di marzo e tariffa, etichette leggibili', rr.length === 1 && !!r && r.oggetto.nome === 'ROSSI MARIO' && r.campi.some(c => c.c === '2026 — Servizio 1 («DOPOSCUOLA») — ore Mar' && c.p === '0' && c.d === '5') && r.campi.some(c => c.c === '2026 — Servizio 1 («DOPOSCUOLA») — tariffa €/h' && c.p === '20' && c.d === '22,5') && r.campi.length === 2, testo(r));
  rec('Z04', 'la riga ha la forma del registro del cloud: app, rev 46, quando, chi «questo browser», id', !!r && r.app === 'Collaboratori' && /^rev 4[6-9]$/.test(r.rev) && /^\d{4}-\d\d-\d\dT/.test(r.quando) && r.chi === 'questo browser' && !!r.id && r.nCampi === 2, JSON.stringify(r && { app: r.app, rev: r.rev, q: r.quando, chi: r.chi }));
  await salva(p);
  rec('Z05', '✔ Salva senza modifiche: nessuna riga in più', (await reg(p)).length === 1, (await reg(p)).length);
  // 3. nuovo, eliminato, listino
  await p.evaluate(() => { const y = {}; y['2026'] = { default_rate: 18, services: [{ name: 'CAG', residual: 0, hours: eL(), rate: 18 }], payments: [] }; A.d.push({ sheet: 'VERDI LUCA', name: 'VERDI LUCA', years: y }); markD(); }); await salva(p);
  r = ultima(await reg(p), 'nuovo collaboratore');
  rec('Z06', 'nuovo collaboratore: riga senza i mesi a zero (nome, foglio, servizio, tariffe)', !!r && r.oggetto.nome === 'VERDI LUCA' && !r.campi.some(c => /ore (Gen|Feb|Mar)/.test(c.c)) && r.campi.some(c => c.c === 'Nome' && c.d === 'VERDI LUCA') && r.campi.some(c => /Servizio 1 — nome/.test(c.c) || /Servizio 1 \(«CAG»\) — nome/.test(c.c)), testo(r));
  await p.evaluate(() => { const i = A.d.findIndex(x => x.name === 'BIANCHI ANNA'); A.d.splice(i, 1); markD(); }); await salva(p);
  r = ultima(await reg(p), 'collaboratore eliminato');
  rec('Z07', 'collaboratore eliminato: riga con gli anni della scheda', !!r && r.oggetto.nome === 'BIANCHI ANNA' && r.campi.some(c => c.c === 'Anni della scheda' && c.p === '2026'), testo(r));
  await p.evaluate(() => { listScrivi([{ nome: 'CAG', rate: 19, ruolo: '' }]); }); await salva(p);
  r = ultima(await reg(p), 'modifica listino');
  rec('Z08', 'listino cambiato: riga «modifica listino» al ✔ Salva', !!r && r.campi.some(c => /Listino — voce 1 — servizio/.test(c.c) && c.d === 'CAG'), testo(r));
  // 4. backup e ripristino
  const nPrima = (await reg(p)).length;
  const pk = await p.evaluate(() => pacchetto());
  rec('Z09', 'il ⬇ Backup porta il registro (campo «registro»), formato e operatori come prima', Array.isArray(pk.registro) && pk.registro.length === nPrima && pk.formato === 'opoc-3' && pk.operatori.length === 2, pk.registro && pk.registro.length);
  const altro = { id: '2026-12-20T09:00:00.000Z-0-abcde', quando: '2026-12-20T09:00:00.000Z', uid: '', chi: 'questo browser', app: 'Collaboratori', rev: 'rev 46', azione: 'modifica collaboratore', oggetto: { nome: 'GIALLI SARA' }, campi: [{ c: 'Nome', p: 'X', d: 'GIALLI SARA' }], nCampi: 1 };
  const bk = Object.assign({}, pk, { operatori: [{ sheet: 'GIALLI SARA', name: 'GIALLI SARA', years: yr() }], registro: pk.registro.concat([altro, pk.registro[0]]) });
  const file = path.join(L.OUT, 'col-rev46-backup.json'); fs.writeFileSync(file, JSON.stringify(bk));
  const fc = p.waitForEvent('filechooser'); await p.evaluate(() => impJSON()); const ch = await fc; await ch.setFiles(file); await p.waitForTimeout(1200);
  rr = await reg(p); r = ultima(rr, 'ripristino da backup');
  rec('Z10', 'rimettendo un backup: le righe del backup si uniscono senza doppioni (+1) e c\'è la riga «ripristino da backup»', rr.length === nPrima + 2 && rr.filter(x => x.id === altro.id).length === 1 && !!r && r.campi[0].p === '2' && r.campi[0].d === '1' && /righe del registro portate dal backup: 1/.test(r.nota || ''), rr.length + ' · ' + testo(r) + ' · ' + (r && r.nota));
  await p.evaluate(() => { A.d[0].years['2026'].services[0].hours[0] = 3; markD(); }); await salva(p);
  r = ultima(await reg(p), 'modifica collaboratore');
  rec('Z11', 'dopo il ripristino il confronto parte dai dati rimessi (solo ore Gen di GIALLI SARA)', !!r && r.oggetto.nome === 'GIALLI SARA' && r.campi.length === 1 && /ore Gen/.test(r.campi[0].c), testo(r));
  rec('Z12', 'nessun errore di pagina (rev 46)', p._errori.length === 0, p._errori.join(' | '));
  err = err.concat(p._errori); await N.ctx.close();
  // 5. memoria piena per il registro: i dati si salvano lo stesso, avviso arancio
  { const M = await apri(browser, 'col', 'r46-m'); const q = M.page;
    await q.evaluate(() => { const o = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === 'spazioireos_opoc_registro') throw new Error('QuotaExceededError'); return o.call(this, k, v); }; });
    await q.evaluate(() => { A.d.find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[4] = 7; markD(); }); await q.evaluate(() => sv()); await q.waitForTimeout(200);
    const t = await q.evaluate(() => (document.getElementById('toast') || {}).textContent || [...document.querySelectorAll('div')].map(d => d.textContent).find(x => /Registro delle modifiche non scritto/.test(x || '')) || '');
    rec('Z13', 'registro non scrivibile: i dati sono salvati lo stesso e compare l\'avviso «Registro delle modifiche non scritto…»', JSON.parse(await L.ls(q, 'spazioireos_opoc')).find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[4] === 7 && /Registro delle modifiche non scritto/.test(t), t.slice(0, 120));
    err = err.concat(q._errori); await M.ctx.close(); }
  // 6. tetto di 1 MB: escono le righe più vecchie
  { const big = []; for (let i = 0; i < 1300; i++) big.push({ id: 'v' + i, quando: '2026-01-01T00:00:' + String(i % 60).padStart(2, '0') + '.000Z', app: 'Collaboratori', azione: 'modifica collaboratore', oggetto: { nome: 'VECCHIA ' + i }, campi: [{ c: 'Nota', p: '', d: 'x'.repeat(760) }], nCampi: 1 });
    const M = await apri(browser, 'col', 'r46-g', { extra: { [RK]: JSON.stringify(big) } }); const q = M.page;
    await q.evaluate(() => { A.d.find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[1] = 2; markD(); }); await salva(q);
    const s = await L.ls(q, RK), a = JSON.parse(s);
    rec('Z14', 'registro oltre 1 MB: resta sotto 1 MB, la riga nuova c\'è, escono le più vecchie', s.length <= 1000000 && a[a.length - 1].azione === 'modifica collaboratore' && a[a.length - 1].oggetto.nome === 'ROSSI MARIO' && a[0].id !== 'v0', s.length + ' car. · ' + a.length + ' righe · prima ' + a[0].id);
    err = err.concat(q._errori); await M.ctx.close(); }
  // 7. senza libreria
  { const M = await apri(browser, 'col', 'r46-s', { senzaLib: true }); const q = M.page;
    await q.evaluate(() => { A.d.find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[6] = 4; markD(); }); await salva(q);
    rec('Z15', 'senza la libreria comune il ✔ Salva funziona come prima e il registro resta vuoto', JSON.parse(await L.ls(q, 'spazioireos_opoc')).find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[6] === 4 && (await L.ls(q, RK)) === null && !(await q.evaluate(() => !!window.GSI)));
    err = err.concat(q._errori); await M.ctx.close(); }
  // 8. grafica: copertina e scheda identiche alla rev 45 (salvo la targhetta), 390px
  for (const W of [1280, 390]) {
    const pr = async cart => { const M = await apri(browser, cart, 'r46-w' + W + cart, { viewport: { width: W, height: 900 } }); const q = M.page;
      await q.waitForTimeout(600);   /* le icone dei pulsanti arrivano al fotogramma dopo (rev 40) */
      const a = await q.evaluate(() => document.body.innerText.replace(/rev \d+ · \S+/g, '')); await q.evaluate(() => { A.sel = 0; A.v = 'sheet'; render(); }); await q.waitForTimeout(300);
      const b = await q.evaluate(() => document.body.innerText.replace(/rev \d+ · \S+/g, '')); const sw = await q.evaluate(() => document.documentElement.scrollWidth); err = err.concat(q._errori); await M.ctx.close(); return { a, b, sw }; };
    const A45 = await pr('col45'), A46 = await pr('col');
    rec('Z16-' + W, W + 'px: copertina e scheda con lo stesso testo della rev 45, stessa larghezza', A45.a === A46.a && A45.b === A46.b && A45.sw === A46.sw, (A45.a === A46.a) + ' · ' + (A45.b === A46.b) + ' · ' + A45.sw + '→' + A46.sw);
  }
  rec('Z17', 'nessun errore di pagina in tutte le prove', err.length === 0, err.join(' | '));
  await browser.close(); L.riepilogo('col-rev46');
})().catch(e => { console.error(e); process.exit(2); });
