// col-rev29 — FASE 3 di Anagrafiche: Collaboratori legge le anagrafiche dall'archivio Anagrafiche (Christian, 04/12/2026: «M1 ok»).
// Banco comune con finta Firebase (porta 8340) + la rev 28 congelata in /col28/. SOLO DATI INVENTATI.
// Uso: NODE_PATH=/opt/node-tools/node_modules node col-rev29.cjs
const K = require('../../rendicontazione-usoint/collaudo/interconnessioni/ic-01-comune.cjs');
const FO = K.FO;
let P = 0, F = 0; const T = (id, ok, d) => { ok ? P++ : F++; console.log((ok ? '  OK  ' : '  NO  ') + id + (d !== undefined ? '  -> ' + String(d).slice(0, 240) : '')); return ok; };
const ana = (c, n, x) => Object.assign({ cognome: c, nome: n }, x || {});
const op = (nome, an, x) => Object.assign({ sheet: nome, name: nome, anag: an, years: { '2026': { default_rate: 20, services: [{ name: 'SERVIZIO', residual: 0, hours: [0,0,0,0,0,0,0,0,0,0,0,0], rate: 20 }], payments: [] } } }, x || {});
const OPS = [op('BIANCHI ANNA', ana('BIANCHI', 'ANNA', { cf: '', email: 'vecchia@esempio.it', indRes: 'VIA VECCHIA 1', cadPag: 'MENSILE' })), op('NERI PIA', ana('NERI', 'PIA', { email: 'neri@esempio.it' }))];
const SCHEDA = { id: 'ABIA1', codice: 'BIA1', col: true, dip: false, archiviata: false, ver: 3, legami: { col: 'BIANCHI ANNA' }, diff: [], cognome: 'BIANCHI', nome: 'ANNA',
  luogoNascita: 'PROVOPOLI', dataNascita: '01/03/1985', sesso: 'F', cf: 'BNCNNA85C41Z999Y', email: 'anna.nuova@esempio.it', indRes: 'VIA NUOVA 9', capRes: '20100', luogoRes: 'PROVOPOLI', indDom: '', capDom: '', luogoDom: '' };
