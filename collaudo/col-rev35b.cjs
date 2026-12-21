// col-rev35b — rev 35, seconda parte (16/12/2026, Christian: «adegua anche i vari box o pagine delle app» → «Tutti i Salva», «Stesse etichette ovunque»).
// 1) inventario: in ogni pagina e finestra ogni pulsante «Salva»/💾 ha l'aspetto comune (rosso/giallo se usabile, grigiolino se no);
// 2) «Nuovo atto su più operatori»: qualifica e ambito con «ALTRO…» e testo libero, stesse 18/7 voci, il valore arriva nell'atto e si salva;
// 3) etichette allineate (riepilogo anagrafiche, massimale di ore del periodo prorogato); 390px; 0 errori.
// Banco comune (porta 8340), confronto con la rev 34 in /col34/. SOLO DATI INVENTATI. Uso: node col-rev35b.cjs   (COL_PNG=cartella anteprime)
const L = require('./col-a01-lib.cjs');
const path = require('path');
let P = 0, F = 0; const T = (id, ok, d) => { ok ? P++ : F++; console.log((ok ? '  OK  ' : '  NO  ') + id + (d !== undefined ? '  -> ' + String(d).slice(0, 300) : '')); return ok; };
const URL34 = process.env.COL34_URL || 'http://127.0.0.1:8340/col34/';
const URL35 = process.env.COL_URL || 'http://127.0.0.1:8340/col/';
const PNG = process.env.COL_PNG;
const AMB = ['ISTITUTO/I SCOLASTICO/I', 'CENTRO/I DI AGGREGAZIONE', 'SEDE SOCIETARIA', 'UFFICIO/I', 'DOMICILIO PROPRIO', 'STRUTTURE VARIE SUL TERRITORIO', 'ALTRO/I LUOGO/I DEL TERRITORIO'];
const seed = () => [
  L.op('ALFA PROVA', { '2026': { default_rate: 18, services: [L.svc('SERVIZIO', 18)], payments: [] } },
    { anag: { cognome: 'ALFA', nome: 'PROVA', atti: [{ tipoAtto: 'INCARICO INIZIALE', qualifica: 'EDUCATORE', struttura: 'SCUOLA FINTA', dataAvvio: '01/01/2026', dataConclusione: '30/06/2026', prorogaFlag: true, dataProrogaTacita: '31/08/2026', monteOreTot: '50', importoOC: '18', corpoOrario: 'ORARIO' }] } }),
  L.op('BETA PROVA', { '2026': { default_rate: 18, services: [L.svc('SERVIZIO', 18)], payments: [] } }, { anag: { cognome: 'BETA', nome: 'PROVA', atti: [] } })];
async function apri(url, id, vp) {
  const browser = await L.chromium.launch();
  const ctx = await L.nuovoContesto(browser, { id, dati: seed(), viewport: vp || { width: 1280, height: 900 } });
  const page = await L.nuovaPagina(ctx);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(300);
  return { browser, page };
}
// tutti i pulsanti di salvataggio visibili ora: testo, classe, colori
const salvataggi = pg => pg.evaluate(() => Array.from(document.querySelectorAll('button')).filter(b => /Salva|💾/.test(b.textContent) && b.offsetParent)
  .map(b => { const cs = getComputedStyle(b); return { t: b.textContent.trim(), dis: b.disabled, bg: cs.backgroundColor, col: cs.color, inModal: !!b.closest('.modal'), principale: /sv\(\)/.test(b.getAttribute('onclick') || '') || b.classList.contains('btn-salvato') }; }));
