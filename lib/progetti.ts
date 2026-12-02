/* I lavori di Consortium: una scheda per progetto, letta dalla home (sezione
   Lavori), dall'indice /lavori e dalle pagine /lavori/[slug].
   Regole: niente nomi di persone, niente prezzi del cliente, niente numeri
   senza fonte, e nei testi pubblici mai il nome della piattaforma e-commerce. */

export type Fase = {
  quando: string;
  titolo: string;
  stato: "fatto" | "in-corso" | "prossimo";
};

export type Capitolo = { titolo: string; testo: string; stato?: "in-corso" | "prossimo" };

export type Progetto = {
  slug: string;
  n: string;
  nome: string;
  settore: string;
  luogo: string;
  stato: string;
  sommario: string;
  richiesta: string;
  capitoli: Capitolo[];
  fasi: Fase[];
  voci: string[];
  link?: { href: string; label: string };
  /** Il programma si scarica dall'area riservata /scarica, con la parola d'ordine. */
  scarica?: { label: string; nota: string };
  /** Cosa scrivere sotto «Online» quando non c'è un sito da aprire. */
  online?: string;
  visual: "settanta" | "flow" | "nobi" | "ora" | "cassa" | "savior";
};

export const PROGETTI: Progetto[] = [
  {
    slug: "ora",
    n: "01",
    nome: "Ora by Consortium",
    settore: "App iPhone · Orologi di pregio",
    luogo: "Napoli, per tutta Italia",
    stato: "Collaudo finito · verso l'App Store",
    sommario:
      "L'app per chi compra e vende orologi: rivenditori, negozi e appassionati. Il magazzino ai prezzi di vendita, i conti che si scrivono da soli e un mercato riservato fra colleghi, nativa su iPhone.",
    richiesta:
      "Siamo partiti da un gestionale web per i rivenditori di orologi: vetrina dei pezzi, permute, conto vendita, rate. Ma chi fa questo mestiere lavora in piedi, al telefono, con il pezzo in mano. Serviva un'app vera, che stesse in tasca e mettesse in contatto i colleghi fra loro.",
    capitoli: [
      {
        titolo: "Il magazzino",
        testo:
          "Ogni orologio con foto, referenza, seriale, scatola e garanzia, costo e prezzo di vendita. A colpo d'occhio cosa c'è, quanto è costato, quanto renderà, e quali pezzi sono fermi da troppo tempo.",
      },
      {
        titolo: "I conti si scrivono da soli",
        testo:
          "Acquisti, vendite, incassi e spese diventano cassa, banca, crediti e margine del mese. Si tocca un numero e l'app mostra da dove viene, movimento per movimento.",
      },
      {
        titolo: "Il Consorzio",
        testo:
          "Un mercato fra colleghi: ogni pezzo ha un prezzo per i rivenditori e uno per gli appassionati, e il primo lo vedono solo i rivenditori. Offerte, controproposte e accordo si chiudono in trattativa, dentro l'app.",
      },
      {
        titolo: "La vendita a mano, con il QR",
        testo:
          "Il cliente è davanti al banco: uno scambio di QR e Face ID chiude la vendita in pochi secondi, anche con chi l'app non ce l'ha ancora.",
      },
      {
        titolo: "Il registro di pubblica sicurezza",
        testo:
          "Quando si compra da un privato, l'app compila il registro con le generalità e la foto del documento, cifrata e visibile solo al negozio. Pronto da stampare.",
      },
      {
        titolo: "Preventivi, proforma e fatture",
        testo:
          "Documenti intestati al negozio, in regime del margine o forfettario, numerati per tipo e per anno. Un documento emesso si annulla, non si cancella.",
      },
      {
        titolo: "La prova del fuoco",
        testo:
          "Prima del lancio l'abbiamo messa sotto carico con una vita inventata di acquisti, vendite e scambi, controllando dopo ogni passo che i conti tornassero al centesimo. Oltre 260 prove automatiche girano a ogni modifica.",
      },
      {
        titolo: "L'App Store",
        testo:
          "La scheda, gli abbonamenti e la revisione di Apple: l'ultimo tratto prima di aprire a tutti i rivenditori.",
        stato: "in-corso",
      },
    ],
    fasi: [
      { quando: "Agosto 2026", titolo: "Gestionale web dei rivenditori", stato: "fatto" },
      { quando: "Settembre 2026", titolo: "Vetrina condivisa fra negozi", stato: "fatto" },
      { quando: "Novembre 2026", titolo: "L'app nativa per iPhone", stato: "fatto" },
      { quando: "Novembre 2026", titolo: "Consorzio, trattative e documenti", stato: "fatto" },
      { quando: "Dicembre 2026", titolo: "Collaudo pre-lancio", stato: "fatto" },
      { quando: "In corso", titolo: "Pubblicazione sull'App Store", stato: "in-corso" },
    ],
    voci: [
      "App iPhone nativa",
      "Magazzino",
      "Conti automatici",
      "Mercato fra colleghi",
      "Vendita con QR",
      "Registro e documenti",
    ],
    online: "Presto sull'App Store",
    visual: "ora",
  },
  {
    slug: "cassa",
    n: "02",
    nome: "Cassa by Consortium",
    settore: "Gestionale · Bar tabacchi",
    luogo: "Napoli e provincia",
    stato: "In collaudo",
    sommario:
      "Il banco e l'ufficio di un gruppo di bar tabacchi con più sedi. Cassa touch a tutto schermo che lavora anche senza internet, registratori fiscali e cassa automatica in rete, gratta e vinci seguiti biglietto per biglietto, ordini ai fornitori calcolati sul venduto.",
    richiesta:
      "Tre sedi, due mestieri nello stesso locale: il bar batte lo scontrino, i tabacchi e i giochi no. I programmi in uso non tenevano insieme banco, magazzino e conti, e ogni settimana l'ordine dei tabacchi si faceva a occhio. Serviva un sistema solo, veloce al banco e preciso in ufficio.",
    capitoli: [
      {
        titolo: "Il banco",
        testo:
          "Tasti grandi per categoria, lettore di barcode, badge del cassiere e turni. Il conto separa da solo quello che va a scontrino da quello che è esonerato, e sceglie su quale registratore fiscale stamparlo.",
      },
      {
        titolo: "Cassa automatica e registratori in rete",
        testo:
          "Il banco parla con la cassa automatica per i contanti e il resto, e con i registratori fiscali della sede. Le vincite si pagano dal banco e la macchina eroga.",
      },
      {
        titolo: "Gratta e vinci, biglietto per biglietto",
        testo:
          "Ogni biglietto si legge dal suo codice: gioco, pacco e numero. Un pacco non attivato si blocca, un biglietto già venduto che ripassa diventa da solo una vincita da pagare.",
      },
      {
        titolo: "Gli ordini della settimana",
        testo:
          "La proposta d'ordine dei tabacchi e dei gratta e vinci parte dal venduto delle settimane prima, sede per sede, con la scadenza del fornitore. Si esporta pronta da mandare al fornitore.",
      },
      {
        titolo: "Carico da fattura",
        testo:
          "La fattura del fornitore, anche in PDF, si legge e diventa carico di magazzino: righe abbinate agli articoli, pesi dei tabacchi, aggio e prezzi d'acquisto per sede.",
      },
      {
        titolo: "Senza internet non si ferma",
        testo:
          "Ogni postazione ha i suoi dati in locale e si allinea con il cloud quando la rete torna. Una sede che resta offline continua a vendere, e l'ufficio vede tutte le sedi.",
      },
      {
        titolo: "L'ufficio",
        testo:
          "Articoli e categorie condivisi fra le sedi, inventario, statistiche e specchietto della giornata, utenti e permessi, stampanti e tasti del banco. Tutto da tastiera, senza mai prendere il mouse.",
      },
      {
        titolo: "Installazione e aggiornamenti",
        testo:
          "Un installatore per Windows, scaricabile dall'area riservata, e aggiornamenti che arrivano da soli: al banco solo a conto vuoto, per non fermare mai una vendita.",
      },
      {
        titolo: "Le sedi accese",
        testo:
          "Il passaggio dai vecchi programmi con anagrafiche e giacenze, la prova con i registratori veri e poi una sede alla volta.",
        stato: "prossimo",
      },
    ],
    fasi: [
      { quando: "Novembre 2026", titolo: "Studio dei programmi in uso e delle regole fiscali", stato: "fatto" },
      { quando: "Novembre 2026", titolo: "Banco, ufficio e cloud delle sedi", stato: "fatto" },
      { quando: "Novembre 2026", titolo: "Gratta e vinci, ordini e carico da fattura", stato: "fatto" },
      { quando: "Dicembre 2026", titolo: "Installatore Windows e aggiornamenti", stato: "fatto" },
      { quando: "In corso", titolo: "Collaudo di ogni schermata", stato: "in-corso" },
      { quando: "Prossimo", titolo: "Accensione, una sede alla volta", stato: "prossimo" },
    ],
    voci: [
      "Banco touch",
      "Lavoro offline",
      "Registratori e cassa automatica",
      "Gratta e vinci",
      "Ordini sul venduto",
      "Più sedi",
    ],
    scarica: { label: "Scarica Cassa", nota: "Windows · con parola d'ordine" },
    visual: "cassa",
  },
  {
    slug: "savior",
    n: "03",
    nome: "We Are Savior",
    settore: "Piattaforma · Consulenza d'impresa",
    luogo: "Napoli",
    stato: "Online in prova · app iPhone in collaudo",
    sommario:
      "La piattaforma che mette l'impresa allo stesso tavolo con gli esperti giusti. Una consulenza si chiede dal telefono raccontando il problema; lo studio compone il tavolo, la call si fa in video e si paga solo dopo il sì. Con finanziamenti e check dell'azienda.",
    richiesta:
      "Uno studio di consulenza voleva portare il suo metodo fuori dall'ufficio: l'imprenditore che ha un problema non deve sapere a chi rivolgersi, deve solo raccontarlo. Serviva un'app per l'impresa, una console per lo studio e un modo sicuro di far girare i documenti.",
    capitoli: [
      {
        titolo: "La consulenza, allo stesso tavolo",
        testo:
          "L'imprenditore racconta il problema e carica i documenti. Lo studio legge, sceglie i professionisti per area e propone gli orari. La call si fa in video dentro l'app, e si paga solo dopo il sì dello studio.",
      },
      {
        titolo: "Il finanziamento",
        testo:
          "La richiesta parte dall'app con importo, scopo e documenti. Le banche aprono la scheda dell'impresa e le offerte arrivano a confronto: rata, tasso e durata, una accanto all'altra.",
      },
      {
        titolo: "Il check dell'azienda",
        testo:
          "Bilanci e centrale rischi letti dallo studio, restituiti come forze e debolezze dell'azienda. Anche per gli assetti organizzativi che la legge chiede alle imprese.",
      },
      {
        titolo: "La cassaforte dei documenti",
        testo:
          "Ogni pratica sa quali documenti le servono e quali mancano. I file viaggiano cifrati e restano in Europa.",
      },
      {
        titolo: "La console dello studio",
        testo:
          "Le richieste in arrivo con il semaforo dell'urgenza, l'agenda, le aziende seguite e gli incassi. Pensata per il touch, con bersagli grandi.",
      },
      {
        titolo: "Il video",
        testo:
          "Venti secondi di motion design per raccontare la piattaforma, fatti in casa senza programmi di montaggio: ogni fotogramma è codice.",
      },
      {
        titolo: "L'app per iPhone",
        testo:
          "Nativa, con le componenti di Apple e accesso con Face ID; sul computer e su Android la stessa esperienza in una web app.",
        stato: "in-corso",
      },
    ],
    fasi: [
      { quando: "Ottobre 2026", titolo: "Metodo, schermate e architettura", stato: "fatto" },
      { quando: "Ottobre 2026", titolo: "Prima demo e video", stato: "fatto" },
      { quando: "Novembre 2026", titolo: "Piattaforma online, consulenza completa", stato: "fatto" },
      { quando: "Novembre 2026", titolo: "Finanziamenti e check", stato: "fatto" },
      { quando: "In corso", titolo: "App iPhone e prova con le prime imprese", stato: "in-corso" },
    ],
    voci: [
      "App iPhone",
      "Console dello studio",
      "Video call",
      "Finanziamenti",
      "Documenti cifrati",
      "Motion design",
    ],
    online: "Su invito, in prova con le prime imprese",
    visual: "savior",
  },
  {
    slug: "flow",
    n: "04",
    nome: "Flow by Consortium",
    settore: "Gestionale · E-commerce e negozio",
    luogo: "Napoli",
    stato: "In produzione, ogni giorno",
    sommario:
      "Il sistema che manda avanti il negozio: di notte raccoglie vendite e incassi, al mattino il foglio della giornata è già compilato. Evade gli ordini, compra le etichette, segue ogni pacco fino alla consegna e tiene la contabilità in partita doppia.",
    richiesta:
      "Un negozio con boutique e vendita online lavorava su tre programmi che non si parlavano: l'e-commerce, i corrieri e un vecchio software di contabilità dove ogni giornata si ricopiava a mano. Serviva un solo posto dove i numeri tornano.",
    capitoli: [
      {
        titolo: "La raccolta notturna",
        testo:
          "Alle 5 del mattino Flow legge vendite, incassi, rimborsi e buoni regalo della giornata. Quando si apre l'ufficio il foglio della giornata è già compilato e quadrato.",
      },
      {
        titolo: "Spedizioni, dall'ordine alla consegna",
        testo:
          "Sceglie il servizio del corriere, compra l'etichetta, la stampa, scrive il tracking sull'ordine e lo segue fino al «consegnato». Una guardia impedisce di comprare due volte la stessa etichetta.",
      },
      {
        titolo: "Pacchi pronti: la pistola e la TV",
        testo:
          "In magazzino si confeziona, in ufficio si spara il codice di ogni pacco davanti al corriere. Lo schermo da 65 pollici diventa verde o rosso, e nessun pacco esce senza essere contato.",
      },
      {
        titolo: "Gli «hurrà» in tempo reale",
        testo:
          "Ogni ordine online, vendita in negozio, pagamento arrivato e pacco consegnato compare sulla TV dell'ufficio con un'animazione e un suono. L'azienda vede il suo lavoro mentre succede.",
      },
      {
        titolo: "Carico da fattura",
        testo:
          "La fattura del fornitore diventa carico di magazzino con quadratura: pezzi e importi devono tornare, poi le quantità si aggiornano sul negozio online.",
      },
      {
        titolo: "Contabilità in partita doppia",
        testo:
          "Lo storico migrato dal vecchio programma, gli estratti conto e le fatture importati con il riscontro dei doppioni, il piano dei conti, le stampe in PDF ed Excel. La giornata diventa una scrittura da sola.",
      },
      {
        titolo: "Accessi per ruolo",
        testo:
          "Amministratori, commesse, magazzino: ognuno vede solo le schermate che gli servono. La regola vive nel database, non nel menù.",
      },
      {
        titolo: "L'assistente WhatsApp",
        testo:
          "Il messaggio «il tuo pacco è partito» al cliente, scritto da Flow nel momento in cui l'etichetta esiste. Con orari e tetti giornalieri per non disturbare.",
        stato: "in-corso",
      },
      {
        titolo: "La stazione in ufficio, sempre accesa",
        testo:
          "Una postazione 24/7 che stampa da sola e fa da mani al sistema. I dati restano nel cloud: se salta la corrente si perdono solo le stampe, mai un ordine.",
        stato: "prossimo",
      },
    ],
    fasi: [
      { quando: "Agosto 2026", titolo: "Raccolta notturna e foglio giornata", stato: "fatto" },
      { quando: "Settembre 2026", titolo: "Contabilità migrata in produzione", stato: "fatto" },
      { quando: "Settembre 2026", titolo: "Pacchi pronti, pistola e TV", stato: "fatto" },
      { quando: "Settembre 2026", titolo: "Carico da fattura", stato: "fatto" },
      { quando: "Settembre 2026", titolo: "Stampe della contabilità", stato: "fatto" },
      { quando: "Ottobre 2026", titolo: "Assistente WhatsApp", stato: "in-corso" },
      { quando: "Prossimo", titolo: "Stazione 24/7 in ufficio", stato: "prossimo" },
    ],
    voci: [
      "Raccolta notturna",
      "Foglio giornata",
      "Etichette e tracking",
      "Carico da fattura",
      "Partita doppia",
      "Accessi per ruolo",
    ],
    visual: "flow",
  },
  {
    slug: "settanta-eu",
    n: "05",
    nome: "settanta.eu",
    settore: "E-commerce · Moda sartoriale",
    luogo: "Napoli",
    stato: "Online",
    sommario:
      "Il negozio online di un marchio di abbigliamento sartoriale con boutique fisica. Catalogo, schede prodotto, lounge clienti su WhatsApp e un checkout collegato al gestionale, che evade e spedisce gli ordini da solo.",
    richiesta:
      "Un marchio che produce i suoi capi e li vende in boutique voleva un negozio online all'altezza del negozio vero: fotografie coerenti, varianti di colore che si parlano, codici articolo puliti e ordini che partono senza che nessuno li ricopi a mano.",
    capitoli: [
      {
        titolo: "Il negozio online",
        testo:
          "Catalogo, collezioni e schede prodotto su misura. Ogni colore di un capo è un prodotto a sé, collegato agli altri da una fila di pastiglie: chi guarda il blu vede subito che esiste anche in sabbia.",
      },
      {
        titolo: "La Lounge su WhatsApp",
        testo:
          "Chi lascia il numero entra nella Lounge e riceve uno sconto di benvenuto: un canale diretto con il cliente, senza passare dalla pubblicità.",
      },
      {
        titolo: "Codici e barcode, una regola sola",
        testo:
          "Tutti i 4.527 codici articolo riscritti con un unico criterio, ARTICOLO-COLORE-TAGLIA, e barcode completati su ogni variante. Con l'archivio per tornare indietro.",
      },
      {
        titolo: "Fotografia in serie",
        testo:
          "Un flusso di post-produzione che lavora uno shooting intero con un comando: ritaglio a proporzioni fisse, bianco pareggiato, nomi file coerenti. Le foto restano vere: niente scontorni.",
      },
      {
        titolo: "Catalogo in figura intera con l'AI",
        testo:
          "Ogni colore di ogni capo indossato da un modello generato, sempre lo stesso, con regole di vestibilità per categoria. Le foto vere restano per i dettagli.",
        stato: "in-corso",
      },
      {
        titolo: "Etichette di composizione con QR",
        testo:
          "Stampate in casa su raso, in italiano e inglese, con il QR che porta alla scheda del capo. I dati arrivano dal catalogo, non da un foglio a parte.",
        stato: "in-corso",
      },
    ],
    fasi: [
      { quando: "Base", titolo: "Negozio online e Lounge", stato: "fatto" },
      { quando: "Settembre 2026", titolo: "Evasione e spedizioni automatiche", stato: "fatto" },
      { quando: "Settembre 2026", titolo: "Fotografia in serie", stato: "fatto" },
      { quando: "Settembre 2026", titolo: "Codici articolo e barcode", stato: "fatto" },
      { quando: "Ottobre 2026", titolo: "Catalogo in figura intera (AI)", stato: "in-corso" },
      { quando: "Ottobre 2026", titolo: "Etichette di composizione", stato: "in-corso" },
      { quando: "Prossimo", titolo: "App per i clienti, con tessera fedeltà", stato: "prossimo" },
    ],
    voci: [
      "E-commerce su misura",
      "Catalogo e varianti",
      "Lounge WhatsApp",
      "Spedizioni automatiche",
      "Fotografia prodotto",
      "Immagini AI",
    ],
    link: { href: "https://settanta.eu", label: "Visita il sito" },
    visual: "settanta",
  },
  {
    slug: "nobi-suites",
    n: "06",
    nome: "NOBI Suites",
    settore: "Hospitality · Suite per chi viaggia per lavoro",
    luogo: "Aversa (CE)",
    stato: "Online · prenotazione diretta in costruzione",
    sommario:
      "Sei suite per chi viaggia per lavoro, dentro un centro direzionale a cinque minuti dalla stazione. Abbiamo costruito tutto da zero: l'identità, il marchio, il sito bilingue, il video e la presentazione. Adesso stiamo cablando il motore delle prenotazioni.",
    richiesta:
      "Una struttura ricettiva che ancora non esisteva, e che voleva nascere completa: marca, sito, prenotazione diretta, gestione, adempimenti e collegamento ai portali. Il tutto per un ospite preciso, chi è in trasferta e domani ha una giornata che conta.",
    capitoli: [
      {
        titolo: "L'identità «Night»",
        testo:
          "La O di NOBI è una luna calante con un punto di luce. Tre direzioni presentate, una scelta. Una palette notturna, un solo carattere in tre pesi, un tono fatto di poche parole, in italiano e in inglese.",
      },
      {
        titolo: "Il sito",
        testo:
          "Scuro per scelta della marca. Le date di arrivo e partenza già nella prima schermata, le due famiglie di suite, i servizi inclusi (autista per tutto il soggiorno, colazione, concierge, fattura unica per le aziende), le distanze che contano.",
      },
      {
        titolo: "Il video",
        testo:
          "Un'intro di trenta secondi generata e montata in casa, in due tagli: orizzontale per il computer e verticale 9:16 per il telefono, chiuso prima del logo perché non faccia doppione con la barra.",
      },
      {
        titolo: "La presentazione",
        testo:
          "Trenta slide per la proprietà: il luogo, il nome, il marchio, le direzioni scartate e perché, le regole d'uso. Online accanto al sito, fuori dai motori di ricerca.",
      },
      {
        titolo: "Dominio, email, messa online",
        testo:
          "Dominio e caselle aziendali configurati, sito pubblicato e servito dal dominio vero, con il «www» che porta all'indirizzo principale.",
      },
      {
        titolo: "Prenotazione diretta",
        testo:
          "Disponibilità e tariffe lette dal channel manager, pagamento online, conferma vera. Chi prenota dal sito non paga commissioni ai portali, e la camera non si vende due volte.",
        stato: "in-corso",
      },
      {
        titolo: "Gestione e adempimenti",
        testo:
          "Back-office delle prenotazioni, schedine degli alloggiati, statistiche regionali, tassa di soggiorno e fatture: tutto dallo stesso posto.",
        stato: "prossimo",
      },
      {
        titolo: "Portali e lancio",
        testo:
          "Collegamento ai grandi portali di prenotazione con calendario unico, e il collaudo finale (sicurezza, velocità, privacy) prima di aprire le vendite.",
        stato: "prossimo",
      },
    ],
    fasi: [
      { quando: "Agosto 2026", titolo: "Studio e scelta del channel manager", stato: "fatto" },
      { quando: "Settembre 2026", titolo: "Identità di marca e dominio", stato: "fatto" },
      { quando: "Settembre 2026", titolo: "Sito, video e presentazione online", stato: "fatto" },
      { quando: "Ottobre 2026", titolo: "Prenotazione diretta e pagamenti", stato: "in-corso" },
      { quando: "Prossimo", titolo: "Gestione e adempimenti", stato: "prossimo" },
      { quando: "Prossimo", titolo: "Portali e apertura", stato: "prossimo" },
    ],
    voci: [
      "Identità di marca",
      "Sito bilingue",
      "Video",
      "Presentazione",
      "Prenotazione diretta",
      "Channel manager",
    ],
    link: { href: "https://nobisuites.com", label: "Visita il sito" },
    visual: "nobi",
  },
];

