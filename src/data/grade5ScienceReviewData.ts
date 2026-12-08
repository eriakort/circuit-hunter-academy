import type { Mission, QuizQuestion } from '../types';

type Pair = [string, string];

const question = (en: string, it: string, answers: Pair[], why: Pair): QuizQuestion => ({
  q: [en, it],
  a: answers,
  why
});

interface ReviewMission {
  id: string;
  sec: string;
  pages: string;
  hue: number;
  title: Pair;
  topic: Pair;
  demon: Pair;
  tech: Pair;
  lessons: [Pair, Pair, Pair];
  quiz: QuizQuestion[];
}

const makeMission = (item: ReviewMission): Mission => ({
  id: item.id,
  arc: 0,
  sec: item.sec,
  pages: item.pages,
  hue: item.hue,
  horns: 2,
  eyes: 2,
  title: item.title,
  topic: item.topic,
  demon: item.demon,
  tech: item.tech,
  scenes: [
    { who: 's', text: item.lessons[0], vis: item.id },
    { who: 's', text: item.lessons[1] },
    { who: 's', text: item.lessons[2] },
    { who: 'd', text: [
      `<p>🧪 I am ${item.demon[0]}! I have mixed up the science you learned this year. Use your knowledge to set it right!</p>`,
      `<p>🧪 Sono ${item.demon[1]}! Ho confuso le scienze che hai studiato quest’anno. Usa ciò che sai per rimettere tutto a posto!</p>`
    ] },
    { type: 'battle' }
  ],
  quiz: item.quiz
});

