// col-rev43.cjs — rev 43 (24/12/2026, Fase 1, P8a): riquadro unico degli avvisi delle schede nella copertina. DATI INVENTATI.
// Confronto con la rev 42 in /col42/ (localizza.py su `git show <rev 42>:index.html`).
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/col-rev43.cjs [cartella-png]
const L = require('./col-a01-lib.cjs'); const { rec } = L; const path = require('path'); const fs = require('fs');
const PNG = process.argv[2] || '';
const SRC = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const REVF = (SRC.match(/var REV_FILE="rev(\d+)"/) || [])[1];
const URL42 = L.URL.replace('/col/', '/col42/');
const h = o => { const a = [0,0,0,0,0,0,0,0,0,0,0,0]; Object.keys(o).forEach(k => a[k] = o[k]); return a; };
const conAvvisi = () => [
  L.op('ROSSI PROVA', { '2026': { default_rate: 18, services: [L.svc('Educativa', 18, h({ 0: 8, 1: 8, 6: 3 }))], payments: [] } },
    { anag: { atti: [{ tipoAtto: 'INCARICO INIZIALE', dataAvvio: '01/01/2026', dataConclusione: '30/06/2026', importoOC: '20', corpoOrario: 'ORARIO', monteOreTot: '10' }] } }),
  L.op('VERDI PROVA', { '2026': { default_rate: 20, services: [L.svc('Doposcuola', 20, h({ 0: 2 }))], payments: [{ date: '05/02/2026', hours: 10, rate: 20, attrib: 'Doposcuola' }] } }),
  L.op('BIANCHI PROVA', { '2026': { default_rate: 20, services: [L.svc('Laboratorio', 20, h({ 0: 5 }))], payments: [] } },
    { anag: { atti: [{ tipoAtto: 'INCARICO INIZIALE', dataAvvio: '01/01/2026', dataConclusione: '31/12/2026', importoOC: '20', corpoOrario: 'ORARIO', monteOreTot: '100' }] } })];
const senzaAvvisi = () => [conAvvisi()[2]];
async function apri(browser, url, id, dati, vp) {
  const ctx = await L.nuovoContesto(browser, { id, dati, viewport: vp || { width: 1280, height: 900 }, dsf: PNG ? 2 : 1 });
  const page = await L.nuovaPagina(ctx); await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(300);
  await page.evaluate(() => { A.v = 'cover'; render(); }); await page.waitForTimeout(250); return { ctx, page };
}
const testo = pg => pg.evaluate(() => document.body.innerText.replace(/rev 4[23] · \d\d[a-z]{3}\d\d/g, 'REV').replace(/\s+/g, ' '));
const riquadro = pg => pg.evaluate(() => { const b = document.querySelector('.avv-cov'); if (!b) return null;
  return { t: b.innerText.replace(/\s+/g, ' '), ok: b.classList.contains('avv-cov-ok'), op: [...b.querySelectorAll('.avv-cov-op')].map(x => x.innerText.trim()),
    p: [...b.querySelectorAll('.avv-cov-op')].map(x => [...x.parentElement.querySelectorAll('.avv-cov-p')].map(y => y.innerText.trim())) }; });
