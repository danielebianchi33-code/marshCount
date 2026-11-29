# MarshCount

Flyendship - Pess, grapin e capott

App per sorteggiare le coppie, registrare il pescato e vedere la classifica.
Funziona anche senza connessione e si installa su Android e iPhone (PWA).

## Pubblicare su GitHub Pages

1. Crea un repository su github.com (ad esempio `marshcount`).
2. Carica tutti i file di questa cartella nella radice del repository.
3. Vai in **Settings > Pages**, scegli **Deploy from a branch**, ramo `main`, cartella `/ (root)`, e salva.
4. Dopo un minuto l'app è online su `https://TUO-UTENTE.github.io/marshcount/`.

## Installare sul telefono

- **Android (Chrome):** apri il link, menu a tre puntini, **Installa app**.
- **iPhone (Safari):** apri il link, tasto Condividi, **Aggiungi alla schermata Home**.

Dopo la prima apertura con connessione, l'app funziona anche offline.

## Aggiornare l'app

Sostituisci `index.html` (e gli altri file modificati) nel repository e cambia il numero
`CACHE = "marshcount-v1"` in `sw.js` (ad esempio `v2`). I telefoni si aggiornano alla
apertura successiva con connessione.

## Dati

I dati (partecipanti, eventi, catture, foto) restano nella memoria di ogni telefono: non
vengono inviati da nessuna parte e non sono condivisi tra telefoni diversi. Usa
**Backup completo** nella home per salvarli o spostarli.

## Sincronizzazione condivisa (Google Fogli)

1. Crea un Google Foglio vuoto (ad esempio `MarshCount`).
2. Estensioni > Apps Script: incolla il contenuto di `marshcount-script.gs` (file a parte, non va su GitHub)
   (la lista dei 6 utenti è già dentro; non serve cambiare nulla).
3. Distribuisci > Nuova distribuzione > App web. Esegui come: io. Chi ha accesso: chiunque. Autorizza i permessi.
4. Copia l'indirizzo che finisce con `/exec`.
5. In MarshCount, in fondo alla home, apri **Sincronizzazione (Google Fogli)**, incolla indirizzo e password
   e tocca **Salva e collega**. Si fa una volta per telefono: il primo telefono carica i dati, gli altri li scaricano.

La sincronizzazione funziona solo dall'app pubblicata (GitHub Pages) o installata, non dall'anteprima di Claude.
Se modifichi lo script, crea una **nuova distribuzione** o aggiorna la versione di quella esistente.

## Foto delle catture (Google Drive)

Quando registri una cattura puoi spuntare **Allega la foto del pesce**, oppure aggiungerla dopo con il pulsante 📷
accanto alla cattura. La foto intera va in una cartella di Google Drive (di default `MarshCount foto`, nome
modificabile in cima a `marshcount-script.gs`); la miniatura viaggia insieme ai dati e si vede su tutti i telefoni.