export const GRADE5_SCIENCE_REVIEW_MISSIONS: Mission[] = [
  makeMission({
    id: 'g5x-science-self-assessment',
    sec: '1',
    pages: '100',
    hue: 145,
    title: ['Science Self-Assessment', 'Autovalutazione di scienze'],
    topic: ['Check what you know across all four learning units', 'Verifica ciò che sai sulle quattro unità di apprendimento'],
    demon: ['The Doubt Collector', 'Il Collezionista di Dubbi'],
    tech: ['Mastery Form · First Technique: Knowledge Compass', 'Stile della Padronanza · Prima Tecnica: Bussola delle Conoscenze'],
    lessons: [
      [
        '<p>🧭 You have explored living things, the Universe, energy and forces, and the human body. A self-assessment helps you notice what you understand well and what you want to practise again.</p><p>Try each question on your own first. Read the explanation after answering: learning from a mistake is part of becoming a scientist.</p>',
        '<p>🧭 Hai esplorato gli esseri viventi, l’Universo, l’energia e le forze e il corpo umano. L’autovalutazione ti aiuta a capire che cosa conosci bene e che cosa vuoi ripassare.</p><p>Prova prima a rispondere da sola. Dopo aver risposto, leggi la spiegazione: imparare da un errore fa parte del lavoro di una scienziata.</p>'
      ],
      [
        '<p>🌱 <b>Living things:</b> plants use light to make food; animals can be grouped into vertebrates and invertebrates. <b>Space:</b> Earth is a planet that orbits the Sun, and the Moon is Earth’s natural satellite.</p><p>⚡ <b>Energy and forces:</b> energy can change form; forces can change an object’s motion or shape. <b>Human body:</b> cells form tissues, tissues form organs, and organs work together.</p>',
        '<p>🌱 <b>Esseri viventi:</b> le piante usano la luce per produrre nutrimento; gli animali si possono dividere in vertebrati e invertebrati. <b>Spazio:</b> la Terra è un pianeta che orbita intorno al Sole e la Luna è il satellite naturale della Terra.</p><p>⚡ <b>Energia e forze:</b> l’energia può trasformarsi; le forze possono cambiare il movimento o la forma di un oggetto. <b>Corpo umano:</b> le cellule formano tessuti, i tessuti formano organi e gli organi collaborano.</p>'
      ],
      [
        '<p>⭐ After the quiz, think about your learning. Which topic felt easiest? Which one needs another look? Can you explain one idea in your own words, without copying the lesson?</p><p>Use three simple marks in your notebook: <b>green</b> = I can explain it; <b>yellow</b> = I partly understand; <b>blue</b> = I need help or more practice. These marks are a guide, not a grade.</p>',
        '<p>⭐ Dopo il quiz, rifletti sul tuo apprendimento. Quale argomento ti è sembrato più facile? Quale vuoi ripassare? Sai spiegare un’idea con parole tue, senza copiare la lezione?</p><p>Usa tre simboli sul quaderno: <b>verde</b> = so spiegarlo; <b>giallo</b> = ho capito in parte; <b>blu</b> = ho bisogno di aiuto o di esercitarmi ancora. Sono indicazioni, non un voto.</p>'
      ]
    ],
    quiz: [
      question('Which plant part mainly absorbs water from the soil?', 'Quale parte della pianta assorbe soprattutto l’acqua dal terreno?', [['Roots', 'Le radici'], ['Flowers', 'I fiori'], ['Fruits', 'I frutti']], ['Roots absorb water and help anchor the plant.', 'Le radici assorbono acqua e aiutano ad ancorare la pianta.']),
      question('Which animal is an invertebrate?', 'Quale animale è un invertebrato?', [['Butterfly', 'Farfalla'], ['Frog', 'Rana'], ['Eagle', 'Aquila']], ['A butterfly has no backbone, so it is an invertebrate.', 'La farfalla non ha la colonna vertebrale, quindi è un invertebrato.']),
      question('What keeps Earth in orbit around the Sun?', 'Che cosa mantiene la Terra nella sua orbita intorno al Sole?', [['Gravity', 'La gravità'], ['Sound', 'Il suono'], ['Magnetism from the Moon', 'Il magnetismo della Luna']], ['Gravity is the attractive force between objects with mass.', 'La gravità è la forza di attrazione tra corpi dotati di massa.']),
      question('Which example shows energy changing form?', 'Quale esempio mostra una trasformazione di energia?', [['A battery powers a torch that gives light', 'Una batteria alimenta una torcia che produce luce'], ['A stone lying still', 'Una pietra ferma'], ['A ruler on a desk', 'Un righello su un banco']], ['The battery’s chemical energy is transformed into electrical energy and then light and heat.', 'L’energia chimica della batteria si trasforma in energia elettrica e poi in luce e calore.']),
      question('What is the correct order from smallest to largest in the body?', 'Qual è l’ordine corretto, dal più piccolo al più grande, nel corpo?', [['Cell, tissue, organ, system', 'Cellula, tessuto, organo, apparato'], ['Organ, cell, system, tissue', 'Organo, cellula, apparato, tessuto'], ['Tissue, organ, cell, system', 'Tessuto, organo, cellula, apparato']], ['Cells form tissues, tissues form organs, and organs cooperate in systems or apparatuses.', 'Le cellule formano tessuti, i tessuti formano organi e gli organi collaborano in sistemi o apparati.'])
    ]
  }),
  makeMission({
    id: 'g5x-science-workbook-challenge',
    sec: '2',
    pages: '101–120',
    hue: 185,
    title: ['Science Workbook Challenge', 'Sfida del quaderno di scienze'],
    topic: ['Practise explaining, comparing, classifying and applying science', 'Esercitati a spiegare, confrontare, classificare e applicare le scienze'],
    demon: ['The Shortcut Shadow', 'L’Ombra delle Risposte Facili'],
    tech: ['Discovery Form · Second Technique: Think Like a Scientist', 'Stile della Scoperta · Seconda Tecnica: Pensa come una Scienziata'],
    lessons: [
      [
        '<p>📘 A workbook is not only a place to write answers. It is a place to show how you think. Read each instruction carefully and underline the important words: <b>name</b>, <b>describe</b>, <b>compare</b>, <b>explain</b> or <b>draw</b>.</p><p>Answer in your own words. A short, clear explanation is better than a long answer that does not explain the idea.</p>',
        '<p>📘 Il quaderno degli esercizi non è solo un posto in cui scrivere le risposte: serve a mostrare come ragioni. Leggi con attenzione ogni consegna e individua le parole importanti: <b>indica</b>, <b>descrivi</b>, <b>confronta</b>, <b>spiega</b> o <b>disegna</b>.</p><p>Rispondi con parole tue. Una spiegazione breve e chiara è meglio di una risposta lunga che non chiarisce l’idea.</p>'
      ],
      [
        '<p>🔎 Scientists use evidence. When you classify, choose a feature and explain your choice: for example, a spider is an invertebrate and has eight legs. When you compare, say what is similar and what is different: for example, renewable and non-renewable energy sources.</p><p>When you interpret a diagram, follow arrows and labels in order. When you explain a process, describe what happens first, next and last.</p>',
        '<p>🔎 Le scienziate usano le prove. Quando classifichi, scegli una caratteristica e spiega la tua scelta: per esempio, il ragno è un invertebrato e ha otto zampe. Quando confronti, indica somiglianze e differenze: per esempio, tra fonti rinnovabili e non rinnovabili.</p><p>Quando leggi un diagramma, segui frecce ed etichette nell’ordine corretto. Quando spieghi un processo, descrivi che cosa succede prima, dopo e alla fine.</p>'
      ],
      [
        '<p>🧪 For a practical task, write down the question, what you will change, what you will observe and what you notice. Make a simple table or labelled drawing if it helps.</p><p>Work safely: follow the teacher’s or adult’s instructions, never taste unknown materials, never look directly at the Sun or a bright lamp, and do not use heat, electricity or sharp tools without adult supervision.</p>',
        '<p>🧪 Per un’attività pratica, scrivi la domanda, che cosa cambierai, che cosa osserverai e che cosa hai notato. Se ti aiuta, prepara una tabella semplice o un disegno con le etichette.</p><p>Lavora in sicurezza: segui le indicazioni dell’insegnante o di un adulto, non assaggiare materiali sconosciuti, non guardare mai direttamente il Sole o una lampada intensa e non usare calore, elettricità o strumenti appuntiti senza la supervisione di un adulto.</p>'
      ]
    ],
    quiz: [
      question('An exercise asks you to compare two energy sources. What should you include?', 'Un esercizio ti chiede di confrontare due fonti di energia. Che cosa devi includere?', [['Similarities and differences', 'Somiglianze e differenze'], ['Only their names', 'Solo i loro nomi'], ['An unrelated drawing', 'Un disegno non collegato']], ['Comparing means explaining what is alike and what is different.', 'Confrontare significa spiegare che cosa è simile e che cosa è diverso.']),
      question('What is useful when explaining a process?', 'Che cosa è utile quando spieghi un processo?', [['Describe the steps in order', 'Descrivere i passaggi in ordine'], ['Mix up the steps', 'Mescolare i passaggi'], ['Leave out the result', 'Omettere il risultato']], ['A clear explanation follows the correct sequence.', 'Una spiegazione chiara segue la sequenza corretta.']),
      question('What should you do before a practical investigation?', 'Che cosa dovresti fare prima di un’attività pratica?', [['Read the instructions and check safety', 'Leggere le istruzioni e controllare la sicurezza'], ['Taste every material', 'Assaggiare ogni materiale'], ['Work with tools without permission', 'Usare strumenti senza permesso']], ['Plan the task and follow adult or teacher safety instructions.', 'Pianifica l’attività e segui le indicazioni di sicurezza dell’adulto o dell’insegnante.']),
      question('You are asked to classify a butterfly. Which evidence supports your answer?', 'Devi classificare una farfalla. Quale caratteristica sostiene la tua risposta?', [['It has no backbone', 'Non ha la colonna vertebrale'], ['It has feathers', 'Ha le piume'], ['It is a planet', 'È un pianeta']], ['A butterfly is an invertebrate because it has no backbone.', 'La farfalla è un invertebrato perché non possiede la colonna vertebrale.']),
      question('What makes a science answer strong?', 'Che cosa rende valida una risposta scientifica?', [['A clear idea supported by evidence or an example', 'Un’idea chiara sostenuta da una prova o da un esempio'], ['Guessing without explaining', 'Indovinare senza spiegare'], ['Copying words without understanding', 'Copiare parole senza capirle']], ['A good answer explains the idea and supports it with relevant evidence or an example.', 'Una buona risposta spiega l’idea e la sostiene con prove o esempi pertinenti.'])
    ]
  })
,

  makeMission({
    id: 'g5x-energy-smart-classroom',
    sec: '3',
    pages: '101–120',
    hue: 42,
    title: ['Mission: An Energy-Smart Classroom', 'Missione: un’aula attenta all’energia'],
    topic: ['Use science, teamwork and evidence to reduce wasted energy', 'Usa scienze, collaborazione e prove per ridurre gli sprechi energetici'],
    demon: ['The Wasteful Watt', 'Il Watt Sprecone'],
    tech: ['Civic Science Form · Third Technique: Small Changes, Big Impact', 'Stile della Scienza Civica · Terza Tecnica: Piccoli gesti, grande impatto'],
    lessons: [
      [
        '<p>🏫 Your class wants to make its classroom more energy-aware. Observe: are lights on when daylight is enough? Are screens left on when nobody is using them? Is the room comfortable without wasting heating or cooling?</p><p>Do not touch plugs, sockets, switches or electrical equipment. Observe with your teacher or another adult.</p>',
        '<p>🏫 La tua classe vuole rendere l’aula più attenta all’energia. Osserva: le luci sono accese anche quando basta la luce del giorno? Gli schermi restano accesi quando nessuno li usa? L’aula è confortevole senza sprecare riscaldamento o aria condizionata?</p><p>Non toccare spine, prese, interruttori o apparecchi elettrici. Osserva insieme all’insegnante o a un adulto.</p>'
      ],
      [
        '<p>🔎 Make a chart with three columns: <b>What we noticed</b>, <b>Why it may waste energy</b>, and <b>A safe improvement</b>. Example: “The projector stays on during a break” → “It uses electricity when not needed” → “Ask the teacher to switch it off when appropriate.”</p><p>Compare ideas respectfully. Choose changes that are safe, realistic and agreed by the adults responsible for the classroom.</p>',
        '<p>🔎 Prepara una tabella con tre colonne: <b>Che cosa abbiamo osservato</b>, <b>Perché può sprecare energia</b> e <b>Un miglioramento sicuro</b>. Esempio: “Il proiettore resta acceso durante l’intervallo” → “Consuma elettricità anche se non serve” → “Chiedere all’insegnante di spegnerlo quando è opportuno”.</p><p>Confronta le idee con rispetto. Scegli cambiamenti sicuri, realistici e approvati dagli adulti responsabili dell’aula.</p>'
      ],
      [
        '<p>🌱 Present one improvement as a mini-poster: show the problem, your suggested action and the benefit. If you collect observations on different days, compare them fairly using the same time period. Do not claim that a change saved energy unless you have measurements to support it.</p><p>Careful observation, teamwork and responsible choices can help a community.</p>',
        '<p>🌱 Presenta un miglioramento con un piccolo cartellone: mostra il problema, l’azione proposta e il beneficio. Se raccogli osservazioni in giorni diversi, confrontale usando lo stesso intervallo di tempo. Non affermare che una modifica ha fatto risparmiare energia se non hai misurazioni che lo dimostrano.</p><p>Osservazione attenta, collaborazione e scelte responsabili possono aiutare la comunità.</p>'
      ]
    ],
    quiz: [
      question('What is the best first step in an energy-saving project?', 'Qual è il primo passo migliore in un progetto per risparmiare energia?', [['Observe and record what happens', 'Osservare e annotare ciò che accade'], ['Guess how much energy is used', 'Indovinare quanta energia viene usata'], ['Change electrical wiring', 'Modificare i cavi elettrici']], ['A project should begin with observations and evidence, not guesses or unsafe actions.', 'Un progetto deve iniziare con osservazioni e prove, non con supposizioni o azioni pericolose.']),
      question('The projector is on during a break. What is a safe response?', 'Il proiettore è acceso durante l’intervallo. Qual è una risposta sicura?', [['Ask the teacher whether it can be switched off', 'Chiedere all’insegnante se si può spegnere'], ['Pull out its plug', 'Staccare la spina'], ['Open the projector', 'Aprire il proiettore']], ['An adult responsible for the equipment should decide and operate it.', 'L’adulto responsabile dell’apparecchio deve decidere e intervenire.']),
      question('What makes a comparison of observations fair?', 'Che cosa rende corretto il confronto tra osservazioni?', [['Use the same time period and method', 'Usare lo stesso intervallo di tempo e lo stesso metodo'], ['Change the method each time', 'Cambiare metodo ogni volta'], ['Record only results you like', 'Annotare solo i risultati preferiti']], ['Fair comparisons use consistent methods and time periods.', 'I confronti corretti usano metodi e intervalli di tempo coerenti.']),
      question('Which skill helps a class choose a shared improvement?', 'Quale capacità aiuta la classe a scegliere un miglioramento condiviso?', [['Listening and respectful teamwork', 'Ascolto e collaborazione rispettosa'], ['Ignoring other ideas', 'Ignorare le altre idee'], ['Rushing without discussion', 'Decidere in fretta senza discutere']], ['Listening helps a group consider evidence and agree on a realistic action.', 'Ascoltare aiuta il gruppo a valutare le prove e concordare un’azione realistica.'])
    ]
  }),
  makeMission({
    id: 'g5x-habitat-helper',
    sec: '4',
    pages: '101–120',
    hue: 112,
    title: ['Mission: Become a Habitat Helper', 'Missione: diventa un’aiutante degli habitat'],
    topic: ['Investigate a local habitat and design a responsible action', 'Esplora un habitat vicino e progetta un’azione responsabile'],
    demon: ['The Littering Mist', 'La Nebbia dell’Incuria'],
    tech: ['Eco-Explorer Form · Fourth Technique: Protect What You Discover', 'Stile dell’Eco-Esplorazione · Quarta Tecnica: Proteggi ciò che scopri'],
    lessons: [
      [
        '<p>🦋 A habitat is a place where a living thing finds what it needs: food, water, shelter and space. A school garden, park, pond or patch of woodland can be a habitat for many plants and animals.</p><p>Observe living things from a respectful distance. Do not collect animals, damage plants or disturb nests.</p>',
        '<p>🦋 Un habitat è un luogo in cui un essere vivente trova ciò di cui ha bisogno: cibo, acqua, riparo e spazio. Un giardino scolastico, un parco, uno stagno o un boschetto possono essere habitat per molte piante e animali.</p><p>Osserva gli esseri viventi a distanza e con rispetto. Non raccogliere animali, danneggiare piante o disturbare i nidi.</p>'
      ],
      [
        '<p>🌿 Create a habitat map with symbols for plants, water, shelter and signs of animals. Record only what you actually observe. A feather, footprint or sound may be a clue, but it does not always prove which animal was there.</p><p>Think about how litter, noise, trampling and loss of plants can affect living things. Different organisms need different conditions.</p>',
        '<p>🌿 Crea una mappa dell’habitat usando simboli per piante, acqua, ripari e tracce di animali. Registra solo ciò che osservi davvero. Una piuma, un’impronta o un suono possono essere indizi, ma non dimostrano sempre quale animale fosse presente.</p><p>Rifletti su come rifiuti, rumore, calpestio e perdita di piante possano influire sugli esseri viventi. Organismi diversi hanno bisogno di condizioni diverse.</p>'
      ],
      [
        '<p>🤝 Choose one helpful action with an adult: make a reminder poster, keep to paths, reduce litter, or share information about a native plant or animal. Do not feed wildlife or move animals to another place.</p><p>Explain how your action may help and what evidence would show whether it worked. Scientists protect nature by observing carefully and avoiding harm.</p>',
        '<p>🤝 Scegli un’azione utile insieme a un adulto: prepara un cartellone informativo, resta sui sentieri, riduci i rifiuti o condividi informazioni su una pianta o un animale autoctono. Non dare cibo agli animali selvatici e non spostarli in un altro luogo.</p><p>Spiega in che modo la tua azione potrebbe aiutare e quali prove permetterebbero di capire se ha funzionato. Le scienziate proteggono la natura osservando con attenzione ed evitando di causare danni.</p>'
      ]
    ],
    quiz: [
      question('What does a habitat provide to living things?', 'Che cosa offre un habitat agli esseri viventi?', [['Food, water, shelter and space', 'Cibo, acqua, riparo e spazio'], ['Only sunlight', 'Solo luce solare'], ['Only a place to sleep', 'Solo un posto per dormire']], ['A habitat provides the resources and conditions organisms need to live.', 'Un habitat offre le risorse e le condizioni necessarie agli organismi per vivere.']),
      question('You find a bird nest during an observation. What should you do?', 'Durante un’osservazione trovi un nido. Che cosa dovresti fare?', [['Keep your distance and do not disturb it', 'Mantenere le distanze e non disturbarlo'], ['Touch the eggs', 'Toccare le uova'], ['Move the nest', 'Spostare il nido']], ['Disturbing nests can harm wildlife; observe from a respectful distance.', 'Disturbare i nidi può danneggiare gli animali: osserva a distanza e con rispetto.']),
      question('A footprint is found near a pond. What is it?', 'Vicino a uno stagno viene trovata un’impronta. Che cos’è?', [['A clue that needs more evidence', 'Un indizio che richiede altre prove'], ['Certain proof of one exact animal', 'La prova certa di un animale preciso'], ['A plant', 'Una pianta']], ['One clue may have several explanations, so scientists seek more evidence.', 'Un indizio può avere diverse spiegazioni: per questo le scienziate cercano altre prove.']),
      question('Which action is most responsible around wild animals?', 'Quale comportamento è più responsabile vicino agli animali selvatici?', [['Observe quietly without feeding or handling them', 'Osservare in silenzio senza nutrirli né toccarli'], ['Feed them human snacks', 'Dare loro snack per persone'], ['Take them home', 'Portarli a casa']], ['Wild animals should be observed without feeding, handling or relocating them.', 'Gli animali selvatici vanno osservati senza nutrirli, toccarli o spostarli.'])
    ]

  }),
  makeMission({
    id: 'g5x-science-fair-capstone',
    sec: '5',
    pages: '101–120',
    hue: 265,
    title: ['Science Fair: One Big Question', 'Fiera delle scienze: una grande domanda'],
    topic: ['Plan a small science showcase using ideas from the whole year', 'Progetta una piccola mostra scientifica usando ciò che hai imparato durante l’anno'],
    demon: ['The Confusion Cloud', 'La Nuvola della Confusione'],
    tech: ['Master Explorer Form · Fifth Technique: Share What You Discover', 'Stile dell’Esploratrice · Quinta Tecnica: Condividi ciò che scopri'],
    lessons: [
      [
        '<p>🎪 Imagine your class is preparing a science fair. Choose one question you are curious about. You could investigate what plants need, how shadows change, how a simple lever helps lift an object, or how the body uses different organs to work together.</p><p>Pick a question that can be explored safely with materials approved by your teacher.</p>',
        '<p>🎪 Immagina che la tua classe stia preparando una fiera delle scienze. Scegli una domanda che ti incuriosisce. Puoi esplorare di che cosa hanno bisogno le piante, come cambiano le ombre, come una semplice leva aiuta a sollevare un oggetto o come gli organi collaborano nel corpo.</p><p>Scegli una domanda che si possa esplorare in sicurezza, usando materiali approvati dall’insegnante.</p>'
      ],
      [
        '<p>🧠 Make a simple plan: <b>Question</b> → <b>Prediction</b> → <b>What we will do</b> → <b>What we will observe</b> → <b>What we found out</b>. Change one factor at a time when possible, keep other conditions similar and record what really happens—even if the result is different from your prediction.</p><p>Use a table, labelled drawing or model to make your evidence easy to understand.</p>',
        '<p>🧠 Prepara un piano semplice: <b>Domanda</b> → <b>Previsione</b> → <b>Che cosa faremo</b> → <b>Che cosa osserveremo</b> → <b>Che cosa abbiamo scoperto</b>. Quando è possibile, cambia un solo fattore alla volta, mantieni simili le altre condizioni e annota ciò che accade davvero, anche se il risultato è diverso dalla previsione.</p><p>Usa una tabella, un disegno con etichette o un modello per rendere chiare le prove.</p>'
      ],
      [
        '<p>🤝 Prepare a short presentation with your team. Everyone can contribute: asking questions, drawing, recording observations or explaining the result. Listen to different ideas and give credit to people who helped.</p><p>Never invent results or claim that one test proves everything. Explain what your evidence shows, what it does not show and what you would investigate next. Follow adult instructions and do not use electricity, heat, chemicals, sharp tools or outdoor observations without supervision.</p>',
        '<p>🤝 Prepara una breve presentazione con il tuo gruppo. Tutti possono contribuire: facendo domande, disegnando, registrando osservazioni o spiegando i risultati. Ascolta idee diverse e riconosci il contributo di chi ti ha aiutato.</p><p>Non inventare risultati e non dire che una sola prova dimostra tutto. Spiega che cosa mostrano le tue prove, che cosa non dimostrano e che cosa vorresti approfondire. Segui le indicazioni degli adulti e non usare elettricità, calore, sostanze chimiche o strumenti appuntiti, né fare osservazioni all’aperto senza supervisione.</p>'
      ]
    ],
    quiz: [
      question('What should a science fair project begin with?', 'Con che cosa dovrebbe iniziare un progetto per la fiera delle scienze?', [['A clear question', 'Una domanda chiara'], ['A result chosen in advance', 'Un risultato scelto in anticipo'], ['A poster with no investigation', 'Un cartellone senza indagine']], ['A clear question helps you plan what to investigate and observe.', 'Una domanda chiara ti aiuta a pianificare che cosa esplorare e osservare.']),
      question('Your result is different from your prediction. What should you do?', 'Il risultato è diverso dalla tua previsione. Che cosa dovresti fare?', [['Record the real result honestly', 'Registrare con sincerità il risultato reale'], ['Change the result to match your prediction', 'Cambiare il risultato per farlo coincidere con la previsione'], ['Hide the observation', 'Nascondere l’osservazione']], ['Scientists report what they observe, even when it is unexpected.', 'Le scienziate riportano ciò che osservano, anche quando è inaspettato.']),
      question('What makes evidence easier for visitors to understand?', 'Che cosa rende le prove più facili da capire per i visitatori?', [['A labelled drawing or clear table', 'Un disegno con etichette o una tabella chiara'], ['A list of unexplained numbers', 'Un elenco di numeri senza spiegazione'], ['A guess without observations', 'Un’ipotesi senza osservazioni']], ['Clear labels and organised records help others understand your findings.', 'Etichette chiare e dati organizzati aiutano gli altri a capire i risultati.']),
      question('How should a team prepare its presentation?', 'Come dovrebbe preparare la presentazione un gruppo?', [['Share tasks and listen respectfully', 'Dividere i compiti e ascoltarsi con rispetto'], ['Let one person do everything', 'Lasciare che una sola persona faccia tutto'], ['Ignore questions from visitors', 'Ignorare le domande dei visitatori']], ['Teamwork includes shared contributions, listening and respectful answers.', 'La collaborazione comprende contributi condivisi, ascolto e risposte rispettose.'])
    ]
  }),

  makeMission({
    id: 'g5x-stem-paper-bridge',
    sec: '6',
    pages: '101–120',
    hue: 28,
    title: ['STEM: Build a Paper Bridge', 'STEM: Costruisci un ponte di carta'],
    topic: ['Explore how shapes and materials help a structure carry a load', 'Scopri come forme e materiali aiutano una struttura a sostenere un peso'],
    demon: ['The Wobbly Span', 'La Campata Traballante'],
    tech: ['Engineering Form · Sixth Technique: Design, Test, Improve', 'Stile dell’Ingegneria · Sesta Tecnica: Progetta, prova, migliora'],
    lessons: [
      [
        '<p>🌉 Can a sheet of paper become a bridge? Place two sturdy books a short distance apart and ask an adult to help you make a small bridge between them. First lay one sheet flat. Add light counters one at a time near the middle and count how many it holds before bending.</p><p>Use only light classroom counters, keep the gap small and stop if the bridge slips. Never stand on the bridge or use heavy objects.</p>',
        '<p>🌉 Un foglio di carta può diventare un ponte? Metti due libri robusti a poca distanza e chiedi a un adulto di aiutarti a costruire un piccolo ponte. Per prima cosa appoggia un foglio in piano. Aggiungi uno alla volta piccoli gettoni leggeri al centro e conta quanti ne sostiene prima di piegarsi.</p><p>Usa solo gettoni leggeri, mantieni piccola la distanza e fermati se il ponte scivola. Non salire mai sul ponte e non usare oggetti pesanti.</p>'
      ],
      [
        '<p>📐 Now try a different shape: fold the same kind of paper into a gentle accordion or a wide U-shape. Keep the distance between the books, paper size and counters the same. Test one counter at a time and record the result in a table: <b>design</b> | <b>number held</b> | <b>what happened</b>.</p><p>Changing one feature while keeping the others the same makes the comparison fair. The folds can help spread the load and make the paper harder to bend.</p>',
        '<p>📐 Ora prova una forma diversa: piega un foglio dello stesso tipo a fisarmonica oppure a forma di U larga. Mantieni uguali la distanza tra i libri, la dimensione della carta e i gettoni. Prova un gettone alla volta e registra il risultato in una tabella: <b>modello</b> | <b>numero sostenuto</b> | <b>che cosa è successo</b>.</p><p>Cambiare una sola caratteristica e mantenere uguali le altre rende corretto il confronto. Le pieghe possono distribuire il carico e rendere la carta più difficile da piegare.</p>'
      ],
      [
        '<p>🔧 Engineers use a cycle: <b>Ask → Imagine → Plan → Build → Test → Improve</b>. Draw your strongest design and explain what you changed. Repeat a test if it is safe, and record every result—including surprising ones.</p><p>Remember: this small classroom model does not prove that a real bridge is safe. Real bridges need careful calculations, suitable materials and expert testing.</p>',
        '<p>🔧 Le ingegnere seguono un percorso: <b>Chiedi → Immagina → Progetta → Costruisci → Prova → Migliora</b>. Disegna il modello più resistente e spiega che cosa hai cambiato. Ripeti una prova se è sicuro e registra ogni risultato, anche quelli sorprendenti.</p><p>Ricorda: questo piccolo modello scolastico non dimostra che un vero ponte sia sicuro. I ponti reali richiedono calcoli accurati, materiali adatti e verifiche di esperti.</p>'
      ]
    ],
    quiz: [
      question('What should stay the same when comparing two paper bridge designs fairly?', 'Che cosa deve rimanere uguale per confrontare correttamente due ponti di carta?', [['The gap and the type of paper', 'La distanza e il tipo di carta'], ['Every part of the design', 'Ogni parte del modello'], ['The result you hope to get', 'Il risultato che speri di ottenere']], ['Keep the test conditions the same and change one design feature at a time.', 'Mantieni uguali le condizioni della prova e cambia una sola caratteristica del modello alla volta.']),
      question('Why can folded paper support more counters than flat paper?', 'Perché la carta piegata può sostenere più gettoni della carta distesa?', [['Its shape can make it harder to bend', 'La sua forma può renderla più difficile da piegare'], ['It becomes a different material', 'Diventa un materiale diverso'], ['Gravity stops acting on it', 'La gravità smette di agire su di essa']], ['Folds change the shape and can help the paper resist bending under a load.', 'Le pieghe cambiano la forma e possono aiutare la carta a resistere alla flessione sotto un carico.']),
      question('What is the best way to record the test?', 'Qual è il modo migliore per registrare la prova?', [['Write each design and its observed result in a table', 'Annotare ogni modello e il risultato osservato in una tabella'], ['Record only the best result', 'Registrare solo il risultato migliore'], ['Guess without testing', 'Indovinare senza fare prove']], ['A table makes it easier to compare designs and keeps the evidence honest.', 'Una tabella facilita il confronto tra i modelli e permette di registrare le prove con sincerità.']),
      question('What does the engineering cycle encourage you to do?', 'Che cosa ti invita a fare il percorso dell’ingegneria?', [['Test a design and improve it using what you learn', 'Provare un modello e migliorarlo usando ciò che impari'], ['Keep the first design even if it fails', 'Mantenere il primo modello anche se non funziona'], ['Change many things without recording them', 'Cambiare molte cose senza registrarle']], ['Engineers learn from tests and use evidence to improve a design.', 'Le ingegnere imparano dalle prove e usano i risultati per migliorare un progetto.'])
    ]
  })
];