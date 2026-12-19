(() => {
  window.SmartRosaryHowtoI18n.registerLanguage("it", {
    common: {
      navigationLabel: "Navigazione del tutorial",
      progressLabel: "Avanzamento del tutorial",
      language: "Lingua",
      previous: "Indietro",
      next: "Avanti",
      stepCounter: "Passo {current} di {total}",
    },
    tutorials: {
      onoff: {
        rotation: {
          title: "Rotazione automatica di 180°",
          body: "Riaccendi il rosario. Imposta l’orientamento su «Auto» e ruota il dispositivo di 180°. Quando lo tieni fermo, l’immagine torna dritta. Il formato verticale o orizzontale rimane invariato.",
        },
        documentTitle: "Smart Rosary Howto: accensione e spegnimento",
        panelTitle: "Accensione e spegnimento",
        panelBody: "Procedi con Avanti o Indietro. La scheda indica il pulsante da premere in questo flusso.",
        steps: [
          {
            title: "Premi brevemente una volta",
            body: "Premi brevemente una volta il pulsante del dispositivo. SmartRosary si accende.",
            off: true,
            pressed: true,
          },
          {
            title: "Il simbolo di Maria",
            body: "Per due secondi, sullo sfondo di un paesaggio appaiono il simbolo di Maria in un cerchio dorato, la scritta Smart Rosary e la versione del firmware. Poi appare lo sfondo di preghiera scelto. Quello predefinito è Fatima.",
            booting: true,
          },
          {
            title: "La schermata Rosario è attiva",
            body: "La schermata Rosario è attiva e pronta all'uso.",
            on: true,
          },
          {
            title: "Premi per 3 secondi per spegnere",
            body: "Tieni premuto il pulsante del dispositivo per 3 secondi per spegnere SmartRosary.",
            on: true,
            pressed: true,
          },
          {
            title: "SmartRosary è spento",
            body: "Lo schermo è spento. SmartRosary è completamente spento.",
            off: true,
          },
        ],
      },
      charging: {
        documentTitle: "Smart Rosary Howto: ricarica",
        panelTitle: "Ricarica",
        panelBody: "Carica il dispositivo con un cavo USB-C. Si accende automaticamente quando viene collegato.",
        steps: [
          {
            title: "Inserisci il cavo di ricarica",
            body: "Collega il cavo USB-C al lato sinistro del dispositivo.",
            off: true,
            plugged: false,
          },
          {
            title: "L'indicatore batteria mostra la ricarica",
            body: "Quando colleghi il cavo, la schermata iniziale appare per due secondi. Poi l’icona animata della batteria indica la ricarica.",
            booting: true,
            plugged: true,
          },
          {
            title: "La ricarica appare sull'icona batteria",
            body: "L'icona della batteria mostra un'animazione di ricarica mentre il cavo è collegato.",
            on: true,
            plugged: true,
            charging: true,
          },
          {
            title: "Scollegando il cavo il rosario si spegne",
            body: "Quando scolleghi il cavo, il dispositivo si spegne.",
            off: true,
            plugged: false,
          },
        ],
      },
      praying: {
        documentTitle: "Smart Rosary Howto: pregare",
        panelTitle: "Pregare",
        panelBody: "Parti dalla schermata Rosario, scorri a destra per scegliere un mistero, torna indietro e premi il pulsante del dispositivo per avanzare grano dopo grano.",
        steps: [
          {
            title: "Parti dalla schermata Rosario",
            body: "La schermata Rosario mostra i grani, l'ora e la batteria. Nessuna serie di misteri è ancora selezionata.",
            view: "rosary",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Scorri a destra verso Misteri",
            body: "Scorri a destra dalla schermata Rosario per aprire il selettore dei Misteri. La selezione corrente è -.",
            view: "mysteries",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Seleziona un mistero",
            body: "Seleziona la serie di misteri che vuoi pregare. Qui i Misteri gaudiosi sono scelti come esempio.",
            view: "mysteries",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Torna al Rosario",
            body: "Scorri indietro verso Rosario. I Misteri gaudiosi sono selezionati, ma nessun grano è ancora attivo.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Premi per il primo grano rosso",
            body: "Premi il pulsante del dispositivo per selezionare il primo grano rosso. Questo avvia l'avanzamento dei grani.",
            view: "rosary",
            bead: 1,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Raggiungi il primo grano del mistero",
            body: "Continua a premere fino al primo grano rosso del primo mistero gaudioso. La schermata Rosario mostra i Misteri gaudiosi, il titolo della parte I e il testo scorrevole del primo mistero.",
            view: "rosary",
            bead: 5,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Prosegui nel primo mistero",
            body: "Continua con i grani blu del primo mistero. I grani piccoli confermano ogni avanzamento con una breve vibrazione.",
            view: "rosary",
            bead: 10,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Inizia il secondo mistero",
            body: "Avanza al primo grano rosso del secondo mistero gaudioso. La schermata Rosario passa alla parte II e al testo del secondo mistero.",
            view: "rosary",
            bead: 16,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Raggiungi l'ultimo grano blu",
            body: "Continua per tutto il mistero gaudioso fino all'ultimo grano blu del quinto mistero. La schermata Rosario mostra la parte V e il testo scorrevole del quinto mistero.",
            view: "rosary",
            bead: 59,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Mistero completato",
            body: "Premi ancora una volta. Il rosario si azzera dopo l'ultimo grano grande, la vibrazione più lunga conferma la fine e il mistero gaudioso è completato.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
            pressed: true,
          },
          {
            "title": "Coroncina della Pace",
            "body": "Seleziona la Coroncina della Pace nell’elenco dei Misteri. Ha 22 grani: il Credo e sette gruppi di tre preghiere.",
            "view": "mysteries",
            "bead": 0,
            "mysterySet": 6,
            "pressed": false
          },
          {
            "title": "Credo",
            "body": "Torna alla schermata di preghiera e premi il pulsante. Recita il Credo sul primo grano rosso.",
            "view": "rosary",
            "bead": 1,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Gruppo I–VII",
            "body": "In ogni gruppo recita Padre nostro, Ave Maria e Gloria al Padre. I gruppi 1–3 sono per la vittoria di Maria; i gruppi 4–6 per la sconfitta di Satana.",
            "view": "rosary",
            "bead": 2,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Gloria al Padre",
            "body": "Il gruppo 7 è per il trionfo del Cuore Immacolato di Maria. Al grano 22 recita il Gloria al Padre, poi «Regina della Pace, prega per noi».",
            "view": "rosary",
            "bead": 22,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Coroncina della Pace completata",
            "body": "Premi ancora una volta per terminare. I grani si azzerano; la Coroncina della Pace viene registrata separatamente nelle statistiche e appare in bianco nella cronologia.",
            "view": "rosary",
            "bead": 0,
            "mysterySet": 6,
            "pressed": true
          },
        ],
      },
      nav: {
        documentTitle: "Smart Rosary Howto: navigazione",
        panelTitle: "Navigazione",
        panelBody: "Tocca il dispositivo e scorri verso una posizione indicata nella mappa di navigazione a croce.",
        miniNavLabel: "Mappa di navigazione a croce",
        optionalNote: "(opzionale se installato e abilitato)",
        legendHint: "La legenda conta separatamente ogni gruppo di misteri. Ogni cinque decine completate il numero aumenta di uno. Ogni puntino a destra indica una decina in più recitata per intero. Ad esempio, 1 con due puntini significa sette decine. A dieci decine vedrai 2 senza puntini.",
        historyHint: "Scorri a sinistra per andare più indietro nel passato, a destra per tornare verso il presente. Cambia periodo tra giorno, settimana, mese e anno.",
        historySwipeHint: "Scorri a sinistra per la cronologia più vecchia, a destra verso il presente.",
        touchHint: "Tocca il dispositivo e scorri nella direzione desiderata.",
        intentionPlaceholder: "L'intenzione apparirebbe qui se configurata.",
        intentionSubtitle: "Giugno 2026",
        intentionItems: ["Maggio 2026", "Giugno 2026", "Personale"],
        points: {
          wallpaper: {
            short: "Sfondo",
            title: "Cambia sfondo",
            body: "Scorri verso il basso dalla schermata Rosario. SmartRosary resta sulla schermata di preghiera e sfuma verso la prossima immagine salvata.",
          },
          mystery: {
            short: "Mistero",
            title: "Seleziona un singolo Mistero",
            body: "La schermata all'estrema sinistra seleziona il numero del mistero. Usala quando vuoi iniziare il rosario da una decina specifica invece che dall'inizio.",
          },
          mysteries: {
            short: "Misteri",
            title: "Seleziona una serie di Misteri",
            body: "Scegli qui la serie di misteri, per esempio gaudiosi, luminosi, dolorosi o gloriosi. Da qui, scorrendo verso il basso si apre il ramo delle statistiche. È disponibile anche la Coroncina della Pace, con 22 grani.",
          },
          rosary: {
            short: "Rosario",
            title: "Schermata Rosario",
            body: "Questa è la schermata centrale di preghiera. Da qui raggiungi Misteri a sinistra, Intenzioni a destra, Impostazioni sotto e l'azione sfondo sopra. È disponibile anche la Coroncina della Pace, con 22 grani.",
          },
          intentions: {
            short: "Intenzione",
            title: "Visualizza intenzione corrente",
            body: "Se le intenzioni sono configurate, appaiono qui. Puoi vedere direttamente sul dispositivo l'intenzione di preghiera selezionata.",
          },
          statsHistory: {
            short: "Cronologia",
            title: "Cronologia",
            body: "Questo riquadro mostra la cronologia della preghiera per il periodo selezionato. La settimana inizia la domenica e l'intervallo date mostra l'ultimo giorno incluso. Il bianco indica la Coroncina della Pace, separata dalla Coroncina della Divina Misericordia.",
          },
          intentionsList: {
            short: "Intenzioni",
            title: "Scegli un'Intenzione",
            body: "Usa questo elenco per passare tra le intenzioni di preghiera disponibili. L'elemento selezionato viene poi mostrato nella schermata Intenzione. Nel prossimo firmware, un separatore indica il numero di intenzioni a ogni giro. Non è selezionabile.",
          },
          statsDurations: {
            short: "Tempi",
            title: "Statistiche: durate",
            body: "Questo riquadro statistico mostra i tempi medi tipici, inclusi grano, decina, rosario e coroncina.",
          },
          statsTotals: {
            short: "Totali",
            title: "Statistiche: tempo totale",
            body: "Questo riquadro mostra il tempo di preghiera accumulato. Aiuta a vedere quanto tempo è stato dedicato complessivamente alla preghiera.",
          },
          statsSets: {
            short: "Gruppi",
            title: "Statistiche: serie di Misteri",
            body: "Il grafico mostra quante volte è stata pregata ogni serie di misteri, rendendo facile leggere la distribuzione della tua pratica di preghiera. Il bianco indica la Coroncina della Pace, separata dalla Coroncina della Divina Misericordia.",
          },
          statsParts: {
            short: "Parti",
            title: "Statistiche: parti I-V",
            body: "Le barre mostrano come le parti pregate da I a V sono distribuite nelle serie di misteri.",
          },
          settings1: {
            short: "Impost. 1",
            title: "Impostazioni 1/8: avvio",
            body: "Scegli se il rosario parte con il mistero selezionato o riprende dall'ultimo stato salvato.",
          },
          settings2: {
            short: "Impost. 2",
            title: "Impostazioni 2/8: aptica",
            body: "Abilita o disabilita il feedback aptico. Conferma le interazioni con una breve vibrazione.",
          },
          settings6: {
            short: "Impost. 3",
            title: "Impostazioni 3/8: spegnimento automatico",
            body: "Dalla versione 1.80 lo spegnimento automatico è impostato su «Mai» alla prima configurazione. Puoi scegliere 1, 3, 5 o 10 minuti. Gli aggiornamenti mantengono il tempo salvato.",
          },
          settingsUsb: {
            short: "USB",
            title: "Impostazioni 4/8 · Spegni quando scolleghi il cavo USB",
            body: "Di norma il rosario si spegne quando scolleghi il cavo USB. Per continuare a batteria, disattiva questa opzione nella pagina dopo il timer di spegnimento o nelle impostazioni del pannello. La scelta viene salvata. Il timer resta indipendente.",
          },
          settings3: {
            short: "Impost. 6",
            title: "Impostazioni 6/8: luminosità schermo",
            body: "Regola la luminosità del display. Abbassala per una maggiore autonomia o aumentala in ambienti più luminosi.",
          },
          datetime: {
            short: "Impost. 5",
            title: "Impostazioni 5/8: data e ora",
            body: "Visualizza data e ora correnti. I rulli mostrano l'orologio sincronizzato dal browser usato dal mockup.",
          },
          settings4: {
            short: "Impost. 7",
            title: "Impostazioni 7/8: luminosità sfondo",
            body: "Imposta quanto lo sfondo è visibile dietro la schermata Rosario.",
          },
          settings5: {
            short: "Impost. 8",
            title: "Impostazioni 8/8: orientamento",
            body: "Ruota l'orientamento del display in modo che lo schermo corrisponda a come il dispositivo viene indossato o tenuto.",
          },
          settings7: {
            short: "Info disp.",
            title: "Info dispositivo",
            body: "L'ultima pagina delle impostazioni mostra ID dispositivo, versioni firmware e lingua, e il codice QR del sito SmartRosary.",
          },
        },
        wallpaper: {
          short: "Sfondo",
          title: "Cambia sfondo",
          body: "Scorri verso il basso sulla schermata Rosario per mostrare lo sfondo successivo.",
        },
        settings: {
          short: "Impostazioni",
          title: "Apri Impostazioni",
          body: "Scorri verso l'alto sulla schermata Rosario per aprire Impostazioni.",
          screenBody: "Seleziona un'impostazione",
        },
        deviceInfo: {
          short: "Info disp.",
          title: "Info dispositivo",
          body: "Mostra ID dispositivo, versioni firmware e lingua, e un codice QR che collega al sito SmartRosary.",
          qrLabel: "Codice QR collegato al sito SmartRosary: https://drlechk.github.io/smartrosary/",
        },
        steps: [
          {
            short: "Mistero",
            title: "Seleziona Mistero",
            body: "Scegli il numero del mistero usato per il rosario.",
          },
          {
            short: "Misteri",
            title: "Seleziona Misteri",
            body: "Scegli la serie di misteri.",
          },
          {
            short: "Rosario",
            title: "Rosario - posizione iniziale",
            body: "La schermata centrale di preghiera e punto di partenza per la navigazione.",
          },
          {
            short: "Intenzione",
            title: "Visualizza Intenzione",
            body: "Mostra l'intenzione di preghiera attualmente selezionata.",
          },
          {
            short: "Intenzioni",
            title: "Seleziona Intenzioni",
            body: "Scegli un'intenzione di preghiera disponibile.",
          },
        ],
      },
    },
  });
})();
