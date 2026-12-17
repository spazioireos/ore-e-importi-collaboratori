// col-rev38.cjs — rev 38 (17/12/2026, Christian: «fai subito i Salva spostati in alto a destra del loro riquadro (usa il rosso acceso come colore
// pulsante) e «Annulla» lascialo in fondo con pulsante morello e scritta gialla. Se non utilizzabili siano grigiolini»).
// Nelle cinque finestre che creano o salvano dati (Nuovo operatore, Aggiungi anno, Riga servizio in blocco, Allinea nomi, Atto in blocco) il pulsante
// sta nella riga del titolo, a destra, rosso; grigiolino se non utilizzabile (nessuno selezionato); «Annulla» in fondo, morello con scritta gialla.
// In copertina il «✔ Salva» sta nella riga del titolo del riquadro DATI, a destra; nella scheda resta l'ultimo a destra della testata ferma in alto.
// Confronto con la rev 37 congelata (/col37/ nella stessa origine, oppure COL37_URL). DATI INVENTATI. COL_PNG = cartella delle anteprime.
const L = require('./col-a01-lib.cjs');
const { rec } = L;
const path = require('path');
const REVF = (require('fs').readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/var REV_FILE="rev(\d+)"/) || [])[1];
const URL37 = process.env.COL37_URL || L.URL.replace('/col/', '/col37/');
const PNG = process.env.COL_PNG || '';
const ROSSO = 'rgb(225, 6, 0)', GIALLO = 'rgb(255, 230, 0)', GRIGIO = 'rgb(229, 231, 235)', GRIGIOT = 'rgb(156, 163, 175)', MORELLO = 'rgb(91, 42, 107)';
const dati = () => [
  L.op('ROSSI PROVA', { '2026': { default_rate: 18, services: [L.svc('Educativa', 18)], payments: [] } }, { anag: { cognome: 'ROSSI', nome: 'PROVA', atti: [] } }),
  L.op('BIANCHI  PROVA', { '2026': { default_rate: 20, services: [L.svc('Doposcuola', 20)], payments: [] } }, { anag: { cognome: 'BIANCHI', nome: 'ANNA', atti: [] } })];
const FIN = {   // apre la finestra
  newop: () => { A.v = 'cover'; A.modal = 'newop'; render(); },
  newyr: () => { openS(0); prepAY(); },
  svcblocco: () => { A.v = 'cover'; A.modal = null; render(); svcOpen(); },
  nomi: () => { A.v = 'cover'; A.modal = null; render(); nomiOpen(); },
  bulk: () => { A.v = 'cover'; A.modal = null; render(); bulkOpen(); } };
