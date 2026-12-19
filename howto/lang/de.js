(() => {
  window.SmartRosaryHowtoI18n.registerLanguage("de", {
    common: {
      navigationLabel: "Tutorial-Navigation",
      progressLabel: "Tutorial-Fortschritt",
      language: "Sprache",
      previous: "Zurück",
      next: "Weiter",
      stepCounter: "Schritt {current} von {total}",
    },
    tutorials: {
      onoff: {
        rotation: {
          title: "Automatisch um 180° drehen",
          body: "Schalte den Rosenkranz wieder ein. Stelle die Ausrichtung auf „Auto“ und drehe das Gerät um 180°. Sobald du es ruhig hältst, richtet sich die Anzeige wieder auf. Hochformat bleibt Hochformat, Querformat bleibt Querformat.",
        },
        documentTitle: "Smart Rosary Howto: Ein- und Ausschalten",
        panelTitle: "Ein- und Ausschalten",
        panelBody: "Wähle jeden Schritt mit Weiter oder Zurück an. Die Karte zeigt auf den Knopf, den der Benutzer in diesem Ablauf betätigt.",
        steps: [
          {
            title: "Einmal kurz drücken",
            body: "Drücke den Geräteknopf einmal kurz. SmartRosary wird eingeschaltet.",
            off: true,
            pressed: true,
          },
          {
            title: "Marien-Logo beim Start",
            body: "Zwei Sekunden lang siehst du vor einer Landschaft das Marien-Logo im goldenen Ring, den Schriftzug Smart Rosary und die Firmware-Version. Danach siehst du dein Gebetsbild. Ab Werk ist Fátima eingestellt.",
            booting: true,
          },
          {
            title: "Rosenkranz-Bildschirm ist aktiv",
            body: "Der Rosenkranz-Bildschirm ist aktiv und kann benutzt werden.",
            on: true,
          },
          {
            title: "3 Sekunden zum Ausschalten drücken",
            body: "Halte den Geräteknopf 3 Sekunden gedrückt, um SmartRosary auszuschalten.",
            on: true,
            pressed: true,
          },
          {
            title: "SmartRosary ist ausgeschaltet",
            body: "Der Bildschirm ist aus. SmartRosary ist vollständig ausgeschaltet.",
            off: true,
          },
        ],
      },
      charging: {
        documentTitle: "Smart Rosary Howto: Laden",
        panelTitle: "Laden",
        panelBody: "Laden Sie das Gerät mit einem USB-C-Kabel auf. Es schaltet sich automatisch ein, wenn es angeschlossen wird.",
        steps: [
          {
            title: "Ladekabel einstecken",
            body: "Stecken Sie das USB-C-Kabel in die linke Seite des Geräts.",
            off: true,
            plugged: false,
          },
          {
            title: "Akkuanzeige zeigt den Ladevorgang",
            body: "Beim Anschließen erscheint zwei Sekunden lang der Startbildschirm. Danach zeigt das animierte Batteriesymbol den Ladevorgang.",
            booting: true,
            plugged: true,
          },
          {
            title: "Ladevorgang wird auf dem Batteriesymbol angezeigt",
            body: "Das Batteriesymbol zeigt eine Ladeanimation, während es angeschlossen ist.",
            on: true,
            plugged: true,
            charging: true,
          },
          {
            title: "Abstecken schaltet den Rosenkranz automatisch aus",
            body: "Wenn Sie das Kabel abziehen, schaltet sich das Gerät aus.",
            off: true,
            plugged: false,
          },
        ],
      },
      praying: {
        documentTitle: "Smart Rosary Howto: Beten",
        panelTitle: "Beten",
        panelBody: "Starte auf dem Rosenkranz-Bildschirm, wische nach rechts zur Geheimnisauswahl, wische zurück und drücke dann den Geräteknopf Perle für Perle.",
        steps: [
          {
            title: "Auf dem Rosenkranz-Bildschirm starten",
            body: "Der Rosenkranz-Bildschirm zeigt Perlen, Uhrzeit und Batterie. Es ist noch keine Geheimnisgruppe ausgewählt.",
            view: "rosary",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Nach rechts zu den Geheimnissen wischen",
            body: "Wische vom Rosenkranz-Bildschirm nach rechts, um die Geheimnisse-Rolle zu öffnen. Die aktuelle Auswahl ist -.",
            view: "mysteries",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Ein Geheimnis auswählen",
            body: "Wähle die Geheimnisgruppe, die du beten möchtest. Die freudenreichen Geheimnisse sind hier als Beispiel ausgewählt.",
            view: "mysteries",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Zurück zum Rosenkranz wischen",
            body: "Wische zurück zum Rosenkranz. Die freudenreichen Geheimnisse sind ausgewählt, aber noch keine Perle ist aktiv.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Die erste rote Perle auswählen",
            body: "Drücke den Geräteknopf, um die erste rote Perle auszuwählen. Damit beginnt der Perlenfortschritt.",
            view: "rosary",
            bead: 1,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Die erste Geheimnisperle erreichen",
            body: "Drücke weiter bis zur ersten roten Perle des ersten freudenreichen Geheimnisses. Der Rosenkranz-Bildschirm zeigt die freudenreichen Geheimnisse, den Teil-Titel I und den scrollenden Text des ersten Geheimnisses.",
            view: "rosary",
            bead: 5,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Durch das erste Geheimnis gehen",
            body: "Gehe mit den blauen Perlen des ersten Geheimnisses weiter. Kleine Perlen bestätigen jeden Schritt mit einer kurzen Vibration.",
            view: "rosary",
            bead: 10,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Das zweite Geheimnis beginnen",
            body: "Gehe bis zur ersten roten Perle des zweiten freudenreichen Geheimnisses. Der Rosenkranz-Bildschirm wechselt zu Teil II und zum Text des zweiten Geheimnisses.",
            view: "rosary",
            bead: 16,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Die letzte blaue Perle erreichen",
            body: "Gehe durch die ganzen freudenreichen Geheimnisse bis zur letzten blauen Perle des fünften Geheimnisses. Der Rosenkranz-Bildschirm zeigt Teil V und den scrollenden Text des fünften Geheimnisses.",
            view: "rosary",
            bead: 59,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Geheimnis abgeschlossen",
            body: "Drücke noch einmal. Der Rosenkranz setzt nach der letzten großen Perle zurück, die längere Vibration bestätigt das Ende, und die freudenreichen Geheimnisse sind abgeschlossen.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
            pressed: true,
          },
          {
            "title": "Friedenskrone",
            "body": "Wähle die Friedenskrone in der Liste der Geheimnisse. Sie hat 22 Perlen: das Glaubensbekenntnis und sieben Gruppen mit je drei Gebeten.",
            "view": "mysteries",
            "bead": 0,
            "mysterySet": 6,
            "pressed": false
          },
          {
            "title": "Glaubensbekenntnis",
            "body": "Kehre zum Gebetsbildschirm zurück und drücke die Taste. Bete an der ersten roten Perle das Glaubensbekenntnis.",
            "view": "rosary",
            "bead": 1,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Gruppe I–VII",
            "body": "Bete in jeder Gruppe Vaterunser, Gegrüßet seist du, Maria und Ehre sei dem Vater. Die Gruppen 1–3 sind für den Sieg Mariens, die Gruppen 4–6 für die Niederlage Satans.",
            "view": "rosary",
            "bead": 2,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Ehre sei dem Vater",
            "body": "Gruppe 7 ist für den Triumph des Unbefleckten Herzens Mariens. Bete an Perle 22 Ehre sei dem Vater und danach „Königin des Friedens, bitte für uns.“",
            "view": "rosary",
            "bead": 22,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Friedenskrone abgeschlossen",
            "body": "Drücke noch einmal zum Abschluss. Die Perlen werden zurückgesetzt; die Friedenskrone wird in der Statistik separat und im Verlauf weiß angezeigt.",
            "view": "rosary",
            "bead": 0,
            "mysterySet": 6,
            "pressed": true
          },
        ],
      },
      nav: {
        documentTitle: "Smart Rosary Howto: Navigation",
        panelTitle: "Navigation",
        panelBody: "Berühre das Gerät und wische in Richtung einer Position auf der kreuzförmigen Navigationskarte.",
        miniNavLabel: "Kreuzförmige Navigationskarte",
        optionalNote: "(optional, wenn installiert und aktiviert)",
        legendHint: "Die Legende zählt jede Geheimnisgruppe für sich. Je fünf vollständig gebetete Gesätze erhöhen die Zahl um eins. Jeder kleine Punkt rechts daneben steht für ein weiteres abgeschlossenes Gesätz. Eine 1 mit zwei Punkten bedeutet also sieben Gesätze. Bei zehn Gesätzen siehst du eine 2 ohne Punkte.",
        historyHint: "Nach links geht es weiter in die Vergangenheit, nach rechts zurück bis heute. Den Zeitraum kannst du zwischen Tag, Woche, Monat und Jahr wechseln.",
        historySwipeHint: "Links weiter zurück, rechts zurück bis heute.",
        touchHint: "Gerät berühren und in die gewünschte Richtung wischen.",
        intentionPlaceholder: "Das Gebetsanliegen würde an dieser Stelle erscheinen, falls konfiguriert.",
        intentionSubtitle: "Juni 2026",
        intentionItems: ["Mai 2026", "Juni 2026", "Persönlich"],
        points: {
          wallpaper: {
            short: "Hintergrund",
            title: "Hintergrundbild wechseln",
            body: "Wische auf dem Rosenkranz-Bildschirm nach unten. SmartRosary bleibt im Gebetsbildschirm und blendet das nächste gespeicherte Hintergrundbild ein.",
          },
          mystery: {
            short: "Geheimnis",
            title: "Einzelnes Geheimnis wählen",
            body: "Ganz links wählst du die Nummer des Geheimnisses. Das ist praktisch, wenn du den Rosenkranz nicht bei der ersten Dekade beginnen möchtest.",
          },
          mysteries: {
            short: "Geheimnisse",
            title: "Geheimnisgruppe wählen",
            body: "Hier wählst du die Gruppe der Geheimnisse, zum Beispiel freudenreich, lichtreich, schmerzhaft oder glorreich. Von diesem Punkt führt der Weg nach unten zu den Statistiken. Auch die Friedenskrone mit 22 Perlen ist verfügbar.",
          },
          rosary: {
            short: "Rosenkranz",
            title: "Rosenkranz-Bildschirm",
            body: "Dies ist der zentrale Gebetsbildschirm. Von hier erreichst du links die Geheimnisauswahl, rechts die Gebetsanliegen, nach unten die Einstellungen und nach oben das Hintergrundbild. Auch die Friedenskrone mit 22 Perlen ist verfügbar.",
          },
          intentions: {
            short: "Anliegen",
            title: "Aktuelles Gebetsanliegen ansehen",
            body: "Wenn Gebetsanliegen konfiguriert sind, erscheinen sie hier. So siehst du das aktuell ausgewählte Gebetsanliegen direkt auf dem Gerät.",
          },
          statsHistory: {
            short: "Verlauf",
            title: "Verlauf",
            body: "Diese Kachel zeigt deinen Gebetsverlauf für den ausgewählten Zeitraum. Die Wochenansicht beginnt am Sonntag und der Datumsbereich zeigt den eingeschlossenen letzten Tag der Woche. Weiß kennzeichnet die Friedenskrone, getrennt vom Barmherzigkeitsrosenkranz.",
          },
          intentionsList: {
            short: "Anliegen",
            title: "Gebetsanliegen auswählen",
            body: "In dieser Liste wechselst du zwischen verfügbaren Gebetsanliegen. Das ausgewählte Gebetsanliegen wird anschließend auf dem Anliegen-Bildschirm angezeigt. In der nächsten Firmware zeigt eine Trennzeile vor jedem neuen Durchlauf die Anzahl der Anliegen. Beim Auswählen wird sie übersprungen.",
          },
          statsDurations: {
            short: "Zeiten",
            title: "Statistiken: Zeiten",
            body: "Diese Statistik zeigt typische Durchschnittszeiten, etwa pro Perle, Dekade, Rosenkranz und Koronka.",
          },
          statsTotals: {
            short: "Summen",
            title: "Statistiken: Gesamtzeiten",
            body: "Hier siehst du aufsummierte Gebetszeiten. Die Werte helfen einzuschätzen, wie viel Zeit insgesamt im Gebet verbracht wurde.",
          },
          statsSets: {
            short: "Gruppen",
            title: "Statistiken: Geheimnisgruppen",
            body: "Das Diagramm zeigt, welche Geheimnisgruppen wie oft gebetet wurden. So erkennst du schnell die Verteilung deiner Gebetspraxis. Weiß kennzeichnet die Friedenskrone, getrennt vom Barmherzigkeitsrosenkranz.",
          },
          statsParts: {
            short: "Teile",
            title: "Statistiken: Teile I-V",
            body: "Die Balken zeigen, wie sich die gebeteten Teile I bis V innerhalb der Geheimnisgruppen verteilen.",
          },
          settings1: {
            short: "Einst. 1",
            title: "Einstellungen 1/8: Startverhalten",
            body: "Wähle, ob der Rosenkranz mit dem gewählten Geheimnis startet oder den letzten gespeicherten Zustand fortsetzt.",
          },
          settings2: {
            short: "Einst. 2",
            title: "Einstellungen 2/8: Haptik",
            body: "Hier aktivierst oder deaktivierst du die haptische Rückmeldung. Sie bestätigt Eingaben mit einer kurzen Vibration.",
          },
          settings6: {
            short: "Einst. 3",
            title: "Einstellungen 3/8: Automatisches Ausschalten",
            body: "Ab Firmware 1.80 steht die automatische Abschaltung bei der Ersteinrichtung auf „Nie“. Du kannst 1, 3, 5 oder 10 Minuten wählen. Ein Update behält eine gespeicherte Zeit bei.",
          },
          settingsUsb: {
            short: "USB",
            title: "Einstellungen 4/8 · Beim Abziehen von USB ausschalten",
            body: "Beim Abziehen des USB-Kabels schaltet sich der Rosenkranz standardmäßig aus. Soll er mit Akku weiterlaufen, schalte diese Option direkt nach dem Ausschalttimer am Gerät oder in den Dashboard-Einstellungen aus. Die Auswahl bleibt gespeichert. Der Timer gilt unabhängig davon.",
          },
          settings3: {
            short: "Einst. 6",
            title: "Einstellungen 6/8: Bildschirmhelligkeit",
            body: "Dieser Punkt steuert die Helligkeit des Displays. Reduziere sie für längere Laufzeit oder erhöhe sie für hellere Umgebung.",
          },
          datetime: {
            short: "Einst. 5",
            title: "Einstellungen 5/8: Datum und Uhrzeit",
            body: "Zeigt das aktuelle Datum und die aktuelle Uhrzeit. Die Rollen verwenden die mit dem Browser synchronisierte Uhr der Vorschau.",
          },
          settings4: {
            short: "Einst. 7",
            title: "Einstellungen 7/8: Hintergrundbild-Helligkeit",
            body: "Hier stellst du ein, wie stark das Hintergrundbild hinter dem Rosenkranz-Bildschirm sichtbar ist.",
          },
          settings5: {
            short: "Einst. 8",
            title: "Einstellungen 8/8: Ausrichtung",
            body: "Mit dieser Einstellung drehst du die Displayausrichtung, damit die Anzeige zur getragenen Position passt.",
          },
          settings7: {
            short: "Geräteinfo",
            title: "Geräteinfo",
            body: "Die letzte Einstellungsseite zeigt Gerätekennung, Firmware- und Sprachversion sowie den QR-Code zur SmartRosary-Webseite.",
          },
        },
        wallpaper: {
          short: "Hintergrund",
          title: "Hintergrundbild wechseln",
          body: "Auf dem Rosenkranz-Bildschirm nach unten wischen, um das nächste Hintergrundbild anzuzeigen.",
        },
        settings: {
          short: "Einstellungen",
          title: "Einstellungen öffnen",
          body: "Auf dem Rosenkranz-Bildschirm nach oben wischen, um die Einstellungen zu öffnen.",
          screenBody: "Einstellungen auswählen",
        },
        deviceInfo: {
          short: "Geräteinfo",
          title: "Geräteinfo",
          body: "Zeigt Gerätekennung, Firmware- und Sprachversion sowie einen QR-Code zur SmartRosary-Webseite.",
          qrLabel: "QR-Code zur SmartRosary-Webseite: https://drlechk.github.io/smartrosary/",
        },
        steps: [
          {
            short: "Geheimnis",
            title: "Geheimnis auswählen",
            body: "Hier wird die Nummer des Geheimnisses für den Rosenkranz ausgewählt.",
          },
          {
            short: "Geheimnisse",
            title: "Geheimnisse auswählen",
            body: "Hier wird die Gruppe der Geheimnisse ausgewählt.",
          },
          {
            short: "Rosenkranz",
            title: "Rosenkranz - Startposition",
            body: "Der zentrale Gebetsbildschirm und Ausgangspunkt der Navigation.",
          },
          {
            short: "Anliegen",
            title: "Gebetsanliegen anzeigen",
            body: "Zeigt die aktuell ausgewählte Gebetsintention an.",
          },
          {
            short: "Anliegen",
            title: "Gebetsanliegen auswählen",
            body: "Hier wird eine verfügbare Gebetsintention ausgewählt.",
          },
        ],
      },
    },
  });
})();
