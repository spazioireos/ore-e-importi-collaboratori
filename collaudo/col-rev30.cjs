// col-rev30 — il backup su Google Drive va nella cartella «Gestionale Spazio Ireos» (Christian, 05/12/2026: «Nu*»).
// Banco comune (porta 8340, finta Firebase) + la rev 29 congelata in /col29/ + un FINTO Google Drive in questo script
// (le richieste a www.googleapis.com/drive e /upload/drive vengono servite qui, con le regole del permesso drive.file:
// l'app vede solo i file creati da lei). SOLO DATI INVENTATI.
// Uso: NODE_PATH=/opt/node-tools/node_modules node col-rev30.cjs
const K = require('../../rendicontazione-usoint/collaudo/interconnessioni/ic-01-comune.cjs');
let P = 0, F = 0; const T = (id, ok, d) => { ok ? P++ : F++; console.log((ok ? '  OK  ' : '  NO  ') + id + (d !== undefined ? '  -> ' + String(d).slice(0, 260) : '')); return ok; };
const op = (nome) => ({ sheet: nome, name: nome, years: { '2026': { default_rate: 20, services: [{ name: 'SERVIZIO', residual: 0, hours: [1,0,0,0,0,0,0,0,0,0,0,0], rate: 20 }], payments: [] } } });
const OPS = [op('BIANCHI ANNA'), op('NERI PIA')];
const CART = 'Gestionale Spazio Ireos', FNAME = 'Operatori_Occasionali_SpazioIreos_backup.json', FOLD = 'application/vnd.google-apps.folder';

function nuovoDrive() { return { files: {}, n: 0, log: [], rompiCartella: false }; }
function aggiungi(D, f) { const id = 'f' + (++D.n); D.files[id] = Object.assign({ id, parents: ['root'], visibile: true, content: '' }, f); return id; }
async function collegaDrive(ctx, D) {
  await ctx.route(/https:\/\/www\.googleapis\.com\/(upload\/)?drive\/v3\/files.*/, async r => {
    const req = r.request(), u = new URL(req.url()), m = req.method(), body = req.postData() || '';
    D.log.push(m + ' ' + u.pathname + u.search);
    const json = (o, st) => r.fulfill({ status: st || 200, contentType: 'application/json', body: JSON.stringify(o) });
    const idm = u.pathname.match(/\/files\/([^/?]+)$/); const id = idm ? decodeURIComponent(idm[1]) : null;
    if (m === 'GET' && !id) {
      const q = u.searchParams.get('q') || ''; const nm = (q.match(/name='([^']*)'/) || [])[1]; const soloCart = /mimeType='application\/vnd\.google-apps\.folder'/.test(q);
      const out = Object.values(D.files).filter(f => f.visibile && !f.cestino && f.name === nm && (!soloCart || f.mimeType === FOLD)).map(f => ({ id: f.id, parents: f.parents, modifiedTime: '2026-12-05T07:00:00Z' }));
      return json({ files: out });
    }
    if (m === 'GET' && id && u.searchParams.get('alt') === 'media') { const f = D.files[id]; return f ? r.fulfill({ status: 200, contentType: 'application/json', body: f.content }) : json({ error: 'nf' }, 404); }
    if (m === 'POST' && u.pathname === '/drive/v3/files') {
      if (D.rompiCartella) return json({ error: { code: 500 } }, 500);
      const meta = JSON.parse(body || '{}'); return json({ id: aggiungi(D, { name: meta.name, mimeType: meta.mimeType, parents: meta.parents || ['root'] }) });
    }
    if (m === 'POST' && u.pathname === '/upload/drive/v3/files') {
      const mm = body.match(/\{[^{}]*"name"[^{}]*\}/); const meta = mm ? JSON.parse(mm[0]) : {};
      const resto = body.slice(body.indexOf(mm ? mm[0] : '') + (mm ? mm[0].length : 0)); const c = (resto.match(/(\[[\s\S]*\]|\{[\s\S]*\})\s*\r?\n?-*/) || [])[1] || '';
      return json({ id: aggiungi(D, { name: meta.name, mimeType: meta.mimeType, parents: meta.parents || ['root'], content: c }) });
    }
    if (m === 'PATCH' && u.pathname.startsWith('/upload/')) { const f = D.files[id]; if (!f) return json({ error: 'nf' }, 404); f.content = body; f.agg = (f.agg || 0) + 1; return json({ id }); }
    if (m === 'PATCH' && id) {
      const f = D.files[id]; if (!f) return json({ error: 'nf' }, 404);
      const add = (u.searchParams.get('addParents') || '').split(',').filter(Boolean), rem = (u.searchParams.get('removeParents') || '').split(',').filter(Boolean);
      f.parents = f.parents.filter(p => rem.indexOf(p) < 0).concat(add); f.spostato = (f.spostato || 0) + 1; return json({ id, parents: f.parents });
    }
    return json({ error: 'non gestito' }, 400);
  });
  await ctx.addInitScript(() => { window.google = { accounts: { oauth2: { initTokenClient: function (o) { return { requestAccessToken: function () { setTimeout(function () { o.callback({ access_token: 'tok-finto' }); }, 10); } }; } } } }; });
}
const seed = id => ({ id, [K.FO]: { reset: true, users: [{ email: K.ADMIN, password: K.PWD, uid: K.ADMIN_UID }], docs: {} } });
async function apri(br, cart, id, D, risposta) {
  const ctx = await K.contesto(br, { seed: seed(id), ls: { spazioireos_opoc: JSON.stringify(OPS), spazioireos_opoc_pin: '123456' } });
  await collegaDrive(ctx, D);
  const pg = await K.pagina(ctx); pg.__dial = [];
  pg.on('dialog', d => { pg.__dial.push(d.message()); (risposta === false ? d.dismiss() : d.accept()).catch(() => {}); });
  await pg.goto(K.URL + cart + '/'); await pg.waitForSelector('#pinInput', { timeout: 15000 });
  await pg.fill('#pinInput', '123456'); await pg.click('.pin-btn'); await K.attesa(500);
  return { ctx, pg };
}
const collega = async pg => { await pg.evaluate(() => driveLogin()); await K.attesa(1500); };
const salva = async pg => { await pg.evaluate(() => { markD(); sv(); }); await K.attesa(1500); };
const backups = D => Object.values(D.files).filter(f => f.name === FNAME);
const cartelle = D => Object.values(D.files).filter(f => f.mimeType === FOLD && f.name === CART && f.visibile);
const toastTxt = pg => pg.evaluate(() => Array.from(document.querySelectorAll('.toast, [class*=toast]')).map(e => e.innerText).join(' | ')).catch(() => '');

