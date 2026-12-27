// col-rev42.cjs — rev 42 (23/12/2026, Fase 1 del progetto di evoluzione): libreria comune v1, registro degli errori nel browser.
// Confronto con la rev 41 in /col41/ (localizza.py su `git show <rev 41>:index.html`). DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/col-rev42.cjs
const L = require('./col-a01-lib.cjs'); const { rec } = L; const path = require('path');
const REVF = (require('fs').readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/var REV_FILE="rev(\d+)"/) || [])[1];
const URL41 = L.URL.replace('/col/', '/col41/');
const dati = () => [
  L.op('ROSSI PROVA', { '2026': { default_rate: 18, services: [L.svc('Educativa', 18, [10, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])], payments: [] } }, { anag: { cf: 'RSSPRV80A01F205X', email: 'rossi@esempio.it' } }),
  L.op('BIANCHI PROVA', { '2026': { default_rate: 20, services: [L.svc('Doposcuola', 20)], payments: [] } })];
async function apri(browser, url, id, opz) {
  opz = opz || {};
  const ctx = await L.nuovoContesto(browser, { id, dati: dati(), viewport: opz.vp || { width: 1280, height: 900 } });
  if (opz.senzaLib) await ctx.route('**/gestionale-v*.js', r => r.abort())   /* dalla rev 46 la libreria è la v2 (= v1 + registro): si bloccano tutte e due */;
  const page = await L.nuovaPagina(ctx); await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(300); return { ctx, page };
}
const testo = pg => pg.evaluate(() => { document.querySelectorAll('.avv-cov').forEach(e => e.style.display = 'none'); return document.body.innerText; }).then(t => t.replace(/rev 4\d · \d\d[a-z]{3}\d\d/g, 'REV').replace(/\s+/g, ' '));   /* dalla rev 43 il riquadro degli avvisi della copertina si nasconde prima del confronto (attesa aggiornata, non aggirata) */
const pulsanti = pg => pg.evaluate(() => Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent).map(b => [b.textContent.replace(/\s+/g, ' ').trim(), b.getAttribute('data-col') || '', getComputedStyle(b).backgroundColor].join('|')));
const registro = pg => pg.evaluate(() => JSON.parse(localStorage.getItem('spazioireos_errori') || '[]'));
async function cambiaESalva(pg, ore) {
  await pg.evaluate(o => { A.d.find(x => x.name === 'ROSSI PROVA').years['2026'].services[0].hours[2] = o; A.dirty = true; sv(); }, ore); await pg.waitForTimeout(400);
}
(async () => {
  const browser = await L.chromium.launch(); const V = {};
  { const { ctx, page } = await apri(browser, URL41, 'r42-v41');
    await page.evaluate(() => { A.v = 'cover'; render(); }); await page.waitForTimeout(250); V.cop = { t: await testo(page), b: await pulsanti(page) };
    await page.evaluate(() => openS(0)); await page.waitForTimeout(250); V.sch = { t: await testo(page), b: await pulsanti(page) };
    V.gsi = await page.evaluate(() => typeof window.GSI); await ctx.close(); }
  const { ctx, page } = await apri(browser, L.URL, 'r42-v42');
  const tg = await page.evaluate(() => (document.body.textContent.match(/rev \d+ · \d\d[a-z]{3}\d\d/) || [''])[0]);
  rec('S01', 'Targhetta della rev ' + REVF + ' (data letta dal file: attesa aggiornata, non aggirata)', 'rev ' + REVF, tg, tg.indexOf('rev ' + REVF + ' · ') === 0);
  const v = await page.evaluate(() => window.GSI && GSI.versione);
  rec('S02', 'La rev 41 non ha la libreria, la rev ' + REVF + ' sì (v1; dalla rev 46 v2; dalla rev 47 v3)', 'undefined · v1/v2/v3', V.gsi + ' · ' + v, V.gsi === 'undefined' && (v === 'v1' || v === 'v2' || v === 'v3'));
  await page.evaluate(() => { A.v = 'cover'; render(); }); await page.waitForTimeout(250);
  let t = await testo(page), b = await pulsanti(page);
  rec('S03', 'Copertina: testo identico alla rev 41 (salvo la targhetta)', V.cop.t.length, t.length, t === V.cop.t);
  rec('S04', 'Copertina: stessi pulsanti e stessi colori della rev 41', V.cop.b.length, b.length, JSON.stringify(b) === JSON.stringify(V.cop.b));
  await page.evaluate(() => openS(0)); await page.waitForTimeout(250);
  t = await testo(page); b = await pulsanti(page);
  rec('S05', 'Scheda: testo identico alla rev 41 (salvo la targhetta)', V.sch.t.length, t.length, t === V.sch.t);
  rec('S06', 'Scheda: stessi pulsanti e stessi colori della rev 41', V.sch.b.length, b.length, JSON.stringify(b) === JSON.stringify(V.sch.b));
  rec('S07', 'In uso normale il registro degli errori resta vuoto', 0, (await registro(page)).length, (await registro(page)).length === 0);
  await cambiaESalva(page, 7);
  let d = await L.datiLS(page);
  rec('S08', 'Il ✔ Salva salva come prima (archivio aggiornato, registro vuoto)', '7 · 0', d.find(o => o.name === 'ROSSI PROVA').years['2026'].services[0].hours[2] + ' · ' + (await registro(page)).length, d.find(o => o.name === 'ROSSI PROVA').years['2026'].services[0].hours[2] === 7 && (await registro(page)).length === 0);
  await page.evaluate(() => { setTimeout(() => { throw new Error('errore di prova provocato'); }, 0); }); await page.waitForTimeout(400);
  let r = await registro(page);
  rec('S09', 'Un errore di pagina finisce nel registro con app e revisione', 'Collaboratori · rev ' + REVF + ' · pagina', JSON.stringify(r[0] || {}), r.length === 1 && r[0].app === 'Collaboratori' && r[0].rev === 'rev ' + REVF && r[0].tipo === 'pagina');
  await page.evaluate(() => { const o = Storage.prototype.setItem; window.__setOrig = o; Storage.prototype.setItem = function (k, val) { if (k === 'spazioireos_opoc') throw new Error('QuotaExceededError: memoria piena'); return o.call(this, k, val); }; });
  await cambiaESalva(page, 9);
  r = await registro(page); d = await L.datiLS(page);
  const toast = await page.evaluate(() => document.body.innerText.indexOf('Errore salvataggio') >= 0);
  rec('S10', 'Memoria piena: avviso di sempre, archivio intatto, riga «salvataggio» nel registro', 'avviso · 7 · salvataggio', toast + ' · ' + d.find(o => o.name === 'ROSSI PROVA').years['2026'].services[0].hours[2] + ' · ' + r.map(x => x.tipo).join(','), toast && d.find(o => o.name === 'ROSSI PROVA').years['2026'].services[0].hours[2] === 7 && r.some(x => x.tipo === 'salvataggio' && /memoria piena/.test(x.msg)));
  await page.evaluate(() => { Storage.prototype.setItem = window.__setOrig; });
  await page.evaluate(() => { foStato = 'collegato'; FOdb = { collection: () => ({ get: () => Promise.reject({ code: 'permission-denied', message: 'Missing or insufficient permissions.' }) }) }; anaCen.err = ''; anaCenLeggi(true);
    window.foCostruisciAnno = () => Promise.reject({ code: 'unavailable', message: 'Failed to get document because the client is offline.' }); FOcacheAnno = {}; FOfallito = {}; foSuggerimentiAnno(2026); });
  await page.waitForTimeout(400); r = await registro(page);
  rec('S11', 'Lettura di Anagrafiche e di Fogli ore non riuscita: due righe «database»', 'permission-denied · unavailable', r.filter(x => x.tipo === 'database').map(x => x.msg.split(':')[0]).join(' · '), r.some(x => x.tipo === 'database' && /permission-denied/.test(x.msg)) && r.some(x => x.tipo === 'database' && /unavailable/.test(x.msg)));
  await page.evaluate(() => { foStato = 'spento'; FOdb = null; render(); }); await page.waitForTimeout(200);
  rec('S12', 'Nel registro non ci sono nomi, codici fiscali o mail', 'nessuno', JSON.stringify(r).slice(0, 160), !/ROSSI|BIANCHI|RSSPRV|@/.test(JSON.stringify(r)));
  await cambiaESalva(page, 11); d = await L.datiLS(page);
  rec('S13', 'Tolto il guasto, il ✔ Salva salva', 11, d.find(o => o.name === 'ROSSI PROVA').years['2026'].services[0].hours[2], d.find(o => o.name === 'ROSSI PROVA').years['2026'].services[0].hours[2] === 11);
  rec('S14', 'Nessun errore di pagina oltre a quello provocato', '0', page._errori.filter(e => !/prova provocato/.test(e)).join(' | '), page._errori.filter(e => !/prova provocato/.test(e)).length === 0);
  await ctx.close();
  { const { ctx, page } = await apri(browser, L.URL, 'r42-senza', { senzaLib: true });
    rec('S15', 'Senza libreria l\'app si apre lo stesso', 'undefined', await page.evaluate(() => typeof window.GSI), await page.evaluate(() => typeof window.GSI === 'undefined' && !!document.querySelector('.cover-header')));
    await page.evaluate(() => openS(0)); await page.waitForTimeout(250); await cambiaESalva(page, 5); const d2 = await L.datiLS(page);
    rec('S16', '… e salva come prima, senza errori di pagina', '5 · 0', d2.find(o => o.name === 'ROSSI PROVA').years['2026'].services[0].hours[2] + ' · ' + page._errori.length, d2.find(o => o.name === 'ROSSI PROVA').years['2026'].services[0].hours[2] === 5 && page._errori.length === 0);
    await ctx.close(); }
  { const { ctx, page } = await apri(browser, L.URL, 'r42-tel', { vp: { width: 390, height: 800 } });
    const w1 = await page.evaluate(() => document.documentElement.scrollWidth); await page.evaluate(() => openS(0)); await page.waitForTimeout(250); const w2 = await page.evaluate(() => document.documentElement.scrollWidth);
    rec('S17', '390px: nessuno scorrimento laterale', '≤390', w1 + ' · ' + w2, w1 <= 390 && w2 <= 390); await ctx.close(); }
  await browser.close(); L.riepilogo('col-rev42');
})();
