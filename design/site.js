// Generated from src/main.ts. Run npm run compile after editing.
"use strict";
(() => {
  // src/language-links.ts
  function localizeLinks() {
    const root = document.documentElement;
    const lang = root.lang.split("-")[0];
    if (!lang || !/^(de|en|pl|es|fr|pt|it|la)$/.test(lang)) return;
    for (const anchor of document.querySelectorAll("a[href]:not([download])")) {
      if (anchor.getAttribute("href")?.startsWith("#")) continue;
      const url = new URL(anchor.href, location.href);
      const published = url.hostname === "drlechk.github.io" && /^\/smartrosary(?:-(?:dashboard|web-installer|howto|history-editor|intentions(?:-editor)?|audio))?\//.test(url.pathname);
      const local = root.dataset.site === "landing-page" && url.origin === location.origin;
      if (!(published || local) || !/(?:\/|\.html)$/.test(url.pathname)) continue;
      url.searchParams.set(url.pathname.includes("/smartrosary-audio/") ? "ui" : "lang", lang);
      if (anchor.href !== url.href) anchor.href = url.href;
    }
    const current = new URL(location.href);
    const parameter = root.dataset.site === "audio" ? "ui" : "lang";
    if (current.searchParams.has(parameter) && current.searchParams.get(parameter) !== lang) {
      current.searchParams.set(parameter, lang);
      try {
        history.replaceState(history.state, "", current);
      } catch {
      }
    }
  }
  window.addEventListener("DOMContentLoaded", () => setTimeout(() => {
    new MutationObserver(localizeLinks).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    localizeLinks();
  }, 0));
  window.addEventListener("pageshow", localizeLinks);

  // src/connectors.ts
  var svg = document.querySelector(".howto-connector");
  var path = svg?.querySelector("path");
  var card = document.querySelector(".howto-card");
  var device = document.querySelector(".device");
  var screen = device?.querySelector(".screen");
  var target = null;
  function draw() {
    const matrix = svg?.getScreenCTM()?.inverse();
    if (!matrix || !path || !card || !device || !screen || !target) return;
    const box = card.getBoundingClientRect();
    const body = device.getBoundingClientRect();
    const end = target.getBoundingClientRect();
    const battery = target.matches(".battery");
    const knob = device.querySelector(".device__knob")?.getBoundingClientRect();
    const x = end.left + end.width / 2;
    const y = battery ? end.top + end.height / 2 : end.top;
    const approach = battery && knob ? knob.right + 26 : x;
    device.classList.toggle("sr-show-battery", battery);
    const point = (a, b) => new DOMPoint(a, b).matrixTransform(matrix);
    const tip = point(x, y);
    const corner = point(approach, y);
    const finish = battery ? `H${point(end.right + 5, y).x}` : "";
    if (box.bottom <= body.top) {
      const start = point(Math.max(box.left + 16, Math.min(box.right - 16, approach)), box.bottom);
      const bend = point(approach, (box.bottom + Math.min(y, body.top)) / 2);
      path.setAttribute("d", `M${start.x} ${start.y} V${bend.y} H${corner.x} V${tip.y}${finish}`);
    } else {
      const start = point(box.left, box.top + Math.min(40, box.height / 2));
      const bend = point((body.right + box.left) / 2, Math.min(knob?.top ?? body.top, y) - 32);
      path.setAttribute("d", `M${start.x} ${start.y} H${bend.x} V${bend.y} H${corner.x} V${tip.y}${finish}`);
    }
  }
  if (svg && card && device) {
    const observer = new ResizeObserver(draw);
    for (const element of [svg, card, device]) observer.observe(element);
    document.addEventListener("sr-callout", (event) => {
      target = event.detail;
      draw();
    });
    document.querySelector(".usbc-cable")?.addEventListener("transitionend", draw);
  }

  // src/theme.ts
  var modes = {
    en: ["Light mode", "Dark mode"],
    pl: ["Tryb jasny", "Tryb ciemny"],
    de: ["Heller Modus", "Dunkler Modus"],
    fr: ["Mode clair", "Mode sombre"],
    es: ["Modo claro", "Modo oscuro"],
    pt: ["Modo claro", "Modo escuro"],
    it: ["Modalit\xE0 chiara", "Modalit\xE0 scura"],
    la: ["Modus clarus", "Modus obscurus"]
  };
  function locale() {
    const language2 = document.documentElement.lang.split("-")[0] ?? "";
    return Object.hasOwn(modes, language2) ? language2 : "en";
  }
  function translated(render) {
    render(locale());
    new MutationObserver(() => render(locale())).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"]
    });
  }
  function enableTheme() {
    const root = document.documentElement;
    const previous = document.querySelector("#themeToggle");
    const button = document.querySelector("#sr-mode");
    if (!button) return;
    const preference = matchMedia("(prefers-color-scheme: dark)");
    const key = "dashboard-theme";
    let saved = null;
    try {
      saved = localStorage.getItem(key);
    } catch {
    }
    if (saved !== "light" && saved !== "dark") saved = null;
    let dark = false;
    function refreshLabel(lang) {
      if (!button) return;
      button.title = modes[lang][dark ? 0 : 1];
      button.setAttribute("aria-label", button.title);
      button.textContent = dark ? "\u2600" : "\u263E";
    }
    function apply() {
      dark = saved ? saved === "dark" : preference.matches;
      const mode = dark ? "dark" : "light";
      root.dataset.srTheme = mode;
      root.dataset.theme = mode;
      root.classList.toggle("theme-light", !dark);
      document.body.classList.toggle("theme-light", !dark);
      document.body.classList.toggle("dark", dark);
      refreshLabel(locale());
      document.dispatchEvent(new CustomEvent("sr-theme", { detail: mode }));
    }
    apply();
    previous?.setAttribute("hidden", "");
    button.hidden = false;
    translated(refreshLabel);
    button.addEventListener("click", () => {
      saved = dark ? "light" : "dark";
      try {
        localStorage.setItem(key, saved);
      } catch {
      }
      apply();
    });
    preference.addEventListener("change", () => {
      if (!saved) apply();
    });
  }

  // src/manual-text.ts
  var languages = ["en", "de", "pl", "fr", "es", "pt", "it", "la"];
  var messages = {
    manual: [
      "Device manual",
      "Ger\xE4tehandbuch",
      "Instrukcja urz\u0105dzenia",
      "Manuel de l\u2019appareil",
      "Manual del dispositivo",
      "Manual do dispositivo",
      "Manuale del dispositivo",
      "Enchiridion instrumenti"
    ],
    device: [
      "Your model",
      "Dein Modell",
      "Tw\xF3j model",
      "Votre mod\xE8le",
      "Tu modelo",
      "O seu modelo",
      "Il tuo modello",
      "Exemplar tuum"
    ],
    learn: [
      "Tutorials",
      "Anleitungen",
      "Samouczki",
      "Tutoriels",
      "Tutoriales",
      "Tutoriais",
      "Guide",
      "Institutiones"
    ],
    section: [
      "Chapter",
      "Kapitel",
      "Rozdzia\u0142",
      "Chapitre",
      "Cap\xEDtulo",
      "Cap\xEDtulo",
      "Capitolo",
      "Caput"
    ],
    screen: [
      "Screen",
      "Bildschirm",
      "Ekran",
      "\xC9cran",
      "Pantalla",
      "Ecr\xE3",
      "Schermata",
      "Pagina"
    ],
    intro: [
      "First steps",
      "Erste Schritte",
      "Pierwsze kroki",
      "Premiers pas",
      "Primeros pasos",
      "Primeiros passos",
      "Primi passi",
      "Initia"
    ],
    power: [
      "Power",
      "Ein und aus",
      "Zasilanie",
      "Marche et arr\xEAt",
      "Encendido",
      "Ligar e desligar",
      "Accensione",
      "Accendere et exstinguere"
    ],
    charge: [
      "Charging",
      "Laden",
      "\u0141adowanie",
      "Recharge",
      "Carga",
      "Carregamento",
      "Ricarica",
      "Accumulatorem onerare"
    ],
    nav: [
      "Navigation",
      "Navigation",
      "Nawigacja",
      "Navigation",
      "Navegaci\xF3n",
      "Navega\xE7\xE3o",
      "Navigazione",
      "Navigatio"
    ],
    prayer: [
      "Prayer",
      "Beten",
      "Modlitwa",
      "Pri\xE8re",
      "Oraci\xF3n",
      "Ora\xE7\xE3o",
      "Preghiera",
      "Oratio"
    ],
    rosary: [
      "Rosary",
      "Rosenkranz",
      "R\xF3\u017Caniec",
      "Rosaire",
      "Rosario",
      "Ros\xE1rio",
      "Rosario",
      "Rosarium"
    ],
    mercy: [
      "Divine Mercy",
      "Barmherzigkeitsrosenkranz",
      "Koronka do Mi\u0142osierdzia Bo\u017Cego",
      "Mis\xE9ricorde divine",
      "Divina Misericordia",
      "Miseric\xF3rdia Divina",
      "Divina Misericordia",
      "Corona Divinae Misericordiae"
    ],
    peace: [
      "Chaplet of Peace",
      "Friedenskrone",
      "Koronka pokoju",
      "Chapelet de la paix",
      "Coronilla de la paz",
      "Ter\xE7o da paz",
      "Corona della pace",
      "Coronula Pacis"
    ],
    intent: [
      "Prayer intentions",
      "Gebetsanliegen",
      "Intencje modlitewne",
      "Intentions de pri\xE8re",
      "Intenciones de oraci\xF3n",
      "Inten\xE7\xF5es de ora\xE7\xE3o",
      "Intenzioni di preghiera",
      "Intentiones orationis"
    ],
    stats: [
      "History and statistics",
      "Verlauf und Statistik",
      "Historia i statystyki",
      "Historique et statistiques",
      "Historial y estad\xEDsticas",
      "Hist\xF3rico e estat\xEDsticas",
      "Cronologia e statistiche",
      "Historia et numeri"
    ],
    settings: [
      "Device settings",
      "Ger\xE4teeinstellungen",
      "Ustawienia urz\u0105dzenia",
      "R\xE9glages de l\u2019appareil",
      "Ajustes del dispositivo",
      "Defini\xE7\xF5es do dispositivo",
      "Impostazioni del dispositivo",
      "Optiones instrumenti"
    ],
    voice: [
      "Voice and sound",
      "Stimme und Ton",
      "G\u0142os i d\u017Awi\u0119k",
      "Voix et son",
      "Voz y sonido",
      "Voz e som",
      "Voce e suoni",
      "Vox et sonus"
    ],
    web: [
      "Connection and web tools",
      "Verbindung und Webdienste",
      "Po\u0142\u0105czenie i narz\u0119dzia internetowe",
      "Connexion et outils web",
      "Conexi\xF3n y herramientas web",
      "Liga\xE7\xE3o e ferramentas web",
      "Connessione e strumenti web",
      "Conexio et instrumenta interretialia"
    ],
    maintenance: [
      "Backup and updates",
      "Sicherung und Updates",
      "Kopie i aktualizacje",
      "Sauvegarde et mises \xE0 jour",
      "Copias y actualizaciones",
      "C\xF3pias e atualiza\xE7\xF5es",
      "Backup e aggiornamenti",
      "Copia et renovationes"
    ],
    trouble: [
      "Troubleshooting",
      "Fehler beheben",
      "Rozwi\u0105zywanie problem\xF3w",
      "D\xE9pannage",
      "Soluci\xF3n de problemas",
      "Resolu\xE7\xE3o de problemas",
      "Risoluzione dei problemi",
      "Difficultates solvere"
    ],
    search: [
      "Search the manual",
      "Handbuch durchsuchen",
      "Szukaj w instrukcji",
      "Rechercher dans le manuel",
      "Buscar en el manual",
      "Pesquisar no manual",
      "Cerca nel manuale",
      "Quaere in enchiridio"
    ],
    nothing: [
      "No matches. Try another word.",
      "Keine Treffer. Versuche ein anderes Wort.",
      "Brak wynik\xF3w. U\u017Cyj innego s\u0142owa.",
      "Aucun r\xE9sultat. Essayez un autre mot.",
      "Sin resultados. Prueba otra palabra.",
      "Sem resultados. Tente outra palavra.",
      "Nessun risultato. Prova un\u2019altra parola.",
      "Nihil inventum est. Aliud vocabulum proba."
    ],
    note: [
      "Screenshots of simulated displays and web tools. The layout and available functions depend on your firmware.",
      "Screenshots der simulierten Anzeigen und der Webdienste. Darstellung und Funktionen h\xE4ngen von deiner Firmware ab.",
      "Zrzuty symulowanych ekran\xF3w i narz\u0119dzi internetowych. Wygl\u0105d i funkcje zale\u017C\u0105 od oprogramowania.",
      "Captures d\u2019\xE9crans simul\xE9s et des outils web. La pr\xE9sentation et les fonctions d\xE9pendent du micrologiciel.",
      "Capturas de pantallas simuladas y herramientas web. El dise\xF1o y las funciones dependen del firmware.",
      "Capturas de ecr\xE3s simulados e ferramentas web. O aspeto e as fun\xE7\xF5es dependem do firmware.",
      "Schermate simulate e strumenti web. L\u2019aspetto e le funzioni dipendono dal firmware.",
      "Imagines paginarum simulatarum et instrumentorum interretialium. Forma et munera a versione programmatis pendent."
    ],
    enlarge: [
      "Enlarge",
      "Vergr\xF6\xDFern",
      "Powi\u0119ksz",
      "Agrandir",
      "Ampliar",
      "Ampliar",
      "Ingrandisci",
      "Amplifica"
    ],
    close: [
      "Close",
      "Schlie\xDFen",
      "Zamknij",
      "Fermer",
      "Cerrar",
      "Fechar",
      "Chiudi",
      "Claude"
    ],
    open: [
      "Open",
      "\xD6ffnen",
      "Otw\xF3rz",
      "Ouvrir",
      "Abrir",
      "Abrir",
      "Apri",
      "Aperi"
    ],
    portrait: [
      "Portrait",
      "Hochformat",
      "Pionowo",
      "Portrait",
      "Vertical",
      "Vertical",
      "Verticale",
      "Ad perpendiculum"
    ],
    landscape: [
      "Landscape",
      "Querformat",
      "Poziomo",
      "Paysage",
      "Horizontal",
      "Horizontal",
      "Orizzontale",
      "In transversum"
    ],
    round: [
      "Round",
      "Rund",
      "Okr\u0105g\u0142y",
      "Rond",
      "Redondo",
      "Redondo",
      "Rotondo",
      "Rotundum"
    ],
    modelTip: [
      "Use the model list above to select your device and screen orientation. The instructions and navigation adapt to your selection. Check the hardware ID in the dashboard before choosing firmware. Match the size and orientation shown below.",
      "W\xE4hle oben dein Ger\xE4t und die Displayausrichtung aus. Anleitung und Navigation passen sich deiner Auswahl an. Pr\xFCfe die Hardware-ID im Dashboard, bevor du Firmware ausw\xE4hlst. Vergleiche Gr\xF6\xDFe und Ausrichtung mit der Angabe unten.",
      "Wybierz u g\xF3ry model i orientacj\u0119 ekranu. Instrukcja i nawigacja dostosuj\u0105 si\u0119 do wyboru. Przed wyborem oprogramowania sprawd\u017A identyfikator sprz\u0119tu w panelu. Por\xF3wnaj rozmiar i orientacj\u0119 poni\u017Cej.",
      "Choisissez en haut votre appareil et l\u2019orientation de l\u2019\xE9cran. Le guide et la navigation s\u2019adaptent \xE0 votre choix. V\xE9rifiez l\u2019identifiant mat\xE9riel dans le tableau de bord avant de choisir le micrologiciel. Comparez les dimensions et l\u2019orientation ci-dessous.",
      "Elige arriba tu dispositivo y la orientaci\xF3n de la pantalla. La gu\xEDa y la navegaci\xF3n se adaptan a tu elecci\xF3n. Comprueba el identificador de hardware en el panel antes de elegir el firmware. Compara el tama\xF1o y la orientaci\xF3n indicados abajo.",
      "Escolha acima o dispositivo e a orienta\xE7\xE3o do ecr\xE3. O guia e a navega\xE7\xE3o adaptam-se \xE0 sua escolha. Verifique o identificador do equipamento no painel antes de escolher o firmware. Compare o tamanho e a orienta\xE7\xE3o abaixo.",
      "Scegli in alto il dispositivo e l\u2019orientamento dello schermo. La guida e la navigazione si adattano alla scelta. Prima di scegliere il firmware, controlla l\u2019ID hardware nel pannello. Confronta dimensioni e orientamento indicati sotto.",
      "Elige supra genus instrumenti et situm ostensorii. Praecepta et navigatio ad electionem tuam accommodantur. Antequam programma eligas, indicem exemplaris in tabula inspice. Compara magnitudinem et situm cum his indiciis."
    ],
    turn: [
      "A short press advances the prayer. A long press resets its progress. Use the idle timer to turn the device off automatically.",
      "Ein kurzer Tastendruck schaltet im Gebet weiter. Langes Dr\xFCcken setzt den Gebetsfortschritt zur\xFCck. Mit der Abschaltzeit schaltet sich das Ger\xE4t bei Inaktivit\xE4t aus.",
      "Kr\xF3tkie naci\u015Bni\u0119cie przesuwa modlitw\u0119 do przodu. D\u0142ugie zeruje post\u0119p. Ustaw czas automatycznego wy\u0142\u0105czenia po okresie bezczynno\u015Bci.",
      "Un appui bref fait avancer la pri\xE8re. Un appui long remet la progression \xE0 z\xE9ro. R\xE9glez le d\xE9lai d\u2019extinction automatique.",
      "Una pulsaci\xF3n breve avanza en la oraci\xF3n. Una larga reinicia el progreso. Ajusta el apagado autom\xE1tico por inactividad.",
      "Um toque curto avan\xE7a na ora\xE7\xE3o. Um toque longo reinicia o progresso. Defina o tempo para desligar por inatividade.",
      "Una pressione breve fa avanzare la preghiera. Una lunga azzera il progresso. Imposta il tempo di spegnimento per inattivit\xE0.",
      "Brevi pressione globuli ad proximum granum transis. Diutius premendo orationem ab initio repetis. Instrumentum post tempus constitutum sine usu exstinguitur."
    ],
    s3power: [
      "Press the power key to start. Hold it for four seconds to power off. A shorter long press may reset the current prayer.",
      "Dr\xFCcke die Einschalttaste zum Starten. Halte sie zum Ausschalten vier Sekunden gedr\xFCckt. Ein k\xFCrzerer langer Druck kann das laufende Gebet zur\xFCcksetzen.",
      "Naci\u015Bnij przycisk zasilania, aby w\u0142\u0105czy\u0107 urz\u0105dzenie. Przytrzymaj przez cztery sekundy, aby wy\u0142\u0105czy\u0107. Kr\xF3tsze przytrzymanie mo\u017Ce wyzerowa\u0107 modlitw\u0119.",
      "Appuyez sur le bouton pour d\xE9marrer. Maintenez-le quatre secondes pour \xE9teindre. Un appui long plus court peut r\xE9initialiser la pri\xE8re.",
      "Pulsa el bot\xF3n para encender. Mantenlo cuatro segundos para apagar. Si lo sueltas antes puedes reiniciar la oraci\xF3n.",
      "Prima o bot\xE3o para ligar. Mantenha-o premido durante quatro segundos para desligar. Solt\xE1-lo antes pode reiniciar a ora\xE7\xE3o.",
      "Premi il pulsante per accendere. Tienilo premuto per quattro secondi per spegnere. Una pressione pi\xF9 breve pu\xF2 azzerare la preghiera.",
      "Preme globulum ad instrumentum accendendum. Ut exstinguas, quattuor secundis preme. Pressio paulo brevior orationem ad initium reducere potest."
    ],
    plug: [
      "Connect a USB-C cable and watch the battery symbol. Disconnecting the cable can switch the device off. Press the side key to start again.",
      "Stecke das USB-C-Kabel ein und beobachte das Akkusymbol. Beim Abziehen kann sich das Ger\xE4t ausschalten. Dr\xFCcke die Seitentaste, um es wieder zu starten.",
      "Pod\u0142\u0105cz kabel USB-C i obserwuj symbol baterii. Po od\u0142\u0105czeniu urz\u0105dzenie mo\u017Ce si\u0119 wy\u0142\u0105czy\u0107. Uruchom je ponownie bocznym przyciskiem.",
      "Branchez un c\xE2ble USB-C et observez la batterie. Le d\xE9branchement peut \xE9teindre l\u2019appareil. Rallumez-le avec le bouton lat\xE9ral.",
      "Conecta el cable USB-C y observa la bater\xEDa. Al desconectarlo, el dispositivo puede apagarse. Pulsa el bot\xF3n lateral para reiniciar.",
      "Ligue o cabo USB-C e observe a bateria. O dispositivo pode desligar-se ao retirar o cabo. Volte a lig\xE1-lo com o bot\xE3o lateral.",
      "Collega il cavo USB-C e osserva la batteria. Scollegando il cavo il dispositivo pu\xF2 spegnersi. Riaccendilo con il pulsante laterale.",
      "Filum USB-C insere et signum accumulatoris observa. Si instrumento detracto filo exstincto opus est, globulum lateralem preme ut iterum accendatur."
    ],
    directions: [
      "Move your finger right to reveal the mysteries on the left. Swipe right again for the part number. From the rosary, swipe left for intentions, up for settings or down to cycle wallpapers.",
      "Wische nach rechts, um die Geheimnisse links vom Rosenkranz zu \xF6ffnen. Noch einmal nach rechts f\xFChrt zur Nummer des Geheimnisses. Vom Rosenkranz aus f\xFChrt Wischen nach links zu den Anliegen, nach oben zu den Einstellungen und nach unten zum n\xE4chsten Hintergrundbild.",
      "Przesu\u0144 palcem w prawo do tajemnic po lewej, a nast\u0119pnie ponownie w prawo do numeru tajemnicy. Z r\xF3\u017Ca\u0144ca przesu\u0144 w lewo do intencji, w g\xF3r\u0119 do ustawie\u0144 lub w d\xF3\u0142 do nast\u0119pnego t\u0142a.",
      "Glissez vers la droite pour voir les myst\xE8res \xE0 gauche, puis encore \xE0 droite pour le num\xE9ro. Depuis le rosaire, glissez \xE0 gauche pour les intentions, vers le haut pour les r\xE9glages ou vers le bas pour changer le fond.",
      "Desliza a la derecha para ver los misterios y otra vez para elegir el n\xFAmero. Desde el rosario, desliza a la izquierda para las intenciones, arriba para los ajustes y abajo para cambiar el fondo.",
      "Deslize para a direita para ver os mist\xE9rios e novamente para escolher o n\xFAmero. No ros\xE1rio, deslize para a esquerda para ver inten\xE7\xF5es, para cima para as defini\xE7\xF5es ou para baixo para mudar o fundo.",
      "Scorri verso destra per i misteri e di nuovo verso destra per il numero. Dal rosario scorri a sinistra per le intenzioni, in alto per le impostazioni o in basso per cambiare lo sfondo.",
      "Dextrorsum trahe ut mysteria aperias. Iterum dextrorsum trahe ut numerum mysterii eligas. A Rosarii pagina sinistrorsum trahe ad intentiones, sursum ad optiones, deorsum ad sequentem imaginem fundi."
    ],
    wheel: [
      "Scroll the list to center a choice. Swipe back to the rosary to see the selected title. A dash means no mystery is selected.",
      "Drehe die Liste, bis die Auswahl in der Mitte steht. Wische zur\xFCck zum Rosenkranz und pr\xFCfe den Titel. Ein Strich bedeutet, dass kein Geheimnis gew\xE4hlt ist.",
      "Przewi\u0144 list\u0119 i ustaw wyb\xF3r po\u015Brodku. Wr\xF3\u0107 do r\xF3\u017Ca\u0144ca i sprawd\u017A tytu\u0142. Kreska oznacza brak wyboru.",
      "Faites d\xE9filer la liste pour centrer le choix. Revenez au rosaire et v\xE9rifiez le titre. Un tiret indique qu\u2019aucun myst\xE8re n\u2019est s\xE9lectionn\xE9.",
      "Desplaza la lista para centrar la opci\xF3n. Vuelve al rosario y comprueba el t\xEDtulo. Un guion indica que no se ha seleccionado un misterio.",
      "Desloque a lista para centrar a op\xE7\xE3o. Volte ao ros\xE1rio e verifique o t\xEDtulo. Um tra\xE7o significa que n\xE3o foi escolhido um mist\xE9rio.",
      "Scorri l\u2019elenco fino a centrare la scelta. Torna al rosario e controlla il titolo. Il trattino indica che non \xE8 stato scelto alcun mistero.",
      "Indicem volve donec quod eligis in medio sit. Ad Rosarium redi et titulum inspice. Lineola significat nullum mysterium electum esse."
    ],
    mercySteps: [
      "Select Divine Mercy in the list and return to the cross. Advance through the opening prayers and five decades. After the last prayer, press once more to record the chaplet.",
      "W\xE4hle die Barmherzigkeitskrone in der Liste und kehre zum Kreuz zur\xFCck. Gehe durch die Er\xF6ffnungsgebete und f\xFCnf Ges\xE4tze. Dr\xFCcke nach dem letzten Gebet erneut, um die Krone zu speichern.",
      "Wybierz Koronk\u0119 do Mi\u0142osierdzia Bo\u017Cego i wr\xF3\u0107 do krzy\u017Ca. Przejd\u017A przez modlitwy pocz\u0105tkowe i pi\u0119\u0107 dziesi\u0105tek. Po ostatniej modlitwie naci\u015Bnij ponownie, aby zapisa\u0107 koronk\u0119.",
      "Choisissez la Mis\xE9ricorde divine et revenez \xE0 la croix. Parcourez les pri\xE8res initiales et les cinq dizaines. Appuyez encore apr\xE8s la derni\xE8re pri\xE8re pour enregistrer le chapelet.",
      "Elige la Divina Misericordia y vuelve a la cruz. Avanza por las oraciones iniciales y las cinco decenas. Pulsa otra vez al finalizar para guardar la coronilla.",
      "Escolha a Divina Miseric\xF3rdia e volte \xE0 cruz. Avance pelas ora\xE7\xF5es iniciais e cinco dezenas. Prima novamente no fim para registar o ter\xE7o.",
      "Scegli la Divina Misericordia e torna alla croce. Procedi con le preghiere iniziali e cinque decine. Premi ancora alla fine per registrare la corona.",
      "Elige Coronam Divinae Misericordiae et ad crucem redi. Preces initiales et quinque decades percurre. Post ultimam precem iterum preme ut corona in historia servetur."
    ],
    plan: [
      "Create an intention, add a start date, mystery and part, then save the schedule. Automatic selection follows the dates. The two intention screens appear only after an intentions package is installed.",
      "Lege ein Anliegen an, w\xE4hle Startdatum, Geheimnis und Teil und speichere den Plan. Die automatische Auswahl folgt den Daten. Die beiden Ansichten erscheinen erst mit einem installierten Anliegenpaket.",
      "Dodaj intencj\u0119, dat\u0119, tajemnic\u0119 i cz\u0119\u015B\u0107. Zapisz plan. Wyb\xF3r automatyczny zale\u017Cy od dat. Oba ekrany pojawi\u0105 si\u0119 po instalacji pakietu intencji.",
      "Ajoutez une intention, la date, le myst\xE8re et la partie. Enregistrez le programme. La s\xE9lection automatique suit les dates. Les deux \xE9crans n\xE9cessitent un pack d\u2019intentions.",
      "A\xF1ade una intenci\xF3n, fecha, misterio y parte. Guarda el plan. La selecci\xF3n autom\xE1tica sigue las fechas. Ambas pantallas requieren un paquete de intenciones.",
      "Adicione inten\xE7\xE3o, data, mist\xE9rio e parte. Guarde o plano. A sele\xE7\xE3o autom\xE1tica segue as datas. Ambos os ecr\xE3s exigem um pacote de inten\xE7\xF5es.",
      "Aggiungi intenzione, data, mistero e parte. Salva il piano. La selezione automatica segue le date. Le due schermate richiedono un pacchetto di intenzioni.",
      "Adde intentionem, elige diem initii, mysterium et partem. Serva ordinem. Electio automatica dies sequitur. Duae paginae intentionum apparent cum fasciculus intentionum institutus est."
    ],
    chart: [
      "Swipe up from the mystery list. Choose day, week, month or year. The history chart requires a running clock. Each decade counts as one fifth. A completed chaplet counts as one.",
      "Wische in der Geheimnisliste nach oben. W\xE4hle Tag, Woche, Monat oder Jahr. Die Verlaufsgrafik ben\xF6tigt eine laufende Uhr. Jedes Ges\xE4tz z\xE4hlt als ein F\xFCnftel, jede abgeschlossene Krone als eins.",
      "Przesu\u0144 list\u0119 tajemnic w g\xF3r\u0119. Wybierz dzie\u0144, tydzie\u0144, miesi\u0105c lub rok. Historia wymaga dzia\u0142aj\u0105cego zegara. Dziesi\u0105tka liczy si\u0119 jako jedna pi\u0105ta, pe\u0142na koronka jako jeden.",
      "Glissez vers le haut depuis les myst\xE8res. Choisissez jour, semaine, mois ou ann\xE9e. L\u2019horloge doit fonctionner. Une dizaine vaut un cinqui\xE8me et un chapelet complet vaut un.",
      "Desliza hacia arriba en los misterios. Elige d\xEDa, semana, mes o a\xF1o. El reloj debe funcionar. Una decena cuenta como un quinto y una coronilla completa como uno.",
      "Deslize para cima nos mist\xE9rios. Escolha dia, semana, m\xEAs ou ano. O rel\xF3gio tem de funcionar. Uma dezena vale um quinto e um ter\xE7o completo vale um.",
      "Scorri verso l\u2019alto dai misteri. Scegli giorno, settimana, mese o anno. L\u2019orologio deve funzionare. Una decina vale un quinto e una corona completa vale uno.",
      "In indice mysteriorum sursum trahe. Elige diem, hebdomadam, mensem aut annum. Horologium ad historiam requiritur. Quaelibet decas quintam partem valet, corona perfecta unam."
    ],
    time: [
      "Set day, month, year and local time using the rollers. Check them before praying. Entries recorded without a clock remain undated until edited.",
      "Stelle Tag, Monat, Jahr und Ortszeit mit den Rollen ein. Pr\xFCfe sie vor dem Gebet. Eintr\xE4ge ohne g\xFCltige Uhrzeit bleiben undatiert, bis du sie bearbeitest.",
      "Ustaw dat\u0119 i godzin\u0119 lokaln\u0105 rolkami. Sprawd\u017A je przed modlitw\u0105. Wpisy bez daty wymagaj\u0105 r\u0119cznej korekty.",
      "R\xE9glez la date et l\u2019heure locale avec les rouleaux. V\xE9rifiez-les avant la pri\xE8re. Corrigez manuellement les entr\xE9es sans date.",
      "Ajusta la fecha y hora local con los selectores y compru\xE9balas antes de rezar. Corrige manualmente las entradas sin fecha.",
      "Acerte a data e hora local com os seletores antes de rezar. Corrija manualmente os registos sem data.",
      "Regola data e ora locale con i selettori prima di pregare. Correggi manualmente le voci senza data.",
      "Rotulis constitue diem, mensem, annum et horam localem. Ante orationem inspice. Orationes sine tempore valido sine die manent donec corrigantur."
    ],
    orientation: [
      "Automatic rotation stays within the orientation chosen for this firmware. Switching between portrait and landscape requires the matching firmware.",
      "Die automatische Drehung bleibt in der Ausrichtung dieser Firmware. F\xFCr den Wechsel zwischen Hoch- und Querformat ben\xF6tigst du die passende Firmware.",
      "Automatyczny obr\xF3t dzia\u0142a w ramach wybranej orientacji. Do zmiany pionu na poziom lub odwrotnie potrzebne jest w\u0142a\u015Bciwe oprogramowanie.",
      "La rotation automatique respecte l\u2019orientation du micrologiciel. Pour passer du portrait au paysage ou inversement, installez la version adapt\xE9e.",
      "El giro autom\xE1tico respeta la orientaci\xF3n del firmware. Para pasar de vertical a horizontal o viceversa, instala la versi\xF3n correspondiente.",
      "A rota\xE7\xE3o autom\xE1tica respeita a orienta\xE7\xE3o do firmware. Para mudar entre vertical e horizontal, instale a vers\xE3o correspondente.",
      "La rotazione automatica rispetta l\u2019orientamento del firmware. Per passare da verticale a orizzontale o viceversa serve la versione corretta.",
      "Conversio automatica situm huius programmatis servat. Ut situm verticalem in transversum mutes vel contra, programma congruum institue."
    ],
    wall: [
      "Swipe down from the rosary to cycle saved pictures. In the dashboard open Wallpapers, choose a file or preset, preview it and upload. If storage is full, remove an unused picture first.",
      "Wische auf dem Rosenkranz nach unten, um gespeicherte Bilder durchzuschalten. \xD6ffne im Dashboard \u201EHintergrund\u201C, w\xE4hle eine Datei oder Vorlage, pr\xFCfe die Vorschau und lade das Bild hoch. Bei vollem Speicher l\xF6sche zuerst ein ungenutztes Bild.",
      "Przesu\u0144 palcem w d\xF3\u0142 na r\xF3\u017Ca\u0144cu, aby zmieni\u0107 t\u0142o. W panelu wybierz tapet\u0119 z pliku lub wzoru, sprawd\u017A podgl\u0105d i wy\u015Blij. Je\u015Bli brakuje miejsca, usu\u0144 niepotrzebny obraz.",
      "Glissez vers le bas sur le rosaire pour changer le fond. Dans le tableau de bord, choisissez un fichier ou un mod\xE8le, v\xE9rifiez l\u2019aper\xE7u et envoyez-le. Si la m\xE9moire est pleine, retirez une image inutilis\xE9e.",
      "Desliza hacia abajo en el rosario para cambiar el fondo. Elige un archivo o plantilla en el panel, revisa y sube. Si no queda espacio, borra una imagen que no uses.",
      "Deslize para baixo no ros\xE1rio para trocar o fundo. No painel escolha ficheiro ou modelo, confirme a pr\xE9-visualiza\xE7\xE3o e envie. Se faltar espa\xE7o, apague uma imagem sem uso.",
      "Scorri in basso sul rosario per cambiare sfondo. Nel pannello scegli un file o modello, verifica l\u2019anteprima e caricalo. Se manca spazio elimina un\u2019immagine inutilizzata.",
      "In pagina Rosarii deorsum trahe ut imagines mutes. In tabula aperi Fundum, elige fasciculum aut exemplum, inspice et mitte. Si memoria plena est, dele prius imaginem supervacuam."
    ],
    bell: [
      "Bell feedback",
      "Glockenton",
      "D\u017Awi\u0119k dzwonka",
      "Son de cloche",
      "Campana",
      "Som de sino",
      "Campanello",
      "Sonus campanae"
    ],
    bellHelp: [
      "Use the switch and volume slider for key feedback. Voice playback silences the bell.",
      "Stelle den Best\xE4tigungston mit Schalter und Lautst\xE4rkeregler ein. Bei aktiver Sprachausgabe bleibt die Glocke stumm.",
      "Ustaw dzwonek prze\u0142\u0105cznikiem i suwakiem g\u0142o\u015Bno\u015Bci. Przy w\u0142\u0105czonym g\u0142osie dzwonek milczy.",
      "R\xE9glez la cloche avec l\u2019interrupteur et le volume. Elle reste silencieuse quand la voix est activ\xE9e.",
      "Activa la campana y ajusta el volumen. La voz activa silencia la campana.",
      "Ative o sino e ajuste o volume. A voz ativa silencia o sino.",
      "Attiva il campanello e regola il volume. La voce attiva disattiva il campanello.",
      "Sonum confirmationis activa et magnitudinem soni tempera. Dum vox activa est, campana tacet."
    ],
    voiceHelp: [
      "From the part selector swipe up to the voice screen. Enable speech and set the volume. Install a matching audio set if no voice is available.",
      "Wische von der Auswahl des einzelnen Geheimnisses nach oben. Schalte die Stimme ein und stelle die Lautst\xE4rke ein. Fehlt die Stimme, installiere ein passendes Audiopaket.",
      "Na ekranie numeru tajemnicy przesu\u0144 w g\xF3r\u0119. W\u0142\u0105cz g\u0142os i ustaw g\u0142o\u015Bno\u015B\u0107. Je\u015Bli g\u0142osu brak, zainstaluj odpowiedni pakiet.",
      "Depuis le num\xE9ro du myst\xE8re, glissez vers le haut. Activez la voix et r\xE9glez le volume. Installez un pack audio adapt\xE9 si n\xE9cessaire.",
      "Desliza hacia arriba desde el n\xFAmero del misterio. Activa la voz y ajusta el volumen. Si falta la voz, instala un paquete de audio.",
      "Deslize para cima a partir do n\xFAmero do mist\xE9rio. Ative a voz e ajuste o volume. Se faltar a voz, instale o pacote de \xE1udio.",
      "Dal numero del mistero scorri verso l\u2019alto. Attiva la voce e regola il volume. Se manca, installa un pacchetto audio.",
      "A pagina numeri mysterii sursum trahe. Vocem activa et sonum tempera. Si vox deest, fasciculum sonorum aptum institue."
    ],
    auto: [
      "Autoplay and responses",
      "Autowiedergabe und Wechselgebet",
      "Odtwarzanie i odpowiedzi",
      "Lecture automatique et r\xE9ponses",
      "Reproducci\xF3n autom\xE1tica y respuestas",
      "Reprodu\xE7\xE3o autom\xE1tica e respostas",
      "Riproduzione automatica e risposte",
      "Reproductio automatica et oratio alterna"
    ],
    autoHelp: [
      "Swipe up again. Autoplay advances after the recording. Response mode leaves space for your part. With autoplay off, press the key to continue.",
      "Wische noch einmal nach oben. Die Autowiedergabe geht nach der Aufnahme weiter. Beim Wechselgebet ist Zeit f\xFCr deine Antwort. Ohne Autowiedergabe dr\xFCckst du zum Fortfahren die Taste.",
      "Przesu\u0144 ponownie w g\xF3r\u0119. Tryb automatyczny przesuwa paciorek po nagraniu. Tryb naprzemienny zostawia czas na odpowied\u017A. Bez automatyki naci\u015Bnij przycisk.",
      "Glissez encore vers le haut. La lecture automatique avance apr\xE8s l\u2019enregistrement. Le mode altern\xE9 vous laisse r\xE9pondre. En mode manuel, appuyez pour continuer.",
      "Desliza de nuevo hacia arriba. El modo autom\xE1tico avanza tras el audio. El alternado deja tiempo para responder. En manual pulsa para continuar.",
      "Deslize novamente para cima. O modo autom\xE1tico avan\xE7a ap\xF3s a grava\xE7\xE3o. O alternado d\xE1 tempo para responder. No manual, prima para continuar.",
      "Scorri ancora verso l\u2019alto. La modalit\xE0 automatica avanza dopo l\u2019audio. Quella alternata lascia spazio alla risposta. In manuale premi per continuare.",
      "Iterum sursum trahe. Reproductio automatica post vocem procedit. Oratio alterna spatium responsioni relinquit. Si functio automatica vacat, globulum preme ut pergas."
    ],
    listen: [
      "Preview a voice",
      "Stimme anh\xF6ren",
      "Ods\u0142uchaj g\u0142os",
      "\xC9couter une voix",
      "Escuchar una voz",
      "Ouvir uma voz",
      "Ascolta una voce",
      "Vocem audi"
    ],
    listenHelp: [
      "Choose the set, language and voice. Search by file, prayer or text. Expand the text and play the clip before selecting the same package in the installer.",
      "W\xE4hle Set, Sprache und Stimme. Suche nach Dateiname, Gebet oder Text. Blende den Text ein und h\xF6re die Aufnahme an. W\xE4hle danach dasselbe Paket im Installer.",
      "Wybierz zestaw, j\u0119zyk i g\u0142os. Szukaj po pliku, modlitwie lub tek\u015Bcie. Rozwi\u0144 tekst i ods\u0142uchaj nagranie. W instalatorze wybierz ten sam pakiet.",
      "Choisissez le jeu, la langue et la voix. Cherchez par fichier, pri\xE8re ou texte. Affichez le texte et \xE9coutez avant de choisir le m\xEAme pack dans l\u2019installateur.",
      "Elige conjunto, idioma y voz. Busca por archivo, oraci\xF3n o texto. Muestra el texto y escucha antes de elegir el mismo paquete en el instalador.",
      "Escolha conjunto, l\xEDngua e voz. Pesquise por ficheiro, ora\xE7\xE3o ou texto. Veja o texto e ou\xE7a antes de escolher o mesmo pacote no instalador.",
      "Scegli raccolta, lingua e voce. Cerca per file, preghiera o testo. Leggi il testo e ascolta prima di scegliere lo stesso pacchetto nel programma di installazione.",
      "Elige seriem, linguam et vocem. Quaere nomen fasciculi, precem aut verba. Aperi textum et audi vocem. Deinde eundem fasciculum in instrumento institutionis elige."
    ],
    connect: [
      "Connect over Bluetooth",
      "\xDCber Bluetooth verbinden",
      "Po\u0142\u0105cz przez Bluetooth",
      "Connexion Bluetooth",
      "Conexi\xF3n Bluetooth",
      "Liga\xE7\xE3o Bluetooth",
      "Connessione Bluetooth",
      "Per Bluetooth coniungere"
    ],
    connectHelp: [
      "Turn the rosary on. In a Web Bluetooth browser, open Dashboard, press Connect and select the name shown on the information screen. Confirm the request on the rosary. Refresh reads the current data. Disconnect before switching tools. Use the same button to disconnect.",
      "Schalte den Rosenkranz ein. \xD6ffne das Dashboard in einem Browser mit Web Bluetooth. Klicke auf \u201EVerbinden\u201C, w\xE4hle den Namen der Ger\xE4teinfo und best\xE4tige am Rosenkranz. \u201EAktualisieren\u201C liest die Daten neu ein. Trenne die Verbindung vor dem Wechsel zu einem anderen Dienst. Zum Trennen dr\xFCckst du dieselbe Taste.",
      "W\u0142\u0105cz r\xF3\u017Caniec. Otw\xF3rz panel w przegl\u0105darce z Web Bluetooth. Kliknij Po\u0142\u0105cz, wybierz nazw\u0119 z informacji o urz\u0105dzeniu i potwierd\u017A na r\xF3\u017Ca\u0144cu. Od\u015Bwie\u017C pobiera dane. Roz\u0142\u0105cz przed zmian\u0105 narz\u0119dzia. Aby si\u0119 roz\u0142\u0105czy\u0107, naci\u015Bnij ten sam przycisk.",
      "Allumez le rosaire. Ouvrez le tableau de bord avec Web Bluetooth. Cliquez sur Connecter, choisissez le nom affich\xE9 dans les informations et confirmez sur le rosaire. Actualisez les donn\xE9es. D\xE9connectez avant de changer d\u2019outil. Utilisez le m\xEAme bouton pour vous d\xE9connecter.",
      "Enciende el rosario. Abre el panel con Web Bluetooth, pulsa Conectar, elige el nombre de la pantalla de informaci\xF3n y confirma en el rosario. Actualiza los datos y desconecta antes de cambiar de herramienta. Usa el mismo bot\xF3n para desconectar.",
      "Ligue o ros\xE1rio. Abra o painel num navegador com Web Bluetooth, prima Ligar, escolha o nome do ecr\xE3 de informa\xE7\xE3o e confirme no ros\xE1rio. Atualize os dados e desligue antes de mudar de ferramenta. Use o mesmo bot\xE3o para desligar.",
      "Accendi il rosario. Apri il pannello con Web Bluetooth, premi Connetti, scegli il nome indicato nelle informazioni e conferma sul rosario. Aggiorna i dati e disconnetti prima di cambiare strumento. Usa lo stesso pulsante per disconnetterti.",
      "Accende Rosarium. Aperi tabulam in navigatro quod Web Bluetooth sustinet. Elige Coniunge, deinde nomen instrumenti, et in Rosario confirma. Renova ut data iterum legas. Eodem globulo solve conexionem antequam aliud instrumentum adeas."
    ],
    remote: [
      "Remote control",
      "Fernsteuerung",
      "Sterowanie zdalne",
      "T\xE9l\xE9commande",
      "Control remoto",
      "Controlo remoto",
      "Telecomando",
      "Moderamen remotum"
    ],
    remoteHelp: [
      "Open Remote and confirm access if prompted. Use the arrows for the neighboring screen and the center button for the next bead. Touch input depends on firmware support.",
      "\xD6ffne \u201EFernsteuerung\u201C und best\xE4tige bei Bedarf die Freigabe. Die Pfeile \xF6ffnen benachbarte Ansichten, die Mitte z\xE4hlt eine Perle weiter. Touch-Eingaben h\xE4ngen von der Firmware ab.",
      "Otw\xF3rz sterowanie i zatwierd\u017A dost\u0119p. Strza\u0142ki zmieniaj\u0105 ekran, \u015Brodek przesuwa paciorek. Dotyk zale\u017Cy od wersji oprogramowania.",
      "Ouvrez la t\xE9l\xE9commande et confirmez l\u2019acc\xE8s. Les fl\xE8ches changent d\u2019\xE9cran et le centre avance d\u2019un grain. Le tactile d\xE9pend du micrologiciel.",
      "Abre el control remoto y confirma el acceso. Las flechas cambian la pantalla y el centro avanza una cuenta. El tacto depende del firmware.",
      "Abra o controlo remoto e confirme o acesso. As setas mudam o ecr\xE3 e o centro avan\xE7a uma conta. O toque depende do firmware.",
      "Apri il telecomando e conferma l\u2019accesso. Le frecce cambiano schermata e il centro avanza di un grano. Il tocco dipende dal firmware.",
      "Aperi moderamen remotum et, si rogatus es, permitte. Sagittis ad paginas vicinas transis, medio globulo ad proximum granum. Usus tactus a programmate pendet."
    ],
    config: [
      "Open Settings to review device options and paired apps. Remove only an app you recognize. Pair it again to restore access.",
      "\xD6ffne \u201EEinstellungen\u201C f\xFCr die Ger\xE4teoptionen und gekoppelten Apps. Entferne nur die gew\xFCnschte Kopplung. F\xFCr einen erneuten Zugriff koppelst du die App wieder.",
      "W ustawieniach sprawd\u017A opcje i sparowane aplikacje. Usu\u0144 tylko wybran\u0105 aplikacj\u0119. Aby przywr\xF3ci\u0107 dost\u0119p, sparuj ponownie.",
      "V\xE9rifiez les r\xE9glages et applications associ\xE9es. Supprimez uniquement l\u2019association souhait\xE9e. Pour r\xE9tablir l\u2019acc\xE8s, associez \xE0 nouveau l\u2019application.",
      "Revisa los ajustes y las aplicaciones vinculadas. Elimina solo la vinculaci\xF3n deseada. Vuelve a vincular para recuperar el acceso.",
      "Reveja as defini\xE7\xF5es e aplica\xE7\xF5es emparelhadas. Remova apenas a liga\xE7\xE3o desejada. Volte a emparelhar para recuperar o acesso.",
      "Controlla impostazioni e app associate. Rimuovi solo l\u2019associazione desiderata. Associa di nuovo per ripristinare l\u2019accesso.",
      "Aperi Optiones ut instrumentum et applicationes coniunctas videas. Tantum coniunctionem electam remove. Iterum coniunge ut aditum restituas."
    ],
    editor: [
      "Edit prayer history",
      "Verlauf bearbeiten",
      "Edytuj histori\u0119",
      "Modifier l\u2019historique",
      "Editar el historial",
      "Editar hist\xF3rico",
      "Modifica cronologia",
      "Historiam corrigere"
    ],
    editHelp: [
      "Open history.bin locally or connect. Save the original first. Sort by column, edit or delete a record, then download the copy. Upload replaces device history at the start of the transfer. Keep the connection open until confirmation.",
      "\xD6ffne history.bin lokal oder verbinde das Ger\xE4t. Sichere zuerst das Original. Sortiere \xFCber die Spaltentitel, bearbeite oder l\xF6sche Eintr\xE4ge und lade die Kopie herunter. Beim Hochladen wird der Ger\xE4teverlauf schon zu Beginn ersetzt. Warte auf die Best\xE4tigung.",
      "Otw\xF3rz history.bin lub po\u0142\u0105cz urz\u0105dzenie. Zapisz orygina\u0142. Sortuj wed\u0142ug kolumn, edytuj lub usu\u0144 wpisy i pobierz kopi\u0119. Wysy\u0142anie zast\u0119puje histori\u0119 ju\u017C na pocz\u0105tku. Poczekaj na potwierdzenie.",
      "Ouvrez history.bin ou connectez l\u2019appareil. Gardez l\u2019original. Triez par colonne, modifiez ou supprimez les entr\xE9es et t\xE9l\xE9chargez la copie. Le transfert remplace l\u2019historique d\xE8s le d\xE9but. Attendez la confirmation.",
      "Abre history.bin o conecta el dispositivo. Guarda el original. Ordena por columnas, edita o elimina registros y descarga la copia. La carga reemplaza el historial desde el inicio. Espera la confirmaci\xF3n.",
      "Abra history.bin ou ligue o dispositivo. Guarde o original. Ordene por coluna, edite ou apague registos e transfira a c\xF3pia. O envio substitui o hist\xF3rico logo no in\xEDcio. Aguarde confirma\xE7\xE3o.",
      "Apri history.bin o connetti il dispositivo. Salva l\u2019originale. Ordina per colonna, modifica o elimina voci e scarica la copia. L\u2019invio sostituisce la cronologia fin dall\u2019inizio. Attendi la conferma.",
      "Aperi history.bin in computatro vel instrumentum coniunge. Exemplar primum serva. Ordina per titulos columnarum, corrige vel dele et copiam depone. Missio historiam instrumenti iam ab initio substituit. Confirmationem exspecta."
    ],
    backup: [
      "Back up and restore",
      "Sichern und wiederherstellen",
      "Kopia i przywracanie",
      "Sauvegarder et restaurer",
      "Guardar y restaurar",
      "Guardar e restaurar",
      "Salva e ripristina",
      "Copiam servare et restituere"
    ],
    backupHelp: [
      "When connected, Overview shows bytes and percentages for history.bin and saved intentions (\u2248 estimated). Each section repeats its value. Refresh to read again. A dash means no data is available. In Overview, back up all data before a reset or update. Keep the file. To restore, choose the saved file, review the data and confirm. Refresh to check the result. Reset erases data.",
      "Nach dem Verbinden zeigt die \xDCbersicht den Speicherbedarf von history.bin und den gespeicherten Anliegen (\u2248 gesch\xE4tzt) in Bytes und Prozent. In \u201EVerlauf\u201C und \u201EAnliegen\u201C steht der jeweilige Wert erneut. \u201EAktualisieren\u201C liest die Werte neu ein. Ein Strich bedeutet, dass der Wert fehlt. Sichere vor einem Reset oder Update in der \xDCbersicht alle Daten und bewahre die Datei auf. Zum Wiederherstellen w\xE4hle die Datei, pr\xFCfe die Daten und best\xE4tige. Kontrolliere das Ergebnis mit \u201EAktualisieren\u201C. Zur\xFCcksetzen l\xF6scht Daten.",
      "Po po\u0142\u0105czeniu w przegl\u0105dzie wida\u0107 rozmiar pliku history.bin i miejsce zaj\u0119te przez intencje (\u2248 szacunek) w bajtach i procentach. Ka\u017Cda sekcja pokazuje te\u017C sw\xF3j wynik. Od\u015Bwie\u017C, aby odczyta\u0107 dane ponownie. Kreska oznacza brak danych. Przed resetem lub aktualizacj\u0105 zapisz wszystkie dane w przegl\u0105dzie. Zachowaj plik. Przy przywracaniu wybierz plik, sprawd\u017A dane i potwierd\u017A. Od\u015Bwie\u017C wynik. Reset usuwa dane.",
      "Apr\xE8s la connexion, l\u2019aper\xE7u indique en octets et en pourcentage la taille de history.bin et l\u2019espace occup\xE9 par les intentions (\u2248 estimation). Chaque rubrique reprend sa valeur. Actualisez pour relire les donn\xE9es. Un tiret indique une valeur indisponible. Sauvegardez tout depuis la vue d\u2019ensemble avant une mise \xE0 jour ou une r\xE9initialisation. Gardez le fichier. Pour restaurer, choisissez-le, v\xE9rifiez et confirmez. Actualisez pour contr\xF4ler. La r\xE9initialisation efface les donn\xE9es.",
      "Al conectar, el resumen muestra en bytes y porcentajes el tama\xF1o de history.bin y el espacio de las intenciones (\u2248 estimado). Cada secci\xF3n repite su valor. Actualiza para volver a leer los datos. Un guion indica que falta el dato. Guarda todos los datos desde la vista general antes de actualizar o reiniciar de f\xE1brica. Conserva el archivo. Para restaurar, selecci\xF3nalo, revisa y confirma. Actualiza para comprobar. El restablecimiento borra datos.",
      "Ap\xF3s a liga\xE7\xE3o, o resumo mostra em bytes e em percentagem o tamanho de history.bin e o espa\xE7o das inten\xE7\xF5es (\u2248 estimativa). Cada sec\xE7\xE3o repete o seu valor. Atualize para voltar a ler os dados. Um tra\xE7o indica que o valor est\xE1 indispon\xEDvel. Guarde tudo na vis\xE3o geral antes de atualizar ou repor. Conserve o ficheiro. Para restaurar, selecione-o, verifique e confirme. Atualize para conferir. A reposi\xE7\xE3o apaga os dados.",
      "Dopo la connessione, la panoramica mostra in byte e in percentuale la dimensione di history.bin e lo spazio delle intenzioni (\u2248 stima). Ogni sezione riporta il proprio valore. Aggiorna per rileggere i dati. Un trattino indica un dato non disponibile. Salva tutti i dati dal riepilogo prima di aggiornare o ripristinare. Conserva il file. Per recuperare i dati, selezionalo, verifica e conferma. Aggiorna per controllare. Il reset cancella i dati.",
      "Instrumento coniuncto, Conspectus ostendit quot octetos et quantam partem memoriae centesimam fasciculus history.bin et intentiones (\u2248 aestimatio) occupent. Numeri etiam in suis sectionibus apparent. Renova ut data iterum legas. Lineola indicat numerum deesse. Ante renovationem aut restitutionem omnium rerum copiam in Conspectu serva. Ad restituendum elige fasciculum, inspice data et confirma. Renova et exitum inspice. Repositio data delet."
    ],
    installer: [
      "Firmware and content",
      "Firmware und Inhalte",
      "Oprogramowanie i tre\u015Bci",
      "Micrologiciel et contenus",
      "Firmware y contenido",
      "Firmware e conte\xFAdos",
      "Firmware e contenuti",
      "Programmata instituere"
    ],
    installHelp: [
      "Choose USB with a data cable or Bluetooth where available. Confirm the detected model and read the release notes. Choose the firmware or a language, intentions or wallpaper package. Keep power and connection steady until completion. After restart check the version in Device info.",
      "W\xE4hle USB mit Datenkabel oder, falls verf\xFCgbar, Bluetooth. Pr\xFCfe das erkannte Modell und die Versionshinweise. W\xE4hle die Firmware oder ein Sprach-, Anliegen- oder Hintergrundpaket. Halte Stromversorgung und Verbindung bis zum Abschluss aufrecht. Pr\xFCfe nach dem Neustart die Version in der Ger\xE4teinfo.",
      "Wybierz USB z kablem danych lub Bluetooth, je\u015Bli dost\u0119pny. Sprawd\u017A model i opis wersji. Wybierz oprogramowanie albo pakiet j\u0119zyka, intencji lub tapet. Utrzymaj po\u0142\u0105czenie i zasilanie do ko\u0144ca. Po restarcie sprawd\u017A wersj\u0119.",
      "Choisissez USB avec un c\xE2ble de donn\xE9es ou Bluetooth si disponible. V\xE9rifiez le mod\xE8le et les notes de version. S\xE9lectionnez le micrologiciel ou un pack de langue, d\u2019intentions ou de fonds. Maintenez connexion et alimentation. V\xE9rifiez la version apr\xE8s red\xE9marrage.",
      "Elige USB con cable de datos o Bluetooth si est\xE1 disponible. Comprueba el modelo y las notas. Selecciona firmware, idioma, intenciones o fondos. Mant\xE9n alimentaci\xF3n y conexi\xF3n. Tras reiniciar comprueba la versi\xF3n.",
      "Escolha USB com cabo de dados ou Bluetooth se dispon\xEDvel. Confirme o modelo e as notas de vers\xE3o. Selecione firmware, idioma, inten\xE7\xF5es ou fundos. Mantenha alimenta\xE7\xE3o e liga\xE7\xE3o. Ap\xF3s reiniciar confirme a vers\xE3o.",
      "Scegli USB con cavo dati o Bluetooth se disponibile. Controlla modello e note di rilascio. Seleziona firmware, lingua, intenzioni o sfondi. Mantieni alimentazione e connessione. Dopo il riavvio controlla la versione.",
      "Elige USB cum filo datorum vel, si licet, Bluetooth. Inspice exemplar et notas versionis. Elige programma aut fasciculum linguae, intentionum vel imaginum. Serva electricitatem et conexionem usque ad finem. Post initium novum versionem inspice."
    ],
    fix: [
      "If no device appears, wake it, close other connections and check browser permissions. If a transfer stops, reconnect and check the version or file before repeating. Never guess a model when detection fails.",
      "Erscheint kein Ger\xE4t, schalte es ein, schlie\xDFe andere Verbindungen und pr\xFCfe die Browserberechtigungen. Nach einem Abbruch verbinde dich neu und pr\xFCfe vor dem Wiederholen die Version oder Datei. Bei fehlender Erkennung das Modell nicht erraten.",
      "Gdy nie ma urz\u0105dzenia, w\u0142\u0105cz je, zamknij inne po\u0142\u0105czenia i sprawd\u017A uprawnienia. Po przerwaniu po\u0142\u0105cz ponownie i sprawd\u017A wersj\u0119 lub plik. Nie zgaduj modelu.",
      "Si l\u2019appareil est absent, allumez-le, fermez les autres connexions et v\xE9rifiez les autorisations. Apr\xE8s une coupure, reconnectez et v\xE9rifiez la version ou le fichier avant de r\xE9essayer. Ne devinez pas le mod\xE8le.",
      "Si no aparece el dispositivo, enci\xE9ndelo, cierra otras conexiones y revisa los permisos. Tras un corte, reconecta y comprueba la versi\xF3n o archivo antes de repetir. No adivines el modelo.",
      "Se n\xE3o aparecer, ligue o dispositivo, feche outras liga\xE7\xF5es e verifique as permiss\xF5es. Ap\xF3s uma interrup\xE7\xE3o volte a ligar e confira a vers\xE3o ou ficheiro. N\xE3o adivinhe o modelo.",
      "Se il dispositivo non appare, accendilo, chiudi le altre connessioni e verifica i permessi. Dopo un\u2019interruzione riconnetti e controlla la versione o il file. Non indovinare il modello.",
      "Si nullum instrumentum apparet, accende illud, solve alias conexiones et permissiones navigatri inspice. Post interruptionem iterum coniunge et versionem vel fasciculum inspice antequam repetas. Si exemplar non agnoscitur, noli conicere."
    ],
    language: [
      "Language",
      "Sprache",
      "J\u0119zyk",
      "Langue",
      "Idioma",
      "Idioma",
      "Lingua",
      "Lingua"
    ],
    averages: [
      "Compare the average time per bead, decade and rosary in the dashboard. Refresh after completing a prayer.",
      "Vergleiche im Dashboard die mittlere Dauer pro Perle, Ges\xE4tz und Rosenkranz. Aktualisiere die Werte nach dem Gebet.",
      "Por\xF3wnaj w panelu \u015Bredni czas paciorka, dziesi\u0105tki i r\xF3\u017Ca\u0144ca. Od\u015Bwie\u017C po modlitwie.",
      "Comparez les dur\xE9es moyennes par grain, dizaine et chapelet dans le tableau de bord. Actualisez apr\xE8s la pri\xE8re.",
      "Compara en el panel la duraci\xF3n media por cuenta, decena y rosario. Actualiza despu\xE9s de rezar.",
      "Compara no painel a dura\xE7\xE3o m\xE9dia por conta, dezena e ros\xE1rio. Atualiza ap\xF3s a ora\xE7\xE3o.",
      "Confronta nella dashboard la durata media per grano, decina e rosario. Aggiorna dopo la preghiera.",
      "In tabula compara tempus medium grani, decadis et Rosarii. Renova post orationem."
    ],
    review: [
      "Open History in the dashboard. Check dates and colours for each mystery before editing the file.",
      "\xD6ffne im Dashboard den Verlauf. Pr\xFCfe Datum und Farben der einzelnen Geheimnisse, bevor du die Datei bearbeitest.",
      "Otw\xF3rz histori\u0119 w panelu. Sprawd\u017A daty i kolory tajemnic przed edycj\u0105 pliku.",
      "Ouvrez l\u2019historique dans le tableau de bord. V\xE9rifiez les dates et les couleurs des myst\xE8res avant de modifier le fichier.",
      "Abre el historial en el panel. Comprueba las fechas y colores de los misterios antes de editar el archivo.",
      "Abre o hist\xF3rico no painel. Confirma as datas e as cores dos mist\xE9rios antes de editar o ficheiro.",
      "Apri la cronologia nella dashboard. Controlla date e colori dei misteri prima di modificare il file.",
      "Aperi historiam in tabula. Antequam fasciculum corrigas, dies et colores mysteriorum inspice."
    ],
    transfer: [
      "Send the plan from the Intentions Editor over Bluetooth. Disconnect, then connect in the dashboard. Open Intentions, review dates and parts and save any changes. With automatic selection the latest start date up to today wins.",
      "\xDCbertrage den Plan im Anliegen-Editor per Bluetooth und trenne die Verbindung. Verbinde dich im Dashboard neu. Pr\xFCfe unter \u201EGebetsanliegen\u201C die Daten und Teile und speichere \xC4nderungen. Die Automatik nimmt das letzte Startdatum bis einschlie\xDFlich heute.",
      "Prze\u015Blij plan z edytora intencji przez Bluetooth i roz\u0142\u0105cz urz\u0105dzenie. Po\u0142\u0105cz si\u0119 w panelu. Sprawd\u017A daty i cz\u0119\u015Bci w intencjach i zapisz zmiany. Automat wybiera ostatni\u0105 dat\u0119 rozpocz\u0119cia do dzisiaj w\u0142\u0105cznie.",
      "Envoyez le programme depuis l\u2019\xE9diteur d\u2019intentions via Bluetooth. D\xE9connectez-vous puis reconnectez-vous au tableau de bord. V\xE9rifiez les dates et parties des intentions et enregistrez les modifications. La s\xE9lection automatique retient la date de d\xE9but la plus r\xE9cente jusqu\u2019\xE0 aujourd\u2019hui inclus.",
      "Env\xEDa el plan desde el editor de intenciones por Bluetooth. Desconecta y vuelve a conectar en el panel. Revisa las fechas y partes en Intenciones y guarda los cambios. La selecci\xF3n autom\xE1tica toma la \xFAltima fecha de inicio hasta hoy inclusive.",
      "Envia o plano pelo editor de inten\xE7\xF5es via Bluetooth. Desliga e volta a ligar no painel. Confirma as datas e as partes nas inten\xE7\xF5es e guarda as altera\xE7\xF5es. A sele\xE7\xE3o autom\xE1tica usa a \xFAltima data de in\xEDcio at\xE9 hoje inclusive.",
      "Invia il piano dall\u2019editor delle intenzioni via Bluetooth. Disconnetti e ricollega nella dashboard. Controlla date e parti nelle intenzioni e salva le modifiche. La selezione automatica usa l\u2019ultima data di inizio fino a oggi incluso.",
      "Mitte ordinem ex editore intentionum per Bluetooth. Solve conexionem et iterum coniunge in tabula. Inspice dies ac partes et serva mutationes. Electio automatica ultimum diem initii usque ad hodiernum diem eligit."
    ],
    nextBead: [
      "Advance through the ten small beads. When voice playback is active, wait for the recording to end.",
      "Gehe die zehn kleinen Perlen durch. Warte bei aktiver Sprachausgabe jeweils das Ende der Aufnahme ab.",
      "Przejd\u017A przez dziesi\u0119\u0107 ma\u0142ych paciork\xF3w. Gdy g\u0142os jest w\u0142\u0105czony, poczekaj na koniec nagrania.",
      "Parcourez les dix petits grains. Si la voix est activ\xE9e, attendez la fin de chaque enregistrement.",
      "Avanza por las diez cuentas peque\xF1as. Con la voz activada, espera al final de cada grabaci\xF3n.",
      "Avan\xE7a pelas dez contas pequenas. Com a voz ativa, espera pelo fim de cada grava\xE7\xE3o.",
      "Avanza lungo i dieci grani piccoli. Se la voce \xE8 attiva, attendi la fine di ogni registrazione.",
      "Per decem grana parva procede. Si vox activa est, finem cuiusque vocis exspecta."
    ],
    finishPrayer: [
      "Press once more to finish the rosary. Check the completed prayer in History.",
      "Dr\xFCcke noch einmal, um den Rosenkranz abzuschlie\xDFen. Pr\xFCfe das abgeschlossene Gebet im Verlauf.",
      "Naci\u015Bnij ponownie, aby zako\u0144czy\u0107 r\xF3\u017Caniec. Sprawd\u017A modlitw\u0119 w historii.",
      "Appuyez \xE0 nouveau pour terminer le chapelet. V\xE9rifiez la pri\xE8re dans l\u2019historique.",
      "Pulsa otra vez para terminar el rosario. Comprueba la oraci\xF3n en el historial.",
      "Prime novamente para terminar o ros\xE1rio. Confirma a ora\xE7\xE3o no hist\xF3rico.",
      "Premi di nuovo per finire il rosario. Controlla la preghiera nella cronologia.",
      "Iterum preme ut Rosarium absolvas. Inspice orationem perfectam in historia."
    ],
    components: [
      "Choose backup contents",
      "Umfang der Sicherung",
      "Wyb\xF3r danych kopii",
      "Contenu de la sauvegarde",
      "Contenido de la copia",
      "Conte\xFAdo da c\xF3pia",
      "Contenuto del backup",
      "Quae in copia serventur"
    ],
    componentsHelp: [
      "Select statistics and settings, history and any available intention data. Confirm and check the downloaded ZIP. When restoring, select only what you want to replace. Reset clears the selected data permanently.",
      "W\xE4hle Statistik und Einstellungen, Verlauf und gegebenenfalls Anliegen aus. Best\xE4tige und pr\xFCfe das heruntergeladene ZIP-Archiv. W\xE4hle beim Wiederherstellen nur die Daten, die du ersetzen m\xF6chtest. Ein Reset l\xF6scht die Auswahl endg\xFCltig.",
      "Zaznacz statystyki i ustawienia, histori\u0119 oraz dost\u0119pne intencje. Potwierd\u017A i sprawd\u017A pobrany plik ZIP. Przywracaj tylko dane, kt\xF3re chcesz zast\u0105pi\u0107. Reset trwale usuwa zaznaczone dane.",
      "Cochez les statistiques et r\xE9glages, l\u2019historique et les intentions disponibles. Confirmez et v\xE9rifiez le ZIP t\xE9l\xE9charg\xE9. Restaurez uniquement les donn\xE9es \xE0 remplacer. La r\xE9initialisation efface d\xE9finitivement la s\xE9lection.",
      "Marca estad\xEDsticas y ajustes, historial e intenciones disponibles. Confirma y comprueba el ZIP descargado. Restaura solo los datos que quieras sustituir. El reinicio de datos borra la selecci\xF3n de forma permanente.",
      "Seleciona estat\xEDsticas e defini\xE7\xF5es, hist\xF3rico e inten\xE7\xF5es dispon\xEDveis. Confirma e verifica o ZIP transferido. Restaura apenas os dados a substituir. A reposi\xE7\xE3o elimina definitivamente os dados selecionados.",
      "Seleziona statistiche e impostazioni, cronologia e intenzioni disponibili. Conferma e controlla lo ZIP scaricato. Ripristina solo i dati da sostituire. Il reset elimina definitivamente i dati selezionati.",
      "Elige numeros et optiones, historiam et intentiones praesentes. Confirma et inspice fasciculum ZIP receptum. Restitue tantum quae substituere vis. Repositio res electas omnino delet."
    ],
    entry: [
      "Correct a record",
      "Eintrag korrigieren",
      "Poprawianie wpisu",
      "Corriger une entr\xE9e",
      "Corregir un registro",
      "Corrigir um registo",
      "Correggere una voce",
      "Orationem scriptam emendare"
    ],
    entryHelp: [
      "Choose Edit. Set the local date and time, prayer, part and intention flag. For an undated entry check the proposed time before saving. Save the changes to a file or transfer them back to the device.",
      "W\xE4hle \u201EBearbeiten\u201C. Stelle Ortsdatum, Uhrzeit, Gebet, Teil und das H\xE4kchen f\xFCr ein Anliegen ein. Pr\xFCfe bei undatierten Eintr\xE4gen die vorgeschlagene Zeit. Speichere die \xC4nderungen anschlie\xDFend in einer Datei oder \xFCbertrage sie ans Ger\xE4t.",
      "Wybierz edycj\u0119. Ustaw lokaln\u0105 dat\u0119 i godzin\u0119, modlitw\u0119, cz\u0119\u015B\u0107 i znacznik intencji. Przy wpisie bez daty sprawd\u017A proponowany czas. Zapisz zmiany w pliku lub prze\u015Blij je do urz\u0105dzenia.",
      "Choisissez Modifier. R\xE9glez la date et l\u2019heure locales, la pri\xE8re, la partie et la case d\u2019intention. Pour une entr\xE9e sans date, v\xE9rifiez l\u2019heure propos\xE9e. Enregistrez les modifications dans un fichier ou envoyez-les \xE0 l\u2019appareil.",
      "Selecciona Editar. Ajusta la fecha y hora locales, oraci\xF3n, parte y casilla de intenci\xF3n. Si falta la fecha, revisa la hora propuesta. Guarda los cambios en un archivo o env\xEDalos al dispositivo.",
      "Seleciona Editar. Define a data e hora locais, a ora\xE7\xE3o, a parte e a op\xE7\xE3o de inten\xE7\xE3o. Se faltar a data, verifica a hora sugerida. Guarda as altera\xE7\xF5es num ficheiro ou envia-as para o dispositivo.",
      "Scegli Modifica. Imposta data e ora locali, preghiera, parte e casella dell\u2019intenzione. Se manca la data, verifica l\u2019ora proposta. Salva le modifiche in un file o inviale al dispositivo.",
      "Elige Emenda. Constitue diem et horam localem, orationem, partem et signum intentionis. Si dies deest, horam propositam inspice. Serva mutationes in fasciculo vel ad instrumentum mitte."
    ]
  };
  var words = (lang) => (key) => messages[key][languages.indexOf(lang)];
  function language(value) {
    return languages.find((lang) => lang === value) ?? "en";
  }

  // src/profiles.ts
  var models = [
    { id: "esp32-c3-01", name: "ESP32-C3 \xB7 1.28\u2033", shape: "round", size: "240 \xD7 240", audio: false },
    { id: "esp32-s3-touch-amoled-1-75", name: "ESP32-S3 AMOLED \xB7 1.75\u2033", shape: "round", size: "466 \xD7 466", audio: true },
    { id: "esp32-s3-touch-amoled-1-8-portrait", name: "Waveshare ESP32-S3 Touch AMOLED \xB7 1.8\u2033 V2", shape: "portrait", size: "368 \xD7 448", audio: true },
    { id: "esp32-s3-touch-amoled-1-8-landscape", name: "Waveshare ESP32-S3 Touch AMOLED \xB7 1.8\u2033 V2", shape: "landscape", size: "448 \xD7 368", audio: true }
  ];
  function currentModel() {
    let id = new URLSearchParams(location.search).get("device");
    try {
      id ??= localStorage.getItem("sr-model");
    } catch {
    }
    return models.find((m) => m.id === id) ?? models[2];
  }
  function remember(id) {
    try {
      localStorage.setItem("sr-model", id);
    } catch {
    }
  }
  function preview(labels) {
    const model = currentModel();
    const root = document.documentElement;
    root.dataset.shape = model.shape;
    root.dataset.audio = String(model.audio);
    const views = document.querySelector(".stage #view-control");
    const picker = document.querySelector(views ? "#language-control" : "#howto-language-control");
    const label = document.createElement("label");
    label.className = "sr-model";
    const caption = document.createElement("span");
    const select = document.createElement("select");
    select.id = "model";
    label.append(caption, select);
    if (views) {
      views.closest("label").before(label);
      const lang = new URLSearchParams(location.search).get("lang");
      if (lang && Array.from(picker.options).some((o) => o.value === lang && !o.disabled)) picker.value = lang;
    } else document.querySelector("main").before(label);
    function translate() {
      const t = labels(picker.value);
      caption.textContent = t.device;
      select.replaceChildren(...models.map((m) => new Option(m.name.replace("ESP32-S3 Touch ", "") + " \xB7 " + t[m.shape], m.id, false, m === model)));
    }
    select.onchange = () => {
      remember(select.value);
      const url = new URL(location.href);
      url.searchParams.set("device", select.value);
      url.searchParams.set("lang", picker.value);
      location.assign(url.href);
    };
    picker.addEventListener("change", translate);
    addEventListener("load", translate);
    if (!views) new MutationObserver(translate).observe(root, { attributes: true, attributeFilter: ["lang"] });
    translate();
    if (model.shape !== "round") {
      const rotations = model.shape === "portrait" ? ["0\xB0", "180\xB0", "Auto"] : ["90\xB0", "270\xB0", "Auto"];
      document.querySelectorAll(".settings__orientation-roller span").forEach((row, i) => {
        row.textContent = rotations[i] ?? "";
      });
      for (const beads of document.querySelectorAll(".beads")) {
        const draw2 = () => layout(beads, model.shape === "portrait");
        new MutationObserver(draw2).observe(beads, { childList: true });
        draw2();
      }
    }
    if (!model.audio || !views && !document.querySelector(".nav-stage")) return;
    const screen2 = document.querySelector(".screen");
    for (const key of ["audio", "auto"]) {
      views?.add(new Option("", key), views.querySelector('option[value="intentions"]'));
      const panel = document.createElement("div");
      panel.className = "screen-panel sr-sound";
      panel.dataset.screen = key;
      panel.setAttribute("aria-hidden", "true");
      panel.innerHTML = key === "audio" ? `<strong data-label="l059"></strong>
       <label><span data-label="l060"></span><input type="checkbox" role="switch" checked></label>
       <label><input type="range" min="0" max="100" value="60"><output>60%</output></label>` : `<strong data-label="l061"></strong>
       <label><span data-label="l062"></span><input type="checkbox" role="switch"></label>
       <label><span data-label="l063"></span><input type="checkbox" role="switch"></label>`;
      panel.querySelectorAll("label").forEach((el2) => {
        for (const type of ["pointerdown", "touchstart", "mousedown", "click"]) el2.addEventListener(type, (e) => e.stopPropagation());
      });
      const slider = panel.querySelector("[type=range]");
      if (slider) slider.oninput = () => {
        panel.querySelector("output").value = slider.value + "%";
      };
      screen2.append(panel);
    }
  }
  function soundLabels(text) {
    if (document.documentElement.dataset.audio !== "true") return;
    for (const el2 of document.querySelectorAll(".sr-sound [data-label]")) {
      el2.textContent = text(el2.dataset.label);
    }
    for (const [key, id] of [["audio", "l059"], ["auto", "l061"]]) {
      const option = document.querySelector('#view-control option[value="' + key + '"]');
      if (option) option.textContent = text(id);
    }
    const slider = document.querySelector(".sr-sound [type=range]");
    slider?.setAttribute("aria-label", text("l059") + " (%)");
    const bell = document.querySelector('[id$="settings2-option-haptic"]');
    if (bell) bell.textContent = text("l064");
  }
  function layout(beads, portrait) {
    const n = beads.childElementCount;
    if (n !== 59 && n !== 22) return;
    const w = portrait ? 368 : 448, h = portrait ? 448 : 368;
    const scale = (x) => Math.floor(x * 368 / 240);
    const m = scale(14), r = scale(36), a = m + r, b = w - a, c = h - a;
    const path2 = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const arc = " A" + r + " " + r + " 0 0 1 ";
    path2.setAttribute("d", "M" + w / 2 + " " + (h - m) + " H" + a + arc + m + " " + c + " V" + a + arc + a + " " + m + " H" + b + arc + (w - m) + " " + a + " V" + c + arc + b + " " + (h - m) + " Z");
    const total = path2.getTotalLength(), start = h / 2 + scale(62);
    Array.from(beads.children).forEach((el2, i) => {
      const j = i - 1;
      const point = n === 22 ? i === 0 ? { x: w / 2, y: (h - m + h / 2 + scale(54)) / 2 } : path2.getPointAtLength(total * ((Math.floor(j / 3) + 0.5) / 7 + (j % 3 - 1) * 13 / 360)) : i < 4 ? { x: w / 2, y: start + i * (h - m - (portrait ? scale(18) : 0) - start) / (portrait ? 3 : 4) } : path2.getPointAtLength(total * (i - 4) / 55);
      const d = scale(i === 0 || n === 59 && (i - 4) % 11 === 0 ? 10 : 8);
      Object.assign(el2.style, {
        left: 100 * (point.x - d / 2) / w + "%",
        top: 100 * (point.y - d / 2) / h + "%",
        width: 100 * d / w + "%",
        height: 100 * d / h + "%"
      });
    });
  }

  // src/manual.ts
  var dashboard = "https://drlechk.github.io/smartrosary-dashboard/";
  function chapters(model, lang) {
    const t = words(lang);
    const copy = window.SmartRosaryHowtoI18n.dictionaries[lang].tutorials;
    const point = (image, body) => {
      const source = copy.nav.points[image];
      return { image, title: source.title, body: body ?? source.body };
    };
    const page = (image, title, body) => ({
      image,
      title: t(title),
      body: t(body),
      link: image === "backupOptions" ? dashboard + "#overviewTitle" : image === "entryOptions" ? "https://drlechk.github.io/smartrosary-history-editor/" : image.endsWith("Title") ? dashboard + "#" + image : "https://drlechk.github.io/smartrosary-" + (image === "listen" ? "audio" : image) + "/"
    });
    const prayer = (start, end) => copy.praying.steps.slice(start, end).map((step, i) => {
      const index = start + i;
      const body = model.audio && index === 6 ? t("nextBead") : model.audio && index === 9 ? t("finishPrayer") : step.body;
      return { image: "praying" + index, title: step.title, body };
    });
    const guide = [];
    function add(id, ...items) {
      guide.push({ id, items });
    }
    add(
      "intro",
      { image: "settings7", title: model.name + " \xB7 " + model.size, body: t("modelTip") + " " + model.id },
      { image: "onoff2", title: t("power"), body: model.audio ? t("s3power") : copy.onoff.steps[0].body + " " + copy.onoff.steps[3].body },
      { image: "charging1", title: t("charge"), body: t("plug") }
    );
    add(
      "nav",
      point("rosary", t("directions")),
      point("mysteries", t("wheel")),
      point("mystery"),
      { image: "wallpaper", title: copy.nav.points.wallpaper.title, body: t("wall") }
    );
    add("rosary", { image: "praying0", title: t("rosary"), body: t("turn") }, ...prayer(2, 10));
    add("mercy", { image: "mercy", title: t("mercy"), body: t("mercySteps") });
    add("peace", ...prayer(10, 15));
    add(
      "intent",
      point("intentions"),
      point("intentionsList"),
      page("intentions-editor", "intent", "plan"),
      page("intentionsTitle", "intent", "transfer")
    );
    add(
      "stats",
      point("statsHistory", t("chart") + " " + copy.nav.historyHint),
      ...["statsDurations", "statsTotals", "statsSets", "statsParts"].map((key) => point(key)),
      page("avgTitle", "stats", "averages")
    );
    add(
      "settings",
      point("settings1"),
      model.audio ? { image: "bell", title: t("bell"), body: t("bellHelp") } : point("settings2"),
      point("settings6"),
      point("datetime", t("time")),
      point("settings3"),
      point("settings4"),
      point("settings5", model.shape === "round" ? void 0 : t("orientation")),
      point("settings7")
    );
    if (model.audio) add(
      "voice",
      { image: "audio", title: t("voice"), body: t("voiceHelp") },
      { image: "auto", title: t("auto"), body: t("autoHelp") },
      page("listen", "listen", "listenHelp")
    );
    add(
      "web",
      { image: "consent", title: t("connect"), body: t("connectHelp") },
      page("settingsTitle", "settings", "config"),
      page("rcTitle", "remote", "remoteHelp"),
      page("wpTitle", "screen", "wall")
    );
    add(
      "maintenance",
      page("overviewTitle", "backup", "backupHelp"),
      page("backupOptions", "components", "componentsHelp"),
      page("historyTitle", "stats", "review"),
      page("history-editor", "editor", "editHelp"),
      page("entryOptions", "entry", "entryHelp"),
      page("web-installer", "installer", "installHelp")
    );
    add("trouble", { image: "settings7", title: t("trouble"), body: t("fix") });
    return guide;
  }
  function screenshot(row, lang, shape = "round") {
    const hardwareDependent = !row.link || row.image.endsWith("Title") || row.image === "intentions-editor";
    const folder = shape !== "round" && hardwareDependent ? shape + "/" : "";
    return "screens/" + lang + "/" + folder + row.image + ".webp";
  }
  function el(tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }
  function manual(root) {
    const params = new URLSearchParams(location.search);
    const selector = document.querySelector("#howto-language-control");
    const lang = language(params.get("lang") || navigator.language.split("-")[0] || "en");
    const t = words(lang);
    document.documentElement.lang = lang;
    selector.value = lang;
    selector.addEventListener("change", () => {
      const url = new URL(location.href);
      url.searchParams.set("lang", selector.value);
      location.assign(url);
    });
    document.title = t("manual") + " \xB7 Smart Rosary";
    const hero = el("section");
    hero.className = "manual-hero";
    hero.append(el("h1", t("manual")), el("p", t("note")));
    const controls = el("div");
    controls.className = "manual-tools";
    const choice = el("select");
    choice.id = "model";
    for (const model2 of models) choice.add(new Option(model2.name.replace("ESP32-S3 Touch ", "") + " \xB7 " + t(model2.shape), model2.id));
    const search = el("input");
    search.type = "search";
    search.placeholder = t("search");
    const jump = el("select");
    function field(key, input) {
      const label = el("label", t(key));
      label.append(input);
      return label;
    }
    controls.append(field("device", choice), field("search", search), field("section", jump));
    const layout2 = el("div"), menu = el("nav"), content = el("div"), empty = el("p", t("nothing"));
    menu.setAttribute("aria-label", t("section"));
    empty.setAttribute("role", "status");
    layout2.className = "manual-layout";
    layout2.append(menu, content);
    const zoom = el("dialog"), close = el("button", t("close")), photo = el("img"), caption = el("h2");
    zoom.setAttribute("aria-label", t("enlarge"));
    close.onclick = () => zoom.close();
    zoom.addEventListener("click", (e) => {
      if (e.target === zoom) zoom.close();
    });
    zoom.append(close, photo, caption);
    root.append(hero, controls, layout2, empty, zoom);
    let model = currentModel();
    choice.value = model.id;
    const urlFor = (chapter) => {
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      url.searchParams.set("device", model.id);
      url.hash = chapter;
      return url;
    };
    function updateUrl(chapter) {
      if (location.protocol !== "file:") history.replaceState(null, "", urlFor(chapter));
    }
    updateUrl(location.hash);
    const fold = (value) => value.toLocaleLowerCase(lang).normalize("NFD").replace(/\p{Mark}/gu, "");
    function mark() {
      const id = location.hash.slice(1) || "intro";
      for (const a of menu.querySelectorAll("a")) {
        if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      }
      jump.value = id;
    }
    function display() {
      const filter = fold(search.value.trim());
      menu.replaceChildren();
      content.replaceChildren();
      jump.replaceChildren();
      for (const chapter of chapters(model, lang)) {
        const title = t(chapter.id);
        const items = chapter.items.filter((item) => fold([title, item.title, item.body].join(" ")).includes(filter));
        if (!items.length) continue;
        const link = el("a", title);
        link.href = urlFor(chapter.id).href;
        menu.append(link);
        jump.add(new Option(title, chapter.id));
        const section = el("section");
        section.id = chapter.id;
        section.append(el("h2", title));
        for (const row of items) {
          const article = el("article");
          const button = el("button");
          button.type = "button";
          button.setAttribute("aria-label", t("enlarge") + " \xB7 " + row.title);
          const pic = el("img");
          const web = Boolean(row.link);
          pic.loading = "lazy";
          pic.src = screenshot(row, lang, model.shape);
          pic.alt = row.title;
          pic.className = web ? "web-shot" : "display-shot " + model.shape;
          button.append(pic);
          button.onclick = () => {
            photo.className = pic.className;
            photo.src = pic.src;
            photo.alt = pic.alt;
            caption.textContent = row.title;
            zoom.showModal();
          };
          const description = el("div");
          description.append(el("h3", row.title), el("p", row.body));
          if (row.link) {
            const a = el("a", t("open") + " \u2197");
            const destination = new URL(row.link);
            destination.searchParams.set(row.image === "listen" ? "ui" : "lang", lang);
            a.href = destination.href;
            a.setAttribute("aria-label", t("open") + " \xB7 " + row.title);
            description.append(a);
          }
          article.append(button, description);
          section.append(article);
        }
        content.append(section);
      }
      empty.hidden = content.childElementCount > 0;
      if (!menu.querySelector('[href$="#' + CSS.escape(location.hash.slice(1) || "intro") + '"]')) {
        updateUrl(content.firstElementChild?.id || "");
      }
      mark();
    }
    choice.onchange = () => {
      model = models.find((m) => m.id === choice.value);
      remember(model.id);
      updateUrl(location.hash);
      choice.dispatchEvent(new Event("modelchange", { bubbles: true }));
      display();
    };
    search.addEventListener("input", display);
    jump.addEventListener("change", () => {
      location.hash = jump.value;
    });
    addEventListener("hashchange", mark);
    display();
    if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }

  // src/main.ts
  var pages = [
    ["010_onoff.html", "power"],
    ["011_charging.html", "charge"],
    ["020_nav.html", "nav"],
    ["030_praying.html", "prayer"]
  ];
  function setupNavigation() {
    const picker = document.querySelector("#howto-language-control");
    const tabs = document.querySelector("#tutorials");
    const select = document.querySelector("#howto-selector");
    const book = document.querySelector("#manual-link");
    const mobile = document.querySelector("#screen-picker");
    const current = location.pathname.split("/").pop();
    const urlFor = (file) => {
      const url = new URL(file, location.href);
      url.searchParams.set("lang", picker.value);
      const device2 = document.querySelector("#model")?.value;
      if (device2) url.searchParams.set("device", device2);
      return url.href;
    };
    function render() {
      const t = words(language(picker.value));
      tabs.setAttribute("aria-label", t("learn"));
      select.setAttribute("aria-label", t("learn"));
      tabs.replaceChildren();
      select.replaceChildren();
      for (const [file, key] of pages) {
        const a = document.createElement("a");
        a.href = urlFor(file);
        a.textContent = t(key);
        if (file === current) a.setAttribute("aria-current", "page");
        tabs.append(a);
        select.add(new Option(t(key), file, false, current === file));
      }
      if (current === "guide.html") {
        book.setAttribute("aria-current", "page");
        select.add(new Option(t("manual"), "guide.html", false, true));
      }
      book.href = urlFor("guide.html");
      book.title = t("manual");
      book.setAttribute("aria-label", t("manual"));
      book.querySelector("span").textContent = t("manual");
      if (mobile) mobile.setAttribute("aria-label", t("screen"));
      picker.setAttribute("aria-label", t("language"));
    }
    select.onchange = () => location.assign(urlFor(select.value));
    picker.addEventListener("change", render);
    document.addEventListener("modelchange", render);
    window.addEventListener("load", render, { once: true });
    render();
    if (mobile) {
      const map = document.getElementById("nav-map");
      const sync = () => {
        mobile.replaceChildren();
        map.querySelectorAll(".nav-map__item").forEach((item, index) => {
          const title = item.getAttribute("aria-label") ?? "";
          item.title = title;
          mobile.add(new Option(title, String(index), false, item.hasAttribute("aria-current")));
        });
      };
      sync();
      new MutationObserver(sync).observe(map, { childList: true });
      mobile.onchange = () => map.querySelectorAll(".nav-map__item")[mobile.selectedIndex]?.click();
    }
    document.addEventListener("keydown", (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return;
      const direction = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" }[e.key];
      if (!direction) return;
      const id = mobile ? "nav-device-" + direction : direction === "left" ? "howto-prev" : direction === "right" ? "howto-next" : "";
      const target2 = document.getElementById(id);
      if (target2 && !target2.hasAttribute("disabled") && !target2.hidden) {
        e.preventDefault();
        target2.click();
      }
    });
  }
  addEventListener("DOMContentLoaded", () => {
    const root = document.getElementById("manual");
    if (root) manual(root);
    enableTheme();
    setupNavigation();
  });
  if (document.querySelector(".howto-stage,.nav-stage")) {
    preview((lang) => {
      const t = words(language(lang));
      return { device: t("device"), round: t("round"), portrait: t("portrait"), landscape: t("landscape") };
    });
    const model = currentModel();
    Object.assign(window, { soundLabels, profileCopy(key, lang) {
      const t = words(language(lang));
      if (model.audio) {
        if (key === "audio") return { title: t("voice"), body: t("voiceHelp") };
        if (key === "auto") return { title: t("auto"), body: t("autoHelp") };
        if (key === "settings2") return { title: t("bell"), body: t("bellHelp") };
        if (key === "off") return { title: t("power"), body: t("s3power") };
        if (key === "prayer6") return { body: t("nextBead") };
        if (key === "prayer9") return { body: t("finishPrayer") };
      }
      if (model.shape !== "round") {
        if (key === "settings5") return { body: t("orientation") };
        if (key === "plug") return { body: t("plug") };
      }
      return void 0;
    } });
  }
})();
