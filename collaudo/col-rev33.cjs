// col-rev33 — i cinque Excel di Collaboratori nello standard A4 di Christian (§10.9, ExcelJS), 12/12/2026.
// Confronto con la rev 32 in /col32/: gli stessi numeri, formato nuovo (A4, una pagina in larghezza, intestazioni ripetute,
// «Pagina N di M», date gg/mm/aa, importi in € con due decimali). SOLO DATI INVENTATI.
// Uso: node col-rev33.cjs   (banco comune 8340; servono LibreOffice, pdfinfo, pdftotext, unzip; COL_PNG = cartella per le anteprime)
const L = require('./col-a01-lib.cjs');
const { rec } = L;
const fs = require('fs'), path = require('path'), cp = require('child_process');
const STR = path.join(__dirname, '../../rendicontazione-usoint/collaudo/comune/.strumenti/node_modules/');
const XLSX = require(STR + 'xlsx');
const U33 = L.URL, U32 = L.URL.replace('/col/', '/col32/');
const OUT = path.join(L.OUT, 'rev33'); fs.mkdirSync(OUT, { recursive: true });
const PNG = process.env.COL_PNG || '';
const m12 = a => { const r = [0,0,0,0,0,0,0,0,0,0,0,0]; Object.keys(a).forEach(k => r[k] = a[k]); return r; };
const atto = { tipoAtto: 'INCARICO INIZIALE', qualifica: 'EDUCATORE', tipoAmbito: 'ISTITUTO/I SCOLASTICO/I', struttura: 'SCUOLA DI PROVA', comuneIndirizzo: 'PROVOPOLI VIA FINTA 3',
  dataContratto: '01/09/2026', dataAvvio: '15/09/2026', dataConclusione: '30/06/2027', monteOreTot: '120', importoOC: '18,50', corpoOrario: 'ORARIO', cadenzamento: 'MENSILE',
  ggPreavviso: '15', importoPenale: '1.000,00', note: 'Nota di prova abbastanza lunga da andare a capo: serve a vedere che la riga in corsivo sotto l\'atto si legge per intero nella stampa.' };
