// col-rev40.cjs — rev 40 (19/12/2026, Christian: «Per i pulsanti tortora usa delle iconcine carine di fianco al nome, se possibile», poi «Nu* online e main»).
// Icone colorate sui soli pulsanti tortora (data-col=alt) fuori dalle tabelle; colori, funzioni e larghezze come nella rev 39 (/col39/). DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/col-rev40.cjs
const L = require('./col-a01-lib.cjs'); const { rec } = L; const path = require('path');
const REVF = (require('fs').readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/var REV_FILE="rev(\d+)"/) || [])[1];
const URL39 = process.env.COL39_URL || L.URL.replace('/col/', '/col39/');
const dati = () => [
  L.op('ROSSI PROVA', { '2026': { default_rate: 18, services: [L.svc('Educativa', 18, [10, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])], payments: [{ date: '15/02/2026', hours: '5', rate: '18', note: '' }] } }),
  L.op('BIANCHI PROVA', { '2026': { default_rate: 20, services: [L.svc('Doposcuola', 20)], payments: [] } }, { anag: { cognome: 'BIANCHI', nome: 'ANNA', atti: [] } })];
async function apri(browser, url, id, vp) {
  const ctx = await L.nuovoContesto(browser, { id, dati: dati(), viewport: vp || { width: 1280, height: 900 } });
  const page = await L.nuovaPagina(ctx); await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(300); return { ctx, page };
}
const leggi = pg => pg.evaluate(() => Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent).map(b => ({ t: b.textContent.replace(/\s+/g, ' ').trim(), c: b.getAttribute('data-col') || '', bg: getComputedStyle(b).backgroundColor, tab: !!b.closest('table') })));
const largh = pg => pg.evaluate(() => document.documentElement.scrollWidth);
const norm = t => t.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu, '').replace(/^\+\s/, '').replace(/\s+/g, ' ').trim();
const VISTE = [['copertina', async pg => { await pg.evaluate(() => { A.modal = null; A.v = 'cover'; render(); }); }], ['scheda', async pg => { await pg.evaluate(() => openS(0)); }],
  ['report', async pg => { await pg.evaluate(() => { A.v = 'cover'; A.modal = 'report'; render(); }); }], ['nuovo operatore', async pg => { await pg.evaluate(() => { A.v = 'cover'; A.modal = 'newop'; render(); }); }]];
(async () => {
  const browser = await L.chromium.launch(); const V = {};
  { const { ctx, page } = await apri(browser, URL39, 'r40-v39'); for (const [n, f] of VISTE) { await f(page); await page.waitForTimeout(300); V[n] = { b: await leggi(page), w: await largh(page) }; } await ctx.close(); }
  const { ctx, page } = await apri(browser, L.URL, 'r40-v40');
  const tg = await page.evaluate(() => (document.body.textContent.match(/rev \d+ · \d\d[a-z]{3}\d\d/) || [''])[0]);
  rec('I01', 'Targhetta della rev ' + REVF, 'rev ' + REVF + ' · ggmmmaa', tg, new RegExp('^rev ' + REVF + ' · \\d\\d[a-z]{3}\\d\\d$').test(tg));   /* rev 41: la data si legge com'è, non scritta a mano */
  const cambiati = [];
  for (const [n, f] of VISTE) {
    await f(page); await page.waitForTimeout(300); const b = await leggi(page), w = await largh(page), v = V[n];
    rec('I02 ' + n, n + ': stessi pulsanti della rev 39, salvo le icone', v.b.length, b.length, b.length === v.b.length && b.every((x, i) => norm(x.t) === norm(v.b[i].t)));
    rec('I03 ' + n, n + ': stessi colori, pulsante per pulsante', 'uguali', b.filter((x, i) => x.bg !== v.b[i].bg).map(x => x.t).join(', ') || 'uguali', b.every((x, i) => x.bg === v.b[i].bg && x.c === v.b[i].c));
    const ch = b.filter((x, i) => x.t !== v.b[i].t); cambiati.push(...ch.map(x => x.t));
    rec('I04 ' + n, n + ': cambiano solo pulsanti tortora fuori dalle tabelle', 'solo alt', ch.map(x => x.t + ' [' + x.c + (x.tab ? ', tabella' : '') + ']').join(' · ') || 'nessuno', ch.every(x => x.c === 'alt' && !x.tab));
    rec('I05 ' + n, n + ': larghezza della pagina identica', v.w, w, w === v.w);
    await page.evaluate(() => render()); await page.waitForTimeout(250); const b2 = await leggi(page);
    rec('I06 ' + n, n + ': ridisegnando le icone non si raddoppiano', 'uguali', JSON.stringify(b2.map(x => x.t)) === JSON.stringify(b.map(x => x.t)) ? 'uguali' : b2.map(x => x.t).join(' | '), JSON.stringify(b2.map(x => x.t)) === JSON.stringify(b.map(x => x.t)));
  }
  rec('I07', 'Icone nuove (esempi attesi)', '⬇️ Backup · ➕ Aggiungi operatore · ⬆️ Importa', [...new Set(cambiati)].join(' · '), ['⬇️ Backup', '➕ Aggiungi operatore', '⬆️ Importa'].every(t => cambiati.includes(t)));
  await page.evaluate(() => { A.modal = null; A.v = 'cover'; render(); }); await page.waitForTimeout(300);
  let f = null; try { f = await L.scarica(page, () => page.locator('button', { hasText: /Backup$/ }).first().click()); } catch (e) {}
  rec('I08', '«⬇️ Backup» scarica ancora il backup', '.json', f ? f.nome : 'nessun file', !!f && /\.json$/.test(f.nome));
  await page.setViewportSize({ width: 390, height: 800 }); await page.evaluate(() => { A.v = 'cover'; render(); }); await page.waitForTimeout(250);
  const w1 = await largh(page); await page.evaluate(() => openS(0)); await page.waitForTimeout(250); const w2 = await largh(page);
  rec('I09', '390px: nessuno scorrimento laterale in copertina e nella scheda', '≤390', w1 + ' · ' + w2, w1 <= 390 && w2 <= 390);
  rec('I10', 'Nessun errore di pagina', '0', page._errori.length + ' ' + page._errori.slice(0, 2).join(' | '), page._errori.length === 0);
  await ctx.close(); await browser.close(); L.riepilogo('col-rev40');
})();