(async () => {
  const br = await K.chromium.launch();
  /* confronto: rev 29 */
  { const D = nuovoDrive(); const V = await apri(br, 'col29', 'c30-v', D); await collega(V.pg);
    const b = backups(D);
    T('Z00 rev 29: il backup nasce nella RADICE del Drive, nessuna cartella', b.length === 1 && b[0].parents.join() === 'root' && cartelle(D).length === 0, JSON.stringify(b.map(x => x.parents)));
    await V.ctx.close(); }
  /* 1: Drive vuoto */
  const D1 = nuovoDrive(); const A = await apri(br, 'col', 'c30-a', D1); const pg = A.pg;
  T('Z01 targhetta (letta dal file, rev 30 o successiva)', (m => m && +m[1] >= 30)((await pg.locator('.revtag').first().innerText()).match(/rev (\d+) · \d\d[a-z]{3}\d\d/)));
  await collega(pg);
  let c = cartelle(D1), b = backups(D1);
  T('Z02 Drive vuoto: crea UNA cartella «Gestionale Spazio Ireos» nella radice', c.length === 1 && c[0].parents.join() === 'root', JSON.stringify(c));
  T('Z03 il backup nasce DENTRO la cartella', b.length === 1 && b[0].parents.join() === c[0].id, JSON.stringify(b.map(x => x.parents)));
  T('Z04 il contenuto è il pacchetto dei dati (2 collaboratori)', /BIANCHI ANNA/.test(b[0].content) && /NERI PIA/.test(b[0].content), b[0].content.slice(0, 80));
  await salva(pg);
  b = backups(D1);
  T('Z05 ✔ Salva aggiorna lo STESSO file nella cartella (nessun file nuovo, nessuna cartella nuova)', b.length === 1 && (b[0].agg || 0) >= 1 && cartelle(D1).length === 1, 'agg=' + b[0].agg);
  T('Z06 stato «Drive OK» col suggerimento della cartella', /Drive OK/.test(await pg.locator('#driveSlot .drive-status, #driveUI .drive-status').first().innerText()) && /Gestionale Spazio Ireos/.test(await pg.locator('#driveSlot .drive-status, #driveUI .drive-status').first().getAttribute('title'))   /* rev 41: la pastiglia sta nella testata (#driveSlot) */);
  await A.ctx.close();
  /* 2: secondo accesso, stesso Drive */
  const B = await apri(br, 'col', 'c30-b', D1); await collega(B.pg);
  T('Z07 secondo accesso: ritrova cartella e file, niente doppioni, nessuno spostamento', cartelle(D1).length === 1 && backups(D1).length === 1 && !backups(D1)[0].spostato, D1.log.filter(x => /^POST|addParents/.test(x)).length);
  await B.ctx.close();
  /* 3: file vecchio nella radice (fatto da una versione di prima) */
  const D3 = nuovoDrive(); const vecchio = aggiungi(D3, { name: FNAME, mimeType: 'application/json', content: JSON.stringify(OPS) });
  const C = await apri(br, 'col', 'c30-c', D3); await collega(C.pg);
  const fv = D3.files[vecchio];
  T('Z08 file vecchio nella radice: SPOSTATO nella cartella (stesso file, niente cancellato)', backups(D3).length === 1 && fv.parents.length === 1 && fv.parents[0] === cartelle(D3)[0].id && fv.spostato === 1, JSON.stringify(fv.parents));
  if (process.env.COL_PNG) await C.pg.screenshot({ path: process.env.COL_PNG + '/col-rev30-spostato.png' });
  T('Z09 avviso «Backup su Drive spostato nella cartella …»', /spostato nella cartella «Gestionale Spazio Ireos»/.test(await toastTxt(C.pg)), await toastTxt(C.pg));
  T('Z10 il contenuto del file vecchio non è stato toccato dallo spostamento', fv.content === JSON.stringify(OPS) || (fv.agg || 0) === 0 || /BIANCHI ANNA/.test(fv.content));
  await salva(C.pg);
  T('Z11 poi ✔ Salva scrive sul file spostato, nessun file nuovo', backups(D3).length === 1 && (fv.agg || 0) >= 1);
  await C.ctx.close();
  /* 4: due file con lo stesso nome (uno già in cartella) */
  const D4 = nuovoDrive(); const cid = aggiungi(D4, { name: CART, mimeType: FOLD });
  const radice = aggiungi(D4, { name: FNAME, mimeType: 'application/json', content: JSON.stringify(OPS) });
  const dentro = aggiungi(D4, { name: FNAME, mimeType: 'application/json', content: JSON.stringify(OPS), parents: [cid] });
  const E = await apri(br, 'col', 'c30-e', D4); await collega(E.pg); await salva(E.pg);
  T('Z12 con un file già nella cartella si usa quello; quello nella radice resta com\'era', (D4.files[dentro].agg || 0) >= 1 && !D4.files[radice].spostato && !D4.files[radice].agg && D4.files[radice].parents.join() === 'root');
  await E.ctx.close();
  /* 5: cartella fatta a mano (non visibile con drive.file) */
  const D5 = nuovoDrive(); aggiungi(D5, { name: CART, mimeType: FOLD, visibile: false });
  const G = await apri(br, 'col', 'c30-g', D5); await collega(G.pg);
  T('Z13 cartella fatta a mano con lo stesso nome: l\'app non la vede e ne crea una sua (limite dichiarato)', cartelle(D5).length === 1 && backups(D5)[0].parents[0] === cartelle(D5)[0].id);
  await G.ctx.close();
  /* 6: cartella che non si riesce a creare */
  const D6 = nuovoDrive(); D6.rompiCartella = true;
  const H = await apri(br, 'col', 'c30-h', D6); await collega(H.pg);
  if (process.env.COL_PNG) await H.pg.screenshot({ path: process.env.COL_PNG + '/col-rev30-avviso.png' });
  T('Z14 cartella non creabile: il backup si salva lo stesso nella radice, con l\'avviso', backups(D6).length === 1 && backups(D6)[0].parents.join() === 'root' && /Non riesco a creare la cartella/.test(await toastTxt(H.pg)), await toastTxt(H.pg));
  const err = H.pg.__errori.filter(x => !/status of 500/.test(x));
  T('Z15 nessun errore di pagina (a parte il 500 simulato della cartella)', err.length === 0, err.join(' | '));
  await H.ctx.close();
  /* 7: «Recupera da Google Drive» dalla schermata di recupero (dati locali assenti) */
  async function recupera(cart, D, id) {
    const ctx = await K.contesto(br, { seed: seed(id), ls: { spazioireos_opoc_pin: '123456' } }); await collegaDrive(ctx, D);
    const pr = await K.pagina(ctx); pr.__d = []; pr.on('dialog', d => { pr.__d.push(d.message()); d.accept().catch(() => {}); });
    await pr.goto(K.URL + cart + '/'); await pr.waitForSelector('#pinInput', { timeout: 15000 }); await pr.fill('#pinInput', '123456'); await pr.click('.pin-btn'); await K.attesa(800);
    const haRec = await pr.locator('.recovery-btn', { hasText: 'Recupera da Google Drive' }).count();
    if (haRec) { await pr.locator('.recovery-btn', { hasText: 'Recupera da Google Drive' }).click(); await K.attesa(1500); }
    const r = { haRec, n: await pr.evaluate(() => (A.d || []).length), ls: await pr.evaluate(() => localStorage.getItem('spazioireos_opoc')), vista: await pr.evaluate(() => A.v), avvisi: pr.__d.join(' | '), err: pr.__errori.slice(), toast: await toastTxt(pr) };
    if (process.env.COL_PNG && cart === 'col' && id === 'c30-r') await pr.screenshot({ path: process.env.COL_PNG + '/col-rev30-recupero.png' });
    await ctx.close(); return r;
  }
  { const v = await recupera('col29', D3, 'c30-r29');
    T('Z16 rev 29: «Recupera da Google Drive» col backup di oggi dice «File Drive vuoto o non valido.» (difetto di prima)', v.haRec && v.n === 0 && /vuoto o non valido/.test(v.avvisi), v.avvisi);
    const r = await recupera('col', D3, 'c30-r');
    T('Z17 rev 30: recupera i 2 collaboratori dal backup nella cartella, li salva in questo browser e apre la copertina', r.haRec && r.n === 2 && /BIANCHI ANNA/.test(r.ls || '') && r.vista === 'cover' && /Dati recuperati da Drive! \(2 operatori/.test(r.toast), r.n + ' · ' + r.toast + ' · ' + r.avvisi);
    T('Z18 nessun errore di pagina nel recupero', r.err.length === 0, r.err.join(' | '));
    const Dv = nuovoDrive(); aggiungi(Dv, { name: FNAME, mimeType: 'application/json', content: JSON.stringify(OPS) });
    const rv = await recupera('col', Dv, 'c30-rv');
    T('Z19 backup su Drive nel formato vecchio (solo l\'elenco): si recupera ancora', rv.n === 2 && /BIANCHI ANNA/.test(rv.ls || ''), rv.n + ' · ' + rv.avvisi);
    const Dr = nuovoDrive(); aggiungi(Dr, { name: FNAME, mimeType: 'application/json', content: '[1,2,3]' });
    const rr = await recupera('col', Dr, 'c30-rr');
    T('Z20 backup rotto su Drive: rifiutato con l\'avviso, niente scritto in questo browser', rr.n === 0 && !rr.ls && /vuoto o non valido/.test(rr.avvisi) && rr.err.length === 0, rr.avvisi + ' · ls=' + rr.ls);
    const D0 = nuovoDrive();
    const r0 = await recupera('col', D0, 'c30-r0');
    T('Z21 nessun backup su Drive: «Nessun backup trovato su Google Drive.» come prima', /Nessun backup trovato su Google Drive/.test(r0.avvisi) && r0.n === 0, r0.avvisi);
  }
  console.log(`\ncol-rev30: ${P} superati, ${F} falliti`);
  await br.close(); process.exit(F ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
