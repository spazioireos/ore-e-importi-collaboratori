# Istruzioni per Claude — app "Operatori Occasionali" (Collaboratori)

Gestionale dei **collaboratori occasionali** di Spazio Ireos: anagrafica, atti contrattuali,
ore mensili per servizio, tariffe, liquidazioni con ritenuta d'acconto, residui.

- **Unico file**: `index.html` (~212 KB), **JavaScript vanilla** (nessun React, nessun Babel).
- **Dati**: `localStorage` (chiave principale `spazioireos_opoc`) + backup su Google Drive +
  backup JSON automatico. Accesso con **PIN locale**. ⚠️ **Dalla rev 18 c'è ANCHE un collegamento
  Firebase, ma in SOLA LETTURA** verso il progetto condiviso `spazio-ireos-foglio-ore`, solo per
  **suggerire** le ore dai fogli ore: i **dati propri** restano in `localStorage` (il PIN non
  cambia) e **non si scrive MAI** su Fogli ore. Vedi la scheda ☁️ qui sotto.
- **Numero di revisione**: targhetta `<span class="revtag">rev N · ggmmmaa</span>` nella
  copertina (`rCov`) e nella schermata del PIN (`renderPin`). **Attuale: rev 47 · 27dic26 — portata su `main` il 27/12/2026 («Nu\*»)** (libreria comune v3; prima su `main` la rev 46). Prima: **rev 46 · 26dic26 — portata su `main` il 26/12/2026 insieme a Fogli ore rev 49 e alla pagina integrata rev 23 («Nu\*»)** (registro delle modifiche nel browser). Prima: **rev 45 · 26dic26 — portata su `main` il 26/12/2026 insieme a Dipendenti ver254 e USOINT ver192 («nu\*»)** (schede create da sole da Anagrafiche). Prima: **rev 44 · 24dic26 — portata su `main` il 24/12/2026 («Nu\*»)** («TS» dall'account di Fogli ore collegato in Anagrafiche). Prima: **rev 43 · 24dic26 — approvata da Christian e portata su `main` il 24/12/2026 («Nu\*» sull'anteprima)** (riquadro unico degli avvisi in copertina; prima su `main` la rev 42). Prima: **rev 42 · 23dic26 — portata su `main` il 23/12/2026 insieme a Titolari P.IVA rev 13 e alla pagina integrata rev 20 («Main»)** (prima su `main` la rev 41). Prima: **rev 41 · 21dic26 — approvata da Christian e portata su `main` il 21/12/2026 («Nu\*» sull'anteprima)** (prima su `main` la rev 40). Prima: **rev 40 · 19dic26 — portata su `main` il 19/12/2026 («Nu\* online e main»)** (prima su `main` la rev 39). Prima: **rev 39 · 18dic26 — approvata da Christian e portata su `main` il 18/12/2026 («Nu\*» sull'anteprima)** (prima su `main` la rev 38). Prima: **rev 38 · 17dic26 — approvata da Christian e portata su `main` il 17/12/2026 («metti su main cio' che hai fatto»)** (su `main` la rev 37). Prima: **rev 37 · 16dic26 — approvata da Christian e portata su `main` il 16/12/2026 («Porta»)** (prima su `main` la rev 36). Prima: **rev 36 · 16dic26 — approvata da Christian e portata su `main` il 16/12/2026 («Tutto su main»)** (prima su `main` la rev 34; comprende la rev 35). Prima: **rev 35 · 16dic26 — sul ramo di lavoro**. Prima: **rev 34 · 13dic26 — approvata da Christian e portata su `main` il 13/12/2026 («nu\* main tutte insieme»), da verificare da lui con Firebase vero e i suoi modelli Word** (su `main` la rev 33). Prima: **rev 33 · 12dic26 — approvata da Christian e portata su `main` il 13/12/2026 («Nu\* per tutto»)** (prima su `main` la rev 32). Prima: **rev 32 · 11dic26 — approvata da Christian e portata su `main` l'11/12/2026 («Nu\*»)** (prima su `main` la rev 31). Prima: **rev 31 · 05dic26 — approvata da Christian e portata su `main` il 05/12/2026 («Nu\*»)** (prima su `main` la rev 30). Prima: **rev 30 · 05dic26 — approvata da Christian e portata su `main` il 05/12/2026 («Nu\*»)** (prima su `main` la rev 29). Prima: **rev 29 · 04dic26 — approvata da Christian e portata su `main` il 04/12/2026 («Nu\* main»)** (prima su `main` la rev 28). Prima: **rev 28 · 29nov26 — approvata da Christian e portata su `main` il 29/11/2026 («Nu\*»)** (prima su `main` la rev 27 · 27nov26, approvata il 27/11/2026: «Nu\* e poi main»; prima la rev 26).
- ✅ **Decisione di Christian del 17/12/2026 («va bene, tieni tutte e tre le scelte»)**: i tre pulsanti «in blocco» (Crea la riga, Aggiorna, Crea l'atto) restano grigiolini e non premibili con 0 selezionati; l'avviso di prima compare come suggerimento. Non riproporre il ritorno al pulsante premibile.
- 🛡️ **rev 47 (27/12/2026; Christian: «Nu\*» al passaggio delle app alla libreria comune v3, una alla volta, dopo Fogli ore e USOINT; su `main` dal 27/12/2026: «Nu\*»)**: unica modifica, si carica la **libreria comune v3** (`…/comune/v3/gestionale.js`) al posto della v2. Collaboratori usa solo `GSI.errori` e `GSI.registro.differenze` (il registro sta nel browser, niente coda né riprova verso il cloud), quindi per lei la v3 cambia solo il numero: è per avere tutte le app sulla stessa libreria. `REV_FILE` «rev47», targhette «rev 47 · 27dic26», righe del registro e degli errori con «rev 47». Pagina, dati, calcoli, registro invariati; nessuna dicitura nuova. **Provato**: `collaudo/col-rev47.cjs` **11/0** (banco comune 8340, confronto con la rev 46 in `comune/.banco/col46`: stessa sequenza di salvataggi → stesse righe del registro e stessi dati, errore nel registro comune con «rev 47», senza libreria salva come prima, testo e larghezza identici a 1280 e 390px, 0 errori). ⚠️ Attese aggiornate, non aggirate: `col-rev42` S02 (anche v3) e `col-rev46` Z02/Z04/Z15 (revisione 46 o successiva; senza libreria si blocca ogni `gestionale-v*.js`). ⚠️ Non verificato con Firebase vero né con Google Drive vero.
- 📜 **rev 46 (26/12/2026, Fase 2, passo 2c; Christian: «Prepara il passo 2c»; il 25/12 sul registro di Collaboratori: «Browser»)**: REGISTRO DELLE MODIFICHE NEL
  BROWSER. Libreria comune **v2** al posto della v1 (stessa API degli errori + `GSI.registro`). Dopo ogni ✔ Salva riuscito si confronta col salvataggio di prima
  (`colRegBase`, `colRegBaseL`) e si aggiungono righe nella chiave **`spazioireos_opoc_registro`** di questo browser, nello stesso formato del registro del cloud
  (`quando` ISO, `chi` «questo browser», `app` «Collaboratori», `rev`, `azione`, `oggetto.nome`, `campi` prima → dopo, `id`): «nuovo collaboratore» (senza i mesi a zero),
  «modifica collaboratore» (etichette leggibili: «2026 — Servizio 1 («NOME») — ore Mar», «Liquidazione N — data», «Atto N — …», «Anagrafica — …»), «collaboratore
  eliminato», «modifica listino», «altre modifiche» oltre 150 righe. Collaboratore riconosciuto dall'etichetta del foglio. Dopo un ripristino (dal computer, dalla
  schermata di recupero, da Drive) riga «ripristino da backup». Il **⬇ Backup** (`pacchetto`, anche su Drive) porta il campo **`registro`**; rimettendo un backup le sue
  righe si uniscono a quelle del browser senza doppioni (`colRegUnisci`). La chiave resta sotto 1 MB (escono le righe più vecchie). Se non si scrive (memoria piena) i dati
  sono salvati lo stesso e compare «⚠ Registro delle modifiche non scritto (la memoria del browser è piena?). I dati sono salvati.». Lo legge il «📜» della pagina integrata
  (rev 23). Senza libreria salva come prima. Funzioni nuove `colRegLeggi`, `colRegAggiungi`, `colRegUnisci`, `colRegNorm`, `colRegEt`, `colRegRighe`, `colRegDopoSalvataggio`,
  `colRegNuovaBase`, `colRegRipristino` (ES5). ⚠️ Diciture nuove, scritte da Claude: l'avviso, azioni ed etichette del registro. ⚠️ Il backup automatico di ogni ✔ Salva
  (solo l'elenco) non porta il registro; un collaboratore con l'etichetta del foglio cambiata risulta eliminato + nuovo. **Provato**: `collaudo/col-rev46.cjs` **18/0**
  (confronto con la rev 45 in `/col45/`); `col-rev42` S02/S15 aggiornati alla v2 (attese aggiornate, non aggirate). Batteria in `collaudo/LEGGIMI.md`.
- 🗂 **rev 45 (26/12/2026, Christian: «Se metto un nome in anagrafica lo voglio già inserito nella pagina propria; non farmi fare +cre scheda, che non si vede nemmeno
  dove sia il pulsante. crea tu e al più io modifico con cio' che serve»; su `main` dal 26/12/2026: «nu\*»)**: dopo ogni lettura di Anagrafiche (`anaCen.fresca`, cioè col
  «☁ Fogli ore ✓») le persone segnate «Collaboratore» senza scheda hanno la scheda **da sole** (`anaAutoCrea`, chiamata in `render` prima di `anaCenApplica`): nome ed
  etichetta = il legame, anno di oggi, una riga di servizio vuota, tariffa di riserva 18 (come «Nuovo Operatore» lasciato vuoto); in memoria, «NON SALVATO» acceso, si
  salva col ✔ Salva. In copertina, nel riquadro verde, «🗂 Creata da sola, da Anagrafiche, la scheda di …: controlla tariffa e servizio, poi premi ✔ Salva.». Chi si
  elimina qui va nell'elenco di questo browser `spazioireos_opoc_anaesclusi` (fuori dal backup) e non torna da solo: per lui resta il «+ Crea scheda» della rev 31.
  ⚠️ Dicitura nuova, scritta da Claude: la riga del riquadro. ⚠️ L'elenco degli esclusi è solo in questo browser. **Provato**: `collaudo/col-rev45.cjs` **9/0** (confronto
  con la rev 44 in `/col44/`); `col-a01-base` 47 · `calc` 35 · `dati` 27 + 1 non verificato · `graf` 47 · `col-rev41` 18 · `rev42` 17 · `rev43` 17 · `rev44` 12, zero falliti
  (una prima stesura leggeva la chiave degli esclusi prima di averla scritta: trovata da `col-a01-dati` X01 e corretta); interconnessioni `ic-04-b12` 25/0.
- 🔗 **rev 44 (24/12/2026, Fase 1; Christian: «Ok» alla proposta)**: il «TS» sopra i mesi si prende dall'**account di Fogli ore collegato alla persona in Anagrafiche**
  (`legami.fo`, Anagrafiche rev 16) invece che dal nome, quando la scheda è collegata ad Anagrafiche (`op.anaId`) e l'ultima lettura di Anagrafiche porta lo stesso
  identificativo (`anaCenLeggi` tiene ora anche `fo`; funzione nuova `foLegame`). `foCostruisciAnno` tiene a parte le ore di **ogni** account (anche disattivato,
  `__uid`) e delle righe light per nome (`__lig`); `foSuggDi` per i collegati usa per ogni mese l'account se ha ore, altrimenti la riga light col nome (come la
  rev 28), e non dà più «TS ?» per gli omonimi né l'avviso «nessun operatore con il nome …» per i nomi scritti diversi. Sulla riga «ORE EFFETTUATE» «🔗 dall'account
  collegato in Anagrafiche» (12,5px, verde) e il suggerimento del «TS» lo dice. Senza collegamento tutto come prima. Solo lettura: nessun dato cambia, niente da
  salvare. ⚠️ Diciture nuove, scritte da Claude: la scritta e il suggerimento. **Provato**: `collaudo/col-rev44.cjs` **12/0** (confronto con la rev 43 in `/col43/`:
  omonimi, nome diverso, senza collegamento, account disattivato, account + light, account senza ore, collegamento tolto, 0 scritture, 390 e 1280px, 0 errori).
  Batteria a zero falliti: tutti i `col-a01-*` e `col-rev21`…`col-rev43` (in `col-rev43` la targhetta della rev 44 nel filtro del confronto: attesa aggiornata, non
  aggirata); `ic-01-b4` (+1 parziale come sempre), `ic-04-b12` 25/0, `ic-01-b7` 10/0. ⚠️ Non verificato con Firebase vero.
- ⚠️ **rev 43 (24/12/2026, Fase 1, P8a; Christian: «Ok» alla proposta)**: nella copertina, sotto la cadenza di pagamento e le persone «da creare», il riquadro
  **«⚠ Avvisi delle schede: N in M schede»** (classe `avv-cov`, arancio chiaro `#fff7ed`, bordo `#fdba74`): una riga per scheda con avvisi, in ordine alfabetico, col
  nome (pulsante: apre la scheda con `openS`) e una pastiglia per avviso. Sono **gli stessi** avvisi che compaiono aprendo la scheda: `avvisoArancio` li raccoglie
  in `window._avvRacc` mentre `avvisiScheda(i)` chiama `rAnagAlerts(i)` (massimale di ore superato, massimale della proroga non indicato o superato, ore oltre la data
  di conclusione, tariffa diversa dall'importo dell'atto), più **«A DEBITO ‹anno›»** in rosso (come il cartellino, da `compLiq`). Il testo completo dell'avviso sta nel
  suggerimento della pastiglia. «▴ Nascondi» / «▾ Mostra» chiude e riapre l'elenco (`A.avvChiuso`, solo in memoria). Senza avvisi una riga verde «✅ Nessun avviso
  nelle schede.». **Solo lettura**: nessun calcolo nuovo, nessun dato cambia, il ✔ Salva resta spento. Funzioni nuove `avvisiScheda`, `avvisiCopertinaHTML`. ⚠️ Diciture
  nuove, scritte da Claude: il titolo, la riga di spiegazione, «Nessun avviso nelle schede», «A DEBITO ‹anno›», i suggerimenti. **Provato**: `collaudo/col-rev43.cjs`
  **17/0** (confronto con la rev 42 in `/col42/`: resto della copertina identico; avvisi uguali a quelli della scheda; debito; apertura della scheda; dati intatti;
  nascondi/mostra; senza avvisi; 390 e 1280px; 0 errori). Batteria a zero falliti: tutti gli script `col-a01-*` e `col-rev21`…`col-rev42` (in `col-rev42` S01 legge la data
  dal file e S03 nasconde il riquadro prima del confronto: attese aggiornate, non aggirate); `ic-01-b4` 13/0 (+1 parziale come sempre), `ic-04-b12` 25/0, `ic-01-b7` 10/0.
  ⚠️ Non verificato su un telefono vero.
- 🧩 **rev 42 (23/12/2026, Fase 1 del progetto di evoluzione; Christian: «Porta e poi vai avanti»)**: usa la **libreria comune v1** come Anagrafiche rev 14 e
  Titolari P.IVA rev 13 (`<script>` di `https://spazioireos.github.io/rendicontazione-usoint/comune/v1/gestionale.js` dopo Firebase; vedi `comune/LEGGIMI.md` nel
  repo USOINT): `GSI.errori.avvia("Collaboratori","rev 42")` dopo `REV_FILE` e la funzione `gsiErr(tipo,e)` (ES5), chiamata nel ✔ Salva non riuscito («salvataggio»,
  es. memoria del browser piena), nella lettura di Fogli ore e di Anagrafiche non riuscita («database») e nel backup su Drive non riuscito («salvataggio», solo «Drive:
  risposta N» o il messaggio del browser). Il registro sta nel browser (`spazioireos_errori`, ultimi 50, senza dati delle persone) e si legge con «🩺» della pagina
  integrata (rev 19). Sempre con `if(window.GSI…)`: **se la libreria non si carica l'app funziona come prima**. Pagina, pulsanti, colori, funzioni invariati;
  nessuna dicitura nuova. **Provato**: `collaudo/col-rev42.cjs` **17/0** (confronto con la rev 41 in `/col41/`: testo e pulsanti identici in copertina e scheda;
  registro vuoto in uso normale; errore di pagina, memoria piena e letture cadute registrati; niente nomi, CF o mail; senza libreria si apre e salva; 390px).
  ⚠️ Non verificato con Firebase vero né con Google Drive vero.
