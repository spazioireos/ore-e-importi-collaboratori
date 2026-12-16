// col-rev34 — audit del sistema contrattuale del 13/12/2026 (Christian: «P1, p2, p3 nu*»), parte Collaboratori:
// P1/M1 proroga tacita (fine = data «fino al», monte ore del periodo prorogato distinto), P2/M2 atto in vigore oggi (atto futuro = «PROSSIMO»;
// lettere in blocco sull'atto più recente come prima), M6 tariffa dei servizi diversa dall'importo orario dell'atto, M10 avvisi a 12,5px.
// Banco comune (porta 8340), confronto con la rev 33 congelata in /col33/. SOLO DATI INVENTATI. Uso: node col-rev34.cjs
const L = require('./col-a01-lib.cjs');
const fs = require('fs'); const path = require('path');
let P = 0, F = 0; const T = (id, ok, d) => { ok ? P++ : F++; console.log((ok ? '  OK  ' : '  NO  ') + id + (d !== undefined ? '  -> ' + String(d).slice(0, 260) : '')); return ok; };
const ore = (h) => { const a = [0,0,0,0,0,0,0,0,0,0,0,0]; Object.keys(h).forEach(m => a[+m] = h[m]); return a; };
const yr = (svcs) => ({ '2026': { default_rate: 18, services: svcs, payments: [] } });
const mk = (n, svcs, atti) => { const o = L.op(n, JSON.parse(JSON.stringify(yr(svcs)))); o.anag = { cognome: n.split(' ')[0], nome: n.split(' ')[1], atti }; return o; };
const S = (h, rate, name) => ({ name: name || 'SERVIZIO', residual: 0, hours: ore(h), rate: rate || 18 });
const seed = [
  mk('PROVA TACITA', [S({ 5: 10, 6: 8 })], [{ tipoAtto: 'INCARICO INIZIALE', dataAvvio: '01/01/2026', dataConclusione: '30/06/2026', prorogaFlag: true, dataProrogaTacita: '31/08/2026', monteOreTot: '15', importoOC: '18', corpoOrario: 'ORARIO' }]),
  mk('PROVA SENZAPRO', [S({ 5: 10, 6: 8 })], [{ tipoAtto: 'INCARICO INIZIALE', dataAvvio: '01/01/2026', dataConclusione: '30/06/2026', prorogaFlag: false, monteOreTot: '15', importoOC: '18', corpoOrario: 'ORARIO' }]),
  mk('PROVA FUTURO', [S({ 2: 5 })], [{ tipoAtto: 'INCARICO INIZIALE', dataAvvio: '01/01/2026', dataConclusione: '31/12/2026', importoOC: '18', corpoOrario: 'ORARIO' }, { tipoAtto: 'VARIAZIONE', dataAvvio: '01/09/2027', dataConclusione: '31/12/2027', importoOC: '25', corpoOrario: 'ORARIO' }]),
  mk('PROVA SOLOFUT', [S({})], [{ tipoAtto: 'VARIAZIONE', dataAvvio: '01/03/2028', importoOC: '30' }, { tipoAtto: 'INCARICO INIZIALE', dataAvvio: '01/09/2027', importoOC: '22' }]),
  mk('PROVA TARIFFA', [S({ 5: 4, 6: 3 }, 18, 'DOPOSCUOLA'), S({ 6: 2 }, 20.5, 'CAG')], [{ tipoAtto: 'INCARICO INIZIALE', dataAvvio: '01/01/2026', dataConclusione: '31/12/2026', importoOC: '20,50', corpoOrario: 'ORARIO' }]),
  mk('PROVA CORPO', [S({ 5: 4 }, 18)], [{ tipoAtto: 'INCARICO INIZIALE', dataAvvio: '01/01/2026', dataConclusione: '31/12/2026', importoOC: '500', corpoOrario: 'A CORPO/FORFAIT' }])
];
async function apri(url, id) {
  process.env.COL_URL = url;
  const browser = await L.chromium.launch();
  const ctx = await L.nuovoContesto(browser, { id, dati: seed });
  const page = await L.nuovaPagina(ctx);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456');
  return { browser, page };
}
const avvisi = (pg, n) => pg.evaluate(n => { const i = A.d.findIndex(o => o.name === n); const t = document.createElement('div'); t.innerHTML = rAnagAlerts(i); return t.innerText.replace(/\s+/g, ' '); }, n);
(async () => {
  /* prima: la rev 33 */
  { const V = await apri('http://127.0.0.1:8340/col33/', 'r34-v33');
    const a = await avvisi(V.page, 'PROVA TACITA'); const f = await V.page.evaluate(() => { const i = A.d.findIndex(o => o.name === 'PROVA FUTURO'); return attoCorrente(i).tipoAtto; });
    T('X00 rev 33 (prima): luglio segnato «oltre la conclusione» nonostante la proroga tacita, e atto corrente = VARIAZIONE del 2027', /ORE OLTRE LA DATA DI CONCLUSIONE \(30\/06\/2026\)/.test(a) && f === 'VARIAZIONE', a + ' | ' + f);
    await V.browser.close(); }
  const { browser, page } = await apri('http://127.0.0.1:8340/col/', 'r34');
  const REVF = (fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/REV_FILE="(rev\d+)"/) || [])[1];
  /* rev 35: la revisione si legge dal file (attesa aggiornata, non aggirata) */
  T('X01 targhetta e REV_FILE ' + REVF, /^rev\d+$/.test(REVF || '') && +REVF.slice(3) >= 34 && new RegExp('rev ' + REVF.slice(3) + ' · ').test(await page.evaluate(() => document.querySelector('.revtag').textContent)));
  /* P1 / M1 */
  let a = await avvisi(page, 'PROVA TACITA');
  T('X02 P1: con la proroga tacita fino al 31/08 le ore di luglio NON sono «oltre la conclusione»', !/ORE OLTRE/.test(a), a);
  T('X03 P1: monte ore della proroga non indicato → avviso, nessun conto', /MONTE ORE DELLA PROROGA NON INDICATO/.test(a) && /31\/08\/2026/.test(a) && !/PROROGA SUPERATO/.test(a));
  T('X04 P1: il monte ore originario (15) conta solo fino al 30/06 (10 ore): non superato', !/MONTE ORE CONTRATTUALE SUPERATO/.test(a));
  await page.evaluate(() => { const i = A.d.findIndex(o => o.name === 'PROVA TACITA'); A.d[i].anag.atti[0].monteOreProroga = '5'; });
  a = await avvisi(page, 'PROVA TACITA');
  T('X05 P1: monte ore della proroga 5 → «MONTE ORE DELLA PROROGA SUPERATO» 8 su 5 (non sommato ai 15)', /MONTE ORE DELLA PROROGA SUPERATO/.test(a) && /8,00 ore su 5,00/.test(a) && !/NON INDICATO/.test(a), a);
  await page.evaluate(() => { const i = A.d.findIndex(o => o.name === 'PROVA TACITA'); A.d[i].anag.atti[0].monteOreProroga = '20'; A.d[i].years['2026'].services[0].hours[8] = 3; });
  a = await avvisi(page, 'PROVA TACITA');
  T('X06 P1: monte ore della proroga 20 → nessun avviso del monte; ore di settembre «oltre … 31/08/2026, fine della proroga tacita»', !/PROROGA SUPERATO|NON INDICATO/.test(a) && /ORE OLTRE LA DATA DI CONCLUSIONE \(31\/08\/2026, fine della proroga tacita\)/.test(a) && /Set 2026/.test(a), a);
  a = await avvisi(page, 'PROVA SENZAPRO');
  T('X07 senza proroga tacita: come prima (luglio oltre il 30/06, nessun avviso della proroga)', /ORE OLTRE LA DATA DI CONCLUSIONE \(30\/06\/2026\)/.test(a) && /Lug 2026/.test(a) && !/PROROGA/.test(a), a);
  /* campo nell'atto */
  await page.evaluate(() => { const i = A.d.findIndex(o => o.name === 'PROVA TACITA'); openS(i); A.anagOpen = true; A.attoOpen = 0; render(); });
  await page.waitForTimeout(300);
  /* rev 35: l'etichetta diventa «Massimale di ore del periodo prorogato» (Christian: «Stesse etichette ovunque»; attesa aggiornata, non aggirata) */
  const campo = await page.evaluate(() => Array.from(document.querySelectorAll('label')).some(l => /(Monte ore|Massimale di ore) del periodo prorogato/.test(l.textContent)));
  T('X08 nell\'atto con la proroga tacita compare il campo del periodo prorogato («Massimale di ore del periodo prorogato»)', campo);
  const vis = await page.evaluate(() => Array.from(document.querySelectorAll('.anag-alert')).map(e => e.innerText).join(' | '));
  T('X09 gli avvisi si vedono nella scheda', /ORE OLTRE LA DATA DI CONCLUSIONE \(31\/08\/2026/.test(vis), vis);
  const fs1 = await page.evaluate(() => Array.from(document.querySelectorAll('.anag-alert, .anag-alert *')).filter(e => Array.from(e.childNodes).some(n => n.nodeType === 3 && n.textContent.trim())).map(e => parseFloat(getComputedStyle(e).fontSize)));
  T('X10 M10: le scritte degli avvisi sono almeno 12,5px', fs1.length > 0 && fs1.every(x => x >= 12.5), fs1.join(','));
  /* P2 / M2 */
  const p2 = await page.evaluate(() => { const r = {}; ['PROVA FUTURO', 'PROVA SOLOFUT'].forEach(n => { const i = A.d.findIndex(o => o.name === n); r[n] = { corr: attoCorrente(i).tipoAtto, rec: attoPiuRecente(i).tipoAtto, imp: importoOperatore(i).v }; }); return r; });
  T('X11 P2: con un atto futuro, l\'atto corrente è quello in vigore oggi (INCARICO, € 18)', p2['PROVA FUTURO'].corr === 'INCARICO INIZIALE' && p2['PROVA FUTURO'].imp === '18', JSON.stringify(p2));
  T('X12 P2: tutti futuri → il primo in ordine di data (INCARICO del 2027, € 22)', p2['PROVA SOLOFUT'].corr === 'INCARICO INIZIALE' && p2['PROVA SOLOFUT'].imp === '22');
  T('X13 P2: le lettere in blocco restano sull\'atto più recente (VARIAZIONE)', p2['PROVA FUTURO'].rec === 'VARIAZIONE' && p2['PROVA SOLOFUT'].rec === 'VARIAZIONE');
  await page.evaluate(() => { const i = A.d.findIndex(o => o.name === 'PROVA FUTURO'); openS(i); A.anagOpen = true; render(); }); await page.waitForTimeout(250);
  let et = await page.evaluate(() => document.body.innerText);
  T('X14 P2: nella scheda «CORRENTE» sull\'incarico in vigore, nessun «PROSSIMO»', /CORRENTE/.test(et) && !/PROSSIMO/.test(et));
  await page.evaluate(() => { const i = A.d.findIndex(o => o.name === 'PROVA SOLOFUT'); openS(i); A.anagOpen = true; render(); }); await page.waitForTimeout(250);
  et = await page.evaluate(() => document.body.innerText);
  T('X15 P2: se nessun atto è in vigore, il primo è «PROSSIMO» (non «CORRENTE»)', /PROSSIMO/.test(et) && !/\bCORRENTE\b/.test(et));
  /* M6 */
  a = await avvisi(page, 'PROVA TARIFFA');
  T('X16 M6: tariffa del servizio (18) diversa dall\'importo orario dell\'atto (20,50): avviso con servizio, anno e mesi', /TARIFFA DIVERSA DALL’IMPORTO DELL’ATTO/.test(a) && /20,50 l’ora/.test(a) && /«DOPOSCUOLA» 2026 \(Giu, Lug\): € 18,00/.test(a) && !/«CAG»/.test(a), a);
  T('X17 M6: atto «a corpo» → nessun confronto', !/TARIFFA DIVERSA/.test(await avvisi(page, 'PROVA CORPO')));
  T('X18 M6: niente cambia da solo (tariffe identiche)', (await page.evaluate(() => { const i = A.d.findIndex(o => o.name === 'PROVA TARIFFA'); return A.d[i].years['2026'].services.map(s => s.rate).join(','); })) === '18,20.5');
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  T('X19 nessun errore di pagina', (page._errori || []).length === 0, (page._errori || []).join(' | '));
  if (process.env.COL_PNG) { await page.evaluate(() => { const i = A.d.findIndex(o => o.name === 'PROVA TACITA'); openS(i); A.anagOpen = true; A.attoOpen = 0; render(); }); await page.waitForTimeout(300);
    const el = await page.$('.anag-alert'); if (el) await el.scrollIntoViewIfNeeded(); await page.screenshot({ path: process.env.COL_PNG + '/col-rev34-avvisi.png' }); }
  await browser.close();
  console.log(`\ncol-rev34: ${P} superati, ${F} falliti`); process.exit(F ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
