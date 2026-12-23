// col-rev41.cjs — rev 41 (21/12/2026, Christian: «In collaboratori, quando inserisco un servizio, proponimi servizi già registrati per facilitarmi.
// Inoltre il pulsante SALVA va ovunque in alto a destra»). Confronto con la rev 40 in /col40/. DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/col-rev41.cjs
const L = require('./col-a01-lib.cjs'); const { rec } = L; const path = require('path');
const REVF = (require('fs').readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/var REV_FILE="rev(\d+)"/) || [])[1];
const URL40 = process.env.COL40_URL || L.URL.replace('/col/', '/col40/');
const dati = () => [
  L.op('ROSSI PROVA', { '2026': { default_rate: 18, services: [L.svc('Educativa', 18, [10, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), L.svc(null, 18)], payments: [] } }),
  L.op('BIANCHI PROVA', { '2025': { default_rate: 20, services: [L.svc('Doposcuola', 20)], payments: [] }, '2026': { default_rate: 20, services: [L.svc('doposcuola ', 20), L.svc('Educativa', 20)], payments: [] } })];
const LIST = JSON.stringify([{ nome: 'Laboratorio teatrale', ruolo: 'ESPERTO', rate: 25 }, { nome: 'EDUCATIVA', ruolo: '', rate: 18 }]);
async function apri(browser, url, id, vp) {
  const ctx = await L.nuovoContesto(browser, { id, dati: dati(), extra: { spazioireos_opoc_listino: LIST }, viewport: vp || { width: 1280, height: 900 } });
  const page = await L.nuovaPagina(ctx); await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(300); return { ctx, page };
}
const posSalva = pg => pg.evaluate(() => { const b = Array.from(document.querySelectorAll('button')).filter(x => /Salva/.test(x.textContent) && x.offsetParent && !x.closest('.modal')); return b.map(x => { const r = x.getBoundingClientRect(); return { t: x.textContent.trim(), l: r.left, r: r.right, top: r.top, b: r.bottom, w: innerWidth, dati: !!x.closest('div') && /^DATI/.test((x.parentElement.textContent || '').trim()) }; }); });
const pulsanti = pg => pg.evaluate(() => Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent).map(b => b.textContent.replace(/\s+/g, ' ').trim()).sort());
const largh = pg => pg.evaluate(() => document.documentElement.scrollWidth);
(async () => {
  const browser = await L.chromium.launch(); const V = {};
  { const { ctx, page } = await apri(browser, URL40, 'r41-v40');
    await page.evaluate(() => { A.v = 'cover'; render(); }); await page.waitForTimeout(250); V.cop = { b: await pulsanti(page), w: await largh(page), s: await posSalva(page) };
    await page.evaluate(() => openS(0)); await page.waitForTimeout(250); V.sch = { b: await pulsanti(page), w: await largh(page), s: await posSalva(page), dl: await page.evaluate(() => !!document.querySelector('input.svc-input[list]')) };
    await ctx.close(); }
  const { ctx, page } = await apri(browser, L.URL, 'r41-v41');
  const tg = await page.evaluate(() => (document.body.textContent.match(/rev \d+ · \d\d[a-z]{3}\d\d/) || [''])[0]);
  rec('S01', 'Targhetta della rev ' + REVF, 'rev ' + REVF + ' · ggmmmaa', tg, new RegExp('^rev ' + REVF + ' · \\d\\d[a-z]{3}\\d\\d$').test(tg));   // dalla rev 42 la data va avanti
  // copertina
  await page.evaluate(() => { A.v = 'cover'; render(); }); await page.waitForTimeout(250);
  let s = await posSalva(page);
  rec('S02', 'rev 40: in copertina il Salva stava nel riquadro DATI, lontano dal bordo destro', '> 600px dal bordo', V.cop.s.map(x => Math.round(x.w - x.r)).join(','), V.cop.s.length === 1 && V.cop.s[0].w - V.cop.s[0].r > 600);
  rec('S03', 'Copertina: un solo Salva, in alto a destra della pagina (testata)', 'destra ≤ 20px, alto ≤ 20px', s.map(x => Math.round(x.w - x.r) + 'px · alto ' + Math.round(x.top)).join(' | '), s.length === 1 && s[0].w - s[0].r <= 20 && s[0].top <= 20);
  rec('S04', 'Copertina: il riquadro DATI non ha più il Salva', 'nessuno', await page.evaluate(() => { const d = Array.from(document.querySelectorAll('.cover-body div')).find(x => /^DATI/.test(x.textContent.trim()) && x.querySelector('button')); return d && /Salva/.test(d.textContent) ? 'c\'è' : 'nessuno'; }), (await page.evaluate(() => { const d = Array.from(document.querySelectorAll('.cover-body div')).find(x => /^DATI/.test(x.textContent.trim()) && x.querySelector('button')); return !(d && /Salva/.test(d.textContent)); })));
  const pill = await page.evaluate(() => { const p = document.querySelector('#driveSlot .drive-status'), f = document.getElementById('driveUI'); const sv = Array.from(document.querySelectorAll('.cov-dx button')).pop(); const a = p && p.getBoundingClientRect(), b = sv && sv.getBoundingClientRect(); return { slot: !!p, fisso: f ? f.innerHTML.length : 0, sinistra: !!(a && b && a.right <= b.left), testo: p ? p.textContent : '' }; });
  rec('S05', 'Copertina: «☁ Collega Drive» accanto al Salva, a sinistra, non sopra; nessuna pastiglia doppia', 'slot · a sinistra · 0 fisse', JSON.stringify(pill), pill.slot && pill.sinistra && pill.fisso === 0 && /Collega Drive/.test(pill.testo));
  const b1 = await pulsanti(page);
  rec('S06', 'Copertina: stessi pulsanti della rev 40 (cambia solo il posto del Salva)', V.cop.b.length, b1.length, JSON.stringify(b1) === JSON.stringify(V.cop.b));
  rec('S07', 'Copertina: larghezza della pagina identica', V.cop.w, await largh(page), (await largh(page)) === V.cop.w);
  // scheda
  await page.evaluate(() => openS(0)); await page.waitForTimeout(250); s = await posSalva(page);
  rec('S08', 'rev 40: nella scheda il Salva stava a ~150px dal bordo (sotto la pastiglia del Drive)', '> 100px', V.sch.s.map(x => Math.round(x.w - x.r)).join(','), V.sch.s.length === 1 && V.sch.s[0].w - V.sch.s[0].r > 100);
  rec('S09', 'Scheda: Salva ultimo in alto a destra', 'destra ≤ 20px, alto ≤ 20px', s.map(x => Math.round(x.w - x.r) + 'px · alto ' + Math.round(x.top)).join(' | '), s.length === 1 && s[0].w - s[0].r <= 20 && s[0].top <= 20);
  const b2 = await pulsanti(page);
  rec('S10', 'Scheda: stessi pulsanti della rev 40', V.sch.b.length, b2.length, JSON.stringify(b2) === JSON.stringify(V.sch.b));
  // suggerimenti dei servizi
  rec('S11', 'rev 40: nessun suggerimento sul nome del servizio', 'nessuno', V.sch.dl ? 'c\'era' : 'nessuno', !V.sch.dl);
  const sug = await page.evaluate(() => { const i = document.querySelectorAll('input.svc-input')[1]; const dl = i && document.getElementById(i.getAttribute('list')); return dl ? Array.from(dl.options).map(o => o.value) : null; });
  rec('S12', 'Scheda: il nome del servizio propone i servizi già registrati (Listino + tutte le schede, senza doppioni)', 'Doposcuola · Educativa · Laboratorio teatrale', sug ? sug.join(' · ') : 'nessuna lista', !!sug && sug.length === 3 && sug.join('|') === 'Doposcuola|EDUCATIVA|Laboratorio teatrale'.replace('EDUCATIVA', sug.find(x => /educativa/i.test(x)) || 'X'));
  const inp = page.locator('input.svc-input').nth(1); await inp.click(); await inp.fill('Laboratorio teatrale'); await inp.press('Tab'); await page.waitForTimeout(300);
  let dd = await page.evaluate(() => JSON.parse(localStorage.getItem('spazioireos_opoc')));
  const nomeMem = await page.evaluate(() => A.d[A.sel].years['2026'].services[1].name);
  rec('S13', 'Scelto «Laboratorio teatrale»: il nome va nella riga, la tariffa non cambia, si salva solo col Salva', 'in memoria sì, archivio no, tariffa 18', nomeMem + ' · archivio ' + (dd.find(o => o.name === 'ROSSI PROVA').years['2026'].services[1].name) + ' · tariffa ' + await page.evaluate(() => A.d[A.sel].years['2026'].services[1].rate), nomeMem === 'Laboratorio teatrale' && !dd.find(o => o.name === 'ROSSI PROVA').years['2026'].services[1].name && (await page.evaluate(() => A.d[A.sel].years['2026'].services[1].rate)) === 18);
  s = await posSalva(page);
  rec('S14', 'Con una modifica il Salva è rosso «✔ Salva» e resta in alto a destra', '✔ Salva, ≤20px', s.map(x => x.t + ' ' + Math.round(x.w - x.r)).join(','), s.length === 1 && /✔ Salva$/.test(s[0].t) && s[0].w - s[0].r <= 20);
  await page.locator('button', { hasText: /✔ Salva$/ }).first().click(); await page.waitForTimeout(400);
  dd = await page.evaluate(() => JSON.parse(localStorage.getItem('spazioireos_opoc')));
  rec('S15', 'Il Salva in alto a destra salva davvero', 'Laboratorio teatrale', dd.find(o => o.name === 'ROSSI PROVA').years['2026'].services[1].name, dd.find(o => o.name === 'ROSSI PROVA').years['2026'].services[1].name === 'Laboratorio teatrale');
  // riepilogo anagrafiche: la pastiglia resta fissa come prima
  await page.evaluate(() => { A.v = 'anagList'; render(); }); await page.waitForTimeout(250);
  const fx = await page.evaluate(() => { const f = document.getElementById('driveUI'); return f ? f.textContent : ''; });
  rec('S16', 'Riepilogo anagrafiche (senza Salva): la pastiglia del Drive resta dov\'era', 'Collega Drive', fx, /Collega Drive/.test(fx));
  // telefono
  await page.setViewportSize({ width: 390, height: 800 }); await page.evaluate(() => { A.v = 'cover'; render(); }); await page.waitForTimeout(250);
  const t1 = { w: await largh(page), s: await posSalva(page) }; await page.evaluate(() => openS(0)); await page.waitForTimeout(250); const t2 = { w: await largh(page), s: await posSalva(page) };
  rec('S17', '390px: nessuno scorrimento laterale; Salva visibile e a destra', '≤390, destra ≤ 20px', t1.w + ' · ' + t2.w + ' · ' + [t1, t2].map(t => t.s.map(x => Math.round(x.w - x.r)).join()).join(' / '), t1.w <= 390 && t2.w <= 390 && [t1, t2].every(t => t.s.length === 1 && t.s[0].w - t.s[0].r <= 20 && t.s[0].l >= 0));
  rec('S18', 'Nessun errore di pagina', '0', page._errori.length + ' ' + page._errori.slice(0, 2).join(' | '), page._errori.length === 0);
  await ctx.close(); await browser.close(); L.riepilogo('col-rev41');
})();