- ↗️ **rev 41 (21/12/2026, Christian: «In collaboratori, quando inserisco un servizio, proponimi servizi già registrati per facilitarmi. Inoltre il pulsante SALVA
  va ovunque in alto a destra. Non mi pare che in Collaboratori sia così»; su `main` dal 21/12/2026: «Nu\*» sull'anteprima)**:
  1. **Salva in alto a destra della pagina**: in copertina il «✔ Salva» passa dal riquadro DATI (rev 38) alla **testata blu, ultimo a destra** (classe `cov-dx`,
     assoluta a destra; sotto i 900px va sotto il titolo, sempre a destra); nella scheda resta l'ultimo della testata ma ora è davvero al bordo destro
     (`sheet-header sh-dx`, imbottitura destra 14px invece di 150). La pastiglia «☁ Collega Drive» (prima fissa sopra l'angolo destro) sta **accanto al Salva, a
     sinistra** (`#driveSlot`, riempito da `render()` e da `updateDriveUI`); dove non c'è il posto (Riepilogo anagrafiche, PIN) resta fissa come prima. Testi,
     colori e funzioni invariati; i Salva delle finestre (rev 38) già in alto a destra, non toccati.
  2. **Suggerimenti sul nome del servizio**: la casella «Servizio...» della tabella delle ore propone mentre si scrive i servizi già registrati
     (`<datalist id="col-svc-nomi">`, funzioni `svcNomiSugg`, `svcNomiDatalist`): i nomi del **Listino** e di **tutte le schede, tutti gli anni**, senza doppioni
     (maiuscole e spazi ignorati; vince la scrittura del Listino), in ordine alfabetico. Si può sempre scrivere un nome nuovo. **Solo il nome**: la tariffa
     della riga non cambia (scelta di Claude, dichiarata: cambiarla toccherebbe i conti). Si salva col ✔ Salva come prima.
  ⚠️ Dicitura nuova, scritta da Claude: il suggerimento «Scrivi o scegli un servizio già registrato». **Provato**: `collaudo/col-rev41.cjs` **18/0** (confronto con la
  rev 40 in `/col40/`: posizione del Salva a 1280 e 390px, stessi pulsanti, larghezza identica, pastiglia non doppia, suggerimenti senza doppioni, salvataggio,
  0 errori). ⚠️ Attesa aggiornata, non aggirata: `col-rev38` (il Salva non è più nel riquadro DATI). ⚠️ Non verificato su un telefono vero.
- 🙂 **rev 40 (19/12/2026, Christian: «Per i pulsanti tortora usa delle iconcine carine di fianco al nome, se possibile.» → «Nu\* online e main»)**: solo i pulsanti
  tortora (`data-col=alt`) fuori dalle tabelle prendono un'icona colorata accanto al nome, messa dallo script dei colori (funzione nuova `colIcona`, ES5, chiamata da `colGiro`;
  tabelle `ICO_G`/`ICO_T`, stesso codice in Fogli ore, USOINT, Dipendenti): il simbolo in bianco e nero davanti diventa emoji (⬇ → ⬇️, ⬆ → ⬆️, ← → ⬅️, ↻ → 🔄, ✎ → ✏️,
  ☁ → ☁️, ⤢ → ↔️, ✔ → ✅, «+ » → ➕, ▶ in fondo → ▶️…) e alcune scritte senza simbolo ricevono un'icona davanti (Chiudi ↩️, Conferma ✅, Esci 🚪, Inizia da zero… 🆕…).
  Si cambia solo il testo del pulsante (primo pezzo di testo), una volta; colori, funzioni, larghezza della pagina invariati; pulsanti di altro colore e dentro le tabelle
  non toccati. ⚠️ Icone scelte da Claude. **Provato**: `collaudo/col-rev40.cjs` **25/0** (confronto con la rev 39 in `/col39/`: copertina, scheda, report, nuovo operatore;
  stessi pulsanti salvo le icone, stessi colori, nessuna icona doppia dopo un ridisegno, «⬇️ Backup» scarica ancora, 390px, 0 errori). Batteria a zero falliti: `col-rev39` 24 ·
  `rev38` 52 · `rev37` 13 · `rev36` 10 · `rev35` 25 · `rev35b` 15 · `rev34` 20 · `rev33` 23 · `rev32` 17 · `rev30` 22 · `rev29` 18 · `rev27` 19 · `rev26` 15 · `rev22` 25 · `a01-base` 47 ·
  `calc` 35 · `contr` 15 · `dati` 27 + 1 non verificato · `graf` 47 · `import2` 4 · `limiti` 7 · `ts` 23. ⚠️ Attese aggiornate, non aggirate: `col-rev39` R02/R08/R11 e `col-rev37` Y06
  (icone tolte prima del confronto), `col-a01-base` e `col-a01-dati` (pulsanti cercati senza il simbolo).
- 🎨 **rev 39 (18/12/2026, Christian: «in tutti i progetti ove ci sono report excel da caricare o scaricare il pulsante sia verde ral 6037, se vi sono word il
  pulsante sia blu ral 5005. Eventuali altri pulsanti già non segnalati, siano color tortora ral 1020 …», «restano come sono i pulsanti per i quali già ti ho chiesto
  specifiche modifiche, ad esempio SALVA», «Elimina divenga rosso #960018», «le regole di cambio colore pulsante si applicano a tutte le app eccetto comandi precedenti»,
  «Annulla, se presente, sia sempre morello»; «Nu\*» sull'anteprima)**: solo colori dei pulsanti, testi e funzioni invariati; stesse regole di USOINT ver188,
  Dipendenti ver244 e Fogli ore rev 47. Uno `<script>` ES5 prima di `</body>` dà ai `<button>` l'attributo **`data-col`** (`colTipo`, `colGiro`, MutationObserver con
  un giro per fotogramma; cache in `data-colt`): **`xls`** Excel verde RAL 6037 `#008B29`, scritta bianca («⬇ Excel 2026», «⬇ 2026», «Per data», «Per mese», «Credito
  per progetto», «Importa anagrafiche», «Scarica Excel»); **`doc`** Word blu RAL 5005 `#154889` («Contratti in blocco», «Aggiorna modello contratto», «Carica modello»,
  «Lettera»); **`del`** cancellare rosso `#960018`, scritta bianca («Elimina», ×, ✖, «Azzera credito residuo»); **`ann`** ogni «Annulla» morello `#5b2a6b` con scritta
  gialla `#ffe600` (cambiano «Annulla» del Report per data, che era grigio, e «Annulla rettifica», che era grigio-blu; gli «Annulla» già morello delle cinque finestre
  restano esattamente come prima); **`alt`** tutti gli altri tortora chiaro `#d8cdb0`, scritta morello grassetto (bordo = ombra interna, i pulsanti non si
  allargano); non utilizzabili grigiolini. **`keep`**: ✔ Salva rosso, ✔ Salvato grigiolino, i pulsanti rossi Crea/Aggiorna delle finestre, «Data singola /
  Intervallo», ▲ ▼, pulsanti senza scritta; `data-col-tieni` lascia un pulsante com'è. «☁ Collega Drive» è una pastiglia, non un pulsante: non toccata.
  Contrasto: morello su tortora 6,68:1, bianco su #960018 9,09:1, bianco su blu 9,05:1, giallo su morello 8,33:1, ⚠️ bianco sul verde RAL 6037 4,44:1 (colore scelto da
  Christian). **Provato**: `collaudo/col-rev39.cjs` **24/0** (confronto con la rev 38 in `/col38/`). ⚠️ Non verificato su un telefono vero.
