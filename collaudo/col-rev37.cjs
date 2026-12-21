// col-rev37.cjs — rev 37 (16/12/2026, Christian «Stessa grafica dei riquadri» → Nu* sull'anteprima): nell'anagrafica della scheda
// i titoli «DATI PERSONALI» e «ATTI CONTRATTUALI» a fascia ambra, come Titolari, Anagrafiche e Dipendenti. Solo aspetto.
// Confronto con la rev 36 congelata (/col36/ nella stessa origine, oppure COL36_URL). DATI INVENTATI.
const L = require('./col-a01-lib.cjs');
const { rec } = L;
const path = require('path');
const REVF = (require('fs').readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/var REV_FILE="rev(\d+)"/) || [])[1];
const URL36 = process.env.COL36_URL || L.URL.replace('/col/', '/col36/');
const PNG = process.env.COL_PNG || '';
const atto = { tipoAtto: 'INCARICO INIZIALE', qualifica: 'EDUCATORE', tipoAmbito: 'CENTRO/I DI AGGREGAZIONE', struttura: 'CAG NORD', comuneIndirizzo: 'MILANO VIA FINTA 1',
  dataContratto: '01/09/2026', dataAvvio: '01/09/2026', dataConclusione: '30/06/2027', importoOC: '18', corpoOrario: 'ORARIO', monteOreTot: '120', ggPreavviso: '15', importoPenale: '50' };
const dati = () => [L.op('ROSSI PROVA', { '2026': { default_rate: 18, services: [L.svc('Educativa', 18)], payments: [] } },
  { anag: { cognome: 'ROSSI', nome: 'PROVA', luogoNascita: 'ROMA', dataNascita: '01/01/1990', indRes: 'VIA FINTA 2', luogoRes: 'MILANO', atti: [atto] } })];

async function giro(browser, url, w, id) {
  const ctx = await L.nuovoContesto(browser, { id, dati: dati(), viewport: { width: w, height: 1000 } });
  const page = await L.nuovaPagina(ctx);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(300);
  const targa = await page.evaluate(() => (document.querySelector('.revtag') || {}).textContent || '');
  await page.evaluate(() => { openS(0); if (!A.anagOpen) toggleAnag(); A.attoOpen = 0; render(); });
  await page.waitForTimeout(400);
  const stile = await page.evaluate(() => {
    const el = t => [...document.querySelectorAll('div,span')].filter(e => e.children.length === 0 && e.textContent.trim() === t)[0];
    const s = e => { if (!e) return null; const c = getComputedStyle(e), r = e.getBoundingClientRect();
      return { bg: c.backgroundColor, col: c.color, fs: c.fontSize, fw: c.fontWeight, rad: c.borderTopLeftRadius, bord: c.borderTopColor, x: r.left, r: r.right, w: r.width }; };
    return { dp: s(el('DATI PERSONALI')), ac: s(el('ATTI CONTRATTUALI')) };
  });
  const testo = await page.evaluate(() => document.body.innerText);
  const largh = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  if (PNG) await page.screenshot({ path: path.join(PNG, `col${url.includes('/col36/') ? 36 : 37}-anag-${w}.png`), clip: { x: 0, y: 0, width: w, height: 900 } });
  return { ctx, page, targa, stile, testo, largh };
}

(async () => {
  const browser = await L.chromium.launch();
  const n = await giro(browser, L.URL, 1280, 'r37a'), v = await giro(browser, URL36, 1280, 'r36a');
  rec('Y01', 'targhetta', `rev ${REVF}`, n.targa, n.targa.indexOf('rev ' + REVF) >= 0);
  rec('Y02', 'rev 36: titolo DATI PERSONALI piccolo, senza fascia', 'sfondo trasparente, ≤ 12,5px', `${v.stile.dp.bg} ${v.stile.dp.fs}`,
    /rgba\(0, 0, 0, 0\)|transparent/.test(v.stile.dp.bg) && parseFloat(v.stile.dp.fs) <= 12.5);
  for (const [k, t] of [['dp', 'DATI PERSONALI'], ['ac', 'ATTI CONTRATTUALI']]) {
    const s = n.stile[k];
    rec('Y03-' + k, `${t}: fascia ambra`, 'rgb(254, 243, 199) · scritta rgb(120, 53, 15) · bordo rgb(226, 201, 138)', `${s.bg} · ${s.col} · ${s.bord}`,
      s.bg === 'rgb(254, 243, 199)' && s.col === 'rgb(120, 53, 15)' && s.bord === 'rgb(226, 201, 138)');
    rec('Y04-' + k, `${t}: 15px, 800, angoli arrotondati`, '15px · 800 · 9px', `${s.fs} · ${s.fw} · ${s.rad}`, s.fs === '15px' && s.fw === '800' && s.rad === '9px');
  }
  rec('Y05', 'DATI PERSONALI a tutta larghezza della sezione', '> 1000px a 1280', Math.round(n.stile.dp.w), n.stile.dp.w > 1000);
  const pulisci = t => t.replace(/rev \d+ · \d+\w+\d+/g, '').replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu, '').replace(/^\+ /gm, '').replace(/[ \t]+/g, ' ').replace(/^ /gm, '').replace(/^.*Collega Drive.*$\n?/gm, '').replace(/\n+$/, ''); // rev 40: le icone si tolgono prima del confronto; rev 41: la pastiglia del Drive sta nella testata accanto al Salva
  if (process.env.DIF37) { const a = pulisci(n.testo).split('\n'), c = pulisci(v.testo).split('\n'); for (let i = 0; i < Math.max(a.length, c.length); i++) if (a[i] !== c[i]) console.log('DIF', i, JSON.stringify(c[i]), JSON.stringify(a[i])); }
  rec('Y06', 'testi della pagina identici alla rev 36 (salvo la targhetta)', 'uguali', pulisci(n.testo) === pulisci(v.testo) ? 'uguali' : 'diversi', pulisci(n.testo) === pulisci(v.testo));
  rec('Y07', '1280px: nessuno scorrimento laterale', `${n.largh.cw}`, n.largh.sw, n.largh.sw <= n.largh.cw);
  // salvataggio ancora funzionante
  await n.page.evaluate(() => { anagSet(0, 'luogoNascita', 'TORINO'); render(); }); await n.page.waitForTimeout(200);
  await n.page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => /✔ Salva/.test(x.textContent) && x.offsetParent)[0]; b.click(); });
  await n.page.waitForTimeout(500);
  const salvato = await n.page.evaluate(() => JSON.parse(localStorage.getItem('spazioireos_opoc'))[0].anag.luogoNascita);
  rec('Y08', 'modifica + ✔ Salva arriva nei dati', 'TORINO', salvato, salvato === 'TORINO');
  const err = n.page._errori.concat(v.page._errori);
  await n.ctx.close(); await v.ctx.close();
  const t = await giro(browser, L.URL, 390, 'r37b');
  rec('Y09', '390px: nessuno scorrimento laterale', `${t.largh.cw}`, t.largh.sw, t.largh.sw <= t.largh.cw);
  rec('Y10', '390px: le due fasce dentro lo schermo', '≤ 390', `${Math.round(t.stile.dp.r)} / ${Math.round(t.stile.ac.r)}`, t.stile.dp.r <= 390 && t.stile.ac.r <= 390);
  rec('Y11', 'errori di pagina', 0, err.concat(t.page._errori).length, err.concat(t.page._errori).length === 0);
  await t.ctx.close();
  await browser.close();
  L.riepilogo('col-rev37');
})().catch(e => { console.error(e); process.exit(2); });
