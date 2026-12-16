// col-rev36.cjs — rev 36 (16/12/2026, Christian: «Procedi con a)»): una graffa staccata da Word in un altro pezzo di testo
// («{{COGNOME}» + «}», «{» + «{NOME}}») si riattacca. Confronto con la rev 35 congelata (/col35/). MODELLO WORD E DATI INVENTATI.
const L = require('./col-a01-lib.cjs');
const { rec } = L;
const fs = require('fs');
const JSZip = require('/home/user/rendicontazione-usoint/collaudo/comune/.strumenti/node_modules/jszip');
const REVF = (require('fs').readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8').match(/var REV_FILE="rev(\d+)"/) || [])[1];   /* letta dal file: non invecchia */
const URL35 = process.env.COL35_URL || L.URL.replace('/col/', '/col35/');
const par = t => `<w:p><w:r><w:t xml:space="preserve">${t}</w:t></w:r></w:p>`;
async function modello(corpo) {
  const z = new JSZip();
  z.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
  z.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
  z.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${corpo.join('')}</w:body></w:document>`);
  return (await z.generateAsync({ type: 'nodebuffer' })).toString('base64');
}
const SPEZ = [par('CONTRATTO DI PROVA'),
  '<w:p><w:r><w:t xml:space="preserve">Collaboratore: {{COGNOME}</w:t></w:r><w:proofErr w:type="gramStart"/><w:r><w:rPr><w:highlight w:val="yellow"/></w:rPr><w:t>}</w:t></w:r><w:r><w:t xml:space="preserve"> {</w:t></w:r><w:r><w:rPr><w:b/></w:rPr><w:t>{NOME}}</w:t></w:r></w:p>',
  '<w:p><w:r><w:t xml:space="preserve">residente a {{LUOGO DI RESIDENZA}</w:t></w:r><w:r><w:t>}</w:t></w:r></w:p>',
  par('Firma: ({{COGNOME}})'), '<w:p><w:r><w:t>graffa sola { e chiusa sola }</w:t></w:r></w:p>',
  '<w:p><w:r><w:t>{{NOME}</w:t></w:r></w:p><w:p><w:r><w:t>}</w:t></w:r></w:p>'];
// Modello «di prima», solo con i nomi che l'app conosceva già
const VECCHIO = [par('CONTRATTO DI PROVA'), par('Collaboratore: {{COGNOME}} {{NOME}}'),
  '<w:p><w:r><w:t>CF: {{CODICE_</w:t></w:r><w:r><w:t>FISCALE}}</w:t></w:r></w:p>',
  par('residente a {{LUOGO_RESIDENZA}} in {{IND_RESIDENZA}}'),
  par('Importo: {{IMPORTO}} euro {{TIPO_COMPENSO}} - monte {{MONTE_ORE}}'), par('Dal {{DATA_AVVIO}} al {{DATA_CONCLUSIONE}} - penale {{PENALE}}'),
  par('{{CLAUSOLA_PROROGA}}'), par('Campo inesistente: {{INESISTENTE}}')];
const atto = { tipoAtto: 'INCARICO INIZIALE', qualifica: 'EDUCATORE', dataContratto: '25/08/2026', dataAvvio: '01/09/2026', dataConclusione: '30/06/2027', importoOC: '1500', corpoOrario: 'CORPO', monteOreTot: '', cadenzamento: 'MENSILE', ggPreavviso: '15', importoPenale: '', note: 'NOTA DI PROVA' };
const anagPiena = { cognome: 'ROSSI', nome: 'MARIO', luogoNascita: 'ROMA', dataNascita: '01/01/1980', sesso: 'M', cf: 'RSSMRA80A01H501U', email: 'prova@esempio.it',
  indRes: 'VIA DI PROVA 1', capRes: '20100', luogoRes: 'MILANO', indDom: 'VIA DOMICILIO 2', capDom: '20200', luogoDom: 'MONZA', atti: [atto] };
const anagCorta = { cognome: 'ROSSI', nome: 'MARIO', luogoNascita: 'ROMA', dataNascita: '01/01/1980', cf: 'RSSMRA80A01H501U', indRes: 'VIA DI PROVA 1', luogoRes: 'MILANO',
  atti: [Object.assign({}, atto, { note: '' })] };
const yr = { '2026': { default_rate: 18, services: [L.svc('S1', 18)], payments: [] } };
async function lettera(browser, url, b64, anag, id) {
  const ctx = await L.nuovoContesto(browser, { id, dati: [L.op('ROSSI MARIO', JSON.parse(JSON.stringify(yr)), { anag: JSON.parse(JSON.stringify(anag)) })],
    extra: { spazioireos_opoc_modello: JSON.stringify({ nome: 'modello-prova.docx', quando: 'oggi', b64 }) } });
  const page = await L.nuovaPagina(ctx);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456'); await page.waitForTimeout(400);
  const targa = await page.evaluate(() => (document.querySelector('.revtag') || {}).textContent || '');
  const d = await L.scarica(page, () => page.evaluate(() => genContratto(0, 0)));
  await page.waitForTimeout(500);
  const z = await JSZip.loadAsync(fs.readFileSync(d.percorso));
  const xml = await z.file('word/document.xml').async('string');
  const testo = xml.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
  const dlg = page._dialoghi.map(x => x.msg.replace(/\n+/g, ' '));
  const conferma = dlg.filter(x => /non sono compilati/.test(x))[0] || '';
  const fine = dlg.filter(x => /Lettera generata/.test(x))[0] || '';
  // contratti in blocco (PDF in zip), sullo stesso modello
  const zp = await L.scarica(page, () => page.evaluate(() => lettereBlocco()));
  await page.waitForTimeout(600);
  const zz = await JSZip.loadAsync(fs.readFileSync(zp.percorso));
  const nomi = Object.keys(zz.files); const pdf = nomi.length ? await zz.file(nomi[0]).async('nodebuffer') : Buffer.alloc(0);
  const confBlocco = page._dialoghi.map(x => x.msg.replace(/\n+/g, ' ')).filter(x => /Genero un contratto/.test(x))[0] || '';
  const errori = page._errori.slice();
  await ctx.close();
  return { targa, nome: d.nome, xml, testo, conferma, fine, pdfOk: pdf.slice(0, 4).toString() === '%PDF', confBlocco, errori };
}
(async () => {
  const browser = await L.chromium.launch();
  const bS = await modello(SPEZ), bV = await modello(VECCHIO);
  const a35 = await lettera(browser, URL35, bS, anagPiena, 'r36-a');
  const a36 = await lettera(browser, L.URL, bS, anagPiena, 'r36-b');
  rec('Z00', 'Versioni a confronto', 'rev 35 e rev ' + REVF, `${a35.targa.trim()} / ${a36.targa.trim()}`, /rev 35/.test(a35.targa) && new RegExp('rev ' + REVF + '\\b').test(a36.targa));
  rec('Z01', 'rev 35 · «{{COGNOME}» + «}» resta scritto (difetto riprodotto)', 'nella lettera «{{COGNOME}}»', a35.testo.match(/Collaboratore: [^ ]+ [^ ]+/), /\{\{COGNOME\}\}/.test(a35.testo));
  rec('Z02', 'rev 36 · chiusa staccata: «{{COGNOME}» + «}» diventa ROSSI', '«Collaboratore: ROSSI MARIO»', a36.testo.match(/Collaboratore: [^ ]+ [^ ]+/), /Collaboratore: ROSSI MARIO/.test(a36.testo));
  rec('Z03', 'rev 36 · aperta staccata e nome a parole spezzato', '«residente a MILANO»', a36.testo.match(/residente a [^ ]+/), /residente a MILANO/.test(a36.testo));
  rec('Z04', 'rev 36 · graffe sole nel testo restano come sono', '«graffa sola { e chiusa sola }»', a36.testo.match(/graffa sola.*?sola \}/), /graffa sola \{ e chiusa sola \}/.test(a36.testo));
  rec('Z05', 'rev 36 · mai a cavallo di due paragrafi', '«{{NOME}» resta alla fine del suo paragrafo, «}» nel paragrafo dopo', (a36.xml.match(/\{\{NOME\}<\/w:t><\/w:r><\/w:p><w:p><w:r><w:t>\}/) || ['non trovato'])[0], /\{\{NOME\}<\/w:t><\/w:r><\/w:p><w:p><w:r><w:t>\}/.test(a36.xml));
  const resti = (a36.xml.replace(/<\/w:p>/g, '\n').replace(/<[^>]+>/g, '').match(/\{\{[^}\n]*\}\}/g) || []);
  rec('Z06', 'rev 36 · dentro i paragrafi nessun segnaposto rimasto', 'nessuno', resti.join(' ') || 'nessuno', !resti.length);
  const v35 = await lettera(browser, URL35, bV, anagPiena, 'r36-c');
  const v36 = await lettera(browser, L.URL, bV, anagPiena, 'r36-d');
  rec('Z07', 'Modello senza graffe staccate: lettera identica alla rev 35', 'identica', v35.testo === v36.testo ? 'identica' : `35: ${v35.testo.slice(0, 120)} / 36: ${v36.testo.slice(0, 120)}`, v35.testo === v36.testo);
  rec('Z08', 'Contratti in blocco (PDF) sul modello con le graffe staccate', 'zip con un PDF valido', `pdf ${a36.pdfOk}`, a36.pdfOk);
  const err = [a36, v36].reduce((a, x) => a.concat(x.errori), []);
  rec('Z09', 'Errori di pagina sulla rev 36', '0', err.length + (err.length ? ': ' + err.join(' | ') : ''), err.length === 0);
  await browser.close();
  L.riepilogo('col-rev36');
})();
