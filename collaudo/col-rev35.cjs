// col-rev35 — rev 35 (16/12/2026, Christian: «parti»): pulsante «✔ Salva» rosso vivo con la scritta gialla in alto a destra (grigiolino
// quando non serve), etichette dell'atto uguali nelle tre app (Collaboratori, Dipendenti, Titolari P.IVA), tendine comuni di qualifica e ambito.
// Banco comune (porta 8340), confronto con la rev 34 congelata in /col34/ (localizza.py su `git show <commit rev 34>:index.html`).
// SOLO DATI E MODELLO WORD INVENTATI. Uso: node col-rev35.cjs   (COL_PNG=cartella per le anteprime)
const L = require('./col-a01-lib.cjs');
const fs = require('fs'); const path = require('path');
const JSZip = require('/home/user/rendicontazione-usoint/collaudo/comune/.strumenti/node_modules/jszip');
let P = 0, F = 0; const T = (id, ok, d) => { ok ? P++ : F++; console.log((ok ? '  OK  ' : '  NO  ') + id + (d !== undefined ? '  -> ' + String(d).slice(0, 300) : '')); return ok; };
const REVF = (fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/REV_FILE="(rev\d+)"/) || [])[1];
const URL34 = process.env.COL34_URL || 'http://127.0.0.1:8340/col34/';
const URL35 = process.env.COL_URL || 'http://127.0.0.1:8340/col/';
const PNG = process.env.COL_PNG;
const QUAL = ['INSEGNANTE', 'INSEGNANTE/ISTRUTTORE', 'TECNICO ESPERTO E/O ISTRUTTORE PER LABORATORI', 'ASSISTENTE IN AREA SOCIO-EDUCATIVA', 'ASSISTENTE IN AREA SOCIO-EDUCATIVA / RICREATIVA',
  'ASSISTENTE EDUCATIVO/LUDICO-EDUCATIVO', 'ASSISTENTE EDUCATIVO E/O ALLA COMUNICAZIONE', 'ANIMATORE / ASSISTENTE EDUCATIVO', 'EDUCATORE', 'COORDINATORE EDUCATIVO / REFERENTE',
  'SUPERVISORE', 'FORMATORE', 'IMPIEGATO', 'IMPIEGATO DI CONCETTO / REFERENTE DI UNITÀ PRODUTTIVA', 'ADDETTO ALLE PULIZIE', 'ADDETTO ALLA CUSTODIA',
  'ADDETTO ALLA CUSTODIA E/O ALLA VIGILANZA', "ADDETTO AD ATTIVITA' SEGRETARIALI E/O DI CUSTODIA E VIGILANZA"];