const okSalva = s => s.dis ? (s.bg === 'rgb(229, 231, 235)' && s.col === 'rgb(156, 163, 175)') : (s.bg === 'rgb(225, 6, 0)' && s.col === 'rgb(255, 230, 0)');
(async () => {
  /* rev 34 (prima): nel blocco nessun ALTRO… */
  { const V = await apri(URL34, 'r35b-v34');
    await V.page.evaluate(() => bulkOpen()); await V.page.waitForTimeout(200);
    const o = await V.page.evaluate(() => Array.from(document.querySelectorAll('#bulkPannello select')).filter(x => /bulkSelChange\('qualifica'/.test(x.getAttribute('onchange')))[0].options.length);
    T('B00 rev 34 (prima): nel «Nuovo atto su più operatori» la qualifica non ha «ALTRO…» (12 opzioni)', o === 12, o);
    await V.browser.close(); }
  const { browser, page } = await apri(URL35, 'r35b');
  /* 1 · inventario dei pulsanti di salvataggio in tutte le pagine e finestre */
  const viste = [
    ['copertina', () => { A.v = 'cover'; A.modal = null; render(); }],
    ['copertina (modifiche)', () => { markD(); render(); }],
    ['scheda + anagrafica', () => { openS(0); A.anagOpen = true; A.attoOpen = 0; render(); }],
    ['scheda (modifiche)', () => { markD(); render(); }],
    ['riepilogo anagrafiche', () => { A.v = 'anagList'; render(); }],
    ['Nuovo operatore', () => { A.v = 'cover'; A.modal = 'newop'; render(); }],
    ['Listino', () => { A.modal = 'listino'; render(); }],
    ['Modello contratto', () => { A.modal = 'modello'; render(); }],
    ['Report per data', () => { A.modal = 'report'; render(); }],
    ['Per mese', () => { A.modal = 'mensile'; render(); }],
    ['Atto in blocco', () => { A.modal = null; bulkOpen(); }],
    ['Riga servizio in blocco', () => { bulkClose(); svcOpen(); }],
    ['Allinea nomi', () => { A.svcb = null; A.modal = null; nomiOpen(); }],
    ['Nuovo anno', () => { A.nomi = null; A.modal = null; openS(0); prepAY(); }]];
  const inv = []; let tutti = true;
  for (const [nome, f] of viste) {
    await page.evaluate(f); await page.waitForTimeout(150);
    const s = await salvataggi(page); s.forEach(x => { inv.push(nome + ': «' + x.t + '»' + (x.dis ? ' (disab.)' : '') + (x.inModal ? ' [nella finestra]' : '') + (x.principale ? '' : ' [NON principale]')); if (!okSalva(x)) tutti = false; });
  }
  T('B01 inventario: tutti i pulsanti «Salva» visibili hanno l\'aspetto comune', tutti && inv.length >= 4, inv.join(' · '));
  T('B02 nessun altro pulsante di salvataggio dentro le finestre: tutti quelli trovati sono il ✔ Salva principale (che resta visibile dietro)', inv.every(x => !/\[nella finestra\]|NON principale/.test(x)), inv.length + ' trovati');
  await page.evaluate(() => { A.modal = null; A.v = 'cover'; A.dirty = false; render(); });
  /* 2 · blocco con ALTRO… */
  await page.evaluate(() => bulkOpen()); await page.waitForTimeout(200);
  const selQ = '#bulkPannello select[onchange*="bulkSelChange(\'qualifica\'"]', selA = '#bulkPannello select[onchange*="bulkSelChange(\'tipoAmbito\'"]';
  const oq = await page.$eval(selQ, s => Array.from(s.options).map(o => o.text));
  const oa = await page.$eval(selA, s => Array.from(s.options).map(o => o.text));
  T('B03 blocco: qualifica con 18 voci + «— scegli —» + «ALTRO…»', oq.length === 20 && oq[19] === 'ALTRO…', oq.length);
  T('B04 blocco: ambito con le 7 voci comuni + «ALTRO…»', JSON.stringify(oa.slice(1, -1)) === JSON.stringify(AMB) && oa[oa.length - 1] === 'ALTRO…', oa.length);
  await page.selectOption(selQ, '__ALTRO__'); await page.waitForTimeout(150);
  await page.fill(selQ + ' ~ input', 'MAGO DEL FUOCO'); await page.press(selQ + ' ~ input', 'Tab'); await page.waitForTimeout(200);
  await page.selectOption(selA, 'UFFICIO/I'); await page.waitForTimeout(150);
  const st = await page.evaluate(() => ({ q: A.bulk.campi.qualifica, a: A.bulk.campi.tipoAmbito, bozza: JSON.parse(localStorage.getItem(ZKEY) || '{}').campi }));
  T('B05 blocco: «ALTRO…» apre la casella, il testo scritto va nella bozza; l\'ambito dall\'elenco', st.q === 'MAGO DEL FUOCO' && st.a === 'UFFICIO/I' && st.bozza && st.bozza.qualifica === 'MAGO DEL FUOCO', JSON.stringify(st));
  if (PNG) { await page.$eval(selQ, e => e.scrollIntoView({ block: 'center' })); await page.screenshot({ path: path.join(PNG, 'col35b-blocco-altro.png') }); }
  // riapro il pannello: il valore fuori elenco si vede nella casella
  await page.evaluate(() => { bulkClose(); bulkOpen(); }); await page.waitForTimeout(200);
  const ri = await page.evaluate(sq => { const s = document.querySelector(sq); const i = s.parentNode.querySelector('input'); return { v: s.value, i: i && i.value }; }, selQ);
  T('B06 blocco riaperto: tendina su «ALTRO…» e casella con «MAGO DEL FUOCO»', ri.v === '__ALTRO__' && ri.i === 'MAGO DEL FUOCO', JSON.stringify(ri));
  await page.selectOption(selQ, 'SUPERVISORE'); await page.waitForTimeout(150);
  const nx = await page.evaluate(sq => ({ v: document.querySelector(sq).value, i: !!document.querySelector(sq).parentNode.querySelector('input'), q: A.bulk.campi.qualifica }), selQ);
  T('B07 blocco: tornando a una voce dell\'elenco la casella sparisce', nx.v === 'SUPERVISORE' && !nx.i && nx.q === 'SUPERVISORE', JSON.stringify(nx));
  await page.selectOption(selQ, '__ALTRO__'); await page.waitForTimeout(150);
  await page.fill(selQ + ' ~ input', 'ISTRUTTORE DI SCACCHI'); await page.press(selQ + ' ~ input', 'Tab'); await page.waitForTimeout(150);
  await page.evaluate(() => { const i = A.d.findIndex(o => o.name === 'BETA PROVA'); A.bulk.sel[i] = true; A.bulk.imp[i] = '20'; render(); });
  await page.click('#bulkPannello button:has-text("Crea l")'); await page.waitForTimeout(400);
  await page.evaluate(() => { A.modal = null; A.bulk = null; render(); });
  const sv = await L.datiLS(page);
  T('B08 prima del ✔ Salva l\'atto nuovo non è nell\'archivio', !((sv.find(o => o.name === 'BETA PROVA').anag || {}).atti || []).length);
  const m = await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.cover-header button')).filter(x => /✔ Salva/.test(x.textContent))[0]; const cs = getComputedStyle(b); return { bg: cs.backgroundColor, col: cs.color }; });
  await Promise.all([page.waitForEvent('download', { timeout: 5000 }).catch(() => null), page.click('.cover-header .btn-salva')   /* rev 41: il Salva della copertina sta nella testata */]); await page.waitForTimeout(400);
  const at = (await L.datiLS(page)).find(o => o.name === 'BETA PROVA').anag.atti[0] || {};
  T('B09 ✔ Salva (rosso) salva l\'atto in blocco con qualifica ALTRO… e ambito dall\'elenco', m.bg === 'rgb(225, 6, 0)' && at.qualifica === 'ISTRUTTORE DI SCACCHI' && at.tipoAmbito === 'UFFICIO/I', JSON.stringify([m.bg, at.qualifica, at.tipoAmbito]));
  /* 3 · etichette allineate */
  await page.evaluate(() => { A.v = 'anagList'; render(); }); await page.waitForTimeout(200);
  const th = await page.evaluate(() => Array.from(document.querySelectorAll('th')).map(t => t.textContent.trim()));
  T('B10 riepilogo anagrafiche: «Qualifica / ruolo», «Struttura (nome istituto / centro)», «Data avvio», «Data conclusione», «Massimale di ore»',
    ['Qualifica / ruolo', 'Struttura (nome istituto / centro)', 'Data avvio', 'Data conclusione', 'Massimale di ore'].every(x => th.indexOf(x) >= 0) && th.indexOf('Avvio') < 0 && th.indexOf('Conclusione') < 0, th.join(' | '));
  await page.evaluate(() => { const i = A.d.findIndex(o => o.name === 'ALFA PROVA'); openS(i); A.anagOpen = true; A.attoOpen = 0; render(); }); await page.waitForTimeout(200);
  const lb = await page.evaluate(() => Array.from(document.querySelectorAll('label')).map(l => l.textContent.trim()));
  const av = await page.evaluate(() => Array.from(document.querySelectorAll('.anag-alert')).map(e => e.innerText).join(' | '));
  T('B11 atto con proroga tacita: «Massimale di ore del periodo prorogato» (non più «Monte ore …»), avviso coerente', lb.indexOf('Massimale di ore del periodo prorogato') >= 0 && !lb.some(x => /^Monte ore/.test(x)) && /Massimale di ore del periodo prorogato/.test(av), av.slice(0, 200));
  if (PNG) await page.screenshot({ path: path.join(PNG, 'col35b-atto-proroga.png') });
  T('B12 nessun errore di pagina', page._errori.length === 0, page._errori.join(' | '));
  await browser.close();
  /* 390px */
  { const M = await apri(URL35, 'r35b-m', { width: 390, height: 844 });
    await M.page.evaluate(() => bulkOpen()); await M.page.waitForTimeout(200);
    await M.page.selectOption(selQ, '__ALTRO__'); await M.page.waitForTimeout(150);
    const sw = await M.page.evaluate(() => document.documentElement.scrollWidth);
    const w = await M.page.evaluate(() => { const p = document.getElementById('bulkPannello').getBoundingClientRect(); return Math.round(p.right); });
    T('B13 390px blocco con «ALTRO…» aperto: niente scorrimento laterale della pagina, pannello dentro lo schermo', sw <= 390 && w <= 390, sw + ' / ' + w);
    T('B14 390px nessun errore di pagina', M.page._errori.length === 0, M.page._errori.join(' | '));
    await M.browser.close(); }
  console.log(`\n== col-rev35b: ${P} superati, ${F} falliti`);
  process.exit(F ? 1 : 0);
})();
