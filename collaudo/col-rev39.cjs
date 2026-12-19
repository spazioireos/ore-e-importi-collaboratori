// col-rev39.cjs — rev 39 (18/12/2026, Christian: «in tutti i progetti ove ci sono report excel da caricare o scaricare il pulsante sia verde ral 6037,
// se vi sono word il pulsante sia blu ral 5005. Eventuali altri pulsanti già non segnalati, siano color tortora ral 1020 …», «restano come sono i pulsanti
// per i quali già ti ho chiesto specifiche modifiche, ad esempio SALVA», «Elimina divenga rosso #960018», «Annulla, se presente, sia sempre morello»;
// «Nu*» sull'anteprima). Solo colori: confronto con la rev 38 congelata (/col38/ nella stessa origine, oppure COL38_URL). DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/col-rev39.cjs        (COL_PNG = cartella delle anteprime)
const L = require('./col-a01-lib.cjs');
const { rec } = L;
const path = require('path');
const REVF = (require('fs').readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/var REV_FILE="rev(\d+)"/) || [])[1];
const URL38 = process.env.COL38_URL || L.URL.replace('/col/', '/col38/');
const PNG = process.env.COL_PNG || '';
const TORT = 'rgb(216, 205, 176)', MOR = 'rgb(91, 42, 107)', GIALLO = 'rgb(255, 230, 0)', CARM = 'rgb(150, 0, 24)', VERDE = 'rgb(0, 139, 41)', BLU = 'rgb(21, 72, 137)', BIANCO = 'rgb(255, 255, 255)';
const dati = () => [
  L.op('ROSSI PROVA', { '2026': { default_rate: 18, services: [L.svc('Educativa', 18, [10, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])], payments: [{ date: '15/02/2026', hours: '5', rate: '18', note: '' }], rettOre: 2, rettImp: 36 } }, { anag: { cognome: 'ROSSI', nome: 'PROVA', atti: [] } }),
  L.op('BIANCHI PROVA', { '2026': { default_rate: 20, services: [L.svc('Doposcuola', 20)], payments: [] } }, { anag: { cognome: 'BIANCHI', nome: 'ANNA', atti: [] } })];
async function apri(browser, url, id, vp) {
  const ctx = await L.nuovoContesto(browser, { id, dati: dati(), viewport: vp || { width: 1280, height: 900 }, dsf: PNG ? 2 : 1 });
  const page = await L.nuovaPagina(ctx);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(300);
  return { ctx, page };
}
const testi = pg => pg.evaluate(() => Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent).map(b => b.textContent.replace(/\s+/g, ' ').trim()));
const colori = pg => pg.evaluate(() => Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent).map(b => b.textContent.replace(/\s+/g, ' ').trim() + '=' + getComputedStyle(b).backgroundColor));
const st = (pg, re) => pg.evaluate(src => { const r = new RegExp(src); const b = Array.from(document.querySelectorAll('button')).filter(x => x.offsetParent && r.test(x.textContent.replace(/\s+/g, ' ').trim()))[0];
  if (!b) return null; const c = getComputedStyle(b); return { bg: c.backgroundColor, co: c.color, fw: c.fontWeight, col: b.getAttribute('data-col'), w: Math.round(b.getBoundingClientRect().width) }; }, re.source);
