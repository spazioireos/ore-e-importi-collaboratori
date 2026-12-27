# Collaudo

Qui vanno gli script di prova di quest'app e quello che serve a ricostruire il banco (stesso schema di
`ore-mensili-dipendenti/collaudo/`): il contenitore in cui lavora Claude può essere ricreato in qualunque
momento e resta solo quello che è su GitHub.

**Solo dati INVENTATI**: il repository è pubblico. I dati veri stanno nella cartella privata di Google Drive «Dati collaudo Spazio Ireos».

Gli script delle revisioni precedenti sono andati persi con il contenitore il 15-19/11/2026: vanno
ricostruiti qui la prossima volta che si tocca quest'app.

## Script del collaudo di Livello A del 19/11/2026 (rev 20)

Girano sul banco comune con finta Firebase (`rendicontazione-usoint/collaudo/comune`, porta 8340); lanciarli da
questa cartella, con `COL_OUT` per la cartella dei file scaricati. `col-a01-lib.cjs` è la libreria comune.

| script | esito sulla rev 20 |
|---|---|
| `col-a01-base.cjs` | 46/47 + 1 parziale |
| `col-a01-calc.cjs` | 26/35 (i falliti sono difetti preesistenti segnalati a Christian) |
| `col-a01-dati.cjs` | 27/28 + 1 non verificato |
| `col-a01-import2.cjs` | 2/4 |
| `col-a01-ts.cjs` | 20/23 |
| `col-a01-graf.cjs` | 46/47 |
| `col-a01-contr.cjs` | 13/15 (modello Word inventato) |
| `col-a01-limiti.cjs` | 7/7 |

## Rev 21 (19/11/2026)

`col-rev21.cjs` prova le sei correzioni della rev 21 con il confronto diretto sulla rev 20 congelata (localizzata
nel banco in `col20/`, oppure `COL20_URL`); `COL_PNG` salva le anteprime. Esito: **53 superati + 1 informativo, 0
falliti**. Batteria `col-a01-*` sulla rev 21: base 46/47 + 1 parziale · calc 31/35 · dati 27/28 + 1 non verificato ·
import2 **4/4** · ts **22/23** · graf 46/47 · contr **14/15** · limiti 7/7. Aggiornate (non aggirate) le attese di
`C03` (targhetta letta dal file) e `K07` (data impossibile ora rifiutata).

## Rev 22 (19/11/2026, in anteprima)

`col-rev22.cjs` prova la selezione di tutto il contenuto all'ingresso nelle caselle numeriche della scheda, con il
confronto diretto sulla rev 21 (`COL21_URL`, predefinito `/col21/` nella stessa origine); `COL_PNG` salva
`cella-selezionata.png`. Esito: **25/25** (con T21: primo tasto prima della selezione rinviata). Batteria sulla rev 22, identica alla rev 21: base 46/47 + 1 parziale ·
calc 31/35 · dati 27/28 + 1 non verificato · import2 4/4 · ts 22/23 · graf 46/47 · contr 14/15 · limiti 7/7 ·
`col-rev21.cjs` 53 + 1 informativo, 0 falliti.

## Rev 25 (23/11/2026, sul ramo di lavoro)

`col-rev25.cjs`: la lettura caduta dei «TS» non va più in giro infinito (riprova dopo 60 s) e i suggerimenti si
rileggono dopo 5 minuti, ridisegnando solo se cambiati e mai con il cursore in una casella. Confronto con la rev 24 congelata
(`/col24/`, oppure `COL24_URL`: si fa con `localizza.py` su `git show <commit rev 24>:index.html`). Esito **25/25**. Batteria sulla
rev 25: base 47/47 · calc 35/35 · dati 27/28 + 1 non verificato · import2 4/4 · ts 23/23 · graf 47/47 · contr 15/15 · limiti 7/7 ·
rev21 53 + 1 informativo · rev22 25/25 · rev25 25/25 (targhetta ora letta dal file).

## Rev 26 (25/11/2026)