Per attivarlo, aggiorna lo script (l'indirizzo `/exec` **non cambia** se aggiorni la distribuzione esistente):
1. Apps Script: sostituisci tutto il codice con quello di `marshcount-script.gs` e rimetti la tua password.
2. Dal menu delle funzioni scegli `autorizza` e premi **Esegui**: concedi l'accesso a Google Drive.
3. Distribuisci > Gestisci distribuzioni > matita (modifica) > Versione: **Nuova versione** > Distribuisci.

Senza rete la foto resta in coda sul telefono e parte da sola appena torna la connessione.

Per controllare che lo script sia aggiornato: nel riquadro **Sincronizzazione** tocca **Verifica script**
(oppure apri l'indirizzo `/exec` nel browser: deve comparire `"foto":true`). Le foto non ancora caricate
si vedono con ⏳ (in attesa) o ⚠️ (errore) accanto alla miniatura, e si rimandano con **Invia foto in attesa**.

## Notifiche push (Firebase)

Quando qualcuno registra una cattura, gli altri telefoni ricevono: chi ha preso il pesce, il pesce, il punteggio finale
e una frase per consolarsi. Non arriva a chi ha inserito la cattura né al pescatore che l'ha presa.

Una volta sola, tu:
1. console.firebase.google.com > Aggiungi progetto (Analytics non serve).
2. Impostazioni progetto > Generali > Le tue app > icona Web `</>` > registra l'app: copia i valori `firebaseConfig`.
3. Impostazioni progetto > Cloud Messaging > Configurazione web > Genera coppia di chiavi: copia la chiave pubblica (`vapidKey`).
4. Impostazioni progetto > Account di servizio > Genera nuova chiave privata: scarica il file JSON (resta segreto).
5. Apps Script > Impostazioni progetto > Proprietà script, aggiungi:
   - `FIREBASE_WEB_CONFIG` = {"apiKey":"…","authDomain":"…","projectId":"…","storageBucket":"…","messagingSenderId":"…","appId":"…","vapidKey":"…"}
   - `FCM_SERVICE_ACCOUNT` = l'intero contenuto del file JSON del punto 4
6. Sostituisci il codice dello script con il nuovo `marshcount-script.gs`, esegui `autorizza` (concedi i permessi) e crea una **nuova versione** della distribuzione.

Su ogni telefono: installa l'app (iPhone: Safari > Condividi > Aggiungi alla schermata Home, iOS 16.4 o successivo, e apri dall'icona),
poi in fondo alla home apri **Notifiche push**, scegli chi sei e tocca **Attiva notifiche** e poi **Invia notifica di prova**.

## Login (solo i 6 pescatori)

Per entrare servono email e password. Entrano solo i 6 pescatori elencati in `USERS` nello script
(nessuno può registrarsi). Le password non sono scritte da nessuna parte: nello script ci sono solo
sale e impronta (hash), e nell'app non c'è nessuna email.

- Il **primo accesso** su ogni telefono richiede la rete e l'indirizzo `/exec` dello script (si inserisce una volta sola).
  Poi l'accesso resta memorizzato, anche offline, fino a **Esci** (in fondo alla home).
- Dopo 5 tentativi sbagliati l'accesso si blocca per 15 minuti.
- Il riquadro **Sincronizzazione** non chiede più la password condivisa: usa l'accesso del login.
- Il telefono associa da solo l'utente al suo pescatore: le notifiche push usano quel nome.
- **Per aggiornare lo script prima dell'app:** incolla il nuovo `marshcount-script.gs`, Distribuisci > Gestisci distribuzioni > Nuova versione.
  Poi carica `index.html` e `sw.js` su GitHub. I telefoni con la vecchia versione dell'app non sincronizzano più finché non si aggiornano.
- **Cambiare una password:** serve una nuova impronta nello script (chiedila a Claude): i vecchi accessi di quell'utente smettono di valere.
- **Disconnettere tutti:** in Apps Script > Impostazioni progetto > Proprietà script, elimina `TOKEN_SECRET`.

## Amministratori e utenti normali

- **Amministratori** (all'inizio DaDo e Jonny): creano e modificano eventi, scelgono partecipanti e pesci dell'evento,
  gestiscono il catalogo pesci, sorteggiano e cambiano le coppie, importano i backup.
- **Utenti normali**: inserendo catture e biscotti per sé e per i compagni del proprio gruppo (coppia o trio del turno),
  possono anche cancellarli. Vedono tutto il resto, ma non lo modificano. Consigli e profili restano aperti a tutti.
- La casella **Amministratore** è nel profilo di ogni pescatore e la cambiano solo gli amministratori. Deve restare almeno un amministratore.
- I limiti li fa rispettare anche lo script (non solo i pulsanti). Un cambio di ruolo arriva ai telefoni con la prossima sincronizzazione.
- Gli amministratori iniziali sono in `DEFAULT_ADMINS` nello script; una volta cambiati dall'app, vale la lista salvata nelle Proprietà script (`ADMINS`).

## Notifica di sorpasso

Dopo ogni modifica fatta su un telefono (pesce, biscotto, cancellazione, cambio di coppie) l'app confronta la classifica
dell'evento con quella di prima. Chi era davanti e ora sta dietro riceve una notifica con i nomi di chi lo ha superato
e il suo punteggio attuale. Un pareggio non è un sorpasso. La notifica parte dal telefono che ha fatto la modifica
(non da quelli che ricevono i dati dopo) e non arriva a chi sorpassa. Per usarla serve lo script aggiornato.

## Link d'invito (niente indirizzo da incollare)

Dopo il login, in fondo alla home il pulsante **Copia link d'invito** copia un link del tipo
`https://TUO-UTENTE.github.io/marshcount/?s=INDIRIZZO-DELLO-SCRIPT`. Mandalo ai 6 pescatori: aprendolo, l'app memorizza
l'indirizzo (poi lo toglie dalla barra) e il login chiede solo email e password. L'indirizzo non è scritto nel codice su GitHub.
Se l'app è già collegata, il link non cambia nulla. Su iPhone apri il link in Safari, aggiungi l'app alla schermata Home e aprila da lì:
se il campo dell'indirizzo ricompare, incolla l'indirizzo una volta (si fa una volta sola).

## Foto di pesci e profili su Drive

Le foto dei pesci (caricate da un amministratore) e quelle dei profili vanno nella stessa cartella di Drive delle foto delle
catture (`MarshCount foto`). Nei dati viaggia solo il loro codice: gli altri telefoni scaricano la foto e la tengono in memoria,
quindi non si perdono più, nemmeno cancellando i dati del sito o cambiando telefono. Le foto già presenti sui telefoni
(amministratori per i pesci, ognuno per il proprio profilo) vengono caricate in automatico alla prima sincronizzazione dopo
l'aggiornamento. Serve lo script aggiornato (nuova versione della distribuzione).

## Profili

I profili (nomi, descrizioni, foto) li modificano solo gli amministratori, sia nell'app sia nello script. Serve lo script aggiornato.

## Consigli

I consigli vanno sul foglio (righe `idea:`). Solo gli amministratori vedono il pulsante "Elimina"; lo script rifiuta le eliminazioni degli altri. Un consiglio eliminato resta sul foglio come riga marcata come cancellata.

## Frasi delle notifiche

L'archivio `NOTIF_DB` dentro `index.html` contiene 100 frasi per le catture e 100 per i sorpassi. Ogni telefono le pesca a rotazione, senza ripeterne una finché non sono uscite tutte. Il file `notifiche-db.json` (nella cartella del progetto) è la stessa lista in forma leggibile.

## Foto grande del profilo

Gli amministratori possono cambiare la foto grande di ogni profilo ("Modifica profilo" → "Cambia foto grande"): dopo la scelta si sistema il cerchio con trascinamento e zoom. La foto grande e il cerchio vanno su Drive e si sincronizzano come le altre foto. Se la foto grande viene rimossa, torna quella di fabbrica. Lo script non cambia.

## Colonna sonora

Nella home, prima di backup e sincronizzazione, c'è la sezione con il link alla playlist Spotify e un player incorporato che si carica solo al tocco di "Ascolta qui". Serve la rete; senza accesso a Spotify i brani durano 30 secondi. Per cambiare playlist basta sostituire `SPOTIFY_PL` in `index.html`.

## Slider di foto

Nella home, tra i partecipanti e la colonna sonora, scorrono a caso le foto della cartella `slider` dentro la cartella `marshCount` su Drive.
Serve lo script aggiornato (nuova versione della distribuzione). Le foto sono lette solo da chi ha fatto il login e solo da quella cartella.
Si scarica una foto alla volta, ridotta a 1100 px e tenuta nella memoria del telefono. I file HEIC (e quelli sopra i 6 MB) arrivano come anteprima di Drive.
Se la cartella non si trova, la sezione resta nascosta. Per usare un'altra cartella: proprietà dello script `SLIDER_FOLDER_ID` con l'ID della cartella.
Il service worker non cancella più la memoria delle foto dello slider quando si aggiorna l'app.

Se lo slider non parte, gli amministratori vedono nella home il motivo (cartella non trovata, cartella vuota, script non aggiornato) e un pulsante "Riprova". Gli altri utenti non vedono nulla.

## Sezioni comprimibili (v 3.0.0)

Eventi, Pesci e punteggi, Partecipanti e Colonna sonora si aprono e chiudono toccando il titolo, con lo stesso aspetto di Backup e Sincronizzazione. All'inizio sono tutte aperte; lo stato si ricorda su ogni telefono. Lo slider delle foto resta sempre visibile.

## Notifiche solo ai partecipanti dell'evento (v 3.0.1)
La notifica di una cattura parte soltanto ai telefoni dei giocatori di quell'evento (`to` = elenco dei partecipanti, preso al momento della cattura, quindi regge anche l'invio ritardato senza rete). Chi non partecipa non riceve nulla. I sorpassi erano già personali.
Serve aggiornare anche lo script (nuova distribuzione): una vecchia versione dello script ignora `to` e continua a mandare a tutti.

## Tutti pescano con tutti (v 3.1.0)
Nel nuovo evento (e in "Turni e orari" dentro l'evento, modificabile in ogni momento dagli amministratori) c'è la casella **Tutti pescano con tutti**, per 4, 5 o 6 pescatori.
- Turni necessari: 4 pescatori → 3 turni; 5 o 6 pescatori → 5 turni (con 3 contro 2 si conta anche chi pesca nello stesso trio).
- Per ogni giorno si inseriscono gli orari (dalle… alle…). Gli orari del primo giorno si copiano sui giorni rimasti uguali; predefinito 08:00–18:00.
- Le ore totali si dividono in turni uguali. Un turno può continuare il giorno dopo: quel giorno si parte con le coppie della sera prima ("continua da ieri"), che non contano come nuovo abbinamento.
- Se i giorni sono almeno quanti i turni, resta un turno al giorno (gli orari servono solo come indicazione).
- Il cambio lo fa un amministratore con "Cambia coppie"; le catture restano alla coppia del turno in cui sono state inserite.
- Dati: `ev.allWith`, `ev.hours[giorno] = {from, to}` nel record `ev:`; `cont: 1` nel record `day:` del giorno che continua. Lo script non cambia.

## Countdown e promemoria «cambio coppie» (v 3.2.0)
Per gli eventi con «Tutti pescano con tutti» in cui si cambia coppia durante la giornata:
- **Countdown nell'app:** nella scheda del giorno di oggi, visibile a tutti, da quando inizia la pesca: «Cambio coppie tra 1:23:45 (alle 11:12)». A zero diventa «È ora di cambiare le coppie!». Se le coppie si cambiano prima, il countdown passa al cambio successivo. Nell'ultimo turno del giorno non c'è (il turno continua il giorno dopo, o la giornata finisce).
- **Notifica:** la manda lo script, anche con tutte le app chiuse. Un attivatore ogni minuto controlla gli eventi di oggi; all'ora del cambio avvisa solo i partecipanti dell'evento, con una frase a caso tra 100 (mai la stessa finché non sono uscite tutte). Si salta se le coppie sono già state cambiate o se oggi non sono mai state sorteggiate. Finestra di 30 minuti nel caso l'attivatore ritardi; mai doppioni.
- **Da fare una volta nello script:** controllare che il fuso orario del progetto sia `Europe/Zurich` (Impostazioni progetto), poi eseguire dall'editor la funzione `installaPromemoria` e autorizzare. Rieseguirla non crea doppioni.

## Promemoria della vigilia (v 3.3.0)
La sera prima del primo giorno di ogni evento, alle 20:00 (fuso dello script), ogni partecipante riceve una notifica push personale: «🎣 Pess, Grapin e Capott: domani si pesca!» con una frase a caso tra 100 (mai la stessa finché non sono uscite tutte) che contiene i nomi degli **altri** partecipanti, più il nome dell'evento.
- Vale per tutti gli eventi (non serve «Tutti pescano con tutti»); solo ai partecipanti; mai doppioni; finestra 20:00–20:29.
- Gira con lo stesso attivatore del cambio coppie (`promemoriaCoppie`): non serve installare niente di nuovo. Se l'attivatore non c'è, eseguire `installaPromemoria`.
- Se la data d'inizio di un evento cambia, il promemoria segue la nuova data.

## Indirizzo dello script dentro l'app (v 3.4.0)
L'indirizzo dello script del gruppo è scritto nel codice (`SCRIPT_URL_DEF`): il link d'invito è il semplice indirizzo dell'app, l'utente fa solo il login e non vede mai l'indirizzo dello script.
- Nella schermata di accesso il campo «indirizzo» non compare più.
- In «Sincronizzazione» l'indirizzo e «Salva e collega» li vedono solo gli amministratori.
- «Copia link d'invito» copia il link semplice (con `?s=` solo se il telefono usa un altro script).
- Un link con `?s=` resta valido e ha la precedenza (per esempio per passare a un altro script). I telefoni già collegati non cambiano.
- Se un giorno si crea uno script con un indirizzo **nuovo**, va aggiornato `SCRIPT_URL_DEF` e pubblicata una nuova versione dell'app. Una nuova *versione* della stessa distribuzione non cambia l'indirizzo.
- Il codice su GitHub è pubblico, quindi l'indirizzo è leggibile lì: senza email e password lo script non dà nessun dato.

## Cattura «a secca» (v 3.5.0)
Per i pesci con la casella **«Si può prendere a secca (+0,5)»** (scheda del pesce, solo amministratori) c'è una terza tecnica: **A secca**, che vale 0,5 punti in più di «A mosca». Esempio con una taglia da 3 punti: retrograda 2,5 · mosca 3 · secca 3,5.
- Se la casella non è mai stata toccata, vale in automatico per i pesci con «temolo» nel nome (i due temoli del catalogo).
- Non vale per i pesci mangiato/arpionato.
- Il punteggio si salva al momento della cattura: le catture già registrate non cambiano.
- Dati: `dry: true/false` nel record `fish:` (solo se la casella è stata toccata). Lo script non cambia.

## Alessandro Borghese Edition (v 3.6.0, in costruzione)
Alla creazione dell'evento c'è la casella **«Alessandro Borghese Edition»** (`ev.borghese`, nel record `ev:` solo se attiva). Con la casella attiva, ogni giorno con le coppie sorteggiate mostra il riquadro **👣 Alessandro Borghese Edition**:
- Ognuno inserisce i passi della giornata letti dal telefono (Salute / Google Fit); un amministratore vede e corregge quelli di tutti. Campo vuoto + Salva = passi tolti.
- Il risultato resta nascosto finché tutti i partecipanti li hanno inseriti, oppure fino alle 21:00 di quel giorno, oppure finché un amministratore preme «Svela ora». Dopo lo svelamento solo un amministratore può modificarli.
- Punti per ogni giorno: 3 al primo, 2 al secondo, 1 al terzo (a pari passi, stessi punti; chi segue salta le posizioni). Contano solo nella classifica individuale, non in quella di coppia.
- Si vedono solo in classifica: card del podio per ogni giorno svelato e «👣 Passi» nella riga di ognuno.
- Dati: `step:evento:giorno:nome = {n}`; giorni svelati a mano in `ev.reveal`. Lo **script** permette a ognuno di scrivere solo i propri passi (va aggiornato).

## Wall of shame (v 3.7.0)
Nuova sezione comprimibile nella Home, subito sotto Eventi: l'albo d'oro di tutti i tempi.
- Contano solo gli eventi **conclusi** (ultimo giorno passato), con la loro classifica finale (Borghese compresa).
- Per ogni evento: 1° = 3 punti, 2° = 2, 3° = 1. Pari merito nell'evento: stessi punti. Chi ha 0 punti non prende nulla; un evento senza punti non conta.
- Pari punti nel muro: davanti chi ha più vittorie, poi più secondi posti; se è tutto uguale, stessa posizione.
- Si mostrano solo i primi tre (più eventuali pari merito), con medaglie, conteggio 🥇🥈🥉 e una frase per posizione. Tocco sul nome: profilo.
- Calcolata sul telefono dai dati già sincronizzati: lo script non cambia.

## Scheda tecnica (v 3.8.0)
Nella Home, sezione **Partecipanti**, la scheda di ogni pescatore (foto, nome, caratteristica) mostra la **Scheda tecnica** compatta: tecnica preferita (secca, ninfa, streamer, cane, spinning) e quattro punteggi da 0 a 100 con mini barre (⚡ ferrata, 🧥 cappotto, 🥾 camminata, 🍷 aperitivo).
Toccando il pescatore, nel profilo (sotto foto e descrizione) c'è la **📋 Scheda tecnica** completa: barre grandi e una battuta che cambia con il voto (0–33, 34–66, 67–100).
- I voti li dà la giuria: solo gli amministratori, in «Modifica profilo» (cursori, «Togli» per lasciare vuoto).
- All'inizio è tutto vuoto: la scheda mostra «Scheda tecnica in arrivo». Le voci vuote non compaiono.
- Dati: `bios[i].skills` nel record `part` (sincronizzato e nel backup). Lo script non cambia.

## Biscotti della fortuna automatici (v 3.9.0)
Ogni giorno di evento, ogni partecipante riceve **un** biscotto della fortuna come notifica push («Biscotto della fortuna»), a un orario a caso tra le 8 e le 20, mai insieme agli altri (almeno 15 minuti di distanza, se c'è spazio).
- **Orario:** creando un evento di un giorno si indica l'orario di pesca («dalle… alle…», già 08:00–20:00): i biscotti arrivano dentro quell'orario. Con «Tutti pescano con tutti» si usano i suoi orari, giorno per giorno; i giorni senza orario restano 8–20. Se le coppie vengono sorteggiate dopo la fine dell'orario, quel giorno niente biscotti.
- Lo script estrae uno dei 1500 messaggi di `biscotti.gs` (mai lo stesso finché non sono usciti tutti) e lo scrive nell'evento: 500 frasi, 400 penitenze, 300 bonus/malus singoli, 299 di coppia, 1 vuoto.
- Bonus/malus e frasi valgono subito. Un bonus/malus di coppia va alla coppia (o trio) di quel momento; chi pesca da solo lo prende per sé.
- **Penitenza:** notifica con i pulsanti **Accetta / Rifiuta** (su Android; su iPhone le app web non hanno pulsanti nelle notifiche: si tocca la notifica e si risponde nell'app). Rifiutata: −5 subito. Accettata: il compagno di coppia (o un amministratore, se pesca da solo) riceve una notifica e conferma con «Confermo: l'ha fatta» → 0 punti. Senza risposta o senza conferma a mezzanotte: −5.
- Se le coppie del giorno non sono ancora sorteggiate, i biscotti aspettano il sorteggio (entro le 20).
- Il pulsante «🥠 Biscotto» per i biscotti a mano resta solo per gli amministratori.
- Lo **script** va aggiornato: file principale + nuovo file `biscotti.gs` nello stesso progetto. Usa l'attivatore `promemoriaCoppie` già installato.
- Dati: `ck:evento:giorno:id` con `auto: 1`, `kind` (`msg`, `points`, `penance`), `st` (`pending`, `accepted`, `refused`, `done`), `by` (chi conferma). Lo script controlla che solo il diretto interessato risponda e solo un compagno confermi.

## Correzione (v 3.9.1)
Aprendo un evento, il riquadro «Turni e orari» degli amministratori gli aggiungeva un elenco orari vuoto, che poi veniva inviato al foglio (un invio inutile per ogni evento aperto). Ora l'elenco si crea solo quando servono davvero gli orari, e un elenco vuoto non viene più inviato. Nessun effetto su punteggi, turni o biscotti.

## Messaggio ai partecipanti (v 3.10.1)
Nella scheda di un evento, gli amministratori hanno il riquadro **📣 Messaggio ai partecipanti**: titolo (max 60 caratteri) e messaggio (max 300) scritti a mano, inviati come notifica push ai partecipanti dell'evento (tranne chi scrive). Nessuno storico nell'app. Senza rete il messaggio resta in coda e riparte da solo (fino a 12 ore). Serve la sincronizzazione attiva. Lo script non cambia.

## Penitenza: un'ora di tempo (v 3.11.1)
- **Accettata:** parte notifica a tutti i partecipanti («🥠 Penitenza accettata!», con chi deve confermare) e un countdown di un'ora, visibile nella riga della penitenza.
- **Confermata entro l'ora** dal compagno (o da un admin se pesca da solo): 0 punti e notifica a tutti («✅ Penitenza fatta»).
- **Scaduta l'ora senza conferma:** −5 subito, non si può più confermare (vale anche se l'ora passa la mezzanotte). Il «−5 a mezzanotte» resta solo per le penitenze mai accettate né rifiutate.
- **Lo script** manda «⏳ 10 minuti alla fine» (a chi la deve fare e a chi la deve confermare) e «⌛ Tempo scaduto» (a tutti i partecipanti), anche con le app chiuse. Controlla anche che l'ora di accettazione sia quella vera (margine 10 minuti) e che la conferma arrivi entro l'ora.