const AZ = { newop: 'Crea', newyr: 'Aggiungi 2027', svcblocco: 'Crea la riga', nomi: 'Aggiorna i', bulk: "Crea l'atto" };
const NOMEF = { newop: 'Nuovo operatore', newyr: 'Aggiungi anno', svcblocco: 'Riga servizio in blocco', nomi: 'Allinea nomi', bulk: 'Atto in blocco' };
// misura il pulsante d'azione e l'Annulla dentro la finestra aperta
const misura = (pg, az) => pg.evaluate(az => {
  const m = document.querySelector('.modal'); if (!m) return null;
  const mr = m.getBoundingClientRect(), cs = getComputedStyle(m);
  const bs = Array.from(m.querySelectorAll('button'));
  const b = bs.filter(x => x.textContent.trim().indexOf(az) === 0)[0], a = bs.filter(x => x.textContent.trim() === 'Annulla')[0];
  const h3 = m.querySelector('h3');
  const st = e => { if (!e) return null; const c = getComputedStyle(e), r = e.getBoundingClientRect();
    return { t: e.textContent.trim(), dis: e.disabled, bg: c.backgroundColor, col: c.color, bord: c.borderTopColor + ' ' + c.borderTopWidth, fw: c.fontWeight, fs: c.fontSize,
      h: Math.round(r.height), top: Math.round(r.top), bot: Math.round(r.bottom), l: Math.round(r.left), r: Math.round(r.right), testa: !!e.closest('.m-testa'), ma: !!e.closest('.ma') }; };
  // l'elemento davanti al centro del pulsante è il pulsante stesso (non è coperto)
  const libero = e => { if (!e) return false; const r = e.getBoundingClientRect(); const x = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!x && (x === e || e.contains(x)); };
  // ultimo elemento in fondo alla finestra
  const tutti = Array.from(m.querySelectorAll('*')).filter(x => x.offsetParent && x.getBoundingClientRect().height > 0);
  const maxBot = Math.max.apply(null, tutti.map(x => x.getBoundingClientRect().bottom + m.scrollTop));
  return { modal: { top: Math.round(mr.top), r: Math.round(mr.right - parseFloat(cs.paddingRight)), bot: Math.round(mr.bottom), sh: m.scrollHeight, ch: m.clientHeight },
    h3: h3 ? { top: Math.round(h3.getBoundingClientRect().top), bot: Math.round(h3.getBoundingClientRect().bottom), t: h3.textContent.trim() } : null,
    b: st(b), a: st(a), bLibero: libero(b), aLibero: libero(a), aInFondo: a ? Math.round(a.getBoundingClientRect().bottom + m.scrollTop) >= Math.round(maxBot) - 1 : false,
    sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
}, az);

async function apri(browser, url, id, vp, dsf) {
  const ctx = await L.nuovoContesto(browser, { id, dati: dati(), viewport: vp || { width: 1280, height: 900 }, dsf: dsf || (PNG ? 2 : 1) });
  const page = await L.nuovaPagina(ctx);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(300);
  return { ctx, page };
}
const finestra = async (pg, k) => { await pg.evaluate(f => eval('(' + f + ')()'), FIN[k].toString()); await pg.waitForTimeout(200); };

(async () => {
  const browser = await L.chromium.launch();
  /* ---------- rev 37 (prima) ---------- */
  { const V = await apri(browser, URL37, 'r38-v37');
    if (PNG) { await V.page.evaluate(() => { markD(); render(); }); await V.page.waitForTimeout(150); await V.page.screenshot({ path: path.join(PNG, 'col37-copertina.png'), clip: { x: 0, y: 0, width: 1280, height: 420 } }); await V.page.evaluate(() => { A.dirty = false; render(); }); }
    for (const k of Object.keys(FIN)) {
      await finestra(V.page, k); const m = await misura(V.page, AZ[k]);
      rec('X0-' + k, `rev 37 (prima) · ${NOMEF[k]}: pulsante «${AZ[k]}…» in fondo accanto ad «Annulla», non rosso`, 'in fondo, verde', m && m.b ? `${m.b.ma ? 'in fondo' : 'altrove'} ${m.b.bg}` : 'assente',
        !!(m && m.b && m.b.ma && m.b.bg !== ROSSO));
      if (PNG && (k === 'newop' || k === 'bulk')) await V.page.screenshot({ path: path.join(PNG, `col37-finestra-${k}.png`) });
    }
    await V.ctx.close(); }

  /* ---------- rev 38 ---------- */
  const { ctx, page } = await apri(browser, L.URL, 'r38a');
  const targa = await page.evaluate(() => (document.querySelector('.revtag') || {}).textContent || '');
  rec('Z01', 'targhetta', `rev ${REVF}`, targa, targa.indexOf('rev ' + REVF) >= 0);

  // copertina: Salva nella riga del titolo del riquadro DATI, a destra
  const cov = async () => page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('.cover-body button')).filter(x => /✔ Salva/.test(x.textContent))[0]; if (!b) return null;
    const g = b.closest("div[style*='flex-direction:column']"); const tit = Array.from(g.querySelectorAll('div')).filter(d => d.children.length === 0 && d.textContent.trim() === 'DATI')[0];
    const pul = Array.from(g.querySelectorAll('button')).filter(x => x !== b);
    const r = b.getBoundingClientRect(), gr = g.getBoundingClientRect(), tr = tit.getBoundingClientRect(), c = getComputedStyle(b);
    const x = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { t: b.textContent.trim(), bg: c.backgroundColor, col: c.color, dis: b.disabled, stessaRigaTitolo: Math.abs((r.top + r.bottom) / 2 - (tr.top + tr.bottom) / 2) < 4,
      sopraAgliAltri: pul.every(p => p.getBoundingClientRect().top >= r.bottom - 1), aDestra: Math.round(gr.right - r.right), piuADestra: pul.every(p => p.getBoundingClientRect().right <= r.right + 0.5),
      libero: !!x && (x === b || b.contains(x)), r: Math.round(r.right) };
  });
  let c = await cov();
  rec('Z02', 'copertina, nessuna modifica: «✔ Salvato» grigiolino nella riga del titolo DATI', `${GRIGIO} · ${GRIGIOT} · disabilitato · riga titolo`, c && `${c.bg} · ${c.col} · ${c.dis} · ${c.stessaRigaTitolo}`,
    !!c && c.bg === GRIGIO && c.col === GRIGIOT && c.dis && c.stessaRigaTitolo);
  await page.evaluate(() => { markD(); render(); }); await page.waitForTimeout(150); c = await cov();
  rec('Z03', 'copertina, modifiche: «✔ Salva» rosso con scritta gialla, in alto a destra del riquadro DATI (sopra e più a destra degli altri pulsanti), non coperto',
    'rosso · riga del titolo · ≤ 12px dal bordo destro', c && JSON.stringify(c),
    !!c && c.bg === ROSSO && c.col === GIALLO && !c.dis && c.stessaRigaTitolo && c.sopraAgliAltri && c.piuADestra && c.aDestra <= 12 && c.libero);
  if (PNG) await page.screenshot({ path: path.join(PNG, 'col38-copertina.png'), clip: { x: 0, y: 0, width: 1280, height: 420 } });
  // scheda: ultimo a destra della testata ferma in alto
  await page.evaluate(() => { openS(0); markD(); render(); }); await page.waitForTimeout(200);
  await page.evaluate(() => window.scrollTo(0, 600)); await page.waitForTimeout(100);
  const sc = await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.sheet-header button')).filter(x => /✔ Salva/.test(x.textContent))[0]; const r = b.getBoundingClientRect();
    const fr = Array.from(b.parentNode.children).filter(x => x.tagName === 'BUTTON'); const x = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { top: Math.round(r.top), ultimo: fr[fr.length - 1] === b, bg: getComputedStyle(b).backgroundColor, libero: !!x && (x === b || b.contains(x)) }; });
  rec('Z04', 'scheda scorsa in giù: «✔ Salva» ultimo a destra della testata ferma in alto, visibile e rosso', 'in alto (< 80px), ultimo, rosso, non coperto', JSON.stringify(sc),
    sc.top < 80 && sc.ultimo && sc.bg === ROSSO && sc.libero);
  await page.evaluate(() => { A.dirty = false; window.scrollTo(0, 0); render(); });

  // le cinque finestre
  for (const k of Object.keys(FIN)) {
    await finestra(page, k);
    if (k === 'svcblocco' || k === 'bulk') { // nessuno selezionato all'apertura: grigiolino
      const m0 = await misura(page, AZ[k]);
      rec('Z10-' + k, `${NOMEF[k]}, nessuno selezionato: «${AZ[k]}…» grigiolino e disabilitato`, `${GRIGIO} · ${GRIGIOT} · disabilitato`, m0 && m0.b && `${m0.b.bg} · ${m0.b.col} · ${m0.b.dis}`,
        !!(m0 && m0.b && m0.b.dis && m0.b.bg === GRIGIO && m0.b.col === GRIGIOT));
      await page.evaluate(k => { if (k === 'svcblocco') { A.svcb.servizio = 'SERVIZIO NUOVO'; A.svcb.rate = '19,00'; A.svcb.anno = '2026'; svcToggle(0); } else bulkToggle(0); }, k);
      await page.waitForTimeout(200);
    }
    const m = await misura(page, AZ[k]);
    const ok = !!(m && m.b && m.a);
    rec('Z11-' + k, `${NOMEF[k]}: «${AZ[k]}…» nella riga del titolo, in alto a destra della finestra, non coperto`, 'riga del titolo · bordo destro ± 2px · sopra il resto',
      ok && `testa ${m.b.testa} · r ${m.b.r}/${m.modal.r} · top ${m.b.top} (titolo ${m.h3.top}-${m.h3.bot}) · libero ${m.bLibero}`,
      ok && m.b.testa && Math.abs(m.b.r - m.modal.r) <= 2 && m.b.top <= m.h3.bot + 2 && m.bLibero);
    rec('Z12-' + k, `${NOMEF[k]}: «${AZ[k]}…» rosso acceso, scritta gialla, bordo 2px, 900, 15px, alto ≥ 40`, `${ROSSO} · ${GIALLO}`, ok && `${m.b.bg} · ${m.b.col} · ${m.b.bord} · ${m.b.fw} · ${m.b.fs} · ${m.b.h}`,
      ok && !m.b.dis && m.b.bg === ROSSO && m.b.col === GIALLO && m.b.bord === 'rgb(127, 0, 0) 2px' && m.b.fw === '900' && m.b.fs === '15px' && m.b.h >= 40);
    rec('Z13-' + k, `${NOMEF[k]}: «Annulla» in fondo, morello con scritta gialla, bordo 2px, 800, alto ≥ 36, non coperto`, `${MORELLO} · ${GIALLO} · in fondo`,
      ok && `${m.a.bg} · ${m.a.col} · ${m.a.bord} · ${m.a.fw} · ${m.a.h} · ma ${m.a.ma} · in fondo ${m.aInFondo} · libero ${m.aLibero}`,
      ok && m.a.bg === MORELLO && m.a.col === GIALLO && m.a.bord === 'rgb(59, 24, 70) 2px' && m.a.fw === '800' && m.a.h >= 36 && m.a.ma && m.aInFondo && !m.a.dis);
    rec('Z14-' + k, `${NOMEF[k]}: un solo pulsante d'azione (nessun doppione in fondo)`, 1,
      await page.evaluate(az => Array.from(document.querySelectorAll('.modal button')).filter(x => x.textContent.trim().indexOf(az) === 0).length, AZ[k]),
      (await page.evaluate(az => Array.from(document.querySelectorAll('.modal button')).filter(x => x.textContent.trim().indexOf(az) === 0).length, AZ[k])) === 1);
    if (PNG && (k === 'newop' || k === 'bulk')) await page.screenshot({ path: path.join(PNG, `col38-finestra-${k}.png`) });
    // Annulla: chiude senza cambiare niente
    const prima = await page.evaluate(() => JSON.stringify(A.d));
    await page.click('.modal .ma button:has-text("Annulla")'); await page.waitForTimeout(200);
    const dopo = await page.evaluate(() => ({ d: JSON.stringify(A.d), modal: A.modal, aperta: !!document.querySelector('.modal') }));
    rec('Z15-' + k, `${NOMEF[k]}: «Annulla» chiude la finestra senza cambiare i dati`, 'chiusa, dati uguali', `${dopo.aperta ? 'aperta' : 'chiusa'} · ${dopo.d === prima ? 'uguali' : 'diversi'}`,
      !dopo.aperta && !dopo.modal && dopo.d === prima);
  }
  // ogni pulsante fa ancora il suo lavoro
  await finestra(page, 'newop');
  await page.fill('#nN', 'VERDI PROVA'); await page.fill('#nS', 'Verdi'); await page.fill('#nYr', '2026');
  await page.click('.modal .m-testa button:has-text("Crea")'); await page.waitForTimeout(300);
  let v = await page.evaluate(() => ({ n: A.d.length, c: A.d.some(o => o.name === 'VERDI PROVA'), modal: A.modal }));
  rec('Z20-newop', 'Nuovo operatore: «Crea» in alto crea la scheda', 'VERDI PROVA creato', JSON.stringify(v), v.c && !v.modal);
  await page.evaluate(() => { A.v = 'cover'; render(); });
  await finestra(page, 'newyr');
  await page.click('.modal .m-testa button:has-text("Aggiungi 2027")'); await page.waitForTimeout(300);
  v = await page.evaluate(() => ({ y: Object.keys(A.d[0].years), modal: A.modal }));
  rec('Z20-newyr', 'Aggiungi anno: «Aggiungi 2027» in alto aggiunge l\'anno', '2026,2027', JSON.stringify(v), v.y.indexOf('2027') >= 0 && !v.modal);
  await finestra(page, 'svcblocco');
  await page.evaluate(() => { A.svcb.servizio = 'SERVIZIO NUOVO'; A.svcb.rate = '19,00'; A.svcb.anno = '2026'; svcToggle(1); }); await page.waitForTimeout(200);
  await page.click('.modal .m-testa button:has-text("Crea la riga")'); await page.waitForTimeout(400);
  v = await page.evaluate(() => ({ s: A.d[1].years['2026'].services.map(x => x.name + '@' + x.rate), modal: A.modal }));
  rec('Z20-svcblocco', 'Riga servizio in blocco: «Crea la riga…» in alto crea la riga', 'SERVIZIO NUOVO@19', JSON.stringify(v), v.s.indexOf('SERVIZIO NUOVO@19') >= 0 && !v.modal);
  await finestra(page, 'nomi');
  await page.click('.modal .m-testa button:has-text("Aggiorna i")'); await page.waitForTimeout(300);
  v = await page.evaluate(() => ({ n: A.d[1].name, modal: A.modal }));
  rec('Z20-nomi', 'Allinea nomi: «Aggiorna i…» in alto allinea il nominativo', 'BIANCHI ANNA', JSON.stringify(v), v.n === 'BIANCHI ANNA' && !v.modal);
  await finestra(page, 'nomi');
  const nAll = await page.evaluate(() => !!document.querySelector('.modal'));
  rec('Z21', 'Allinea nomi senza discordanze: la finestra non si apre (come prima)', 'non aperta', nAll ? 'aperta' : 'non aperta', !nAll);
  await finestra(page, 'bulk');
  await page.evaluate(() => { bulkSetCampo('qualifica', 'EDUCATORE'); bulkSetCampo('dataAvvio', '01/09/2026'); if (!A.bulk.sel[0]) bulkToggle(0); }); await page.waitForTimeout(200);
  await page.click('.modal .m-testa button:has-text("Crea l")'); await page.waitForTimeout(400);
  v = await page.evaluate(() => ({ a: ((A.d[0].anag || {}).atti || []).length, modal: A.modal }));
  rec('Z20-bulk', 'Atto in blocco: «Crea l\'atto…» in alto crea l\'atto', '1 atto', JSON.stringify(v), v.a === 1 && !v.modal);
  // i dati non vanno in archivio senza il ✔ Salva (come prima), poi ✔ Salva li salva
  const ls0 = await L.datiLS(page);
  rec('Z22', 'prima del ✔ Salva l\'archivio non contiene le novità', 'nessuna novità', (ls0 || []).length, (ls0 || []).length === 2);
  await page.evaluate(() => { A.v = 'cover'; A.modal = null; render(); });
  await Promise.all([page.waitForEvent('download', { timeout: 5000 }).catch(() => null), page.click('.cover-body .btn-salva')]); await page.waitForTimeout(400);
  const ls1 = await L.datiLS(page);
  rec('Z23', '✔ Salva (in alto nel riquadro DATI) salva tutto', 'VERDI PROVA, 2027, riga, nome, atto', JSON.stringify([ls1.length, !!ls1.find(o => o.name === 'VERDI PROVA')]),
    (() => { const r = ls1.find(o => o.name === 'ROSSI PROVA'), b = ls1.find(o => o.name === 'BIANCHI ANNA');
      return ls1.length === 3 && !!ls1.find(o => o.name === 'VERDI PROVA') && !!r && !!r.years['2027'] && (r.anag.atti || []).length === 1 && !!b && b.years['2026'].services.some(x => x.name === 'SERVIZIO NUOVO'); })());
  const err1 = page._errori.slice();
  await ctx.close();

  /* finestra lunga e scorsa: il pulsante resta in alto, visibile */
  { const S = await apri(browser, L.URL, 'r38s', { width: 1280, height: 600 });
    await finestra(S.page, 'bulk'); await S.page.evaluate(() => { bulkToggle(0); }); await S.page.waitForTimeout(200);
    const scr = await S.page.evaluate(() => { const p = document.getElementById('bulkPannello'); p.scrollTop = p.scrollHeight; return { sh: p.scrollHeight, ch: p.clientHeight, st: p.scrollTop }; });
    await S.page.waitForTimeout(150);
    const m = await misura(S.page, AZ.bulk);
    rec('Z30', 'Atto in blocco a 600px di altezza, scorsa in fondo: «Crea l\'atto…» resta in cima alla finestra, visibile e non coperto', 'top vicino al bordo alto, libero',
      `scorre ${scr.sh}>${scr.ch} · top ${m.b.top} (finestra ${m.modal.top}) · libero ${m.bLibero} · Annulla in vista ${m.a.bot <= m.modal.bot}`,
      scr.sh > scr.ch && scr.st > 0 && m.b.top >= m.modal.top && m.b.top <= m.modal.top + 20 && m.bLibero && m.a.bot <= m.modal.bot + 1 && m.aLibero);
    if (PNG) await S.page.screenshot({ path: path.join(PNG, 'col38-finestra-bulk-scorsa.png') });
    err1.push(...S.page._errori); await S.ctx.close(); }

  /* 390px */
  { const M = await apri(browser, L.URL, 'r38m', { width: 390, height: 844 }, PNG ? 2 : 1);
    await M.page.evaluate(() => { markD(); render(); }); await M.page.waitForTimeout(150);
    const cv = await M.page.evaluate(() => { const b = document.querySelector('.cover-body .btn-salva'); return { r: Math.round(b.getBoundingClientRect().right), sw: document.documentElement.scrollWidth }; });
    rec('Z40', '390px copertina: niente scorrimento laterale, ✔ Salva dentro lo schermo', '≤ 390', JSON.stringify(cv), cv.sw <= 390 && cv.r <= 390);
    if (PNG) await M.page.screenshot({ path: path.join(PNG, 'col38-390-copertina.png'), clip: { x: 0, y: 0, width: 390, height: 600 } });
    for (const k of Object.keys(FIN)) {
      await finestra(M.page, k);
      if (k === 'svcblocco') await M.page.evaluate(() => svcToggle(0)); if (k === 'bulk') await M.page.evaluate(() => bulkToggle(0));
      await M.page.evaluate(() => { const md = document.querySelector('.modal'); md.scrollTop = md.scrollHeight; }); await M.page.waitForTimeout(150);
      const m = await misura(M.page, AZ[k]);   // finestra scorsa in fondo: pulsante d'azione ancora in cima, Annulla in vista
      rec('Z41-' + k, `390px ${NOMEF[k]}: niente scorrimento laterale; pulsante in alto a destra e «Annulla» dentro lo schermo, non coperti`, '≤ 390',
        `sw ${m.sw} · b ${m.b.l}-${m.b.r} top ${m.b.top} · a ${m.a.r} · liberi ${m.bLibero}/${m.aLibero}`,
        m.sw <= 390 && m.b.r <= 390 && m.b.l >= 0 && m.a.r <= 390 && m.b.testa && Math.abs(m.b.r - m.modal.r) <= 2 && m.bLibero && m.aLibero && m.a.bg === MORELLO);
      if (PNG && (k === 'newop' || k === 'bulk')) await M.page.screenshot({ path: path.join(PNG, `col38-390-${k}.png`) });
      await M.page.evaluate(() => { A.modal = null; A.bulk = null; A.svcb = null; A.nomi = null; A.v = 'cover'; render(); });
    }
    err1.push(...M.page._errori); await M.ctx.close(); }
  rec('Z50', 'errori di pagina', 0, err1.length + (err1.length ? ' ' + err1.join(' | ') : ''), err1.length === 0);
  await browser.close();
  L.riepilogo('col-rev38');
})().catch(e => { console.error(e); process.exit(2); });