const seed = (id, extra) => ({ id, [FO]: { reset: true, users: [{ email: K.ADMIN, password: K.PWD, uid: K.ADMIN_UID }], docs: Object.assign({ ['users/' + K.ADMIN_UID]: { role: 'admin', name: 'AMMINISTRAZIONE' } }, extra || {}) } });
const lsBase = (ops, x) => Object.assign({ spazioireos_opoc: JSON.stringify(ops || OPS), spazioireos_opoc_pin: '123456' }, x || {});
async function apri(br, cart, id, extra, ls, cfg) {
  const ctx = await K.contesto(br, { seed: seed(id, extra), ls: ls || lsBase() });
  if (cfg) await ctx.addInitScript(c => { window.__fakefb = Object.assign(window.__fakefb || {}, c); }, cfg);
  const pg = await K.pagina(ctx);
  await pg.goto(K.URL + cart + '/'); await pg.waitForSelector('#pinInput', { timeout: 15000 });
  await pg.fill('#pinInput', '123456'); await pg.click('.pin-btn'); await K.attesa(500);
  return { ctx, pg };
}
async function anagrafica(pg, nome) { await K.colScheda(pg, nome); await pg.evaluate(() => { A.anagOpen = true; render(); }); await K.attesa(600); }
const campo = (pg, lbl) => pg.locator('label', { hasText: new RegExp('^' + lbl + '$') }).first().locator('xpath=following-sibling::*[1]').locator('xpath=self::input | self::select | .//input').first();
const box = pg => pg.locator('.ana-cen-box').innerText().catch(() => '');
const lsOps = pg => pg.evaluate(() => JSON.parse(localStorage.getItem('spazioireos_opoc') || '[]'));
(async () => {
  const br = await K.chromium.launch();
  const conA = { 'anagrafiche/ABIA1': SCHEDA };
  { const V = await apri(br, 'col28', 'c29-v', conA); await K.colCollega(V.pg); await K.attesa(800); await anagrafica(V.pg, 'BIANCHI ANNA');
    T('Y00 rev 28: collegata a Fogli ore, CF scrivibile e vuoto, nessun riquadro', (await V.pg.locator('.ana-cen-box').count()) === 0 && !(await campo(V.pg, 'Codice fiscale').isDisabled()) && (await campo(V.pg, 'Email').inputValue()) === 'vecchia@esempio.it');
    await V.ctx.close(); }
  const A = await apri(br, 'col', 'c29', conA); const pg = A.pg;
  T('Y01 targhetta (letta dal file dell\'app, rev 29 o successiva)', (m => m && +m[1] >= 29)((await pg.locator('.revtag').first().innerText()).match(/rev (\d+) · \d\d[a-z]{3}\d\d/)));
  await anagrafica(pg, 'BIANCHI ANNA');
  T('Y02 non collegata a Fogli ore e mai letta: nessun riquadro, campi scrivibili come prima', (await pg.locator('.ana-cen-box').count()) === 0 && !(await campo(pg, 'Email').isDisabled()));
  await K.colCollega(pg); await K.attesa(1200); await anagrafica(pg, 'BIANCHI ANNA');
  const b1 = (await box(pg)).replace(/\s+/g, ' ');
  T('Y03 collegata: «arrivano da Anagrafiche — letti il … : si cambiano solo lì»', /arrivano da Anagrafiche — letti il \d\d\/\d\d\/\d{4} alle \d\d\.\d\d: si cambiano solo lì/.test(b1), b1);
  T('Y04 i 13 campi grigi coi valori di Anagrafiche (email, CF, residenza, sesso)', (await campo(pg, 'Email').isDisabled()) && (await campo(pg, 'Email').inputValue()) === 'anna.nuova@esempio.it' && (await campo(pg, 'Codice fiscale').inputValue()) === 'BNCNNA85C41Z999Y' && (await campo(pg, 'Indirizzo residenza').inputValue()) === 'VIA NUOVA 9' && (await campo(pg, 'Sesso').inputValue()) === 'F');
  T('Y05 niente «🧮 Calcola» né «⇩ Domicilio = residenza» per chi è collegato', (await pg.locator('button', { hasText: 'Calcola' }).count()) === 0 && (await pg.locator('button', { hasText: 'Domicilio = residenza' }).count()) === 0);
  T('Y06 la cadenza di pagamento (dato di Collaboratori) resta scrivibile', !(await pg.locator('select').filter({ has: pg.locator('option', { hasText: 'non impostata' }) }).first().isDisabled()));
  T('Y07 la copia non segna «NON SALVATO»', await pg.evaluate(() => !A.dirty));
  const mm = await pg.evaluate(() => { for (let i = 0; i < A.d.length; i++) if (A.d[i].name === 'BIANCHI ANNA') { const m = mergeMap(i, 0); return m.CODICE_FISCALE + ' · ' + m.IND_RESIDENZA; } });
  T('Y08 segnaposti del contratto con i dati di Anagrafiche', mm === 'BNCNNA85C41Z999Y · VIA NUOVA 9', mm);
  /* salvataggio */
  await pg.evaluate(() => { for (let i = 0; i < A.d.length; i++) if (A.d[i].name === 'NERI PIA') { A.d[i].anag.note = 'x'; } markD(); sv(); }); await K.attesa(600);
  let o = (await lsOps(pg)).find(x => x.name === 'BIANCHI ANNA') || {};
  T('Y09 dopo ✔ Salva: nei dati di Collaboratori la copia di Anagrafiche e anaId; la cadenza resta', o.anaId === 'ABIA1' && o.anag.cf === 'BNCNNA85C41Z999Y' && o.anag.email === 'anna.nuova@esempio.it' && o.anag.cadPag === 'MENSILE', JSON.stringify(o.anag).slice(0, 200));
  await anagrafica(pg, 'NERI PIA');
  T('Y10 NERI non collegata: «non è ancora in Anagrafiche», campi scrivibili', /non è ancora in Anagrafiche/.test(await box(pg)) && !(await campo(pg, 'Email').isDisabled()));
  const sc = K.scritture(await K.logOps(pg), x => /anagrafiche/.test(JSON.stringify(x)));
  T('Y11 nessuna scrittura nell\'archivio Anagrafiche', sc.length === 0, sc.length);
  const chiavi = await pg.evaluate(() => Object.keys(localStorage).filter(k => !/^(spazioireos_opoc|__|firebase|fakefb)/.test(k)));
  T('Y12 in questo browser Collaboratori scrive solo le sue chiavi (spazioireos_opoc…)', chiavi.length === 0, chiavi.join(','));
  await pg.setViewportSize({ width: 390, height: 844 }); await anagrafica(pg, 'BIANCHI ANNA'); await K.attesa(300);
  const sw = await pg.evaluate(() => document.documentElement.scrollWidth);
  T('Y13 a 390px il riquadro non allarga la pagina', sw <= 390, sw);
  T('Y14 nessun errore di pagina', pg.__errori.length === 0, pg.__errori.join(' | '));
  await A.ctx.close();
  /* senza collegamento: l'ultima lettura (scelta 2a) */
  { const ops = JSON.parse(JSON.stringify(OPS)); ops[0].anaId = 'ABIA1'; ops[0].anag = Object.assign({}, ops[0].anag, { email: 'copia.salvata@esempio.it' });
    const cache = JSON.stringify({ quando: Date.UTC(2026, 11, 3, 9, 15), perCol: { 'BIANCHI ANNA': Object.assign({ id: 'ABIA1' }, SCHEDA, { email: 'ultima.lettura@esempio.it' }) } });
    const B = await apri(br, 'col', 'c29-off', conA, lsBase(ops, { spazioireos_opoc_anagcen: cache })); await anagrafica(B.pg, 'BIANCHI ANNA');
    const bx = (await box(B.pg)).replace(/\s+/g, ' ');
    T('Y15 senza collegamento: ultima lettura con data e ora, grigia, «premi ☁ Collega Fogli ore»', /ultima lettura il 03\/12\/2026 alle \d\d\.15: si cambiano solo lì\. Per aggiornarli premi «☁ Collega Fogli ore»/.test(bx) && (await campo(B.pg, 'Email').isDisabled()) && (await campo(B.pg, 'Email').inputValue()) === 'ultima.lettura@esempio.it', bx + ' · ' + await campo(B.pg, 'Email').inputValue());
    await B.ctx.close(); }
  /* Anagrafiche non leggibile: avviso, niente giri infiniti */
  { const B = await apri(br, 'col', 'c29-deny', conA, null, { deny: [{ project: FO, coll: 'anagrafiche', op: 'read' }] }); await K.colCollega(B.pg); await K.attesa(800);
    await anagrafica(B.pg, 'BIANCHI ANNA'); for (let k = 0; k < 5; k++) { await B.pg.evaluate(() => render()); } await K.attesa(500);
    const letture = (await K.logOps(B.pg)).filter(x => /anagrafiche/.test(x.path || '')).length;
    T('Y16 Anagrafiche non leggibile: «Non riesco a leggere Anagrafiche», campi scrivibili, nessun giro infinito di letture', /Non riesco a leggere Anagrafiche/.test(await box(B.pg)) && !(await campo(B.pg, 'Email').isDisabled()) && letture <= 2, 'letture ' + letture);
    T('Y17 nessun errore di pagina', B.pg.__errori.length === 0, B.pg.__errori.join(' | '));
    await B.ctx.close(); }
  console.log('\ncol-rev29: ' + P + ' superati, ' + F + ' falliti');
  await br.close();
})().catch(e => { console.error(e); process.exit(2); });