`col-rev26.cjs` prova i segnaposto scritti a parole ({{LUOGO DI RESIDENZA}}, anche spezzato da Word) e i sette segnaposto nuovi, con un
modello Word inventato, e il confronto diretto con la rev 25 (`COL25_URL`, predefinito `/col25/`). Esito: **15/15**. Batteria sulla rev 26:
contr 15/15 · base 47/47 · calc 35/35 · dati 27/28 + 1 non verificato · import2 4/4 · ts 23/23 · graf 47/47 · limiti 7/7 · rev21 53 + 1
informativo · rev22 25/25 · rev25 25/25 (targhetta ora letta dal file).

## Rev 27 (27/11/2026, su `main` dal 27/11/2026)

`col-rev27.cjs` prova la chiusura a mano di un servizio («al ‹mese›»), con il confronto diretto sulla rev 26 (`COL26_URL`, predefinito
`/col26/`); `COL_PNG` salva le anteprime. Esito: **19/19**. Batteria sulla rev 27 identica alla rev 26; in `col-rev26.cjs` la revisione
attesa (targhetta e nome del file) ora si legge dal file dell'app.

- `col-rev28.cjs` (rev 28, 29/11/2026): TS con account e riga light della stessa persona (vale l'account se ha ore, altrimenti la riga light),
  righe light di due materie ancora sommate, avviso del riquadro «viene da» con una rettifica scritta a mano e nessun avviso nel caso sano.
  Confronto con la rev 27 in `/col27/` (`COL27_URL`). **10/0**. `col-rev21.cjs` C03 aggiornato alla regola nuova.

- `col-rev30.cjs` (rev 30, 05/12/2026): backup su Google Drive nella cartella «Gestionale Spazio Ireos», con un finto Google Drive servito dallo script
  (regole del permesso `drive.file`): cartella creata, file nato dentro, file vecchio della radice spostato, secondo accesso senza doppioni, due file
  con lo stesso nome, cartella fatta a mano, cartella non creabile; «Recupera da Google Drive» corretto (pacchetto opoc-3, formato vecchio, file rotto,
  nessun backup). Confronto con la rev 29 in `/col29/`. `COL_PNG` salva le anteprime. **22/0**.

## Collaudo integrato del 10/12/2026 (rev 31)

Banco comune 8340: `col-a01-base` 47 · `calc` 35 · `contr` 15 · `dati` 27 + 1 non verificato (Google Drive) · `graf` 47 · `import2` 4 · `limiti` 7 ·
`ts` 23 · `col-rev21` 53 + 1 informativo · `rev22` 25 · `rev25` 25 · `rev26` 15 · `rev27` 19 · `rev28` 10 · `rev29` 18 · `rev30` 22 → **392/0**.
La rev 31 è provata da `rendicontazione-usoint/collaudo/interconnessioni/ic-04-b12-da-creare.cjs` 25/0. Dati veri (backup del 04/12, solo nello
scratchpad): 151 anni, 344 liquidazioni, 0 differenze fra app e ricalcolo.

## Rev 32 (11/12/2026, su `main` dall'11/12/2026)

`col-rev32.cjs`: con Fogli ore collegato, l'avviso «⚠ Fogli ore: nessun operatore con il nome …» sulla riga «ORE EFFETTUATE» quando nessun account o
riga light ha lo stesso nome; nessun avviso da scollegato, con la lettura caduta, per gli omonimi, per chi ha un account senza ore, per accento diverso.
Confronto con la rev 31 in `/col31/` (si costruisce con `localizza.py` su `git show origin/main:index.html`), 1280 e 390px. **17/0**. Batteria sulla rev 32:
base 47/47 · calc 35/35 · dati 27/28 + 1 non verificato · import2 4/4 · ts 23/23 · graf 47/47 · contr 15/15 · limiti 7/7 · rev21 53 + 1 informativo ·
rev22 25/25 · rev25 25/25 · rev26 15/15 · rev27 19/19 · rev28 10/10 · rev29 18/18 · rev30 22/22.

## Rev 33 (12/12/2026, sul ramo, in attesa del «Nu\*»)

`col-rev33.cjs`: i cinque Excel nello standard A4 (ExcelJS). Confronto con la rev 32 in `/col32/` (`localizza.py` su `git show origin/main:index.html`):
tutti i numeri della rev 32 in ogni report, fogli nuovi («Compensi 2026», «Dati personali», «Atti contrattuali»), date vere gg/mm/aa, € con due
decimali, impostazioni di stampa (A4, una pagina in larghezza, intestazioni ripetute, «Pagina N di M», autore), PDF con LibreOffice. Servono
LibreOffice, pdfinfo, pdftotext, unzip; `COL_PNG` salva le prime pagine. **23/0**. Batteria sulla rev 33 a zero falliti (attese aggiornate in
`col-a01-calc` R07 e `col-rev21` A13/B04).

## rev 34 (13/12/2026) — audit del sistema contrattuale

- `col-rev34.cjs` (banco comune 8340, confronto con la rev 33 in `/col33/`): proroga tacita e monte ore del periodo prorogato (P1/M1), atto in vigore e
  «PROSSIMO» (P2/M2), lettere in blocco ancora sull'atto più recente, tariffa diversa dall'importo dell'atto (M6), avvisi a 12,5px (M10). **20/0**.
- Batteria sulla rev 34 a zero falliti: base 47 · calc 35 · contr 15 · dati 27 + 1 non verificato · graf 47 · import2 4 · limiti 7 · ts 23 · rev21 53 + 1 informativo ·
  rev22 25 · rev25 25 · rev26 15 · rev27 19 · rev28 10 · rev29 18 · rev30 22 · rev32 17 · rev33 23 (T01: la revisione si legge dal file, attesa aggiornata, non aggirata).

## rev 35 (16/12/2026, sul ramo) — pulsante «✔ Salva», etichette dell'atto e tendine comuni

- `col-rev35.cjs` (banco comune 8340, confronto con la rev 34 in `/col34/`, che si costruisce con `localizza.py` su `git show c082a86:index.html`): «✔ Salva»
  rosso `#e10600` con scritta `#ffe600` e «✔ Salvato» grigiolino `#e5e7eb`/`#9ca3af` (colori misurati con getComputedStyle), ultimo a destra in testata
  (dopo «Elimina») e nel gruppo DATI, a 1280 e 390px senza scorrimento laterale; etichette nuove dell'atto (scheda e «Nuovo atto su più operatori»), tendine
  di qualifica (18) e ambito (7) esatte, valore di prima e valore «ALTRO…» salvati col ✔ Salva, lettera Word inventata coi segnaposto compilati. `COL_PNG` salva
  le anteprime. **25/0**.
- Le copie congelate delle revisioni precedenti (`/col20/`, `/col21/`, `/col24/` … `/col33/`) mancavano dal banco: rifatte con `localizza.py` sui commit della
  storia (rev 20 `2062389`, 21 `3f82892`, 24 `df8b191`, 25 `275ef7e`, 26 `218363d`, 27 `2c07fae`, 28 `ee1c84d`, 29 `14fcf55`, 31 `7dc1bf3`, 32 `b3d5ac6`, 33 `482f3f3`).
- Batteria sulla rev 35 a zero falliti: base 47 · calc 35 · contr 15 · dati 27 + 1 non verificato · graf 47 · import2 4 · limiti 7 · ts 23 · rev21 53 + 1 informativo ·
  rev22 25 · rev25 25 · rev26 15 · rev27 19 · rev28 10 · rev29 18 · rev30 22 · rev32 17 · rev33 23 · rev34 20 · rev35 25. Attese aggiornate, non aggirate:
  `col-rev33` D06 (riga in corsivo con «Preavviso di recesso (giorni)» e «Penale per mancato preavviso») e P04 (ultima colonna dell'Excel degli atti «Compenso…»),
  `col-rev34` X01 (revisione letta dal file).
- `col-rev35b.cjs` (rev 35, seconda parte: «Tutti i Salva», «Stesse etichette ovunque»): inventario dei pulsanti di salvataggio in copertina, scheda,
  riepilogo anagrafiche e nelle nove finestre (solo il ✔ Salva principale, con l'aspetto comune; nessun «Salva» dentro le finestre); «ALTRO…» nel
  «Nuovo atto su più operatori» (testo nella bozza, riaperto si vede, atto creato e salvato col ✔ Salva); etichette del riepilogo anagrafiche e
  «Massimale di ore del periodo prorogato»; 390px. **15/0**. Attese aggiornate, non aggirate: `col-rev34` X08 (l'etichetta del periodo prorogato), `col-rev35` Y17 (20 opzioni con «ALTRO…»). Batteria sulla rev 35 completa a zero falliti (stessi numeri di sopra, col-rev35 25 e col-rev35b 15).

## Rev 36 (16/12/2026, sul ramo di lavoro)
- `col-rev36.cjs` (banco comune 8340, confronto con la rev 35 in `/col35/`, costruita con `localizza.py` su `git show 3a3a67d:index.html`): graffe
  staccate da Word (graffa di chiusura o di apertura staccata dal resto del segnaposto, anche nel nome con gli spazi) riattaccate; la rev 35 le lasciava scritte; graffe sole e una «}»
  nel paragrafo dopo lasciate come sono; modello senza graffe staccate: lettera identica alla rev 35; PDF in blocco; 0 errori. Modello INVENTATO. **10/0**.
  Batteria: `col-rev26` 15 · `col-rev34` 20 · `col-rev35` 25 · `col-rev35b` 15 · `col-a01-contr` 15 · `col-a01-base` 47, zero falliti. Attese aggiornate,
  non aggirate: `col-rev35` Y01 e Y19 (la revisione si legge dal file).

## Rev 37 (16/12/2026, su `main` dal 16/12/2026: «Porta»)
- `col-rev37.cjs` (banco comune 8340, confronto con la rev 36 in `/col36/`, costruita con `localizza.py` su `git show 76ad9be:index.html`): titoli
  «DATI PERSONALI» e «ATTI CONTRATTUALI» su fascia ambra (colori, 15px, 800, angoli), testi della pagina identici alla rev 36, ✔ Salva che salva ancora,
  1280 e 390px senza scorrimento laterale, 0 errori. **13/0**. `COL_PNG` salva le immagini dell'anagrafica.
  Batteria: `col-a01-base` 47 · `col-a01-graf` 47 · `col-a01-contr` 15 · `col-a01-dati` 27 + 1 non verificato · `col-a01-limiti` 7 · `col-rev29` 18 ·
  `col-rev34` 20 · `col-rev35` 25 · `col-rev35b` 15 · `col-rev36` 10, zero falliti.

## Rev 38 (17/12/2026, sul ramo di lavoro)
- `col-rev38.cjs` (banco comune 8340, confronto con la rev 37 in `/col37/`, costruita con `localizza.py` su `git show 1e81e09:index.html`): «✔ Salva» nella
  riga del titolo del riquadro DATI in copertina; nelle cinque finestre che creano/salvano (Nuovo operatore, Aggiungi anno, Riga servizio in blocco, Allinea
  nomi, Atto in blocco) il pulsante d'azione in alto a destra, rosso (grigiolino e disabilitato con 0 selezionati), fermo in cima scorrendo la finestra;
  «Annulla» in fondo, morello con scritta gialla, che chiude senza cambiare i dati; ogni pulsante fa ancora il suo lavoro; 390px; 0 errori. **52/0**.
  `COL_PNG` salva le anteprime (a densità 2: `nuovoContesto` accetta ora `dsf`, di serie 1).
  Batteria: `col-a01-base` 47 · `calc` 35 · `contr` 15 · `dati` 27 + 1 non verificato · `graf` 47 · `import2` 4 · `limiti` 7 · `ts` 23 · `col-rev35` 25 ·
  `col-rev35b` 15 · `col-rev36` 10 · `col-rev37` 13, zero falliti. Attesa aggiornata, non aggirata: `col-a01-base` C01/C02 (il titolo DATI sta in una riga
  con il ✔ Salva: si contano i pulsanti di tutto il gruppo, sempre 18).

## Rev 41 (21/12/2026, su `main` dal 21/12/2026: «Nu\*» sull'anteprima)
- `col-rev41.cjs` (banco comune 8340, confronto con la rev 40 in `/col40/`, costruita con `localizza.py` su `git show 473b073:index.html`): «✔ Salva» ultimo in alto
  a destra della testata in copertina (prima nel riquadro DATI) e nella scheda (prima a 150px dal bordo); «☁ Collega Drive» accanto al Salva, a sinistra, senza
  pastiglie doppie, e fissa come prima nel Riepilogo anagrafiche; stessi pulsanti e stessa larghezza della rev 40; la casella del servizio propone i nomi del
  Listino e di tutte le schede senza doppioni; il nome scelto non cambia la tariffa e si salva solo col ✔ Salva; 390px; 0 errori. **18/0**.
  Batteria sulla rev 41 a zero falliti: `col-a01-base` 47 · `calc` 35 · `contr` 15 · `dati` 27 + 1 non verificato · `graf` 47 · `import2` 4 · `limiti` 7 · `ts` 23 ·
  `col-rev21` 53 + 1 informativo · `rev22` 25 · `rev25` 25 · `rev26` 15 · `rev27` 19 · `rev28` 10 · `rev29` 18 · `rev30` 22 · `rev32` 17 · `rev33` 23 · `rev34` 20 · `rev35` 25 ·
  `rev35b` 15 · `rev36` 10 · `rev37` 13 · `rev38` 52 · `rev39` 24 · `rev40` 25 · `rev41` 18. Attese aggiornate, non aggirate (il Salva della copertina sta nella testata,
  la pastiglia del Drive accanto): `col-a01-base` C02, `col-rev30` Z06, `col-rev35` Y02-Y04 e Y21, `col-rev35b` B09, `col-rev37` Y06, `col-rev38` Z02, Z03, Z23, Z40;
  `col-rev40` I01 (data della targhetta letta com'è).

## Rev 39 (18/12/2026, su `main` dal 18/12/2026: «Nu\*» sull'anteprima)
- `col-rev42.cjs` (banco comune 8340, confronto con la rev 41 in `/col41/`, costruita con `localizza.py` su `git show d75354b:index.html`): libreria comune v1, registro degli errori; stessa pagina e stessi pulsanti, errore di pagina, memoria piena, letture cadute, niente dati delle persone, senza libreria si apre e salva, 390px. **17/0** il 23/12/2026.
- `col-rev40.cjs` (banco comune 8340, confronto con la rev 39 in `/col39/`, costruita con `localizza.py` su `origin/main` della rev 39): icone colorate sui
  pulsanti tortora fuori dalle tabelle (copertina, scheda, report, nuovo operatore): stessi pulsanti salvo le icone, stessi colori e `data-col`, cambiano solo i tortora,
  larghezza identica, nessuna icona doppia dopo `render()`, «⬇️ Backup» scarica ancora, 390px, 0 errori. **25/0**.
- `col-rev39.cjs` (banco comune 8340, confronto con la rev 38 in `/col38/`, costruita con `localizza.py` su `git show 4cd2dac:index.html`): colori dei pulsanti
  come le altre app (Excel verde RAL 6037, Word/contratti blu RAL 5005, cancellare rosso #960018, ogni «Annulla» morello con scritta gialla, gli altri tortora con
  scritta morello); scritte dei pulsanti e larghezza della pagina identiche alla rev 38 in copertina e nella scheda; ✔ Salva, ▲ ▼, «Data singola / Intervallo», Crea
  e l'«Annulla» già morello delle finestre esattamente come prima (bordo compreso); «Annulla» del Report per data e «Annulla rettifica» ora morello; Elimina e
  Annulla rettifica chiedono ancora conferma; «⬇ 2026» scarica ancora; contrasti; 390px; 0 errori. **24/0**. `COL_PNG` salva le anteprime.
  Batteria: `col-a01-base` 47 · `calc` 35 · `contr` 15 · `dati` 27 + 1 non verificato · `graf` 47 · `import2` 4 · `limiti` 7 · `ts` 23 · `col-rev21` 53 + 1
  informativo · `rev22` 25 · `rev25` 25 · `rev26` 15 · `rev27` 19 · `rev28` 10 · `rev29` 18 · `rev30` 22 · `rev32` 17 · `rev33` 23 · `rev34` 20 · `rev35` 25 ·
  `rev35b` 15 · `rev36` 10 · `rev37` 13 · `rev38` 52, zero falliti. Nessuna attesa da aggiornare.

## rev 43 (24/12/2026, sul ramo): riquadro unico degli avvisi in copertina
`col-rev43.cjs` **17/0** (serve la copia della rev 42 in `comune/.banco/col42`). `col-rev42.cjs` aggiornato (data della targhetta dal file, riquadro nascosto prima del confronto).
Batteria `col-a01-*`, `col-rev21`…`col-rev42` a zero falliti; `ic-01-b4`, `ic-04-b12`, `ic-01-b7` superati.

## rev 44 (24/12/2026, sul ramo): «TS» dall'account collegato in Anagrafiche
`col-rev44.cjs` **12/0** (serve la copia della rev 43 in `comune/.banco/col43`). `col-rev43` S03: la targhetta della rev 44 entra nel filtro del confronto.

## rev 45 (26/12/2026, su `main`): schede create da sole da Anagrafiche
`col-rev45.cjs` **9/0** (serve la copia della rev 44 in `comune/.banco/col44`). Batteria a zero falliti: `col-a01-base` 47 · `calc` 35 · `dati` 27 + 1 non verificato · `graf` 47 · `col-rev41` 18 · `rev42` 17 · `rev43` 17 · `rev44` 12.

## rev 46 (26/12/2026, su `main`): registro delle modifiche nel browser (Fase 2, passo 2c)
- `col-rev46.cjs` **18/0** (confronto con la rev 45 in `/col45/`: righe dopo ✔ Salva, nessuna riga senza modifiche, nuovo/eliminato/listino, backup con `registro`, unione al ripristino, memoria piena, tetto di 1 MB, senza libreria, testo e larghezza identici a 1280 e 390px).
- Batteria a zero falliti: `col-a01-base` 47 · `calc` 35 · `dati` 27 + 1 non verificato · `graf` 47 · `import2` 4 · `limiti` 7 · `ts` 23 · `contr` 15 · `col-rev38` 52 · `rev41` 18 · `rev42` 17 · `rev43` 17 · `rev44` 12 · `rev45` 9.
  ⚠️ Attese aggiornate, non aggirate: `col-rev42` S02/S15 (libreria v1 o v2; senza libreria si bloccano tutte e due).

## rev 47 (27/12/2026, su `main`): libreria comune v3
- `col-rev47.cjs` **11/0** (serve la copia della rev 46 in `comune/.banco/col46`; confronto delle righe del registro, dei dati e della pagina).
- Batteria a zero falliti: `col-a01-base` 47 · `calc` 35 · `contr` 15 · `dati` 27 + 1 non verificato · `graf` 47 · `import2` 4 · `limiti` 7 · `ts` 23 · `col-rev38` 52 · `rev39` 24 · `rev40` 25 · `rev41` 18 · `rev42` 17 · `rev43` 17 · `rev44` 12 · `rev45` 9 · `rev46` 18; interconnessioni `ic-04-b12` 25/0, `ic-01-b4` 13/0 (+1 parziale come sempre), `ic-01-b7` 10/0; pagina integrata `int-rev23` 13/0.
  ⚠️ Attese aggiornate, non aggirate: `col-rev42` S02 (anche v3), `col-rev46` Z02/Z04/Z15 (revisione 46 o successiva; blocco di ogni `gestionale-v*.js`).