const seed = [
  L.op('ALFA PROVA', { '2026': { default_rate: 20, services: [L.svc('PROGETTO A', 20, m12({ 0: 10, 2: 12.5, 5: 8 }))],
    payments: [{ date: '15/03/2026', hours: 10, rate: 20 }, { date: '20/06/2026', hours: 5, rate: 20, rimborso: true, attrib: 'PROGETTO A' }] } }),
  L.op('BETA PROVA', { '2025': { default_rate: 22.99, services: [L.svc('PROGETTO B', 22.99, m12({ 9: 6, 10: 7.5 }))], payments: [] },
    '2026': { default_rate: 22.99, services: [L.svc('PROGETTO B', 22.99, m12({ 0: 10 }))], payments: [{ date: '05/02/2026', hours: 30, rate: 22.99 }] } }),
  L.op('GAMMA PROVA', { '2026': { default_rate: 18.5, services: [L.svc('PROGETTO C', 18.5, m12({ 8: 20, 9: 22, 10: 18.75 }))],
    payments: [{ date: '30/10/2026', hours: 42, rate: 18.5 }, { date: '', hours: 2, rate: 18.5 }] } },
    { anag: { cognome: 'GAMMA', nome: 'PROVA', luogoNascita: 'PROVOPOLI', dataNascita: '02/03/1990', sesso: 'F', cf: 'GMMPRV90C42Z999X', email: 'gamma.prova@esempio.it',
      indRes: 'VIA ROMA 1', capRes: '20100', luogoRes: 'PROVOPOLI', atti: [atto, { tipoAtto: 'PROROGA', qualifica: 'EDUCATORE', dataContratto: '01/07/2027', importoOC: '19' }] } }),
  L.op('DELTA PROVA', { '2026': { default_rate: 18, services: [L.svc('PROGETTO A', 18, m12({ 3: 4 }))], payments: [] } }, { anag: { cognome: 'DELTINI', nome: 'PROVA' } }),
];
const EXP = [
  ['anno', () => exportYear('2026')],
  ['perdata', () => exportByDate('01/01/2026', '31/12/2026')],
  ['credito', () => exportCreditoProgetto()],
  ['anag', () => exportAnagExcel()],
  ['mensile', () => exportMensile()],
];
async function giro(browser, url, tag) {
  process.env.COL_URL = url;
  const ctx = await L.nuovoContesto(browser, { id: 'rev33-' + tag, dati: seed });
  const page = await L.nuovaPagina(ctx);
  await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(300); await L.sblocca(page, '123456');
  const f = {};
  for (const [k, fn] of EXP) {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.evaluate(fn)]);
    const p = path.join(OUT, tag + ' - ' + dl.suggestedFilename()); await dl.saveAs(p); f[k] = { p, nome: dl.suggestedFilename() };
    await page.waitForTimeout(300);
  }
  const toast = await page.evaluate(() => (document.getElementById('toast') || {}).textContent || '');
  const errori = page._errori.slice(); await ctx.close();
  return { f, errori, toast };
}
const round2 = v => Math.round(v * 100) / 100;
function numeri(file, escludi) {   // tutti i numeri diversi da zero dei fogli (le date vere escluse)
  const wb = XLSX.readFile(file, { cellDates: true }); const out = [];
  wb.SheetNames.forEach(sn => { XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1 }).forEach(r => r.forEach(v => { if (typeof v === 'number' && v !== 0 && !(escludi && escludi(v))) out.push(round2(v)); })); });
  return out.sort((a, b) => a - b);
}
function pdf(file) {
  const dir = path.join(OUT, 'pdf'); fs.mkdirSync(dir, { recursive: true });
  cp.execSync(`soffice --headless --convert-to pdf --outdir "${dir}" "${file}"`, { stdio: 'ignore' });
  const f = path.join(dir, path.basename(file).replace(/\.xlsx$/, '.pdf'));
  const info = cp.execSync(`pdfinfo "${f}"`).toString();
  return { pagine: +(info.match(/Pages:\s+(\d+)/) || [0, 0])[1], formato: (info.match(/Page size:\s+([^\n]+)/) || ['', ''])[1], txt: cp.execSync(`pdftotext -layout "${f}" -`).toString(), f };
}
const xml = (file, part) => { try { return cp.execSync(`unzip -p "${file}" ${part}`).toString(); } catch (e) { return ''; } };
(async () => {
  const browser = await L.chromium.launch();
  const r32 = await giro(browser, U32, 'r32');
  const r33 = await giro(browser, U33, 'r33');
  rec('T00', 'rev 32 e rev 33 producono i cinque Excel', '5 + 5 file', Object.keys(r32.f).length + ' + ' + Object.keys(r33.f).length, Object.keys(r32.f).length === 5 && Object.keys(r33.f).length === 5);
  const RVF = (fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').match(/REV_FILE="(rev\d+)"/) || [])[1];   /* rev 34: la revisione si legge dal file (attesa aggiornata, non aggirata) */
  const targa = r33.f.anno.nome.indexOf(RVF) >= 0 && r33.f.mensile.nome.indexOf('- ' + RVF + ' -') >= 0;
  rec('T01', 'Nomi dei file: «… - ggmmmaa - ' + RVF + ' - HH.MM.xlsx»', RVF + ' nel nome', Object.values(r33.f).map(x => x.nome).join(' · '), targa && Object.values(r33.f).every(x => new RegExp('^Spazio Ireos .+ - \\d\\d[a-z]{3}\\d\\d - ' + RVF + ' - \\d\\d\\.\\d\\d\\.xlsx$').test(x.nome)));
  // 1 · stessi numeri della rev 32 (le date ora sono date vere e si escludono; anagrafiche a parte)
  for (const k of ['anno', 'perdata', 'credito', 'mensile']) {
    const a = numeri(r32.f[k].p), b = numeri(r33.f[k].p);
    const extra = b.slice(); const manca = [];
    a.forEach(v => { const i = extra.indexOf(v); if (i >= 0) extra.splice(i, 1); else manca.push(v); });
    rec('N-' + k, `${k}: tutti i numeri della rev 32 ci sono ancora`, 'nessun numero mancante', `rev32 ${a.length} numeri · rev33 ${b.length} · mancanti ${JSON.stringify(manca)} · in più ${JSON.stringify(extra.slice(0, 12))}`, manca.length === 0);
  }
  // fogli
  const sn = f => XLSX.readFile(f).SheetNames.join(',');
  rec('S01', 'Excel dell\'anno: Riepilogo (ore per mese), Compensi, Liquidazioni, Certificazioni', 'Riepilogo 2026,Compensi 2026,Liquidazioni 2026,Certificazioni 2026', sn(r33.f.anno.p), sn(r33.f.anno.p) === 'Riepilogo 2026,Compensi 2026,Liquidazioni 2026,Certificazioni 2026');
  rec('S02', 'Riepilogo anagrafiche in due fogli', 'Dati personali,Atti contrattuali', sn(r33.f.anag.p), sn(r33.f.anag.p) === 'Dati personali,Atti contrattuali');
  // valori puntuali
  const wbY = XLSX.readFile(r33.f.anno.p, { cellDates: true });
  const liq = XLSX.utils.sheet_to_json(wbY.Sheets['Liquidazioni 2026'], { header: 1 });
  const rA = liq.find(r => r[1] === 'ALFA PROVA' && r[2] instanceof Date);
  const d0 = rA && rA[2]; const dTxt = d0 ? `${d0.getUTCDate()}/${d0.getUTCMonth() + 1}/${d0.getUTCFullYear()}` : 'assente';
  rec('D01', 'Data di pagamento: data vera (15/03/2026), non testo', '15/3/2026', dTxt, dTxt === '15/3/2026');
  const sheetXml = xml(r33.f.anno.p, 'xl/worksheets/sheet3.xml'), stili = xml(r33.f.anno.p, 'xl/styles.xml');
  rec('D02', 'Formato delle date gg/mm/aa e degli importi € con due decimali', 'dd/mm/yy · € #,##0.00', (/dd\/mm\/yy/.test(stili) ? 'dd/mm/yy' : '—') + ' · ' + (/€ #,##0\.00/.test(stili) ? '€ #,##0.00' : '—'), /dd\/mm\/yy/.test(stili) && /€ #,##0\.00/.test(stili));
  const sald = liq.find(r => r[1] === 'BETA PROVA - SALDO');
  rec('D03', 'Liquidazioni: riga «NOME - SALDO» con lordo, ritenuta e netto', 'BETA: 689,70 · 137,94 · 551,76', sald ? sald.slice(5, 8).join(' · ') : 'assente', sald && sald[5] === 689.7 && sald[6] === 137.94 && sald[7] === 551.76);
  const rie = XLSX.utils.sheet_to_json(wbY.Sheets['Riepilogo 2026'], { header: 1 });
  const rRA = rie.find(r => r[1] === 'ALFA PROVA');
  rec('D04', 'Riepilogo: i mesi senza ore sono celle vuote, gli altri hanno le ore', 'Gen 10 · Feb vuoto · Mar 12,5', rRA ? `Gen ${rRA[4]} · Feb ${rRA[5] === undefined ? 'vuoto' : rRA[5]} · Mar ${rRA[6]}` : 'assente', rRA && rRA[4] === 10 && rRA[5] === undefined && rRA[6] === 12.5);
  const wbA = XLSX.readFile(r33.f.anag.p, { cellDates: true });
  const at = XLSX.utils.sheet_to_json(wbA.Sheets['Atti contrattuali'], { header: 1 });
  const rG = at.find(r => r[0] === 'GAMMA PROVA' && r[1] === 1);
  rec('D05', 'Atti: importo «18,50» diventa il numero 18,5 (€), date vere, luogo di lavoro in una colonna', '18.5 · data · ISTITUTO… · SCUOLA… · PROVOPOLI…', rG ? `${rG[10]} · ${rG[5] instanceof Date ? 'data' : rG[5]} · ${rG[4]}` : 'assente',
    rG && rG[10] === 18.5 && rG[5] instanceof Date && /ISTITUTO.*SCUOLA DI PROVA.*PROVOPOLI VIA FINTA 3/.test(rG[4]));
  const nota = at.find(r => typeof r[2] === 'string' && /^Cadenzamento pagamento: MENSILE/.test(r[2]));
  /* rev 35: etichette nuove «Preavviso di recesso (giorni)» e «Penale per mancato preavviso» (attesa aggiornata, non aggirata) */
  rec('D06', 'Atti: sotto l\'atto la riga con cadenzamento, preavviso, penale e note', 'Cadenzamento … · Preavviso di recesso (giorni): 15 · Penale per mancato preavviso: € 1.000,00 · Note: …', nota ? nota[2].slice(0, 120) : 'assente', nota && /Preavviso di recesso \(giorni\): 15/.test(nota[2]) && /Penale per mancato preavviso: € 1\.000,00/.test(nota[2]) && /Note: Nota di prova/.test(nota[2]));
  const dp = XLSX.utils.sheet_to_json(wbA.Sheets['Dati personali'], { header: 1 });
  const rD = dp.find(r => typeof r[0] === 'string' && /^DELTA PROVA/.test(r[0]));
  rec('D07', 'Dati personali: nome dell\'anagrafica diverso dal nome della scheda → detto nella cella', 'DELTA PROVA (anagrafica: DELTINI PROVA)', rD ? rD[0].replace(/\n/, ' ') : 'assente', rD && /\(anagrafica: DELTINI PROVA\)/.test(rD[0]));
  const rGp = dp.find(r => r[0] === 'GAMMA PROVA');
  rec('D08', 'Dati personali: CF, nascita (data vera), residenza in una colonna', 'GMMPRV90C42Z999X · data · VIA ROMA 1 · 20100 PROVOPOLI', rGp ? `${rGp[4]} · ${rGp[2] instanceof Date ? 'data' : rGp[2]} · ${rGp[6]}` : 'assente', rGp && rGp[4] === 'GMMPRV90C42Z999X' && rGp[2] instanceof Date && rGp[6] === 'VIA ROMA 1 · 20100 PROVOPOLI');
  // 2 · impostazioni di stampa e autore
  let impOk = true, dett = [];
  for (const k of Object.keys(r33.f)) {
    const f = r33.f[k].p; const ws = xml(f, 'xl/worksheets/sheet1.xml'), wbx = xml(f, 'xl/workbook.xml'), core = xml(f, 'docProps/core.xml');
    const ok = /paperSize="9"/.test(ws) && /fitToWidth="1"/.test(ws) && /fitToHeight="0"/.test(ws) && /fitToPage="1"/.test(ws) && /horizontalCentered="1"/.test(ws) && /Pagina &amp;P di &amp;N/.test(ws) && /_xlnm\.Print_Titles/.test(wbx) && /<dc:creator>Christian<\/dc:creator>/.test(core);
    dett.push(k + (ok ? ' ✓' : ' ✗')); impOk = impOk && ok;
  }
  rec('P01', 'A4, una pagina in larghezza, centrato, intestazioni ripetute, «Pagina N di M», autore Christian (tutti e cinque)', '5 ✓', dett.join(' · '), impOk);
  rec('P02', 'rev 32: nessuna impostazione di stampa (com\'era)', 'niente pageSetup', /paperSize/.test(xml(r32.f.anno.p, 'xl/worksheets/sheet1.xml')) ? 'c\'è' : 'niente', !/paperSize/.test(xml(r32.f.anno.p, 'xl/worksheets/sheet1.xml')));
  // 3 · PDF: A4, colonne intere
  const P = {}; for (const k of Object.keys(r33.f)) P[k] = pdf(r33.f[k].p);
  const a4 = Object.keys(P).every(k => /(595\.\d* x 841\.\d*|841\.\d* x 595\.\d*) pts \(A4\)/.test(P[k].formato));
  rec('P03', 'PDF di tutti e cinque: formato A4', 'A4', Object.keys(P).map(k => `${k} ${P[k].pagine}p ${P[k].formato.replace(/ pts.*/, '')}`).join(' · '), a4);
  const ultimaCol = { anno: 'Imp.Residuo', perdata: 'Attribuzione', credito: 'Netto euro', anag: 'Compenso',   /* rev 35: «Corpo o orario» diventa «Compenso: orario o a corpo» (attesa aggiornata, non aggirata) */ mensile: 'N. liquidazioni' };
  const colOk = Object.keys(ultimaCol).every(k => P[k].txt.includes(ultimaCol[k]));
  rec('P04', 'PDF: l\'ultima colonna di ogni report c\'è (niente colonne tagliate)', Object.values(ultimaCol).join(' · '), Object.keys(ultimaCol).map(k => k + (P[k].txt.includes(ultimaCol[k]) ? ' ✓' : ' ✗')).join(' · '), colOk);
  rec('P05', 'PDF: «Dati al gg/mm/aa» e «Pagina 1 di N»', 'Dati al 12/12/26 · Pagina 1 di', (P.anno.txt.match(/Dati al \d\d\/\d\d\/\d\d/) || ['—'])[0] + ' · ' + (P.anno.txt.match(/Pagina 1 di \d+/) || ['—'])[0], /Dati al \d\d\/\d\d\/\d\d/.test(P.anno.txt) && /Pagina 1 di \d+/.test(P.anno.txt));
  rec('P06', 'PDF del Riepilogo mensile: «Senza data», totali per anno e TOTALE GENERALE', 'Senza data · Totale 2026 · TOTALE GENERALE', ['Senza data', 'Totale 2026', 'TOTALE GENERALE'].map(s => P.mensile.txt.includes(s) ? s : '✗').join(' · '), ['Senza data', 'Totale 2026', 'TOTALE GENERALE'].every(s => P.mensile.txt.includes(s)));
  // 4 · avvisi ed errori
  rec('E01', 'Nessun errore di pagina', '0 · 0', r32.errori.length + ' · ' + r33.errori.length, r33.errori.length === 0);
  if (PNG) { fs.mkdirSync(PNG, { recursive: true });
    for (const k of ['anno', 'anag', 'credito']) { cp.execSync(`pdftoppm -png -r 70 -f 1 -l 2 "${P[k].f}" "${path.join(PNG, 'rev33-' + k)}"`); } }
  await browser.close();
  L.riepilogo('col-rev33');
  process.exit(L.esiti.some(e => e.stato === 'FALLITO') ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