const largh = pg => pg.evaluate(() => document.documentElement.scrollWidth);
function lum(rgb) { const v = rgb.match(/\d+/g).slice(0, 3).map(x => { x = x / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
const nrmI = t => String(t).replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu, '').replace(/^\+\s/, '').replace(/\s+/g, ' ').trim(); // rev 40: icone tolte prima del confronto
const contr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const scheda = async pg => { await pg.evaluate(() => openS(0)); await pg.waitForTimeout(300); };
const report = async pg => { await pg.evaluate(() => { A.v = 'cover'; A.modal = 'report'; render(); }); await pg.waitForTimeout(250); };
const nuovo = async pg => { await pg.evaluate(() => { A.v = 'cover'; A.modal = 'newop'; render(); }); await pg.waitForTimeout(250); };
const chiudi = async pg => { await pg.evaluate(() => { A.modal = null; render(); }); await pg.waitForTimeout(150); };
// colori uguali alla rev 38 per i pulsanti che devono restare come sono
const uguali = (a, b, re) => { const f = l => l.filter(x => re.test(x)); return JSON.stringify(f(a)) === JSON.stringify(f(b)); };
(async () => {
  const browser = await L.chromium.launch();
  const V = {};
  { const { ctx, page } = await apri(browser, URL38, 'r39-v38');
    V.copT = await testi(page); V.copC = await colori(page); V.copW = await largh(page);
    await scheda(page); V.schT = await testi(page); V.schC = await colori(page); V.schW = await largh(page);
    await report(page); V.repT = await testi(page); V.repC = await colori(page); V.repAnn = await st(page, /^Annulla$/); await chiudi(page);
    await nuovo(page); V.nuoC = await colori(page); V.nuoAnn = await page.evaluate(() => { const b = document.querySelector('.modal .btn-annulla-main'); const c = getComputedStyle(b); return [c.backgroundColor, c.color, c.borderTopColor, c.borderTopWidth, c.boxShadow].join('|'); }); await chiudi(page);
    rec('Y00', 'rev 38 (confronto): nessun data-col sui pulsanti', '0', await page.evaluate(() => document.querySelectorAll('button[data-col]').length), (await page.evaluate(() => document.querySelectorAll('button[data-col]').length)) === 0);
    await ctx.close(); }
  const { ctx, page } = await apri(browser, L.URL, 'r39-v39');
  const tg = await page.evaluate(() => (document.body.textContent.match(/rev \d+ · \d\d[a-z]{3}\d\d/) || [''])[0]);
  rec('R01', 'Targhetta e REV_FILE della rev ' + REVF, 'rev ' + REVF, tg, tg.indexOf('rev ' + REVF) === 0);
  // copertina
  const cT = await testi(page), cC = await colori(page);
  rec('R02', 'Copertina: stesse scritte dei pulsanti della rev 38', V.copT.length + ' pulsanti', JSON.stringify(cT.map(nrmI)) === JSON.stringify(V.copT.map(nrmI)) ? 'identiche' : 'diverse', JSON.stringify(cT.map(nrmI)) === JSON.stringify(V.copT.map(nrmI)));
  rec('R03', 'Copertina: larghezza della pagina identica', V.copW, await largh(page), (await largh(page)) === V.copW);
  const ao = await st(page, /Aggiungi operatore/), pd = await st(page, /Per data$/), cb = await st(page, /Contratti in blocco/), bk = await st(page, /Backup/), ia = await st(page, /Importa anagrafiche/);
  rec('R04', 'Copertina: «Per data» e «Importa anagrafiche» verde RAL 6037 con scritta bianca', VERDE + ' · ' + BIANCO, [pd, ia].map(x => x.bg + '/' + x.co).join(' ; '), [pd, ia].every(x => x.bg === VERDE && x.co === BIANCO));
  rec('R05', 'Copertina: «Contratti in blocco» blu RAL 5005 con scritta bianca', BLU + ' · ' + BIANCO, cb.bg + '/' + cb.co, cb.bg === BLU && cb.co === BIANCO);
  rec('R06', 'Copertina: «+ Aggiungi operatore», «Backup» tortora con scritta morello in grassetto', TORT + ' · ' + MOR, [ao, bk].map(x => x.bg + '/' + x.co + '/' + x.fw).join(' ; '), [ao, bk].every(x => x.bg === TORT && x.co === MOR && +x.fw >= 700));
  rec('R07', 'Copertina: «✔ Salva» / «✔ Salvato» come nella rev 38', 'uguali', uguali(cC, V.copC, /Salva/) ? 'uguali' : 'diversi', uguali(cC, V.copC, /Salva/));
  if (PNG) await page.screenshot({ path: path.join(PNG, 'col39-copertina-1280.png') });
  // scheda
  await scheda(page);
  const sT = await testi(page), sC = await colori(page);
  rec('R08', 'Scheda: stesse scritte dei pulsanti della rev 38', V.schT.length + ' pulsanti', JSON.stringify(sT.map(nrmI)) === JSON.stringify(V.schT.map(nrmI)) ? 'identiche' : 'diverse', JSON.stringify(sT.map(nrmI)) === JSON.stringify(V.schT.map(nrmI)));
  rec('R09', 'Scheda: larghezza della pagina identica', V.schW, await largh(page), (await largh(page)) === V.schW);
  const el = await st(page, /^Elimina$/), az = await st(page, /Azzera credito residuo/), xa = await st(page, /^⬇ 2026$/), an = await st(page, /^(\+ |➕ )Anno/), ar = await st(page, /^Annulla rettifica$/);
  rec('R10', 'Scheda: «Elimina» e «Azzera credito residuo» rosso #960018 con scritta bianca', CARM + ' · ' + BIANCO, [el, az].map(x => x && (x.bg + '/' + x.co)).join(' ; '), [el, az].every(x => x && x.bg === CARM && x.co === BIANCO));
  rec('R11', 'Scheda: «⬇ 2026» verde, «+ Anno 2027» tortora', VERDE + ' · ' + TORT, (xa && xa.bg) + ' · ' + (an && an.bg), xa && xa.bg === VERDE && an && an.bg === TORT);
  rec('R12', 'Scheda: «Annulla rettifica» morello con scritta gialla in grassetto (era grigio-blu)', MOR + ' · ' + GIALLO + ' · 800', ar && [ar.bg, ar.co, ar.fw].join(' · '), ar && ar.bg === MOR && ar.co === GIALLO && ar.fw === '800');
  rec('R13', 'Scheda: «✔ Salva» e le frecce ▲ ▼ come nella rev 38', 'uguali', uguali(sC, V.schC, /Salva|^[▲▼]=/) ? 'uguali' : 'diversi', uguali(sC, V.schC, /Salva|^[▲▼]=/));
  if (PNG) await page.screenshot({ path: path.join(PNG, 'col39-scheda-1280.png') });
  const nOp = (await L.datiLS(page)).length;
  page._risposte.push(false); await page.locator('button', { hasText: /^Elimina$/ }).first().click(); await page.waitForTimeout(200);
  rec('R14', '«Elimina» chiede ancora conferma; rispondendo no l\'operatore resta', 'domanda · ' + nOp + ' operatori', (page._dialoghi.slice(-1)[0] || {}).msg + ' · ' + (await page.evaluate(() => A.d.length)), /Eliminare/.test((page._dialoghi.slice(-1)[0] || {}).msg || '') && (await page.evaluate(() => A.d.length)) === nOp);
  page._risposte.push(false); await page.locator('button', { hasText: /^Annulla rettifica$/ }).first().click(); await page.waitForTimeout(200);
  const rett = await page.evaluate(() => A.d[0].years['2026'].rettOre);
  rec('R15', '«Annulla rettifica» chiede ancora conferma; rispondendo no la rettifica resta', 'domanda · 2', (page._dialoghi.slice(-1)[0] || {}).msg.slice(0, 40) + ' · ' + rett, /Annullare la rettifica/.test((page._dialoghi.slice(-1)[0] || {}).msg || '') && +rett === 2);
  let f = null; try { f = await L.scarica(page, () => page.locator('button', { hasText: /^⬇ 2026$/ }).first().click()); } catch (e) {}
  rec('R16', '«⬇ 2026» scarica ancora l\'Excel dell\'anno', '.xlsx', f ? f.nome : 'nessun file', !!f && /\.xlsx$/.test(f.nome));
  // Report per data
  await report(page);
  const rC = await colori(page), ra = await st(page, /^Annulla$/), sx = await st(page, /Scarica Excel/);
  rec('R17', 'Report per data: «Annulla» morello con scritta gialla (era grigio)', MOR + ' · ' + GIALLO, ra && (ra.bg + ' · ' + ra.co) + ' (rev 38: ' + V.repAnn.bg + ')', ra && ra.bg === MOR && ra.co === GIALLO);
  rec('R18', 'Report per data: «Scarica Excel» verde; «Data singola / Intervallo» come nella rev 38', VERDE + ' · uguali', (sx && sx.bg) + ' · ' + (uguali(rC, V.repC, /^(Data singola|Intervallo)=/) ? 'uguali' : 'diversi'), sx && sx.bg === VERDE && uguali(rC, V.repC, /^(Data singola|Intervallo)=/));
  if (PNG) await page.screenshot({ path: path.join(PNG, 'col39-perdata-1280.png') });
  await page.locator('.modal button', { hasText: /^Annulla$/ }).first().click(); await page.waitForTimeout(200);
  rec('R19', '«Annulla» chiude ancora il Report per data', 'chiuso', (await page.evaluate(() => A.modal)) || 'chiuso', !(await page.evaluate(() => A.modal)));
  // Nuovo operatore: Crea rosso e Annulla morello esattamente come prima
  await nuovo(page);
  const nC = await colori(page), na = await page.evaluate(() => { const b = document.querySelector('.modal .btn-annulla-main'); const c = getComputedStyle(b); return [c.backgroundColor, c.color, c.borderTopColor, c.borderTopWidth, c.boxShadow].join('|'); });
  rec('R20', 'Nuovo operatore: «Crea» rosso e «Annulla» morello esattamente come nella rev 38 (bordo compreso)', V.nuoAnn, na, na === V.nuoAnn && uguali(nC, V.nuoC, /^(Crea|Annulla)=/));
  await chiudi(page);
  rec('R21', 'Contrasto: morello su tortora ≥ 4,5 · bianco su #960018 · bianco su blu · giallo su morello', '≥4,5', [contr(TORT, MOR), contr(CARM, BIANCO), contr(BLU, BIANCO), contr(MOR, GIALLO)].map(x => x.toFixed(2)).join(' · '), contr(TORT, MOR) >= 4.5 && contr(CARM, BIANCO) >= 4.5 && contr(BLU, BIANCO) >= 4.5 && contr(MOR, GIALLO) >= 4.5);
  // telefono
  await page.setViewportSize({ width: 390, height: 800 }); await page.evaluate(() => { A.v = 'cover'; render(); }); await page.waitForTimeout(250);
  const w1 = await largh(page); await scheda(page); const w2 = await largh(page);
  rec('R22', '390px: nessuno scorrimento laterale in copertina e nella scheda', '≤390', w1 + ' · ' + w2, w1 <= 390 && w2 <= 390);
  rec('R23', 'Nessun errore di pagina', '0', page._errori.length + ' ' + page._errori.slice(0, 2).join(' | '), page._errori.length === 0);
  await ctx.close(); await browser.close();
  L.riepilogo('col-rev39');
})();
