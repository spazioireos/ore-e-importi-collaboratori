// col-rev47 — Christian (27/12/2026): «Nu*» al passaggio delle app alla libreria comune v3, una alla volta (dopo Fogli ore e USOINT).
// Unica modifica: la libreria comune v3 al posto della v2. Collaboratori usa solo GSI.errori e GSI.registro.differenze (il registro resta
// nel browser, niente coda né riprova): si controlla che tutto si comporti come nella rev 46.
// Banco comune (porta 8340), confronto con la rev 46 congelata in /col46/. SOLO DATI INVENTATI.
// Uso: NODE_PATH=/opt/node-tools/node_modules node col-rev47.cjs
const L = require('./col-a01-lib.cjs');
const RK = 'spazioireos_opoc_registro';
const yr = () => ({ '2026': { default_rate: 20, services: [{ name: 'DOPOSCUOLA', residual: 0, hours: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], rate: 20 }], payments: [] } });
const seed = [L.op('ROSSI MARIO', yr()), L.op('BIANCHI ANNA', yr())];
async function apri(browser, cart, id, opz) {
  opz = opz || {};
  const ctx = await L.nuovoContesto(browser, { id, dati: seed, viewport: opz.viewport || { width: 1280, height: 900 } });
  if (opz.senzaLib) await ctx.route('**/lib/gestionale-v*.js', r => r.abort());
  const page = await L.nuovaPagina(ctx);
  await page.goto(L.URL.replace('/col/index.html', '/' + cart + '/index.html'), { waitUntil: 'load' }); await page.waitForTimeout(300);
  const pin = opz.pin ? await page.evaluate(() => document.body.innerText) : '';
  await L.sblocca(page, '123456');
  await page.evaluate(() => { A.v = 'cover'; render(); });
  return { ctx, page, pin };
}
const reg = async p => JSON.parse(await L.ls(p, RK) || '[]');
const salva = async p => { await p.evaluate(() => sv()); await p.waitForTimeout(400); };
const pulisci = t => t.replace(/rev \d+ · \S+/g, '');
(async () => {
  const browser = await L.chromium.launch(); let err = [];
  // stessa sequenza nelle due versioni: modifica, nuovo, eliminato, listino → righe del registro senza id/quando/rev
  const seq = async cart => {
    const V = await apri(browser, cart, 'r47-' + cart); const p = V.page;
    await p.evaluate(() => { const o = A.d.find(x => x.name === 'ROSSI MARIO'); o.years['2026'].services[0].hours[2] = 5; o.years['2026'].services[0].rate = 22.5; markD(); }); await salva(p);
    await p.evaluate(() => { const y = {}; y['2026'] = { default_rate: 18, services: [{ name: 'CAG', residual: 0, hours: eL(), rate: 18 }], payments: [] }; A.d.push({ sheet: 'VERDI LUCA', name: 'VERDI LUCA', years: y }); markD(); }); await salva(p);
    await p.evaluate(() => { const i = A.d.findIndex(x => x.name === 'BIANCHI ANNA'); A.d.splice(i, 1); markD(); }); await salva(p);
    await p.evaluate(() => { listScrivi([{ nome: 'CAG', rate: 19, ruolo: '' }]); }); await salva(p);
    await salva(p);
    const rr = await reg(p);
    const info = await p.evaluate(() => ({ ver: window.GSI && GSI.versione, rev: REV_FILE, dati: localStorage.getItem('spazioireos_opoc') }));
    await p.evaluate(() => { try { null.x } catch (e) { gsiErr('salvataggio', e) } });
    const er = JSON.parse(await L.ls(p, 'spazioireos_errori') || '[]');
    err = err.concat(p._errori); await V.ctx.close();
    return { rr, info, er };
  };
  const S46 = await seq('col46'), S47 = await seq('col');
  const forma = rr => JSON.stringify(rr.map(r => ({ a: r.azione, o: r.oggetto, c: r.campi, n: r.nCampi, chi: r.chi, app: r.app })));
  rec('W00', 'rev 46: libreria v2', S46.info.ver === 'v2', S46.info.ver);
  rec('W01', 'rev 47: libreria v3 caricata e nome dei file «rev47»', S47.info.ver === 'v3' && S47.info.rev === 'rev47', S47.info.ver + ' · ' + S47.info.rev);
  rec('W02', 'stessa sequenza di salvataggi: righe del registro identiche alla rev 46 (azioni, persone, campi), 4 righe', forma(S46.rr) === forma(S47.rr) && S47.rr.length === 4, S46.rr.length + ' / ' + S47.rr.length);
  rec('W03', 'le righe portano «rev 47»', S47.rr.every(r => r.rev === 'rev 47'), [...new Set(S47.rr.map(r => r.rev))].join(','));
  rec('W04', 'dati salvati identici alla rev 46', S46.info.dati === S47.info.dati);
  const e = S47.er[S47.er.length - 1] || {};
  rec('W05', 'errore registrato nel registro comune: app «Collaboratori», rev 47, tipo salvataggio', e.app === 'Collaboratori' && e.rev === 'rev 47' && e.tipo === 'salvataggio', JSON.stringify(e).slice(0, 160));
  // targhette
  { const V = await apri(browser, 'col', 'r47-t', { pin: true }); const p = V.page;
    const cov = await p.evaluate(() => document.body.innerText);
    rec('W06', 'targhetta «rev 47 · 27dic26» nella schermata del PIN e in copertina', /rev 47 · 27dic26/.test(V.pin) && /rev 47 · 27dic26/.test(cov));
    err = err.concat(p._errori); await V.ctx.close(); }
  // senza libreria
  { const M = await apri(browser, 'col', 'r47-s', { senzaLib: true }); const q = M.page;
    await q.evaluate(() => { A.d.find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[6] = 4; markD(); }); await salva(q);
    rec('W07', 'senza la libreria comune il ✔ Salva funziona come prima e il registro resta vuoto', JSON.parse(await L.ls(q, 'spazioireos_opoc')).find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[6] === 4 && (await L.ls(q, RK)) === null && !(await q.evaluate(() => !!window.GSI)));
    err = err.concat(q._errori.filter(x => !/Failed to load resource/.test(x))); await M.ctx.close(); }
  // grafica
  for (const W of [1280, 390]) {
    const pr = async cart => { const M = await apri(browser, cart, 'r47-w' + W + cart, { viewport: { width: W, height: 900 } }); const q = M.page;
      await q.waitForTimeout(600);
      const a = pulisci(await q.evaluate(() => document.body.innerText)); await q.evaluate(() => { A.sel = 0; A.v = 'sheet'; render(); }); await q.waitForTimeout(300);
      const b = pulisci(await q.evaluate(() => document.body.innerText)); const sw = await q.evaluate(() => document.documentElement.scrollWidth); err = err.concat(q._errori); await M.ctx.close(); return { a, b, sw }; };
    const A46 = await pr('col46'), A47 = await pr('col');
    rec('G' + W, W + 'px: copertina e scheda con lo stesso testo della rev 46, stessa larghezza', A46.a === A47.a && A46.b === A47.b && A46.sw === A47.sw, (A46.a === A47.a) + ' · ' + (A46.b === A47.b) + ' · ' + A46.sw + '→' + A47.sw);
  }
  rec('E00', 'nessun errore di pagina', err.length === 0, err.join(' | '));
  await browser.close(); L.riepilogo('col-rev47');
  function rec(id, f, ok, eff) { L.rec(id, f, 'sì', eff === undefined ? (ok ? 'sì' : 'no') : String(eff), !!ok); }
})().catch(e => { console.error(e); process.exit(2); });