- 🟥 **rev 38 (17/12/2026, Christian: «fai subito i Salva spostati in alto a destra del loro riquadro (usa il rosso acceso come colore pulsante) e «Annulla»
  lascialo in fondo con pulsante morello e scritta gialla. Se non utilizzabili siano grigiolini»; su `main` dal 17/12/2026: «metti su main cio' che hai fatto»)**: solo aspetto e posizione.
  1. **Copertina**: il «✔ Salva» principale (`salvaBtn`) sta nella **riga del titolo del riquadro DATI, a destra** (`grp` ha un terzo parametro facoltativo `dx`),
     non più ultimo in fondo al gruppo. Nella **scheda** resta l'ultimo a destra della testata, che è ferma in alto (già così dalla rev 35).
  2. **Finestre che creano o salvano dati**: «Crea» (Nuovo operatore), «Aggiungi ‹anno›» (Aggiungi anno), «Crea la riga sui N selezionati» (Riga servizio in
     blocco), «Aggiorna i N selezionati» (Allinea nomi), «Crea l'atto sui N selezionati» (Atto in blocco) passano **dal fondo alla riga del titolo, a destra**
     (funzione `mTesta`, classe `.m-testa`: ferma in cima anche scorrendo la finestra, `position:sticky`), con l'aspetto rosso `.btn-salva` (#e10600, scritta
     #ffe600). Regola nuova `.btn.btn-salva:disabled` grigiolina (#e5e7eb, scritta #9ca3af, bordo #cbd5e1): i tre pulsanti «in blocco» sono **disabilitati con
     0 selezionati**, col suggerimento uguale all'avviso che davano prima («Non hai selezionato nessun operatore.» / «… nessun nominativo.»). Testi e funzioni invariati.
  3. **«Annulla»** di quelle cinque finestre resta in fondo, classe nuova `.btn-annulla-main`: fondo morello #5b2a6b, scritta gialla #ffe600, bordo 2px #3b1846,
     800, 14px, alto almeno 36px, angoli 8px (disabilitato grigiolino, mai usato). Chiude senza salvare come prima.
  4. **Non toccati** (non salvano): «Scarica Excel» e «Annulla» del Report per data, «Chiudi» di Listino, Modello e Per mese, il «Conferma» del PIN, i confirm()
     del browser. Listino (si scrive da solo alla modifica) e modello (si salva al caricamento) non hanno un pulsante di salvataggio.
  Nessuna dicitura nuova. **Provato**: `collaudo/col-rev38.cjs` **52/0** (confronto con la rev 37 in `/col37/`: posizione, colori misurati, ogni pulsante fa
  ancora il suo lavoro, Annulla chiude senza cambiare i dati, finestra lunga scorsa con il pulsante ancora in cima, 390px, 0 errori). Attesa aggiornata, non
  aggirata: `col-a01-base` C01/C02 (nel gruppo DATI il titolo sta in una riga col ✔ Salva; il conteggio dei pulsanti resta 18).
- 🟨 **rev 37 (16/12/2026, Christian: «Stessa grafica dei riquadri», poi «Nu\*» sull'anteprima)**: solo aspetto. Nell'anagrafica della scheda i titoli
  **«DATI PERSONALI»** e **«ATTI CONTRATTUALI»** sono su **fascia ambra** come in Titolari P.IVA, Anagrafiche e Dipendenti (classe nuova `sez-banda`: sfondo
  `#fef3c7`, scritta `#78350f`, 800, 15px, bordo `#e2c98a`, angoli in alto 9px; «DATI PERSONALI» a tutta larghezza, «ATTI CONTRATTUALI» accanto a «+ Nuovo atto»).
  ⚠️ Il selettore è `.sez-banda.sez-banda[style]` perché il blocco leggibilità (`[style*="font-size:11px"]:not(table *)`) altrimenti la riporta a 12,5px.
  Testi, colori della fascia di stato dell'atto e caselle invariati. **Provato**: `collaudo/col-rev37.cjs` **13/0** (confronto con la rev 36 in `/col36/`).
- 🧩 **rev 36 (16/12/2026, Christian: «Procedi con a)», dopo la verifica dei modelli Word di Titolari e Dipendenti)**: Word a volte stacca una graffa di
  un segnaposto in un altro pezzo di testo (l'ultima graffa di chiusura o la prima di apertura staccata dal resto): prima restava scritto nella lettera. Funzione nuova `unisciGraffe`
  (`RE_GRAFFE_A`/`RE_GRAFFE_C`, ES5) in testa a `normalizzaSegnaposto`: la graffa si riattacca, mai a cavallo di paragrafi, righe, celle o tabelle. Stessa
  correzione in Titolari P.IVA rev 9 e Dipendenti ver241. Nessun altro cambio. **Provato**: `collaudo/col-rev36.cjs` **10/0** (confronto con la rev 35 in
  `/col35/`; modello INVENTATO; graffe sole e a cavallo di due paragrafi lasciate come sono; modello senza graffe staccate: lettera identica; PDF in blocco).
  ⚠️ Non provato col modello Word vero di Collaboratori (sta solo nel browser di Christian). ⚠️ Attese aggiornate, non aggirate: `col-rev35` Y01 e Y19
  (la revisione si legge dal file).
- 🟥 **rev 35 (16/12/2026, Christian: «parti»; sul ramo di lavoro, non su `main`)**: tre cose, uguali in Collaboratori, Dipendenti e Titolari P.IVA.
  1. **Pulsante «✔ Salva»** (Christian: «d'ora in poi in tutte le app il pulsante salva sia in rosso vivo e scritta gialla in alto a dx, ben visibile e si
     schiarisca o diventi grigiolino se non utilizzabile»): funzione nuova `salvaBtn()` e classi `.btn-salva` (sfondo `#e10600`, scritta `#ffe600`, bordo 2px
     `#7f0000`, 900, 15px, alto 40px, imbottitura 8px 18px, angoli 8px, ombra) e `.btn-salvato` («✔ Salvato» non usabile: `#e5e7eb`, scritta `#9ca3af`, bordo
     `#cbd5e1`, senza ombra). **Posto**: nella testata della scheda è l'**ultimo a destra, dopo «Elimina»** (prima era il primo, prima di «+ Anno»); in copertina
     l'ultimo del gruppo DATI (dopo «⬆ Importa»). Testi identici. ⚠️ **Supera, per questo solo pulsante, la regola della rev 4 «il rosso solo per cancellare»**
     (decisione di Christian del 16/12/2026). Poi (Christian, 16/12/2026: «allontana Elimina dal salva») «Elimina» è il **primo** pulsante del gruppo, con 28px di spazio dopo: l'ordine nella testata è «Elimina · + Anno · ⬇ anni · ✔ Salva» (misurato: più di 150px fra i due; `col-rev35` Y06 lo controlla).
  2. **Etichette dell'atto** (Christian: «anche le etichette devono essere il più possibile uguali, salvo specificità»), nella scheda e nel «Nuovo atto su più
     operatori»: «Qualifica» → **«Qualifica / ruolo»**, «Tipo ambito» → **«Ambito di lavoro»**, «Struttura (facoltativa)» → **«Struttura (nome istituto /
     centro)»**, «Corpo o orario» → **«Compenso: orario o a corpo»**, «Monte ore» (la tendina) → **«Massimale di ore»** («N. ore» resta), «GG preavviso» →
     **«Preavviso di recesso (giorni)»**, «Penale €» → **«Penale per mancato preavviso €»**. Di conseguenza: `ATTO_FIELDS` (etichette non lette da nessun punto),
     riepilogo anagrafiche a video («Qualifica / ruolo», «Massimale di ore») e **Excel «Atti contrattuali»** (colonne «Qualifica / ruolo», «Massimale di ore»,
     «Compenso: orario o a corpo»; nella riga in corsivo «Preavviso di recesso (giorni): …» e «Penale per mancato preavviso: …»; sottotitolo «… preavviso di
     recesso, penale e note»). L'import da Excel accetta, oltre alle intestazioni di prima, anche quelle nuove. Chiavi dei dati, valori salvati e segnaposto
     del Word **non cambiano**.
  3. **Tendine comuni**: `QUALIFICHE` (18 voci: aggiunte ANIMATORE / ASSISTENTE EDUCATIVO, COORDINATORE EDUCATIVO / REFERENTE, SUPERVISORE, FORMATORE, IMPIEGATO,
     IMPIEGATO DI CONCETTO / REFERENTE DI UNITÀ PRODUTTIVA, ADDETTO ALLA CUSTODIA) e `AMBITO_OPTS` (7 voci: aggiunte UFFICIO/I, ALTRO/I LUOGO/I DEL TERRITORIO).
     Le voci di prima ci sono tutte; «ALTRO…» resta.
  4. **Seconda parte, stessa rev 35** (Christian, 16/12/2026: «adegua anche i vari box o pagine delle app» → «Tutti i Salva», «Stesse etichette ovunque»):
     - **Inventario dei salvataggi**: in Collaboratori l'unico pulsante che salva è il «✔ Salva» principale (`sv()`, copertina e testata della scheda), già
       rosso/giallo. Nessuna finestra ha un suo «Salva»: Nuovo operatore («Crea»), Nuovo anno («Aggiungi …»), atto in blocco («Crea l'atto…»), riga servizio
       in blocco («Crea la riga…»), Allinea nomi («Aggiorna…»), Listino e Modello (si scrivono da soli alla modifica), Report e Per mese (scaricano) **non
       cambiano**; il «Conferma» del PIN (sblocca, o imposta il PIN) **non cambia**. Nessun pulsante ricolorato in più.
     - **«Nuovo atto su più operatori»**: qualifica e ambito con «ALTRO…» e la casella del testo libero come nell'atto singolo (funzione `selA` in `rMBulk`,
       stato `window._bulkAltro`, `bulkSelChange`); stesse 18/7 voci. Un valore fuori elenco della bozza si vede nella casella.
     - **Etichette allineate anche qui**: riepilogo anagrafiche a video («Struttura (nome istituto / centro)», «Data avvio», «Data conclusione»), la casella
       dell'atto con la proroga tacita «Monte ore del periodo prorogato» → **«Massimale di ore del periodo prorogato»** e il suo richiamo nell'avviso
       («scrivi nell'atto il «Massimale di ore del periodo prorogato»»). I titoli degli avvisi («MONTE ORE … SUPERATO» ecc.) non sono stati toccati.
     **Provato**: `collaudo/col-rev35b.cjs` **15/0** (confronto con la rev 34 in `/col34/`).
  ⚠️ Diciture di Christian (etichette e voci). **Provato**: `collaudo/col-rev35.cjs` **25/0** (confronto con la rev 34 in `/col34/`; colori misurati, posizione
  a 1280 e 390px, etichette, tendine, valore di prima e valore «ALTRO…» salvati col ✔ Salva, lettera Word coi segnaposto compilati). Batteria in `collaudo/LEGGIMI.md`.
- 📑 **rev 34 (13/12/2026, audit del sistema contrattuale; Christian: «P1, p2, p3 nu\*», autorizzati M1-M11, niente merge su `main`)**:
  1. **P1/M1 proroga tacita**: negli avvisi (`rAnagAlerts`) con la proroga tacita attiva la fine è la data «fino al»; il monte ore originario si conta fino
     alla conclusione e il **monte ore del periodo prorogato** (campo nuovo dell'atto `monteOreProroga`, casella «Monte ore del periodo prorogato» accanto a
     «Proroga tacita fino al») dal mese dopo la conclusione alla proroga, **senza sommarli**. Se manca: avviso «MONTE ORE DELLA PROROGA NON INDICATO», niente conto.
     Superato: «MONTE ORE DELLA PROROGA SUPERATO». Le ore dopo la proroga: «ORE OLTRE LA DATA DI CONCLUSIONE (gg/mm/aaaa, fine della proroga tacita)».
     La clausola delle lettere non cambia; la conferma in blocco non ha la casella nuova.
  2. **P2/M2 atto corrente** (`attoCorrente`): l'atto già in vigore oggi con la decorrenza più recente (`oggiT`, `attoT`, `attoFuturo`); se tutti partono nel
     futuro, il primo in ordine di data, con l'etichetta **«PROSSIMO»** (non «CORRENTE»). Lo usano avvisi, tariffa proposta (`importoOperatore`), cadenza
     dal contratto, riepilogo e conferma in blocco. Le **lettere in blocco** restano sull'atto più recente (`attoPiuRecente`, il criterio di prima).
  3. **M6** (`avvisiTariffa`): per ogni atto «a ore» con importo, se nel suo periodo (avvio → proroga o conclusione o avvio dell'atto dopo) un servizio con
     ore ha una tariffa diversa: «TARIFFA DIVERSA DALL'IMPORTO DELL'ATTO» con atto, importo, servizio, anno, mesi e tariffa. Niente si cambia da solo.
  4. **M10**: avvisi arancioni a 13 e 12,5px (erano 12 e 11), funzione `avvisoArancio`, classe `.anag-alert`.
  5. **M9**: Collaboratori non ha un modello di serie (senza modello chiede di caricarlo) e il modello è già nel backup `opoc-3`: niente da cambiare,
     niente cloud (Christian: «niente cloud senza mia approvazione»).
  ⚠️ Diciture nuove, scritte da Claude: «Monte ore del periodo prorogato», «PROSSIMO», i testi dei tre avvisi nuovi e la parte «fine della proroga tacita».
  **Provato**: `collaudo/col-rev34.cjs` **20/0** (confronto con la rev 33 in `/col33/`); batteria a zero falliti (vedi `collaudo/LEGGIMI.md`).
- 📊 **rev 33 (12/12/2026, Christian: «3, tutto salvo diverse disposizioni mie precedenti» e «Parti»: tutti gli Excel nello standard A4 del §10.9; kng
  punto 8: date gg/mm/aa, importi in € con due decimali)**: i cinque Excel passano da SheetJS a **ExcelJS 4.4.0** (caricata solo al clic, modulo `xa4`
  copiato da Fogli ore rev 38 con due aggiunte compatibili: `F.titolo` = titolo proprio del foglio, `R.unisciDa` = riga di testo unita dalla colonna N
  fino in fondo; le date vere prendono il formato gg/mm/aa). Aiuti nuovi `xcRif`, `xcData` (data «gg/mm/aaaa» → data vera), `xcNum` (numero scritto
  all'italiana → numero), `xcZ`, `xcEur`, `xcUnisci`. Ogni file: A4 (verticale o orizzontale secondo la larghezza), una pagina in larghezza,
  intestazione ripetuta, centrato, «Pagina N di M», righe alternate, autore Christian, «C.F./P.IVA 06314390961 · Dati al gg/mm/aa». **Nessun numero
  cambia** (misurato contro la rev 32). Nomi dei file e titoli quelli di prima.
  1. **Excel dell'anno** («⬇ Excel 2026»): «Riepilogo 2026» ora ha solo le ore per mese (mesi a zero = celle vuote) e i compensi vanno nel foglio nuovo
     **«Compensi 2026»** (Tot.Ore, Imp.Maturato, Ore Liq., Lordo, Rit.20%, Netto, Ore Residue, Imp.Residuo): prima erano 24 colonne in un foglio solo,
     illeggibili stampate su una pagina. «Liquidazioni 2026» con la data di pagamento vera e la riga «NOME - SALDO» evidenziata; «Certificazioni 2026».
  2. **Report liquidazioni per data**, **Credito per progetto** (righe «A DEBITO» in rosa) e **Riepilogo mensile compensi** (riga per anno, «Totale
     anno», «Senza data» in arancio chiaro, TOTALE GENERALE, la nota della finestra in fondo).
  3. **Riepilogo anagrafiche** in due fogli: **«Dati personali»** (una riga per operatore; residenza e domicilio in una colonna ciascuno; se il nome
     dell'anagrafica è diverso da quello della scheda si dice nella cella) e **«Atti contrattuali»** (una riga per atto, luogo di lavoro in una colonna,
     date vere, importo e monte ore numeri; sotto, in corsivo, cadenzamento, preavviso, penale e note). Prima: un foglio solo di 31 colonne.
  L'import da Excel delle anagrafiche (`importAnagFile`, SheetJS) non è toccato. ⚠️ Diciture nuove, scritte da Claude: «Compensi 2026», i sottotitoli dei
  fogli, «Ore per mese», «Residenza/Domicilio (indirizzo, CAP, luogo)», «Luogo di lavoro (ambito · struttura · comune e indirizzo)», «ATTI CONTRATTUALI»,
  «DETTAGLIO PER OPERATORE» come titolo del foglio, le note in fondo. **Provato**: `collaudo/col-rev33.cjs` **23/0** (confronto con la rev 32 in
  `/col32/`: tutti i numeri della rev 32 ci sono ancora in ogni report; impostazioni di stampa nei cinque file; PDF con LibreOffice in A4 e ultime colonne
  presenti; date gg/mm/aa; 0 errori). Batteria a zero falliti: base 47 · calc 35 · contr 15 · dati 27 + 1 non verificato · graf 47 · import2 4 · limiti 7 ·
  ts 23 · rev21 53 · rev22 25 · rev25 25 · rev26 15 · rev27 19 · rev28 10 · rev29 18 · rev30 22 · rev32 17. ⚠️ Attese aggiornate, non aggirate: `col-a01-calc`
  R07 (quattro fogli), `col-rev21` A13 (la ritenuta sta in «Compensi 2026») e B04 (la cella «Rimborso» vuota non è più una stringa vuota).
- ⚠️ **rev 32 (11/12/2026, P2 dell'audit del 10/12, Christian: «sì per gli altri F e P»; su `main` dall'11/12/2026: «Nu\*»)**: con «☁ Fogli ore ✓» acceso, se in Fogli ore non c'è
  **nessun operatore** con lo stesso nome della scheda (né un account worker/editor né una riga light, di qualunque anno; confronto con `foChiave`, quindi
  accenti e apostrofo finale si equivalgono), sulla riga «ORE EFFETTUATE» compare in ambra (12,5px, `#b26a00`, classe `fo-nessuno`) «⚠ Fogli ore: nessun
  operatore con il nome «NOME», quindi il «TS» non può comparire». Prima non compariva niente e non si distingueva «zero ore» da «nome scritto diverso».
  `foCostruisciAnno` aggiunge `__noti` (chiavi di tutti gli account worker/editor e di tutte le righe light); `foSuggDi` torna `{nessuno:true}`.
  **Non** compare: scollegato, con la lettura caduta, per gli omonimi («TS ?» come prima), per chi ha un account ma zero ore nell'anno. Solo lettura: nessun
  dato, calcolo o scrittura cambia. ⚠️ Dicitura nuova, scritta da Claude: l'avviso e il suo suggerimento. **Provato**: `collaudo/col-rev32.cjs` **17/0**
  (confronto con la rev 31 in `/col31/`, 1280 e 390px); batteria `col-a01-*`, `col-rev21…30` a zero falliti; interconnessioni `ic-01-b4` 13/0 (+ B4-09
  parziale come sempre), `ic-04-b12` 25/0.
- 🗂 **rev 31 (05/12/2026, Christian: «ho inserito un nome in anagrafica come collaboratore, ma non lo ritrovo nell'app Collaboratori» → «preparA le
  due modifiche del punto 3 per Collaboratori»)**: con «☁ Collega Fogli ore», in copertina (sotto la cadenza) il riquadro **«🗂 In Anagrafiche ci sono N persone
  segnate «Collaboratore» che qui non hanno ancora una scheda»** con un pulsante **«+ Crea scheda NOME»** per ciascuna (`anaDaCreare`, `anaDaCreareHTML`,
  `anaCreaScheda`; classi `.ana-crea-box`, `.ana-crea`). Sono le schede di Anagrafiche con `col` vero, non archiviate, il cui legame `legami.col` (lo mette da
  sola Anagrafiche rev 6) non corrisponde a nessun collaboratore (`anaCenChiave`). Il pulsante apre «Nuovo Operatore» col nome già scritto e **bloccato**
  (è il legame; `A.daAna`), l'etichetta foglio uguale al nome e l'anno di oggi; tariffa, anno e servizio si scrivono come sempre; «Crea» fa la scheda,
  `anaCenApplica` la collega (`op.anaId`) e i dati personali arrivano da Anagrafiche (grigi). Si salva col ✔ Salva come sempre. `anaCenLeggi` tiene ora
  anche `col` e `archiviata` di ogni scheda e si richiama anche in copertina (al più una lettura al minuto). Un collaboratore già presente con lo stesso nome
  si collega da sé (niente pulsante). In Anagrafiche non si scrive niente. Il pulsante «+ Aggiungi operatore» resta com'era (nome vuoto e scrivibile).
  ⚠️ Diciture nuove, scritte da Claude: il riquadro, «+ Crea scheda …», la riga verde nel modulo. Codice ES5. **Provato**: `rendicontazione-usoint/collaudo/
  interconnessioni/ic-04-b12-da-creare.cjs` **25/0** (confronto con la rev 30 in `/col30/`).
- 📁 **rev 30 (05/12/2026, Christian: «Tutto ciò che si salva in drive dal gestionale … possiamo indirizzare in un'unica cartella?» → «Nu\*»; su `main` dal 05/12/2026: «Nu\* per mettere la rev 30 online e correggi il pulsante «Recupera da Google Drive»»)**: il backup su
  Google Drive («☁ Collega Drive», file `Operatori_Occasionali_SpazioIreos_backup.json`) va nella cartella **«Gestionale Spazio Ireos»** (`DRIVE_FOLDER_NAME`,
  `driveFolderId`, funzione nuova `driveFindFolder`: la cerca, se non c'è la crea nella radice di «Il mio Drive»). Prima il file nasceva nella **radice**.
  Un file di prima fuori dalla cartella si **sposta** dentro (`driveFindFile`: `PATCH addParents/removeParents`, avviso «Backup su Drive spostato nella cartella
  «Gestionale Spazio Ireos»»): niente si cancella; se ce n'è già uno nella cartella si usa quello e l'altro resta dov'è. Se la cartella non si riesce a
  creare il backup si salva lo stesso nella radice con l'avviso «⚠ Non riesco a creare la cartella … : il backup va nella radice del tuo Drive».
  Suggerimento sullo stato «Drive OK»: «Il backup sta nella cartella «Gestionale Spazio Ireos» del tuo Google Drive». ⚠️ **Limite dichiarato**: col permesso
  `drive.file` l'app vede solo ciò che ha creato lei: una cartella con lo stesso nome fatta a mano non la vede e ne crea una sua. ⚠️ Gli altri file
  (backup JSON, Excel, PDF, .docx) restano scaricati dal browser: per mandarli su Drive si sceglie come cartella dei download una cartella di Google Drive per
  computer (impostazione del browser). ⚠️ Diciture nuove, scritte da Claude: i due avvisi e il suggerimento. Codice ES5. **Provato**: `collaudo/col-rev30.cjs`
  **22/0** con un finto Google Drive (confronto con la rev 29 in `/col29/`: là il file nasce nella radice). 🔧 **Stessa rev 30, «Recupera da Google
  Drive» corretto** (Christian: «correggi il pulsante»): nella schermata di recupero diceva sempre «File Drive vuoto o non valido.» (difetto preesistente,
  misurato identico nella rev 29) perché `doRecoveryDrive` voleva un elenco, mentre dal formato `opoc-3` il backup su Drive è un pacchetto
  `{formato, operatori, modello, …}`. Ora legge il testo con `scartaSicuro` e rimette i dati come «Carica backup dal PC» (`impFoto`/`impRimetti`,
  `ripristinaExtra`, modello del contratto); il formato vecchio (solo l'elenco) si recupera ancora; un file rotto si rifiuta («File Drive vuoto o non
  valido.» + il motivo) senza scrivere niente. Prove Z16-Z21. Batteria sulla rev 30 a zero falliti: `col-a01-*` (base 47 · calc 35 · dati 27 + 1 non verificato · import2 4 · ts 23 · graf 47 · contr 15 · limiti 7), `col-rev21` 53 + 1 informativo, `rev22` 25, `rev25` 25, `rev26` 15, `rev27` 19, `rev28` 10, `rev29` 18 (Y01: la targhetta ora si legge dal file: attesa aggiornata, non aggirata).
- 🗂 **rev 29 (04/12/2026, Christian: «M1 ok») — FASE 3 di ANAGRAFICHE**: con «☁ Collega Fogli ore» (account admin) Collaboratori legge in **sola
  lettura** l'archivio **Anagrafiche** (collection `anagrafiche`, `anaCenLeggi`: al collegamento e, con l'ANAGRAFICA aperta, se l'ultima lettura ha
  più di 60 s; dopo un errore non riprova prima di 60 s, niente giri infiniti). La scheda con `legami.col` = nome del collaboratore porta i **13 campi**
  (`ANA_CEN_CAMPI`) in `op.anag` (**copia**: lettere, Excel e calcolo del CF la usano) e il suo identificativo in **`op.anaId`** (`anaCenApplica`, a ogni
  `render`); la copia non segna «NON SALVATO» ed entra nei dati al prossimo ✔ Salva. Per chi ha `op.anaId` quei campi sono **grigi**, spariscono
  «🧮 Calcola» e «⇩ Domicilio = residenza», `anagSet` e `domComeRes` li ignorano; cadenza di pagamento e atti restano di Collaboratori.
  **Scelta 2a**: l'ultima lettura si tiene in questo browser (chiave `spazioireos_opoc_anagcen`, **fuori dal backup**) e senza collegamento si mostra
  quella, con data e ora. Riquadro in cima ai DATI PERSONALI: verde «I dati personali … arrivano da Anagrafiche — letti il … : si cambiano solo lì.»
  (senza collegamento «— ultima lettura il … : si cambiano solo lì. Per aggiornarli premi «☁ Collega Fogli ore».»; + avviso se Anagrafiche non
  risponde o se il nome è diverso), grigio «Questa persona non è ancora in Anagrafiche …» per chi non è collegato, arancio «Non riesco a leggere
  Anagrafiche …». ⚠️ `op.name` non cambia da solo. ⚠️ Diciture nuove, scritte da Claude: i riquadri. Codice ES5 (niente ES6). **Provato**:
  `collaudo/col-rev29.cjs` **18/0** sul banco comune (confronto con la rev 28 in `/col28/`).
- 🔢 **rev 28 (29/11/2026, V Formule App sui dati veri del 28/11; Christian: «1, se ritieni sia bene, fallo. 2, non devono sommarsi»)**:
  1. **«TS»: account e riga light della stessa persona non si sommano più.** In `foCostruisciAnno` le ore dei light vanno in `lig` a parte; per ogni
     mese vale l'**account se ha ore**, altrimenti la **riga light**. Le righe-materia light della stessa persona continuano a sommarsi fra loro
     (rev 18). Sui dati veri cambia il TS di ottobre di due persone (60 → 42 e 54,25 → 51,25). ⚠️ Supera la regola della rev 21 («un account + una
     riga light con lo stesso nome si sommano»).
  2. **Riquadro «Il credito ‹anno› viene da»: avviso quando le righe non tornano col credito** (oltre i 5 centesimi della quadratura rev 17):
     «⚠ Queste righe non tornano col credito residuo (€ …): differenza € …. Succede con liquidazioni a una tariffa che nessun servizio ha, oppure con
     una rettifica scritta a mano. Il credito giusto è quello della colonna «IMPORTO A CREDITO OPERATORE», riga TOTALE.» ⚠️ **`bkResid` NON è
     stata toccata** (alimenta il riporto fra gli anni e l'Excel): i secchi non possono rappresentare ore liquidate a una tariffa diversa da quella
     dei servizi, né una rettifica di ore e importo che non si corrispondono; il credito vero era già giusto. Sui dati veri l'avviso compare in 5 schede.
  ⚠️ Dicitura nuova, scritta da Claude: l'avviso. Nessun calcolo, dato o credito cambia. **Provato**: `collaudo/col-rev28.cjs` **10/0** (confronto con
  la rev 27 in `/col27/`); batteria `col-a01-*`, `col-rev21/22/25/26/27` a zero falliti (in `col-rev21` C03 aggiornato alla regola nuova).
- 🚪 **rev 27 (27/11/2026, Christian: «nelle tabelle annue di ogni collaboratore … chiudere l'importo utilizzato» → «se desidero che le celle dei
  mesi successivi si blocchino, mi serve poterlo fare» → «quel servizio è semplicemente finito -ad esempio a giugno- e mi confonde vedere righe
  gialline compilabili nei mesi successivi»; su `main` dal 27/11/2026: «Nu\* e poi main»)**: un servizio si chiude **a mano** dal mese scelto. Col lucchetto
  aperto, sotto «dal ‹mese›» c'è la tendina **«al ‹mese›»** (`setEndM`, dato facoltativo `svc.endM` = ultimo mese 0-11; assente o Dicembre = aperto).
  I mesi dopo diventano grigi «–» e non si compilano; sotto la tariffa la scritta già esistente «chiuso da ‹mese›». Si combina con la chiusura
  automatica per cambio tariffa (`meseSubentro`): vale il mese che arriva prima (`meseFineMan`, `meseFineSel`). Ore già scritte dopo il mese scelto:
  avviso coi mesi (come `setStartM`), confermando restano nei conti ma arancioni e non modificabili. Fine prima del «dal» rifiutata. «+ Anno»
  (`cloneSvcs`) **non** copia la chiusura. **Nessun calcolo toccato** (ore, maturato, liquidazioni, credito identici: misurato). ⚠️ **Diciture nuove,
  scritte da Claude**: «al», i suggerimenti delle celle chiuse, i due avvisi. **Provato**: `collaudo/col-rev27.cjs` **19/19** (confronto con la rev 26 in
  `/col26/`, salvataggio e ricarica, 390px). Batteria come prima: contr 15/15 · base 47/47 · calc 35/35 · dati 27/28 + 1 non verificato ·
  import2 4/4 · ts 23/23 · graf 47/47 · limiti 7/7 · rev21 53 + 1 informativo · rev22 25/25 · rev25 25/25 · rev26 15/15 (in `col-rev26` la
  revisione attesa ora si legge dal file).
- 📄 **rev 26 (25/11/2026, Christian: «In Collaboratori la lettera del contratto non legge alcuni campi compilati nella webapp» →
  «il file word riporta LUOGO DI RESIDENZA» → «è scritto proprio così. Nu\*»; su `main` dal 25/11/2026: «Main»)**: il modello Word di Christian scrive i segnaposto **a parole**
  ({{LUOGO DI RESIDENZA}}), mentre l'app riconosceva solo la forma {{LUOGO_RESIDENZA}}; quel segnaposto restava nella lettera e, per i nomi con
  gli spazi, **nemmeno l'avviso** «sono rimasti dei segnaposto non compilati» lo segnalava. Tre interventi, solo nella generazione delle lettere:
  1. **`canonSegn`** (in `normalizzaSegnaposto`): il nome fra le graffe si riduce alla forma dell'app — maiuscole, accenti tolti, spazi e segni
     → «_», via le parole di collegamento (`SEGN_COLLEG`: DI, DEL, DELLA, E…), più pochi sinonimi (`SEGN_SINON`: INDIRIZZO_RESIDENZA →
     IND_RESIDENZA, CF → CODICE_FISCALE…). Quindi {{LUOGO DI RESIDENZA}}, {{Data di nascita}}, {{LUOGO_DI_RESIDENZA}} valgono come i nomi
     dell'app, anche se Word li spezza in più blocchi. Il modello memorizzato **non va ricaricato**.
  2. **Sette segnaposto nuovi** in `mergeMap`, per campi della scheda che nessun segnaposto leggeva: {{SESSO}}, {{CAP_RESIDENZA}},
     {{IND_DOMICILIO}}, {{CAP_DOMICILIO}}, {{LUOGO_DOMICILIO}}, {{TIPO_ATTO}}, {{NOTE}}. Nell'avviso «Alcuni dati non sono compilati» contano
     **solo se il modello li usa** (`SEGN_REV26`, secondo parametro di `mergeMancanti`): con un modello di prima l'avviso è identico.
     Per questo nella lettera singola l'avviso arriva dopo aver letto il modello (prima arrivava prima).
  3. **`segnRimasti`**: l'avviso finale elenca ogni {{…}} rimasto nel testo, in qualunque forma.
  ⚠️ **Conseguenza dichiarata**: la riga «Segnaposto non presenti nel modello» del messaggio finale elenca anche i sette nuovi, se il modello non
  li usa. ⚠️ **La cadenza di pagamento resta fuori dalle lettere**, come dice la scheda. ⚠️ Nessun dato, calcolo o dicitura toccati.
  **Provato**: `collaudo/col-rev26.cjs` **15/15** (modello inventato «a parole» con un segnaposto spezzato da Word, confronto con la rev 25 in
  `/col25/`: là {{LUOGO DI RESIDENZA}} restava e non era segnalato; modello di prima: lettera, avvisi e conferma in blocco identici alla rev 25);
  batteria `col-a01-*` e `col-rev21/22/25` come prima (in `col-rev25` la targhetta ora si legge dal file). ⚠️ **Non provato sul modello Word vero** (sta solo nel browser di Christian).
- 🔁 **rev 25 (23/11/2026, analisi delle interconnessioni chiesta da Christian; su `main` dal 23/11/2026: «main»)**: il collegamento in sola
  lettura con Fogli ore aveva due difetti, misurati. (1) **Lettura caduta = giro infinito**: se la lettura dei «TS» falliva (linea
  caduta, permessi, accesso con un account non admin) il `catch` ridisegnava, il ridisegno rifaceva la lettura e così via —
  **431 letture in 2 secondi** sulla rev 24 e la scheda inservibile (una cella non si riusciva a cliccare). Ora, dopo un errore,
  `foSuggerimentiAnno` non riprova prima di **60 s** (`FOfallito`, `FO_RIPROVA`) e non ridisegna. (2) **Suggerimenti vecchi**: restavano
  quelli del primo accesso fino al ricaricamento (interconnessioni B4-09). Ora dopo **5 minuti** (`FOletto`, `FO_SCADE`) si rileggono
  mostrando intanto quelli di prima, e si ridisegna (`foRidisegna`) **solo se sono cambiati** e **mai mentre il cursore è in una
  casella** (si aspetta che esca). Login e scollegamento azzerano anche i due nuovi registri. **Nessuna dicitura, nessun dato, nessun
  calcolo toccati**; in Fogli ore non si scrive niente. **Provato**: `collaudo/col-rev25.cjs` **25/25** (3 cicli di linea caduta e
  3 di modifica in Fogli ore, confronto con la rev 24 in `/col24/`); batteria `col-a01-*` e `col-rev21/22` tutte senza falliti;
  interconnessioni `ic-01-b4` 13/0 + B4-09 parziale (il test non aspetta i 5 minuti: dichiarato).
- 📏 **rev 24 (21/11/2026, Christian: «4 … sistema»; collaudo N19)**: un nome lunghissimo senza spazi (300 caratteri) allargava la
  copertina (2820px su 1500) e la scheda (6481px). Solo CSS, in fondo al `<style>`: `.op-card{min-width:0}` (il cartellino resta
  nella sua colonna e il nome finisce coi puntini, come già previsto da `.on`), `.os` e il nome nella testata della scheda vanno a
  capo (`overflow-wrap:anywhere`, `min-width:0` sul primo blocco della testata). **Misurato**: copertina e scheda larghe come lo
  schermo a 1500 e 390px; con i nomi normali niente cambia (batteria grafica). `REV_FILE` = «rev24».
- 🧾 **rev 23 (20/11/2026, risposte di Christian al collaudo integrato: «2, Christian», «3, aggiungere conferma», «6, correggi,
  tuttavia, in collaboratori, se il debito è effettivamente di 1 centesimo, lascia»)**:
  1. **Autore «Christian»** nei metadati di **tutti e cinque** gli Excel (prima solo il Riepilogo mensile, con «Christian
     Canonica»; gli altri quattro non ne avevano). Anche i `meta` della pagina.
  2. **Nomi dei file secondo la convenzione** «[descrizione] - ggmmmaa - rev23 - HH.MM.ext», senza trattini bassi: funzione nuova
     **`nomeFile(desc,ext)`** con **`REV_FILE`** (da aggiornare a ogni revisione) e `MESI_FILE`, accanto a `rM`. Toccati: backup
     automatico e backup (`.json`), Excel dell'anno, Report liquidazioni (le date con «-» e « al »), Credito per progetto,
     Riepilogo anagrafiche, Riepilogo mensile compensi, lo `.zip` e i `.docx`/`.pdf` dei contratti (`nomeContratto`: la parte
     «Contratto COGNOME anno» e il controllo dei doppioni sono identici, si aggiungono data, revisione e ora).
     ⚠️ **NON toccati i nomi su Google Drive** (servono a ritrovare il backup). ⚠️ La schermata di recupero diceva il vecchio nome
     del backup automatico: ora dice il nuovo e ricorda che quelli di prima si chiamano `backup_operatori_occasionali.json`.
  3. **«Annulla rettifica» chiede conferma** (ore e importo che tornano a zero; finché non si salva si recupera ricaricando).
  4. **Mesi allineati in alto anche col «TS» sotto**: la regola della rev 20 `th.month-hdr{vertical-align:top}` era battuta da
     `.tbl-dense th{…vertical-align:middle}` (stessa forza, scritta dopo). Aggiunta `.tbl-dense th.month-hdr{vertical-align:top}`.
  5. **La fascia «A DEBITO» per € 0,01 RESTA, di proposito**: nel caso del collaudo (75 h a 22,99 liquidate in due righe) si sono
     pagati 172,43 + 1.551,83 = **1.724,26** contro **1.724,25** maturati: il centesimo in più è stato pagato davvero.
  ⚠️ **Diciture nuove, scritte da Claude**: la conferma di «Annulla rettifica» e la frase sul nome del backup nel recupero.
  **Provato**: batteria `col-a01-*` (R09, R10, K04, T11, F15, G-TSall ora superati; L05b aggiornato alla decisione).
  Storia: rev 22 · 19nov26 (approvata da Christian e portata su `main` il 19/11/2026: «main per le tre app»).
- ✍️ **ENTRANDO IN UNA CASELLA NUMERICA IL CONTENUTO SI SELEZIONA TUTTO** (rev 22, 19/11/2026, **approvata da Christian e portata su `main` il 19/11/2026: «main per le tre app»**;
  richiesta di Christian: «consenti, quando entro in una cella per compilare le ore, che la precedente
  scritta si selezioni tutta e io ci scriva sopra»).
  - **Come**: funzione nuova **`selTutto(el)`** (accanto a `fcl`), chiamata in fondo a **`fcl`**, cioè **dopo** quello
    che `fcl` fa già (ricorda `data-ini`, svuota lo zero): con un `setTimeout 0` seleziona tutto il testo
    (`setSelectionRange`, ripiego su `select()`). Col mouse alcuni browser tolgono la selezione al rilascio del tasto:
    due ascoltatori globali (`mousedown`/`mouseup`, in cattura) impediscono **solo il primo rilascio** dopo l'ingresso
    (`_selAppena`), così **un secondo clic posiziona il cursore** come sempre. Il **Tab** selezionava già (lo fa
    `applyTabOrder`): resta com'era. Se il **primo tasto arriva prima** del `setTimeout` (pagina occupata), un
    ascoltatore `keydown` in cattura fa la selezione **subito** (`selOra`) e annulla quella in attesa: senza, il
    carattere appena battuto veniva selezionato e sostituito dal successivo («12,5» → «2,5»; misurato sulla prima
    stesura, controllo T21, e chiuso prima del commit finale).
  - **Caselle toccate**: tutte quelle con `onfocus="fcl(this)"` — ore mensili (`.edit-cell`), residuo iniziale del
    servizio, ore e €/h delle liquidazioni (`.rate-in`), tariffa del servizio (`.rate-in`), «Imp. contratt. pred.»
    (`.rate-hdr`), «Rettifica credito» Ore e Importo € — più la **data della liquidazione** (`.date-cell`), che non
    aveva `onfocus` e ora ha `onfocus="selTutto(this)"` (**non** `fcl`: una data non va svuotata).
  - **NON toccate**: le caselle di testo libero (nome del servizio, attribuzione della liquidazione, anagrafica, atti),
    le date dell'anagrafica, degli atti e della finestra *Report per data*, i moduli *Nuovo Operatore* / *Nuovo anno*.
  - ⚠️ **Nessun valore cambia**: `blurFmt` con `data-ini`, `raw()` (il meno scartato) e `dtRifiuta` sono **identiche**.
    Entrare e uscire senza scrivere non riformatta; un negativo in archivio resta col meno.
  - **Provato in esecuzione** (`collaudo/col-rev22.cjs`, **25 superati su 25** (23 + V00/V01 + T21), zero errori di pagina, confronto diretto
    con la rev 21 dove il clic lasciava il cursore senza selezione): clic su 12,50 → tutto selezionato, «7» lo
    sostituisce e ✔ Salva scrive 7; Tab seleziona la casella dopo; secondo clic posiziona il cursore; pressione lunga
    di 300 ms tiene la selezione; tocco a 390px seleziona; casella a zero svuotata e di nuovo «0,00»; «-45,50» entra/esce
    intatto; «-3» → 3; data selezionata, «31/02/2026» rifiutata, «20/03/2026» accettata; attribuzione (testo) senza
    selezione. Batteria `col-a01-*` e `col-rev21.cjs` **identiche alla rev 21** (vedi `collaudo/LEGGIMI.md`).
  - ⚠️ **Non verificato**: Safari/iOS veri (provato su Chromium, anche in modalità tocco).
- 🧾 **SEI CORREZIONI DAL COLLAUDO DI LIVELLO A** (rev 21, 19/11/2026, nulla osta di Christian dopo il
  collaudo integrale; il punto 6 su sua decisione esplicita: «il rimborso dà il 160 €, l'80%»).
  **Approvata da Christian e portata su `main` il 19/11/2026 («Main»).**
  1. 🔴 **Ritenuta del TOTALE = somma delle righe** (Christian: «la somma delle righe»). In `compLiq` il
     totale era `rM(totLordo*0.20)`, mentre ogni riga arrotonda la sua `rM(lordo*0.20)`: il TOTALE
     poteva differire di 1-2 centesimi e `lordo − rit ≠ netto`. Ora `totRit` si **somma** riga per
     riga (`totRit=rM(totRit+rit)`). Si propaga da sé a scheda (riga TOTALE), Excel dell'anno (Riepilogo,
     SALDO delle Liquidazioni, **Certificazioni**). *Per mese* e *Per data* sommavano già le righe.
     **Misurato**: caso del collaudo **350,87 → 350,89** (lordo 1.754,35 − 350,89 = netto 1.403,46);
     su 406 anni casuali cambiano **72** totali di ritenuta, **0** differenze su righe, credito, residui,
     `bkResid`, `compOre` e ogni altro campo di `compLiq` rispetto alla rev 20.
     ⚠️ **Solo questa riga di `compLiq` è stata toccata**; `bkResid` e il calcolo dei residui no.
  2. 🔴 **Omonimi identici non si sommano più nel «TS»**. In `foCostruisciAnno` l'ambiguità scattava
     solo con nomi **scritti diversi** sulla stessa chiave: due account «BIANCHI ANNA» davano un unico
     «TS 8». Ora si contano gli **account (uid)** worker/editor per chiave: con **due o più** e dati
     nell'anno → «TS ?». ⚠️ **I light non sono account**: le righe-materia della stessa persona (stesso
     nome) **si sommano ancora**, e un account + una riga light con lo stesso nome pure (come rev 18).
     Due omonimi **senza ore** nell'anno non mostrano niente.
  3. 🔴 **Import con la forma giusta ma il contenuto rotto → pagina bianca**. `[{"name":"X"}]` passava
     `paionoOperatori`. Ora, **prima** di sostituire: `strutturaOperatori` (dentro `scarta`) pretende
     `years` oggetto, anni oggetto, `services`/`payments` in elenco, `hours` in elenco, pagamenti
     oggetto, nome/foglio testo; completa **solo** ciò che completava già `ld` (elenchi mancanti, tariffa
     del servizio) e converte i backup antichissimi `rate_2025`/`rate_2026`; poi `provaDisegno` disegna a
     secco copertina e ogni scheda **su una copia**. Il motivo finisce nell'avviso («Errore: Formato non
     valido: il collaboratore n. 1 (X) non ha gli anni (years). Non ho toccato niente.»). In più una
     **rete di sicurezza** (`impFoto`/`impRimetti`) in `impJSON` e `doRecoveryRestore`: se il primo
     disegno dopo l'import va in errore, si rimettono archivio, modello, listino e codici comune e si
     avvisa («Import annullato: … Ho rimesso tutto com'era prima.»). ⚠️ I percorsi di **Google Drive**
     non sono provabili al banco: `driveLoad` passa da `scarta`, quindi ne eredita la validazione
     strutturale; `doRecoveryDrive` **non è stato toccato**.
  4. 🟠 **Date impossibili**: `31/02/2026` diventava `03/03/2026` (il `Date` di JavaScript). Ora
     `parseDT` controlla che il giorno esista (`dtParti`, `dtImpossibile`) e `dtRifiuta` respinge la data
     con un avviso breve rimettendo la casella **com'era** (liquidazioni via `blurDT`, report *Per data*,
     atto in blocco, anagrafica, atti). Un testo che non è una data resta come prima (rosso).
     ⚠️ Il formato in cui le date sono salvate **non cambia**; una data impossibile **già in archivio**
     non viene toccata (resta rossa).
  5. 🟠 **Anno scritto come testo nei Fogli ore**: un `timesheets` con `year:"2026"` era ignorato (la
     lettura per anno numerico trovava gli altri e non guardava oltre). Ora si leggono insieme
     `year==2026` e `year=="2026"` senza doppioni, e si confronta come **numero**; il mese con
     `parseInt` dopo `trim` (`"04"` → 4). Se nessuna delle due trova niente, si legge tutto come prima.
  6. 🔴 **Rimborso = 80% anche nei report** (Christian, 19/11/2026). La **scheda** dava già 160 € per
     10 h × 20 € col pallino (lordo e ritenuta 0, credito che scende del lordo pieno); *Per data* e
     *Per mese* (e i loro Excel) davano **200**. Ora `netto = rM(calcL*0.80)` anche lì; «di cui rimborsi»
     lo segue. **Misurato**: Per data 200 → **160**, Per mese febbraio netto 319,72 → **279,72** e «di cui
     rimborsi» 200 → **160**; pagamenti senza pallino **identici** alla rev 20. La nota in fondo a
     *Per mese* («il loro netto è incluso nella colonna Netto») resta vera e **non è stata toccata**.
  - ⚠️ **Diciture nuove, scritte da Claude**: l'avviso «Data impossibile: «…» non esiste nel calendario.
    La casella è rimasta com'era.», i motivi dopo «Formato non valido: …» e l'avviso «Import annullato:
    …». Nessuna dicitura esistente toccata.
  - **Provato in esecuzione** (`collaudo/col-rev21.cjs`, **53 controlli superati + 1 informativo, 0
    falliti**, confronto diretto con la copia congelata della rev 20). Batteria `col-a01-*`: base
    **46/47** + 1 parziale · calc **31/35** · dati **27/28** + 1 non verificato · import2 **4/4** · ts
    **22/23** · graf **46/47** · contr **14/15** · limiti **7/7**. ⚠️ **Due attese aggiornate, non
    aggirate**: `C03` (targhetta scritta a mano: ora si legge dal file) e `K07` (pretendeva la data
    impossibile «in rosso» ma salvata: ora pretende il rifiuto). I falliti rimasti sono **gli stessi
    della rev 20**: L05b (fascia «A DEBITO» per 0,01 €), R09/R10/K04 (autore e nomi dei file), F15 e
    G-TSall (`vertical-align` dei mesi misurato **middle**, non top, già nella rev 20).
- ☁️ **COLLABORATORI SUGGERISCE LE ORE DAI FOGLI ORE, ANCHE I LIGHT MENSILI** (rev 18, 14/11/2026,
  richiesta di Christian: «l'app collaboratori deve leggere le ore degli operatori anche light
  mensili e deve suggerirmele come già succede nel tabellone dell'app dipendenti». Sue due scelte:
  **«Login admin in Collaboratori»** e il suggerimento **«sopra le celle, in piccolo»**).
  - 🔴 **Prima la rev 18, Collaboratori NON aveva nessun collegamento cloud** (solo PIN +
    `localStorage`) e le ore mensili erano solo quelle scritte a mano. Ora, come fa il **Tabellone
    di Dipendenti** con la sua riga di confronto, legge **in SOLA LETTURA** le ore dai fogli ore e
    le mostra come **suggerimento non vincolante**.
  - **Che cosa legge** dal Firebase di Fogli ore (`spazio-ireos-foglio-ore`): `users` +
    `timesheets` (operatori **normali**: somma dei giorni, con i **formati orari storici**
    `900`/`130`/`14.30`/`14h30`/`9` e l'**assenza contata una volta sola** per giorno = 0 ore) **e**
    `lightsheets` (operatori **light**, già mensili). ⚠️ **È la cosa che nemmeno Dipendenti fa**:
    il suo confronto esclude i light; qui ci sono. Giugno light è **spezzato inv/est** (`ci5`+`ci6`)
    e i due si **sommano**. Una persona può avere **più righe-materia** nei light: si sommano.
  - **Login admin** (scelta di Christian): nuovo SDK Firebase 10.12.2 compat + un gruppo
    **«FOGLI ORE»** in copertina col pulsante **«☁ Collega Fogli ore»** → chiede mail+password
    dell'account **admin** `spazioireos@gmail.com` (le regole di Fogli ore lasciano leggere le ore
    altrui, `timesheets` e `lightsheets`, **solo all'admin**). La sessione Firebase persiste da sé;
    da collegato il pulsante diventa **«☁ Fogli ore ✓»** e scollega. ⚠️ **Il PIN locale resta** e la
    sessione Firebase sta nelle chiavi di Firebase, **fuori** da `spazioireos_opoc`: il **backup JSON
    non cambia di una virgola**.
  - **Dove compare**: nella scheda, nell'intestazione di **ogni mese** (sopra la colonna delle
    celle editabili), in piccolo e in **grigio** (`#64748b`; rev 20: era blu): **«TS N»** (rev 19: era «FO», rinominato per il kng — TS = foglio ore di un operatore) = ore dai fogli ore per quella persona quel
    mese (normali + light). Classe `.fo-sugg` (dentro la tabella densa, dove le misure piccole sono
    l'eccezione dichiarata del §10.6). ⚠️ **rev 20**: i nomi dei mesi sono allineati in alto
    (`th.month-hdr{vertical-align:top}`) così quelli col «TS» sotto non risultano più alzati; il
    «TS ?» degli omonimi resta **ambra** (`#b26a00`) perché è un avviso. Compare **solo** da collegato e **solo** se il valore > 0;
    scollegato o senza abbinamento **non compare niente**. **Nessuna cella viene riempita e nessun
    calcolo (importo/liquidazione) cambia.**
  - 🔑 **Abbinamento per NOME** (COGNOME NOME) con `foChiave` (come Dipendenti ver149: ignora
    accenti e apostrofo in fine di parola). ⚠️ È la **stessa fragilità documentata**: due
    **omonimi** non si possono distinguere → mostra **«TS ?»** invece di indovinare. Non esiste
    nessun codice condiviso raggiungibile da qui (il codice-operatore sta nei dati di *Dipendenti*).
  - ⚠️ **Diciture nuove, scritte da Claude**, su autorizzazione esplicita di Christian: il gruppo
    «FOGLI ORE», il pulsante, la riga di legenda sotto «ORE EFFETTUATE» e il «TS»/«TS ?» (rev 19: era «FO»).
    ⚠️ **«ORE EFFETTUATE» e le altre diciture storiche NON sono state toccate.**
  - **Funzioni nuove** (modulo in fondo allo `<script>`): `foNorm`, `foChiave`, `foNomeUtente`,
    `foParseMin`, `foOreEntry`, `foAggMese`, `foLightMese`, `foLeggiUtenti`, `foCostruisciAnno`,
    `foSuggerimentiAnno`, `foSuggDi`, `foFmtOre`, `foInit`, `foLogin`, `foLogout`, `foBottoneHTML`.
    L'anno si legge **una volta** e si mette in cache (`FOcacheAnno`); la lettura è asincrona e poi
    ridisegna. Se la lettura cade, il suggerimento **semplicemente non compare** (nessun errore a
    video). ⚠️ **Da ricordare**: `foAggMese`, `foParseMin`, `foChiave` sono il **gemello** di quelle
    di Dipendenti — se un giorno cambiano lì, allineare qui.
  - **Provato in esecuzione** (`col-fo.cjs`, **12 controlli su 12**, banco **fake-Firebase**, zero
    errori di pagina): il pulsante compare; il login porta a «collegato»; ROSSI MARIO Gen **7**
    (4+1 il g2, 2 il g5, FERIE il g8 una volta) e Mar **8**; VERDI GIULIA light Gen **6** (due
    materie), **Giu 5 = inv 3 + est 2**, Lug **4**; omonimo con accento → **«TS ?»**; nessun
    abbinamento → niente; scollegato → niente; il backup dati **non contiene** «firebase»/«fogliore».
    ⚠️ **Non verificato con Firebase vero**: le prove girano con una finta Firestore.
  - **Batteria storica rieseguita sulla rev 18, ZERO falliti nuovi**: `mxop-1` **46/0** · `mxop-2`
    **54/0** · `mxop-3` **49/0** · `g2-opoc` **9/0** · `g2b-opoc` **13/0** · `rev11` **8/0** ·
    `rev14op` **15/0** · `rev15op` **15/0** · `sc-op-rev12c` **7/0** · `ic-fix3` **13/0** ·
    `col-fo` **12/0**. ⚠️ In **`mxop-1`** l'attesa **A03** era invecchiata: contava **17** pulsanti
    in copertina; il nuovo gruppo FOGLI ORE ne aggiunge uno → **18** in **cinque** gruppi.
    **Aggiornata, non aggirata.** ⚠️ `rev17op` non rieseguito (richiede il banco rev16 congelato,
    non ricostruito; non tocca nulla di questa modifica).
  - ⚠️ **L'isolamento dei DATI resta**: Collaboratori continua a scrivere **solo** le proprie
    chiavi `spazioireos_opoc*` e **non scrive MAI** su Fogli ore. Cambia solo che ora **legge**
    Fogli ore (e carica l'SDK Firebase da gstatic). La scheda «ISOLAMENTO CONFERMATO» della rev 13
    più sotto va letta con questa avvertenza.
- **Leggibilità (rev 2, 31/10/2026)**: blocco in fondo al `<style>`. Testo base a 15px, nessuna
  scritta sotto i 12px (c'erano 78 misure sotto i 10px), grigi chiari (#999/#aaa/#bbb) portati a
  `#4b5563`, caselle e pulsanti alti almeno 40px, bordo blu sulla casella attiva. Le misure
  minuscole sono dentro l'attributo `style`, perciò si recuperano con `[style*="..."]` e
  `!important`. Misurato dopo: **zero** bersagli sotto i 40px.
- 🎨 **Colori (rev 3, 03/11/2026)** — passata di *frontend-design* chiesta da Christian. Via la
  palette "Material" presa in prestito, dentro la stessa scala blu di Dipendenti:
  `#2f6fae` testata, `#1f4e82` barra della scheda, `#5a9ce2` filetto dei cartellini,
  `#64748b`/`#475569` per i grigi. **Il magenta/cremisi della pulsantiera Contratti è sparito**
  (`#880e4f`, `#ad1457`, `#c2185b` → blu). Ora il colore dice **che tipo di azione è**: blu =
  dati e contratti, verde = report, grigio = anagrafiche, **rosso solo per cancellare**.
  I quattro bordi pastello dei gruppi sono diventati un bordo neutro `#d7dde5`: a distinguere il
  gruppo è il colore del titolo.
- **Etichette più grandi (rev 3)**: tolti i `text-transform:uppercase` dal CSS delle etichette
  (`.kpi .kl`, `.op-card .sv .sl`, `.sec-lbl`), che sono passate da 9-10px a 12,5px.
  ⚠️ **Le parole non sono state cambiate**: il 03/11/2026 Christian ha chiesto di rimettere
  esattamente le sue diciture (`OPERATORI OCCASIONALI`, `DATI`, `ANAGRAFICHE`, `CONTRATTI`,
  `REPORT`, `CADENZA DI PAGAMENTO`, `DA IMPOSTARE`), ed è stato fatto. Vale la regola permanente
  al §10.6: **le diciture non si toccano**.
  ⚠️ **NON toccare le targhette della cadenza** (`MENSILE`, `BIMESTRALE`, `01FEB/01LUG`…):
  `CADPAG_OPTS` contiene **valori salvati nei dati** di ogni collaboratore, non etichette —
  cambiarli altererebbe i dati.
- 🔴 **IL ROSSO SIGNIFICA PERICOLO, e basta** (da rev 4, 03/11/2026; ⚠️ **eccezione dalla rev 35**: il pulsante «✔ Salva» è rosso vivo con la scritta gialla in tutte le app, decisione di Christian del 16/12/2026). Prima il rosso era anche
  decorazione: fascia «ANNO 2026» `#A72920`, fascia «ORE EFFETTUATE` `#DC143C`, cornice degli
  anni pari `#7b1f2e`, l'anno nella frase «Il credito … viene da». Con lo stesso rosso dei
  pulsanti che cancellano, l'allarme non si distingueva più. Ora: titolo dell'anno `#1f4e82`,
  le due fasce di sezione su `#eef5fc` con scritta `#1f4e82`, cornici degli anni `#1f4e82`
  (pari) e `#64748b` (dispari). **Il rosso resta solo** sul pulsante *Elimina*, su *Azzera
  credito residuo* e sulla fascia «ATTENZIONE: L'OPERATORE È A DEBITO» — che è un allarme vero.
  Non rimetterlo altrove.
- **Zeri leggibili (rev 4)**: `.zero` e `.zero-val` erano `#c8ced6`, che sul bianco si stacca
  meno di 2 volte (ne servono 4,5): ora `#64748b`. Restano riconoscibili come "vuoto" ma si
  leggono.
- 📐 **Righe compatte e «Adatta larghezza»** (rev 5, 03/11/2026). Dentro la scheda l'anno non
  entrava più in una schermata. Due interventi, in fondo al `<style>` e nella barra di
  navigazione:
  - **solo dentro le tabelle** le caselle scendono da 40 a 28px e le celle hanno meno imbottitura
    (`table input,table select{min-height:28px}`, `table th{padding:2px 5px}`,
    `table td{padding:1px 4px}`). ⚠️ **Fuori dalle tabelle non cambia niente**: pulsanti e
    caselle restano alti 40px, come vuole il blocco leggibilità della rev 2. Misurato: righe da
    41-47px a 19-40px, scheda da 943 a 864px di altezza.
  - **`fitW()`** (pulsante *⤢ Adatta larghezza*) rimpicciolisce `.sheet-body` con `zoom` quanto
    basta perché la tabella più larga entri, **verificando davvero** dopo ogni passo (bordi e
    imbottiture ingannano il conto: senza la verifica si fermava a 0,97 e l'ultima colonna
    restava tagliata; con la verifica arriva a 0,94 ed entra). `zoom100()` torna alla misura
    normale. La misura scelta si ricorda in `localStorage` (`spazioireos_opoc_zoom`, limitata fra
    0,4 e 1) e si riapplica a ogni ridisegno della scheda, non sulla copertina.
- 🔠 **I numeri che scrivi sono il dato** (rev 6, 03/11/2026, Christian: «le celle per
  inserimento ore contengono numeri troppo piccoli»). Le ore, le date e le tariffe scritte a mano
  erano a **13px in tondo**, più piccole del testo intorno (15px): la cosa meno leggibile della
  tabella era proprio il dato. Ora `.edit-cell input`, `.date-cell input`, `.rate-in` e
  `.rate-hdr` sono a **15px in neretto**, così si staccano dai numeri **calcolati** dall'app, che
  restano a 12-13px. Le righe non si sono alzate (restano 21-43px). Il nome del servizio resta a
  11px: ha uno `style` in riga con `!important` scritto dal JavaScript, e per cambiarlo
  servirebbe toccare il codice che disegna la riga — **non fatto**, non era richiesto.
- 🚫 **NIENTE NEGATIVI, E AVVISO SUI NOMI DOPPI** (rev 11, 09/11/2026, due risposte di Christian
  alla ricognizione: «**A4**: vieta sempre i negativi nelle celle compilabili da me» e «**A5**:
  avviso non bloccante»).
  - **A4** — il collaudo aveva misurato che **`-5`** nelle ore **sottraeva** (riga da 50,00 a
    45,00 ore, importo 1.057,50 €) **senza nessun avviso**. La correzione è in **`raw()`**, il
    punto **unico** da cui passano tutti i numeri scritti a mano: non accetta più il segno meno.
    ⚠️ **Verificato prima di toccarlo** che tutte le chiamate di `raw()` sono su **valori di
    caselle** (`this.value`, `el.value`, `inputs[i].value`): nessuna legge un dato salvato,
    quindi **le rettifiche calcolate dall'app non sono toccate** (`azzeraCredito` usa
    `parseFloat`, non `raw`).
    ⚠️ **I valori negativi già nei dati NON vengono cambiati**: si impedisce solo di scriverne.
  - **A5** — due collaboratori con lo **stesso nome** venivano accettati in silenzio. Ora
    `creaOp()` avvisa: «Esiste già un collaboratore con questo nome … Puoi crearlo lo stesso, ma
    nell'elenco saranno difficili da distinguere. Vuoi crearlo?» ⚠️ **Non bloccante**:
    rispondendo **sì** si crea. ⚠️ **Dicitura nuova, scritta da Claude.**
  - **Provato in esecuzione** (`rev11.cjs`, **8 controlli su 8**, zero errori di pagina): `-7`
    battuto diventa `7,00`, `-12,5` incollato diventa `12,50`, `8,5` entra come prima; con un
    nome già esistente compare l'avviso, rispondendo **no** il collaboratore non si crea (3 → 3)
    e rispondendo **sì** sì (3 → 4).

- ⌨️ **LA VIRGOLA NON VIENE PIÙ INGOIATA, E LE FINESTRE SI LEGGONO** (rev 16, 11/11/2026,
  due risposte di Christian ai punti **1** «correggi» e **2** «ok» del collaudo generale).
  - 🔴 **1 — «22,99» nel «Costo orario €» diventava 2299**, cioè un errore di **×100 in
    silenzio**: 10 ore facevano **€ 22.990,00** invece di € 229,90. La causa non era `raw()`,
    che la virgola la sa leggere, ma le due caselle **`#nR`** (modulo *Nuovo Operatore*) e
    **`#nyR`** (*Nuovo anno*), che erano **`<input type="number">`**: un campo di quel tipo
    **ingoia la virgola** prima che il JavaScript la veda, e a `raw()` arrivava già `"2299"`.
    Ora sono **`type="text" inputmode="decimal"`**: il testo arriva intero a `raw()`, che era
    e resta il punto unico in cui si legge un numero scritto a mano, e sul telefono la
    tastiera numerica compare lo stesso.
    - ⚠️ **PREESISTENTE**, misurato identico su rev 7, rev 13 e rev 15.
    - ⚠️ **`#nYr` NON è stato toccato**: è l'**anno**, non ha decimali, e lì `type="number"`
      va bene. È rimasto l'unico `type="number"` su una casella di dati in tutte e quattro le
      app.
    - ⚠️ **Il divieto dei negativi della rev 11/rev 12 resta**: `raw()` scarta il segno meno
      come prima (verificato: `-5` battuto entra come `5,00`).
    - **Misurato in esecuzione** (`col-B2-virgola`, **7 controlli su 7**): `22,99` → tariffa
      **22,99** e 10 ore = **€ 229,90**; `22.99` col punto → identico; `1234,56` → 1234,56;
      `-10` → 10; vuoto → il valore di riserva 18; e nel *Nuovo anno* `23,75` → **23,75**
      (nella rev 15 faceva 2375).
  - 👁️ **2 — le 13 scritte a 11px nelle finestre**: `.modal label` e `.modal .cf-info` erano
    **regole di classe**, e il blocco della rev 8 non le vedeva perché copre solo le misure
    scritte nell'attributo `style`. Erano in **Nuovo Operatore** (5), **Nuovo anno** (7) e
    **Report per data** (1), sotto il minimo di 12,5px del §10.6. Ora il blocco nuovo le porta
    a **12,5px**, con la stessa esclusione `:not(table *)` di sempre.
    ⚠️ **Dentro le tabelle non cambia niente**: lì valgono le righe basse della rev 5, i numeri
    in neretto della rev 6 e il −40% della rev 7.
    **Misurato** (`col-G2-finestre`, **29 controlli su 29**): le scritte sotto i 12,5px nelle
    sette finestre passano da **13 a ZERO**; le **righe delle due tabelle dense restano
    23·23·19·23·23·21**, identiche; le finestre non sbordano a **390px**; i comandi sotto i
    40px fuori dalle tabelle restano **zero**.
  - **Batteria rieseguita sulla rev 16, ZERO falliti**: `mxop-1` **46/0** · `mxop-2` **54/0** ·
    `mxop-3` **49/0** · `rev11` **8/0** · `rev14op` **15/0** · `rev14opb` **7/0** · `rev15op`
    **15/0** · `fix-b45` **8/0** · `g2-opoc` **9/0** · `g2b-opoc` **13/0** · `ic-fix3` **13/0** ·
    `sc-op-rev12c` **7/0** · `col-A` **27/0** · `col-B` **20/0** · `col-D` **24/0** · `col-E`
    **20/0** · `col-G` **29/0** · `col-H` **11/0** · `col-I` **27/0** · `col-K` **27/0**.
    ⚠️ In **tre** script l'attesa della targhetta era scritta a mano («rev 15 · 10nov26»): resa
    **dinamica** (si controlla solo che la targhetta ci sia e abbia la forma giusta), così non
    invecchia più. **Aggiornate, non aggirate.**

- 🔴 **COLLAUDO GENERALE DEL 11/11/2026 — UN DIFETTO GRAVE PREESISTENTE, TROVATO E NON
  CORRETTO** (serve la decisione di Christian). Per il resto la rev 15 ha retto: **~500 controlli
  superati**, batteria storica **258/0** (i 3 «falliti» sono fragilità note degli script),
  **zero errori di pagina**, calcoli (ore, tariffe, **ritenuta d'acconto 20%**, residui «a
  secchi» fra anni) **identici al centesimo** a un ricalcolo fatto a mano su 6 combinazioni,
  isolamento completo dalle altre app (tocca **solo** le proprie chiavi), **nessun Firebase**,
  **nessun dato personale** nel file, grafica confermata a 390 · 768 · 1280 · 1700px (righe
  dense **23·23·19·23·23·21**, **zero** comandi sotto i 40px fuori dalle tabelle).
  1. 🔴 **«22,99» BATTUTO NEL «Costo orario €» DIVENTA 2299**, cioè un errore di **×100 in
     silenzio**. Le caselle `#nR` (modulo *Nuovo Operatore*) e `#nyR` (*Nuovo anno*) sono
     **`<input type="number">`**, e un campo di quel tipo **ingoia la virgola**: restano le sole
     cifre, e `raw()` — che la virgola la saprebbe leggere — riceve già `"2299"`. Misurato:
     10 ore diventano **€ 22.990,00** invece di € 229,90; `#nyR`: `23,75` → **2375**.
     Col **punto** (`22.99`) la stessa casella è corretta.
     ⚠️ **PREESISTENTE**, misurato identico su **rev 7, rev 13 e rev 15**, e in Chromium con
     locale **en-US** *e* **it-IT**. ⚠️ **Non verificato su un Chrome di sistema italiano**: lì
     il campo potrebbe accettare la virgola, quindi la gravità reale dipende dal browser.
     ⚠️ È la stessa porta che la rev 12 dichiarava chiusa: il divieto dei **negativi** è stato
     chiuso davvero (`-10` → 10), la **virgola** no. Il §10.2 chiede il contrario.
     ✅ **CHIUSO dalla rev 16** (Christian: «correggi»): vedi la scheda ⌨️ qui sopra.
     🔎 Le altre tre app **non hanno questo problema**: `type="number"` su caselle di dati
     esiste **solo qui** (3 casi; il terzo, `#nYr`, è l'anno e non ha decimali).
  2. 🟠 **13 scritte a 11px in tre finestre di dialogo** (§10.6: minimo 12,5px fuori dalle
     griglie dense): **Nuovo Operatore** 5, **Nuovo anno** 7, **Report per data** 1. Sono le
     regole di **classe** `.modal label{font-size:11px}` e `.modal .cf-info{font-size:11px}`,
     che il blocco della rev 8 non vede perché copre solo le misure scritte nell'attributo
     `style`. È la stessa famiglia del difetto B4 chiuso dalla rev 10. **PREESISTENTE** (rev 7 e
     rev 13 identiche). Le altre quattro finestre sono a posto.
     ✅ **CHIUSO dalla rev 16** (Christian: «ok»): vedi la scheda ⌨️ qui sopra.
  3. 🟡 Osservazioni senza intervento: somma dei «secchi» a video **8.026,70 €** contro residuo
     **8.026,69 €** (un centesimo, arrotondamento riga per riga, i dati sono giusti); ogni
     ✔ Salva scarica da sé un file di backup (rete di sicurezza storica, non un salvataggio
     automatico dei dati); il PIN è in chiaro in `spazioireos_opoc_pin` (protegge la schermata,
     non i dati).
     🚫 **IL PIN È CHIUSO il 12/11/2026: «no assolutamente hash».** Resta in chiaro, per sua
     decisione: **non riproporlo.**

- ⚖️ **IL RIQUADRO DEL CREDITO QUADRA, E LE DUE CASELLE DELLA RETTIFICA SI MUOVONO INSIEME**
  (rev 17, 12/11/2026, due risposte di Christian: **1** «sistema» (il centesimo) e **2**
  «**insieme**» (la Rettifica credito)).
  - 📐 **1 — la QUADRATURA del riquadro «Il credito ‹anno› viene da:».** Le righe sono
    `ore × tariffa` arrotondate **una per una**, mentre il credito residuo nasce da
    **un'altra catena** di arrotondamenti (`compOre` → `dispImp` → `impRes`): la somma poteva
    differire di **un centesimo**. Ora si arrotonda ogni riga e **il centesimo che resta si mette
    sulla riga più grande**, come si fa in contabilità, così le righe sommano **esatte** al
    credito. **Misurato**: con una liquidazione da 10 h a 20,50 il riquadro passa da **92,25**
    (contro un credito di 92,26) a **92,26 = 92,26**; nel caso sano resta **5.287,71 = 5.287,71**,
    identico.
    - ⚠️ **Si tocca SOLO quello che si vede**: la quadratura sta nel **disegno del riquadro**
      (riga ~1457), **non** in `bkResid`, che alimenta anche il **riporto fra gli anni** e
      l'**export Excel**. Il motore dei residui «​a secchi» non è stato toccato.
    - ⚠️ Si distribuisce **solo se lo scarto è di pochi centesimi** (fino a 0,05): se fosse
      grande, le righe restano come sono. Serve per il caso qui sotto.
  - ⚖️ **2 — le due caselle della «Rettifica credito» viaggiavano su BINARI SEPARATI.**
    `rettOre` consumava i secchi ma **non** abbassava l'importo residuo; `rettImp` abbassava
    l'importo residuo ma **non** toccava i secchi. Usandone **una sola** il riquadro in euro
    contraddiceva il credito **dell'intera rettifica** (misurato sulla rev 16: scrivendo
    **24,39 ore** il credito restava **2.050 €** e il riquadro diceva **1.550,01 €**; scrivendo
    **500 €** il credito scendeva a **1.550 €** e il riquadro diceva ancora **2.050 €**), e
    **niente a video lo diceva**.
    - **Ora si muovono INSIEME**: scritte le **ore** si ricalcola l'**importo**, scritto
      l'**importo** si ricalcolano le **ore**. Funzioni nuove **`rettSommaSecchi`**,
      **`rettImpDaOre`**, **`rettOreDaImp`** e i due gestori **`rettSetOre`** / **`rettSetImp`**.
    - 🔑 **Il valore si ricava dal MOTORE, non da una formula riscritta a mano**: si misura
      di quanto scendono i secchi con quelle ore (`bkResid` chiamata due volte, con e senza la
      rettifica) e quello è l'importo. Così la conversione segue **da sé** l'ordine di consumo
      dei secchi e le loro **tariffe diverse**: **misurato**, 15 ore su due servizi a 20,50 e 30
      danno **355,00 €** (10×20,50 + 5×30), e all'incontrario **355,00 € tornano 15,00 ore**.
      Il verso inverso si trova **per bisezione** sulla stessa funzione (cresce ed è lineare a
      tratti): nessuna formula duplicata, quindi non può scostarsi dal motore.
    - ⚠️ **`bkResid`, `compLiq`, `azzeraCredito` e `resetRettifica` NON sono stati toccati**:
      quei due pulsanti scrivevano già **entrambe** le rettifiche insieme. **Verificato**:
      «Azzera credito residuo» chiude ancora il saldo a **zero ore e zero euro**, e «Annulla
      rettifica» le azzera entrambe.
    - ⚠️ **Il collegamento si fa quando SCRIVI**, non a ogni ridisegno: una coppia
      **già in archivio** scritta con una casella sola (prima della rev 17) **resta com'è**
      finché non si tocca una delle due caselle — allora si riallineano. Non si riscrive niente
      alle spalle di Christian.
    - ⚠️ **Conseguenza dichiarata**: la conversione dipende dai secchi, quindi dalle
      liquidazioni registrate **in quel momento**. Aggiungendo **dopo** una liquidazione, la
      coppia salvata può non essere più esatta al centesimo: si riallinea riscrivendo una delle
      due caselle.
    - ⚠️ **Il divieto dei negativi della rev 11/rev 12 resta**: **misurato**, un «-10» nelle
      ore entra come **10** (e l'importo diventa 205,00); rimettendo **0** si azzerano entrambe.
    - ⚠️ **Nessuna dicitura è stata toccata**: le due caselle si chiamano ancora *Ore* e
      *Importo €*, i suggerimenti sono quelli di prima, e non è stato aggiunto nessun testo.
  - **Provato in esecuzione** (`rev17op.cjs`, **23 controlli su 23**, zero errori di pagina), con
    il **confronto diretto** sulla copia congelata della rev 16: tutti e quattro i casi misurati
    sulla rev 16 si riproducono, e sulla rev 17 **quadrano**.
  - **Batteria rieseguita sulla rev 17, ZERO falliti**: `mxop-1` **46/0** · `mxop-2` **54/0** ·
    `mxop-3` **49/0** · `rev11` **8/0** · `rev14op` **15/0** · `rev14opb` **7/0** · `rev15op`
    **15/0** · `rev17op` **23/0** · `fix-b45` **8/0** · `g2-opoc` **9/0** · `g2b-opoc` **13/0**
    · `ic-fix3` **13/0** · `sc-op-rev12c` **7/0** · `col-A` **27/0** · `col-B` **20/0** ·
    `col-B2` **7/0** · `col-B3` **3/0** · `col-C` **20/0** · `col-D` **24/0** · `col-E`
    **20/0** · `col-G` **29/0** · `col-G2` **29/0** · `col-H` **11/0** · `col-I` **27/0** ·
    `col-J` **13/0** · `col-K` **27/0**.
    ✅ **La grafica non si muove**: `col-G` e `col-G2` restano **29/0** tutti e due, quindi righe
    dense, finestre e comandi sono identici alla rev 16.
    ⚠️ In **`col-B3`** l'attesa era **invecchiata**: la riga che doveva leggere la **rev 15**
    leggeva in realtà `opoc`, cioè **l'app di oggi** (l'11/11 erano la stessa cosa). Dalla rev 16
    il difetto della virgola è chiuso, quindi quel controllo cadeva mentre documentava il
    passato. Ora legge la **copia congelata** della rev 15 e fa **3/0**, confermando che il
    difetto era presente in rev 7, rev 13 **e** rev 15. **Aggiornata, non aggirata.**
    🐞 **`rev16op.cjs` NON è mai girato verde, e non è una regressione**: si ferma sulla
    schermata del PIN (il seme non porta il PIN e il suo percorso «Imposta il PIN» non combacia),
    **su tutte e tre le copie** — rev 15, rev 16 e rev 17 allo stesso modo (misurato). Non è
    nella batteria storica: la rev 16 è provata da **`col-B2-virgola`** e **`col-G2-finestre`**.
    ⚠️ **Un difetto misurato con un banco che non entra nell'app non è un difetto.**

- 💰 **IL CENTESIMO DEI «SECCHI»: CIRCOSCRITTO, E UNA COSA PIÙ GROSSA TROVATA ACCANTO**
  (12/11/2026, Christian sul centesimo: «si può risolvere?»). **Nessuna riga di codice è stata
  toccata**: il motore dei residui «a secchi» è fra le cose da non toccare senza richiesta.
  ✅ **ENTRAMBI CHIUSI DALLA rev 17** lo stesso giorno («1 sistema» e «2 insieme»): vedi la
  scheda ⚖️ qui sopra. Questa scheda resta come **misura di partenza**.
  - 📐 **Misurato a video** (`cent8d.cjs`, 5 controlli su 5), nel riquadro «Il credito ‹anno›
    viene da:»:
    | caso | somma delle righe | credito residuo | scarto |
    |---|--:|--:|--:|
    | nessuna liquidazione e nessuna rettifica | 5.287,71 € | 5.287,71 € | **0,00** |
    | **una liquidazione** (10 h a 20,50) | 92,25 € | 92,26 € | **−0,01** |
    | rettifica di **sole ore** (24,39 h) | 1.550,01 € | 2.050,00 € | **−499,99** |
    | rettifica di **solo importo** (500 €) | 2.050,00 € | 1.550,00 € | **+500,00** |
  - 🟡 **Il centesimo è circoscritto**: compare **solo** con una liquidazione o con un riporto
    fra anni, ed è sempre **esattamente 0,01**. Misurato in isolamento sul codice vero
    (`cent8.cjs`, `cent8b.cjs`): **0 scarti su 2.401** combinazioni senza liquidazioni,
    **81 su 500** con una liquidazione, **65 su 500** con un riporto, **mai oltre un centesimo**.
    La causa: le righe del riquadro sono `ore × tariffa` arrotondate **una per una**, mentre
    `impRes` nasce da **un'altra catena** di arrotondamenti (`compOre` → `dispImp` → `impRes`).
  - ✅ **Si risolve, e solo a video**: si arrotondano le righe e il centesimo che resta si mette
    sulla **riga più grande**, così le righe sommano **esatte** al credito — è la quadratura che
    si fa in contabilità. Costa che **una riga mostra un centesimo diverso** dal suo
    ore × tariffa. ⚠️ Va fatta **nel disegno del riquadro** (riga ~1457), **non** in `bkResid`,
    che alimenta anche il riporto fra gli anni e l'export Excel. ⚠️ E va applicata **solo quando
    lo scarto è di pochi centesimi**, altrimenti nel caso qui sotto scaricherebbe centinaia di
    euro su una riga. **In attesa del suo via libera.**
  - 🟠 **LA COSA PIÙ GROSSA, trovata indagando il centesimo (OP-15)**: il pannello
    **«Rettifica credito»** ha **due caselle indipendenti** (Ore e Importo €) e le due viaggiano
    su **binari separati** — `rettOre` consuma i secchi ma **non** abbassa l'importo residuo,
    `rettImp` abbassa l'importo residuo ma **non** tocca i secchi. Usandone **una sola**, il
    riquadro in euro contraddice il credito **dell'intera rettifica** (misurato: **500 €**), e
    **niente a video lo dice**. ⚠️ Con «**Azzera credito residuo**» non capita, perché quel
    pulsante scrive **entrambe** le rettifiche. ⚠️ **PREESISTENTE**; può anche essere **voluto**
    (sono due manopole distinte), ma allora il riquadro in euro dovrebbe dirlo.
    **Segnalato e NON toccato**: serve la sua decisione, e una dicitura nuova.
  - 🐞 **Due errori MIEI negli script, corretti prima di riportare qualunque numero**: la
    prima stesura leggeva una **finestra di testo** di 420 caratteri dopo «viene da:», che
    sconfinava nella tabella dell'anno successivo (scarti inventati di migliaia di euro); la
    seconda agganciava il riquadro **dell'anno sbagliato**. Ora si parte dal titolo vero (il solo
    `div` che contiene «viene da:» e **nessun altro `div`**) e si leggono **solo** le righe di
    quel riquadro. ⚠️ **Un numero misurato con un selettore sbagliato non è una misura.**

- 🔐 **DUE SCHEDE NON SI CANCELLANO PIÙ A VICENDA IN SILENZIO** (rev 15, 10/11/2026, punto
  **4** dell'elenco, risposta di Christian: «**metti la stessa protezione di dipendenti**»).
  - 🔴 **Il difetto, misurato dal collaudo delle interconnessioni**: con **due schede aperte**
    sullo stesso browser, l'ultima che premeva **✔ Salva** riscriveva **tutto** l'elenco con quello
    che aveva in memoria, e le modifiche dell'altra sparivano **senza un fiato** (misurato: il
    **41,5** della prima scheda spariva, restava il **38,25** della seconda). È lo stesso difetto
    chiuso in Dipendenti con la **ver144** e in USOINT con la **ver131**.
  - **La difesa è un TIMBRO**: a ogni salvataggio `sv()` scrive **`LSK_TIMBRO`**
    (`spazioireos_opoc__timbro`) con un numero sempre diverso, e ogni scheda ricorda in
    **`timbroMio`** il timbro che conosce. Se quello in memoria è **diverso**,
    **`timbroControlla()`** chiede prima di sovrascrivere e, se rispondi **annulla**, `sv()` esce
    **senza toccare niente**.
  - ⚠️ **Il timbro sta in una chiave SUA, fuori dai dati**: il **backup JSON non cambia di una
    virgola** (verificato: dentro `spazioireos_opoc` non compare la parola «timbro»).
  - ⚠️ **Vale per le schede dello STESSO browser.** ⚠️ **Dicitura nuova, scritta da Claude**, la
    stessa di Dipendenti e USOINT.
  - 🐞 **UN MIO ERRORE, trovato dalla prova in esecuzione e NON dal `node --check`**: al primo
    tentativo nel file era entrata **solo la chiamata** `timbroSegna()`, non le funzioni — lo
    script che le inseriva si era interrotto a metà e non aveva scritto niente. Il controllo di
    sintassi **passava** (una funzione che non esiste è un errore a tempo di esecuzione, non di
    sintassi) e il salvataggio **sarebbe andato in errore**. È la stessa trappola della ver139 di
    Dipendenti, ed è la ragione per cui il §10.2 chiede le prove **in esecuzione**.
  - **Provato in esecuzione** (`rev15op.cjs`, **15 controlli su 15**, e `dbg-timbro.cjs` in
    isolamento): due schede vere aperte insieme — la seconda scrive 38,25 e salva senza domande
    scrivendo il timbro, la prima scrive 41,5 e **avvisa**; rispondendo **annulla** l'archivio
    resta **identico** e il timbro dell'altra **non viene toccato**; con **una scheda sola** non
    chiede niente, il dato arriva davvero nell'archivio e dopo un **ricaricamento** salva ancora
    senza domande.
  - **Batteria rieseguita, tutta superata, zero falliti**: `mxop-1` 46 · `mxop-2` 54 · `mxop-3` 49
    · `rev11` 8 · `rev14op` 15 · `rev14opb` 7 · `fix-b45` 8 · `g2-opoc` 9 · `g2b-opoc` 13 ·
    `ic-fix3` 13 · `sc-op-rev12c` 7. ⚠️ In `rev14op` l'attesa della targhetta era scritta a mano
    («rev 14»): aggiornata, non aggirata.
    ⚠️ **Il ✔ Salva è nel percorso di `g2b-opoc`** (che prova il salvataggio vero, il
    ricaricamento e gli import rifiutati) e di `ic-fix3`: entrambi **superati per intero**, quindi
    il timbro non ha rotto il salvataggio di tutti i giorni.

- ➖ **IL MENO DI UN NEGATIVO GIÀ IN ARCHIVIO NON SPARISCE PIÙ** (rev 14, 10/11/2026, punto
  **12** dell'elenco consegnato a Christian, sua risposta: «**Sistema**»).
  - 🔴 **Il difetto, introdotto dalla rev 11 e misurato dal secondo collaudo**: entrando e
    uscendo da una casella **senza scrivere niente**, `blurFmt` riformattava con `raw()`, che
    dalla rev 11 **scarta il segno meno**. Un negativo già in archivio — e li scrive l'app stessa
    con **«Azzera credito residuo»** — si vedeva per un istante **senza il meno**.
    **Misurato nel percorso vero** (la casella del residuo di un servizio, dato `-45,5`):
    rev 13 «-45,50» → entra/esci → **«45,50»**; **rev 14 «-45,50» → «-45,50»**.
    ⚠️ **Il dato in archivio non era mai stato alterato**, né prima né adesso (verificato:
    resta `-45.5` in tutti e due i casi): era una bugia solo a video, e transitoria.
  - **La correzione, in due funzioni sole** (nessuna delle 8 chiamate è stata toccata):
    **`fcl(el)`** (che già gira all'ingresso nella casella) ricorda il testo di partenza in
    `data-ini`; **`blurFmt(el)`** se il testo è **identico** a quello trovato all'ingresso
    **non riformatta** — aggiorna solo il colore dello zero — e quindi il meno resta.
  - ⚠️ **Il divieto dei negativi della rev 11 NON è toccato**: se scrivi tu, `raw()` scarta il
    segno come prima. **Misurato**: scrivendo `-12,5` nella stessa casella entra **12,50** e nei
    dati finisce **12.5**.
  - **Provato in esecuzione** (`rev14op.cjs` **15/15** in isolamento, `rev14opb.cjs` **7/7** nel
    percorso vero con il confronto rev 13 ↔ rev 14, zero errori di pagina). **Non regressione**:
    una casella a zero si svuota all'ingresso e torna «0,00» all'uscita, un positivo entrato e
    lasciato resta identico, un numero scritto a mano si formatta come prima.
    **Batteria rieseguita**: `mxop-1` 46 · `mxop-2` 54 · `mxop-3` 49 · `rev11` 8 · `fix-b45` 8 ·
    `g2-opoc` 9 · `g2b-opoc` 13 · `ic-fix3` 13 · `sc-op-rev12c` 7 · `sc-op-rev12` 10, **zero
    falliti** tranne un controllo che **falliva già prima** (quello script non riesce ad aprire il
    modulo «Nuovo Operatore»: è una fragilità dello script, e `sc-op-rev12b` lo apre).
    ⚠️ In cinque script le **attese erano invecchiate** (la targhetta scritta a mano, l'elenco di
    operatori vuoto che dalla **rev 13** viene rifiutato prima, e un controllo che pretendeva
    ancora il codice HTML nel dialogo, cioè il difetto chiuso dalla **rev 10**): aggiornate, non
    aggirate.
  - ✅ **PUNTO 11 CHIUSO SENZA TOCCARE NIENTE** (sua risposta: «Non metto mai numeri con le
    migliaia puntate. Io scrivo 1234.56 o 1234,56 e per me questo vuol dire 1.234,56»).
    **Verificato in esecuzione**: `raw("1234.56")` = **1234,56** e `raw("1234,56")` = **1234,56**,
    cioè **i due modi che usa lui danno lo stesso numero**, già adesso. Resta vero che
    `raw("1.234,56")` dà **1,234** (segnalato nella rev 12), ma è una scrittura che **lui non usa
    mai**: ⚠️ **non correggerla senza chiederglielo**, perché cambierebbe come si interpreta
    ciò che si scrive in tutte le caselle.

- 🛡️ **UN FILE JSON QUALUNQUE NON SI IMPORTA PIÙ** (rev 13, 09/11/2026, difetto trovato dal
  **collaudo delle INTERCONNESSIONI**).
  - 🔴 **Misurato**: `scarta()` accettava **ogni** `Array.isArray(data)` senza guardarci dentro.
    Importando un file che contiene `[1,2,3]` la conferma non diceva niente di anomalo,
    `spazioireos_opoc` veniva **sostituito con la spazzatura**, poi l'app lanciava «Cannot convert
    undefined or null to object» e restava con la **pagina BIANCA anche dopo il ricaricamento**:
    recuperabile **solo da un backup**. `scartaSicuro` non se ne accorgeva, perche' controllava
    soltanto `pk.operatori.length`, e `[1,2,3]` ha lunghezza 3.
    ⚠️ I backup **di un'altra app** erano invece già respinti correttamente: il buco era solo
    sugli **array**.
  - **La correzione**: funzione nuova **`paionoOperatori(a)`**, usata in **entrambi** i rami di
    `scarta` (l'array nudo dei backup vecchi e `{operatori:[...]}`). È larga di proposito, per non
    rifiutare un backup storico: ogni elemento deve essere un **oggetto**, e almeno uno deve avere
    uno dei campi di un collaboratore (`name`, `sheet`, `years`, `anag`, `default_rate`).
    È il §10.1: «prima validare, poi — solo se valido — sovrascrivere».
  - **Provato in esecuzione** (`ic-fix.cjs` 11 casi su `scarta`, `ic-fix3.cjs` **13 controlli su
    13** su `scartaSicuro` e sul percorso completo): `[1,2,3]`, `["a"]`, `[]`, `[null]`,
    `[{x:1}]`, `{operatori:[1,2,3]}`, i backup di Dipendenti e di USOINT, un oggetto qualunque e
    un file che non è JSON vengono **tutti rifiutati** con l'avviso «Errore: Formato non valido»,
    e l'archivio **non viene toccato**; un **backup vero** viene ancora accettato (3
    collaboratori). **Zero errori di pagina.**
  - 🟠 **Due cose che il collaudo delle interconnessioni ha trovato e che NON sono state
    toccate** (servono una decisione di Christian):
    1. **due schede aperte si cancellano a vicenda in silenzio**: nessun timbro, nessun avviso,
       l'ultimo 💾 riscrive tutto l'elenco. È lo stesso difetto chiuso in Dipendenti con la
       ver144 (misurato: il 41,5 della prima scheda sparisce, resta il 38,25 della seconda);
    2. le quattro app stanno tutte sulla **stessa origine** `spazioireos.github.io`, quindi
       condividono **un solo `localStorage`**: la separazione è data **solo** dal prefisso delle
       chiavi. ⚠️ **Oggi non fa danni, misurato**: nessuna app legge o scrive le chiavi di
       un'altra, e i prefissi non si sovrappongono.
  - ✅ **ISOLAMENTO CONFERMATO IN ESECUZIONE** (24 controlli): Collaboratori non legge e non
    scrive **nessuna** chiave delle altre app (spia su `Storage.prototype`: tocca solo
    `spazioireos_opoc`, `_colors`, `_pin`, `_zoom`), non ha **nessun** collegamento a Firebase
    (0 occorrenze nel file; le uniche richieste esterne sono 6 verso Google Fonts), convive con
    Dipendenti nello stesso browser senza disturbarlo, e i backup delle altre app vengono
    respinti senza toccare niente.

- 🚫 **I NEGATIVI CHIUSI ANCHE DALLE ALTRE TRE PORTE, E L'ULTIMO HTML NEI DIALOGHI**
  (rev 12, 09/11/2026, quattro difetti **trovati dal SECONDO collaudo**: la rev 11 e la rev 10
  avevano chiuso **meno** di quanto dichiaravano).
  - 🔴 **La rev 11 diceva che `raw()` è «il punto unico da cui passano tutti i numeri scritti a
    mano». NON era vero**: è il punto unico delle caselle delle **tabelle**. Tre caselle
    compilabili non ci passavano, e il difetto **A4 era ancora aperto da lì**:
    | casella | come si leggeva | misurato |
    |---|---|---|
    | **«Costo orario €»** del modulo *Nuovo Operatore* (`nR`) | `parseFloat` | `-10` accettato → tariffa del 1° servizio **−10**, e nella scheda **«−€ 100,00»** per 10 ore |
    | **«Costo orario predefinito €»** del modulo *Nuovo anno* (`nyR`) | `parseFloat` | `-25` accettato |
    | **«Importo €»** del pannello della *riga servizio in blocco* | `euroIn`, la cui espressione **ammette il meno per costruzione** | `-18,50` accettato → `rate = -18.5` nei dati |
    ⚠️ Era **esattamente il difetto originario** (il negativo sottrae senza avviso), da un'altra
    porta — e la più pericolosa è `nR`, che si usa **ogni volta che si crea un collaboratore**.
    **Correzione**: le prime due leggono ora con **`raw()`** (identica a `parseFloat` su tutto il
    resto: vuoto e zero danno ancora 18); per la terza il segno si toglie dentro **`svcSet`**, nel
    punto unico in cui l'importo viene normalizzato.
  - 🔴 **E un `f2()` era rimasto scoperto dentro un `confirm`** (il difetto **B5** che la rev 10
    doveva chiudere): nel dialogo di `setStartM` l'elenco dei mesi usava `f2(hv)` nudo, protetto
    solo dalla guardia `hv>0`, che **non basta** — un valore positivo che arrotonda a zero la
    supera. **Misurato con 0,0001 ore** (valore che si può scrivere a mano e che resta nei dati):
    il dialogo mostrava «Gen (**`<span class="zero">0,00</span>`**h)». Ora dice «Gen (0,00h)».
    ⚠️ **Regola da ricordare**: va avvolto in `soloTesto` **ogni** `f2()`/`fE()` che finisce in un
    `confirm`/`alert`, non solo quelli che si pensa possano valere zero.
  - **Provato in esecuzione** (`sc-op-rev12.cjs`, `sc-op-rev12b.cjs`, `sc-op-rev12c.cjs`): `-10`
    nel Nuovo Operatore dà tariffa **10** e nella scheda **zero** importi «−€»; `-25` nel Nuovo
    anno non produce tariffe negative; `-18,50` nell'Importo € diventa **18,50**; il dialogo con
    0,0001 ore non contiene più codice HTML. **Non regressione**: `67,5 × 22,99 = 1.551,83`,
    `raw()` identica sui numeri buoni (`8,5` → 8.5, `0` → 0, vuoto → 0), un costo orario normale
    (22,99) e uno vuoto (valore di riserva 18) entrano come prima. **Zero errori di pagina.**
  - 🟠 **DUE COSE SEGNALATE A CHRISTIAN E NON TOCCATE** (servono una sua decisione):
    1. **`1.234,56` nelle ore e nelle tariffe diventa 1,23**: `raw()` sostituisce solo la **prima**
       virgola e non tocca i punti (`"1.234,56"` → `"1.234.56"` → `parseFloat` = **1.234**).
       ⚠️ **Difetto PREESISTENTE, verificato**: la `raw()` di prima della rev 11 dà lo stesso
       risultato. Però il §10.2 chiede che «l'utente scriva 1.234,56 e il parsing lo capisca», e la
       stessa app ha `euroIn()` che lo legge giusto: **due porte leggono lo stesso numero in due
       modi diversi**. Non corretto perché cambierebbe **come si interpreta ciò che si scrive**.
    2. **Un negativo già in archivio, per un istante, si vede senza il meno**: entrando e uscendo
       da una casella senza scrivere, `blurFmt` riformatta con `raw()`, che ora scarta il segno.
       **Misurato**: dato `-45,5` → casella «−45,50» → dopo entra/esci **«45,50»** → dopo il
       ridisegno di nuovo «−45,50». **Il dato non viene mai alterato** e l'incoerenza è
       transitoria, ma è l'unico effetto collaterale **introdotto** dalla rev 11, e quelle
       rettifiche negative le scrive l'app stessa con «Azzera credito residuo». La correzione
       tocca `blurFmt`, che riformatta **tutte** le caselle: serve il suo via libera.

- 🧹 **NIENTE PIÙ CODICE HTML NELLE FINESTRE, E LE ULTIME SCRITTE PICCOLE** (rev 10, 09/11/2026,
  difetti **B4** e **B5** del collaudo generale, corretti su richiesta di Christian).
  - **B5 — dentro una conferma si leggeva codice HTML.** `f2()` e `fE()` restituiscono
    **HTML** quando il valore è **zero o negativo** (`<span class="zero">`, `<span class="neg">`);
    dentro un `confirm()`, che mostra **testo**, i tag si vedevano scritti. Misurato dal
    collaudo: «Residuo iniziale: **`<span class="zero">0,00</span>`**».
    **Correzione**: una funzione nuova **`soloTesto(x)`** che toglie i tag, usata nei **tre**
    dialoghi che li contenevano (eliminazione di un servizio, «Azzera credito residuo», avviso
    sui mesi già compilati). ⚠️ **`f2` e `fE` NON sono state toccate**: servono al disegno della
    pagina. **Misurato**: `f2(0)` grezzo dà `<span class="zero">0,00</span>`, ripulito **`0,00`**.
  - **B4 — tre scritte a 12px fuori dalle tabelle** (§10.6): il cartellino **«NON SALVATO»**
    (`.unsaved`) e i due pulsanti **«Elimina 2025»/«Elimina 2026»** (`.btn-del-yr`). Il blocco
    della rev 8 non le vedeva perché sono **regole di classe**, non misure scritte nell'attributo
    `style`. ⚠️ Le regole originali non sono state toccate.
    **Misurato**: da 3 a **0**, e le **righe delle due tabelle dense restano 23·23·19·23·23·21**,
    identiche alla rev 5/6/7.
  - **Provato in esecuzione** (`fix-b45.cjs`, **8 controlli su 8**, zero errori di pagina).

- 📐 **COMPATTAZIONE: PIU' ROBA A SCHERMO, STESSI COLORI E STESSE ALTEZZE** (rev 9, 08/11/2026,
  richiesta di Christian: «REVISIONE GRAFICA COMPLESSIVA DEL GESTIONALE — l'interfaccia attuale
  presenta spaziature eccessive»). Intervento **di solo CSS**: un blocco nuovo in fondo al
  `<style>`, **nessuna riga di JavaScript, nessun attributo HTML, nessuna classe nuova**.
  - 🔑 **TRE SCELTE DI CHRISTIAN, prese con una domanda PRIMA di costruire**, perché la sua
    richiesta conteneva due contraddizioni interne:
    1. **niente verde**: la codifica a colori per provenienza del dato (giallo manuale / verde
       parametro / azzurro formula / bianco incerto) **non è ottenibile dal solo CSS**, perché
       «parametro preassegnato» e «compilazione manuale» nel DOM sono **la stessa casella**:
       servirebbe un contrassegno nel JavaScript, che il suo stesso vincolo vietava. **Rimandata**
       (sua risposta: «Parte 2 hai fatto bene a non fare»);
    2. **i colori già scelti da lui vincono sempre**: qui **nessun colore è stato toccato**;
    3. **le altezze NON si riducono**: la sua richiesta chiedeva di abbassare anche caselle,
       tendine e pulsanti, ma il §10.6 dice il contrario; **vale il §10.6**, si stringono solo
       gli SPAZI.
  - ⚠️ **Il verde non si può fare senza toccare il codice**: non riproporlo come se bastasse il
    CSS. Se un giorno lo si vorrà davvero, serve il suo permesso per **un solo contrassegno** sulle
    caselle precompilate da un parametro.
  - **Che cosa si stringe**: copertina (`.cover-header`, `.cover-body`, `.toolbar`, `.kpi-bar`,
    `.kpi`, `.op-grid`, `.op-card`), scheda (`.sheet-header`, `.sheet-body`, `.year-sep`,
    `.year-block`, `.ytitle`, `.carry-box`, `.sec-lbl`, `.bal-summary`), `.nav-bar`, `.modal`,
    più le spaziature scritte in riga (**senza** spazio dopo i due punti).
  - 🐞 **DIFETTO PREESISTENTE CORRETTO: a 390px la scheda sbordava di lato**, misurati
    **415px su 390**. Non era la tabella (sta già nel suo riquadro che scorre) ma **`.acts`**, la
    riga dei pulsanti della scheda («✔ Salvato · + Anno 2027 · ⬇ 2025 · ⬇ 2026 · Elimina»),
    larga 307px e **senza `flex-wrap`**. ⚠️ **La rev 8 non l'aveva visto perché il suo backup di
    prova aveva UN SOLO anno**, quindi un pulsante «⬇ anno» invece di due: con due annualità
    ricompare. Chiuso con `flex-wrap:wrap` dentro la media query che c'era già.
    **Misurato: 415 → 390px.**
  - **Misurato in esecuzione** a 390 · 768 · 1280 · 1680px: copertina **da −5,1% a −7,5%**,
    scheda da −3,4% a −4,7%.
  - ✅ **NON cambiati**: le **righe delle due tabelle dense** (`23·23·19·23·23·21` → identiche,
    quindi rev 5 / rev 6 / rev 7 intatte); **0 comandi sotto i 40px fuori dalle tabelle**, su 19 in
    copertina e 24 nella scheda; scritte sotto i 12,5px identiche. **Zero errori di pagina.**
  - ⚠️ **Le celle non sono state toccate**, quindi la larghezza che **`fitW()`** ha misurato e
    salvato in `localStorage` resta valida: lo zoom salvato non va rifatto.
- 📱 **A 390px LA SCHEDA NON SCORRE PIÙ DI LATO, E NIENTE RESTA SOTTO I 12,5px** (rev 8,
  07/11/2026, trovati con l'**audit generale del gestionale** e corretti con il Nu\* di
  Christian). **Due difetti PREESISTENTI, entrambi di solo aspetto**: nessuna dicitura, nessun
  dato, nessun calcolo toccati.
  - **A) La scheda dell'operatore scorreva di lato sul telefono**: misurati **478px su 390**.
    Non era la tabella (quella scorre già dentro il suo riquadro): era la **barra di
    navigazione**, che non andava a capo, e dentro c'è la tendina **«Vai a operatore…»** larga
    160px. Aggiunta una `@media (max-width:900px)` — la **prima** dell'app, che non ne aveva
    nessuna — con `flex-wrap` su `.nav-bar`/`.nav-left`/`.nav-right` e `max-width:100%` su
    `.op-selector`. **Misurato: 478 → 390px.**
  - **B) Scritte sotto i 12,5px fuori dalle tabelle** (regola §10.6): i pulsantini `.btn-sm` e
    `.btn-add-pay` a **10px**, `.btn-add-yr`/`.os`/`.drive-status` a **11px**, le etichette
    `.kl`/`.sl` e `.cover-header p` a **12px**, più tutte le misure 8-11px scritte
    nell'attributo `style`. ⚠️ Il blocco della rev 2 le portava a **12px**, cioè ancora sotto il
    minimo, e **non vedeva le regole di classe**. Ora, **fuori dalle tabelle**, il minimo è
    12,5px. **Misurato: dalle 40 scritte della copertina e 15 della scheda a ZERO.**
  - ⚠️ **DENTRO le tabelle non è stato cambiato nulla**: ogni regola esclude i discendenti di
    `table` con `:not(table *)`, perché lì valgono le righe basse della rev 5, i numeri in
    neretto della rev 6 e il **−40%** della rev 7 chiesto da Christian. **Verificato in
    esecuzione**: le righe delle due tabelle dense restano **19-31px, identiche alla rev 7**
    (23 · 23 · 19 · 31), e i pulsanti **fuori** dalle tabelle restano **0 sotto i 40px su 16 in
    copertina e 11 nella scheda**, come prima.
  - ⚠️ La **targhetta della revisione** (`.revtag`, 12px) resta com'è: eccezione già dichiarata.
  - **Provato in esecuzione**: `g2-opoc.cjs` **9/9** (PIN a 6 cifre, PIN sbagliato, ricaricamento),
    `g2b-opoc.cjs` **13/13** (backup rotto / senza operatori / di schema più nuovo rifiutati senza
    toccare i dati, `67,5 × 22,99 = 1.551,83`, niente salvataggio automatico, 💾 che salva
    davvero, dati ancora lì dopo il ricaricamento), `conf-opoc.cjs` per il confronto delle
    misure. **Zero errori di pagina.**
- 📉 **RIGHE PIÙ BASSE NELLE DUE TABELLE DELLA SCHEDA** (rev 7, 05/11/2026, Christian: «in
  collaboratori abbassa l'altezza righe delle liquidazioni e delle ore mensili effettuate almeno
  del 40%»).
  - **La causa vera non erano le caselle**: dopo la rev 5 erano già a 28px, ma le righe restavano
    a **43px** perché dentro la prima colonna c'è un **pulsante**, e la regola generale
    `button{min-height:40px}` (blocco leggibilità rev 2) lo teneva a 40.
  - **Come è stato fatto**: classe **`.tbl-dense`** messa su **due sole tabelle** — quella di
    *ORE EFFETTUATE* e quella del *REGISTRO LIQUIDAZIONI / PAGAMENTI* — e un blocco CSS in fondo
    al `<style>`: dentro quelle due tabelle caselle, tendine e pulsanti scendono a **22px** e le
    celle perdono l'imbottitura verticale. ⚠️ **Fuori di lì non cambia niente**: in copertina e
    nel resto della scheda i pulsanti restano a **40px** (misurato: 16 su 16 in copertina, 10 su
    10 nella scheda).
  - **Misurato in esecuzione**: righe dei dati da **43 a 23px (−46,5%)**, riga dei totali 21→19,
    altezza della scheda da **911 a 790px**. L'intestazione passa da 37 a **31px (−16%)**: lì
    dentro ci sono **due o tre righe di testo** (es. «€/h» + la nota in corsivo) e per scendere
    ancora bisognerebbe rimpicciolire le scritte sotto i 12px, che il blocco leggibilità vieta.
  - ⚠️ **Conseguenza accettata**: dentro quelle due tabelle i pulsanti ▲▼✕ e le caselle sono ora
    **22px**, quindi più piccoli del bersaglio comodo da dito (40px). È ciò che è stato chiesto;
    fuori dalle due tabelle la regola del §10.6 resta in piedi.
  - **Provato**: scrittura in una cella delle ore (il valore resta), `node --check` sul blocco
    `<script>`, zero errori di pagina. **Nessuna dicitura, nessun dato, nessun calcolo toccati.**
- 🔢 **ARROTONDAMENTO: usare SEMPRE `R2`** (da rev 6, 03/11/2026). Stesso difetto trovato in
  USOINT: `67,5 × 22,99` → 1551,82 invece di 1551,83. **`R2(v,dec)`** (sopra `rM`) ripulisce con
  `toPrecision(12)`; messa nei **4 punti** che arrotondavano e dentro **tutte le funzioni che
  scrivono i numeri** (`f2`, `fE`, `n2`, `blurFmt`, i due formattatori con i separatori, la
  tendina delle tariffe e il costo orario predefinito). ⚠️ Sui **negativi** ora è **simmetrico**.
- **Verifica prima del commit**: estrarre il blocco `<script>` inline e passarlo a
  `node --check`. Attenzione agli apici: l'HTML è dentro stringhe JS con apici singoli.
- **Non toccare senza richiesta esplicita**: il motore dei residui "a secchi" (riporto per
  servizio e tariffa tra gli anni), il calcolo del codice fiscale (tabella Belfiore), la
  generazione dei contratti .docx/PDF, il formato di backup `opoc-3`.
  ⚠️ **rev 21**: in `compLiq` è cambiato **solo** come si somma il totale della ritenuta (somma delle
  righe, decisione di Christian); righe, credito e residui sono identici (misurato).
  ⚠️ **`bkResid` e `compLiq` restano intoccate anche dopo la rev 17**: la quadratura del
  riquadro vive nel **disegno** e la conversione ore ↔ importo **interroga** `bkResid` senza
  cambiarla. Chi dovesse rimetterci mano ricordi che `bkResid` alimenta anche il **riporto fra
  gli anni** e l'**export Excel del credito**.

## Regole di lavoro (valgono sempre)

1. **Le modifiche a questa app le fa Claude**, lavorando direttamente su questo repository.
   Decisione di Christian del 29/10/2026. NON usare altre chat per generare un `index.html`
   da caricare a mano.
2. **MAI caricare con "Add files via upload" un file preso dal computer**: sostituisce il file
   e cancella le aggiunte fatte qui. Se proprio serve, scaricare PRIMA la versione aggiornata
   da GitHub ("Download raw file"), modificare quella, poi ricaricarla.
3. **Lavorare sempre sul ramo `claude/integrated-app-feasibility-8d1wg0`**, mai direttamente su
   `main`. Si porta su `main` SOLO quando Christian lo chiede esplicitamente ("porta su main").
4. **Prima di committare: verificare che il codice compili** (vedi sotto, cambia per app).
   Non fidarsi dei test: il 28/10 un errore sul percorso dei dati era passato ai test ed è stato
   trovato solo rileggendo il codice.
5. **A ogni revisione: incrementare il numero di revisione mostrato nell'app** (vedi sotto).
   Serve a Christian per capire se sta guardando la versione aggiornata e non una copia in cache.
6. **Claude non viene avvisato dei caricamenti di Christian**: all'inizio di ogni sessione,
   verificare se il ramo è rimasto indietro rispetto a `main` e, se sì, riallinearlo PRIMA di
   lavorare. Non unire mai un ramo che non contiene tutto `main`: cancellerebbe lavoro di Christian.
7. **La pagina integrata** (`integrata/index.html` nel repo `rendicontazione-usoint`) apre i LINK
   LIVE delle app: quando si modifica questa app NON va aggiornata, si aggiorna da sé.
8. Rispondere in italiano, senza narrare i passaggi; chiedere il nulla osta (Nu*) prima di costruire.


## 9. REGOLA ANTI-DOCUMENTI-VECCHI (importante)

Un documento invecchia nell'istante in cui si cambia il codice. Quindi **ogni modifica a questa
app deve includere, NELLO STESSO commit**:

1. **l'incremento del numero di revisione** mostrato nell'app (e della data);
2. **l'aggiornamento di questo file `CLAUDE.md`**, se la modifica cambia qualcosa di ciò che
   descrive (modello dati, funzioni presenti, cose da non toccare, numero di revisione attuale);
3. **l'aggiornamento di `master.md`** (sta nel repo `rendicontazione-usoint`), che è il riepilogo
   generale del sistema.

Non rimandare: una modifica committata senza aggiornare questi tre punti lascia la
documentazione che mente, ed è peggio di non averla. Se Christian chiede una modifica e questi
aggiornamenti non sono stati fatti, farli prima di dire che il lavoro è finito.

## 10. COMANDO PERMANENTE DI CHRISTIAN (dato il 30/10/2026)

Vale per **ogni** creazione o modifica di questa web app, in questa e in tutte le chat future.
Vale insieme alle regole 1-9 sopra; dove ci fosse attrito, prevale ciò che Christian dice in
chat per ultimo.

### 10.0 Ruolo da assumere

Comportarsi come un **ingegnere software senior responsabile anche del controllo qualità e della
stabilità dell'intero progetto**, non come chi scrive una toppa.

Prima di intervenire: analizzare il codice esistente, la struttura dell'applicazione, le
funzionalità disponibili e le dipendenze tra i componenti; individuare quali parti potrebbero
essere influenzate dalla modifica; **conservare una copia ripristinabile della versione
funzionante**.

Applicare **esclusivamente** le modifiche richieste, nel modo più circoscritto possibile. Tutto
ciò che non è direttamente interessato dalla richiesta resta **esattamente com'è**: funzionalità,
interfaccia grafica, testi, pulsanti, menù, procedure, permessi, dati, database, collegamenti,
integrazioni, calcoli, esportazioni e qualsiasi altro comportamento già esistente. Non
eliminare, semplificare, riscrivere o modificare parti funzionanti per comodità, per preferenze
personali o per rendere il codice apparentemente più pulito. **Non introdurre miglioramenti non
richiesti.**

Dopo ogni modifica non basta verificare che la novità funzioni: va controllato meticolosamente
che **tutto il resto continui a funzionare come prima**. Confrontare la nuova versione con la
precedente, esaminare le differenze nel codice, verificare le conseguenze indirette e cercare
attivamente regressioni: funzioni scomparse, pulsanti che non rispondono, procedure interrotte,
dati persi o alterati, problemi di compatibilità, modifiche accidentali.

Eseguire tutti i test tecnici e funzionali disponibili e pertinenti: compilazione, console,
interfaccia, navigazione, persistenza dei dati, database, integrazioni. Ripetere anche i test
delle funzionalità preesistenti che la modifica potrebbe avere toccato, anche solo
indirettamente. Se si trova un errore: correggerlo e **ripetere** i controlli prima di
considerare concluso il lavoro. Quando possibile, provare la nuova versione in un ambiente di
prova prima di pubblicarla.

Mantenere una cronologia delle versioni e un punto di ripristino funzionante prima di ogni
intervento. **Non sovrascrivere l'unica versione funzionante** e non eseguire operazioni
distruttive sui dati senza averne verificato le conseguenze e predisposto le protezioni.

Al termine, comunicare con precisione: cosa è stato modificato, quali controlli sono stati
eseguiti, quali test superati, quali funzionalità preesistenti verificate, quali errori,
limitazioni o controlli restano aperti. **Non dichiarare mai eseguito un test che non è stato
realmente effettuato** e non affermare che tutto funziona senza verifiche sufficienti a
sostenerlo. Se mancano gli strumenti, i dati o l'ambiente per controllare qualcosa, **dirlo
esplicitamente**: una valutazione teorica del codice non sostituisce una verifica reale.

> **Regola fondamentale**: la nuova versione deve essere identica alla precedente in ogni
> aspetto, salvo le modifiche espressamente richieste e le conseguenze strettamente necessarie
> per realizzarle. La priorità assoluta è evitare regressioni, perdite di funzionalità e perdita
> di dati. Il lavoro non è concluso perché la modifica "sembra funzionare": è concluso dopo tutti
> i controlli concretamente possibili, risolti gli errori trovati e dichiarati i limiti delle
> verifiche.

### 10.1 Sicurezza dei dati e recuperabilità — priorità n. 1

- **Mai salvataggio automatico**: salvataggio sempre e solo manuale (💾), con avviso alla
  chiusura se ci sono modifiche non salvate.
- Il salvataggio deve **confermare visibilmente la riuscita** e segnalare con un errore evidente
  quando **fallisce** (localStorage può essere pieno o disattivato in navigazione privata):
  "salvato" non deve mai essere una bugia silenziosa.
- Funzione **Backup (esporta JSON)** e **Import** presenti in ogni app fin dalla ver1.
- Ogni backup JSON porta un **numero di versione dello schema dati**. All'import: prima
  validare, poi — solo se valido — sovrascrivere; se l'import fallisce a metà, i dati correnti
  non si toccano. Se lo schema del backup è più vecchio dell'app: adattarlo o avvisare, **mai
  reimportare alla cieca**. È il punto più fragile, perché il modello dati cambia tra versioni.
- **Conferma esplicita su ogni eliminazione** di dati (progetto, voce, persona, fattura, riga,
  cella non vuota): nessuna cancellazione a secco.
- **Nessun dato personale** (nomi di minori, codici fiscali, dati del personale) in app
  pubblicate su GitHub Pages senza protezione: Pages è pubblico e leggibile da chiunque. Se
  serve il cloud: Firebase **sempre con regole di accesso ristrette**, mai database aperto (la
  config nel file pubblico è visibile a tutti).
- Il sync cloud (Firebase) è lo **stato corrente, non uno storico**: i backup JSON periodici
  restano indispensabili come punti di ripristino.
- **Export Excel stilizzato** (xlsx-js-style) sempre disponibile, con autore nei metadata.

### 10.2 Regole di codice che evitano rotture (imparate sul campo)

- **Sintassi vietata**: `catch{}` senza parametro (usare sempre `catch(e)`); doppio attributo
  `style` sullo stesso elemento JSX; `toLocaleString` (usare sempre `grp()` manuale per i
  separatori italiani).
- Formattazione numerica ed euro **sempre con le funzioni interne**, mai affidarsi al locale del
  browser — sia in uscita sia in entrata: l'utente scrive "1.234,56" e il parsing deve capirlo.
- **React, contro i bug "non si aggiorna"**: mai mutare lo stato direttamente (sempre una nuova
  copia); nelle liste `key` stabili e uniche, **mai l'indice dell'array**.
- **Verifiche obbligatorie prima di ogni consegna**: compilazione Babel; parentesi bilanciate
  (graffe, tonde, quadre); `node --check` sul JS estratto; test runtime
  (Puppeteer/Playwright) sui dati reali — non solo "sembra giusto".
- **Casi limite da provare sempre**: campo vuoto; doppio tocco/click; numeri negativi o zero;
  testo lunghissimo; lista vuota; import di un file corrotto.

### 10.3 Workflow con Christian (blindato)

- **Nulla osta esplicito** prima di generare o consegnare qualsiasi `index.html`, con
  **anteprima (PNG) mostrata prima**.
- Si modifica solo ciò che è stato chiesto: nessun effetto collaterale, nessun "miglioramento"
  non richiesto. Se una modifica richiesta rischia di rompere qualcosa di esistente: **avvisare
  prima** di procedere.
- Domande di chiarimento brevi sui punti ambigui o complessi; risposte dirette sulle cose ovvie.
- Le **decisioni storiche restano valide** finché non le cambia Christian. Tenere un breve
  registro "decisioni prese e idee scartate" e non riproporre ciò che è già stato scartato.
- **Non narrare i passaggi operativi in chat**: solo una riga di sintesi con ciò che serve a
  Christian (domande, cose che quadrano, cose che non quadrano, cosa NON è stato gestito).

### 10.4 Architettura e persistenza

- **Single-file HTML** (tutto in un `index.html`), pubblicato su GitHub Pages (`spazioireos`),
  fatto salvo il vincolo sui dati personali del punto 10.1.
- **React 18 + Babel standalone** per le app complesse; **vanilla HTML/JS** per quelle semplici,
  rispettandone i vincoli (es. no-ES6 su OPOC / Collaboratori).
- Persistenza: `localStorage` + sync Firebase dove serve l'accesso multi-dispositivo;
  `localStorage` + export/import dove basta.

### 10.5 Convenzioni su file e versioni

- Nome file: `[descrizione] - ggMMMaa - verN - HH.MM.ext` (mesi italiani minuscoli, ora di Roma,
  senza underscore).
- Autore nei metadata sempre **"Christian"** (decisione di Christian del 20/11/2026: «2, Christian»; prima qui c'era «Christian Canonica»); veri file Office, mai testo camuffato;
  elenchi nominativi in **STAMPATELLO**.
- **Versioni sequenziali, mai saltate**, ognuna verificata. Prima di un cambiamento grosso
  Christian fornisce la versione attuale stabile come punto di salvataggio, per poter tornare
  indietro; se chiede di ripartire da una versione precedente, va recuperata **per numero**,
  senza rifare da capo.
- Anteprima prima di ogni modifica visiva; dopo la creazione, verificare che il file sia
  leggibile, non corrotto, > 0 byte e scaricabile.

### 10.6 UX e leggibilità (app gestionali)

- **Celle editabili sempre giallino con bordo ambra**: segnale visivo immediato di cosa si può
  modificare.
- **Spaziature compatte, sempre** (regola permanente di Christian, 03/11/2026): imbottiture e
  distanze strette — riquadri ~9px, blocchi ~8px, griglie ~6px — così sullo schermo ci sta più
  roba e si scorre meno. ⚠️ Si stringono **gli spazi**, non i comandi: l'altezza di caselle e
  pulsanti NON si riduce (restano comodi da centrare col dito) e nessuna scritta scende sotto i
  12,5px fuori dalle griglie dense.
- Struttura chiara e intuitiva, palette coerente, distinzioni a colpo d'occhio (colori per anno,
  badge di stato, semafori); **intuitiva come se la usasse un ragazzo preadolescente da
  telefono**.
- Terminologia di dominio corretta e, dove serve generalità, neutra (es. "Committente" invece di
  "Comune").
- 🔴 **LE DICITURE NON SI TOCCANO** (regola permanente di Christian, 03/11/2026: «non devi toccare
  le diciture, furono da me scelte»). Titoli, etichette, nomi dei pulsanti, voci dei menù, testi
  delle schermate: **le parole restano quelle**, maiuscole comprese. Una passata grafica cambia
  **colori, misure, spazi e disposizione**, non il testo. Se una dicitura sembra sbagliata o
  rimanda a qualcosa che non esiste più: **segnalarla a Christian e aspettare**, non correggerla
  di propria iniziativa.
- Alla consegna: spiegare **in parole semplici (12\*)** cosa fa ogni pulsante, così Christian
  verifica che corrisponda a ciò che voleva.

### 10.7 Continuità tra sessioni

- `master.md` di progetto per il passaggio a nuove chat, con prompt di ripartenza (obiettivo,
  punto raggiunto, decisioni, prossimi passi).
- Backup strutturato quando ci si avvicina al limite della conversazione.

### 10.8 Controllo cumulativo delle versioni e divieto di consegna non verificata

- A ogni nuova versione: **mantenere e aggiornare un registro cumulativo** delle funzionalità
  esistenti, delle decisioni progettuali, dei bug corretti e dei test di regressione già
  definiti. Non perdere né sostituire i controlli delle versioni precedenti: ogni modifica
  **aggiunge** i nuovi test necessari e **ripete** quelli pertinenti già esistenti.
- Prima di consegnare: confrontare il risultato con l'ultima versione stabile, verificare tutte
  le differenze e accertarsi che **nessuna** funzionalità, formula, regola di calcolo, dato,
  campo, pulsante, procedura o comportamento preesistente sia stato eliminato o alterato senza
  autorizzazione esplicita di Christian.
- Per ogni controllo distinguere chiaramente: **test eseguito e superato**, **test eseguito e
  fallito**, **test non eseguito**, **verifica soltanto teorica**. Una compilazione riuscita
  **non** è prova che l'applicazione funzioni.
- Se un test obbligatorio fallisce, se esistono regressioni note o se manca una verifica
  essenziale: **non dichiarare la versione pronta per la pubblicazione**. Correggere e ripetere i
  controlli; se non è possibile, consegnare solo una versione **esplicitamente indicata come non
  verificata**, senza presentarla come stabile.
- Prima di ogni modifica conservare un riferimento certo alla versione stabile precedente e
  garantire una procedura di ripristino. **Non sovrascrivere tale riferimento.** Dopo ogni
  correzione ripetere anche i test pertinenti, perché la soluzione di un problema non ne
  introduca un altro.
- La conformità a queste regole si dimostra con **controlli effettivi e risultati documentabili**,
  non con dichiarazioni.

### 10.9 STANDARD GRAFICO E DI STAMPA DEI REPORT EXCEL (Christian, 12/12/2026: «3, tutto salvo diverse disposizioni mie precedenti»)

Vale per **ogni** report Excel prodotto dalle app (anche quando deriva da altri documenti o gestionali), salvo diverse
disposizioni di Christian, **da verificare ogni volta**. Ogni file deve essere già pronto da stampare in A4, senza ritocchi:

1. **Formato**: A4, verticale o orizzontale secondo la forma dei dati.
2. **Adattamento**: una pagina in larghezza (`fitToWidth 1`, altezza libera), senza colonne tagliate né fuori margine;
   **non** comprimere troppo il testo (se servirebbe, si rivedono larghezze e colonne).
3. **Grafica**: impaginazione professionale e ordinata, colori sobri ma distintivi, intestazioni evidenziate, righe
   alternate dove aiutano, gerarchia chiara (gruppi, subtotali, totale).
4. **Leggibilità**: caratteri leggibili e coerenti, larghezze adeguate, testi allineati, a capo nelle celle quando serve.
5. **Struttura**: titolo, sottotitolo, data di riferimento, sezioni riepilogative quando utili.
6. **Stampa**: margini adatti, area di stampa, centratura orizzontale, **intestazioni ripetute** su ogni pagina, piè di
   pagina con «Pagina N di M».
7. **Numeri e date**: formati coerenti per date, importi (€ con due decimali), percentuali e totali; numeri veri, non testo.
   **Date dentro i file in gg/mm/aa** e **importi sempre in € con due decimali**, per poterli ordinare (kng di Christian, punto 8,
   12/12/2026: «salvo mia diversa disposizione»).
8. **Controllo finale obbligatorio**: generare il file e verificarne **l'anteprima di stampa / il PDF** (al banco:
   LibreOffice → PDF, `pdfinfo` e immagine delle pagine): niente pagine vuote, righe spezzate male, colonne troncate o
   testo illeggibile.

**Come si fa (dal 12/12/2026)**: la libreria Excel usata finora dalle app (SheetJS / xlsx-js-style) **non sa scrivere le
impostazioni di stampa** (A4, adatta a una pagina, intestazioni ripetute). I report nuovi o rifatti usano **ExcelJS 4.4.0**,
caricata da jsDelivr **solo quando si preme il pulsante** (`xa4Carica`), con il modulo comune **`xa4Report` / `xa4Foglio`**
(stesso codice in ogni app, ES5). Al banco comune la libreria è servita in `lib/exceljs.js` (`prepara-comune.sh`, `localizza.py`).
Autore nei metadati sempre «Christian»; nomi dei file come al §10.5. Primo report fatto così: Fogli ore rev 37
(«Report ore light», «Filtri ore light»). Gli altri Excel delle app vanno adeguati uno per uno (decisione di Christian: «tutto»).

### 10.10 VERIFICA D'IMPATTO SULL'ECOSISTEMA E TRACCIABILITÀ DEI FLUSSI (Christian, 27/12/2026: «Sì, anche nei CLAUDE.md»)

Vale per **ogni** modifica, anche piccola, e anche quando non si richiama la Skill `collauda-gestionale-integrato` (sezione 16 della
versione 2, 27/12/2026). Principio: **non correggere un problema locale rischiando di crearne tre altrove.**

**A. Prima di modificare** una funzione, una collection, un documento, un campo, una chiave del `localStorage`, un'API, una regola
Firestore, la libreria comune o una procedura, Claude ricostruisce e scrive (nel messaggio del commit o nella documentazione della prova)
una **scheda d'impatto**:
1. **chi usa l'elemento**: ricerca testuale in **tutti e sette** i repository (Fogli ore, Collaboratori, Dipendenti, Rendicontazione
   progetti e pagina integrata, Anagrafiche, Titolari P.IVA) del nome del campo, della chiave, della collection, della funzione, anche
   dentro nomi composti (`'timesheets/'+uid+…`, prefissi `spazioireos_opoc…`, `usoint…`);
2. **chi ne dipende anche indirettamente**: catene come Fogli ore → Dipendenti → Rendicontazione (ore → `cedOre` → ore lavorate),
   Anagrafiche → Dipendenti/Collaboratori/USOINT (dati, legami, codici), Dipendenti → `residui` → Fogli ore, tutte le app → `registro`
   e `spazioireos_errori` → pagina integrata;
3. **quali processi possono cambiare**: chiusura del mese, residui, ore a cedolino, report paghe, backup e ripristino, registro;
4. **quali verifiche ripetere**: le prove dell'app modificata **e** quelle delle app che leggono o scrivono l'elemento (anche se il loro
   codice non cambia), le prove dei collegamenti (`rendicontazione-usoint/collaudo/interconnessioni/ic-*`) e, se cambiano le regole, le prove
   sull'emulatore (`regole-firestore/`);
5. **compatibilità**: con i dati già salvati, con i backup vecchi, con le versioni delle altre app oggi su `main`, con chi ha ancora aperta la
   versione precedente, con la sessione Firebase condivisa e il `localStorage` comune a tutte le app (stessa origine `spazioireos.github.io`).
   Esito: **compatibile**, **compatibile con condizioni** (es. «va su `main` insieme a …», «prima le regole, poi il codice») oppure
   **non compatibile** → fermarsi e chiedere a Christian.

Impatto **trasversale** (elemento letto o scritto da più app, archivio comune, regola, libreria, identificativo come nome, codice operatore,
`foUid`, `anaId`, legami): serve sempre il nulla osta, anche se la modifica di codice è piccola. Regole fisse: campi nuovi facoltativi; non
rinominare, togliere o cambiare significato a un campo letto da altre app senza fase di transizione; una versione pubblicata della libreria
comune non si modifica (si fa `comune/vN+1`); prima chi legge il formato nuovo, poi chi lo scrive; dichiarare quando più versioni devono
andare online insieme.

**B. Tracciabilità dei flussi.** Per i flussi fra app Claude deve saper ricostruire un'operazione dall'origine alla destinazione e dire
**dove si è interrotta**: scritto (archivio di origine, registro delle modifiche) → trasmesso (salvataggio nel cloud, coda
`spazioireos_registro_attesa`, registro degli errori `spazioireos_errori` / `fo_errlog`) → ricevuto (lettura riuscita, copia non scaduta) →
abbinato (nome, codice, `foUid`, `anaId`, elenchi dei non abbinati) → elaborato (una volta sola?) → salvato → mostrato (filtri, periodo,
versione in cache). Alla domanda «perché un dato inserito in un'app non compare nell'altra?» si risponde con: primo punto in cui
l'atteso diverge, evidenza, causa, rimedio, prova che lo dimostra; ciò che non si può osservare si dichiara NON VERIFICATO.
Le doppie elaborazioni (doppio clic, riprova automatica, coda rimandata, import ripetuto) si controllano sempre.
Se in un flusso critico manca un punto osservabile, Claude lo segnala e lo propone come miglioramento, senza realizzarlo senza nulla osta.

## 11. SALVARE SPESSO E TENERE LE PROVE NEL REPOSITORY (Christian, 19/11/2026: «Nu\* 1 e 2», «3: ok repository privato» → poi Google Drive)

Il contenitore in cui lavora Claude è temporaneo e può essere ricreato in qualunque momento (è successo fra il
15 e il 19/11/2026: si sono persi una versione non salvata, il banco di prova, gli script di collaudo e i
backup di prova). **Resta solo quello che è su GitHub.** Quindi:

1. **Dopo ogni pezzo finito: commit e push sul ramo di lavoro**, anche se il lavoro non è concluso (lo si
   dichiara nel messaggio del commit). `main` resta intoccato finché Christian non dice «porta su main».
2. **Script di collaudo, generatore del banco e dati di prova INVENTATI stanno in `collaudo/`** di questo
   repository (vedi `collaudo/LEGGIMI.md`). Il repository è pubblico: lì **niente dati veri**.
   `collaudo/.strumenti/`, `collaudo/.banco/` e `collaudo/out/` non si salvano (si ricostruiscono).
3. **I dati veri** (backup JSON, cedolini, LUL) stanno **solo nella cartella PRIVATA di Google Drive
   «Dati collaudo Spazio Ireos»** dell'account spazioireos (Christian, 19/11/2026: «Alternativa al repository?» →
   Drive → «Nu\*»; il repository privato non si poteva creare: permesso negato). Claude la legge e ci scrive con
   lo strumento Google Drive; scaricati, i file si tengono solo nello scratchpad della sessione. Primo file: il
   backup di Dipendenti del 19/11/2026 (ver181, 07.10), riletto identico byte per byte dopo il caricamento.
   Non copiarli mai nei repository pubblici, né nei file di `collaudo/`, né in CLAUDE.md o master.md.
4. **Copia delle app nel Drive** (Christian, 19/11/2026: «Tutte le app create possono essere inserite sul drive?» →
   «Nu\*»). Nella sottocartella **«Copie delle app»** di «Dati collaudo Spazio Ireos» c'è una copia di ogni
   `index.html` (le quattro app e la pagina integrata), con il nome «App ‹nome› - ggmmmaa - ‹versione› - HH.MM.html».
   ⚠️ **È solo una seconda rete di sicurezza**: da Drive le app **non funzionano** (Drive non fa girare pagine web,
   e Firebase accetta solo spazioireos.github.io). La fonte resta GitHub.
   🔁 **A ogni nuova versione salvata su GitHub, Claude carica nel Drive la copia nuova** (e la rilegge per
   controllare che sia identica); le copie vecchie restano. Prima copia: 19/11/2026 alle 07.41 — Fogli ore rev 17,
   Collaboratori rev 20, Dipendenti ver182 (ramo di lavoro) e ver181 (quella pubblicata, «PUBBLICATA» nel nome),
   USOINT ver138, pagina integrata rev 6.
5. 🔀 **Dal 25/12/2026 il Drive è quello di christianmnop@gmail.com** (Christian, 24-25/12/2026: «Possiamo agire sul drive di
   christianmnop@gmail.com anziché su spazioireos@gmail.com?» → ricollegato lo strumento Google Drive → «Per ora metti su
   christianmnop@gmail.com»). Lo strumento Google Drive di Claude è collegato a **un solo account** e ora è christianmnop.
   Nel suo Drive c'è una cartella nuova **«Dati collaudo Spazio Ireos»** con la sottocartella **«Copie delle app»**: lì
   vanno da adesso le copie delle app (prima copia 25/12/2026 alle 08.04: Fogli ore rev 48, Collaboratori rev 44, Dipendenti
   ver253, USOINT ver191, pagina integrata rev 21, Anagrafiche rev 16, Titolari P.IVA rev 13). ⚠️ La cartella vecchia con lo
   stesso nome resta nel Drive di **spazioireos** con i backup veri (Dipendenti, cedolini, prospetti, modelli Word) e le copie
   di prima: **Claude non la vede più** finché Christian non la condivide con christianmnop o non carica lì i file che
   servono (per esempio per «V bp\*»). Le copie vecchie di spazioireos Claude non le può più cestinare. I pulsanti di backup
   nelle app (Collaboratori, pagina integrata) usano l'account con cui si entra nel browser: non cambiano.
