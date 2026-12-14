import type { BilingualText } from '../types';

/**
 * Computer Science, Chapter 4 "Sistemi operativi e applicazioni" (textbook pp. 72–99):
 * the teacher's 100 bilingual multiple-choice questions, filed under the chapter's three missions
 * (a4m1 operating system, a4m2 files/folders/GUI, a4m3 apps/sensors/licences).
 *
 * Source: "Capitolo 4 — Sistemi operativi e applicazioni: domande 1–100 (IT & EN)". Questions and
 * options are kept as written there; `why` is the short answer summary given with each question.
 * The first answer is the correct one (the test shuffles them); the other three keep the source order.
 * See docs/question-style-guide.md for how new questions should be written.
 */
export interface CsChapterQuestion {
  /** Existing Chapter 4 mission whose test pool the question joins. */
  missionId: 'a4m1' | 'a4m2' | 'a4m3';
  /** Where the question comes from in the teacher's question set. */
  bookRef: string;
  q: BilingualText;
  a: BilingualText[];
  why: BilingualText;
}

export const CS_CH4_QUESTIONS: CsChapterQuestion[] = [
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 1',
    q: ['What is an operating system (OS)?', 'Che cos\'è un sistema operativo (OS)?'],
    a: [
      ['System software that manages hardware resources and acts as an interface among user, hardware, and applications', 'Il software di sistema che gestisce le risorse hardware e fa da interfaccia tra utente, hardware e applicazioni'],
      ['A hardware component inside the microprocessor', 'Un componente hardware interno al microprocessore'],
      ['A type of network cable used to connect servers', 'Un tipo di cavo di rete per collegare i server'],
      ['A software license valid only for spreadsheets', 'Una licenza software valida solo per fogli di calcolo'],
    ],
    why: ['System software that manages hardware resources and mediates among user, hardware, and apps.', 'Software di sistema che gestisce le risorse hardware e media tra utente, hardware e app.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 2',
    q: ['What is the central core of an operating system that manages CPU, memory, and devices?', 'Qual è il nucleo centrale di un sistema operativo che gestisce CPU, memoria e dispositivi?'],
    a: [
      ['The kernel', 'Il kernel'],
      ['The browser', 'Il browser'],
      ['The Recycle Bin', 'Il Cestino'],
      ['The URL', 'L\'URL'],
    ],
    why: ['The kernel.', 'Il kernel.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 3',
    q: ['What is meant by a process in an operating system?', 'Che cosa si intende per processo in un sistema operativo?'],
    a: [
      ['A running program allocated resources such as memory and CPU time by the system', 'Un programma in esecuzione a cui il sistema assegna risorse come memoria e tempo di CPU'],
      ['A compressed image file', 'Un file immagine compresso'],
      ['An empty folder on the hard drive', 'Una cartella vuota sul disco fisso'],
      ['A satellite transmission protocol', 'Un protocollo di trasmissione satellitare'],
    ],
    why: ['A running program allocated resources (memory, CPU).', 'Un programma in esecuzione a cui vengono assegnate risorse (memoria, CPU).']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 4',
    q: ['What does multitasking mean in a modern operating system?', 'Che cosa significa multitasking in un sistema operativo moderno?'],
    a: [
      ['The ability to manage multiple processes or tasks apparently in parallel', 'La capacità di gestire più processi o attività apparentemente in parallelo'],
      ['The inability to open more than one window at a time', 'L\'impossibilità di aprire più di una finestra alla volta'],
      ['Exclusive use of the keyboard without a mouse', 'L\'uso esclusivo della tastiera senza mouse'],
      ['Automatic removal of temporary files', 'La rimozione automatica dei file temporanei'],
    ],
    why: ['Concurrent or interleaved management of multiple processes/tasks.', 'Gestione simultanea o alternata di più processi/attività.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 5',
    q: ['What is the difference between foreground and background execution?', 'Qual è la differenza tra esecuzione in foreground e in background?'],
    a: [
      ['Foreground is the active task the user interacts with directly; background runs behind the scenes without constant interaction', 'Foreground è l\'attività attiva con cui l\'utente interagisce direttamente; background gira dietro le quinte senza richiedere interazione continua'],
      ['There is no difference between the two states', 'Non c\'è alcuna differenza tra i due stati'],
      ['Foreground is only for mobile devices; background only for printers', 'Foreground è solo per dispositivi mobili; background solo per stampanti'],
      ['Background deletes files; foreground compresses them', 'Background cancella i file; foreground li comprime'],
    ],
    why: ['Foreground is active with direct interaction; background runs behind the scenes.', 'Foreground è in primo piano con interazione diretta; background gira in secondo piano.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 6',
    q: ['What is the task manager (or system monitor) used for?', 'A che cosa serve il task manager (o monitor di sistema)?'],
    a: [
      ['To inspect running processes, CPU/memory usage, and terminate frozen applications', 'A controllare processi attivi, utilizzo di CPU/memoria e terminare applicazioni bloccate'],
      ['To configure the Wi-Fi router password', 'A configurare la password del router Wi-Fi'],
      ['To create formatted text documents', 'A creare documenti di testo formattato'],
      ['To replace the hard drive', 'A sostituire il disco rigido'],
    ],
    why: ['Monitors processes and resources (CPU, RAM) and lets you end frozen apps.', 'Monitora processi e risorse (CPU, RAM) e permette di chiudere app bloccate.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 7',
    q: ['What is the boot process (startup sequence)?', 'Che cos\'è il boot process (procedura di avvio)?'],
    a: [
      ['The hardware initialization sequence and loading of the operating system into working memory', 'La sequenza di inizializzazione hardware e caricamento del sistema operativo nella memoria di lavoro'],
      ['The permanent uninstallation of all applications', 'La disinstallazione definitiva di tutte le applicazioni'],
      ['Copying a file from one folder to another', 'La copia di un file da una cartella a un\'altra'],
      ['Compressing a video file', 'La compressione di un file video'],
    ],
    why: ['Startup sequence that initializes hardware and loads the operating system.', 'Sequenza di avvio che inizializza l\'hardware e carica il sistema operativo.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 8',
    q: ['What is UEFI (which succeeded traditional BIOS)?', 'Che cos\'è l\'UEFI (che ha succeduto il tradizionale BIOS)?'],
    a: [
      ['A startup firmware interface that initializes components at power-on and launches the bootloader/OS', 'Un\'interfaccia firmware di avvio che inizializza i componenti all\'accensione e avvia il bootloader/OS'],
      ['A language for writing web pages', 'Un linguaggio per scrivere pagine web'],
      ['A motion sensor on smartphones', 'Un sensore di movimento degli smartphone'],
      ['A file system folder', 'Una cartella del file system'],
    ],
    why: ['Startup firmware that checks initial hardware and launches the operating system.', 'Firmware di avvio che controlla l\'hardware iniziale e avvia il sistema operativo.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 9',
    q: ['What is the difference between RAM and mass storage during program execution?', 'Quale differenza c\'è tra RAM e memoria di massa durante l\'esecuzione dei programmi?'],
    a: [
      ['RAM is fast volatile working memory for active data/instructions; mass storage retains data persistently when powered off', 'La RAM è memoria di lavoro volatile e veloce per dati/istruzioni in uso; la memoria di massa conserva i dati in modo persistente anche a computer spento'],
      ['There is no difference: both are non-volatile memories', 'Non c\'è alcuna differenza: sono entrambe memorie non volatili'],
      ['Mass storage is faster and always volatile; RAM is slow and permanent', 'La memoria di massa è più veloce ed è sempre volatile; la RAM è lenta e permanente'],
      ['RAM is used only for GNSS satellites', 'La RAM serve solo per i satelliti GNSS'],
    ],
    why: ['RAM is volatile and fast for active use; mass storage keeps data powered off.', 'RAM è volatile e veloce per l\'uso attivo; la memoria di massa conserva i dati spenti.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 10',
    q: ['What is the desktop in a graphical user interface?', 'Che cos\'è il desktop (scrivania) in un\'interfaccia grafica?'],
    a: [
      ['The main visual workspace on screen displaying icons, windows, and quick-access tools', 'L\'area di lavoro visiva principale sullo schermo dove compaiono icone, finestre e strumenti di accesso rapido'],
      ['The cable connecting monitor and power supply', 'Il cavo che collega monitor e alimentatore'],
      ['A type of free software license', 'Un tipo di licenza software gratuita'],
      ['The log of satellite coordinates', 'Il registro delle coordinate satellitari'],
    ],
    why: ['The main graphical workspace displaying icons and windows.', 'L\'area di lavoro principale dell\'interfaccia grafica con icone e finestre.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 11',
    q: ['What is an icon in a graphical user interface?', 'Che cos\'è un\'icona nell\'interfaccia grafica?'],
    a: [
      ['A small picture or graphic symbol representing a file, folder, program, or action', 'Un\'immagine o simbolo grafico che rappresenta un file, una cartella, un programma o un\'azione'],
      ['A physical hard-drive partition', 'Una partizione fisica del disco fisso'],
      ['A command to power off the microprocessor', 'Un comando per spegnere il microprocessore'],
      ['A type of corporate local network', 'Un tipo di rete locale aziendale'],
    ],
    why: ['Graphic symbol representing a file, folder, program, or command.', 'Simbolo grafico che rappresenta un file, una cartella, un programma o un comando.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 12',
    q: ['What does the maximize button of a window do?', 'Che cosa consente il pulsante ingrandisci (o massimizza) di una finestra?'],
    a: [
      ['Expands the window to fill the available screen area (or restores its prior size)', 'Espande la finestra per occupare l\'area disponibile dello schermo (o ripristina la dimensione precedente)'],
      ['Deletes the open file from disk', 'Elimina il file aperto dal disco'],
      ['Moves the file to the Recycle Bin', 'Sposta il file nel Cestino'],
      ['Changes the app\'s programming language', 'Cambia il linguaggio di programmazione dell\'app'],
    ],
    why: ['Expands the window to available screen space or restores its prior size.', 'Espande la finestra sull\'area disponibile dello schermo o ripristina la misura.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 13',
    q: ['What is a menu bar or ribbon used for?', 'A che cosa serve una barra dei menu o una barra multifunzione (ribbon)?'],
    a: [
      ['To group application commands and features into accessible categories', 'A raggruppare comandi e funzionalità dell\'applicazione in categorie accessibili'],
      ['To measure Earth\'s gravity', 'A misurare la gravità terrestre'],
      ['To manage the cluster allocation table', 'A gestire la tabella di allocazione dei cluster'],
      ['To cool the motherboard', 'A raffreddare la scheda madre'],
    ],
    why: ['Groups application commands and features into tabs or menu items.', 'Raggruppa comandi e funzioni dell\'applicazione in schede o voci.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 14',
    q: ['What does drag-and-drop with the mouse do to an object?', 'Che cosa fa il trascinamento (drag-and-drop) con il mouse su un oggetto?'],
    a: [
      ['Allows moving (or copying, depending on context) the object by holding the button and releasing elsewhere', 'Permette di spostare (o copiare, a seconda del contesto) l\'oggetto tenendo premuto il pulsante e rilasciandolo altrove'],
      ['Formats the system partition', 'Formatta la partizione di sistema'],
      ['Turns off all smartphone sensors', 'Disattiva tutti i sensori dello smartphone'],
      ['Opens the kernel source code', 'Apre il codice sorgente del kernel'],
    ],
    why: ['Drags and drops the object to another location or folder.', 'Trascina e rilascia l\'oggetto in un\'altra posizione o cartella.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 15',
    q: ['How do you select multiple contiguous items in a list or folder?', 'Come si selezionano più elementi contigui in una lista o cartella?'],
    a: [
      ['By clicking the first item, holding Shift, and clicking the last item', 'Facendo clic sul primo elemento, tenendo premuto Shift (Maiusc) e facendo clic sull\'ultimo elemento'],
      ['By pressing the PC power button', 'Premendo il tasto di accensione del PC'],
      ['By emptying the Recycle Bin', 'Svuotando il Cestino'],
      ['By typing the file\'s URL', 'Digitando l\'indirizzo URL del file'],
    ],
    why: ['Click first item, hold Shift, and click last item.', 'Clic sul primo elemento, Shift premuto e clic sull\'ultimo.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 16',
    q: ['What is the system clipboard used for?', 'A che cosa serve la clipboard (Appunti di sistema)?'],
    a: [
      ['To temporarily hold copied or cut data so it can be pasted elsewhere', 'A conservare temporaneamente i dati copiati o tagliati per incollarli altrove'],
      ['To store offline satellite maps', 'A memorizzare le mappe satellitari offline'],
      ['To replace the laptop battery', 'A sostituire la batteria del portatile'],
      ['To manage user network permissions', 'A gestire i permessi degli utenti sulla rete'],
    ],
    why: ['Temporary buffer holding copied or cut data until pasted.', 'Area temporanea che conserva dati copiati o tagliati in attesa d\'incolla.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 17',
    q: ['What does the redo command (often Ctrl + Y) do?', 'Che cosa fa il comando ripeti / ripristina modifica (redo, spesso Ctrl + Y)?'],
    a: [
      ['Reapplies an action that was previously undone', 'Riapplica un\'azione che era stata precedentemente annullata'],
      ['Deletes the operating system', 'Elimina il sistema operativo'],
      ['Disconnects the keyboard', 'Scollega la tastiera'],
      ['Opens the Print dialog box', 'Apre la finestra di dialogo Stampa'],
    ],
    why: ['Reapplies an action that was just undone.', 'Riapplica un\'azione appena annullata con annulla.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 18',
    q: ['What is a compressed folder (e.g., .zip)?', 'Che cos\'è una cartella compressa (es. .zip)?'],
    a: [
      ['An archive that bundles one or more files and reduces size for easier storage or transfer', 'Un archivio che raggruppa uno o più file riducendone l\'ingombro per facilitarne archiviazione o invio'],
      ['A hardware device for Wi-Fi connection', 'Un dispositivo hardware per la connessione Wi-Fi'],
      ['An inertial sensor on a smartphone', 'Un sensore inerziale dello smartphone'],
      ['An antivirus program built into the kernel', 'Un programma antivirus preinstallato sul kernel'],
    ],
    why: ['Compressed archive bundling files and reducing storage size.', 'Archivio compresso che riunisce file riducendone lo spazio occupato.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 19',
    q: ['What is the role of a utility program in system software?', 'Qual è la funzione di un\'utility (programma di utilità) nel software di sistema?'],
    a: [
      ['To perform system maintenance, diagnostics, security, or management tasks', 'Svolgere attività di manutenzione, diagnostica, sicurezza o gestione del sistema'],
      ['To replace the microprocessor', 'Sostituire il microprocessore'],
      ['To create accounting spreadsheets', 'Creare fogli elettronici contabili'],
      ['To transmit radio signals to satellites', 'Trasmettere segnali radio verso i satelliti'],
    ],
    why: ['Supports system maintenance, diagnostics, security, and management.', 'Supporta manutenzione, diagnostica, sicurezza e gestione del sistema.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 20',
    q: ['What is a partition on a disk or mass storage drive?', 'Che cosa si intende per partizione di un disco o memoria di massa?'],
    a: [
      ['A distinct logical section of a storage drive that can hold its own file system or operating system', 'Una porzione logica distinta di un\'unità di memoria che può ospitare un proprio file system o sistema operativo'],
      ['A key on a QWERTY keyboard', 'Un tasto della tastiera QWERTY'],
      ['A print dialog window', 'Una finestra di dialogo per stampare'],
      ['A type of freeware license', 'Un tipo di licenza freeware'],
    ],
    why: ['Logical section of a storage drive with an optional dedicated file system.', 'Porzione logica di un\'unità di massa con eventuale file system dedicato.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 21',
    q: ['What does a word processor application do?', 'Che cosa fa un\'applicazione di videoscrittura (word processor)?'],
    a: [
      ['Lets users create, edit, format, and print text documents', 'Permette di creare, modificare, formattare e stampare documenti testuali'],
      ['Manages motherboard UEFI startup', 'Gestisce l\'avvio UEFI della scheda madre'],
      ['Calculates position from GNSS signals', 'Calcola la posizione tramite segnali GNSS'],
      ['Monitors CPU temperature', 'Controlla la temperatura della CPU'],
    ],
    why: ['Creates, edits, formats, and prints text documents.', 'Crea, modifica, formatta e stampa documenti di testo.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 22',
    q: ['What is a spreadsheet used for?', 'A che cosa serve un foglio di calcolo (spreadsheet)?'],
    a: [
      ['To organize data in rows and columns, run formulas/calculations, and generate charts', 'A organizzare dati in righe e colonne, eseguire formule/calcoli e generare grafici'],
      ['To replace the disk file system', 'A sostituire il file system del disco'],
      ['To install device drivers', 'A installare i driver di periferica'],
      ['To turn off the monitor', 'A spegnere il monitor'],
    ],
    why: ['Organizes data in cells, evaluates formulas, and creates charts.', 'Organizza dati in celle, calcola formule e crea grafici.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 23',
    q: ['What is a web browser?', 'Che cos\'è un browser web?'],
    a: [
      ['The application that requests, interprets, and displays web pages and resources via URLs', 'L\'applicazione che richiede, interpreta e visualizza pagine e risorse web tramite indirizzi URL'],
      ['A physical component inside a mouse', 'Un componente fisico dentro il mouse'],
      ['A cluster allocation table', 'Una tabella di allocazione dei cluster'],
      ['A European satellite navigation system', 'Un sistema di navigazione satellitare europeo'],
    ],
    why: ['Application that requests, interprets, and renders web resources.', 'Applicazione per richiedere, interpretare e visualizzare risorse web.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 24',
    q: ['What is a web application (web app)?', 'Che cosa si intende per applicazione web (web app)?'],
    a: [
      ['An application run mainly through a browser over a network without requiring full local installation', 'Un\'applicazione eseguita principalmente tramite browser su rete senza richiedere necessariamente un\'installazione locale completa'],
      ['A cable connecting two printers', 'Un cavo per collegare due stampanti'],
      ['A file deleted to the Recycle Bin', 'Un file eliminato nel Cestino'],
      ['Non-volatile RAM memory', 'Una memoria RAM non volatile'],
    ],
    why: ['Application accessed via browser over a network without full local install.', 'Applicazione fruibile via browser su rete senza installazione locale completa.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 25',
    q: ['What is an office suite?', 'Che cos\'è una suite per ufficio (office suite)?'],
    a: [
      ['An integrated bundle of productivity applications (e.g., word processing, spreadsheets, presentations)', 'Un insieme integrato di programmi applicativi per produttività (es. testi, fogli di calcolo, presentazioni)'],
      ['A constellation of positioning satellites', 'Una costellazione di satelliti per il posizionamento'],
      ['A type of audio file extension', 'Un tipo di estensione per file audio'],
      ['The PC cold-boot sequence', 'La sequenza di avvio a freddo del PC'],
    ],
    why: ['Coordinated bundle of productivity apps (documents, spreadsheets, slides).', 'Insieme coordinato di app di produttività (testi, fogli di calcolo, slide).']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 26',
    q: ['What does the acronym GNSS stand for?', 'Che cosa indica la sigla GNSS?'],
    a: [
      ['Global Navigation Satellite System', 'Global Navigation Satellite System (insieme dei sistemi satellitari globali di navigazione)'],
      ['General Network Security Standard', 'General Network Security Standard'],
      ['Graphical Node Storage System', 'Graphical Node Storage System'],
      ['Global Naming and Sorting Service', 'Global Naming and Sorting Service'],
    ],
    why: ['Global Navigation Satellite System.', 'Global Navigation Satellite System (sistemi satellitari di navigazione).']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 27',
    q: ['How does a GNSS receiver (such as in a smartphone) compute position?', 'Come calcola la posizione un ricevitore GNSS (come quello di uno smartphone)?'],
    a: [
      ['By measuring signal travel times from multiple satellites with known positions and broadcast timestamps', 'Misurando i tempi di propagazione dei segnali radio ricevuti da più satelliti di cui conosce posizione e orario di emissione'],
      ['By reading the open file extension', 'Leggendo l\'estensione del file aperto'],
      ['By emptying the Downloads folder', 'Svuotando la cartella Download'],
      ['By measuring only battery temperature', 'Misurando solo la temperatura della batteria'],
    ],
    why: ['From signal arrival times from multiple satellites with known timestamps.', 'Dai tempi di arrivo dei segnali radio di più satelliti con orario noto.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 28',
    q: ['What is the gyroscope built into a smartphone or tablet used for?', 'A che cosa serve il giroscopio integrato in uno smartphone o tablet?'],
    a: [
      ['To sense angular velocity and device rotations/orientation in space', 'A rilevare la velocità angolare e le rotazioni/orientamento del dispositivo nello spazio'],
      ['To format disk clusters', 'A formattare i cluster del disco'],
      ['To print paper documents', 'A stampare documenti su carta'],
      ['To manage EULA software licenses', 'A gestire le licenze d\'uso EULA'],
    ],
    why: ['Senses angular velocity, rotations, and device orientation.', 'Rileva velocità angolare, rotazioni e orientamento del dispositivo.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 29',
    q: ['What is the accelerometer used for on a mobile device?', 'A che cosa serve l\'accelerometro in un dispositivo mobile?'],
    a: [
      ['To measure linear accelerations (including gravity) along the device\'s axes', 'A misurare le accelerazioni lineari (incluse quelle dovute alla gravità) lungo gli assi del dispositivo'],
      ['To compress files into zip format', 'A comprimere i file in formato zip'],
      ['To translate source code into machine code', 'A tradurre il codice sorgente in linguaggio macchina'],
      ['To connect the computer to mains power', 'A collegare il computer alla rete elettrica'],
    ],
    why: ['Measures linear accelerations (and gravity) along device axes.', 'Misura le accelerazioni lineari (e la gravità) sugli assi del dispositivo.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 30',
    q: ['Which mobile sensor helps determine orientation relative to Earth\'s magnetic poles (digital compass)?', 'Quale sensore mobile aiuta a determinare l\'orientamento rispetto ai poli magnetici terrestri (bussola digitale)?'],
    a: [
      ['The magnetometer', 'Il magnetometro'],
      ['The Recycle Bin', 'Il Cestino'],
      ['The status bar', 'La barra di stato'],
      ['The context menu', 'Il menu contestuale'],
    ],
    why: ['The magnetometer.', 'Il magnetometro.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 31',
    q: ['Which GNSS satellite system was originally developed in the United States?', 'Quale sistema satellitare GNSS è stato sviluppato originariamente negli Stati Uniti?'],
    a: [
      ['GPS (Global Positioning System)', 'GPS (Global Positioning System)'],
      ['Galileo', 'Galileo'],
      ['BeiDou', 'BeiDou'],
      ['GLONASS', 'GLONASS'],
    ],
    why: ['GPS (Global Positioning System).', 'GPS (Global Positioning System).']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 32',
    q: ['What is a touchscreen on mobile devices?', 'Che cos\'è il touchscreen (schermo tattile) nei dispositivi mobili?'],
    a: [
      ['A display acting both as visual output and as a touch-sensitive input surface', 'Un display che funge sia da dispositivo di output visivo sia da superficie di input sensibile al tocco'],
      ['A system folder for USB drivers', 'Una cartella di sistema per i driver USB'],
      ['A type of copyleft license', 'Un tipo di licenza copyleft'],
      ['A protocol for emptying the Recycle Bin', 'Un protocollo per svuotare il Cestino'],
    ],
    why: ['Display combining visual output and touch input sensing.', 'Schermo che unisce visualizzazione (output) e rilevamento del tocco (input).']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 33',
    q: ['Why do mobile operating systems pay special attention to power management?', 'Perché i sistemi operativi mobili curano in modo particolare il risparmio energetico?'],
    a: [
      ['Because mobile devices rely on limited-capacity batteries and face thermal constraints', 'Perché i dispositivi mobili dipendono da batterie di capacità limitata e hanno vincoli termici'],
      ['Because they have no internal memory', 'Perché non hanno memoria interna'],
      ['Because they do not support applications', 'Perché non supportano applicazioni'],
      ['Because they use only text commands', 'Perché usano solo comandi testuali'],
    ],
    why: ['Due to limited battery capacity and thermal constraints on mobile devices.', 'Per la capacità limitata delle batterie e i vincoli termici dei dispositivi mobili.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 34',
    q: ['What does cloud storage mean?', 'Che cosa significa cloud storage?'],
    a: [
      ['Remote storage of data on network-accessible servers, often with synchronization across devices', 'Archiviazione remota di dati su server accessibili tramite rete, spesso con sincronizzazione tra dispositivi'],
      ['Forced installation of a new operating system', 'Installazione forzata di un nuovo sistema operativo'],
      ['Permanent deletion of files from the local drive', 'Eliminazione definitiva dei file dal disco locale'],
      ['Measurement of gravitational acceleration', 'Misurazione dell\'accelerazione gravitazionale'],
    ],
    why: ['Remote storage on network servers with possible multi-device sync.', 'Salvataggio remoto su server di rete con possibile sincronizzazione multi-dispositivo.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 35',
    q: ['What distinguishes source code from executable (or object) code?', 'Che cosa distingue il codice sorgente dal codice eseguibile (o oggetto)?'],
    a: [
      ['Source code is written in a form readable by programmers before being compiled/translated to run on the machine', 'Il codice sorgente è scritto in linguaggio comprensibile ai programmatori prima di essere compilato/tradotto per l\'esecuzione sulla macchina'],
      ['There is no difference: they are the exact same file', 'Non esiste alcuna differenza: sono lo stesso file identico'],
      ['Source code is a hardware component of the monitor', 'Il codice sorgente è un componente hardware del monitor'],
      ['Executable code is always editable as plain free text without compilation', 'Il codice eseguibile è sempre modificabile come un testo libero senza compilazione'],
    ],
    why: ['Source code is human-readable for developers; executable code is translated for the machine.', 'Il sorgente è leggibile per gli sviluppatori; l\'eseguibile è tradotto per la macchina.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 36',
    q: ['What are threads?', 'Che cosa sono i thread («fili»)?'],
    a: [
      ['Independent subprocesses into which a process is divided, to which the system allocates CPU resources', 'Sottoprocessi autonomi in cui è suddiviso un processo, ai quali il sistema assegna le risorse della CPU'],
      ['Folders containing only audio files', 'Cartelle contenenti solo file audio'],
      ['Input devices similar to a mouse', 'Dispositivi di input simili al mouse'],
      ['Software licenses for businesses', 'Licenze software per aziende'],
    ],
    why: ['Independent subprocesses of a process allocated CPU resources by the system.', 'Sottoprocessi autonomi di un processo a cui il sistema assegna risorse della CPU.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 37',
    q: ['Why is the independence of individual threads important?', 'Perché è importante l\'indipendenza dei singoli thread?'],
    a: [
      ['Because it enables parallel computing, allowing work to be split across threads and sped up on multi-core computers', 'Perché rende possibile il calcolo parallelo, permettendo di suddividere l\'elaborazione tra più thread e velocizzarla su computer multi-core'],
      ['Because it prevents a process from using RAM', 'Perché impedisce a un processo di usare la RAM'],
      ['Because it eliminates the need for an operating system', 'Perché elimina la necessità di avere un sistema operativo'],
      ['Because it blocks simultaneous execution by multiple users', 'Perché blocca l\'esecuzione simultanea di più utenti'],
    ],
    why: ['Enables parallel computing on multi-core systems by splitting work.', 'Consente il calcolo parallelo su sistemi multi-core suddividendo l\'elaborazione.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 38',
    q: ['How is data organized in a computer\'s mass storage?', 'Come sono organizzati i dati nella memoria di massa del computer?'],
    a: [
      ['In logically related storage units called files', 'In unità di memorizzazione logicamente correlate chiamate file'],
      ['In a single indivisible block without names', 'In un unico blocco indivisibile senza nomi'],
      ['Only in open windows on the desktop', 'Solo in finestre aperte sul desktop'],
      ['Exclusively in audio format', 'Esclusivamente in formato audio'],
    ],
    why: ['In logically related storage units called files.', 'In unità di memorizzazione logicamente correlate chiamate file.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 39',
    q: ['Which operating system software handles file organization and management?', 'Quale software del sistema operativo si occupa dell\'organizzazione e gestione dei file?'],
    a: [
      ['The file system', 'Il file system'],
      ['The accelerometer', 'L\'accelerometro'],
      ['The browser', 'Il browser'],
      ['The task manager', 'Il task manager'],
    ],
    why: ['The file system.', 'Il file system.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 40',
    q: ['What are the storage sectors where data is saved in mass storage units called?', 'Come si chiamano i settori in cui sono memorizzati i dati nelle unità di memoria di massa?'],
    a: [
      ['Clusters', 'Cluster'],
      ['Widgets', 'Widget'],
      ['Pixels', 'Pixel'],
      ['Tokens', 'Token'],
    ],
    why: ['Clusters.', 'Cluster.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 41',
    q: ['What does the allocation table do inside the file system?', 'Che cosa fa la tabella di allocazione all\'interno del file system?'],
    a: [
      ['Links each file name to where it is stored, tracking occupied and free clusters', 'Collega il nome di ciascun file alla posizione in cui è memorizzato, tenendo traccia dei cluster occupati e di quelli liberi'],
      ['Adjusts screen brightness and audio volume', 'Regola la luminosità dello schermo e il volume audio'],
      ['Automatically closes unresponsive programs', 'Chiude automaticamente i programmi che non rispondono'],
      ['Starts the boot sequence from the motherboard', 'Avvia la procedura di boot dalla scheda madre'],
    ],
    why: ['Maps each file name to its storage location and tracks free/used clusters.', 'Collega il nome di ciascun file alla posizione e traccia i cluster liberi/occupati.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 42',
    q: ['What are the entities that group «related» files in a hierarchical structure called in computing?', 'Come vengono chiamate in informatica le entità che riuniscono i file «imparentati» in una struttura gerarchica?'],
    a: [
      ['Directories and subdirectories (or folders and subfolders)', 'Directory e subdirectory (o cartelle e sottocartelle)'],
      ['Drivers and utilities', 'Driver e utility'],
      ['Threads and processes', 'Thread e processi'],
      ['Apps and widgets', 'App e widget'],
    ],
    why: ['Directories and subdirectories (or folders and subfolders).', 'Directory e subdirectory (o cartelle e sottocartelle).']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 43',
    q: ['What is the difference between a file path in Unix/Linux/macOS and in Windows?', 'Qual è la differenza tra il percorso (path) di un file in Unix/Linux/macOS e in Windows?'],
    a: [
      ['Unix has a single root (/) with levels separated by /; Windows gives each drive its own root (e.g., C:\\) with levels separated by backslash \\', 'In Unix la root è unica (/) e i livelli sono separati dalla barra /; in Windows ogni unità ha una propria radice (es. C:\\) e i livelli sono separati dalla barra capovolta \\'],
      ['There is no difference: both always use the backslash \\', 'Non c\'è alcuna differenza: entrambi usano sempre la barra capovolta \\'],
      ['Windows has a single root (/); Unix gives each drive a capital letter followed by a colon', 'In Windows c\'è una sola root (/); in Unix ogni disco ha una lettera maiuscola seguita da due punti'],
      ['Unix systems have no folders, only files scattered on mass storage', 'Nei sistemi Unix non esistono cartelle, ma solo file sparsi sulla memoria di massa'],
    ],
    why: ['Unix has single root / and / separator; Windows has per-drive root (e.g., C:\\) and \\.', 'Unix ha radice unica / e separatore /; Windows ha radice per unità (es. C:\\) e \\.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 44',
    q: ['What effect does right-clicking the mouse on a graphical object have?', 'Quale effetto ha il clic con il tasto destro del mouse su un oggetto grafico?'],
    a: [
      ['Displays the quick context menu of actions available for the object (or activates a window)', 'Visualizza il menu contestuale di scelta rapida con le operazioni possibili sull\'oggetto (oppure rende attiva una finestra)'],
      ['Permanently empties the Recycle Bin', 'Svuota definitivamente il Cestino'],
      ['Maximizes the window to full screen', 'Ingrandisce la finestra a schermo intero'],
      ['Formats the file\'s storage sector', 'Formatta il settore di memoria del file'],
    ],
    why: ['Opens the context menu of available actions (or activates the window).', 'Apre il menu contestuale con le azioni possibili (o attiva la finestra).']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 45',
    q: ['What is the difference between copy-and-paste and cut-and-paste?', 'Qual è la differenza tra copia-e-incolla e taglia-e-incolla?'],
    a: [
      ['Copy-and-paste duplicates the object while leaving the original; cut-and-paste moves it via the clipboard or moves text/image selections', 'Il copia-e-incolla duplica l\'oggetto lasciandolo anche dov\'era; il taglia-e-incolla lo sposta tramite gli Appunti (clipboard) oppure sposta porzioni di testo/immagini'],
      ['Cut-and-paste duplicates the object leaving it in place; copy-and-paste deletes it from the source', 'Il taglia-e-incolla duplica l\'oggetto lasciandolo dov\'è; il copia-e-incolla lo elimina dall\'origine'],
      ['Copy-and-paste works only with the mouse and cut-and-paste only with the keyboard', 'Il copia-e-incolla funziona solo con il mouse e il taglia-e-incolla solo con la tastiera'],
      ['They perform the exact same operation in all cases', 'Fanno esattamente la stessa identica operazione in ogni caso'],
    ],
    why: ['Copy duplicates while keeping original; cut moves via clipboard/selection.', 'Copia duplica mantenendo l\'originale; taglia sposta tramite Appunti/selezione.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 46',
    q: ['What is the main precaution when renaming a file in Windows or macOS?', 'Qual è la precauzione principale da seguire quando si rinomina un file in Windows o macOS?'],
    a: [
      ['Do not alter the file extension, because it indicates the format and determines which applications can open it', 'Non alterare l\'estensione del file, perché indica il formato e determina quali applicazioni possono aprirlo'],
      ['Delete the backup copy from Documents first', 'Cancellare prima la copia di backup dalla cartella Documenti'],
      ['Always put a number at the start of the name', 'Inserire sempre un numero all\'inizio del nome'],
      ['Temporarily disable the Internet connection', 'Disattivare temporaneamente la connessione a Internet'],
    ],
    why: ['Do not alter the extension, which indicates format and associated apps.', 'Non alterare l\'estensione, che indica formato e app associate.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 47',
    q: ['What are the five phases listed for creating a new software application?', 'Quali sono le cinque fasi indicate per creare una nuova applicazione software?'],
    a: [
      ['Analysis, design, programming, testing, and distribution', 'Analisi, progettazione, programmazione, testing e distribuzione'],
      ['Programming, analysis, distribution, testing, and design', 'Programmazione, analisi, distribuzione, testing e progettazione'],
      ['Design, distribution, analysis, testing, and programming', 'Progettazione, distribuzione, analisi, testing e programmazione'],
      ['Testing, analysis, design, programming, and distribution', 'Testing, analisi, progettazione, programmazione e distribuzione'],
    ],
    why: ['Analysis, design, programming, testing, and distribution.', 'Analisi, progettazione, programmazione, testing e distribuzione.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 48',
    q: ['What does a usage license or EULA (end-user license agreement) mean?', 'Che cosa significa licenza d\'uso o EULA (end-user license agreement)?'],
    a: [
      ['The legal contract defining terms of software use without transferring ownership', 'Il contratto legale che definisce le condizioni d\'uso del software senza trasferirne la proprietà'],
      ['The document transferring exclusive ownership of the program to all users', 'Il documento con cui l\'autore cede la proprietà esclusiva del programma a tutti gli utenti'],
      ['A system program managing the cluster allocation table', 'Un programma di sistema che gestisce la tabella di allocazione dei cluster'],
      ['A type of compressed file extension', 'Un tipo di estensione per file compressi'],
    ],
    why: ['Legal contract governing software use without transferring ownership.', 'Contratto legale che regola l\'uso del software senza trasferirne la proprietà.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 49',
    q: ['Which satellite navigation system is part of GNSS and built by the European Union?', 'Quale sistema di navigazione satellitare fa parte dei sistemi GNSS ed è realizzato dall\'Unione Europea?'],
    a: [
      ['Galileo', 'Galileo'],
      ['GLONASS', 'GLONASS'],
      ['QZSS', 'QZSS'],
      ['IRNSS', 'IRNSS'],
    ],
    why: ['Galileo.', 'Galileo.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 50',
    q: ['Which key is used in macOS in place of Ctrl for main keyboard shortcuts (such as copy, cut, paste, and undo)?', 'Quale tasto viene utilizzato in macOS al posto del tasto Ctrl per le principali scorciatoie da tastiera (come copia, taglia, incolla e annulla)?'],
    a: [
      ['Command (⌘)', 'Command (⌘)'],
      ['Caps Lock', 'Caps Lock'],
      ['Tab', 'Tab'],
      ['Esc', 'Esc'],
    ],
    why: ['Command (⌘).', 'Command (⌘).']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 51',
    q: ['What are «breadcrumbs» in Windows File Explorer?', 'Che cosa sono le «briciole di pane» (breadcrumb) nell\'interfaccia di Esplora file in Windows?'],
    a: [
      ['The path shown as clickable folders with active arrows displaying folders at that level of the hierarchy', 'Il percorso espresso come sequenza di cartelle cliccabili, con frecce attive che mostrano le cartelle a quel livello della struttura'],
      ['Temporary files created automatically when opening a document', 'I file temporanei creati automaticamente quando si apre un documento'],
      ['Error notifications about RAM memory', 'Le notifiche di errore relative alla memoria RAM'],
      ['Shortcuts present only on the desktop', 'I collegamenti rapidi presenti solo sul desktop'],
    ],
    why: ['Clickable folder path with arrows showing folders at that level.', 'Percorso a cartelle cliccabili con frecce per le cartelle al livello indicato.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 52',
    q: ['How do you select multiple non-contiguous objects in a graphical interface?', 'Come si selezionano più oggetti non contigui nell\'interfaccia grafica?'],
    a: [
      ['Holding down Ctrl while clicking each desired object one by one', 'Tenendo premuto il tasto Ctrl mentre si fa clic uno per uno sugli oggetti desiderati'],
      ['Dragging a mouse rectangle that includes all of them', 'Tracciando con il mouse un rettangolo che li include tutti'],
      ['Clicking the first object and then pressing Enter', 'Facendo clic sul primo oggetto e poi premendo Invio'],
      ['Double-clicking the right mouse button on the desktop', 'Facendo doppio clic con il tasto destro sul desktop'],
    ],
    why: ['Holding Ctrl and clicking each desired object individually.', 'Tenendo premuto Ctrl e facendo clic sui singoli oggetti desiderati.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 53',
    q: ['What happens when you delete a file or folder normally (e.g., via context menu or Delete key)?', 'Che cosa accade quando si elimina un file o una cartella in modo ordinario (ad esempio tramite il menu contestuale o il tasto Canc/Elimina)?'],
    a: [
      ['It goes to the Recycle Bin and can be recovered until the bin is emptied and its clusters are overwritten', 'Viene messo nel Cestino e può essere recuperato, finché non si svuota il Cestino e i relativi cluster vengono sovrascritti'],
      ['It is immediately erased irreversibly from the disk', 'Viene eliminato subito in modo irreversibile dal disco'],
      ['It is moved to the Pictures folder', 'Viene spostato nella cartella Immagini'],
      ['It is sent automatically to the cloud', 'Viene inviato automaticamente nel cloud'],
    ],
    why: ['Goes to the Recycle Bin and is recoverable until emptied and overwritten.', 'Va nel Cestino ed è recuperabile finché non si svuota e sovrascrive.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 54',
    q: ['What is beta testing during an application\'s testing phase?', 'Che cos\'è il beta testing durante la fase di testing di un\'applicazione?'],
    a: [
      ['The final check before release, run on a beta version to uncover any bugs', 'L\'ultimo controllo prima della distribuzione, svolto su una versione beta per individuare eventuali bug'],
      ['Initial flowchart drafting before writing code', 'La stesura iniziale del diagramma di flusso prima di scrivere il codice'],
      ['The program uninstallation procedure in Windows', 'La procedura di disinstallazione del programma da Windows'],
      ['Publishing the retail price list', 'La pubblicazione del listino prezzi per la vendita al pubblico'],
    ],
    why: ['Pre-release check on a beta build to find bugs.', 'Verifica finale pre-rilascio su una versione beta per trovare bug.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 55',
    q: ['What is the difference between proprietary software and open source software described in the chapter?', 'Qual è la differenza tra software proprietario e software open source descritta nel capitolo?'],
    a: [
      ['Proprietary software has closed code, while open source has open code, yet both remain protected by copyright and governed by licenses', 'Il software proprietario ha codice chiuso, mentre l\'open source ha codice aperto, pur restando entrambi protetti dal diritto d\'autore e regolati da licenze'],
      ['Proprietary software has open code and is always free; open source has closed code and is always paid', 'Il software proprietario ha codice aperto ed è sempre gratuito; l\'open source ha codice chiuso ed è sempre a pagamento'],
      ['Proprietary software runs only on smartphones; open source only on web servers', 'Il software proprietario funziona solo su smartphone; l\'open source solo su web server'],
      ['There is no difference regarding copyright protection', 'Non c\'è alcuna differenza per quanto riguarda la tutela del diritto d\'autore'],
    ],
    why: ['Proprietary has closed code and open source open; both have copyright and licenses.', 'Proprietario ha codice chiuso e open source aperto; entrambi hanno copyright e licenze.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 56',
    q: ['How does Ubuntu recognize a file format compared with Windows and macOS?', 'In che modo Ubuntu riconosce il formato di un file rispetto a Windows e macOS?'],
    a: [
      ['By inspecting the first bytes inside the file (it does not rely on extensions like Windows and macOS)', 'Analizzando i primi byte contenuti nel file (non si basa sulle estensioni come Windows e macOS)'],
      ['By always asking the user to type the format manually', 'Chiedendo sempre all\'utente di digitare il formato manualmente'],
      ['By using only the .txt extension', 'Usando esclusivamente l\'estensione .txt'],
      ['It does not recognize file formats', 'Non riconosce i formati dei file'],
    ],
    why: ['By inspecting the first bytes of the file rather than relying on extensions.', 'Analizzando i primi byte del file anziché basarsi sulle estensioni.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 57',
    q: ['What value does the accelerometer measure along the z-axis when the smartphone is stationary according to the chapter?', 'Quale valore misura l\'accelerometro lungo l\'asse z quando lo smartphone è fermo secondo il capitolo?'],
    a: [
      ['About 9.81 m/s² (acceleration of gravity toward the center of the Earth)', 'Circa 9,81 m/s² (accelerazione di gravità diretta verso il centro della Terra)'],
      ['0 m/s² in all directions', '0 m/s² in tutte le direzioni'],
      ['300,000 km/s', '300 000 km/s'],
      ['100 m/s²', '100 m/s²'],
    ],
    why: ['About 9.81 m/s² (Earth\'s gravitational acceleration).', 'Circa 9,81 m/s² (accelerazione di gravità terrestre).']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 58',
    q: ['What is freeware?', 'Che cos\'è il software freeware?'],
    a: [
      ['Software distributed freely by developers without charging a fee (copying and distributing under set terms is allowed, not selling it)', 'Software distribuito liberamente dagli sviluppatori senza chiedere compenso (è lecito copiarlo e distribuirlo secondo le condizioni previste, ma non venderlo)'],
      ['A free hardware component built into the motherboard', 'Un componente hardware gratuito integrato nella scheda madre'],
      ['Paid software that locks after 10 minutes of use', 'Software a pagamento che si blocca dopo 10 minuti di utilizzo'],
      ['A program with no copyright and always open source', 'Un programma privo di qualsiasi diritto d\'autore e sempre open source'],
    ],
    why: ['Free software distributed without fee; copyable/distributable, not for sale.', 'Software gratuito distribuito senza compenso; copiabile/distribuibile, non vendibile.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 59',
    q: ['Which two pieces of information does each GNSS satellite broadcast continuously by radio?', 'Quali due informazioni trasmette continuamente ciascun satellite GNSS via radio?'],
    a: [
      ['Which satellite it is and what time its clock shows when the signal is transmitted', 'Di quale satellite si tratta e quale ora segna il suo orologio al momento dell\'emissione del segnale'],
      ['The Wi-Fi password and the smartphone owner\'s name', 'La password del Wi-Fi e il nome del proprietario dello smartphone'],
      ['Outdoor temperature and local barometric pressure', 'La temperatura esterna e la pressione atmosferica locale'],
      ['The list of apps running in the background', 'L\'elenco delle app aperte in background'],
    ],
    why: ['Satellite identity and its clock time when the signal is sent.', 'Identità del satellite e ora del suo orologio all\'emissione del segnale.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 60',
    q: ['What is the difference among single-user, multi-user, and enterprise/site usage licenses?', 'Qual è la differenza tra monoutente, multiutente e aziendale per una licenza d\'uso?'],
    a: [
      ['Single-user: one user at a time; multi-user: up to a specified number of users (e.g., local network); enterprise: usable on any computer of the buying company or organization', 'Monoutente: consentito a un singolo utente per volta; multiutente: utilizzabile fino a un numero specificato di utenti (es. rete locale); aziendale: utilizzabile su qualsiasi computer dell\'azienda o ente che l\'ha acquistata'],
      ['Single-user: only on smartphones; multi-user: only on tablets; enterprise: only on web servers', 'Monoutente: solo su smartphone; multiutente: solo su tablet; aziendale: solo su server web'],
      ['They indicate three CPU clock speeds', 'Indicano tre diverse velocità della CPU'],
      ['They indicate three mobile operating systems', 'Indicano tre diversi sistemi operativi mobili'],
    ],
    why: ['Single-user (1 user), multi-user (N users), enterprise (all org PCs).', 'Monoutente (1 utente), multiutente (N utenti), aziendale (tutti i PC dell\'ente).']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 61',
    q: ['What is shareware?', 'Che cos\'è il software shareware?'],
    a: [
      ['Software distributed free for a trial period or with limited features, after which a license fee may be required', 'Software distribuito gratuitamente per un periodo di prova o con funzioni limitate, dopo il quale può essere richiesto il pagamento di una licenza'],
      ['An internal motherboard hardware component', 'Un componente hardware interno alla scheda madre'],
      ['A network protocol for linking GNSS satellites', 'Un protocollo di rete per collegare satelliti GNSS'],
      ['A system file that can never run on a PC', 'Un file di sistema che non può mai essere eseguito su PC'],
    ],
    why: ['Free trial or limited software, with paid license possible afterward.', 'Software in prova gratuita o limitata, con eventuale licenza a pagamento dopo.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 62',
    q: ['What is the main advantage of cloud computing over using only local programs and files?', 'Qual è il vantaggio principale del cloud computing rispetto all\'uso di programmi e file solo in locale?'],
    a: [
      ['It enables access to apps and data from multiple devices over a network, reducing local hardware reliance and centralizing updates and backups', 'Permette di accedere ad applicazioni e dati da diversi dispositivi tramite rete, riducendo la dipendenza dall\'hardware locale e gestendo aggiornamenti e backup in modo centralizzato'],
      ['It completely removes the need for a network connection', 'Elimina del tutto la necessità di una connessione di rete'],
      ['It replaces the microprocessor\'s physical RAM', 'Sostituisce la memoria RAM fisica del microprocessore'],
      ['It prevents simultaneous access by multiple users', 'Impedisce l\'accesso contemporaneo a più utenti'],
    ],
    why: ['Multi-device access over network, less local reliance, centralized updates/backups.', 'Accesso da più dispositivi via rete, minore vincolo locale, aggiornamenti/backup centralizzati.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 63',
    q: ['What is a scrollbar in a window used for?', 'A che cosa serve la barra di scorrimento (scrollbar) in una finestra?'],
    a: [
      ['To pan the view horizontally or vertically when content exceeds the visible window size', 'A spostare la visualizzazione orizzontalmente o verticalmente quando il contenuto supera le dimensioni visibili della finestra'],
      ['To permanently close the program', 'A chiudere definitivamente il programma'],
      ['To change the operating system language', 'A cambiare la lingua del sistema operativo'],
      ['To format disk clusters', 'A formattare i cluster del disco'],
    ],
    why: ['Scrolls view horizontally or vertically when content exceeds window size.', 'Sposta la visualizzazione in orizzontale o verticale quando il contenuto eccede.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 64',
    q: ['What is meant by a graphical user interface (GUI)?', 'Che cosa si intende per interfaccia grafica (GUI)?'],
    a: [
      ['The set of visual elements (windows, icons, menus, buttons, dialogs) letting users interact via pointer, touch, or keyboard', 'L\'insieme di elementi visivi (finestre, icone, menu, pulsanti, finestre di dialogo) che consente all\'utente di interagire con il computer usando puntatore, tocco o tastiera'],
      ['Only a list of text commands written in machine code', 'Il solo elenco di comandi testuali scritti in linguaggio macchina'],
      ['The power cable plugged into a wall outlet', 'Il cavo di alimentazione collegato alla presa a muro'],
      ['The set of satellites broadcasting GNSS signals', 'L\'insieme dei satelliti che trasmettono il segnale GNSS'],
    ],
    why: ['Visual elements (windows, icons, menus, buttons) for pointer/touch/keyboard interaction.', 'Elementi visivi (finestre, icone, menu, pulsanti) per interagire con puntatore/tocco/tastiera.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 65',
    q: ['What operation does the undo command (often Ctrl + Z on Windows/Linux) perform after an action?', 'Quale operazione compie il comando annulla (undo, spesso Ctrl + Z su Windows/Linux) dopo un\'azione?'],
    a: [
      ['Reverses the last action performed (e.g., restores deleted text or undoes a move)', 'Inverte l\'ultima operazione eseguita (ad esempio ripristina un testo cancellato o annulla uno spostamento)'],
      ['Permanently empties the Recycle Bin', 'Svuota definitivamente il Cestino'],
      ['Restarts the computer boot process', 'Riavvia il processo di boot del computer'],
      ['Turns off the screen to save power', 'Spegne lo schermo per risparmiare energia'],
    ],
    why: ['Reverses the last action performed (e.g., restores text or undoes a move).', 'Inverte l\'ultima operazione eseguita (es. ripristina testo o annulla spostamento).']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 66',
    q: ['What is a shortcut (or alias) on the desktop or in a folder?', 'Che cos\'è un collegamento (shortcut o alias) sul desktop o in una cartella?'],
    a: [
      ['A lightweight pointer file referencing a file, folder, or program stored elsewhere without duplicating it', 'Un file leggero di rimando che punta a un file, cartella o programma salvato altrove senza duplicarlo'],
      ['A duplicate copy of the original file taking twice the disk space', 'Una copia duplicata del file originale che occupa il doppio dello spazio su disco'],
      ['A command that permanently deletes the target program', 'Un comando che cancella definitivamente il programma di destinazione'],
      ['A hardware component needed for Internet access', 'Un componente hardware necessario per la connessione a Internet'],
    ],
    why: ['Lightweight pointer to a file, folder, or program stored elsewhere without duplication.', 'Puntatore leggero a un file, cartella o programma salvato altrove senza duplicarlo.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 67',
    q: ['What is the difference between minimizing and closing a window?', 'Quale differenza c\'è tra riduzione a icona e chiusura di una finestra?'],
    a: [
      ['Minimizing hides the window while keeping the program running on the bar; closing ends the window (and usually its process)', 'Ridurre a icona nasconde la finestra lasciando in esecuzione il programma nella barra; chiudere termina la finestra (e in genere il processo associato)'],
      ['Minimizing ends the process; closing moves it to the Recycle Bin', 'Ridurre a icona termina il processo; chiudere lo sposta nel Cestino'],
      ['Minimizing formats the disk; closing disables the network card', 'Ridurre a icona formatta il disco; chiudere disattiva la scheda di rete'],
      ['There is no difference between the two actions', 'Non c\'è alcuna differenza tra le due azioni'],
    ],
    why: ['Minimizing hides to bar while active; closing ends window/process.', 'Ridurre a icona nasconde nella barra mantenendo attivo; chiudere termina finestra/processo.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 68',
    q: ['What does a dialog box do compared with a regular application window?', 'Che cosa fa una finestra di dialogo rispetto a una normale finestra applicativa?'],
    a: [
      ['Asks the user for confirmation, choice, or parameters (e.g., in Save As, Print, or Settings)', 'Chiede una conferma, una scelta o un parametro all\'utente (ad esempio in Salva con nome, Stampa o Impostazioni)'],
      ['Starts the operating system from scratch automatically', 'Avvia automaticamente il sistema operativo da zero'],
      ['Shows only the running program\'s source code', 'Mostra solo il codice sorgente del programma in esecuzione'],
      ['Replaces the file system in managing clusters', 'Sostituisce il file system nella gestione dei cluster'],
    ],
    why: ['Requests confirmation, choice, or settings (e.g., Save As, Print).', 'Chiede conferma, scelta o parametri (es. Salva con nome, Stampa).']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 69',
    q: ['What is the Recycle Bin (or Trash) in an operating system used for?', 'A che cosa serve il Cestino nel sistema operativo?'],
    a: [
      ['To temporarily hold normally deleted files and folders so they can be restored before permanent emptying', 'A conservare temporaneamente i file e le cartelle eliminati in modo ordinario, permettendo di ripristinarli prima dello svuotamento definitivo'],
      ['To store USB peripheral drivers', 'A memorizzare i driver delle periferiche USB'],
      ['To compile high-level programming languages', 'A compilare i programmi scritti in linguaggi ad alto livello'],
      ['To calculate geographic position via GNSS satellites', 'A calcolare la posizione geografica tramite satelliti GNSS'],
    ],
    why: ['Temporarily holds deleted files/folders so they can be restored.', 'Conserva temporaneamente file/cartelle eliminati per consentirne il ripristino.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 70',
    q: ['What does a file extension (e.g., .docx, .pdf, .jpg) indicate in most cases?', 'Che cosa indica l\'estensione di un file (es. .docx, .pdf, .jpg) nella maggior parte dei casi?'],
    a: [
      ['The file format and typical association with applications that can open or handle it', 'Il formato del file e l\'associazione tipica con le applicazioni in grado di aprirlo o gestirlo'],
      ['The maximum RAM capacity of the computer', 'La capacità massima della memoria RAM del computer'],
      ['The clock speed of the microprocessor', 'La velocità di clock del microprocessore'],
      ['The number of active background threads', 'Il numero di thread attivi in background'],
    ],
    why: ['Indicates file format and typical association with applications.', 'Indica il formato del file e l\'associazione abituale con le applicazioni.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 71',
    q: ['What is the difference between an absolute path and a relative path to a file?', 'Qual è la differenza tra percorso assoluto e percorso relativo di un file?'],
    a: [
      ['An absolute path starts from the file system root (e.g., /home/user/doc.txt or C:\\Documents\\note.txt), whereas a relative path starts from the current working folder', 'Il percorso assoluto parte dalla radice del file system (es. /home/utente/doc.txt o C:\\Documenti\\nota.txt), mentre il percorso relativo parte dalla cartella corrente in cui ci si trova'],
      ['There is no difference: both always start with C:\\ or /', 'Non c\'è differenza: entrambi iniziano sempre con C:\\ oppure con /'],
      ['Relative path applies only to audio files; absolute path only to empty folders', 'Il percorso relativo vale solo per i file audio; il percorso assoluto solo per le cartelle vuote'],
      ['An absolute path changes every time the task manager opens', 'Il percorso assoluto cambia ogni volta che si apre il task manager'],
    ],
    why: ['Absolute starts from file system root; relative from current folder.', 'Assoluto parte dalla radice del file system; relativo dalla cartella corrente.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 72',
    q: ['What does the rename command do on a file or folder?', 'Che cosa fa il comando rinomina su un file o una cartella?'],
    a: [
      ['Changes the item\'s identifying label without moving it from its current location or altering its content', 'Cambia l\'etichetta identificativa dell\'oggetto senza spostarlo dalla sua posizione attuale né alterarne il contenuto'],
      ['Sends it directly to the cloud compressed as .zip', 'Lo invia direttamente nel cloud comprimendolo in formato .zip'],
      ['Deletes occupied clusters on mass storage', 'Elimina i cluster occupati sul disco di massa'],
      ['Closes all applications running in the foreground', 'Chiude tutte le applicazioni aperte in foreground'],
    ],
    why: ['Changes the item\'s name without moving it or altering its content.', 'Cambia il nome dell\'oggetto senza spostarlo né modificarne il contenuto.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 73',
    q: ['What is the main function of the taskbar (or dock) in a graphical interface?', 'Qual è la funzione principale della barra delle applicazioni (o dock) nell\'interfaccia grafica?'],
    a: [
      ['To display running or pinned applications, let users switch quickly between windows, and access quick settings/notifications', 'Mostrare le applicazioni in esecuzione o fissate, permettere di passare rapidamente da una finestra all\'altra e accedere a notifiche/impostazioni rapide'],
      ['To manage GNSS satellite radio signals', 'Gestire i segnali radio dei satelliti GNSS'],
      ['To replace UEFI during the boot process', 'Sostituire l\'UEFI durante il boot process'],
      ['To compile program source code', 'Compilare il codice sorgente dei programmi'],
    ],
    why: ['Shows running/pinned apps, lets you switch windows, and opens quick settings/alerts.', 'Mostra app attive/fissate, consente di cambiare finestra e accedere a impostazioni/notifiche.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 74',
    q: ['What is meant by a software update (or patch)?', 'Che cosa si intende per aggiornamento software (update o patch)?'],
    a: [
      ['A modification or addition to a program to fix bugs, close security flaws, or add improvements and features', 'Una modifica o integrazione del programma per correggere bug, chiudere falle di sicurezza o aggiungere miglioramenti e funzioni'],
      ['Buying a new keyboard or monitor', 'L\'acquisto di una nuova tastiera o di un nuovo monitor'],
      ['Permanently deleting all folders from the hard drive', 'La cancellazione definitiva di tutte le cartelle dal disco rigido'],
      ['Physically replacing the microprocessor on the motherboard', 'La sostituzione fisica del microprocessore sulla scheda madre'],
    ],
    why: ['Update/addition to fix bugs, security flaws, or add features.', 'Modifica/integrazione per correggere bug, falle di sicurezza o aggiungere funzioni.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 75',
    q: ['What is the difference between installing and uninstalling a program?', 'Quale differenza c\'è tra installazione e disinstallazione di un programma?'],
    a: [
      ['Installing copies files and configures settings to make the program ready to use; uninstalling removes the program and its components/configuration entries from the system', 'L\'installazione copia file e configura impostazioni per rendere il programma pronto all\'uso; la disinstallazione rimuove il programma e i relativi componenti/voci di configurazione dal sistema'],
      ['Installing erases the operating system; uninstalling starts it', 'L\'installazione cancella il sistema operativo; la disinstallazione lo avvia'],
      ['Installing is only for files in the Recycle Bin; uninstalling is for threads', 'L\'installazione serve solo per i file nel Cestino; la disinstallazione per i thread'],
      ['They are two different names for the same operation', 'Sono due nomi diversi per la stessa operazione'],
    ],
    why: ['Installing sets up files and config; uninstalling removes program and entries.', 'Installazione predispone file e configurazioni; disinstallazione rimuove programma e voci.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 76',
    q: ['What does the restore command (in the Recycle Bin) do when recovering a deleted item?', 'Che cosa fa il comando ripristina (undo opposto o ripristina nel Cestino) quando si recupera un elemento eliminato?'],
    a: [
      ['Returns the file or folder to its original location prior to deletion', 'Riporta il file o la cartella nella sua posizione originale prima dell\'eliminazione'],
      ['Sends it in the background to the default printer', 'Lo invia in background alla stampante predefinita'],
      ['Changes the file system from hierarchical to sequential', 'Cambia il file system da gerarchico a sequenziale'],
      ['Closes the task manager and restarts UEFI', 'Chiude il task manager e riavvia l\'UEFI'],
    ],
    why: ['Returns the file or folder to its original location before deletion.', 'Riporta il file o la cartella nella posizione originale prima dell\'eliminazione.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 77',
    q: ['What is the address bar in a file manager window or browser used for?', 'A che cosa serve la barra degli indirizzi in una finestra di gestione file o in un browser?'],
    a: [
      ['To display or type directly the current folder path or the resource address (URL)', 'A visualizzare o digitare direttamente il percorso della cartella corrente o l\'indirizzo (URL) della risorsa'],
      ['To adjust monitor refresh rate', 'A regolare la frequenza di aggiornamento del monitor'],
      ['To measure acceleration along the z-axis', 'A misurare l\'accelerazione lungo l\'asse z'],
      ['To create new EULA licenses', 'A creare nuove licenze EULA'],
    ],
    why: ['Displays or lets you enter the current folder path or resource URL.', 'Mostra o permette di digitare il percorso della cartella o l\'URL.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 78',
    q: ['What is the difference between Save and Save As in an application?', 'Qual è la differenza tra salva e salva con nome in un\'applicazione?'],
    a: [
      ['Save updates the existing file in its current location; Save As lets you create a copy with a different name, in another folder, or in another format', 'Salva aggiorna il file esistente nella posizione attuale; Salva con nome permette di creare una copia con un nome diverso, in un\'altra cartella o in un altro formato'],
      ['Save As always deletes the prior file; Save compresses it to the cloud', 'Salva con nome cancella sempre il file precedente; Salva lo comprime in cloud'],
      ['There is no difference: both always open the Recycle Bin window', 'Non c\'è differenza: aprono sempre la finestra del Cestino'],
      ['Save works only in background; Save As only during the boot process', 'Salva funziona solo in background; Salva con nome solo durante il boot process'],
    ],
    why: ['Save updates the existing file; Save As creates a copy with a new name/path/format.', 'Salva aggiorna il file esistente; Salva con nome crea una copia con nome/percorso/formato diverso.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 79',
    q: ['What feature distinguishes an open source license from a standard freeware license?', 'Quale caratteristica distingue una licenza open source rispetto a una licenza freeware standard?'],
    a: [
      ['Access to source code with permission to study, modify, and redistribute under license terms (often requiring derivative works to stay open, as in copyleft licenses)', 'L\'accesso al codice sorgente con la possibilità di studiarlo, modificarlo e ridistribuirlo secondo i termini della licenza (spesso con obbligo di mantenere aperta la licenza nelle opere derivate, come nelle licenze copyleft)'],
      ['Obligation to pay a monthly fee for each cluster used', 'L\'obbligo di pagare un canone mensile per ogni singolo cluster usato'],
      ['Absolute ban on reading program code', 'Il divieto assoluto di leggere il codice del programma'],
      ['Running exclusively without an operating system', 'Il fatto che funzioni esclusivamente senza sistema operativo'],
    ],
    why: ['Source code access to study, modify, and redistribute (often copyleft).', 'Accesso al codice sorgente per studiarlo, modificarlo e ridistribuirlo (spesso copyleft).']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 80',
    q: ['What does formatting a storage medium (or partition) mean from the logical file system perspective?', 'Che cosa significa formattare un supporto di memoria (o una partizione) dal punto di vista logico del file system?'],
    a: [
      ['Setting up the file system structure (such as the allocation table), preparing the volume for data and clearing existing logical references', 'Predisporre la struttura del file system (come la tabella di allocazione) rendendo il volume pronto a ricevere dati e cancellando i riferimenti logici esistenti'],
      ['Soldering new RAM memory chips onto the motherboard', 'Saldare nuovi chip di memoria RAM sulla scheda madre'],
      ['Increasing computer screen resolution', 'Aumentare la risoluzione dello schermo del computer'],
      ['Turning a desktop application into a GNSS satellite', 'Trasformare un\'applicazione desktop in un satellite GNSS'],
    ],
    why: ['Sets up file system structure and clears existing logical volume references.', 'Predispone la struttura del file system e azzera i riferimenti logici del volume.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 81',
    q: ['What is double-clicking the left mouse button on an icon or file in a graphical interface used for?', 'A che cosa serve il doppio clic con il tasto sinistro del mouse su un\'icona o un file nell\'interfaccia grafica?'],
    a: [
      ['To open the file, launch the program, or enter the associated folder', 'Ad aprire il file, avviare il programma o entrare nella cartella associata'],
      ['To permanently delete the item bypassing the Recycle Bin', 'A cancellare definitivamente l\'elemento senza passare dal Cestino'],
      ['To alter operating system kernel permissions', 'A modificare i permessi del kernel del sistema operativo'],
      ['To disconnect active USB peripherals', 'A scollegare le periferiche USB attive'],
    ],
    why: ['Opens the file, launches the program, or enters the folder.', 'Apre il file, avvia il programma o entra nella cartella.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 82',
    q: ['Which graphical element lets you resize or reposition a window on screen?', 'Quale elemento grafico permette di modificare le dimensioni o la posizione di una finestra sullo schermo?'],
    a: [
      ['Window borders/corners (or the title bar to drag it)', 'I bordi/angoli della finestra (o la barra del titolo per trascinarla)'],
      ['The Recycle Bin', 'Il Cestino'],
      ['The EULA license', 'La licenza EULA'],
      ['The allocation table', 'La tabella di allocazione'],
    ],
    why: ['Borders/corners to resize and title bar to drag.', 'Bordi/angoli per ridimensionare e barra del titolo per trascinare.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 83',
    q: ['What is meant by a multi-user operating system?', 'Che cosa si intende per sistema operativo multiutente?'],
    a: [
      ['An operating system allowing multiple users to use the computer (including separate or remote sessions) while managing accounts, permissions, and data isolation', 'Un sistema operativo che consente a più utenti di utilizzare il computer (anche in sessioni distinte o remote) gestendo account, permessi e isolamento dei dati'],
      ['An operating system running only one process at a time', 'Un sistema operativo che esegue un solo processo per volta'],
      ['Application software for creating spreadsheets', 'Un software applicativo per creare fogli di calcolo'],
      ['A hardware device for satellite positioning', 'Un dispositivo hardware per il posizionamento satellitare'],
    ],
    why: ['Supports multiple users (including separate/remote sessions) with accounts and permissions.', 'Supporta più utenti (anche in sessioni distinte/remote) con account e permessi.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 84',
    q: ['What is the main difference between application software and system software?', 'Qual è la differenza principale tra software applicativo e software di sistema?'],
    a: [
      ['System software manages hardware and computer resources to provide the operating platform; application software performs specific user tasks (e.g., writing, calculating, browsing)', 'Il software di sistema gestisce l\'hardware e le risorse del computer fornendo la base operativa; il software applicativo svolge compiti specifici per l\'utente (es. scrittura, calcolo, navigazione)'],
      ['Application software manages base hardware; system software is only for writing text', 'Il software applicativo gestisce l\'hardware di base; il software di sistema serve solo per scrivere testi'],
      ['There is no difference between the two', 'Non esiste alcuna differenza tra i due'],
      ['System software is always paid; application software is always open source', 'Il software di sistema è sempre a pagamento; il software applicativo è sempre open source'],
    ],
    why: ['System manages hardware and resources; application performs user tasks.', 'Sistema gestisce hardware e risorse; applicativo svolge compiti per l\'utente.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 85',
    q: ['What does Ctrl + V (on Windows and Linux) do after copying or cutting an item?', 'Che cosa fa la combinazione di tasti Ctrl + V (su Windows e Linux) dopo aver copiato o tagliato un elemento?'],
    a: [
      ['Pastes the clipboard contents into the current location or folder', 'Incolla il contenuto presente negli Appunti nella posizione o cartella corrente'],
      ['Closes the active window', 'Chiude la finestra attiva'],
      ['Empties the clipboard without inserting anything', 'Svuota gli Appunti (clipboard) senza inserire nulla'],
      ['Restarts the boot process', 'Riavvia il boot process'],
    ],
    why: ['Pastes clipboard contents into the current location or folder.', 'Incolla il contenuto degli Appunti nella posizione o cartella corrente.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 86',
    q: ['What is the difference between copying and moving a file within the same disk/partition?', 'Qual è la differenza tra copia e spostamento di un file all\'interno dello stesso disco/partizione?'],
    a: [
      ['Moving updates the folder structure pointer without recopying all file data; copying creates a new entry and duplicates data across clusters', 'Lo spostamento aggiorna il puntatore nella struttura delle cartelle senza dover ricopiare tutti i dati del file; la copia crea una nuova voce e duplica i dati nei cluster'],
      ['Copying always deletes the original file; moving leaves two identical copies on the same disk', 'La copia cancella sempre il file originale; lo spostamento lascia due copie identiche sullo stesso disco'],
      ['Moving works only on text files; copying only on images', 'Lo spostamento funziona solo con file di testo; la copia solo con le immagini'],
      ['There is no difference: both take twice the space', 'Non c\'è alcuna differenza: entrambi occupano il doppio dello spazio'],
    ],
    why: ['Moving updates the folder pointer; copying duplicates data across clusters.', 'Spostare aggiorna il puntatore nelle cartelle; copiare duplica i dati nei cluster.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 87',
    q: ['What is a device driver?', 'Che cos\'è un driver di periferica (device driver)?'],
    a: [
      ['A software component that allows the operating system to communicate with and control a specific hardware device', 'Un componente software che consente al sistema operativo di comunicare e controllare uno specifico dispositivo hardware'],
      ['A programming language for building websites', 'Un linguaggio di programmazione per creare siti web'],
      ['A hidden folder inside the Recycle Bin', 'Una cartella nascosta all\'interno del Cestino'],
      ['A type of shareware license agreement', 'Un tipo di contratto di licenza shareware'],
    ],
    why: ['Software component through which the OS communicates with and controls a device.', 'Componente software tramite cui il sistema operativo controlla una periferica.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 88',
    q: ['What function does the title bar of an application window perform?', 'Quale funzione svolge la barra del titolo di una finestra applicativa?'],
    a: [
      ['Shows the active document or application name and lets you drag the window (and often holds minimize, maximize, or close buttons)', 'Mostra il nome del documento o dell\'applicazione attiva e consente di trascinare la finestra (e spesso include i pulsanti per ridurre a icona, ingrandire o chiudere)'],
      ['Displays exact device position via GNSS satellites', 'Visualizza la posizione esatta del dispositivo tramite satelliti GNSS'],
      ['Manages the disk cluster allocation table', 'Gestisce la tabella di allocazione dei cluster su disco'],
      ['Starts source code beta testing', 'Avvia il beta testing del codice sorgente'],
    ],
    why: ['Shows title, allows dragging the window, and holds window control buttons.', 'Mostra titolo, permette di trascinare la finestra e ospita i pulsanti di controllo.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 89',
    q: ['What distinguishes a single-user / single-task operating system from a multitasking operating system?', 'Che cosa distingue un sistema operativo single-user / single-task rispetto a un sistema operativo multitasking?'],
    a: [
      ['The former runs one process at a time for one user; the latter manages multiple tasks/processes concurrently', 'Il primo esegue un solo processo alla volta per un utente; il secondo gestisce più attività/processi contemporaneamente'],
      ['The former runs only on remote servers; the latter only on calculators', 'Il primo funziona solo su server remoti; il secondo solo su calcolatrici'],
      ['The former never uses RAM; the latter never uses the CPU', 'Il primo non usa mai la memoria RAM; il secondo non usa mai la CPU'],
      ['There is no difference between the two models', 'Non c\'è alcuna differenza tra i due modelli'],
    ],
    why: ['Single-task runs one process at a time; multitasking manages multiple tasks.', 'Single-task esegue un processo alla volta; multitasking gestisce più attività.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 90',
    q: ['What is meant by emptying the Recycle Bin (or Trash)?', 'Che cosa si intende per svuotamento del Cestino?'],
    a: [
      ['Permanently removing references to files in the Recycle Bin, freeing those clusters for future writes (until overwritten)', 'L\'eliminazione definitiva dei riferimenti ai file nel Cestino, liberando quei cluster per future scritture (fino all\'eventuale sovrascrittura)'],
      ['Moving files to the Downloads folder', 'Lo spostamento dei file nella cartella Download'],
      ['Automatically renaming all deleted files', 'La rinomina automatica di tutti i file eliminati'],
      ['Opening all deleted files in a new window', 'L\'apertura di tutti i file eliminati in una nuova finestra'],
    ],
    why: ['Removes Recycle Bin file references, freeing clusters for future writes.', 'Rimuove i riferimenti dei file nel Cestino liberando i cluster per future scritture.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 91',
    q: ['What is the status bar in an application or system window used for?', 'A che cosa serve la barra di stato (o status bar) in una finestra applicativa o di sistema?'],
    a: [
      ['To display summary information on current state (such as page count, zoom level, selected items, or free space)', 'A mostrare informazioni sintetiche sullo stato corrente (come numero di pagine, livello di zoom, elementi selezionati o spazio disponibile)'],
      ['To format the hard-drive partition', 'A formattare la partizione del disco fisso'],
      ['To replace GNSS signals when coverage is unavailable', 'A sostituire il segnale GNSS in assenza di copertura'],
      ['To compile source code of an open source application', 'A compilare il codice sorgente di un\'applicazione open source'],
    ],
    why: ['Shows status info (pages, zoom, selection, free space).', 'Mostra informazioni di stato (pagine, zoom, selezione, spazio libero).']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 92',
    q: ['What is the difference between a desktop operating system and a mobile operating system?', 'Quale differenza c\'è tra sistema operativo desktop e sistema operativo mobile?'],
    a: [
      ['A desktop operating system is tuned for PCs/laptops with larger screens and mouse/keyboard/trackpad input; a mobile operating system is tuned for smartphones/tablets with touchscreens, built-in sensors, and careful power management', 'Il sistema operativo desktop è ottimizzato per PC/laptop con schermo più ampio e input tramite mouse/tastiera/trackpad; il sistema operativo mobile è ottimizzato per smartphone/tablet con touchscreen, sensori integrati e gestione attenta dei consumi energetici'],
      ['There is no difference: both use the same interface for physical keyboards without touchscreens', 'Non c\'è alcuna differenza: entrambi usano la stessa interfaccia per tastiere fisiche senza touchscreen'],
      ['A mobile operating system never manages applications or network connections', 'Il sistema operativo mobile non gestisce mai applicazioni né connessioni di rete'],
      ['A desktop operating system runs only in the cloud; a mobile operating system only in single-task', 'Il sistema operativo desktop funziona solo nel cloud; il sistema operativo mobile solo in single-task'],
    ],
    why: ['Desktop for PC/mouse/keyboard; mobile for touch, sensors, and battery saving.', 'Desktop per PC/mouse/tastiera; mobile per touch, sensori e risparmio batteria.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 93',
    q: ['What does copyright on software mean?', 'Che cosa significa copyright (diritto d\'autore) sul software?'],
    a: [
      ['The exclusive rights granted by law to the author or rightsholder over a creative work, including authorizing or restricting copying, distribution, modification, or commercial use within law and license terms', 'L\'insieme dei diritti esclusivi riconosciuti dalla legge all\'autore o titolare sull\'opera dell\'ingegno, che include il diritto di autorizzare o vietare copia, distribuzione, modifica o uso economico nei limiti di legge e della licenza'],
      ['An obligation to make source code public and modifiable with no restrictions', 'L\'obbligo di rendere pubblico e modificabile il codice sorgente senza alcun vincolo'],
      ['The name of the main folder in the Unix file system', 'Il nome della cartella principale del file system Unix'],
      ['A hardware component managing mass storage clusters', 'Un componente hardware che gestisce i cluster della memoria di massa'],
    ],
    why: ['Author/rightsholder exclusive rights over copying, distribution, modification, and use.', 'Diritti esclusivi dell\'autore/titolare su copia, distribuzione, modifica e uso.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 94',
    q: ['What is the built-in search (or file search) in an operating system used for?', 'A che cosa serve la ricerca (o cerca file) integrata nel sistema operativo?'],
    a: [
      ['To quickly locate files, folders, settings, or applications by name, content, type, or modification date', 'A individuare rapidamente file, cartelle, impostazioni o applicazioni in base a nome, contenuto, tipo o data di modifica'],
      ['To automatically empty clusters used by running programs', 'A svuotare automaticamente i cluster occupati dai programmi in esecuzione'],
      ['To adjust device tilt along the x, y, and z axes', 'A regolare l\'inclinazione del dispositivo lungo gli assi x, y e z'],
      ['To convert a foreground process into an enterprise license', 'A convertire un processo in foreground in una licenza aziendale'],
    ],
    why: ['Finds files, folders, settings, or apps by name, content, type, or date.', 'Trova file, cartelle, impostazioni o app per nome, contenuto, tipo o data.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 95',
    q: ['What action does Ctrl + C (on Windows and Linux) perform on selected text or an object?', 'Quale azione compie la combinazione Ctrl + C (su Windows e Linux) su un testo o un oggetto selezionato?'],
    a: [
      ['Copies the item to the clipboard while leaving the original intact', 'Copia l\'elemento negli Appunti (clipboard) lasciando intatto l\'originale'],
      ['Permanently deletes the item bypassing the Recycle Bin', 'Elimina definitivamente l\'elemento bypassando il Cestino'],
      ['Closes the active program without saving', 'Chiude il programma attivo senza salvare'],
      ['Minimizes the window to the taskbar', 'Riporta la finestra alla dimensione minima nella barra delle applicazioni'],
    ],
    why: ['Copies the item to the clipboard while leaving the original intact.', 'Copia l\'elemento negli Appunti lasciando intatto l\'originale.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 96',
    q: ['What is meant by a cold boot compared with a warm restart?', 'Che cosa si intende per avvio a freddo (cold boot) rispetto a un riavvio a caldo?'],
    a: [
      ['Starting the computer from a powered-off state without power on volatile components, running initialization until the operating system loads', 'L\'avvio del computer partendo da stato spento e privo di alimentazione elettrica sui componenti volatili, eseguendo la sequenza di inizializzazione fino al caricamento del sistema operativo'],
      ['Closing a single application window via the top X', 'La chiusura di una singola finestra applicativa tramite la X in alto'],
      ['Dragging a file from one folder to another', 'La copia di un file da una cartella all\'altra tramite trascinamento'],
      ['Renaming a document saved on the desktop', 'La modifica del nome di un documento salvato sul desktop'],
    ],
    why: ['Boot from powered-off state without volatile power until OS loads.', 'Avvio da spento senza alimentazione sui componenti volatili fino al caricamento OS.']
  },
  {
    missionId: 'a4m3',
    bookRef: 'Cap. 4, domanda 97',
    q: ['What is the role of a copyleft license (such as GPL) within open source?', 'Qual è il ruolo di una licenza copyleft (come la GPL) all\'interno del mondo open source?'],
    a: [
      ['Allows use, study, modification, and redistribution, while requiring distributed derivative works to keep the same freedoms/terms as the original license', 'Consente uso, studio, modifica e ridistribuzione, ma impone che anche le opere derivate distribuite mantengano le stesse libertà/condizioni della licenza originaria'],
      ['Prevents distributing the program even for free', 'Impedisce di distribuire il programma anche in forma gratuita'],
      ['Automatically turns software into a GNSS device', 'Trasforma automaticamente il software in un dispositivo GNSS'],
      ['Deletes the file system after the first reboot', 'Elimina il file system dopo il primo riavvio'],
    ],
    why: ['Keeps the same freedoms/terms in distributed derivative works.', 'Mantiene le stesse libertà/condizioni anche nelle opere derivate distribuite.']
  },
  {
    missionId: 'a4m2',
    bookRef: 'Cap. 4, domanda 98',
    q: ['What operation does Paste Special perform (when available in an application)?', 'Quale operazione esegue il comando incolla speciale (quando disponibile in un\'applicazione)?'],
    a: [
      ['Lets you choose which format or mode inserts the clipboard content (e.g., plain unformatted text or as a link/object)', 'Consente di scegliere in quale formato o modalità inserire il contenuto presente negli Appunti (ad esempio solo testo senza formattazione o come collegamento/oggetto)'],
      ['Empties the Recycle Bin and formats the hard drive', 'Svuota il Cestino e formatta il disco rigido'],
      ['Closes the task manager and disables the accelerometer', 'Chiude il task manager e disattiva l\'accelerometro'],
      ['Permanently changes the operating system language', 'Cambia la lingua del sistema operativo in modo permanente'],
    ],
    why: ['Lets you choose insertion format or mode from the clipboard.', 'Permette di scegliere formato o modalità d\'inserimento dagli Appunti.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 99',
    q: ['Why do modern operating systems use virtual memory?', 'Perché nei sistemi operativi moderni si parla di memoria virtuale?'],
    a: [
      ['Because it logically extends memory available to processes using mass storage (via paging/swapping), supporting programs larger than physical RAM alone and isolating address spaces', 'Perché consente di estendere logicamente la memoria disponibile ai processi usando spazio su memoria di massa (tramite paging/swapping), permettendo di gestire programmi più grandi della sola RAM fisica e isolare gli spazi di indirizzamento'],
      ['Because the computer no longer needs any physical memory', 'Perché il computer non ha più bisogno di alcuna memoria fisica'],
      ['Because files are stored only on GNSS satellite constellations', 'Perché i file vengono salvati solo sulle costellazioni di satelliti GNSS'],
      ['Because the browser replaces the kernel while processes run', 'Perché il browser sostituisce il kernel durante l\'esecuzione dei processi'],
    ],
    why: ['Logically extends memory via storage (paging/swapping) and isolates address spaces.', 'Estende logicamente la memoria su massa (paging/swapping) e isola gli indirizzi.']
  },
  {
    missionId: 'a4m1',
    bookRef: 'Cap. 4, domanda 100',
    q: ['Which summary best describes the interaction among operating system, hardware, and applications?', 'Quale sintesi descrive meglio l\'interazione tra sistema operativo, hardware e applicazioni?'],
    a: [
      ['The operating system acts as an intermediary between hardware and applications, managing resources (CPU, memory, devices, files) and providing user services and interface', 'Il sistema operativo funge da intermediario tra l\'hardware e le applicazioni, gestendo risorse (CPU, memoria, dispositivi, file) e fornendo servizi e interfaccia all\'utente'],
      ['Applications access circuits directly without control, while the operating system only shows the desktop wallpaper', 'Le applicazioni accedono direttamente ai circuiti senza alcun controllo, mentre il sistema operativo serve solo a mostrare lo sfondo del desktop'],
      ['Hardware runs apps without an operating system or drivers', 'L\'hardware esegue le app senza bisogno di un sistema operativo o di driver'],
      ['The operating system is a physical component soldered inside a mouse', 'Il sistema operativo è un componente fisico saldato dentro il mouse'],
    ],
    why: ['The OS mediates between hardware and apps, manages resources, and provides interface.', 'Il sistema operativo media tra hardware e app, gestisce risorse e offre interfaccia.']
  }
];