(async () => {
  const browser = await L.chromium.launch();
  const V = await apri(browser, URL42, 'r43-v42', conAvvisi()); const t42 = await testo(V.page);
  const schede42 = {}; for (let i = 0; i < 3; i++) { await V.page.evaluate(j => openS(j), i); await V.page.waitForTimeout(200); schede42[i] = await V.page.evaluate(() => [...document.querySelectorAll('.anag-alert')].map(x => x.innerText.replace(/\s+/g, ' '))); }
  await V.ctx.close();
  const { ctx, page } = await apri(browser, L.URL, 'r43-v43', conAvvisi());
  const tg = await page.evaluate(() => (document.body.textContent.match(/rev \d+ · \d\d[a-z]{3}\d\d/) || [''])[0]);
  rec('S01', 'Targhetta della rev ' + REVF, 'rev ' + REVF, tg, tg.indexOf('rev ' + REVF) === 0);
  const R = await riquadro(page); const t43 = await testo(page);
  rec('S02', 'La rev 42 non ha il riquadro, la rev 43 sì', 'assente / presente', (t42.indexOf('Avvisi delle schede') >= 0) + ' / ' + !!R, t42.indexOf('Avvisi delle schede') < 0 && !!R && !R.ok);
  const t43senza = t43.replace(/ ?⚠ Avvisi delle schede:.*?(?=OPERATORI|$)/, '');
  const pezzo = R ? R.t : '';
  rec('S03', 'Resto della copertina uguale alla rev 42 (tolto il riquadro)', 'uguale', t42.length + ' / ' + (t43.length - pezzo.length), t43.replace(pezzo, '').replace(/\s+/g, ' ').trim() === t42.replace(/\s+/g, ' ').trim());
  rec('S04', 'Titolo: 4 avvisi in 2 schede (3 di ROSSI + 1 di VERDI)', '⚠ Avvisi delle schede: 4 in 2 schede', R && R.t.slice(0, 60), R && /⚠ Avvisi delle schede: 4 in 2 schede/.test(R.t));
  rec('S05', 'Schede in ordine alfabetico; BIANCHI (in regola) non c\'è', 'ROSSI PROVA, VERDI PROVA', R && R.op.join(', '), R && R.op.join(',') === 'ROSSI PROVA,VERDI PROVA');
  const pr = R ? R.p[0] : [];
  rec('S06', 'ROSSI: massimale superato, ore oltre la conclusione, tariffa diversa', 'i tre avvisi della scheda', pr.join(' | '), pr.length === 3 && /MONTE ORE CONTRATTUALE SUPERATO/.test(pr[0]) && /ORE OLTRE LA DATA DI CONCLUSIONE \(30\/06\/2026\)/.test(pr[1]) && /TARIFFA DIVERSA/.test(pr[2]));
  rec('S07', 'Gli avvisi della copertina sono gli stessi della scheda (rev 42)', 'stessi titoli', schede42[0].length + ' in scheda', schede42[0].length === 3 && pr.every((p, k) => schede42[0][k].indexOf(p) >= 0));
  const pv = R ? R.p[1] : [];
  rec('S08', 'VERDI: «A DEBITO 2026» rosso, come il cartellino', 'A DEBITO 2026', pv.join(' | '), pv.length === 1 && pv[0] === 'A DEBITO 2026' && await page.evaluate(() => getComputedStyle([...document.querySelectorAll('.avv-cov-p')].find(x => /A DEBITO/.test(x.innerText))).backgroundColor) === 'rgb(198, 40, 40)');
  const tit = await page.evaluate(() => [...document.querySelectorAll('.avv-cov-p')][0].title);
  rec('S09', 'Il dettaglio dell\'avviso sta nel suggerimento', 'Effettuate 16,00 ore su 10,00', tit.slice(0, 80), /Effettuate 16,00 ore su 10,00/.test(tit));
  const prima = await page.evaluate(() => JSON.stringify(A.d));
  await page.click('.avv-cov-op'); await page.waitForTimeout(300);
  const dopo = await page.evaluate(() => ({ v: A.v, sel: A.sel, nome: A.d[A.sel].name, d: JSON.stringify(A.d), al: document.querySelectorAll('.anag-alert').length }));
  rec('S10', 'Toccando il nome si apre la scheda con i suoi avvisi', 'scheda ROSSI PROVA, 3 avvisi', dopo.v + ' ' + dopo.nome + ' ' + dopo.al, dopo.v === 'sheet' && dopo.nome === 'ROSSI PROVA' && dopo.al === 3);
  rec('S11', 'Niente cambia nei dati (solo lettura) e il 💾 resta spento', 'dati identici', prima === dopo.d, prima === dopo.d && await page.evaluate(() => !A.dirty));
  await page.evaluate(() => { A.v = 'cover'; render(); }); await page.waitForTimeout(200);
  await page.click('.avv-cov-tg'); await page.waitForTimeout(200);
  const chiuso = await riquadro(page);
  rec('S12', '«▴ Nascondi» chiude l\'elenco, il titolo resta', 'titolo senza righe', chiuso && chiuso.op.length, chiuso && chiuso.op.length === 0 && /Avvisi delle schede: 4/.test(chiuso.t));
  await page.click('.avv-cov-tg'); await page.waitForTimeout(200);
  rec('S13', '«▾ Mostra» lo riapre', '2 schede', (await riquadro(page)).op.length, (await riquadro(page)).op.length === 2);
  const E = page._errori || []; await ctx.close();
  const S = await apri(browser, L.URL, 'r43-ok', senzaAvvisi()); const R2 = await riquadro(S.page);
  rec('S14', 'Senza avvisi: «✅ Nessun avviso nelle schede.»', 'riga verde', R2 && R2.t, R2 && R2.ok && R2.t === '✅ Nessun avviso nelle schede.'); await S.ctx.close();
  for (const w of [390, 1280]) {
    const M = await apri(browser, L.URL, 'r43-m' + w, conAvvisi(), { width: w, height: 900 });
    const sw = await M.page.evaluate(() => document.documentElement.scrollWidth);
    const piccole = await M.page.evaluate(() => [...document.querySelectorAll('.avv-cov *')].filter(e => e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12.5).length);
    rec('S15-' + w, w + 'px: niente scorrimento laterale, nessuna scritta del riquadro sotto i 12,5px', 'sw ≤ ' + w + ', 0', sw + ', ' + piccole, sw <= w && piccole === 0);
    if (PNG) { fs.mkdirSync(PNG, { recursive: true }); const el = await M.page.$('.avv-cov'); await el.screenshot({ path: path.join(PNG, 'col-rev43-avvisi-' + w + '.png') }); }
    await M.ctx.close();
  }
  rec('S16', '0 errori di pagina', '0', E.length, E.length === 0);
  await browser.close(); L.riepilogo('col-rev43');
})();