const AMB = ['ISTITUTO/I SCOLASTICO/I', 'CENTRO/I DI AGGREGAZIONE', 'SEDE SOCIETARIA', 'UFFICIO/I', 'DOMICILIO PROPRIO', 'STRUTTURE VARIE SUL TERRITORIO', 'ALTRO/I LUOGO/I DEL TERRITORIO'];
const par = t => `<w:p><w:r><w:t xml:space="preserve">${t}</w:t></w:r></w:p>`;
async function modello(corpo) {
  const z = new JSZip();
  z.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
  z.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
  z.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${corpo.join('')}</w:body></w:document>`);
  return (await z.generateAsync({ type: 'nodebuffer' })).toString('base64');
}
const MOD = [par('CONTRATTO DI PROVA per {{COGNOME}} {{NOME}}'), par('Qualifica: {{QUALIFICA}} — ambito: {{TIPO_AMBITO}} — struttura: {{STRUTTURA}}'),
  par('Monte ore: {{MONTE_ORE}} — compenso {{TIPO_COMPENSO}} {{IMPORTO}} — preavviso {{PREAVVISO}} giorni — penale {{PENALE}}')];
const atto0 = { tipoAtto: 'INCARICO INIZIALE', qualifica: 'ADDETTO ALLE PULIZIE', tipoAmbito: 'SEDE SOCIETARIA', struttura: 'SCUOLA DI PROVA', comuneIndirizzo: 'MILANO VIA FINTA 1',
  dataContratto: '01/09/2026', dataAvvio: '01/09/2026', dataConclusione: '30/06/2027', monteOreTot: '120', importoOC: '18', corpoOrario: 'ORARIO', ggPreavviso: '15', importoPenale: '50' };
const atto1 = { tipoAtto: 'VARIAZIONE', qualifica: 'MAGO DEL FUOCO', tipoAmbito: 'PALESTRA COMUNALE', dataAvvio: '01/01/2027' };
const atto2 = { tipoAtto: 'PROROGA', dataAvvio: '01/07/2027' };
const seed = () => [L.op('ROSSI PROVA', { '2026': { default_rate: 18, services: [L.svc('SERVIZIO', 18, [0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0])], payments: [] } },
  { anag: { cognome: 'ROSSI', nome: 'PROVA', luogoNascita: 'ROMA', dataNascita: '01/01/1990', cf: 'RSSPRV90A01H501X', indRes: 'VIA FINTA 2', luogoRes: 'MILANO', atti: [atto0, atto1, atto2] } })];
async function apri(url, id, vp, extra) {
  const browser = await L.chromium.launch();
  const ctx = await L.nuovoContesto(browser, { id, dati: seed(), viewport: vp || { width: 1280, height: 900 }, extra });
  const page = await L.nuovaPagina(ctx);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(300);
  return { browser, page };
}
// stile del pulsante di salvataggio e posizione (ultimo del suo gruppo, il piu' a destra)
const misura = (pg, sel) => pg.evaluate(sel => {
  const b = Array.from(document.querySelectorAll(sel + ' button')).filter(x => /✔ Salva/.test(x.textContent))[0];
  if (!b) return null;
  const cs = getComputedStyle(b), r = b.getBoundingClientRect(), fr = Array.from(b.parentNode.children).filter(x => x.tagName === 'BUTTON');
  const rRow = fr.filter(x => Math.abs(x.getBoundingClientRect().top - r.top) < 4).map(x => x.getBoundingClientRect().right);
  return { testo: b.textContent.trim(), dis: b.disabled, bg: cs.backgroundColor, col: cs.color, bord: cs.borderTopColor + ' ' + cs.borderTopWidth, fw: cs.fontWeight, fs: cs.fontSize,
    h: Math.round(r.height), sh: cs.boxShadow, cur: cs.cursor, ultimo: fr[fr.length - 1] === b, destra: r.right >= Math.max.apply(null, rRow) - 0.5, r: Math.round(r.right), vw: innerWidth };
}, sel);
const gruppoDati = "div[style*='flex-direction:column']";
(async () => {
  /* ----- rev 34 (prima) ----- */
  { const V = await apri(URL34, 'r35-v34');
    await V.page.evaluate(() => openS(0)); await V.page.waitForTimeout(200);
    const m = await misura(V.page, '.acts');
    T('Y00 rev 34 (prima): «✔ Salvato» grigio trasparente PRIMA di «+ Anno», non a destra', m && !m.ultimo && /rgba\(255, 255, 255, 0\.15\)/.test(m.bg), JSON.stringify(m));
    await V.browser.close(); }
  /* ----- rev 35 ----- */
  const { browser, page } = await apri(URL35, 'r35-a');
  T('Y01 targhetta e REV_FILE ' + REVF, /^rev\d+$/.test(REVF) && (await page.evaluate(() => document.querySelector('.revtag').textContent)).indexOf(REVF.replace('rev', 'rev ')) >= 0);   /* attesa letta dal file dalla rev 36 */
  // copertina
  let m = await misura(page, '.cov-dx')   /* rev 41: il Salva della copertina sta nella testata (.cov-dx), non piu' nel gruppo DATI */;
  T('Y02 copertina, nessuna modifica: «✔ Salvato» disabilitato, grigiolino (#e5e7eb / #9ca3af / bordo #cbd5e1), senza ombra', m && m.dis && m.bg === 'rgb(229, 231, 235)' && m.col === 'rgb(156, 163, 175)' && /rgb\(203, 213, 225\) 2px/.test(m.bord) && m.sh === 'none' && m.cur === 'default', JSON.stringify(m));
  T('Y03 copertina: il Salva è l\'ultimo del gruppo DATI, a destra', m && m.ultimo && m.destra, JSON.stringify(m));
  await page.evaluate(() => { markD(); render(); });
  m = await misura(page, '.cov-dx')   /* rev 41: il Salva della copertina sta nella testata (.cov-dx), non piu' nel gruppo DATI */;
  T('Y04 copertina, modifiche: «✔ Salva» rosso vivo #e10600, scritta gialla #ffe600, bordo 2px #7f0000, 900, 15px, alto ≥40, ombra', m && !m.dis && m.testo === '✔ Salva' && m.bg === 'rgb(225, 6, 0)' && m.col === 'rgb(255, 230, 0)' && m.bord === 'rgb(127, 0, 0) 2px' && m.fw === '900' && m.fs === '15px' && m.h >= 40 && m.sh !== 'none' && m.ultimo && m.destra, JSON.stringify(m));
  // scheda
  await page.evaluate(() => { A.dirty = false; openS(0); }); await page.waitForTimeout(200);
  m = await misura(page, '.acts');
  T('Y05 scheda, nessuna modifica: «✔ Salvato» grigiolino, ultimo a destra', m && m.dis && m.bg === 'rgb(229, 231, 235)' && m.col === 'rgb(156, 163, 175)' && m.ultimo && m.destra && m.testo === '✔ Salvato', JSON.stringify(m));
  if (PNG) await page.screenshot({ path: path.join(PNG, 'col35-testata-salvato.png'), clip: { x: 0, y: 0, width: 1280, height: 120 } });
  await page.evaluate(() => { markD(); render(); });
  m = await misura(page, '.acts');
  const elim = await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.acts button')); const e = b.filter(x => x.textContent.trim() === 'Elimina')[0], sv = b[b.length - 1];
    return b.indexOf(e) === 0 && sv.getBoundingClientRect().left - e.getBoundingClientRect().right > 150; });   /* «Elimina» lontano dal Salva: primo del gruppo, a più di 150px */
  T('Y06 scheda, modifiche: «✔ Salva» rosso/giallo, l\'ultimo a destra; «Elimina» primo del gruppo, lontano', m && !m.dis && m.bg === 'rgb(225, 6, 0)' && m.col === 'rgb(255, 230, 0)' && m.ultimo && m.destra && elim, JSON.stringify(m));
  if (PNG) await page.screenshot({ path: path.join(PNG, 'col35-testata-salva.png'), clip: { x: 0, y: 0, width: 1280, height: 120 } });
  // modulo dell'atto
  await page.evaluate(() => { A.anagOpen = true; A.attoOpen = 0; render(); }); await page.waitForTimeout(250);
  const lab = await page.evaluate(() => Array.from(document.querySelectorAll('label')).map(l => l.textContent.trim()));
  const nuove = ['Qualifica / ruolo', 'Ambito di lavoro', 'Struttura (nome istituto / centro)', 'Compenso: orario o a corpo', 'Massimale di ore', 'Preavviso di recesso (giorni)', 'Penale per mancato preavviso €', 'N. ore', 'Comune e indirizzo', 'Data contratto', 'Data avvio', 'Data conclusione', 'Note'];
  const vecchie = ['Qualifica', 'Tipo ambito', 'Struttura (facoltativa)', 'Corpo o orario', 'Monte ore', 'GG preavviso', 'Penale €'];
  T('Y07 atto: etichette nuove presenti', nuove.every(x => lab.indexOf(x) >= 0), nuove.filter(x => lab.indexOf(x) < 0).join(' | ') || 'tutte');
  T('Y08 atto: etichette vecchie assenti', vecchie.every(x => lab.indexOf(x) < 0), vecchie.filter(x => lab.indexOf(x) >= 0).join(' | ') || 'nessuna');
  const opz = await page.evaluate(() => { const s = Array.from(document.querySelectorAll('select')).filter(x => /attoSelChange\(0,0,'(qualifica|tipoAmbito)'/.test(x.getAttribute('onchange')));
    return s.map(x => ({ f: x.getAttribute('onchange').match(/'(\w+)'/)[1], o: Array.from(x.options).map(o => o.text), v: x.value })); });
  const oq = (opz.find(x => x.f === 'qualifica') || { o: [] }).o, oa = (opz.find(x => x.f === 'tipoAmbito') || { o: [] }).o;
  T('Y09 tendina Qualifica / ruolo: esattamente le 18 voci comuni (+ «— scegli —» e «ALTRO…»)', JSON.stringify(oq.slice(1, -1)) === JSON.stringify(QUAL) && oq[0] === '— scegli —' && oq[oq.length - 1] === 'ALTRO…', oq.length + ' voci');
  T('Y10 tendina Ambito di lavoro: esattamente le 7 voci comuni', JSON.stringify(oa.slice(1, -1)) === JSON.stringify(AMB) && oa[oa.length - 1] === 'ALTRO…', oa.length + ' voci');
  T('Y11 valore di prima (ADDETTO ALLE PULIZIE / SEDE SOCIETARIA) ancora scelto nella tendina', opz.find(x => x.f === 'qualifica').v === 'ADDETTO ALLE PULIZIE' && opz.find(x => x.f === 'tipoAmbito').v === 'SEDE SOCIETARIA');
  if (PNG) { const el = await page.$('select[onchange*="attoSelChange(0,0,\'qualifica\'"]'); if (el) await el.scrollIntoViewIfNeeded(); await page.screenshot({ path: path.join(PNG, 'col35-atto.png') }); }
  // valore scritto con ALTRO… (atto 2)
  await page.evaluate(() => { A.attoOpen = 1; render(); }); await page.waitForTimeout(200);
  const alt = await page.evaluate(() => { const s = Array.from(document.querySelectorAll('select')).filter(x => /attoSelChange\(0,1,'qualifica'/.test(x.getAttribute('onchange')))[0];
    const inp = s && s.parentNode.querySelector('input[type=text]'); return { sel: s && s.value, inp: inp && inp.value }; });
  T('Y12 valore scritto con ALTRO… (MAGO DEL FUOCO) resta: tendina su ALTRO… e casella col testo', alt.sel === '__ALTRO__' && alt.inp === 'MAGO DEL FUOCO', JSON.stringify(alt));
  // nuove scelte sull'atto 3 dalla tendina vera, poi ALTRO… scritto a mano
  await page.evaluate(() => { A.attoOpen = 2; render(); }); await page.waitForTimeout(200);
  await page.selectOption('select[onchange*="attoSelChange(0,2,\'qualifica\'"]', 'COORDINATORE EDUCATIVO / REFERENTE'); await page.waitForTimeout(150);
  await page.selectOption('select[onchange*="attoSelChange(0,2,\'tipoAmbito\'"]', '__ALTRO__'); await page.waitForTimeout(150);
  await page.fill('select[onchange*="attoSelChange(0,2,\'tipoAmbito\'"] ~ input', 'ORATORIO DI PROVA'); await page.press('select[onchange*="attoSelChange(0,2,\'tipoAmbito\'"] ~ input', 'Tab'); await page.waitForTimeout(200);
  m = await misura(page, '.acts');
  T('Y13 dopo una scelta il pulsante è «✔ Salva» rosso', m && !m.dis && m.bg === 'rgb(225, 6, 0)');
  await Promise.all([page.waitForEvent('download', { timeout: 5000 }).catch(() => null), page.click('.acts .btn-salva')]); await page.waitForTimeout(400);
  const d = await L.datiLS(page); const at = d[0].anag.atti;
  T('Y14 ✔ Salva: valore di prima, ALTRO… di prima, voce nuova e ALTRO… nuovo salvati', at[0].qualifica === 'ADDETTO ALLE PULIZIE' && at[0].tipoAmbito === 'SEDE SOCIETARIA' && at[1].qualifica === 'MAGO DEL FUOCO' && at[1].tipoAmbito === 'PALESTRA COMUNALE'
    && at[2].qualifica === 'COORDINATORE EDUCATIVO / REFERENTE' && at[2].tipoAmbito === 'ORATORIO DI PROVA', JSON.stringify(at.map(a => [a.qualifica, a.tipoAmbito])));
  m = await misura(page, '.acts');
  T('Y15 dopo il salvataggio torna «✔ Salvato» grigiolino', m && m.dis && m.bg === 'rgb(229, 231, 235)');
  // pannello «Nuovo atto su piu' operatori»
  await page.evaluate(() => { bulkOpen(); }); await page.waitForTimeout(250);
  const labB = await page.evaluate(() => Array.from(document.querySelectorAll('#bulkPannello label')).map(l => l.textContent.trim()));
  T('Y16 atto in blocco: stesse etichette nuove, vecchie assenti', ['Qualifica / ruolo', 'Ambito di lavoro', 'Struttura (nome istituto / centro)', 'Compenso: orario o a corpo', 'Massimale di ore', 'Preavviso di recesso (giorni)', 'Penale per mancato preavviso €'].every(x => labB.indexOf(x) >= 0) && vecchie.every(x => labB.indexOf(x) < 0), labB.join(' | '));
  const ob = await page.evaluate(() => Array.from(document.querySelectorAll('#bulkPannello select')).filter(x => /bulkSelChange\('qualifica'/.test(x.getAttribute('onchange')))[0].options.length);
  /* seconda parte della rev 35: anche qui c'è «ALTRO…» (attesa aggiornata, non aggirata) */
  T('Y17 atto in blocco: tendina qualifica con 18 voci (+ «— scegli —» e «ALTRO…»)', ob === 20, ob);
  await page.evaluate(() => bulkClose());
  T('Y18 nessun errore di pagina', page._errori.length === 0, page._errori.join(' | '));
  await browser.close();
  /* ----- lettera Word: i segnaposto non cambiano ----- */
  { const b64 = await modello(MOD);
    const W = await apri(URL35, 'r35-w', null, { spazioireos_opoc_modello: JSON.stringify({ nome: 'modello-prova.docx', quando: 'oggi', b64 }) });
    const dd = await L.scarica(W.page, () => W.page.evaluate(() => genContratto(0, 0))); await W.page.waitForTimeout(400);
    const z = await JSZip.loadAsync(fs.readFileSync(dd.percorso)); const tx = (await z.file('word/document.xml').async('string')).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
    T('Y19 lettera: {{QUALIFICA}}, {{TIPO_AMBITO}}, {{STRUTTURA}}, {{MONTE_ORE}}, {{PREAVVISO}}, {{PENALE}} compilati, nessun {{…}} rimasto',
      /Qualifica: ADDETTO ALLE PULIZIE — ambito: SEDE SOCIETARIA — struttura: SCUOLA DI PROVA/.test(tx) && /Monte ore: 120/.test(tx) && /preavviso 15 giorni/.test(tx) && /penale 50/.test(tx) && !/\{\{/.test(tx) && new RegExp('- ' + REVF + ' - \\d\\d\\.\\d\\d\\.docx$').test(dd.nome), tx.slice(0, 260) + ' | ' + dd.nome);
    T('Y20 lettera senza errori di pagina', W.page._errori.length === 0, W.page._errori.join(' | '));
    await W.browser.close(); }
  /* ----- telefono 390px ----- */
  { const M = await apri(URL35, 'r35-m', { width: 390, height: 844 });
    let sw = await M.page.evaluate(() => document.documentElement.scrollWidth); let mc = await misura(M.page, '.cov-dx');
    T('Y21 390px copertina: niente scorrimento laterale, Salva ultimo del gruppo e dentro lo schermo', sw <= 390 && mc && mc.ultimo && mc.r <= 390, sw + ' ' + JSON.stringify(mc));
    await M.page.evaluate(() => { openS(0); markD(); render(); }); await M.page.waitForTimeout(200);
    sw = await M.page.evaluate(() => document.documentElement.scrollWidth); mc = await misura(M.page, '.acts');
    T('Y22 390px scheda: niente scorrimento laterale, Salva rosso ultimo, dentro lo schermo', sw <= 390 && mc && mc.ultimo && mc.r <= 390 && mc.bg === 'rgb(225, 6, 0)', sw + ' ' + JSON.stringify(mc));
    await M.page.evaluate(() => { A.anagOpen = true; A.attoOpen = 0; render(); }); await M.page.waitForTimeout(200);
    sw = await M.page.evaluate(() => document.documentElement.scrollWidth);
    T('Y23 390px modulo dell\'atto: niente scorrimento laterale', sw <= 390, sw);
    if (PNG) await M.page.screenshot({ path: path.join(PNG, 'col35-390-scheda.png') });
    T('Y24 390px nessun errore di pagina', M.page._errori.length === 0, M.page._errori.join(' | '));
    await M.browser.close(); }
  console.log(`\n== col-rev35: ${P} superati, ${F} falliti`);
  process.exit(F ? 1 : 0);
})();