export function progetto(slug: string) {
  return PROGETTI.find((p) => p.slug === slug);
}

/* ---- In cantiere -------------------------------------------------------- */

export const FASI_CANTIERE = ["Studio", "Progetto", "Sviluppo", "Online"] as const;

export type Cantiere = {
  area: string;
  titolo: string;
  testo: string;
  fase: number; // indice in FASI_CANTIERE
  nota: string;
  slug?: string;
};

export const CANTIERE: Cantiere[] = [
  {
    area: "App iPhone",
    titolo: "Ora, verso l'App Store",
    testo:
      "Gestionale e mercato degli orologi in tasca: collaudo pre-lancio finito, ora la scheda e gli abbonamenti per Apple.",
    fase: 2,
    nota: "collaudo finito",
    slug: "ora",
  },
  {
    area: "Bar tabacchi",
    titolo: "Cassa, il banco di più sedi",
    testo:
      "Banco touch, ufficio e cloud delle sedi, con registratori fiscali e cassa automatica in rete. Si prova schermata per schermata.",
    fase: 2,
    nota: "in collaudo, installatore pronto",
    slug: "cassa",
  },
  {
    area: "Consulenza",
    titolo: "We Are Savior su iPhone",
    testo:
      "La piattaforma è online in prova; l'app nativa porta consulenze, finanziamenti e documenti in tasca all'imprenditore.",
    fase: 2,
    nota: "web online, app in collaudo",
    slug: "savior",
  },
  {
    area: "Controllo di gestione",
    titolo: "Quadra, i conti dei clienti di uno studio",
    testo:
      "I file del mese letti in automatico e il prospetto di controllo di gestione compilato in pochi secondi, con le quadrature.",
    fase: 3,
    nota: "in uso ogni mese",
  },
  {
    area: "Edilizia",
    titolo: "Cardarella, il gestionale dei cantieri",
    testo:
      "Dall'offerta all'incasso: computo sul prezzario regionale, cantieri, acquisti, SAL, F24 e cassa a tre mesi, con l'AI che legge le fatture.",
    fase: 2,
    nota: "pronto per la prima impresa",
  },
  {
    area: "Hospitality",
    titolo: "Prenotazione diretta per NOBI Suites",
    testo:
      "Disponibilità dal channel manager, pagamento online e conferma vera, dentro il sito della struttura.",
    fase: 2,
    nota: "sito online, motore in costruzione",
    slug: "nobi-suites",
  },
  {
    area: "AI · Fotografia",
    titolo: "Un catalogo intero in figura intera",
    testo:
      "Ogni colore di ogni capo indossato dallo stesso modello generato, con le regole di vestibilità per categoria.",
    fase: 3,
    nota: "categorie in uscita ogni settimana",
    slug: "settanta-eu",
  },
  {
    area: "App iPhone e Mac",
    titolo: "Scrivente, la calcolatrice col nastro",
    testo:
      "Il metodo delle calcolatrici scriventi da ufficio, con lo scontrino che scorre e si strappa, portato su telefono e computer.",
    fase: 2,
    nota: "prototipo provato, ora nativa",
  },
];
