// Generated from src/main.ts. Run npm run compile after editing.
"use strict";
(() => {
  // src/project-links.ts
  var projectLabels = {
    "en": [
      "Privacy",
      "About us"
    ],
    "de": [
      "Datenschutz",
      "\xDCber uns"
    ],
    "pl": [
      "Prywatno\u015B\u0107",
      "O nas"
    ],
    "fr": [
      "Confidentialit\xE9",
      "\xC0 propos"
    ],
    "es": [
      "Privacidad",
      "Sobre nosotros"
    ],
    "pt": [
      "Privacidade",
      "Sobre n\xF3s"
    ],
    "it": [
      "Privacy",
      "Chi siamo"
    ],
    "la": [
      "De notitiis privatis",
      "De nobis"
    ]
  };
  function projectLinks() {
    const language2 = document.documentElement.lang.toLowerCase().split("-")[0] || "en";
    const page = ["en", "pl", "de", "fr", "pt", "es"].includes(language2) ? language2 : "en";
    const labels = projectLabels[language2] ?? projectLabels.en;
    const base = "https://drlechk.github.io/smartrosary/";
    for (const group of document.querySelectorAll(".sr-project-links")) {
      const links = group.querySelectorAll("a");
      for (const [i, prefix] of ["", "privacy-", "about-"].entries()) {
        const link = links[i];
        if (!link) continue;
        link.textContent = ["Smart Rosary", ...labels][i];
        link.href = base + prefix + page + ".html";
        link.hreflang = page;
      }
    }
  }
  addEventListener("DOMContentLoaded", () => {
    projectLinks();
    new MutationObserver(projectLinks).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });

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
      if (anchor.hreflang || /\/(?:guide|dashboard|companion)-[a-z]{2}\.html$/.test(url.pathname)) continue;
      const appDownload = url.pathname === "/smartrosary/app.html";
      const targetLang = appDownload && (lang === "la" || lang === "it") ? "en" : lang;
      url.searchParams.set(url.pathname.includes("/smartrosary-audio/") ? "ui" : "lang", targetLang);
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
  var cable = document.querySelector(".usbc-cable");
  var target = null;
  function draw() {
    const matrix = svg?.getScreenCTM()?.inverse();
    if (!matrix || !path || !card || !device || !target) return;
    const box = card.getBoundingClientRect();
    const body = device.getBoundingClientRect();
    const end = target.getBoundingClientRect();
    const kind = target.matches(".battery") ? "battery" : target.matches(".device__knob-hit,.sr-aux-key") ? "key" : "plug";
    const point = (a, b) => new DOMPoint(a, b).matrixTransform(matrix);
    path.setAttribute("d", calloutPath(box, body, end, document.documentElement.dataset.shape, kind, point));
  }
  function calloutPath(box, body, end, shape, kind, point) {
    const x = end.left + end.width / 2;
    const y = end.top + end.height / 2;
    const width = box.right - box.left;
    const height = box.bottom - box.top;
    const inset = Math.min(48, width * 0.145);
    const clearance = Math.min(48, height * 0.25);
    const stacked = box.bottom <= body.top && box.left < body.left + body.width && box.right > body.left;
    if (shape === "portrait" && kind === "key") {
      const tip2 = point(end.right + 4, y);
      if (stacked) {
        const lane2 = body.left + body.width + 16;
        const start3 = point(Math.min(box.right - inset, lane2), box.bottom);
        const bend = point(lane2, (box.bottom + body.top) / 2);
        const detour2 = start3.x === bend.x ? "" : ` V${bend.y} H${bend.x}`;
        return `M${start3.x} ${start3.y}${detour2} V${tip2.y} H${tip2.x}`;
      }
      const start2 = point(box.left, Math.max(box.top + clearance, Math.min(box.bottom - clearance, y)));
      const lane = point((box.left + end.right) / 2, y);
      const detour = start2.y === tip2.y ? "" : ` H${lane.x} V${tip2.y}`;
      return `M${start2.x} ${start2.y}${detour} H${tip2.x}`;
    }
    if (stacked) {
      const avoidCable = shape === "landscape" && kind !== "key";
      const avoidCrown = shape === "round" && kind === "battery";
      const lane = avoidCable || avoidCrown ? body.left + body.width * 0.66 : x;
      const startX = Math.max(box.left + inset, Math.min(box.right - inset, lane));
      if (startX === x) {
        const start3 = point(x, box.bottom);
        return `M${start3.x} ${start3.y} V${point(x, end.top - 4).y}`;
      }
      const fromLeft2 = startX < x;
      const edge2 = fromLeft2 ? end.left - 4 : end.right + 4;
      const start2 = point(fromLeft2 ? Math.min(startX, edge2 - 24) : Math.max(startX, edge2 + 24), box.bottom);
      const side = point(edge2, y);
      return `M${start2.x} ${start2.y} V${side.y} H${side.x}`;
    }
    const fromLeft = box.right <= body.left;
    const edge = fromLeft ? box.right : box.left;
    if (kind === "plug" && shape === "round") {
      const lane = Math.min(body.top - 36, box.top + height / 2);
      const start2 = point(edge, Math.max(box.top + clearance, lane));
      const above = point(x, end.top - 4);
      return `M${start2.x} ${start2.y} H${above.x} V${above.y}`;
    }
    if (fromLeft && kind === "plug" || kind === "key") {
      const start2 = point(edge, Math.min(body.top - 32, box.top + Math.min(64, height * 0.38)));
      const above = point(x, end.top - 4);
      return `M${start2.x} ${start2.y} H${above.x} V${above.y}`;
    }
    const tip = point(fromLeft ? end.left - 4 : end.right + 4, y);
    if (y >= box.top + clearance && y <= box.bottom - clearance) {
      return `M${point(edge, y).x} ${tip.y} H${tip.x}`;
    }
    if (y < box.top - 24 || y > box.bottom + 24) {
      const start2 = point(edge + (fromLeft ? -1 : 1) * width * 0.28, y < box.top ? box.top : box.bottom);
      return `M${start2.x} ${start2.y} V${tip.y} H${tip.x}`;
    }
    const start = point(edge, (box.top + box.bottom) / 2);
    const vertical = point(x, y < (box.top + box.bottom) / 2 ? end.top + end.height + 4 : end.top - 4);
    return `M${start.x} ${start.y} H${vertical.x} V${vertical.y}`;
  }
  if (svg && card && device) {
    const observer = new ResizeObserver(draw);
    for (const element of [svg, card, device]) observer.observe(element);
    document.addEventListener("sr-callout", (event) => {
      target = event.detail;
      device.classList.toggle("sr-show-battery", target.matches(".battery"));
      draw();
    });
    const followCable = () => {
      draw();
      if (cable?.getAnimations().some((animation) => animation.playState === "running")) {
        requestAnimationFrame(followCable);
      }
    };
    cable?.addEventListener("transitionstart", followCable);
    cable?.addEventListener("transitionend", draw);
  }

  // src/step-cards.ts
  function stepCards(container, steps) {
    const cards = steps.map(({ title, body }) => {
      const card2 = document.createElement("div");
      const heading = document.createElement("h1");
      const text = document.createElement("p");
      heading.textContent = title;
      text.textContent = body;
      card2.append(heading, text);
      card2.setAttribute("aria-hidden", "true");
      return { card: card2, heading, text };
    });
    container.replaceChildren(...cards.map((item) => item.card));
    let active;
    return (index) => {
      const next = cards[index];
      if (!next || next === active) return;
      if (active) {
        active.card.setAttribute("aria-hidden", "true");
        active.heading.removeAttribute("id");
        active.text.removeAttribute("id");
      }
      next.heading.id = "howto-step-title";
      next.text.id = "howto-step-body";
      next.card.removeAttribute("aria-hidden");
      active = next;
    };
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
    quickPanel: ["Quick settings", "Schnelleinstellungen", "Szybkie ustawienia", "R\xE9glages rapides", "Ajustes r\xE1pidos", "Defini\xE7\xF5es r\xE1pidas", "Impostazioni rapide", "Optiones celeres"],
    quickHelp: ["On the prayer screen, pull the top grip down. Drag a circle to adjust the value or tap it for a larger slider. Depending on the model you can toggle sound, cues, reading or vibration. Swipe up to close.", "Ziehe auf dem Gebetsbildschirm den oberen Griff herunter. Ziehe direkt am Kreis oder tippe ihn f\xFCr einen gr\xF6\xDFeren Regler an. Je nach Modell kannst du Ton, Hinweist\xF6ne, Vorlesen oder Vibration umschalten. Wische zum Schlie\xDFen nach oben.", "Na ekranie modlitwy poci\u0105gnij g\xF3rny uchwyt w d\xF3\u0142. Przesu\u0144 palcem po kole lub dotknij go, aby otworzy\u0107 du\u017Cy suwak. Zale\u017Cnie od modelu mo\u017Cesz w\u0142\u0105czy\u0107 d\u017Awi\u0119k, sygna\u0142y, czytanie lub wibracje. Przesu\u0144 w g\xF3r\u0119, aby zamkn\u0105\u0107.", "Sur l\u2019\xE9cran de pri\xE8re, tirez la poign\xE9e sup\xE9rieure vers le bas. Faites glisser le doigt sur le cercle ou touchez-le pour agrandir le curseur. Selon le mod\xE8le, activez le son, les signaux, la lecture ou les vibrations. Balayez vers le haut pour fermer.", "En la pantalla de oraci\xF3n, baja el tirador superior. Desliza el dedo sobre el c\xEDrculo o t\xF3calo para ampliar el control. Seg\xFAn el modelo, activa el sonido, los avisos, la lectura o la vibraci\xF3n. Desliza hacia arriba para cerrar.", "No ecr\xE3 de ora\xE7\xE3o, puxe a pega superior para baixo. Deslize o dedo sobre o c\xEDrculo ou toque para ampliar o controlo. Conforme o modelo, ative o som, os avisos, a leitura ou a vibra\xE7\xE3o. Deslize para cima para fechar.", "Nella schermata di preghiera trascina la maniglia in alto verso il basso. Scorri sul cerchio o toccalo per ingrandire il cursore. In base al modello puoi attivare audio, segnali, lettura o vibrazione. Scorri verso l\u2019alto per chiudere.", "In pagina orationis ansam superiorem deorsum trahe. Digitum per circulum trahe vel circulum tange ut regulam maiorem aperias. Pro instrumento sonum, signa, lectionem vel vibrationem regere potes. Sursum trahe ut claudas."],
    quickLight: ["Screen brightness", "Displayhelligkeit", "Jasno\u015B\u0107 ekranu", "Luminosit\xE9 de l\u2019\xE9cran", "Brillo de la pantalla", "Brilho do ecr\xE3", "Luminosit\xE0 dello schermo", "Splendor velamenti"],
    quickLightHelp: ["The slider shows 0\u2013100%. At 0% the panel still runs at 10% so the screen remains visible. Swipe right to go back.", "Der Regler zeigt 0 bis 100 %. Bei 0 % bleiben 10 % Displayhelligkeit erhalten, damit du den Bildschirm noch siehst. Wische nach rechts, um zur\xFCckzukehren.", "Suwak pokazuje 0\u2013100%. Przy 0% ekran zachowuje jasno\u015B\u0107 10%, aby pozosta\u0142 widoczny. Przesu\u0144 w prawo, aby wr\xF3ci\u0107.", "Le curseur indique 0 \xE0 100 %. \xC0 0 %, l\u2019\xE9cran conserve une luminosit\xE9 de 10 % pour rester visible. Balayez vers la droite pour revenir.", "El control indica del 0 al 100 %. Al 0 %, la pantalla conserva un brillo del 10 % para seguir visible. Desliza hacia la derecha para volver.", "O controlo indica 0 a 100 %. A 0 %, o ecr\xE3 mant\xE9m 10 % de brilho para continuar vis\xEDvel. Deslize para a direita para voltar.", "Il cursore indica da 0 a 100%. Allo 0% lo schermo mantiene il 10% di luminosit\xE0 per restare visibile. Scorri a destra per tornare.", "Regula ab 0 ad 100 % procedit. Ad 0 % velamentum 10 % splendoris retinet ut visibile maneat. Dextrorsum trahe ut redeas."],
    quickGallery: ["Wallpaper gallery", "Hintergrundgalerie", "Galeria tapet", "Galerie de fonds", "Galer\xEDa de fondos", "Galeria de fundos", "Galleria degli sfondi", "Imagines"],
    quickGalleryHelp: ["Tap Background. Swipe sideways or drag the page slider. Tap a thumbnail to choose it or swipe up to leave the picture unchanged.", "Tippe auf \u201EHintergrund\u201C. Bl\xE4ttere seitlich oder ziehe den Seitenregler. Tippe auf das gew\xFCnschte Bild oder wische nach oben, um das bisherige Bild zu behalten.", "Dotknij t\u0142a. Przesuwaj palcem na boki lub u\u017Cyj suwaka stron. Dotknij miniatury, aby j\u0105 wybra\u0107, albo przesu\u0144 w g\xF3r\u0119, aby zachowa\u0107 bie\u017C\u0105ce t\u0142o.", "Touchez le fond. Balayez de c\xF4t\xE9 ou d\xE9placez le curseur de page. Touchez une miniature pour la choisir ou balayez vers le haut pour conserver le fond actuel.", "Toca el fondo. Desliza hacia los lados o mueve el control de p\xE1gina. Toca una miniatura para elegirla o desliza hacia arriba para conservar el fondo actual.", "Toque no fundo. Deslize para os lados ou mova o controlo de p\xE1gina. Toque numa miniatura para a escolher ou deslize para cima para manter o fundo atual.", "Tocca lo sfondo. Scorri lateralmente o trascina il cursore di pagina. Tocca una miniatura per selezionarla o scorri verso l\u2019alto per mantenere lo sfondo attuale.", "Tange imaginem. Digitum ad latera trahe vel regula paginarum utere. Tange imaginem parvam ut eam eligas vel sursum trahe ut priorem retineas."],
    arrowHelp: ["Arrows show the destination. Swipe to change screens. Tapping an arrow does nothing.", "Die Pfeile zeigen das Ziel. Wische zum Seitenwechsel. Ein Tipp auf den Pfeil hat keine Wirkung.", "Strza\u0142ki wskazuj\u0105 cel. Przesu\u0144 palcem, by zmieni\u0107 ekran. Dotkni\u0119cie strza\u0142ki nic nie zmienia.", "Les fl\xE8ches indiquent la destination. Balayez pour changer de page. Toucher une fl\xE8che est sans effet.", "Las flechas indican el destino. Desliza para cambiar de pantalla. Tocar una flecha no tiene efecto.", "As setas indicam o destino. Deslize para mudar de ecr\xE3. Tocar numa seta n\xE3o tem efeito.", "Le frecce indicano la destinazione. Scorri per cambiare schermata. Toccare una freccia non ha effetto.", "Sagittae locum destinatum indicant. Digitum trahe ut paginam mutes. Sagittam tangere nihil efficit."],
    webmcp: [
      "Smart Rosary and AI with WebMCP",
      "Smart Rosary und KI mit WebMCP",
      "Smart Rosary i sztuczna inteligencja z WebMCP",
      "Smart Rosary et l\u2019IA avec WebMCP",
      "Smart Rosary e IA con WebMCP",
      "Smart Rosary e IA com WebMCP",
      "Smart Rosary e IA con WebMCP",
      "Smart Rosary et intellegentia artificialis per WebMCP"
    ],
    webmcpSkill: [
      "4. Add Smart Rosary as a skill",
      "4. Smart Rosary als Skill einrichten",
      "4. Dodaj Smart Rosary jako umiej\u0119tno\u015B\u0107",
      "4. Ajouter Smart Rosary comme comp\xE9tence",
      "4. A\xF1adir Smart Rosary como habilidad",
      "4. Adicionar o Smart Rosary como compet\xEAncia",
      "4. Aggiungere Smart Rosary come competenza",
      "4. Smart Rosary ut peritiam adde"
    ],
    webmcpSkillInfo: [
      "The optional skill explains the 14 tools to your assistant. The ZIP includes the Smart Rosary logo. Your app decides whether it appears in the skill list. It cannot open the connection or grant permission. The Dashboard address is a web page. Leave the MCP server URL field empty. Download the ZIP, review SKILL.md and choose your client below.",
      "Der optionale Skill erkl\xE4rt deinem Assistenten die 14 Werkzeuge. Die ZIP-Datei enth\xE4lt das Smart-Rosary-Logo. Ob es in der Skill-Liste erscheint, h\xE4ngt von deiner App ab. Die Verbindung und die Freigabe bleiben im Browser. Trage die Dashboard-Adresse deshalb nicht als MCP-Server ein. Lade die ZIP-Datei herunter, pr\xFCfe die Datei SKILL.md und folge den Schritten f\xFCr deinen Client.",
      "Opcjonalna umiej\u0119tno\u015B\u0107 opisuje asystentowi 14 narz\u0119dzi. Archiwum ZIP zawiera logo Smart Rosary. To aplikacja decyduje, czy wy\u015Bwietli je na li\u015Bcie umiej\u0119tno\u015Bci. Po\u0142\u0105czenie i zgoda pozostaj\u0105 w przegl\u0105darce. Nie wpisuj adresu panelu jako serwera MCP. Pobierz ZIP, sprawd\u017A plik SKILL.md i wybierz swoj\u0105 aplikacj\u0119.",
      "Cette comp\xE9tence facultative explique les 14 outils \xE0 votre assistant. Le ZIP contient le logo Smart Rosary. Son affichage dans la liste des comp\xE9tences d\xE9pend de votre application. La connexion et l\u2019autorisation restent dans le navigateur. Ne saisissez pas l\u2019adresse du tableau de bord comme serveur MCP. T\xE9l\xE9chargez le ZIP, v\xE9rifiez SKILL.md et choisissez votre application.",
      "La habilidad opcional explica las 14 herramientas al asistente. El ZIP incluye el logotipo de Smart Rosary. Tu aplicaci\xF3n decide si se muestra en la lista de habilidades. La conexi\xF3n y el permiso se gestionan en el navegador. No uses la direcci\xF3n del panel como servidor MCP. Descarga el ZIP, revisa SKILL.md y elige tu aplicaci\xF3n.",
      "A compet\xEAncia opcional explica as 14 ferramentas ao assistente. O ZIP inclui o log\xF3tipo do Smart Rosary. A apresenta\xE7\xE3o na lista de compet\xEAncias depende da aplica\xE7\xE3o. A liga\xE7\xE3o e a autoriza\xE7\xE3o ficam no navegador. N\xE3o use o endere\xE7o do painel como servidor MCP. Descarregue o ZIP, verifique o ficheiro SKILL.md e escolha a aplica\xE7\xE3o.",
      "Questa competenza facoltativa spiega i 14 strumenti all\u2019assistente. Lo ZIP include il logo di Smart Rosary. La visualizzazione nell\u2019elenco delle competenze dipende dall\u2019app. La connessione e il consenso restano nel browser. Non inserire l\u2019indirizzo del pannello come server MCP. Scarica lo ZIP, controlla SKILL.md e scegli il tuo client.",
      "Haec peritia 14 instrumenta adiutori explicat. Fasciculus ZIP insigne Smart Rosary continet. Utrum insigne in indice peritiarum appareat, a programmate pendet. Coniunctio et permissio in navigatro manent. Inscriptionem tabulae ne ponas pro servo MCP. Fasciculum ZIP deprome, SKILL.md inspice et programma tuum elige."
    ],
    webmcpSkillChat: [
      "ChatGPT \xB7 If your workspace offers Skills, choose Add \u2192 Upload from your computer. Follow the file picker. If upload is unavailable, use SKILL.md as instructions in a chat.",
      "ChatGPT \xB7 Falls dein Arbeitsbereich \u201ESkills\u201C anbietet, \xF6ffne \u201ESkills\u201C \u2192 \u201EHinzuf\xFCgen\u201C \u2192 \u201EVom Computer hochladen\u201C. W\xE4hle das von deinem Client unterst\xFCtzte Format. Fehlt der Upload, kannst du den Inhalt von SKILL.md als Anweisung in den Chat kopieren.",
      "ChatGPT \xB7 Je\u015Bli masz dost\u0119p do Skills, wybierz Add \u2192 Upload from your computer i obs\u0142ugiwany format. Gdy nie ma opcji importu, skopiuj tre\u015B\u0107 SKILL.md do czatu jako instrukcj\u0119.",
      "ChatGPT \xB7 Si votre espace propose Skills, s\xE9lectionnez Add \u2192 Upload from your computer et le format accept\xE9. Sinon, copiez le contenu de SKILL.md dans la conversation comme instructions.",
      "ChatGPT \xB7 Si tu espacio ofrece Skills, selecciona Add \u2192 Upload from your computer y el formato compatible. Si no puedes importar, pega el contenido de SKILL.md como instrucciones en el chat.",
      "ChatGPT \xB7 Se tiver a op\xE7\xE3o Skills, escolha Add \u2192 Upload from your computer e o formato aceite. Sem op\xE7\xE3o de importa\xE7\xE3o, copie o conte\xFAdo de SKILL.md como instru\xE7\xF5es para a conversa.",
      "ChatGPT \xB7 Se il tuo spazio offre Skills, scegli Add \u2192 Upload from your computer e il formato accettato. Se il caricamento manca, copia il contenuto di SKILL.md come istruzioni nella chat.",
      "ChatGPT \xB7 Si Skills praesto est, elige Add \u2192 Upload from your computer et formam idoneam. Alioquin praecepta ex SKILL.md in colloquium transcribe."
    ],
    webmcpSkillClaude: [
      "Claude \xB7 In Plugins \u2192 Add \u2192 Upload plugin, select the ZIP. In the older layout use Customize \u2192 Skills \u2192 + \u2192 Create skill \u2192 Upload a skill. Enable the skill.",
      "Claude \xB7 W\xE4hle unter \u201EPlugins\u201C \u2192 \u201EAdd\u201C \u2192 \u201EUpload plugin\u201C die ZIP-Datei. In der \xE4lteren Ansicht findest du den Import unter \u201ECustomize\u201C \u2192 \u201ESkills\u201C \u2192 \u201E+\u201C \u2192 \u201ECreate skill\u201C \u2192 \u201EUpload a skill\u201C. Aktiviere den Skill.",
      "Claude \xB7 Wybierz ZIP w Plugins \u2192 Add \u2192 Upload plugin. W starszej wersji u\u017Cyj Customize \u2192 Skills \u2192 + \u2192 Create skill \u2192 Upload a skill. W\u0142\u0105cz umiej\u0119tno\u015B\u0107.",
      "Claude \xB7 S\xE9lectionnez le ZIP dans Plugins \u2192 Add \u2192 Upload plugin. Dans l\u2019ancienne interface, utilisez Customize \u2192 Skills \u2192 + \u2192 Create skill \u2192 Upload a skill. Activez la comp\xE9tence.",
      "Claude \xB7 Selecciona el ZIP en Plugins \u2192 Add \u2192 Upload plugin. En la interfaz anterior usa Customize \u2192 Skills \u2192 + \u2192 Create skill \u2192 Upload a skill. Activa la habilidad.",
      "Claude \xB7 Selecione o ZIP em Plugins \u2192 Add \u2192 Upload plugin. Na vers\xE3o anterior use Customize \u2192 Skills \u2192 + \u2192 Create skill \u2192 Upload a skill. Ative a compet\xEAncia.",
      "Claude \xB7 Scegli lo ZIP in Plugins \u2192 Add \u2192 Upload plugin. Nella versione precedente usa Customize \u2192 Skills \u2192 + \u2192 Create skill \u2192 Upload a skill. Attiva la competenza.",
      "Claude \xB7 Elige ZIP in Plugins \u2192 Add \u2192 Upload plugin. In forma priore utere Customize \u2192 Skills \u2192 + \u2192 Create skill \u2192 Upload a skill. Peritiam activa."
    ],
    webmcpSkillGemini: [
      "Google Gemini \xB7 If Skills is available, unzip the archive. Under Skills \u2192 Create \u2192 Upload, select the smartrosary-webmcp folder containing SKILL.md.",
      "Google Gemini \xB7 Falls \u201ESkills\u201C verf\xFCgbar ist, entpacke die ZIP-Datei. W\xE4hle unter \u201ESkills\u201C \u2192 \u201EErstellen\u201C \u2192 \u201EHochladen\u201C den Ordner smartrosary-webmcp mit der Datei SKILL.md.",
      "Google Gemini \xB7 Je\u015Bli masz dost\u0119p do Skills, rozpakuj ZIP. Wybierz Skills \u2192 Utw\xF3rz \u2192 Prze\u015Blij i wska\u017C folder smartrosary-webmcp z plikiem SKILL.md.",
      "Google Gemini \xB7 Si vous avez acc\xE8s aux comp\xE9tences, d\xE9compressez le ZIP. Dans Comp\xE9tences \u2192 Cr\xE9er \u2192 Importer, s\xE9lectionnez le dossier smartrosary-webmcp contenant SKILL.md.",
      "Google Gemini \xB7 Si tienes acceso a las habilidades, descomprime el ZIP. En Habilidades \u2192 Crear \u2192 Subir, selecciona la carpeta smartrosary-webmcp que contiene SKILL.md.",
      "Google Gemini \xB7 Se tiver acesso \xE0s compet\xEAncias, extraia o ZIP. Em Compet\xEAncias \u2192 Criar \u2192 Carregar, selecione a pasta smartrosary-webmcp com o ficheiro SKILL.md.",
      "Google Gemini \xB7 Se hai accesso alle competenze, estrai lo ZIP. In Competenze \u2192 Crea \u2192 Carica seleziona la cartella smartrosary-webmcp che contiene SKILL.md.",
      "Google Gemini \xB7 Si Skills praesto est, fasciculum ZIP extrahe. In Skills \u2192 Create \u2192 Upload elige indicem smartrosary-webmcp in quo SKILL.md est."
    ],
    webmcpSkillCLI: [
      "Codex CLI and Gemini CLI \xB7 Extract the smartrosary-webmcp folder into .agents/skills/ in a trusted project. Start a session there and check /skills. In Codex, select $smartrosary-webmcp.",
      "Codex CLI und Gemini CLI \xB7 Entpacke den Ordner smartrosary-webmcp in einem vertrauensw\xFCrdigen Projekt unter .agents/skills/. \xD6ffne dort eine Sitzung und pr\xFCfe mit /skills, ob der Skill erscheint. In Codex w\xE4hlst du ihn mit $smartrosary-webmcp aus.",
      "Codex CLI i Gemini CLI \xB7 Rozpakuj folder smartrosary-webmcp do .agents/skills/ w zaufanym projekcie. Uruchom tam sesj\u0119 i sprawd\u017A /skills. W Codex wybierz $smartrosary-webmcp.",
      "Codex CLI et Gemini CLI \xB7 Extrayez le dossier smartrosary-webmcp dans .agents/skills/ dans un projet de confiance. Ouvrez une session et v\xE9rifiez /skills. Dans Codex, s\xE9lectionnez $smartrosary-webmcp.",
      "Codex CLI y Gemini CLI \xB7 Extrae la carpeta smartrosary-webmcp en .agents/skills/ de un proyecto de confianza. Inicia una sesi\xF3n all\xED y revisa /skills. En Codex, selecciona $smartrosary-webmcp.",
      "Codex CLI e Gemini CLI \xB7 Extraia a pasta smartrosary-webmcp para .agents/skills/ num projeto de confian\xE7a. Inicie uma sess\xE3o e consulte /skills. No Codex, escolha $smartrosary-webmcp.",
      "Codex CLI e Gemini CLI \xB7 Estrai la cartella smartrosary-webmcp in .agents/skills/ in un progetto attendibile. Apri una sessione e verifica con /skills. In Codex scegli $smartrosary-webmcp.",
      "Codex CLI et Gemini CLI \xB7 In opere fideli pone indicem smartrosary-webmcp e fasciculo extractum in .agents/skills/. Ibi sessionem aperi et per /skills examina. In Codex elige $smartrosary-webmcp."
    ],
    skillOffer: [
      "The AI skill is optional. You can skip the offer after guided USB installation or download it later from the Installer.",
      "Der KI-Skill ist optional. Du kannst den Hinweis nach der gef\xFChrten USB-Installation mit \u201ESp\xE4ter\u201C schlie\xDFen und den Skill jederzeit im Installer herunterladen.",
      "Skill AI jest opcjonalny. Po instalacji przez USB wybierz \u201EP\xF3\u017Aniej\u201D lub pobierz skill w dowolnej chwili w instalatorze.",
      "La comp\xE9tence IA est facultative. Apr\xE8s l\u2019installation guid\xE9e par USB, choisissez \xAB Plus tard \xBB ou t\xE9l\xE9chargez-la \xE0 tout moment dans le programme d\u2019installation.",
      "La habilidad de IA es opcional. Al terminar la instalaci\xF3n guiada por USB, elige \xABM\xE1s tarde\xBB o desc\xE1rgala cuando quieras desde el instalador.",
      "A compet\xEAncia de IA \xE9 opcional. Ap\xF3s a instala\xE7\xE3o guiada por USB, escolhe \xABMais tarde\xBB ou descarrega a compet\xEAncia quando quiseres no instalador.",
      "La skill IA \xE8 facoltativa. Dopo l\u2019installazione guidata via USB, scegli \xABPi\xF9 tardi\xBB o scarica la skill quando vuoi dal programma di installazione.",
      "Ars intellegentiae artificiosae ad libitum est. Post institutionem per USB potes monitum claudere et artem postea ex institutionis pagina deponere."
    ],
    webmcpSkillBridge: [
      "Optional Codex bridge \xB7 Unzip smartrosary-codex.zip and open Start.html. With Node.js 22+ and the Codex CLI installed, double-click the macOS or Windows installer and press Enter. After installing the local bridge, ask Codex for smartrosary_pair in a new session. Enter your own code under Settings \u2192 WebMCP \u2192 Local MCP bridge within two minutes and connect. Chrome may ask for local network access. You still confirm changes in the Dashboard. In Smart Rosary Desktop, export the bundled ZIP from Smart Rosary \u2192 MCP & Skill and pair directly in the app.",
      "Optionale Codex-Br\xFCcke \xB7 Entpacke smartrosary-codex.zip und \xF6ffne Start.html. Wenn Node.js 22+ und die Codex CLI installiert sind, starte das Installationsprogramm f\xFCr macOS oder Windows per Doppelklick und dr\xFCcke die Eingabetaste. Bitte Codex in einer neuen Sitzung um smartrosary_pair. Gib deinen eigenen Code innerhalb von zwei Minuten unter Einstellungen \u2192 WebMCP \u2192 Lokale MCP-Br\xFCcke ein und klicke auf \u201EVerbinden\u201C. Chrome fragt eventuell nach Zugriff auf das lokale Netzwerk. \xC4nderungen best\xE4tigst du weiterhin im Dashboard. In Smart Rosary Desktop erh\xE4ltst du das mitgelieferte ZIP unter Smart Rosary \u2192 MCP & Skill und koppelst direkt in der App.",
      "Opcjonalny most Codex \xB7 Rozpakuj smartrosary-codex.zip i otw\xF3rz Start.html. Maj\u0105c Node.js 22+ i Codex CLI, kliknij dwukrotnie instalator dla macOS lub Windows i naci\u015Bnij Enter. Po instalacji lokalnego mostu popro\u015B Codex w nowej sesji o smartrosary_pair. W ci\u0105gu dw\xF3ch minut wpisz w\u0142asny kod w Ustawienia \u2192 WebMCP \u2192 Lokalny most MCP i po\u0142\u0105cz si\u0119. Chrome mo\u017Ce poprosi\u0107 o dost\u0119p do sieci lokalnej. Zmiany nadal zatwierdzasz w panelu. W Smart Rosary Desktop zapisz do\u0142\u0105czony ZIP z menu Smart Rosary \u2192 MCP & Skill i sparuj bezpo\u015Brednio w aplikacji.",
      "Passerelle Codex facultative \xB7 D\xE9compressez smartrosary-codex.zip et ouvrez Start.html. Avec Node.js 22+ et Codex CLI install\xE9s, double-cliquez sur le programme pour macOS ou Windows et appuyez sur Entr\xE9e. Apr\xE8s installation, demandez smartrosary_pair \xE0 Codex dans une nouvelle session. Saisissez votre propre code sous Param\xE8tres \u2192 WebMCP \u2192 Passerelle MCP locale dans les deux minutes et connectez-vous. Chrome peut demander l\u2019acc\xE8s au r\xE9seau local. Confirmez les modifications dans le tableau de bord. Dans Smart Rosary Desktop, exportez le ZIP depuis Smart Rosary \u2192 MCP & Skill et associez le client dans l\u2019application.",
      "Puente opcional de Codex \xB7 Descomprime smartrosary-codex.zip y abre Start.html. Con Node.js 22+ y Codex CLI instalados, haz doble clic en el instalador para macOS o Windows y pulsa Intro. Tras instalarlo, pide smartrosary_pair a Codex en una sesi\xF3n nueva. Introduce tu propio c\xF3digo en Ajustes \u2192 WebMCP \u2192 Puente MCP local antes de dos minutos y conecta. Chrome puede solicitar acceso a la red local. Confirma los cambios en el panel. En Smart Rosary Desktop, exporta el ZIP desde Smart Rosary \u2192 MCP & Skill y enlaza el cliente en la aplicaci\xF3n.",
      "Ponte opcional do Codex \xB7 Descompacta smartrosary-codex.zip e abre Start.html. Com Node.js 22+ e Codex CLI instalados, clica duas vezes no instalador para macOS ou Windows e prime Enter. Ap\xF3s a instala\xE7\xE3o, pede smartrosary_pair ao Codex numa nova sess\xE3o. Introduz o teu c\xF3digo em Defini\xE7\xF5es \u2192 WebMCP \u2192 Ponte MCP local em dois minutos e liga a ponte. O Chrome pode pedir acesso \xE0 rede local. Continuas a confirmar as altera\xE7\xF5es no painel. No Smart Rosary Desktop, exporta o ZIP em Smart Rosary \u2192 MCP & Skill e emparelha na aplica\xE7\xE3o.",
      "Ponte Codex facoltativo \xB7 Estrai smartrosary-codex.zip e apri Start.html. Con Node.js 22+ e Codex CLI installati, fai doppio clic sul programma per macOS o Windows e premi Invio. Dopo l\u2019installazione chiedi smartrosary_pair a Codex in una nuova sessione. Inserisci il tuo codice entro due minuti in Impostazioni \u2192 WebMCP \u2192 Local MCP bridge e connettiti. Chrome potrebbe richiedere l\u2019accesso alla rete locale. Conferma le modifiche nel pannello. In Smart Rosary Desktop esporta lo ZIP da Smart Rosary \u2192 MCP & Skill e abbina il client nell\u2019app.",
      "Pons Codex ad libitum \xB7 Explica smartrosary-codex.zip et aperi Start.html. Si Node.js 22+ et Codex CLI adsunt, bis preme programma macOS vel Windows et deinde clavem Enter. Ponte locali instituto, in nova sessione a Codex pete smartrosary_pair. In Settings \u2192 WebMCP \u2192 Local MCP bridge intra duo minuta codicem tuum inscribe et coniunge. Chrome aditum ad rete locale petere potest. Mutationes in tabula confirma. In Smart Rosary Desktop ex menu Smart Rosary \u2192 MCP & Skill fasciculum ZIP serva et in ipsa applicatione coniunge."
    ],
    webmcpSkillCheck: [
      "Test it with the battery question above. A live answer requires an assistant with WebMCP access to the open tab.",
      "Teste den Skill mit der Akkufrage oben. Eine aktuelle Antwort setzt voraus, dass der Assistent \xFCber WebMCP auf den offenen Tab zugreifen kann.",
      "Zadaj powy\u017Csze pytanie o bateri\u0119. Aktualna odpowied\u017A wymaga dost\u0119pu asystenta przez WebMCP do otwartej karty.",
      "Posez la question sur la batterie ci-dessus. La r\xE9ponse en direct n\xE9cessite un assistant ayant acc\xE8s \xE0 l\u2019onglet ouvert via WebMCP.",
      "Prueba la pregunta anterior sobre la bater\xEDa. Una respuesta actual requiere acceso del asistente a la pesta\xF1a abierta mediante WebMCP.",
      "Fa\xE7a a pergunta sobre a bateria indicada acima. Uma resposta em tempo real exige acesso do assistente ao separador aberto via WebMCP.",
      "Prova la domanda sulla batteria riportata sopra. Una risposta aggiornata richiede l\u2019accesso dell\u2019assistente tramite WebMCP alla scheda aperta.",
      "Interroga de statu pilae ut supra. Ad responsum praesens adiutor per WebMCP aditum ad paginam apertam habere debet."
    ],
    webmcpChrome: [
      "Smart Rosary has its own AI skill. The Dashboard provides 14 WebMCP tools in the browser. If the Dashboard says WebMCP is unavailable in Chrome, save your changes and paste {flag} into the address bar. If the experimental option appears, choose \u201CEnabled\u201D, restart Chrome and reopen the Dashboard. If WebMCP already works, skip this step.",
      "Smart Rosary hat einen eigenen KI-Skill. Das Dashboard stellt im Browser 14 Werkzeuge \xFCber WebMCP bereit. Zeigt das Dashboard in Chrome \u201EWebMCP ist in diesem Browser nicht verf\xFCgbar\u201C an? Speichere deine \xC4nderungen und kopiere {flag} in die Adressleiste. Falls die experimentelle Option erscheint, w\xE4hle \u201EEnabled\u201C, starte Chrome neu und \xF6ffne das Dashboard wieder. Wenn WebMCP schon funktioniert, \xFCberspringe diesen Schritt.",
      "Smart Rosary ma w\u0142asny skill AI. Panel udost\u0119pnia w przegl\u0105darce 14 narz\u0119dzi WebMCP. Je\u015Bli w Chrome panel zg\u0142asza brak WebMCP, zapisz zmiany i wklej {flag} w pasek adresu. Je\u015Bli pojawi si\u0119 opcja eksperymentalna, wybierz \u201EEnabled\u201D, uruchom Chrome ponownie i otw\xF3rz panel. Je\u017Celi WebMCP ju\u017C dzia\u0142a, pomi\u0144 ten krok.",
      "Smart Rosary propose son propre skill IA. Le tableau de bord propose 14 outils WebMCP dans le navigateur. Si le tableau de bord indique que WebMCP est indisponible dans Chrome, enregistrez vos modifications et collez {flag} dans la barre d\u2019adresse. Si l\u2019option exp\xE9rimentale appara\xEEt, choisissez \xAB Enabled \xBB, relancez Chrome et rouvrez le tableau de bord. Si WebMCP fonctionne d\xE9j\xE0, passez cette \xE9tape.",
      "Smart Rosary tiene su propio skill de IA. El panel ofrece 14 herramientas WebMCP en el navegador. Si el panel indica que WebMCP no est\xE1 disponible en Chrome, guarda los cambios y pega {flag} en la barra de direcciones. Si aparece la opci\xF3n experimental, elige \xABEnabled\xBB, reinicia Chrome y vuelve a abrir el panel. Si WebMCP ya funciona, omite este paso.",
      "O Smart Rosary tem o seu pr\xF3prio skill de IA. O painel disponibiliza 14 ferramentas WebMCP no navegador. Se o painel indicar que o WebMCP est\xE1 indispon\xEDvel no Chrome, guarde as altera\xE7\xF5es e cole {flag} na barra de endere\xE7os. Se a op\xE7\xE3o experimental aparecer, escolha \xABEnabled\xBB, reinicie o Chrome e volte a abrir o painel. Se o WebMCP j\xE1 funcionar, ignore este passo.",
      "Smart Rosary ha una propria skill per l\u2019IA. La dashboard offre 14 strumenti WebMCP nel browser. Se la dashboard segnala che WebMCP non \xE8 disponibile in Chrome, salva le modifiche e incolla {flag} nella barra degli indirizzi. Se appare l\u2019opzione sperimentale, scegli \xABEnabled\xBB, riavvia Chrome e riapri la dashboard. Se WebMCP funziona gi\xE0, salta questo passaggio.",
      "Smart Rosary propriam peritiam habet. Tabula 14 instrumenta WebMCP in navigatro praebet. Si tabula in Chrome indicat WebMCP praesto non esse, mutationes serva et {flag} in campo inscriptionis insere. Si optio experimentalis apparet, elige \xABEnabled\xBB, Chrome denuo incipe et tabulam rursus aperi. Si WebMCP iam operatur, hunc gradum omitte."
    ],
    webmcpHelp: [
      "1. Connect Smart Rosary to your AI assistant",
      "1. Smart Rosary mit deinem KI-Assistenten verbinden",
      "1. Po\u0142\u0105cz Smart Rosary ze swoim asystentem AI",
      "1. Connecter Smart Rosary \xE0 votre assistant IA",
      "1. Conecta Smart Rosary con tu asistente de IA",
      "1. Ligue o Smart Rosary ao seu assistente de IA",
      "1. Collega Smart Rosary al tuo assistente IA",
      "1. Smart Rosary cum adiutore tuo coniunge"
    ],
    webmcpConnect: [
      "Connect your Rosary, approve the connection on the device and open Settings. Enable WebMCP only if you trust the assistant and its AI provider. Leave this tab open. Use a client with access to this tab or set up the local Codex bridge in step 4. Try one of these questions.",
      "Verbinde den Rosenkranz und best\xE4tige die Verbindung am Ger\xE4t. \xD6ffne im Dashboard die Einstellungen. Schalte WebMCP nur ein, wenn du dem Assistenten und seinem KI-Anbieter vertraust. Lass den Tab offen. Nutze einen KI-Assistenten mit Zugriff auf diesen Tab oder richte die lokale Codex-Br\xFCcke aus Schritt 4 ein. Probiere dann eine dieser Fragen aus.",
      "Po\u0142\u0105cz r\xF3\u017Caniec i zatwierd\u017A po\u0142\u0105czenie na urz\u0105dzeniu. W ustawieniach panelu w\u0142\u0105cz WebMCP tylko wtedy, gdy ufasz asystentowi i dostawcy AI. Zostaw kart\u0119 otwart\u0105. U\u017Cyj asystenta z dost\u0119pem do tej karty lub skonfiguruj lokalny most Codex w kroku 4. Wypr\xF3buj jedno z pyta\u0144.",
      "Connectez le chapelet et confirmez sur l\u2019appareil. Dans les r\xE9glages du tableau de bord, activez WebMCP uniquement si vous faites confiance \xE0 l\u2019assistant et \xE0 son fournisseur d\u2019IA. Gardez cet onglet ouvert. Utilisez un assistant ayant acc\xE8s \xE0 cet onglet ou configurez la passerelle locale Codex \xE0 l\u2019\xE9tape 4. Essayez ces questions.",
      "Conecta el rosario y confirma en el dispositivo. En los ajustes del panel, activa WebMCP solo si conf\xEDas en el asistente y su proveedor de IA. Mant\xE9n abierta la pesta\xF1a. Usa un asistente con acceso a esta pesta\xF1a o configura el puente local de Codex en el paso 4. Prueba estas preguntas.",
      "Ligue o ter\xE7o e confirme no dispositivo. Nas defini\xE7\xF5es do painel, ative o WebMCP apenas se confiar no assistente e no fornecedor de IA. Mantenha o separador aberto. Use um assistente com acesso a este separador ou configure a ponte local do Codex no passo 4. Experimente estas perguntas.",
      "Collega il rosario e conferma sul dispositivo. Nelle impostazioni del pannello attiva WebMCP solo se ti fidi dell\u2019assistente e del suo fornitore di IA. Lascia aperta la scheda. Usa un assistente che possa accedere a questa scheda o configura il ponte locale Codex al punto 4. Prova queste domande.",
      "Coniunge rosarium et confirma nexum in instrumento. In optionibus tabulae WebMCP activa tantum si adiutori et praebitori intellegentiae artificialis confidis. Hanc paginam apertam relinque. Utere adiutore qui hanc paginam adire potest aut pontem localem Codex institue ut in gradu 4. Haec quaere."
    ],
    webmcpBattery: [
      "Check my Smart Rosary battery and tell me if the SD card is ready.",
      "Wie voll ist der Akku meines Smart Rosary und ist die SD-Karte einsatzbereit?",
      "Ile energii zosta\u0142o w baterii Smart Rosary i czy karta SD jest gotowa do u\u017Cycia?",
      "Quel est le niveau de batterie de mon Smart Rosary et la carte SD est-elle pr\xEAte ?",
      "\xBFCu\xE1nta bater\xEDa tiene mi Smart Rosary y est\xE1 lista la tarjeta SD?",
      "Qual \xE9 a carga da bateria do meu Smart Rosary e o cart\xE3o SD est\xE1 pronto a usar?",
      "Quanta carica ha la batteria del mio Smart Rosary e la scheda SD \xE8 pronta?",
      "Quantum energiae in pila Smart Rosary superest? Estne memoria SD parata?"
    ],
    webmcpTotals: [
      "How many rosaries and decades have I prayed in total, according to the Dashboard?",
      "Wie viele Rosenkr\xE4nze und Ges\xE4tze habe ich laut Dashboard insgesamt gebetet?",
      "Ile r\xF3\u017Ca\u0144c\xF3w i dziesi\u0105tek uda\u0142o mi si\u0119 odm\xF3wi\u0107 \u0142\u0105cznie wed\u0142ug danych z panelu?",
      "Combien de chapelets et de dizaines ai-je r\xE9cit\xE9s en tout selon le tableau de bord ?",
      "Seg\xFAn el panel, \xBFcu\xE1ntos rosarios y decenas he rezado en total?",
      "Segundo o painel, quantos ter\xE7os e dezenas rezei no total?",
      "Secondo il pannello quanti rosari e decine ho pregato in totale?",
      "Quot rosaria et quot decades secundum tabulam omnino recitavi?"
    ],
    webmcpYear: [
      "Which mysteries have I prayed least this year? Compare all 20 using my recorded decades.",
      "Welche Geheimnisse habe ich dieses Jahr bisher am seltensten gebetet? Vergleiche alle 20 anhand meiner aufgezeichneten Ges\xE4tze.",
      "Kt\xF3re tajemnice zdarza\u0142o mi si\u0119 odmawia\u0107 najrzadziej w tym roku? Por\xF3wnaj wszystkie 20 na podstawie zapisanych dziesi\u0105tek.",
      "Quels myst\xE8res ai-je le moins pri\xE9s depuis le d\xE9but de l\u2019ann\xE9e ? Compare les 20 myst\xE8res \xE0 partir des dizaines enregistr\xE9es.",
      "\xBFQu\xE9 misterios he rezado menos en lo que va de a\xF1o? Compara los 20 seg\xFAn las decenas registradas.",
      "Que mist\xE9rios rezei menos desde o in\xEDcio do ano? Compara os 20 com base nas dezenas registadas.",
      "Quali misteri ho pregato meno da inizio anno? Confronta tutti e 20 in base alle decine registrate.",
      "Quae mysteria hoc anno rarissime meditatus sum? Confer omnia 20 secundum decades in memoria servatas."
    ],
    webmcpPackage: [
      "Which intention packages are available? If the Pope\u2019s official prayer intentions for 2027 are listed, ask me before installing that package.",
      "Welche Anliegenpakete sind verf\xFCgbar? Wenn die offiziellen Gebetsanliegen des Papstes f\xFCr 2027 dabei sind, frag mich vor der Installation dieses Pakets.",
      "Jakie pakiety intencji s\u0105 dost\u0119pne? Je\u015Bli s\u0105 w\u015Br\xF3d nich oficjalne papieskie intencje modlitewne na 2027 rok, popro\u015B o zgod\u0119 przed instalacj\u0105 tego pakietu.",
      "Quels packs d\u2019intentions sont disponibles ? Si les intentions de pri\xE8re officielles du pape pour 2027 figurent au catalogue, demande-moi de confirmer avant d\u2019installer ce pack.",
      "\xBFQu\xE9 paquetes de intenciones hay disponibles? Si figuran las intenciones de oraci\xF3n oficiales del papa para 2027, p\xEDdeme confirmaci\xF3n antes de instalar el paquete.",
      "Que pacotes de inten\xE7\xF5es est\xE3o dispon\xEDveis? Se as inten\xE7\xF5es oficiais de ora\xE7\xE3o do Papa para 2027 constarem do cat\xE1logo, pede a minha confirma\xE7\xE3o antes de instalar o pacote.",
      "Quali pacchetti di intenzioni sono disponibili? Se trovi le intenzioni di preghiera ufficiali del Papa per il 2027, chiedimi conferma prima di installare il pacchetto.",
      "Quae collectiones intentionum praesto sunt? Si preces publicae Summi Pontificis pro anno 2027 in indice sunt, consensum meum pete antequam collectionem instituas."
    ],
    webmcpSchedule: [
      "For \u201CPeace\u201D, entry 2, set 1\u201331 December 2026 and the second Luminous Mystery.",
      "Plane \u201EFrieden\u201C, Eintrag 2, vom 1. bis 31. Dezember 2026 f\xFCr das zweite lichtreiche Geheimnis.",
      "Dla intencji \u201EPok\xF3j\u201D, numer 2, ustaw okres od 1 do 31 grudnia 2026 i drug\u0105 tajemnic\u0119 \u015Bwiat\u0142a.",
      "Pour \xAB Paix \xBB, entr\xE9e 2, choisis la p\xE9riode du 1er au 31 d\xE9cembre 2026 et le deuxi\xE8me myst\xE8re lumineux.",
      "Asigna a \xABPaz\xBB, entrada 2, el segundo misterio luminoso del 1 al 31 de diciembre de 2026.",
      "Para \xABPaz\xBB, entrada 2, escolhe o segundo mist\xE9rio luminoso de 1 a 31 de dezembro de 2026.",
      "Per \xABPace\xBB, voce 2, imposta il secondo mistero luminoso dal 1\xBA al 31 dicembre 2026.",
      "Pro intentione \xABPax\xBB, numero 2, elige alterum mysterium luminosum a die 1 ad diem 31 Decembris 2026."
    ],
    webmcpReview: [
      "Give the full title of an existing intention. If two titles match, include the number in the planner. Share only titles you trust your assistant with. Review the dates and mystery before confirming. Automatic selection and the other entries stay unchanged.",
      "Nenne den vollst\xE4ndigen Titel eines vorhandenen Anliegens. Gibt es ihn mehrfach, nenne auch die Nummer im Planer. Teile nur Titel, die du deinem Assistenten anvertrauen m\xF6chtest. Pr\xFCfe Zeitraum und Geheimnis vor dem Best\xE4tigen. Die Automatik und alle anderen Eintr\xE4ge bleiben unver\xE4ndert.",
      "Podaj pe\u0142ny tytu\u0142 istniej\u0105cej intencji. Je\u015Bli tytu\u0142 si\u0119 powtarza, dodaj numer z harmonogramu. Udost\u0119pniaj tylko tytu\u0142y, kt\xF3re chcesz powierzy\u0107 asystentowi. Przed potwierdzeniem sprawd\u017A daty i tajemnic\u0119. Automatyczny wyb\xF3r i inne wpisy pozostan\u0105 bez zmian.",
      "Indiquez le titre complet d\u2019une intention existante. En cas de doublon, ajoutez son num\xE9ro dans le calendrier. Ne communiquez que les titres que vous souhaitez confier \xE0 l\u2019assistant. V\xE9rifiez les dates et le myst\xE8re avant de confirmer. La s\xE9lection automatique et les autres entr\xE9es restent inchang\xE9es.",
      "Indica el t\xEDtulo completo de una intenci\xF3n existente. Si se repite, a\xF1ade el n\xFAmero del calendario. Comparte solo t\xEDtulos que quieras confiar al asistente. Revisa las fechas y el misterio antes de confirmar. La selecci\xF3n autom\xE1tica y las dem\xE1s entradas no cambian.",
      "Indique o t\xEDtulo completo de uma inten\xE7\xE3o existente. Se o t\xEDtulo se repetir, inclua o n\xFAmero no calend\xE1rio. Partilhe apenas t\xEDtulos que queira confiar ao assistente. Verifique as datas e o mist\xE9rio antes de confirmar. A sele\xE7\xE3o autom\xE1tica e as outras entradas ficam inalteradas.",
      "Indica il titolo completo di un\u2019intenzione esistente. Se si ripete, aggiungi il numero nel calendario. Condividi solo titoli che vuoi affidare all\u2019assistente. Controlla le date e il mistero prima di confermare. La selezione automatica e le altre voci restano invariate.",
      "Titulum integrum intentionis iam inscriptae indica. Si plures eundem titulum habent, numerum quoque adde. Eos tantum titulos communica quos adiutori credere vis. Ante confirmationem dies et mysterium inspice. Electio automatica ceteraeque intentiones integrae manent."
    ],
    webmcpPrivacy: [
      "Only dated entries in the synced history count towards this year. The Pope\u2019s 2027 intentions come in seven languages, with one entry per month. Check the name, year and language before confirming. Packages are appended. Existing intentions and dates stay in place. For a monthly package, choose whether to use its month and year for each entry. Each period runs from the first day through 23:59 on the last day. Choose the mystery and decade and save. With WebMCP you can also ask \u201CShow my SD backups\u201D or \u201CSet the brightness to 60%\u201D. Check the section and each action. After confirmation your AI provider may receive personal intentions, history or filenames. You can use live view, keys, touch, wallpapers, sounds and Wi-Fi updates. Choose local files and switch networks yourself. Turn it off or disconnect to end access.",
      "F\xFCr den Jahresvergleich z\xE4hlen nur datierte Eintr\xE4ge im geladenen Verlauf. Die Gebetsanliegen des Papstes f\xFCr 2027 gibt es in sieben Sprachen mit je einem Eintrag pro Monat. Pr\xFCfe vor dem Best\xE4tigen Name, Jahr und Sprache. Pakete werden angeh\xE4ngt. Vorhandene Anliegen und Termine bleiben erhalten. Bei Monatspaketen kannst du f\xFCr jedes Anliegen den vorgesehenen Monat samt Jahr \xFCbernehmen. Der Zeitraum reicht vom Monatsersten bis zum letzten Tag um 23:59 Uhr. W\xE4hle noch Geheimnis und Ges\xE4tz und speichere die Zuordnung. Probiere mit WebMCP auch \u201EZeige meine SD-Sicherungen\u201C oder \u201EStelle die Bildschirmhelligkeit auf 60 %\u201C. Pr\xFCfe den Bereich und jede Aktion. Nach deiner Best\xE4tigung k\xF6nnen pers\xF6nliche Anliegen, Verlauf oder Dateinamen an deinen KI-Anbieter gehen. Auch Live-Ansicht, Tasten, Touch, Bilder, T\xF6ne und WLAN-Updates sind m\xF6glich. Lokale Dateien w\xE4hlst du selbst aus und das WLAN wechselst du selbst. Schalte den Zugriff aus oder trenne die Verbindung.",
      "Por\xF3wnanie roczne obejmuje tylko wpisy z dat\u0105 w pobranej historii. Papieskie intencje na rok 2027 s\u0105 dost\u0119pne w siedmiu j\u0119zykach, po jednej na ka\u017Cdy miesi\u0105c. Przed potwierdzeniem sprawd\u017A nazw\u0119, rok i j\u0119zyk. Pakiety s\u0105 dodawane na ko\u0144cu. Dotychczasowe intencje i daty pozostaj\u0105 bez zmian. Mo\u017Cesz przyj\u0105\u0107 miesi\u0105c i rok ka\u017Cdej intencji z pakietu. Okres trwa od pierwszego dnia do godziny 23:59 ostatniego dnia miesi\u0105ca. Wybierz tajemnic\u0119 i dziesi\u0105tk\u0119, a nast\u0119pnie zapisz. Wypr\xF3buj te\u017C w WebMCP \u201EPoka\u017C kopie na karcie SD\u201D lub \u201EUstaw jasno\u015B\u0107 ekranu na 60%\u201D. Sprawd\u017A sekcj\u0119 i ka\u017Cd\u0105 czynno\u015B\u0107. Po potwierdzeniu dostawca AI mo\u017Ce otrzyma\u0107 Twoje intencje, histori\u0119 lub nazwy plik\xF3w. Dost\u0119pne s\u0105 te\u017C podgl\u0105d, przyciski, dotyk, obrazy, d\u017Awi\u0119ki i aktualizacje Wi-Fi. Sam wybierasz pliki i zmieniasz sie\u0107. Wy\u0142\u0105cz dost\u0119p lub roz\u0142\u0105cz urz\u0105dzenie.",
      "Seules les entr\xE9es dat\xE9es de l\u2019historique charg\xE9 comptent pour l\u2019ann\xE9e. Les intentions du pape pour 2027 sont disponibles en sept langues, \xE0 raison d\u2019une par mois. V\xE9rifiez le nom, l\u2019ann\xE9e et la langue avant de confirmer. Les packs sont ajout\xE9s \xE0 la suite. Vos intentions et dates sont conserv\xE9es. Vous pouvez reprendre le mois et l\u2019ann\xE9e de chaque intention, du premier jour au dernier \xE0 23 h 59. Choisissez le myst\xE8re et la dizaine, puis enregistrez. Essayez aussi avec WebMCP \xAB Affiche mes sauvegardes SD \xBB ou \xAB R\xE8gle la luminosit\xE9 \xE0 60 % \xBB. V\xE9rifiez la rubrique et chaque action. Apr\xE8s confirmation, vos intentions, votre historique ou les noms de fichiers peuvent \xEAtre transmis au fournisseur d\u2019IA. Vous pouvez aussi utiliser la vue en direct, les touches, le tactile, les images, les sons et les mises \xE0 jour Wi-Fi. Vous choisissez les fichiers et changez de r\xE9seau vous-m\xEAme. D\xE9sactivez l\u2019acc\xE8s ou d\xE9connectez le chapelet.",
      "La comparaci\xF3n anual solo cuenta las entradas con fecha del historial cargado. Las intenciones del papa para 2027 est\xE1n disponibles en siete idiomas, una por mes. Comprueba el nombre, el a\xF1o y el idioma antes de confirmar. Los paquetes se a\xF1aden al final. Se conservan las intenciones y fechas anteriores. Puedes usar el mes y el a\xF1o de cada intenci\xF3n, desde el primer d\xEDa hasta las 23:59 del \xFAltimo. Elige el misterio y la decena y guarda los cambios. Prueba tambi\xE9n con WebMCP \xABMu\xE9strame mis copias en la SD\xBB o \xABAjusta el brillo al 60 %\xBB. Revisa la secci\xF3n y cada acci\xF3n. Si confirmas, tu proveedor de IA puede recibir intenciones, historial o nombres de archivos. Tambi\xE9n se admiten la vista en vivo, botones, gestos, im\xE1genes, sonidos y actualizaciones wifi. T\xFA eliges los archivos y cambias de red. Desactiva el acceso o desconecta el dispositivo.",
      "A compara\xE7\xE3o anual inclui apenas registos com data no hist\xF3rico carregado. As inten\xE7\xF5es do Papa para 2027 est\xE3o dispon\xEDveis em sete l\xEDnguas, uma por m\xEAs. Verifique o nome, o ano e o idioma antes de confirmar. Os pacotes s\xE3o adicionados no fim. As inten\xE7\xF5es e datas existentes s\xE3o mantidas. Pode usar o m\xEAs e o ano de cada inten\xE7\xE3o, desde o primeiro dia at\xE9 \xE0s 23:59 do \xFAltimo. Escolha o mist\xE9rio e a dezena e guarde. Experimenta no WebMCP \xABMostra as c\xF3pias no cart\xE3o SD\xBB ou \xABAjusta o brilho para 60 %\xBB. Confere a sec\xE7\xE3o e cada a\xE7\xE3o. Ap\xF3s confirma\xE7\xE3o, o fornecedor de IA pode receber inten\xE7\xF5es, hist\xF3rico ou nomes de ficheiros. Tamb\xE9m podes usar a vista em direto, bot\xF5es, toque, imagens, sons e atualiza\xE7\xF5es Wi-Fi. Escolhes os ficheiros e mudas de rede pessoalmente. Desative o acesso ou desligue o dispositivo.",
      "Il confronto annuale considera solo le voci datate della cronologia caricata. Le intenzioni del Papa per il 2027 sono disponibili in sette lingue, una per ogni mese. Controlla nome, anno e lingua prima di confermare. I pacchetti vengono aggiunti in fondo. Le intenzioni e le date esistenti restano invariate. Puoi usare il mese e l\u2019anno di ogni intenzione, dal primo giorno fino alle 23:59 dell\u2019ultimo. Scegli il mistero e la decina e salva. Prova anche con WebMCP \xABMostrami i backup sulla scheda SD\xBB o \xABImposta la luminosit\xE0 al 60%\xBB. Controlla la sezione e ogni azione. Dopo la conferma il fornitore di IA pu\xF2 ricevere intenzioni, cronologia o nomi dei file. Puoi usare vista in tempo reale, tasti, tocco, immagini, suoni e aggiornamenti Wi-Fi. Scegli tu i file e cambi rete. Disattiva l\u2019accesso o scollega il rosario.",
      "In comparatione annua tantum decades cum die in historia recepta numerantur. Intentiones Summi Pontificis pro anno 2027 septem linguis praesto sunt. Editio Latina deest. Antequam confirmes, nomen, annum et linguam inspice. Novae intentiones in fine adduntur. Priores intentiones ac dies servantur. Mensem et annum cuiusque intentionis accipere potes, a primo die mensis usque ad horam 23:59 diei ultimi. Elige mysterium et decadem atque serva. Per WebMCP etiam roga \xABOstende exemplaria in charta SD servata\xBB vel \xABClaritatem ad 60 % statue\xBB. Inspice partem et singulos actus. Te consentiente, intentiones, historia vel nomina fasciculorum ad ministrum intellegentiae artificialis mitti possunt. Praesto sunt etiam conspectus vivus, claves, tactus, imagines, soni et renovationes per Wi-Fi. Ipse fasciculos eligis et rete mutas. Claude aditum vel solve nexum."
    ],
    webmcpChat: [
      "2. Draft an intention with ChatGPT, Claude or Gemini",
      "2. Ein Anliegen mit ChatGPT, Claude oder Gemini formulieren",
      "2. Przygotuj intencj\u0119 w ChatGPT, Claude lub Gemini",
      "2. R\xE9diger une intention avec ChatGPT, Claude ou Gemini",
      "2. Redacta una intenci\xF3n con ChatGPT, Claude o Gemini",
      "2. Escreva uma inten\xE7\xE3o com ChatGPT, Claude ou Gemini",
      "2. Scrivi un\u2019intenzione con ChatGPT, Claude o Gemini",
      "2. Compone intentionem ope ChatGPT, Claude vel Gemini"
    ],
    webmcpDraft: [
      "Open your usual chat. A chat by itself cannot connect to the Rosary through the Dashboard link. Leave WebMCP off for a draft. Copy this example and change the wording, mystery and dates. Leave out names and private details.",
      "\xD6ffne deinen gewohnten Chat. \xDCber die Dashboard-Adresse allein kann er sich nicht mit dem Rosenkranz verbinden. F\xFCr einen Entwurf bleibt WebMCP aus. Kopiere das Beispiel und passe Text, Geheimnis und Zeitraum an. Lass Namen und private Details weg.",
      "Otw\xF3rz zwyk\u0142y czat. Sam adres panelu nie po\u0142\u0105czy go z r\xF3\u017Ca\u0144cem. Do przygotowania tekstu nie w\u0142\u0105czaj WebMCP. Skopiuj przyk\u0142ad i zmie\u0144 tre\u015B\u0107, tajemnic\u0119 i daty. Pomi\u0144 imiona i prywatne szczeg\xF3\u0142y.",
      "Ouvrez votre discussion habituelle. Le lien du tableau de bord ne suffit pas pour connecter le chat au chapelet. Laissez WebMCP d\xE9sactiv\xE9 pour ce brouillon. Copiez le mod\xE8le et adaptez le texte, le myst\xE8re et les dates. \xC9vitez les noms et les d\xE9tails priv\xE9s.",
      "Abre tu chat habitual. La direcci\xF3n del panel por s\xED sola no conecta el chat al rosario. Deja WebMCP desactivado para el borrador. Copia el ejemplo y cambia el texto, el misterio y las fechas. Omite nombres y datos privados.",
      "Abra a sua conversa habitual. O endere\xE7o do painel por si s\xF3 n\xE3o liga a conversa ao ter\xE7o. Deixe o WebMCP desativado para o rascunho. Copie o exemplo e altere o texto, o mist\xE9rio e as datas. Omita nomes e dados privados.",
      "Apri la solita chat. Il solo indirizzo del pannello non collega la chat al rosario. Per la bozza lascia WebMCP disattivato. Copia l\u2019esempio e cambia testo, mistero e date. Ometti nomi e dettagli privati.",
      "Aperi colloquium solitum. Sola inscriptio tabulae colloquium cum rosario non coniungit. WebMCP inactivum relinque. Exemplum exscribe et verba, mysterium et dies muta. Omitte nomina et res privatas."
    ],
    webmcpExample: [
      "Write a short title and one sentence for the intention \u201CMay people who are alone find companionship.\u201D Use the second Joyful Mystery, the Visitation, from 1 through 31 May 2027. List the mystery, part and dates separately.",
      "Formuliere f\xFCr das Anliegen \u201ESchenke einsamen Menschen jemanden, der ihnen zuh\xF6rt\u201C einen kurzen Titel und einen Satz. Ordne es dem zweiten freudenreichen Geheimnis zu, dem Besuch Marias bei Elisabet. Der Zeitraum ist vom 1. bis einschlie\xDFlich 31. Mai 2027. Gib Geheimnis, Teil, Start- und Enddatum separat an.",
      "U\u0142\xF3\u017C kr\xF3tki tytu\u0142 i jedno zdanie do intencji \u201ENiech osoby samotne znajd\u0105 kogo\u015B, kto ich wys\u0142ucha\u201D. Przypisz j\u0105 do drugiej tajemnicy radosnej, Nawiedzenia \u015Bw. El\u017Cbiety, od 1 do 31 maja 2027 w\u0142\u0105cznie. Podaj osobno tajemnic\u0119, cz\u0119\u015B\u0107 oraz daty pocz\u0105tku i ko\u0144ca.",
      "Propose un titre court et une phrase pour cette intention \xAB Que les personnes seules trouvent une oreille attentive \xBB. Associe-la au deuxi\xE8me myst\xE8re joyeux, la Visitation, du 1er au 31 mai 2027 inclus. Indique s\xE9par\xE9ment le myst\xE8re, la partie et les dates de d\xE9but et de fin.",
      "Escribe un t\xEDtulo corto y una frase para la intenci\xF3n \xABQue las personas solas encuentren a alguien que las escuche\xBB. As\xEDgnala al segundo misterio gozoso, la Visitaci\xF3n, del 1 al 31 de mayo de 2027 inclusive. Indica por separado el misterio, la parte y las fechas de inicio y fin.",
      "Escreve um t\xEDtulo curto e uma frase para a inten\xE7\xE3o \xABQue as pessoas s\xF3s encontrem algu\xE9m que as escute\xBB. Associa-a ao segundo mist\xE9rio gozoso, a Visita\xE7\xE3o, de 1 a 31 de maio de 2027 inclusive. Indica separadamente o mist\xE9rio, a parte e as datas de in\xEDcio e fim.",
      "Scrivi un titolo breve e una frase per l\u2019intenzione \xABChi \xE8 solo trovi qualcuno che lo ascolti\xBB. Associala al secondo mistero gaudioso, la Visitazione, dal 1 al 31 maggio 2027 compreso. Indica separatamente mistero, parte e date di inizio e fine.",
      "Scribe titulum brevem et unam sententiam pro hac intentione \xABUt soli inveniant qui eos audiat\xBB. Adscripta sit secundo mysterio gaudioso, Visitationi, a die 1 ad diem 31 mensis Maii anni 2027 inclusive. Mysterium, partem, diem initii et diem finis separatim indica."
    ],
    webmcpSave: [
      "3. Save it on the Rosary",
      "3. Das Anliegen auf dem Rosenkranz speichern",
      "3. Zapisz intencj\u0119 na r\xF3\u017Ca\u0144cu",
      "3. Enregistrer l\u2019intention sur le chapelet",
      "3. Guarda la intenci\xF3n en el rosario",
      "3. Guarde a inten\xE7\xE3o no ter\xE7o",
      "3. Salva l\u2019intenzione sul rosario",
      "3. Serva intentionem in rosario"
    ],
    webmcpUpload: [
      "In Intentions, keep the current device entries. Choose Add entry and paste the title and description. Upload replaces the entire list. Check every entry before choosing Upload to device.",
      "\xD6ffne \u201EAnliegen\u201C und behalte die vorhandenen Ger\xE4teeintr\xE4ge im Editor. W\xE4hle \u201EEintrag hinzuf\xFCgen\u201C und f\xFCge Titel und Beschreibung ein. Die \xDCbertragung ersetzt die gesamte Liste. Pr\xFCfe deshalb alle Eintr\xE4ge, bevor du \u201EAuf Ger\xE4t \xFCbertragen\u201C w\xE4hlst.",
      "W sekcji Intencje zachowaj bie\u017C\u0105ce wpisy urz\u0105dzenia w edytorze. Wybierz \u201EDodaj wpis\u201D i wklej tytu\u0142 oraz opis. Wys\u0142anie zast\u0119puje ca\u0142\u0105 list\u0119. Sprawd\u017A wszystkie wpisy przed wybraniem \u201EWy\u015Blij na urz\u0105dzenie\u201D.",
      "Dans Intentions, conservez les entr\xE9es de l\u2019appareil. Choisissez \xAB Ajouter une entr\xE9e \xBB et collez le titre et la description. L\u2019envoi remplace toute la liste. V\xE9rifiez-la avant de choisir \xAB Envoyer \xE0 l\u2019appareil \xBB.",
      "En Intenciones, conserva las entradas del dispositivo en el editor. Elige \xABA\xF1adir entrada\xBB y pega el t\xEDtulo y la descripci\xF3n. El env\xEDo sustituye toda la lista. Rev\xEDsala antes de elegir \xABEnviar al dispositivo\xBB.",
      "Em Inten\xE7\xF5es, mantenha as entradas do dispositivo no editor. Escolha \xABAdicionar entrada\xBB e cole o t\xEDtulo e a descri\xE7\xE3o. O envio substitui a lista inteira. Verifique-a antes de escolher \xABEnviar para o dispositivo\xBB.",
      "In Intenzioni mantieni le voci del dispositivo. Scegli Aggiungi voce e incolla titolo e descrizione. L\u2019invio sostituisce tutto l\u2019elenco. Verificalo prima di inviarlo al dispositivo.",
      "In intentionibus serva quae iam in instrumento sunt. Adde novam intentionem et insere titulum et descriptionem. Missio totum indicem substituit. Ideo ante missionem omnia recognosce."
    ],
    webmcpDates: [
      "Reconnect. In the scheduler, select Edit beside the new entry. Choose Joyful, part II, from 1 to 31 May 2027 and save. An end date requires a compatible device.",
      "Verbinde den Rosenkranz erneut. W\xE4hle im Anliegen-Planer beim neuen Eintrag \u201EBearbeiten\u201C. Stelle \u201EFreudenreiche\u201C, Teil II, und den 1. bis 31. Mai 2027 ein. W\xE4hle \u201E\xC4nderungen speichern\u201C. Das Enddatum ist verf\xFCgbar, wenn dein Ger\xE4t es unterst\xFCtzt.",
      "Po\u0142\u0105cz r\xF3\u017Caniec ponownie. W harmonogramie edytuj nowy wpis. Wybierz \u201ERadosne\u201D, cz\u0119\u015B\u0107 II, od 1 do 31 maja 2027 i zapisz zmiany. Data ko\u0144cowa jest dost\u0119pna na zgodnych urz\u0105dzeniach.",
      "Reconnectez le chapelet. Modifiez la nouvelle entr\xE9e dans le calendrier. Choisissez \xAB Joyeux \xBB, partie II, du 1er au 31 mai 2027 et enregistrez. La date de fin d\xE9pend de la prise en charge par l\u2019appareil.",
      "Vuelve a conectar el rosario. Edita la nueva entrada en el calendario. Selecciona \xABGozosos\xBB, parte II, del 1 al 31 de mayo de 2027 y guarda los cambios. La fecha final requiere un dispositivo compatible.",
      "Volte a ligar o ter\xE7o. Edite a nova entrada no plano. Selecione \xABGozosos\xBB, parte II, de 1 a 31 de maio de 2027 e guarde as altera\xE7\xF5es. A data final requer um dispositivo compat\xEDvel.",
      "Ricollega il rosario. Modifica la nuova voce nel calendario. Seleziona i misteri gaudiosi, parte II, dal 1 al 31 maggio 2027 e salva. La data finale richiede un dispositivo compatibile.",
      "Rursus coniunge rosarium. Novam intentionem in calendario recense. Elige mysteria gaudiosa, partem II, a die 1 ad diem 31 mensis Maii anni 2027 et serva. Dies finis tantum in instrumentis idoneis praesto est."
    ],
    hostStatus: [
      "On the rectangular 1.8-inch model, USB next to Wi-Fi turns gold for a data connection and stays grey when unplugged or only charging. The microSD icon is white when the card is ready and grey otherwise.",
      "Beim rechteckigen 1,8-Zoll-Modell leuchtet USB neben WLAN bei einer Datenverbindung goldgelb. Beim reinen Laden oder ohne Verbindung bleibt es grau. Das microSD-Symbol ist bei einsatzbereiter Karte wei\xDF, sonst grau.",
      "Na prostok\u0105tnym modelu 1,8\u2033 ikona USB obok Wi-Fi jest z\u0142ota przy po\u0142\u0105czeniu danych, a szara bez po\u0142\u0105czenia lub przy samym \u0142adowaniu. Ikona microSD jest bia\u0142a, gdy karta jest gotowa, a w pozosta\u0142ych przypadkach szara.",
      "Sur le mod\xE8le rectangulaire de 1,8\u2033, l\u2019ic\xF4ne USB \xE0 c\xF4t\xE9 du Wi-Fi est dor\xE9e pendant une connexion de donn\xE9es et grise sans connexion ou en charge seule. L\u2019ic\xF4ne microSD est blanche quand la carte est pr\xEAte et grise sinon.",
      "En el modelo rectangular de 1,8\u2033, el icono USB junto a Wi-Fi se muestra dorado con una conexi\xF3n de datos y gris sin conexi\xF3n o si solo se carga. El icono microSD es blanco cuando la tarjeta est\xE1 lista y gris en caso contrario.",
      "No modelo retangular de 1,8\u2033, o \xEDcone USB junto ao Wi-Fi fica dourado com uma liga\xE7\xE3o de dados e cinzento sem liga\xE7\xE3o ou apenas em carga. O \xEDcone microSD fica branco quando o cart\xE3o est\xE1 pronto e cinzento nos restantes casos.",
      "Sul modello rettangolare da 1,8\u2033, l\u2019icona USB accanto al Wi-Fi \xE8 dorata con una connessione dati e grigia senza connessione o durante la sola ricarica. L\u2019icona microSD \xE8 bianca quando la scheda \xE8 pronta e grigia altrimenti.",
      "In exemplari rectangulo 1,8\u2033 signum USB iuxta Wi-Fi aureum est cum nexus ad data transferenda adest. Sine nexu vel dum sola pila oneratur, cinereum manet. Signum microSD album est si charta parata est, alioquin cinereum."
    ],
    androidGuide: [
      "Install via USB on Android",
      "Mit Android per USB installieren",
      "Instalacja przez USB na Androidzie",
      "Installer par USB sous Android",
      "Instalar por USB en Android",
      "Instalar por USB no Android",
      "Installa via USB su Android",
      "Per Android et USB"
    ],
    androidSetup: [
      "Use the Companion app without a computer. Rectangular Waveshare 1.8 V2 only. 1. Install Smart Rosary Companion 1.0.59 or later. You need an Android phone with USB host (OTG), internet access and a USB data cable. 2. Open USB setup. Choose portrait or landscape, language and content. 3. Check the download size and download the files. Then connect the new Rosary and allow USB access on Android. 4. Initial setup erases all internal data. Confirm erasure only for a new device and leave it plugged in until setup finishes. Already set up? Under Connections, choose Use USB connection or Connect via USB.",
      "Ohne Computer mit der Companion-App. Nur f\xFCr den rechteckigen Waveshare 1.8 V2. 1. Installiere Smart Rosary Companion ab 1.0.59. Du brauchst ein Android-Handy mit USB-Host (OTG), Internet und ein USB-Datenkabel. 2. \xD6ffne \u201EUSB-Einrichtung\u201C. W\xE4hle Hoch- oder Querformat, Sprache und Inhalte. 3. Pr\xFCfe die Downloadgr\xF6\xDFe und lade die Dateien. Schlie\xDFe dann den neuen Rosary an und erlaube den USB-Zugriff auf Android. 4. Die Erstinstallation l\xF6scht alle internen Daten. Best\xE4tige das L\xF6schen nur beim neuen Ger\xE4t und lass das Kabel bis zum Abschluss angeschlossen. Schon eingerichtet? W\xE4hle \u201EVerbindungen\u201C und dann \u201EUSB-Verbindung nutzen\u201C oder \u201EPer USB verbinden\u201C.",
      "W aplikacji Companion bez komputera. Tylko prostok\u0105tny Waveshare 1.8 V2. 1. Zainstaluj Smart Rosary Companion w wersji 1.0.59 lub nowszej. Potrzebujesz telefonu z Androidem i trybem hosta USB (OTG), internetu oraz kabla USB do transmisji danych. 2. Wybierz konfiguracj\u0119 USB, orientacj\u0119 pionow\u0105 lub poziom\u0105, j\u0119zyk i zawarto\u015B\u0107. 3. Sprawd\u017A rozmiar i pobierz pliki. Nast\u0119pnie pod\u0142\u0105cz nowy r\xF3\u017Caniec i zezw\xF3l na dost\u0119p do USB w Androidzie. 4. Pierwsza instalacja usuwa wszystkie dane wewn\u0119trzne. Potwierd\u017A usuni\u0119cie tylko na nowym urz\u0105dzeniu i nie od\u0142\u0105czaj kabla do ko\u0144ca instalacji. R\xF3\u017Caniec jest ju\u017C skonfigurowany? W sekcji Po\u0142\u0105czenia wybierz po\u0142\u0105czenie przez USB.",
      "Avec l\u2019application Companion, sans ordinateur. Uniquement pour le Waveshare 1.8 V2 rectangulaire. 1. Installez Smart Rosary Companion 1.0.59 ou version ult\xE9rieure. Pr\xE9voyez un t\xE9l\xE9phone Android avec mode h\xF4te USB (OTG), Internet et un c\xE2ble USB de donn\xE9es. 2. Ouvrez la configuration USB. Choisissez le mode portrait ou paysage, la langue et le contenu. 3. V\xE9rifiez la taille et t\xE9l\xE9chargez les fichiers. Branchez ensuite le nouveau chapelet et autorisez l\u2019acc\xE8s USB sous Android. 4. La premi\xE8re installation efface toutes les donn\xE9es internes. Confirmez uniquement sur un appareil neuf et laissez le c\xE2ble branch\xE9 jusqu\u2019\xE0 la fin. D\xE9j\xE0 configur\xE9 ? Choisissez la connexion USB dans Connexions.",
      "Usa la aplicaci\xF3n Companion sin ordenador. Solo para el Waveshare 1.8 V2 rectangular. 1. Instala Smart Rosary Companion 1.0.59 o posterior. Necesitas un m\xF3vil Android con modo host USB (OTG), internet y un cable USB de datos. 2. Abre la configuraci\xF3n USB. Elige la orientaci\xF3n vertical u horizontal, el idioma y el contenido. 3. Revisa el tama\xF1o y descarga los archivos. Conecta el rosario nuevo y permite el acceso USB en Android. 4. La primera instalaci\xF3n borra todos los datos internos. Confirma el borrado solo en un dispositivo nuevo y deja el cable conectado hasta el final. \xBFYa est\xE1 configurado? En Conexiones, elige la conexi\xF3n USB.",
      "Usa a aplica\xE7\xE3o Companion sem computador. Apenas para o Waveshare 1.8 V2 retangular. 1. Instala o Smart Rosary Companion 1.0.59 ou posterior. Precisas de um telem\xF3vel Android com modo anfitri\xE3o USB (OTG), internet e um cabo USB de dados. 2. Abre a configura\xE7\xE3o USB. Escolhe a orienta\xE7\xE3o vertical ou horizontal, o idioma e o conte\xFAdo. 3. Verifica o tamanho e descarrega os ficheiros. Liga o novo ros\xE1rio e permite o acesso USB no Android. 4. A primeira instala\xE7\xE3o apaga todos os dados internos. Confirma apenas num dispositivo novo e deixa o cabo ligado at\xE9 ao fim. J\xE1 est\xE1 configurado? Em Liga\xE7\xF5es, escolhe a liga\xE7\xE3o USB.",
      "Usa l\u2019app Companion senza computer. Solo per Waveshare 1.8 V2 rettangolare. 1. Installa Smart Rosary Companion 1.0.59 o successiva. Servono un telefono Android con modalit\xE0 host USB (OTG), Internet e un cavo dati USB. 2. Apri la configurazione USB. Scegli orientamento verticale o orizzontale, lingua e contenuti. 3. Controlla le dimensioni e scarica i file. Collega il nuovo rosario e consenti l\u2019accesso USB su Android. 4. La prima installazione cancella tutti i dati interni. Conferma solo per un dispositivo nuovo e lascia il cavo collegato fino al termine. Gi\xE0 configurato? In Connessioni scegli la connessione USB.",
      "Sine computatro per Companion, solum pro Waveshare 1.8 V2 rectangulo. 1. Installa Smart Rosary Companion 1.0.59 vel recentiorem. Opus est telephono Android cum USB Host (OTG), interreti et fune USB ad data transferenda. 2. Aperi USB setup. Elige situm verticalem vel horizontalem, linguam et materiam. 3. Vide magnitudinem et deprome fasciculos. Deinde novum Rosarium coniunge et aditum USB in Android permitte. 4. Prima institutio omnia data interna delet. Deletionem solum in novo instrumento confirma. Funem usque ad finem ne detrahas. Iam paratum? In Connections elige USB."
    ],
    computerSetup: [
      "Install on a computer",
      "Am Computer installieren",
      "Instalacja na komputerze",
      "Installer sur ordinateur",
      "Instalar en un ordenador",
      "Instalar no computador",
      "Installa dal computer",
      "Per computatrum"
    ],
    intentionDuration: [
      "Choose \u201CDuration from today\u201D to fill both dates. \u201CThis week\u201D ends on Sunday and \u201CThis month\u201D on the last day of the month. \u201COne week\u201D covers seven days. \u201COne month\u201D from 24 December runs through 23 January. Check the dates, adjust them manually if needed and save. The last day ends at 23:59:59 UTC.",
      "\u201EDauer ab heute\u201C setzt beide Daten. \u201EDiese Woche\u201C l\xE4uft bis Sonntag, \u201EDiesen Monat\u201C bis zum Monatsende. \u201EEine Woche\u201C umfasst sieben Tage. \u201EEinen Monat\u201C ab dem 24. Dezember reicht bis einschlie\xDFlich 23. Januar. Pr\xFCfe die Daten, \xE4ndere sie bei Bedarf von Hand und speichere sie. Das Anliegen gilt bis 23:59:59 UTC am letzten Tag.",
      "Wybierz \u201EOkres od dzi\u015B\u201D, aby ustawi\u0107 obie daty. \u201ETen tydzie\u0144\u201D trwa do niedzieli, a \u201ETen miesi\u0105c\u201D do ko\u0144ca miesi\u0105ca. \u201EJeden tydzie\u0144\u201D obejmuje siedem dni. \u201EJeden miesi\u0105c\u201D od 24 grudnia trwa do 23 stycznia w\u0142\u0105cznie. Sprawd\u017A daty, w razie potrzeby popraw je r\u0119cznie i zapisz. Intencja wygasa o 23:59:59 UTC ostatniego dnia.",
      "Choisissez une dur\xE9e \xE0 partir d\u2019aujourd\u2019hui pour remplir les deux dates. \xAB Cette semaine \xBB se termine dimanche et \xAB Ce mois-ci \xBB le dernier jour du mois. \xAB Une semaine \xBB couvre sept jours. \xAB Un mois \xBB \xE0 partir du 24 d\xE9cembre va jusqu\u2019au 23 janvier inclus. V\xE9rifiez les dates, modifiez-les si besoin et enregistrez. Le dernier jour se termine \xE0 23:59:59 UTC.",
      "Elige una duraci\xF3n desde hoy para completar ambas fechas. \xABEsta semana\xBB termina el domingo y \xABEste mes\xBB el \xFAltimo d\xEDa del mes. \xABUna semana\xBB abarca siete d\xEDas. \xABUn mes\xBB desde el 24 de diciembre incluye el 23 de enero. Revisa las fechas, aj\xFAstalas a mano si hace falta y guarda los cambios. El \xFAltimo d\xEDa termina a las 23:59:59 UTC.",
      "Escolha uma dura\xE7\xE3o a partir de hoje para preencher as duas datas. \xABEsta semana\xBB termina no domingo e \xABEste m\xEAs\xBB no \xFAltimo dia do m\xEAs. \xABUma semana\xBB abrange sete dias. \xABUm m\xEAs\xBB a partir de 24 de dezembro inclui o dia 23 de janeiro. Confira as datas, ajuste-as manualmente se necess\xE1rio e guarde. O \xFAltimo dia termina \xE0s 23:59:59 UTC.",
      "Scegli una durata da oggi per compilare entrambe le date. La settimana in corso termina domenica e il mese in corso finisce l\u2019ultimo giorno del mese. Una settimana dura sette giorni. Un mese dal 24 dicembre comprende il 23 gennaio. Controlla le date, modificale a mano se necessario e salva. L\u2019ultimo giorno termina alle 23:59:59 UTC.",
      "Elige \xABDuration from today\xBB ut ambo dies statuantur. \xABThis week\xBB die dominico finitur, \xABThis month\xBB ultimo die mensis. \xABOne week\xBB septem dies complectitur. \xABOne month\xBB a die 24 Decembris usque ad diem 23 Ianuarii inclusive valet. Dies inspice, si opus est manu muta et serva. Ultimus dies hora 23:59:59 UTC finitur."
    ],
    intentionExpiry: ["Setting an end date automatically turns on the filter on the rosary from firmware 2.14. After saving, expired intentions stay in the app, dashboard and editor with an \u201CExpired\u201D label. Only the rosary\u2019s selection list hides them. Turn the filter off in Settings to show them there too. The intention remains visible through 23:59:59 UTC on the end date. Leave it blank to keep it visible indefinitely.", "Ein Enddatum aktiviert ab Firmware 2.14 automatisch den Filter auf dem Rosenkranz. Nach dem Speichern bleiben die Anliegen in App, Dashboard und Editor mit dem Hinweis \u201EAbgelaufen\u201C sichtbar. Nur die Auswahl auf dem Rosenkranz blendet sie aus. Schalte den Filter in den Einstellungen aus, um sie auch dort zu sehen. Das Anliegen bleibt am Enddatum bis 23:59:59 UTC sichtbar. Ohne Enddatum bleibt es dauerhaft sichtbar.", "Od wersji 2.14 data ko\u0144cowa automatycznie w\u0142\u0105cza filtr w r\xF3\u017Ca\u0144cu. Po zapisaniu wygas\u0142e intencje pozostaj\u0105 w aplikacji, panelu i edytorze z etykiet\u0105 \u201EWygas\u0142a\u201D. Znikaj\u0105 tylko z listy wyboru na r\xF3\u017Ca\u0144cu. Wy\u0142\u0105cz filtr w ustawieniach, aby ponownie je tam zobaczy\u0107. Intencja jest widoczna do 23:59:59 UTC w ostatnim dniu. Bez daty ko\u0144cowej pozostaje zawsze widoczna.", "D\xE8s la version 2.14, une date de fin active le filtre du chapelet. Une fois enregistr\xE9es, les intentions expir\xE9es restent dans l\u2019application, le tableau de bord et l\u2019\xE9diteur avec la mention \xAB Expir\xE9e \xBB. Seule la liste de s\xE9lection du chapelet les masque. D\xE9sactivez le filtre dans les r\xE9glages pour les y retrouver. L\u2019intention reste visible jusqu\u2019\xE0 23:59:59 UTC le dernier jour. Sans date de fin, elle reste toujours visible.", "Desde la versi\xF3n 2.14, una fecha de fin activa el filtro del rosario. Al guardar, las intenciones vencidas siguen en la app, el panel y el editor con la etiqueta \xABVencida\xBB. Solo se ocultan en la lista de selecci\xF3n del rosario. Desactiva el filtro en Ajustes para volver a verlas all\xED. La intenci\xF3n sigue visible hasta las 23:59:59 UTC del \xFAltimo d\xEDa. Sin fecha de fin, siempre estar\xE1 visible.", "A partir da vers\xE3o 2.14, a data de fim ativa o filtro no ros\xE1rio. Depois de guardar, as inten\xE7\xF5es expiradas ficam na aplica\xE7\xE3o, no painel e no editor com a indica\xE7\xE3o \xABExpirada\xBB. Apenas a lista de sele\xE7\xE3o do ros\xE1rio as oculta. Desative o filtro nas defini\xE7\xF5es para as ver de novo. A inten\xE7\xE3o fica vis\xEDvel at\xE9 \xE0s 23:59:59 UTC do \xFAltimo dia. Sem data de fim, fica sempre vis\xEDvel.", "Dalla versione 2.14, la data di fine attiva il filtro sul rosario. Dopo il salvataggio, le intenzioni scadute rimangono nell\u2019app, nella dashboard e nell\u2019editor con l\u2019etichetta \xABScaduta\xBB. Solo la lista di selezione del rosario le nasconde. Disattiva il filtro nelle impostazioni per rivederle anche l\xEC. L\u2019intenzione rimane visibile fino alle 23:59:59 UTC del giorno finale. Senza data di fine rimane sempre visibile.", "A versione 2.14 dies finis colum in rosario excitat. Intentiones exactae in applicatione, in tabula et in editore manent cum nota \xABExacta\xBB. Tantum in indice rosarii celantur. In optionibus colum exstingue ut ibi quoque appareant. Intentio usque ad horam 23:59:59 UTC diei ultimi apparet. Sine fine semper apparet."],
    startupAssets: ["See the remaining download size for wallpapers, voices, tones, device languages and intentions. Skip optional content and get it later in Updates & Data. Firmware downloads separately when you install it.", "Sieh vor dem Laden, wie viele Daten f\xFCr Hintergrundbilder, Stimmen, T\xF6ne, Ger\xE4tesprachen und Anliegen noch fehlen. \xDCberspringe die Zusatzinhalte und lade sie bei Bedarf unter \u201EUpdates & Daten\u201C. Firmware wird separat bei der Installation geladen.", "Sprawd\u017A, ile danych zajm\u0105 brakuj\u0105ce tapety, g\u0142osy, d\u017Awi\u0119ki, j\u0119zyki urz\u0105dzenia i intencje. Pomi\u0144 dodatkowe tre\u015Bci i pobierz je p\xF3\u017Aniej w sekcji \u201EAktualizacje i dane\u201D. Oprogramowanie pobiera si\u0119 osobno podczas instalacji.", "V\xE9rifiez le volume restant pour les fonds d\u2019\xE9cran, les voix, les sons, les langues de l\u2019appareil et les intentions. Ignorez ces contenus et retrouvez-les dans Mises \xE0 jour et donn\xE9es. Le micrologiciel se t\xE9l\xE9charge s\xE9par\xE9ment \xE0 l\u2019installation.", "Consulta cu\xE1nto falta por descargar de fondos, voces, sonidos, idiomas del dispositivo e intenciones. Omite el contenido opcional y desc\xE1rgalo cuando lo necesites en Actualizaciones y datos. El firmware se descarga por separado al instalarlo.", "Consulta o volume em falta de fundos, vozes, sons, idiomas do dispositivo e inten\xE7\xF5es. Ignora os conte\xFAdos opcionais e transfere-os mais tarde em Atualiza\xE7\xF5es e dados. O firmware \xE9 transferido \xE0 parte durante a instala\xE7\xE3o.", "Controlla quanti dati mancano per sfondi, voci, suoni, lingue del dispositivo e intenzioni. Salta i contenuti facoltativi e scaricali quando servono in Aggiornamenti e dati. Il firmware si scarica separatamente durante l\u2019installazione.", "Vide quantum adhuc transferendum sit pro imaginibus, vocibus, sonis, linguis instrumenti et intentionibus. Elige \xABSkip\xBB ut haec postea in \xABUpdates & Data\xBB transferas. Programma instrumenti seorsum in ipsa institutione transfertur."],
    formatChoice: ["With firmware 2.10, choose a 12- or 24-hour clock and DD.MM.YYYY or MM/DD/YYYY in Settings. The Rosary and Dashboard share your choices. Vibration appears only on devices with a vibration motor.", "Mit Firmware 2.10 w\xE4hlst du in den Einstellungen die 12- oder 24-Stunden-Anzeige und TT.MM.JJJJ oder MM/TT/JJJJ. Rosary und Dashboard \xFCbernehmen die Auswahl. Vibration erscheint nur bei Ger\xE4ten mit Vibrationsmotor.", "Z firmware 2.10 w ustawieniach wybierzesz zegar 12- lub 24-godzinny oraz dat\u0119 DD.MM.RRRR lub MM/DD/RRRR. R\xF3\u017Caniec i panel korzystaj\u0105 z tych samych ustawie\u0144. Wibracje s\u0105 widoczne tylko na urz\u0105dzeniach z silnikiem wibracyjnym.", "Avec le micrologiciel 2.10, choisissez le format 12 ou 24 h et JJ.MM.AAAA ou MM/JJ/AAAA dans les r\xE9glages. Le chapelet et le tableau de bord reprennent vos choix. La vibration appara\xEEt uniquement sur les appareils \xE9quip\xE9s d\u2019un vibreur.", "Con el firmware 2.10, elige el formato de 12 o 24 horas y DD.MM.AAAA o MM/DD/AAAA en los ajustes. El rosario y el panel comparten tu selecci\xF3n. La vibraci\xF3n solo aparece en dispositivos con motor de vibraci\xF3n.", "Com o firmware 2.10, escolhe nas defini\xE7\xF5es o formato de 12 ou 24 horas e DD.MM.AAAA ou MM/DD/AAAA. O ros\xE1rio e o painel usam as mesmas op\xE7\xF5es. A vibra\xE7\xE3o s\xF3 aparece em dispositivos com motor de vibra\xE7\xE3o.", "Con il firmware 2.10, scegli 12 o 24 ore e GG.MM.AAAA o MM/GG/AAAA nelle impostazioni. Il rosario e il pannello condividono la scelta. La vibrazione appare solo sui dispositivi dotati di motore di vibrazione.", "In versione 2.10 elige horas XII vel XXIV et diem DD.MM.AAAA vel MM/DD/AAAA. Vibratio tantum in instrumentis motore vibratorio praeditis ostenditur."],
    plannerSave: [
      "Use the pencil to edit, the bin to delete and the arrow to read the full text. Select the image next to a title and search by name or file, including microSD. Wait for confirmation on the row. The image needs no restart. Save again repeats only the last confirmed assignment if the schedule is unchanged. With WebMCP, ask to search first, then approve the choice separately.",
      "Der Stift \xF6ffnet die Felder, der Papierkorb l\xF6scht und der Pfeil zeigt den Text. Tippe auf das Bild neben dem Titel und suche nach Bildname oder Datei, auch auf der microSD. Warte auf die Best\xE4tigung in der Zeile. F\xFCr die Bildzuordnung ist kein Neustart n\xF6tig. Ohne offene Zeitplan\xE4nderungen kannst du die letzte best\xE4tigte Zuordnung erneut speichern. Mit WebMCP kannst du zuerst suchen und die Auswahl danach gesondert freigeben.",
      "O\u0142\xF3wek otwiera pola, kosz usuwa wpis, a strza\u0142ka pokazuje tekst. Kliknij obraz obok tytu\u0142u i szukaj nazwy lub pliku, r\xF3wnie\u017C na microSD. Poczekaj na potwierdzenie w wierszu. Nie trzeba ponownie uruchamia\u0107 urz\u0105dzenia. Je\u015Bli harmonogram nie ma niezapisanych zmian, mo\u017Cesz ponownie zapisa\u0107 ostatnie potwierdzone przypisanie. W WebMCP najpierw wyszukaj obraz, a nast\u0119pnie osobno zatwierd\u017A wyb\xF3r.",
      "Le crayon ouvre les champs, la corbeille supprime et la fl\xE8che affiche le texte. Clique sur l\u2019image pr\xE8s du titre et recherche un nom ou un fichier, y compris sur microSD. Attends la confirmation sur la ligne. Aucun red\xE9marrage n\xE9cessaire. Si le planning est \xE0 jour, tu peux enregistrer \xE0 nouveau la derni\xE8re attribution confirm\xE9e. Avec WebMCP, recherche d\u2019abord puis confirme le choix s\xE9par\xE9ment.",
      "El l\xE1piz abre los campos, la papelera elimina y la flecha muestra el texto. Pulsa la imagen junto al t\xEDtulo y busca por nombre o archivo, tambi\xE9n en la microSD. Espera la confirmaci\xF3n en la fila. No hace falta reiniciar. Sin cambios pendientes en el calendario puedes volver a guardar la \xFAltima asignaci\xF3n confirmada. Con WebMCP busca primero y aprueba la selecci\xF3n por separado.",
      "O l\xE1pis abre os campos, o caixote elimina e a seta mostra o texto. Toca na imagem junto ao t\xEDtulo e pesquisa por nome ou ficheiro, incluindo o cart\xE3o microSD. Aguarda a confirma\xE7\xE3o na linha. N\xE3o \xE9 preciso reiniciar. Sem altera\xE7\xF5es pendentes no calend\xE1rio, podes voltar a guardar a \xFAltima atribui\xE7\xE3o confirmada. Com WebMCP, pesquisa primeiro e aprova a escolha em separado.",
      "La matita apre i campi, il cestino elimina e la freccia mostra il testo. Tocca l\u2019immagine accanto al titolo e cerca per nome o file, anche sulla microSD. Attendi la conferma nella riga. Non serve riavviare. Se non ci sono modifiche al calendario da salvare, puoi salvare di nuovo l\u2019ultima assegnazione confermata. Con WebMCP cerca prima e conferma la scelta separatamente.",
      "Stilo emenda, canistro dele, sagitta textum ostende. Elige imaginem iuxta titulum et quaere nomen etiam in charta microSD. Exspecta confirmationem in eodem ordine. Instrumentum denuo accendere non oportet. Nisi mutationes in calendario restant, ultimam imaginem confirmatam iterum servare potes. Per WebMCP primum quaere, deinde electionem separatim confirma."
    ],
    schedulePicture: ["From v2.09, enable prayer wallpaper switching and tap the preview below an intention in the schedule. Choose an image or Automatic to follow the mystery. Catalog pictures have thumbnails. Custom files show their names. The image is saved immediately. Save dates and mysteries separately.", "Ab v2.09 aktiviere \u201EMit dem Gebet wechseln\u201C. Tippe im Zeitplan unter dem Anliegen auf die Vorschau. W\xE4hle ein Bild oder \u201EAutomatisch\u201C f\xFCr das Bild des Geheimnisses. Katalogbilder erkennst du am Vorschaubild, eigene Dateien am Namen. Das Bild wird sofort gespeichert. Datum und Geheimnis speicherst du separat.", "Od wersji 2.09 w\u0142\u0105cz zmian\u0119 obraz\xF3w i dotknij podgl\u0105du pod intencj\u0105 w harmonogramie. Wybierz obraz lub tryb automatyczny, aby u\u017Cy\u0107 obrazu tajemnicy. Obrazy z katalogu maj\u0105 miniatury, a w\u0142asne pliki nazwy. Obraz zapisuje si\u0119 od razu. Daty i tajemnice zapisz osobno.", "\xC0 partir de la version 2.09, activez le changement d\u2019image et touchez l\u2019aper\xE7u sous l\u2019intention du calendrier. Choisissez une image ou le mode automatique pour suivre le myst\xE8re. Le catalogue affiche des miniatures et les fichiers personnels leur nom. L\u2019image est enregistr\xE9e imm\xE9diatement. Enregistrez les dates et myst\xE8res s\xE9par\xE9ment.", "Desde la versi\xF3n 2.09, activa el cambio de imagen y toca la vista previa bajo la intenci\xF3n del calendario. Elige una imagen o el modo autom\xE1tico para seguir el misterio. Ver\xE1s miniaturas del cat\xE1logo y nombres de archivos propios. La imagen se guarda al instante. Guarda aparte las fechas y los misterios.", "A partir da vers\xE3o 2.09, ativa a mudan\xE7a de imagem e toca na pr\xE9-visualiza\xE7\xE3o sob a inten\xE7\xE3o no calend\xE1rio. Escolhe uma imagem ou o modo autom\xE1tico para seguir o mist\xE9rio. O cat\xE1logo mostra miniaturas e os ficheiros pessoais mostram o nome. A imagem \xE9 guardada de imediato. Guarda as datas e os mist\xE9rios em separado.", "Dalla versione 2.09 attiva il cambio di immagine e tocca l\u2019anteprima sotto l\u2019intenzione nel calendario. Scegli un\u2019immagine o la modalit\xE0 automatica per seguire il mistero. Il catalogo mostra miniature e i file personali il nome. L\u2019immagine viene salvata subito. Salva date e misteri separatamente.", "A versione 2.09 mutationem imaginum activa et imaginem sub intentione in calendario tange. Elige imaginem vel modum automaticum ut imago mysterii appareat. Imagines indicis parvae ostenduntur, documentorum propriorum nomina. Imago statim servatur. Dies et mysteria separatim serva."],
    sdBackupProgressTitle: [
      "Backup progress",
      "Fortschritt der Sicherung",
      "Post\u0119p tworzenia kopii",
      "Progression de la sauvegarde",
      "Progreso de la copia",
      "Progresso da c\xF3pia",
      "Avanzamento del backup",
      "Progressus copiae"
    ],
    sdBackupProgressHelp: [
      "After you confirm on the Rosary, the bar shows the progress of writing and checking the backup. Leave the card in place until the Rosary confirms that it has finished.",
      "Nach deiner Best\xE4tigung am Rosary zeigt der Balken, wie weit das Speichern und Pr\xFCfen der Sicherung fortgeschritten ist. Lass die Karte im Ger\xE4t, bis der Rosary den Abschluss best\xE4tigt.",
      "Po potwierdzeniu na r\xF3\u017Ca\u0144cu pasek pokazuje post\u0119p zapisu i sprawdzania kopii. Pozostaw kart\u0119 w urz\u0105dzeniu, a\u017C r\xF3\u017Caniec potwierdzi zako\u0144czenie.",
      "Apr\xE8s confirmation sur le chapelet, la barre indique la progression de l\u2019\xE9criture et de la v\xE9rification de la sauvegarde. Attends la confirmation de fin avant de retirer la carte.",
      "Tras confirmar en el rosario, la barra muestra el progreso de la escritura y la comprobaci\xF3n de la copia. Deja la tarjeta dentro hasta que el rosario confirme que ha terminado.",
      "Depois de confirmares no ros\xE1rio, a barra mostra o progresso da grava\xE7\xE3o e da verifica\xE7\xE3o da c\xF3pia. Deixa o cart\xE3o no dispositivo at\xE9 o ros\xE1rio confirmar a conclus\xE3o.",
      "Dopo la conferma sul rosario, la barra indica l\u2019avanzamento della scrittura e della verifica del backup. Lascia la scheda nel dispositivo finch\xE9 il rosario non conferma il completamento.",
      "Post confirmationem in rosario, linea indicat quantum copiae scriptum et probatum sit. Chartam ne eximas antequam rosarium opus confectum esse indicaverit."
    ],
    sdBackupTitle: [
      "Backup on the microSD card",
      "Sicherung auf der microSD-Karte",
      "Kopia na karcie microSD",
      "Sauvegarde sur carte microSD",
      "Copia de seguridad en la tarjeta microSD",
      "C\xF3pia de seguran\xE7a no cart\xE3o microSD",
      "Backup sulla scheda microSD",
      "Copia in charta microSD"
    ],
    sdBackupHelp: [
      "On supported firmware, open SD card \u2192 Backup on the Rosary or choose SD backups in Companion or the file browser. Confirm on the Rosary. Settings, intentions and schedules, history, statistics and personal pictures from internal storage are saved unencrypted in Rosary/Backups. Gallery images are omitted. Keep the card safe. To restore, choose one of the 12 most recent backups for the same display orientation and hold the confirmation button on the Rosary. The Rosary saves the current state before replacing the data.",
      "\xD6ffne auf einem unterst\xFCtzten Ger\xE4t SD-Karte \u2192 Backup oder w\xE4hle in Companion oder im Dateibrowser \u201ESD-Sicherungen\u201C. Best\xE4tige am Rosary. Die Sicherung enth\xE4lt Einstellungen, Anliegen mit Zeitplan, Verlauf, Statistik und eigene Bilder aus dem internen Speicher. Galerievorlagen bleiben au\xDFen vor. Bewahre die Karte sicher auf, denn die Dateien unter Rosary/Backups sind unverschl\xFCsselt. W\xE4hle zum Wiederherstellen eine der zw\xF6lf j\xFCngsten Sicherungen f\xFCr dieselbe Displayausrichtung aus. Halte die Best\xE4tigung am Rosary gedr\xFCckt. Bevor er die Daten ersetzt, sichert er den aktuellen Stand.",
      "Na obs\u0142ugiwanym urz\u0105dzeniu otw\xF3rz menu karty SD i wybierz kopi\u0119 zapasow\u0105. Mo\u017Cesz te\u017C zacz\u0105\u0107 w aplikacji Companion lub w mened\u017Cerze plik\xF3w. Potwierd\u017A na r\xF3\u017Ca\u0144cu. Kopia zawiera ustawienia, intencje z harmonogramem, histori\u0119, statystyki i w\u0142asne zdj\u0119cia z pami\u0119ci wewn\u0119trznej. Pomija obrazy z galerii. Chro\u0144 kart\u0119, bo pliki w Rosary/Backups nie s\u0105 szyfrowane. Aby przywr\xF3ci\u0107 dane, wybierz jedn\u0105 z 12 ostatnich kopii dla tej samej orientacji ekranu i przytrzymaj przycisk potwierdzenia na r\xF3\u017Ca\u0144cu. Najpierw zostanie zapisany obecny stan.",
      "Si votre appareil le permet, ouvrez le menu de la carte SD puis les sauvegardes, ou passez par Companion ou le gestionnaire de fichiers. Confirmez sur le chapelet. Les r\xE9glages, intentions et horaires, l\u2019historique, les statistiques et les photos personnelles de la m\xE9moire interne sont enregistr\xE9s sans chiffrement dans Rosary/Backups. Les mod\xE8les de la galerie sont exclus. Gardez la carte en lieu s\xFBr. Pour restaurer, choisissez parmi les 12 derni\xE8res sauvegardes celle qui correspond \xE0 l\u2019orientation de votre \xE9cran et maintenez la confirmation sur le chapelet. Il sauvegarde d\u2019abord les donn\xE9es actuelles.",
      "En un dispositivo compatible, abre las copias de seguridad de la tarjeta SD en el rosario, en Companion o en el gestor de archivos. Confirma en el rosario. Los ajustes, las intenciones y su programaci\xF3n, el historial, las estad\xEDsticas y las fotos propias de la memoria interna se guardan sin cifrar en Rosary/Backups. Se omiten las im\xE1genes de la galer\xEDa. Guarda la tarjeta en un lugar seguro. Para restaurar, elige una de las 12 copias m\xE1s recientes con la misma orientaci\xF3n de pantalla y mant\xE9n pulsado el bot\xF3n de confirmaci\xF3n en el rosario. Antes de reemplazar los datos se guarda el estado actual.",
      "Num dispositivo compat\xEDvel, abre as c\xF3pias de seguran\xE7a do cart\xE3o SD no ros\xE1rio, no Companion ou no gestor de ficheiros. Confirma no ros\xE1rio. As defini\xE7\xF5es, as inten\xE7\xF5es e os seus hor\xE1rios, o hist\xF3rico, as estat\xEDsticas e as fotos pessoais da mem\xF3ria interna s\xE3o guardados sem encripta\xE7\xE3o em Rosary/Backups. As imagens da galeria ficam de fora. Guarda o cart\xE3o em seguran\xE7a. Para restaurar, escolhe uma das 12 c\xF3pias mais recentes com a mesma orienta\xE7\xE3o do ecr\xE3 e mant\xE9m premida a confirma\xE7\xE3o no ros\xE1rio. O estado atual \xE9 guardado antes da substitui\xE7\xE3o.",
      "Sui dispositivi compatibili apri i backup della scheda SD sul rosario, in Companion o nel gestore dei file. Conferma sul rosario. Le impostazioni, le intenzioni con il calendario, la cronologia, le statistiche e le foto personali della memoria interna vengono salvate senza cifratura in Rosary/Backups. Le immagini della galleria sono escluse. Custodisci la scheda in un luogo sicuro. Per ripristinare, scegli uno dei 12 backup pi\xF9 recenti con lo stesso orientamento dello schermo e tieni premuta la conferma sul rosario. Prima della sostituzione viene salvato lo stato attuale.",
      "Si instrumentum id sinit, elige copias in tabula chartae SD, in Companion vel in indice documentorum. Confirma in rosario. In Rosary/Backups servantur optiones, intentiones cum temporibus, historia, numeri precum et imagines propriae ex memoria interna. Imagines ex pinacotheca omittuntur. Chartam diligenter custodi, quia data non sunt occultata. Ad restituendum elige unam ex duodecim copiis recentissimis eodem situ scrinii factam et preme diutius bullam confirmationis in rosario. Prius status praesens servatur."
    ],
    diagHelp: [
      "The blue bars show free memory. Green shows battery and USB readings. The limit in mA is the configured charging limit. The pink panel shows acceleration on the three axes of the motion sensor.\n\nThe cycle count is an estimate. Charging twice from 20% to 70% adds one full cycle. Only increases observed while the device is on count from the first use of this firmware. A restart preserves the count. Erasing settings storage clears it.",
      "Die blauen Balken zeigen den freien Arbeitsspeicher. Im gr\xFCnen Feld stehen die Akku- und USB-Werte. \u201ELimit\u201C ist die eingestellte Ladestromgrenze in mA. Unten siehst du die Beschleunigung auf den drei Achsen des Bewegungssensors.\n\nDie Ladezyklen sind gesch\xE4tzt. Zweimal von 20 auf 70 % aufladen ergibt einen vollen Zyklus. Gez\xE4hlt wird ab dieser Firmware, w\xE4hrend der Rosary eingeschaltet ist. Der Wert bleibt bei einem Neustart erhalten. Beim L\xF6schen der Einstellungspartition geht er verloren.",
      "Niebieskie paski pokazuj\u0105 woln\u0105 pami\u0119\u0107. Zielone pole zawiera odczyty akumulatora i USB. Limit w mA oznacza ustawion\u0105 granic\u0119 pr\u0105du \u0142adowania. Na dole wida\u0107 przyspieszenie w trzech osiach czujnika ruchu.\n\nLiczba cykli jest szacunkowa. Dwa \u0142adowania od 20 do 70% daj\u0105 jeden pe\u0142ny cykl. Zliczanie rozpoczyna si\u0119 od tej wersji oprogramowania i dzia\u0142a tylko przy w\u0142\u0105czonym r\xF3\u017Ca\u0144cu. Ponowne uruchomienie zachowuje wynik. Wymazanie partycji ustawie\u0144 zeruje go.",
      "Les barres bleues indiquent la m\xE9moire disponible. Le cadre vert affiche les valeurs de la batterie et du port USB. La limite en mA correspond au courant de charge maximal r\xE9gl\xE9. En bas figurent les acc\xE9l\xE9rations sur les trois axes du capteur.\n\nLe nombre de cycles est estim\xE9. Deux charges de 20 \xE0 70 % repr\xE9sentent un cycle complet. Le comptage commence avec cette version du micrologiciel, lorsque le chapelet est allum\xE9. Il est conserv\xE9 apr\xE8s un red\xE9marrage et remis \xE0 z\xE9ro si la partition des r\xE9glages est effac\xE9e.",
      "Las barras azules indican la memoria libre. En verde se muestran los valores de la bater\xEDa y del USB. El l\xEDmite en mA es el tope de corriente de carga configurado. Abajo ver\xE1s la aceleraci\xF3n en los tres ejes del sensor de movimiento.\n\nLos ciclos de carga son una estimaci\xF3n. Dos cargas del 20 al 70 % equivalen a un ciclo completo. El recuento empieza con esta versi\xF3n del firmware y solo avanza con el rosario encendido. Se conserva al reiniciar y se pierde al borrar la partici\xF3n de ajustes.",
      "As barras azuis mostram a mem\xF3ria livre. A verde surgem os valores da bateria e da liga\xE7\xE3o USB. O limite em mA \xE9 a corrente m\xE1xima de carregamento configurada. Em baixo v\xEAs a acelera\xE7\xE3o nos tr\xEAs eixos do sensor de movimento.\n\nO n\xFAmero de ciclos \xE9 uma estimativa. Dois carregamentos de 20 a 70 % equivalem a um ciclo completo. A contagem come\xE7a com esta vers\xE3o do firmware e s\xF3 avan\xE7a com o ros\xE1rio ligado. Mant\xE9m-se ao reiniciar e perde-se ao apagar a parti\xE7\xE3o das defini\xE7\xF5es.",
      "Le barre blu mostrano la memoria libera. Il riquadro verde riporta i valori della batteria e della porta USB. Il limite in mA indica la corrente di carica massima impostata. In basso trovi le accelerazioni sui tre assi del sensore di movimento.\n\nI cicli di carica sono stimati. Due ricariche dal 20 al 70% equivalgono a un ciclo completo. Il conteggio parte da questa versione del firmware e prosegue solo a rosario acceso. Rimane dopo il riavvio e si azzera cancellando la partizione delle impostazioni.",
      "Lineae caeruleae memoriam liberam indicant. In campo viridi apparent mensurae altilis et nexus USB. Limes in mA maximam vim currentis ad alendum constitutam indicat. Infra monstratur acceleratio secundum tres axes.\n\nNumerus cyclorum aestimatur. Si bis ab 20 ad 70 % oneratur altilis, unus cyclus completur. Computatio ab hac versione incipit et tantum in rosario accenso procedit. Numerus post novum initium manet, sed deletur si memoria optionum tota deletur."
    ],
    readerHelp: [
      "Check the preview for your display. The title can wrap. The icon, mystery and part number follow the schedule. A thin scroll bar indicates more text. If you leave the mystery unset, its icon and number are hidden in the preview.",
      "Pr\xFCfe den Umbruch in der Vorschau f\xFCr dein Display. Der Titel darf mehrere Zeilen belegen. Symbol, Geheimnis und Teilnummer richten sich nach dem Zeitplan. Eine schmale Leiste zeigt an, wenn du im Text scrollen kannst. Wenn du kein Geheimnis ausw\xE4hlst, bleiben Symbol und Teilnummer in der Vorschau ausgeblendet.",
      "Sprawd\u017A podzia\u0142 wierszy w podgl\u0105dzie swojego ekranu. Tytu\u0142 mo\u017Ce zaj\u0105\u0107 kilka wierszy. Ikona, tajemnica i numer cz\u0119\u015Bci odpowiadaj\u0105 harmonogramowi. W\u0105ski pasek wskazuje, \u017Ce tekst mo\u017Cna przewija\u0107. Je\u015Bli nie wybierzesz tajemnicy, w podgl\u0105dzie nie pojawi\u0105 si\u0119 jej ikona ani numer cz\u0119\u015Bci.",
      "V\xE9rifiez les retours \xE0 la ligne dans l\u2019aper\xE7u de votre \xE9cran. Le titre peut occuper plusieurs lignes. L\u2019ic\xF4ne, le myst\xE8re et le num\xE9ro suivent le calendrier. Une fine barre indique que le texte d\xE9file. Sans myst\xE8re s\xE9lectionn\xE9, l\u2019aper\xE7u masque son ic\xF4ne et le num\xE9ro de la partie.",
      "Comprueba los saltos de l\xEDnea en la vista previa de tu pantalla. El t\xEDtulo puede ocupar varias l\xEDneas. El icono, el misterio y el n\xFAmero de parte reflejan la programaci\xF3n. Una barra fina indica que puedes desplazar el texto. Si no eliges un misterio, la vista previa oculta el icono y el n\xFAmero de la parte.",
      "Verifica as quebras de linha na pr\xE9-visualiza\xE7\xE3o do teu ecr\xE3. O t\xEDtulo pode ocupar v\xE1rias linhas. O \xEDcone, o mist\xE9rio e o n\xFAmero da parte seguem o hor\xE1rio. Uma barra fina indica que podes deslocar o texto. Se n\xE3o escolheres um mist\xE9rio, a pr\xE9-visualiza\xE7\xE3o oculta o \xEDcone e o n\xFAmero da parte.",
      "Controlla le interruzioni di riga nell\u2019anteprima del tuo schermo. Il titolo pu\xF2 occupare pi\xF9 righe. Icona, mistero e numero della parte seguono il calendario. Una barra sottile indica che puoi scorrere il testo. Se non scegli un mistero, l\u2019anteprima nasconde l\u2019icona e il numero della parte.",
      "In imagine praevia inspice ubi versus finiantur. Titulus plures versus habere potest. Signum, mysterium et numerus partis ordinem statutum sequuntur. Linea tenuis ostendit textum moveri posse. Si mysterium non eligis, in exemplo nec imago nec numerus partis apparet."
    ],
    filesTitle: [
      "File browser",
      "Dateibrowser",
      "Przegl\u0105darka plik\xF3w",
      "Explorateur de fichiers",
      "Explorador de archivos",
      "Explorador de ficheiros",
      "Gestione file",
      "Index documentorum"
    ],
    sdGuide: [
      "Wi-Fi and SD card",
      "WLAN und SD-Karte",
      "Wi-Fi i karta SD",
      "Wi-Fi et carte SD",
      "Wi-Fi y tarjeta SD",
      "Wi-Fi e cart\xE3o SD",
      "Wi-Fi e scheda SD",
      "Wi-Fi et memoria SD"
    ],
    sdFiles: [
      "File browser",
      "Dateibrowser",
      "Przegl\u0105darka plik\xF3w",
      "Explorateur de fichiers",
      "Explorador de archivos",
      "Explorador de ficheiros",
      "Gestione file",
      "Index documentorum"
    ],
    sdFilesHelp: [
      "Below the file browser, expand \u201CSD card \xB7 Choose media and create a ZIP\u201D to select a voice and wallpaper from the card or prepare a ZIP for a card reader. On supported devices, the SD backups count appears below Alert sounds. Open Wallpaper \u2192 20 Rosary mysteries to download or select a pack. Open File browser. Choose storage and file type on the left or use the selectors at the top on small screens. Scroll in the file area. On S3 models with firmware 2.06 or later, choose Internal storage to install a voice or up to three sounds. Replacing the voice resets the sounds. On rectangular S3 models with a ready SD card, select the card to add pictures, voices or sounds from the library and manage the archive. If reading files fails, check the connection and try again in the same view.",
      "Klappe unter dem Dateibrowser \u201ESD-Karte \xB7 Medien ausw\xE4hlen und ZIP erstellen\u201C auf. Dort w\xE4hlst du eine Stimme und ein Hintergrundbild von der Karte aus oder stellst ein ZIP-Paket f\xFCr den Kartenleser zusammen. Bei Ger\xE4ten mit Sicherungsfunktion siehst du unter \u201EHinweist\xF6ne\u201C den Eintrag \u201ESD-Sicherungen\u201C mit der Anzahl der Sicherungen. Unter \u201EHintergrund \u2192 20 Rosenkranzgeheimnisse\u201C kannst du ein Paket herunterladen oder ausw\xE4hlen. \xD6ffne den Dateibrowser. W\xE4hle Speicher und Dateityp links aus, auf kleinen Bildschirmen oben. Scrolle im Dateibereich. Auf S3-Ger\xE4ten ab Firmware 2.06 kannst du unter \u201EInterner Speicher\u201C eine Stimme oder bis zu drei Hinweist\xF6ne installieren. Eine neue Stimme setzt die T\xF6ne zur\xFCck. Beim rechteckigen S3 kannst du eine betriebsbereite SD-Karte ausw\xE4hlen, \xFCber die Mediathek Bilder, Stimmen und T\xF6ne hinzuf\xFCgen und das Archiv verwalten. Falls die Dateien nicht geladen werden, pr\xFCfe die Verbindung und w\xE4hle in derselben Ansicht \u201EErneut versuchen\u201C.",
      "Pod przegl\u0105dark\u0105 plik\xF3w rozwi\u0144 \u201EKarta SD \xB7 Wyb\xF3r multimedi\xF3w i tworzenie pliku ZIP\u201D. Wybierz g\u0142os i tapet\u0119 z karty lub przygotuj plik ZIP do skopiowania za pomoc\u0105 czytnika kart. Je\u015Bli urz\u0105dzenie obs\u0142uguje kopie zapasowe, pod pozycj\u0105 \u201ESygna\u0142y\u201D zobaczysz \u201EKopie na karcie SD\u201D i ich liczb\u0119. W sekcji \u201ETapeta \u2192 20 tajemnic r\xF3\u017Ca\u0144ca\u201D pobierz lub wybierz pakiet. Otw\xF3rz przegl\u0105dark\u0119 plik\xF3w. Wybierz pami\u0119\u0107 i typ pliku po lewej stronie, a na ma\u0142ym ekranie u g\xF3ry. Przewijaj obszar plik\xF3w. Na S3 z oprogramowaniem od 2.06 wybierz pami\u0119\u0107 wewn\u0119trzn\u0105, aby zainstalowa\u0107 g\u0142os lub do trzech d\u017Awi\u0119k\xF3w. Zmiana g\u0142osu przywraca domy\u015Blne d\u017Awi\u0119ki. Na prostok\u0105tnym S3 wybierz gotow\u0105 kart\u0119 SD, aby doda\u0107 obrazy, g\u0142osy i d\u017Awi\u0119ki z biblioteki oraz zarz\u0105dza\u0107 archiwum. Je\u015Bli nie mo\u017Cna odczyta\u0107 plik\xF3w, sprawd\u017A po\u0142\u0105czenie i spr\xF3buj ponownie w tym samym widoku.",
      "Sous l\u2019explorateur de fichiers, ouvrez \xAB Carte SD \xB7 Choisir les m\xE9dias et cr\xE9er un ZIP \xBB pour choisir une voix et un fond d\u2019\xE9cran sur la carte ou pr\xE9parer une archive ZIP \xE0 transf\xE9rer avec un lecteur de cartes. Sur les appareils compatibles, \xAB Sauvegardes sur SD \xBB et leur nombre figurent sous \xAB Sons d\u2019alerte \xBB. Dans Fond d\u2019\xE9cran \u2192 20 myst\xE8res du rosaire, t\xE9l\xE9chargez ou s\xE9lectionnez un pack. Ouvrez l\u2019explorateur de fichiers. Choisissez le stockage et le type de fichier \xE0 gauche ou en haut sur petit \xE9cran. Faites d\xE9filer la zone des fichiers. Sur les S3 \xE0 partir du firmware 2.06, choisissez le stockage interne pour installer une voix ou jusqu\u2019\xE0 trois sons. Changer de voix r\xE9tablit les sons par d\xE9faut. Sur le S3 rectangulaire, s\xE9lectionnez la carte SD pr\xEAte \xE0 l\u2019emploi pour ajouter des images, voix et sons depuis la m\xE9diath\xE8que et g\xE9rer les archives. En cas d\u2019\xE9chec de lecture, v\xE9rifiez la connexion et r\xE9essayez dans la m\xEAme vue.",
      "Debajo del explorador de archivos, abre \xABTarjeta SD \xB7 Elegir contenido y crear un ZIP\xBB para elegir una voz y un fondo de la tarjeta o preparar un ZIP para copiarlo con un lector de tarjetas. En los dispositivos compatibles, \xABCopias en la SD\xBB y su n\xFAmero aparecen debajo de \xABTonos de aviso\xBB. En Fondo \u2192 20 misterios del rosario, descarga o selecciona un paquete. Abre el explorador de archivos. Elige el almacenamiento y el tipo de archivo a la izquierda o arriba en pantallas peque\xF1as. Despl\xE1zate por el \xE1rea de archivos. En los S3 con firmware 2.06 o posterior, elige el almacenamiento interno para instalar una voz o hasta tres tonos. Cambiar la voz restablece los tonos predeterminados. En el S3 rectangular, selecciona una tarjeta SD preparada para a\xF1adir im\xE1genes, voces y tonos desde la biblioteca y gestionar el archivo. Si falla la lectura, comprueba la conexi\xF3n e int\xE9ntalo de nuevo en la misma vista.",
      "Por baixo do explorador de ficheiros, abre \xABCart\xE3o SD \xB7 Escolher conte\xFAdos e criar um ZIP\xBB para escolher uma voz e um fundo do cart\xE3o ou preparar um ZIP para usar com um leitor de cart\xF5es. Nos dispositivos compat\xEDveis, \xABC\xF3pias no cart\xE3o SD\xBB e o respetivo n\xFAmero aparecem por baixo de \xABSons de aviso\xBB. Em Fundo \u2192 20 mist\xE9rios do ros\xE1rio, descarregue ou escolha um pacote. Abre o explorador de ficheiros. Escolhe o armazenamento e o tipo de ficheiro \xE0 esquerda ou, em ecr\xE3s pequenos, no topo. Desloca a lista de ficheiros. Nos S3 com firmware 2.06 ou posterior, escolhe o armazenamento interno para instalar uma voz ou at\xE9 tr\xEAs sons. Mudar a voz rep\xF5e os sons predefinidos. No S3 retangular, seleciona um cart\xE3o SD pronto a usar para adicionar imagens, vozes e sons da biblioteca e gerir o arquivo. Se a leitura falhar, verifica a liga\xE7\xE3o e tenta novamente na mesma vista.",
      "Sotto Gestione file, apri la sezione della scheda SD per scegliere la voce e lo sfondo dalla scheda o creare un archivio ZIP da trasferire tramite un lettore di schede. Sui dispositivi compatibili il numero dei backup sulla scheda SD appare sotto i suoni di avviso. In Sfondo, apri i 20 misteri del rosario per scaricare o scegliere un pacchetto. Apri Gestione file. Scegli la memoria e il tipo di file a sinistra o in alto sui piccoli schermi. Scorri nell\u2019area dei file. Sui modelli S3 dal firmware 2.06, scegli la memoria interna per installare una voce o fino a tre suoni. Cambiare voce ripristina i suoni predefiniti. Sul modello S3 rettangolare seleziona la scheda SD pronta per aggiungere immagini, voci e suoni dalla raccolta e gestire l\u2019archivio. Se la lettura non riesce, verifica la connessione e riprova nella stessa schermata.",
      "Sub indice documentorum aperi partem chartae SD ut vocem et imaginem e charta eligas aut fasciculum ZIP pares ad documenta ope lectoris in chartam transferenda. Si instrumentum exemplaria servare potest, numerus exemplarium in charta SD sub sonis monitoriis ostenditur. In Imagine aperi XX mysteria Rosarii ut fasciculum deponas vel eligas. Aperi indicem documentorum. Elige memoriam et genus documenti a sinistris vel in parvis involucris in summo. Indicem documentorum percurre. In S3 a versione 2.06 elige memoriam internam ut vocem vel usque ad tres sonos imponas. Voce mutata, soni pristini restituuntur. In S3 rectangulo elige chartam SD paratam ut imagines, voces et sonos e bibliotheca addas et archivum administres. Si documenta legi nequeunt, nexum inspice et in eadem pagina iterum tenta."
    ],
    fileAssignment: [
      "In the dialog, choose Assign a prayer for a whole group, a chaplet or an individual mystery (I\u2013V). Delete asks for confirmation. Under Settings \u2192 Prayer wallpapers you can restore the defaults or keep one image. If a read fails, choose Read again.\n\nThe selector shows the assigned prayer. A plus and a number indicate additional assignments. Open the list to see all checked prayers.",
      "W\xE4hle im Bilddialog \u201EGebet zuordnen\u201C f\xFCr eine ganze Geheimnisgruppe, eine Krone oder ein einzelnes Geheimnis (I\u2013V). Zum L\xF6schen musst du die R\xFCckfrage best\xE4tigen. Unter \u201EEinstellungen \u2192 Gebetshintergr\xFCnde\u201C kannst du die Werkseinstellung wiederherstellen oder ein festes Bild behalten. Bei Verbindungsproblemen tippe auf \u201EErneut lesen\u201C.\n\nDas Auswahlfeld zeigt das zugeordnete Gebet. Eine Zahl mit Pluszeichen steht f\xFCr weitere Zuordnungen. \xD6ffne die Liste, um alle markierten Gebete zu sehen.",
      "W oknie obrazu wybierz \u201EPrzypisz modlitw\u0119\u201D dla ca\u0142ej cz\u0119\u015Bci r\xF3\u017Ca\u0144ca, koronki lub pojedynczej tajemnicy (I\u2013V). Usuni\u0119cie wymaga potwierdzenia. W ustawieniach tapet modlitw przywr\xF3cisz ustawienia domy\u015Blne lub wybierzesz jeden sta\u0142y obraz. W razie b\u0142\u0119du wybierz \u201EOdczytaj ponownie\u201D.\n\nPole wyboru pokazuje przypisan\u0105 modlitw\u0119. Liczba z plusem oznacza dodatkowe przypisania. Rozwi\u0144 list\u0119, aby zobaczy\u0107 wszystkie zaznaczone modlitwy.",
      "Dans la fen\xEAtre de l\u2019image, choisissez \xAB Associer une pri\xE8re \xBB pour une s\xE9rie, un chapelet ou un myst\xE8re (I\u2013V). La suppression demande confirmation. Dans les r\xE9glages des fonds de pri\xE8re, restaurez les valeurs par d\xE9faut ou gardez une image fixe. En cas d\u2019\xE9chec, choisissez \xAB Relire \xBB.\n\nLe s\xE9lecteur indique la pri\xE8re associ\xE9e. Un nombre pr\xE9c\xE9d\xE9 du signe plus indique les autres associations. Ouvrez la liste pour voir toutes les pri\xE8res coch\xE9es.",
      "En el di\xE1logo, elige \xABAsignar una oraci\xF3n\xBB para un grupo, una coronilla o un misterio (I\u2013V). Debes confirmar la eliminaci\xF3n. En los ajustes de fondos de oraci\xF3n puedes restaurar los valores predeterminados o mantener una imagen fija. Si falla la lectura, elige \xABVolver a leer\xBB.\n\nEl selector muestra la oraci\xF3n asignada. Un n\xFAmero con el signo m\xE1s indica otras asignaciones. Abre la lista para ver todas las oraciones marcadas.",
      "Na janela da imagem, escolhe \xABAtribuir ora\xE7\xE3o\xBB para um grupo, uma coroa ou um mist\xE9rio (I\u2013V). A elimina\xE7\xE3o exige confirma\xE7\xE3o. Nas defini\xE7\xF5es dos fundos de ora\xE7\xE3o podes repor os valores iniciais ou manter uma imagem fixa. Se a leitura falhar, escolhe \xABLer novamente\xBB.\n\nO seletor mostra a ora\xE7\xE3o atribu\xEDda. Um n\xFAmero com o sinal de mais indica outras atribui\xE7\xF5es. Abre a lista para ver todas as ora\xE7\xF5es assinaladas.",
      "Nella finestra scegli \xABAssign a prayer\xBB per un gruppo, una coroncina o un mistero (I\u2013V). Per eliminare devi confermare. Nelle impostazioni degli sfondi puoi ripristinare i valori predefiniti o mantenere una sola immagine. Se la lettura fallisce, scegli \xABRead again\xBB.\n\nIl selettore mostra la preghiera associata. Un numero con il segno pi\xF9 indica altre associazioni. Apri l\u2019elenco per vedere tutte le preghiere selezionate.",
      "In fenestra elige \xABAssign a prayer\xBB pro serie, corona vel singulo mysterio (I\u2013V). Deletionem confirma. In optionibus imagines pristinas restitue vel unam retine. Si lectio deficit, elige \xABRead again\xBB.\n\nOratio imagini attributa in indice apparet. Numerus cum signo + alias orationes indicat. Aperi indicem ut omnes orationes signatas videas."
    ],
    masterMute: [
      "In the dashboard and live view a speaker without a strike through it means sound is on. A red crossed-out speaker means sound is muted. In live view the speaker is on the left, the battery in the middle and Bluetooth on the right. On AMOLED models, press BOOT briefly to mute the speaker or restore sound. A crossed-out speaker appears in the dashboard and in Companion 1.0.44 while muted. Voice and bell settings stay unchanged.\n\nFrom firmware 1.82, install the voice and sound themes together on AMOLED models. Under Settings \u2192 Sound theme, choose from the installed themes. Evening light is the default. Prayer wallpapers appear below general settings.",
      "Im Dashboard und in der Live-Ansicht steht der Lautsprecher ohne Querstrich f\xFCr eingeschalteten Ton. Ist er rot und durchgestrichen, ist der Ton aus. In der Live-Ansicht siehst du links den Lautsprecher, in der Mitte den Akku und rechts Bluetooth. Bei AMOLED-Ger\xE4ten schaltet ein kurzer Druck auf BOOT den Lautsprecher stumm oder wieder frei. Solange er stumm ist, erscheint ein durchgestrichener Lautsprecher im Dashboard und ab Version 1.0.44 in der App. Die Einstellungen f\xFCr Stimme und Glockenton bleiben erhalten.\n\nAb Firmware 1.82 installierst du auf AMOLED-Ger\xE4ten die Klangthemen zusammen mit der Stimme. Unter \u201EEinstellungen \u2192 Klangthema\u201C siehst und wechselst du das aktive Thema. Voreingestellt ist Abendlicht. Die Gebetshintergr\xFCnde findest du unter den allgemeinen Einstellungen.",
      "W panelu i na podgl\u0105dzie na \u017Cywo nieprzekre\u015Blony g\u0142o\u015Bnik oznacza w\u0142\u0105czony d\u017Awi\u0119k, a czerwony przekre\u015Blony g\u0142o\u015Bnik oznacza wyciszenie. Na podgl\u0105dzie g\u0142o\u015Bnik jest po lewej, bateria po\u015Brodku, a Bluetooth po prawej. W modelach AMOLED naci\u015Bnij kr\xF3tko BOOT, aby wyciszy\u0107 g\u0142o\u015Bnik lub przywr\xF3ci\u0107 d\u017Awi\u0119k. Przekre\u015Blony g\u0142o\u015Bnik w panelu i aplikacji od wersji 1.0.44 oznacza wyciszenie. Ustawienia g\u0142osu i dzwonka pozostaj\u0105 bez zmian.\n\nOd wersji 1.82 w modelach AMOLED zainstaluj motywy d\u017Awi\u0119kowe razem z g\u0142osem. W panelu w ustawieniach wybierz \u201EMotyw d\u017Awi\u0119kowy\u201D. Domy\u015Blny motyw to \u015Awiat\u0142o wieczoru. Tapety modlitw s\u0105 pod ustawieniami og\xF3lnymi.",
      "Dans le tableau de bord et la vue en direct, le haut-parleur non barr\xE9 indique que le son est actif. Rouge et barr\xE9, il indique que le son est coup\xE9. En direct, on voit de gauche \xE0 droite le haut-parleur, la batterie et le Bluetooth. Sur les mod\xE8les AMOLED, appuyez bri\xE8vement sur BOOT pour couper ou r\xE9tablir le son. Un haut-parleur barr\xE9 signale le mode silencieux dans le tableau de bord et dans l\u2019application depuis la version 1.0.44. La voix et la cloche conservent leurs r\xE9glages.\n\nDepuis la version 1.82, installez les th\xE8mes sonores avec la voix sur AMOLED. Dans les r\xE9glages, \xAB Th\xE8me sonore \xBB indique le th\xE8me actif et permet de le modifier. Lumi\xE8re du soir est le choix par d\xE9faut. Les fonds de pri\xE8re se trouvent sous les r\xE9glages g\xE9n\xE9raux.",
      "En el panel y la vista en directo, el altavoz sin tachar indica que el sonido est\xE1 activo. El altavoz rojo tachado indica silencio. En directo se ven de izquierda a derecha el altavoz, la bater\xEDa y el Bluetooth. En los modelos AMOLED, pulsa brevemente BOOT para silenciar o reactivar el altavoz. Un altavoz tachado indica silencio en el panel y en la aplicaci\xF3n desde la versi\xF3n 1.0.44. Se mantienen los ajustes de voz y campana.\n\nDesde la versi\xF3n 1.82, instala los temas de sonido junto con la voz en AMOLED. En los ajustes, \xABTema sonoro\xBB muestra el tema activo y permite cambiarlo. El predeterminado es Luz del atardecer. Los fondos de oraci\xF3n aparecen debajo de los ajustes generales.",
      "No painel e na vista em direto, o altifalante sem tra\xE7o indica que o som est\xE1 ligado. Se estiver vermelho e riscado, o som est\xE1 desligado. Em direto v\xEA o altifalante \xE0 esquerda, a bateria ao centro e o Bluetooth \xE0 direita. Nos modelos AMOLED, prime brevemente BOOT para silenciar ou reativar o som. Um altifalante riscado indica sil\xEAncio no painel e na aplica\xE7\xE3o a partir da vers\xE3o 1.0.44. As defini\xE7\xF5es de voz e campainha mant\xEAm-se.\n\nDesde a vers\xE3o 1.82, instala os temas sonoros com a voz nos modelos AMOLED. Nas defini\xE7\xF5es, \xABTema sonoro\xBB mostra o tema ativo e permite alter\xE1-lo. O tema inicial \xE9 Luz da tarde. Os fundos de ora\xE7\xE3o ficam abaixo das defini\xE7\xF5es gerais.",
      "Nel pannello e nella vista in tempo reale, l\u2019altoparlante non barrato indica che il suono \xE8 attivo. Se \xE8 rosso e barrato, il suono \xE8 disattivato. Da sinistra a destra si vedono l\u2019altoparlante, la batteria e il Bluetooth. Sui modelli AMOLED premi brevemente BOOT per disattivare o ripristinare il suono. Un altoparlante barrato indica il silenzio nel pannello e nell\u2019app dalla versione 1.0.44. Le impostazioni di voce e campana restano invariate.\n\nDalla versione 1.82 installa i temi sonori con la voce sui modelli AMOLED. Nelle impostazioni, \xABSound theme\xBB mostra il tema attivo e permette di cambiarlo. Il tema predefinito \xE8 Evening light. Gli sfondi di preghiera sono sotto le impostazioni generali.",
      "In tabula et in imagine praesentanea signum soni sine linea transversa sonum indicat, rubrum linea transversa notatum silentium. A sinistra ad dextram vides signum soni, statum pilae et signum Bluetooth. In exemplaribus AMOLED breviter preme BOOT ut sonum comprimas vel restituas. Signum transversum in tabula et in applicatione a versione 1.0.44 silentium indicat. Optiones vocis et campanae servantur.\n\nA versione 1.82 in exemplaribus AMOLED sonos cum voce institue. In optionibus sub \xABSound theme\xBB genus sonorum videre et mutare potes. Initio \xABEvening light\xBB adhibetur. Imagines precum infra optiones generales sunt."
    ],
    soundPreview: [
      "On models with sound themes, press \u25B6 next to the selection to listen in your browser. Press \u25A0 to stop. Loading a preview requires internet access. Playback leaves the Rosary volume unchanged.",
      "Bei Modellen mit Klangthemen h\xF6rst du mit \u25B6 neben der Auswahl eine Vorschau im Browser. Mit \u25A0 stoppst du sie. Zum Laden brauchst du Internet. Die Lautst\xE4rke am Rosary bleibt gleich.",
      "W modelach z motywami d\u017Awi\u0119kowymi naci\u015Bnij \u25B6 obok wybranego motywu, aby pos\u0142ucha\u0107 go w przegl\u0105darce. Naci\u015Bnij \u25A0, aby zatrzyma\u0107 odtwarzanie. Pobranie pr\xF3bki wymaga dost\u0119pu do internetu. G\u0142o\u015Bno\u015B\u0107 na r\xF3\u017Ca\u0144cu si\u0119 nie zmienia.",
      "Sur les mod\xE8les avec th\xE8mes sonores, appuyez sur \u25B6 \xE0 c\xF4t\xE9 du th\xE8me choisi pour l\u2019\xE9couter dans le navigateur. Appuyez sur \u25A0 pour arr\xEAter. Le chargement de l\u2019extrait n\xE9cessite une connexion internet. Le volume du chapelet reste inchang\xE9.",
      "En los modelos con temas de sonido, pulsa \u25B6 junto al tema elegido para escucharlo en el navegador. Pulsa \u25A0 para detenerlo. Necesitas internet para cargar la muestra. El volumen del rosario no cambia.",
      "Nos modelos com temas sonoros, prima \u25B6 ao lado do tema escolhido para o ouvir no navegador. Prima \u25A0 para parar. Precisa de internet para carregar a amostra. O volume do ros\xE1rio n\xE3o muda.",
      "Nei modelli con temi sonori, premi \u25B6 accanto al tema scelto per ascoltarlo nel browser. Premi \u25A0 per fermare la riproduzione. Per caricare l\u2019anteprima serve una connessione a internet. Il volume del rosario resta invariato.",
      "Si rosarium varios sonos praebet, preme \u25B6 iuxta sonum electum ut exemplum in navigatro audias. Preme \u25A0 ut sistas. Ad exemplum accipiendum conexio interretialis requiritur. Vis soni in rosario non mutatur."
    ],
    unplugTitle: ["Unplug the cable", "USB-Kabel abziehen", "Od\u0142\u0105cz kabel USB", "D\xE9brancher le c\xE2ble USB", "Desconecta el cable USB", "Retira o cabo USB", "Scollega il cavo USB", "Funem USB detrahe"],
    usbAvailability: [
      "In firmware 2.0, open Settings and choose Power on the device.",
      "Ab Firmware 2.0 findest du die Option auf dem Ger\xE4t unter \u201EEinstellungen\u201C im Bereich Energie.",
      "Od wersji 2.0 opcja jest dost\u0119pna na urz\u0105dzeniu w ustawieniach zasilania.",
      "Depuis la version 2.0, cette option se trouve dans les r\xE9glages d\u2019alimentation du chapelet.",
      "Desde la versi\xF3n 2.0, encontrar\xE1s la opci\xF3n en los ajustes de energ\xEDa del rosario.",
      "Desde a vers\xE3o 2.0, a op\xE7\xE3o est\xE1 nas defini\xE7\xF5es de energia do ros\xE1rio.",
      "Dalla versione 2.0 trovi questa opzione nelle impostazioni di alimentazione del rosario.",
      "Inde a versione 2.0 hanc optionem in instrumenti optionibus de energia invenies."
    ],
    cardStart: [
      "Use a microSDHC card up to 32 GB, formatted as FAT32. We recommend 8\u201332 GB. Larger microSDXC cards with exFAT are outside the supported configuration.\n\nHold the Rosary upright, screen facing you and USB-C on the right. The microSD slot is the longer opening on the lower left edge, below the short speaker slit.\n\nBack up the card. Switch off the Rosary, unplug USB and insert the microSD into its slot without forcing it. Switch on and open the menu, then SD card. Choose setup and follow the prompts. Formatting erases every file on the card. Check the free space in Card info before adding wallpapers, voices or sounds.\n\nTo confirm formatting, hold down the erase button until the bar fills. Follow the stages and elapsed time. Leave the card inserted and the Rosary powered until it reports success or an error. Read the cause before trying again.",
      "Verwende eine microSDHC-Karte mit maximal 32 GB und FAT32. Wir empfehlen 8\u201332 GB. Gr\xF6\xDFere microSDXC-Karten mit exFAT werden nicht unterst\xFCtzt.\n\nHalte den Rosary hochkant mit dem Display zu dir und USB-C rechts. Der microSD-Schacht ist die l\xE4ngere \xD6ffnung unten an der linken Seite, unter dem kurzen Lautsprecherschlitz.\n\nSichere deine Daten. Schalte den Rosary aus, ziehe das USB-Kabel ab und setze die microSD-Karte ohne Druck in den Kartenschacht ein. Schalte den Rosary ein und \xF6ffne im Men\xFC \u201ESD-Karte\u201C. W\xE4hle \u201EEinrichten\u201C und folge den Hinweisen. Eine Formatierung l\xF6scht alle Dateien auf der Karte. Pr\xFCfe unter \u201EKarteninfo\u201C den freien Platz f\xFCr Hintergrundbilder, Stimmen und Hinweist\xF6ne.\n\nHalte zum Formatieren die L\xF6schtaste gedr\xFCckt, bis der Balken voll ist. Danach siehst du die einzelnen Schritte und die verstrichene Zeit. Lass die Karte eingesteckt und den Rosary eingeschaltet, bis Erfolg oder Fehler gemeldet wird. Pr\xFCfe bei einem Fehler zuerst die angezeigte Ursache.",
      "U\u017Cyj karty microSDHC o pojemno\u015Bci do 32 GB z systemem FAT32. Zalecamy 8\u201332 GB. Wi\u0119ksze karty microSDXC z exFAT nie s\u0105 obs\u0142ugiwane.\n\nTrzymaj r\xF3\u017Caniec pionowo, ekranem do siebie, z gniazdem USB-C po prawej. Kart\u0119 microSD wsuwa si\u0119 w d\u0142u\u017Csz\u0105 szczelin\u0119 w dolnej cz\u0119\u015Bci lewej kraw\u0119dzi, pod kr\xF3tszym otworem g\u0142o\u015Bnika.\n\nZr\xF3b kopi\u0119 zapasow\u0105. Wy\u0142\u0105cz r\xF3\u017Caniec, od\u0142\u0105cz USB i delikatnie wsu\u0144 kart\u0119 microSD do gniazda. W\u0142\u0105cz urz\u0105dzenie, otw\xF3rz w menu kart\u0119 SD i rozpocznij konfiguracj\u0119. Post\u0119puj zgodnie z instrukcjami. Formatowanie usuwa wszystkie pliki z karty. Sprawd\u017A wolne miejsce na tapety, g\u0142osy i d\u017Awi\u0119ki w informacjach o karcie.\n\nAby potwierdzi\u0107 formatowanie, przytrzymaj przycisk kasowania do wype\u0142nienia paska. Obserwuj etapy i czas. Nie wyjmuj karty ani nie wy\u0142\u0105czaj r\xF3\u017Ca\u0144ca, dop\xF3ki nie pojawi si\u0119 wynik. Przed kolejn\u0105 pr\xF3b\u0105 sprawd\u017A przyczyn\u0119 b\u0142\u0119du.",
      "Utilisez une carte microSDHC de 32 Go maximum au format FAT32. Nous conseillons 8 \xE0 32 Go. Les cartes microSDXC de plus grande capacit\xE9 au format exFAT ne sont pas prises en charge.\n\nTenez le rosaire \xE0 la verticale, \xE9cran face \xE0 vous et port USB-C \xE0 droite. La fente microSD est la plus longue des deux ouvertures du bord gauche, sous celle du haut-parleur.\n\nSauvegardez vos fichiers. \xC9teignez le chapelet, d\xE9branchez le c\xE2ble USB et ins\xE9rez la carte microSD sans forcer. Rallumez le chapelet, ouvrez Carte SD dans le menu et lancez la configuration. Suivez les indications. Le formatage efface tous les fichiers de la carte. V\xE9rifiez l\u2019espace disponible avant d\u2019ajouter des fonds, des voix ou des sons.\n\nPour confirmer le formatage, maintenez le bouton d\u2019effacement jusqu\u2019au remplissage de la barre. Suivez les \xE9tapes et le temps \xE9coul\xE9. Ne retirez pas la carte et laissez le chapelet allum\xE9 jusqu\u2019au r\xE9sultat. V\xE9rifiez la cause d\u2019une erreur avant de r\xE9essayer.",
      "Usa una tarjeta microSDHC de hasta 32 GB con FAT32. Recomendamos de 8 a 32 GB. No se admiten las tarjetas microSDXC de mayor capacidad con exFAT.\n\nSujeta el rosario en vertical con la pantalla hacia ti y el puerto USB-C a la derecha. La ranura microSD es la abertura m\xE1s larga, en la parte inferior del lado izquierdo, debajo de la ranura del altavoz.\n\nHaz una copia de seguridad. Apaga el rosario, desconecta el USB e inserta la microSD en su ranura sin forzarla. Enciende el rosario, abre Tarjeta SD en el men\xFA e inicia la configuraci\xF3n. Sigue las instrucciones. El formateo borra todos los archivos de la tarjeta. Comprueba el espacio libre para fondos, voces y sonidos.\n\nPara formatear mant\xE9n pulsado el bot\xF3n de borrado hasta llenar la barra. Sigue las etapas y el tiempo. Deja la tarjeta dentro y el rosario encendido hasta ver el resultado. Revisa la causa del error antes de reintentar.",
      "Usa um cart\xE3o microSDHC at\xE9 32 GB em FAT32. Recomendamos 8 a 32 GB. Os cart\xF5es microSDXC de maior capacidade com exFAT n\xE3o s\xE3o suportados.\n\nSegura o Rosary na vertical, com o ecr\xE3 virado para ti e a porta USB-C \xE0 direita. A ranhura microSD \xE9 a abertura mais comprida, em baixo \xE0 esquerda, sob a ranhura do altifalante.\n\nFaz uma c\xF3pia de seguran\xE7a. Desliga o ros\xE1rio, retira o cabo USB e insere o cart\xE3o microSD sem for\xE7ar. Liga o ros\xE1rio, abre Cart\xE3o SD no menu e inicia a configura\xE7\xE3o. Segue as instru\xE7\xF5es. A formata\xE7\xE3o apaga todos os ficheiros do cart\xE3o. Verifica o espa\xE7o livre para fundos, vozes e sons.\n\nPara formatar, mantenha premido o bot\xE3o de apagar at\xE9 encher a barra. Acompanhe os passos e o tempo. N\xE3o retire o cart\xE3o nem desligue o ros\xE1rio at\xE9 ver o resultado. Verifique a causa do erro antes de repetir.",
      "Usa una scheda microSDHC da 32 GB al massimo in FAT32. Consigliamo da 8 a 32 GB. Le schede microSDXC pi\xF9 capienti in exFAT non sono supportate.\n\nTieni il rosario in verticale con lo schermo rivolto verso di te e la porta USB-C a destra. Lo slot microSD \xE8 la fessura pi\xF9 lunga nella parte inferiore del lato sinistro, sotto quella dell\u2019altoparlante.\n\nFai una copia di sicurezza. Spegni il rosario, scollega il cavo USB e inserisci la microSD senza forzarla. Riaccendi il rosario, apri Scheda SD nel menu e avvia la configurazione. Segui le istruzioni. La formattazione cancella tutti i file sulla scheda. Controlla lo spazio libero per sfondi, voci e suoni.\n\nPer formattare tieni premuto il pulsante di cancellazione fino al riempimento della barra. Segui le fasi e il tempo trascorso. Lascia la scheda inserita e il rosario acceso fino al risultato. Controlla la causa di eventuali errori prima di riprovare.",
      "Utere schedula microSDHC forma FAT32 usque ad 32 GB. Commendamus 8\u201332 GB. Schedulae maiores microSDXC forma exFAT non sustinentur.\n\nRosarium erectum tene, ostensorio ad te verso et porta USB-C ad dexteram. Rima longior in parte inferiore lateris sinistri, sub breviore rima ad sonum emittendum, chartam microSD recipit.\n\nExemplum documentorum serva. Rosarium exstingue, funem USB detrahe et schedulam microSD leniter insere. Rosarium accende, in indice schedulam SD elige et para. Monita sequere. Formatio omnia documenta schedulae delet. Quantum spatii imaginibus, vocibus et sonis supersit inspice.\n\nAd formam confirmandam preme clavem delendi donec linea plena sit. Gradus et tempus observa. Ne extrahas chartam neve exstinguas Rosarium ante exitum. Si error est, causam lege antequam iterum coneris."
    ],
    usbSwitch: [
      "Unplugging the USB cable always stops charging. The switch on the page after the shutdown timer controls what happens next.\n\nOn (default) \u2014 The rosary turns off when you unplug it.\n\nOff \u2014 The rosary stays on and runs on battery. You can continue praying immediately. The setting is saved. The inactivity timer still applies.",
      "Wenn du das USB-Kabel abziehst, endet der Ladevorgang. Mit dem Schalter direkt nach dem Ausschalttimer bestimmst du, was danach passiert.\n\nEin (Standard) \u2013 Der Rosenkranz schaltet sich beim Abziehen aus.\n\nAus \u2013 Der Rosenkranz bleibt an und l\xE4uft mit Akku weiter. Du kannst direkt weiterbeten. Die Einstellung bleibt gespeichert. Der Ausschalttimer gilt weiterhin.",
      "Po od\u0142\u0105czeniu kabla USB \u0142adowanie zawsze si\u0119 ko\u0144czy. Prze\u0142\u0105cznik na stronie po ustawieniu czasu bezczynno\u015Bci decyduje, co stanie si\u0119 dalej.\n\nW\u0142\u0105czony (domy\u015Blnie) \u2013 R\xF3\u017Caniec wy\u0142\u0105cza si\u0119 po od\u0142\u0105czeniu kabla.\n\nWy\u0142\u0105czony \u2013 R\xF3\u017Caniec dzia\u0142a dalej na baterii. Mo\u017Cesz od razu kontynuowa\u0107 modlitw\u0119. Urz\u0105dzenie zapami\u0119ta wyb\xF3r. Ustawiony czas bezczynno\u015Bci nadal obowi\u0105zuje.",
      "Le d\xE9branchement du c\xE2ble USB arr\xEAte la charge. L\u2019interrupteur situ\xE9 apr\xE8s la minuterie d\u2019arr\xEAt d\xE9termine la suite.\n\nActiv\xE9 (par d\xE9faut) \u2013 Le rosaire s\u2019\xE9teint au d\xE9branchement.\n\nD\xE9sactiv\xE9 \u2013 Le rosaire reste allum\xE9 sur batterie. Vous pouvez continuer \xE0 prier imm\xE9diatement. Le choix est m\xE9moris\xE9. La minuterie reste active.",
      "Al desconectar el cable USB, la carga termina. El interruptor de la p\xE1gina siguiente al temporizador de apagado determina qu\xE9 ocurre despu\xE9s.\n\nActivado (por defecto) \u2013 El rosario se apaga al desconectar el cable.\n\nDesactivado \u2013 El rosario sigue encendido con la bater\xEDa. Puedes seguir rezando de inmediato. Se guarda la elecci\xF3n. El temporizador sigue funcionando.",
      "Ao retirar o cabo USB, o carregamento termina. O interruptor na p\xE1gina a seguir ao temporizador determina o que acontece depois.\n\nAtivado (por predefini\xE7\xE3o) \u2013 O ros\xE1rio desliga-se ao retirar o cabo.\n\nDesativado \u2013 O ros\xE1rio continua ligado com a bateria. Podes continuar a rezar de imediato. A escolha fica guardada. O temporizador mant\xE9m-se ativo.",
      "Quando scolleghi il cavo USB, la ricarica termina. L\u2019interruttore nella pagina dopo il timer di spegnimento determina cosa succede dopo.\n\nAttivo (predefinito) \u2013 Il rosario si spegne quando scolleghi il cavo.\n\nDisattivato \u2013 Il rosario resta acceso a batteria. Puoi continuare subito a pregare. La scelta viene salvata. Il timer resta attivo.",
      "Fune USB detracto pila iam non oneratur. Optio in pagina post tempus cessationis statuit quid deinde fiat.\n\nSi optio valet, ut initio, rosarium fune detracto exstinguitur.\n\nSi optio non valet, rosarium vi pilae accensum manet. Statim orare pergere potes. Electio servatur. Tempus cessationis manet in vigore."
    ],
    usbOff: [
      "By default the rosary switches off when you unplug USB. To continue on battery, turn this option off on the page after the shutdown timer or in Dashboard settings. The choice is saved. The inactivity timer still applies.",
      "Beim Abziehen des USB-Kabels schaltet sich der Rosenkranz standardm\xE4\xDFig aus. Soll er mit Akku weiterlaufen, schalte diese Option direkt nach dem Ausschalttimer am Ger\xE4t oder in den Dashboard-Einstellungen aus. Die Auswahl bleibt gespeichert. Der Timer gilt unabh\xE4ngig davon.",
      "Domy\u015Blnie r\xF3\u017Caniec wy\u0142\u0105cza si\u0119 po od\u0142\u0105czeniu kabla USB. Aby nadal korzysta\u0107 z baterii, wy\u0142\u0105cz t\u0119 opcj\u0119 na stronie za ustawieniem czasu bezczynno\u015Bci lub w ustawieniach panelu. R\xF3\u017Caniec zapami\u0119ta wyb\xF3r. Czas bezczynno\u015Bci dzia\u0142a niezale\u017Cnie.",
      "Par d\xE9faut, le rosaire s\u2019\xE9teint quand vous d\xE9branchez le c\xE2ble USB. Pour continuer sur batterie, d\xE9sactivez cette option sur la page qui suit la minuterie d\u2019arr\xEAt ou dans les r\xE9glages du tableau de bord. Le choix est m\xE9moris\xE9. La minuterie reste ind\xE9pendante.",
      "Por defecto, el rosario se apaga al desconectar el cable USB. Para seguir con la bater\xEDa, desactiva esta opci\xF3n en la p\xE1gina siguiente al temporizador de apagado o en los ajustes del panel. La elecci\xF3n se guarda. El temporizador sigue funcionando por separado.",
      "Por predefini\xE7\xE3o, o ros\xE1rio desliga-se ao retirar o cabo USB. Para continuar com a bateria, desativa esta op\xE7\xE3o na p\xE1gina a seguir ao temporizador ou nas defini\xE7\xF5es do painel. A escolha fica guardada. O temporizador mant\xE9m-se independente.",
      "Di norma il rosario si spegne quando scolleghi il cavo USB. Per continuare a batteria, disattiva questa opzione nella pagina dopo il timer di spegnimento o nelle impostazioni del pannello. La scelta viene salvata. Il timer resta indipendente.",
      "Fune USB detracto rosarium ex more exstinguitur. Ut vi pilae uti pergas, hanc optionem in pagina post tempus cessationis vel in optionibus tabulae inactiva. Electio servatur. Tempus cessationis separatim valet."
    ],
    idleTimer: [
      "From firmware 1.80 the idle timer defaults to Never. Choose 1, 3, 5 or 10 minutes to enable it. An update keeps a saved timer.",
      "Ab Firmware 1.80 steht die automatische Abschaltung bei der Ersteinrichtung auf \u201ENie\u201C. Du kannst 1, 3, 5 oder 10 Minuten w\xE4hlen. Ein Update beh\xE4lt eine gespeicherte Zeit bei.",
      "Od wersji 1.80 domy\u015Blne ustawienie to \u201ENigdy\u201D. Mo\u017Cesz wybra\u0107 1, 3, 5 lub 10 minut bezczynno\u015Bci. Aktualizacja zachowuje zapisany czas.",
      "Depuis la version 1.80, le d\xE9lai d\u2019arr\xEAt est r\xE9gl\xE9 sur \xAB Jamais \xBB \xE0 la premi\xE8re utilisation. Vous pouvez choisir 1, 3, 5 ou 10 minutes. Une mise \xE0 jour conserve le d\xE9lai enregistr\xE9.",
      "Desde la versi\xF3n 1.80, el apagado autom\xE1tico viene configurado en \xABNunca\xBB. Puedes elegir 1, 3, 5 o 10 minutos. Las actualizaciones conservan el tiempo guardado.",
      "Desde a vers\xE3o 1.80, o desligamento autom\xE1tico est\xE1 definido como \xABNunca\xBB na primeira utiliza\xE7\xE3o. Podes escolher 1, 3, 5 ou 10 minutos. As atualiza\xE7\xF5es mant\xEAm o tempo guardado.",
      "Dalla versione 1.80 lo spegnimento automatico \xE8 impostato su \xABMai\xBB alla prima configurazione. Puoi scegliere 1, 3, 5 o 10 minuti. Gli aggiornamenti mantengono il tempo salvato.",
      "Inde a versione 1.80 instrumentum per se non exstinguitur, nisi spatium 1, 3, 5 vel 10 minutorum elegeris. Versio nova tempus iam electum servat."
    ],
    continueCharge: ["Continue to charging", "Weiter zum Laden", "Dalej do \u0142adowania", "Passer \xE0 la recharge", "Continuar con la carga", "Avan\xE7ar para a carga", "Vai alla ricarica", "Ad onerationem"],
    continueNav: ["Continue to navigation", "Weiter zur Navigation", "Dalej do nawigacji", "Passer \xE0 la navigation", "Continuar con la navegaci\xF3n", "Avan\xE7ar para a navega\xE7\xE3o", "Vai alla navigazione", "Ad navigationem"],
    continuePrayer: ["Continue to prayer", "Weiter zum Beten", "Dalej do modlitwy", "Passer \xE0 la pri\xE8re", "Continuar con la oraci\xF3n", "Avan\xE7ar para a ora\xE7\xE3o", "Vai alla preghiera", "Ad orationem"],
    listScroll: ["A slim bar on the right shows your position when the list extends beyond the screen.", "Wenn die Liste l\xE4nger als der Bildschirm ist, zeigt rechts ein schmaler Balken deine Position.", "Gdy lista nie mie\u015Bci si\u0119 na ekranie, w\u0105ski pasek po prawej pokazuje Twoj\u0105 pozycj\u0119.", "Si la liste d\xE9passe l\u2019\xE9cran, une fine barre \xE0 droite indique votre position.", "Si la lista no cabe en la pantalla, una barra fina a la derecha indica tu posici\xF3n.", "Se a lista n\xE3o couber no ecr\xE3, uma barra fina \xE0 direita indica a tua posi\xE7\xE3o.", "Se l\u2019elenco supera lo schermo, una barra sottile a destra indica la tua posizione.", "Si index totus in scrinio non apparet, linea tenuis ad dextram locum tuum indicat."],
    mysteryOpenings: ["On supported devices the pack includes four opening pictures. Each appears on the first beads of its group until the first decade begins. Reinstall an existing pack to add the four pictures.", "Auf unterst\xFCtzten Ger\xE4ten enth\xE4lt das Paket vier Startbilder. Bei den ersten Perlen erscheint das Bild der jeweiligen Gruppe. Mit dem ersten Ges\xE4tz wechselt es. Installiere ein vorhandenes Paket erneut, um die vier Bilder zu erg\xE4nzen.", "Na obs\u0142ugiwanych urz\u0105dzeniach pakiet zawiera cztery obrazy pocz\u0105tkowe. Na pierwszych paciorkach wida\u0107 obraz danej cz\u0119\u015Bci r\xF3\u017Ca\u0144ca a\u017C do pierwszej dziesi\u0105tki. Zainstaluj pakiet ponownie, aby doda\u0107 te obrazy.", "Sur les appareils compatibles, le pack contient quatre images d\u2019ouverture. Celle de chaque s\xE9rie appara\xEEt d\xE8s les premiers grains et reste visible jusqu\u2019\xE0 la premi\xE8re dizaine. R\xE9installez le pack pour ajouter ces images.", "En los dispositivos compatibles, el paquete incluye cuatro im\xE1genes iniciales. La de cada grupo aparece en las primeras cuentas hasta que empieza la primera decena. Vuelve a instalar el paquete para a\xF1adir estas im\xE1genes.", "Nos dispositivos compat\xEDveis, o pacote inclui quatro imagens iniciais. A de cada grupo aparece nas primeiras contas at\xE9 come\xE7ar a primeira dezena. Volta a instalar o pacote para adicionar estas imagens.", "Sui dispositivi compatibili il pacchetto include quattro immagini iniziali. Quella di ciascun gruppo appare sui primi grani fino all\u2019inizio della prima decina. Reinstalla il pacchetto per aggiungere queste immagini.", "In exemplaribus idoneis fasciculus quattuor imagines initiales continet. In primis granis imago cuiusque seriei usque ad primam decadem ostenditur. Ut has imagines addas, fasciculum iterum institue."],
    mysteryZip: ["Download the ZIP for your preferred style (20 + 4), extract it and copy the Rosary folder to the microSD card. Rescan the card and select the style.", "Lade die ZIP-Datei f\xFCr deinen Stil (20 + 4) herunter, entpacke sie und kopiere den Ordner Rosary auf die microSD-Karte. Lies die Karte neu ein und w\xE4hle den Stil.", "Pobierz ZIP w wybranym stylu (20 + 4), rozpakuj go i skopiuj folder Rosary na kart\u0119 microSD. Odczytaj kart\u0119 ponownie i wybierz styl.", "T\xE9l\xE9chargez le ZIP du style choisi (20 + 4), d\xE9compressez-le et copiez le dossier Rosary sur la carte microSD. Relisez la carte et choisissez le style.", "Descarga el ZIP del estilo elegido (20 + 4), descompr\xEDmelo y copia la carpeta Rosary en la tarjeta microSD. Vuelve a leer la tarjeta y elige el estilo.", "Transfere o ZIP do estilo escolhido (20 + 4), extrai-o e copia a pasta Rosary para o cart\xE3o microSD. Volta a ler o cart\xE3o e escolhe o estilo.", "Scarica lo ZIP dello stile scelto (20 + 4), estrailo e copia la cartella Rosary sulla scheda microSD. Rileggi la scheda e scegli lo stile.", "Fasciculum ZIP generis electi (20 + 4) deprome et explica. Directorium Rosary in chartam microSD copia. Chartam iterum lege et genus elige."],
    prayerDefaults: ["From v1.77, each mystery group on AMOLED uses its own picture from the nine-image set. Updating firmware alone keeps the installed pictures. With the five standard pictures installed, Joyful uses F\xE1tima, Luminous uses Guadalupe, Sorrowful uses Cz\u0119stochowa and Glorious uses Medjugorje. A setting for one mystery takes priority over its group. Change the assignments in the dashboard or Companion.\n\nFrom v2.09, turn on switching and open Intentions to choose an installed picture or, where supported, one from microSD. Automatic or a missing picture uses the individual mystery image first, then the usual group or default image.", "Ab v1.77 hat auf AMOLED jede Geheimnisgruppe ein eigenes Motiv aus dem Paket mit neun Bildern. Ein reines Firmware-Update beh\xE4lt die installierten Bilder. Mit den f\xFCnf Standardbildern siehst du bei den freudenreichen Geheimnissen F\xE1tima, bei den lichtreichen Guadalupe, bei den schmerzhaften Cz\u0119stochowa und bei den glorreichen Medjugorje. Ein Bild f\xFCr ein einzelnes Geheimnis hat Vorrang vor dem Gruppenbild. Die Zuordnung \xE4nderst du im Dashboard oder in der App.\n\nAb v2.09 kannst du \u201EMit dem Gebet wechseln\u201C aktivieren und unter \u201EIntentionen\u201C (App \u201EGebetsanliegen\u201C) ein installiertes Bild oder bei unterst\xFCtzten Ger\xE4ten ein Bild von der microSD w\xE4hlen. Bei \u201EAutomatisch\u201C oder fehlendem Bild nimmt der Rosary zuerst das Bild des einzelnen Geheimnisses, danach das gewohnte Gruppen- oder Standardbild.", "Od wersji v1.77 na ekranach AMOLED ka\u017Cda cz\u0119\u015B\u0107 r\xF3\u017Ca\u0144ca ma w\u0142asny obraz z zestawu dziewi\u0119ciu tapet. Sama aktualizacja oprogramowania zachowuje zainstalowane obrazy. Z pi\u0119cioma domy\u015Blnymi obrazami tajemnicom radosnym odpowiada Fatima, \u015Bwiat\u0142a \u2013 Guadalupe, bolesnym \u2013 Cz\u0119stochowa, a chwalebnym \u2013 Medjugorje. Obraz pojedynczej tajemnicy ma pierwsze\u0144stwo. Przypisania zmienisz w panelu lub w aplikacji.\n\nOd wersji 2.09 w\u0142\u0105cz zmian\u0119 obraz\xF3w i otw\xF3rz intencje. Wybierz zainstalowany obraz lub, je\u015Bli urz\u0105dzenie to obs\u0142uguje, obraz z karty microSD. Przy wyborze automatycznym lub braku obrazu r\xF3\u017Caniec u\u017Cywa najpierw obrazu konkretnej tajemnicy, a nast\u0119pnie obrazu grupy lub domy\u015Blnego.", "Depuis la version v1.77, chaque groupe de myst\xE8res sur AMOLED utilise sa propre image du lot de neuf. La mise \xE0 jour du firmware seul conserve les images install\xE9es. Avec les cinq images par d\xE9faut, les myst\xE8res joyeux affichent F\xE1tima, les lumineux Guadalupe, les douloureux Cz\u0119stochowa et les glorieux Medjugorje. Le choix individuel prime sur celui du groupe. Modifiez les associations dans le tableau de bord ou dans l\u2019application.\n\n\xC0 partir de la version 2.09, activez le changement d\u2019image et ouvrez les intentions. Choisissez une image install\xE9e ou, sur les appareils compatibles, une image de la carte microSD. En mode automatique ou si l\u2019image manque, le chapelet utilise celle du myst\xE8re, puis celle du groupe ou l\u2019image par d\xE9faut.", "Desde la versi\xF3n v1.77, cada grupo de misterios en AMOLED muestra su propia imagen del paquete de nueve. Actualizar solo el firmware conserva las im\xE1genes instaladas. Con las cinco im\xE1genes predeterminadas, los misterios gozosos muestran F\xE1tima, los luminosos Guadalupe, los dolorosos Cz\u0119stochowa y los gloriosos Medjugorje. Cada imagen individual tiene prioridad sobre la del grupo. Cambia las asignaciones en el panel o en la aplicaci\xF3n.\n\nDesde la versi\xF3n 2.09, activa el cambio de imagen y abre las intenciones. Elige una imagen instalada o, en dispositivos compatibles, una de la tarjeta microSD. En modo autom\xE1tico o si falta la imagen, el rosario usa primero la del misterio concreto y luego la del grupo o la predeterminada.", "A partir da vers\xE3o v1.77, cada grupo de mist\xE9rios nos modelos AMOLED tem a sua imagem no conjunto de nove. Atualizar apenas o firmware mant\xE9m as imagens instaladas. Com as cinco imagens predefinidas, os mist\xE9rios gozosos mostram F\xE1tima, os luminosos Guadalupe, os dolorosos Cz\u0119stochowa e os gloriosos Medjugorje. A imagem individual tem prioridade sobre a do grupo. Altere as associa\xE7\xF5es no painel ou na aplica\xE7\xE3o.\n\nA partir da vers\xE3o 2.09, ativa a mudan\xE7a de imagem e abre as inten\xE7\xF5es. Escolhe uma imagem instalada ou, nos modelos compat\xEDveis, uma do cart\xE3o microSD. No modo autom\xE1tico ou se faltar a imagem, o ros\xE1rio usa primeiro a do mist\xE9rio espec\xEDfico e depois a do grupo ou a predefinida.", "Dalla versione v1.77, ogni gruppo di misteri sui modelli AMOLED usa la propria immagine del pacchetto da nove. Aggiornare solo il firmware conserva le immagini installate. Con le cinque immagini predefinite, i misteri gaudiosi mostrano F\xE1tima, quelli luminosi Guadalupe, quelli dolorosi Cz\u0119stochowa e quelli gloriosi Medjugorje. La scelta individuale prevale su quella del gruppo. Modifica le assegnazioni nella dashboard o nell\u2019app.\n\nDalla versione 2.09 attiva il cambio di immagine e apri le intenzioni. Scegli un\u2019immagine installata o, sui dispositivi compatibili, una dalla scheda microSD. In modalit\xE0 automatica o se manca l\u2019immagine, il rosario usa prima quella del singolo mistero, poi quella del gruppo o quella predefinita.", "Inde a versione v1.77 in exemplaribus AMOLED cuique generi mysteriorum sua ex novem imaginibus tribuitur. Si programma tantum renovatur, imagines servantur. Si quinque imagines ordinariae adsunt, mysteriis gaudiosis F\xE1tima, luminosis Guadalupe, dolorosis Cz\u0119stochowa, gloriosis Medjugorje tribuitur. Imago singularis communi praefertur. Imagines in tabula vel applicatione elige.\n\nA versione 2.09 mutationem imaginum activa et intentiones aperi. Elige imaginem iam insitam vel, si instrumentum sinit, e charta microSD. Si electio automatica est aut imago deest, rosarium primum imaginem mysterii singularis adhibet, deinde imaginem communem vel praestitutam."],
    lastRotation: ["From firmware v1.76, Auto starts in the last detected position and adjusts when the sensor detects a new one.", "Ab Firmware v1.76 startet \u201EAuto\u201C in der zuletzt erkannten Lage. Sobald der Sensor eine andere g\xFCltige Lage erkennt, dreht sich das Display.", "Od wersji v1.76 tryb Auto przywraca ostatnie po\u0142o\u017Cenie, a po odczycie czujnika dopasowuje ekran.", "Depuis la version v1.76, le mode Auto reprend la derni\xE8re orientation d\xE9tect\xE9e puis suit le capteur.", "Desde la versi\xF3n v1.76, Auto recupera la \xFAltima posici\xF3n detectada y se adapta al sensor.", "A partir da vers\xE3o v1.76, o modo Auto retoma a \xFAltima posi\xE7\xE3o detetada e acompanha o sensor.", "Dalla versione v1.76, Auto ripristina l\u2019ultimo orientamento rilevato e segue il sensore.", "In versione 1.76 modus Auto ultimum situm servat et sensori paret."],
    liveStatus: ["The top row shows Bluetooth and, when available, battery level, external power and autoplay. The clock advances from the last time the device reported.", "Oben siehst du Bluetooth und, je nach Ger\xE4t, Akkustand, Stromanschluss und automatische Wiedergabe. Die Uhr l\xE4uft ab der zuletzt \xFCbermittelten Ger\xE4tezeit weiter.", "U g\xF3ry wida\u0107 Bluetooth oraz, zale\u017Cnie od urz\u0105dzenia, stan baterii, zasilanie i autoodtwarzanie. Zegar odmierza czas od ostatniego odczytu z urz\u0105dzenia.", "En haut figurent le Bluetooth et, selon l\u2019appareil, la batterie, l\u2019alimentation et la lecture automatique. L\u2019horloge avance \xE0 partir de la derni\xE8re heure re\xE7ue.", "Arriba aparecen Bluetooth y, seg\xFAn el dispositivo, la bater\xEDa, la alimentaci\xF3n y la reproducci\xF3n autom\xE1tica. El reloj avanza desde la \xFAltima hora recibida.", "No topo aparecem o Bluetooth e, conforme o dispositivo, a bateria, a alimenta\xE7\xE3o e a reprodu\xE7\xE3o autom\xE1tica. O rel\xF3gio avan\xE7a a partir da \xFAltima hora recebida.", "In alto appaiono Bluetooth e, se disponibili, batteria, alimentazione e riproduzione automatica. L\u2019orologio avanza dall\u2019ultima ora ricevuta.", "Supra Bluetooth et, si adsunt, status pilae, alimentum et lectio automatica apparent. Horologium ab ultimo tempore accepto procedit."],
    wallpaperRules: ["Prayer wallpapers", "Gebetshintergr\xFCnde", "T\u0142a modlitw", "Fonds de pri\xE8re", "Fondos de oraci\xF3n", "Fundos de ora\xE7\xE3o", "Sfondi di preghiera", "Imagines orationum"],
    packPreviews: [
      "With an active SD pack, the microSD previews show the opening pictures and the five mysteries in each group. The picker edits the assignments used without the pack.",
      "Bei aktivem SD-Paket zeigen die mit \u201EmicroSD\u201C markierten Vorschauen das Startbild und die f\xFCnf Geheimnisse jeder Gruppe. In der Bildauswahl bearbeitest du die Zuordnungen, die ohne Paket gelten.",
      "Gdy pakiet jest aktywny, miniatury z oznaczeniem \u201EmicroSD\u201D pokazuj\u0105 obraz pocz\u0105tkowy i pi\u0119\u0107 tajemnic ka\u017Cdej cz\u0119\u015Bci. W galerii zmieniasz przypisania u\u017Cywane bez pakietu.",
      "Lorsque le pack SD est actif, les aper\xE7us \xAB microSD \xBB montrent l\u2019image de d\xE9but et les cinq myst\xE8res de chaque groupe. La galerie modifie les choix utilis\xE9s sans le pack.",
      "Con el paquete activo, las vistas previas \xABmicroSD\xBB muestran la imagen inicial y los cinco misterios de cada grupo. La galer\xEDa permite cambiar las asignaciones que se usan sin el paquete.",
      "Com o pacote ativo, as miniaturas \xABmicroSD\xBB mostram a imagem inicial e os cinco mist\xE9rios de cada grupo. Na galeria pode alterar as escolhas usadas sem o pacote.",
      "Con il pacchetto attivo, le anteprime \xABmicroSD\xBB mostrano l\u2019immagine iniziale e i cinque misteri di ogni gruppo. La galleria consente di cambiare le assegnazioni usate senza pacchetto.",
      "Si fasciculus SD adhibetur, imagines signo \xABmicroSD\xBB notatae initium et quinque mysteria cuiusque partis ostendunt. In delectu imaginum mutas ea quae sine fasciculo adhibentur."
    ],
    wallpaperRulesHelp: [
      "In Settings, open Individual mysteries. Intro sets the group picture for the first beads. Decades I\u2013V keep their own pictures or inherit the group picture. Tap the preview beside a prayer to see the images on your device. A check mark shows the current choice. Select a tile to save. Custom images may appear by file name. Requires firmware v1.76 or later. In Settings, turn on switching and select an installed image for each prayer. Divine Mercy starts with Jesus and Peace with Medjugorje. Open Individual mysteries to override I\u2013V. A manual selection updates the active assignment. Turn switching off to keep one image everywhere.",
      "\xD6ffne unter \u201EEinstellungen\u201C die \u201EEinzelnen Geheimnisse\u201C. Mit \u201EIntro\u201C legst du das Gruppenbild f\xFCr die ersten Perlen fest. I bis V behalten ihre eigenen Bilder oder \xFCbernehmen das Gruppenbild. Tippe auf die Vorschau neben dem Gebet. Die Galerie zeigt die Bilder auf deinem Rosenkranz. Das H\xE4kchen markiert die aktuelle Zuordnung. Tippe auf ein Bild, um es zu speichern. Eigene Bilder erkennst du am Dateinamen. Ab Firmware v1.76 verf\xFCgbar. Aktiviere in den Einstellungen \u201EMit dem Gebet wechseln\u201C und w\xE4hle pro Gebet ein installiertes Bild. F\xFCr die Barmherzigkeitskorone ist Jesus voreingestellt, f\xFCr den Friedensrosenkranz Medjugorje. Unter \u201EEinzelne Geheimnisse\u201C kannst du I\u2013V eigene Bilder geben. Ein manueller Bildwechsel bleibt f\xFCr die aktive Zuordnung gespeichert. Schalte den Wechsel aus, um ein Bild f\xFCr alle Gebete zu behalten.",
      "W ustawieniach otw\xF3rz \u201EPoszczeg\xF3lne tajemnice\u201D. Pole \u201EWst\u0119p\u201D ustawia obraz cz\u0119\u015Bci na pierwsze paciorki. Tajemnice I\u2013V zachowuj\u0105 w\u0142asne obrazy lub korzystaj\u0105 z obrazu cz\u0119\u015Bci. Dotknij miniatury obok modlitwy, aby zobaczy\u0107 obrazy na r\xF3\u017Ca\u0144cu. Znacznik wskazuje bie\u017C\u0105cy wyb\xF3r. Dotknij obrazu, aby zapisa\u0107 przypisanie. W\u0142asne obrazy rozpoznasz po nazwie pliku. Dost\u0119pne od wersji v1.76. W ustawieniach w\u0142\u0105cz zmian\u0119 t\u0142a i wybierz obraz z urz\u0105dzenia dla ka\u017Cdej modlitwy. Dla Koronki do Mi\u0142osierdzia domy\u015Blny jest Jezus, dla r\xF3\u017Ca\u0144ca pokoju Medjugorje. Tajemnicom I\u2013V mo\u017Cesz nada\u0107 osobne t\u0142a. R\u0119czna zmiana zast\u0119puje bie\u017C\u0105cy wyb\xF3r. Wy\u0142\u0105cz zmian\u0119 t\u0142a, aby zachowa\u0107 jeden obraz.",
      "Dans les r\xE9glages, ouvrez \xAB Myst\xE8res individuels \xBB. \xAB D\xE9but \xBB d\xE9finit l\u2019image du groupe pour les premiers grains. Les myst\xE8res I \xE0 V gardent leurs images ou reprennent celle du groupe. Touchez l\u2019aper\xE7u \xE0 c\xF4t\xE9 de la pri\xE8re pour voir les images du chapelet. Une coche indique le choix actuel. Touchez une image pour l\u2019associer. Les images personnelles peuvent appara\xEEtre sous leur nom de fichier. Disponible d\xE8s la version v1.76. Dans les r\xE9glages, activez le changement de fond et choisissez une image install\xE9e par pri\xE8re. Par d\xE9faut, la Mis\xE9ricorde utilise J\xE9sus et la Paix Medjugorje. Vous pouvez choisir une autre image pour chaque myst\xE8re I \xE0 V. Un choix manuel reste associ\xE9 \xE0 la pri\xE8re en cours. D\xE9sactivez le changement pour garder une image partout.",
      "En Ajustes, abre \xABMisterios individuales\xBB. \xABInicio\xBB define la imagen del grupo para las primeras cuentas. Los misterios I\u2013V conservan sus im\xE1genes o usan la del grupo. Toca la miniatura junto a la oraci\xF3n para ver las im\xE1genes del rosario. Una marca indica la selecci\xF3n actual. Toca una imagen para asignarla. Las im\xE1genes propias pueden aparecer con su nombre de archivo. Disponible desde la versi\xF3n v1.76. En Ajustes, activa el cambio de fondo y elige una imagen instalada para cada oraci\xF3n. La Misericordia usa la imagen de Jes\xFAs y la Paz la de Medjugorje. Puedes elegir otro fondo para los misterios I a V. Un cambio manual se guarda para la oraci\xF3n actual. Desactiva el cambio para conservar una sola imagen.",
      "Nas configura\xE7\xF5es, abra \xABMist\xE9rios individuais\xBB. \xABIn\xEDcio\xBB define a imagem do grupo para as primeiras contas. Os mist\xE9rios I a V mant\xEAm as suas imagens ou usam a do grupo. Toque na miniatura junto \xE0 ora\xE7\xE3o para ver as imagens do ros\xE1rio. Um visto indica a sele\xE7\xE3o atual. Toque numa imagem para a associar. As imagens pessoais podem aparecer com o nome do ficheiro. Dispon\xEDvel a partir da vers\xE3o v1.76. Nas defini\xE7\xF5es, ative a mudan\xE7a de fundo e escolha uma imagem instalada por ora\xE7\xE3o. A Miseric\xF3rdia usa Jesus e a Paz usa Medjugorje. Pode escolher outro fundo para cada mist\xE9rio de I a V. A escolha manual fica guardada para a ora\xE7\xE3o atual. Desative a mudan\xE7a para manter uma \xFAnica imagem.",
      "In Impostazioni apri i singoli misteri. Intro imposta l\u2019immagine del gruppo per i primi grani. I misteri I\u2013V mantengono le proprie immagini o usano quella del gruppo. Tocca l\u2019anteprima accanto alla preghiera per vedere le immagini sul rosario. Il segno di spunta indica la scelta attuale. Tocca un\u2019immagine per associarla. Le immagini personali possono apparire con il nome del file. Disponibile dalla versione v1.76. Nelle impostazioni attiva il cambio dello sfondo e scegli un\u2019immagine installata per ogni preghiera. Per la Misericordia \xE8 preimpostato Ges\xF9, per la Pace Medjugorje. Puoi scegliere uno sfondo diverso per ogni mistero da I a V. La scelta manuale resta associata alla preghiera corrente. Disattiva il cambio per mantenere una sola immagine.",
      "In optionibus singula mysteria aperi. Per \xABIntro\xBB imaginem partis pro primis granis elige. Mysteria I\u2013V imagines proprias servant aut imagine partis utuntur. Tange imaginem iuxta orationem ut imagines in rosario servatas videas. Nota indicat imaginem electam. Tange aliam ut eam orationi assignes. Imagines proprias nomine fasciculi agnoscis. A versione 1.76, in configuratione mutationem imaginum activa et cuique orationi imaginem tribue. Pro Misericordia imago Iesu, pro Pace imago Medjugorje adhibetur. Mysteriis I\u2013V singulas imagines tribuere potes. Imago manu electa orationi servatur. Mutationem exstingue ut una imago semper maneat."
    ],
    muteTitle: [
      "Mute and unmute",
      "Ton aus und wieder an",
      "Wyciszanie i w\u0142\u0105czanie d\u017Awi\u0119ku",
      "Couper et r\xE9tablir le son",
      "Silenciar y reactivar",
      "Silenciar e reativar",
      "Disattivare e riattivare il suono",
      "Sonum tollere et reddere"
    ],
    mutePortrait: [
      "Press the upper key on the right, above USB-C.",
      "Dr\xFCcke kurz die obere Taste rechts \xFCber USB-C.",
      "Naci\u015Bnij g\xF3rny przycisk po prawej, nad USB-C.",
      "Appuyez sur le bouton sup\xE9rieur \xE0 droite, au-dessus du port USB-C.",
      "Pulsa el bot\xF3n superior derecho, encima del USB-C.",
      "Prima o bot\xE3o superior direito, acima da porta USB-C.",
      "Premi il tasto superiore a destra, sopra USB-C.",
      "Preme breviter clavem dextram supra portum USB-C."
    ],
    muteLandscape: [
      "Press the top key left of USB-C.",
      "Dr\xFCcke kurz die Taste oben links neben USB-C.",
      "Na g\xF3rnej kraw\u0119dzi naci\u015Bnij przycisk na lewo od USB-C.",
      "Sur le bord sup\xE9rieur, appuyez \xE0 gauche du port USB-C.",
      "Pulsa el bot\xF3n del borde superior a la izquierda del USB-C.",
      "Prima o bot\xE3o no topo \xE0 esquerda da porta USB-C.",
      "Sul bordo superiore premi il tasto a sinistra di USB-C.",
      "Preme clavem superiorem ad sinistram portus USB-C."
    ],
    muteHelp: [
      "From v1.79, a red speaker means voice and bell are muted. Press again to restore sound.",
      "Ab v1.79 zeigt der rote Lautsprecher an, dass Stimme und Glocke stumm sind. Dr\xFCcke erneut f\xFCr Ton.",
      "Od v1.79 czerwony g\u0142o\u015Bnik oznacza wyciszenie g\u0142osu i dzwonka. Naci\u015Bnij ponownie, by przywr\xF3ci\u0107 d\u017Awi\u0119k.",
      "Depuis la v1.79, le haut-parleur rouge indique que la voix et la cloche sont coup\xE9es. Appuyez \xE0 nouveau pour les r\xE9tablir.",
      "Desde la v1.79 el altavoz rojo indica que la voz y la campana est\xE1n silenciadas. Pulsa de nuevo para o\xEDrlas.",
      "Desde a v1.79 o altifalante vermelho indica que a voz e o sino est\xE3o mudos. Prima novamente para os ouvir.",
      "Dalla v1.79 l\u2019altoparlante rosso indica che voce e campanello sono silenziati. Premi di nuovo per riattivarli.",
      "A v1.79 imago rubra indicat vocem et campanam silere. Iterum preme ut sonum reddas."
    ],
    muteDetail: [
      "Muting does not pause playback. The device remembers mute, both volume levels and the individual switches after restart.",
      "Das Stummschalten pausiert die Wiedergabe nicht. Stummschaltung, beide Lautst\xE4rken und die einzelnen Schalter bleiben beim Neustart erhalten.",
      "Wyciszenie nie zatrzymuje odtwarzania. Po restarcie urz\u0105dzenie pami\u0119ta wyciszenie, oba poziomy g\u0142o\u015Bno\u015Bci i ustawienia prze\u0142\u0105cznik\xF3w.",
      "La lecture continue en silence. Apr\xE8s red\xE9marrage, le mode silencieux, les volumes et les interrupteurs sont conserv\xE9s.",
      "La reproducci\xF3n contin\xFAa en silencio. Al reiniciar se conservan el silencio, ambos vol\xFAmenes y los interruptores.",
      "A reprodu\xE7\xE3o continua em sil\xEAncio. Ao reiniciar, o sil\xEAncio, os volumes e os interruptores mant\xEAm-se.",
      "La riproduzione continua in silenzio. Al riavvio restano memorizzati silenzioso, volumi e interruttori.",
      "Recitatio etiam tacita pergit. Post initium novum silentium, gradus soni et electiones servantur."
    ],
    voiceRoute: [
      "Menu \u2192 Settings \u2192 Sound & voice \u2192 Voice. Install a voice pack, enable speech and set the volume.",
      "Men\xFC \u2192 Einstellungen \u2192 Ton & Vorlesen \u2192 Vorlesen. Installiere ein Stimmpaket, schalte die Sprachausgabe ein und stelle die Lautst\xE4rke ein.",
      "Menu \u2192 Ustawienia \u2192 D\u017Awi\u0119k i g\u0142os \u2192 Czytanie. Zainstaluj pakiet g\u0142osowy, w\u0142\u0105cz czytanie i ustaw g\u0142o\u015Bno\u015B\u0107.",
      "Menu \u2192 R\xE9glages \u2192 Son et voix \u2192 Voix. Installez une voix, activez la lecture \xE0 haute voix et r\xE9glez le volume.",
      "Men\xFA \u2192 Ajustes \u2192 Sonido y voz \u2192 Voz. Instala una voz, activa la lectura y ajusta el volumen.",
      "Menu \u2192 Defini\xE7\xF5es \u2192 Som e voz \u2192 Voz. Instala uma voz, ativa a leitura em voz alta e regula o volume.",
      "Menu \u2192 Impostazioni \u2192 Suoni e voce \u2192 Voce. Installa una voce, attiva la lettura e regola il volume.",
      "Index \u2192 Optiones \u2192 Sonus et vox \u2192 Vox. Vocem institue, lectionem activa et sonum tempera."
    ],
    voiceStart: [
      "Start listening",
      "Vorlesen starten",
      "Rozpocznij odtwarzanie",
      "Lancer la lecture",
      "Iniciar la lectura",
      "Iniciar a leitura",
      "Avviare la lettura",
      "Recitationem incipe"
    ],
    voicePress: [
      "Return to the beads. With the cross selected, briefly press the power key to start the opening prayer.",
      "Kehre zum Gebetsbildschirm zur\xFCck. Stehst du am Kreuz, dr\xFCcke kurz die Einschalttaste. Die Stimme beginnt mit dem Er\xF6ffnungsgebet.",
      "Wr\xF3\u0107 do r\xF3\u017Ca\u0144ca. Przy krzy\u017Cyku naci\u015Bnij kr\xF3tko przycisk zasilania, aby us\u0142ysze\u0107 modlitw\u0119 pocz\u0105tkow\u0105.",
      "Revenez aux grains. Sur la croix, appuyez bri\xE8vement sur le bouton de mise en marche pour \xE9couter la pri\xE8re initiale.",
      "Vuelve a las cuentas. En la cruz, pulsa brevemente el bot\xF3n de encendido para escuchar la oraci\xF3n inicial.",
      "Volte \xE0s contas. Na cruz, prima brevemente o bot\xE3o de ligar para ouvir a ora\xE7\xE3o inicial.",
      "Torna ai grani. Sulla croce, premi brevemente il tasto di accensione per ascoltare la preghiera iniziale.",
      "Redi ad grana. Cruce electa, clavem principalem breviter preme ut primam precem audias."
    ],
    peaceManual: [
      "Advance manually for the Peace Chaplet.",
      "Bei der Friedenskrone schaltest du von Hand weiter.",
      "W Koronce Pokoju przechod\u017A dalej r\u0119cznie.",
      "Pour le chapelet de la paix, avancez manuellement.",
      "En la Corona de la Paz avanza manualmente.",
      "Na Coroa da Paz avance manualmente.",
      "Nella Corona della Pace avanza a mano.",
      "In corona pacis manu procede."
    ],
    soundDefaults: ["Speech starts off and the alert volume is set to 70% on a new device.", "Bei einer Neueinrichtung ist die Sprachausgabe aus. Hinweist\xF6ne stehen auf 70 %.", "Po pierwszej konfiguracji g\u0142os jest wy\u0142\u0105czony, a g\u0142o\u015Bno\u015B\u0107 sygna\u0142\xF3w wynosi 70%.", "\xC0 la premi\xE8re configuration, la voix est d\xE9sactiv\xE9e et les sons sont r\xE9gl\xE9s \xE0 70 %.", "En la configuraci\xF3n inicial, la voz est\xE1 desactivada y el volumen de los avisos est\xE1 al 70 %.", "Na configura\xE7\xE3o inicial, a voz est\xE1 desativada e o volume dos avisos est\xE1 nos 70%.", "Alla prima configurazione la voce \xE8 disattivata e il volume dei segnali \xE8 al 70%.", "Initio vox exstincta est et sonorum vis ad 70 % constituta est."],
    quickStart: ["Quick Start", "Quick Start", "Szybki start", "D\xE9marrage rapide", "Inicio r\xE1pido", "In\xEDcio r\xE1pido", "Avvio rapido", "Initium breve"],
    appGuide: ["Mobile app guide", "App-Anleitung", "Instrukcja aplikacji", "Guide de l\u2019application", "Gu\xEDa de la app", "Guia da aplica\xE7\xE3o", "Guida dell\u2019app", "De applicatione"],
    appNote: ["Choose a topic or search for a menu item. Tap a screenshot to enlarge it. All data shown are examples.", "W\xE4hle ein Thema oder suche nach einem Men\xFCpunkt. Tippe auf ein Bild, um es zu vergr\xF6\xDFern. Alle gezeigten Daten sind Beispiele.", "Wybierz temat lub wyszukaj pozycj\u0119 menu. Dotknij zrzutu ekranu, aby go powi\u0119kszy\u0107. Dane s\u0105 przyk\u0142adowe.", "Choisissez un sujet ou recherchez une commande. Touchez une capture pour l\u2019agrandir. Les donn\xE9es sont fictives.", "Elige un tema o busca una opci\xF3n del men\xFA. Toca una captura para ampliarla. Los datos son de ejemplo.", "Escolha um tema ou pesquise uma op\xE7\xE3o do menu. Toque numa imagem para a ampliar. Os dados s\xE3o ilustrativos.", "Scegli un argomento o cerca una voce del menu. Tocca una schermata per ingrandirla. I dati sono di esempio.", "Elige argumentum aut quaere vocabulum. Tange imaginem ut dilatetur. Exempla ficta sunt. Imagines et nomina in applicatione Anglice ostenduntur."],
    appStart: ["Install and set up", "Installation und Sprache", "Instalacja i j\u0119zyk", "Installation et langue", "Instalaci\xF3n e idioma", "Instala\xE7\xE3o e idioma", "Installazione e lingua", "Institutio et lingua"],
    pairing: ["Bluetooth connection", "Bluetooth-Verbindung", "Po\u0142\u0105czenie Bluetooth", "Connexion Bluetooth", "Conexi\xF3n Bluetooth", "Liga\xE7\xE3o Bluetooth", "Connessione Bluetooth", "Coniunctio Bluetooth"],
    appNavigation: ["Find your way around", "Orientierung in der App", "Poruszanie si\u0119 po aplikacji", "Navigation dans l\u2019application", "Navegar por la app", "Navegar na aplica\xE7\xE3o", "Navigare nell\u2019app", "Usus applicationis"],
    control: ["Live view and controls", "Live-Ansicht und Steuerung", "Podgl\u0105d i sterowanie", "Vue en direct et commandes", "Vista en vivo y controles", "Vista em direto e comandos", "Vista live e comandi", "Imago et moderatio"],
    personalize: ["Personalize the rosary", "Ger\xE4t anpassen", "Dostosowanie urz\u0105dzenia", "Personnaliser le chapelet", "Personalizar el rosario", "Personalizar o ros\xE1rio", "Personalizzare il rosario", "Instrumentum aptare"],
    activity: ["History and statistics", "Verlauf und Statistiken", "Historia i statystyki", "Historique et statistiques", "Historial y estad\xEDsticas", "Hist\xF3rico e estat\xEDsticas", "Cronologia e statistiche", "Historia et numeri"],
    corrections: ["Correct an entry", "Eintrag korrigieren", "Poprawianie wpisu", "Corriger une entr\xE9e", "Corregir un registro", "Corrigir um registo", "Correggere una voce", "Notam corrigere"],
    schedule: ["Plan intentions", "Gebetsanliegen planen", "Planowanie intencji", "Planifier les intentions", "Programar intenciones", "Agendar inten\xE7\xF5es", "Pianificare le intenzioni", "Intentiones disponere"],
    safekeeping: ["Back up and restore", "Sichern und wiederherstellen", "Kopia i przywracanie", "Sauvegarde et restauration", "Copia y restauraci\xF3n", "C\xF3pia e restauro", "Backup e ripristino", "Servare et restituere"],
    packages: ["Firmware, language and voice", "Firmware, Sprache und Stimme", "Firmware, j\u0119zyk i g\u0142os", "Micrologiciel, langue et voix", "Firmware, idioma y voz", "Firmware, idioma e voz", "Firmware, lingua e voce", "Programma, lingua et vox"],
    installation: [
      "Installation guide",
      "Installationsanleitung",
      "Instrukcja instalacji",
      "Guide d\u2019installation",
      "Gu\xEDa de instalaci\xF3n",
      "Guia de instala\xE7\xE3o",
      "Guida all\u2019installazione",
      "Ratio instituendi"
    ],
    clock: [
      "Clock and history",
      "Uhrzeit und Verlauf",
      "Zegar i historia",
      "Horloge et historique",
      "Reloj e historial",
      "Rel\xF3gio e hist\xF3rico",
      "Orologio e cronologia",
      "Horologium et historia"
    ],
    warning: [
      "Clock warning at startup",
      "Uhrzeitwarnung beim Start",
      "Ostrze\u017Cenie o czasie przy uruchamianiu",
      "Avertissement au d\xE9marrage",
      "Aviso de hora al arrancar",
      "Aviso da hora ao iniciar",
      "Avviso sull\u2019ora all\u2019avvio",
      "Monitum de tempore initio"
    ],
    clockSync: [
      "Tap OK. When the battery voltage drops too low the internal clock can stop. After charging, check the date and time before the next prayer. Connect the Companion app via Bluetooth and allow access. The app attempts to set the clock from your phone on connection.",
      "Best\xE4tige die Meldung mit \u201EOK\u201C. Bei zu niedriger Akkuspannung kann die interne Uhr stehen bleiben. Pr\xFCfe nach dem Laden Datum und Uhrzeit vor dem n\xE4chsten Gebet. Verbinde die Companion-App per Bluetooth und erlaube den Zugriff. Beim Verbinden versucht die App, die Uhr nach deinem Smartphone zu stellen.",
      "Naci\u015Bnij \u201EOK\u201D. Gdy napi\u0119cie akumulatora jest zbyt niskie, zegar mo\u017Ce si\u0119 zatrzyma\u0107. Po na\u0142adowaniu sprawd\u017A dat\u0119 i godzin\u0119 przed kolejn\u0105 modlitw\u0105. Po\u0142\u0105cz aplikacj\u0119 Companion przez Bluetooth i zezw\xF3l na dost\u0119p. Przy po\u0142\u0105czeniu aplikacja pr\xF3buje ustawi\u0107 zegar wed\u0142ug telefonu.",
      "Touchez \xAB OK \xBB. Si la tension de la batterie est trop basse, l\u2019horloge peut s\u2019arr\xEAter. Apr\xE8s la recharge, v\xE9rifiez la date et l\u2019heure avant de prier. Connectez Companion par Bluetooth et autorisez l\u2019acc\xE8s. \xC0 la connexion, l\u2019application tente de r\xE9gler l\u2019horloge sur celle du t\xE9l\xE9phone.",
      "Pulsa \xABOK\xBB. Si baja demasiado la tensi\xF3n de la bater\xEDa, el reloj puede detenerse. Tras cargar, comprueba la fecha y la hora antes de rezar. Conecta Companion por Bluetooth y permite el acceso. Al conectar, la aplicaci\xF3n intenta sincronizar el reloj con el tel\xE9fono.",
      "Prima \xABOK\xBB. Se a tens\xE3o da bateria baixar demasiado, o rel\xF3gio pode parar. Ap\xF3s carregar, confirme a data e a hora antes de rezar. Ligue a aplica\xE7\xE3o Companion por Bluetooth e autorize o acesso. Ao ligar, a aplica\xE7\xE3o tenta sincronizar o rel\xF3gio com o telefone.",
      "Premi \xABOK\xBB. Se la tensione della batteria \xE8 troppo bassa l\u2019orologio pu\xF2 fermarsi. Dopo la ricarica controlla data e ora prima di pregare. Collega Companion tramite Bluetooth e autorizza l\u2019accesso. Alla connessione l\u2019app tenta di sincronizzare l\u2019ora con il telefono.",
      "Preme \xABOK\xBB. Si vis electrica nimis exigua est, horologium consistere potest. Postquam instrumentum repletum est, ante orationem diem et horam examina. Coniunge applicationem Companion per Bluetooth et permitte accessum. Applicatio horologium cum telephono componere conatur."
    ],
    clockSet: [
      "Menu \u2192 Settings \u2192 Date & time. Set the local date and time with the rollers and check the result.",
      "Men\xFC \u2192 Einstellungen \u2192 Datum & Uhrzeit. Stelle Datum und Ortszeit mit den Rollen ein und pr\xFCfe das Ergebnis.",
      "Menu \u2192 Ustawienia \u2192 Data i czas. Ustaw na rolkach dat\u0119 i czas lokalny. Sprawd\u017A ustawienia.",
      "Menu \u2192 R\xE9glages \u2192 Date et heure. R\xE9glez la date et l\u2019heure locale avec les rouleaux et v\xE9rifiez le r\xE9sultat.",
      "Men\xFA \u2192 Ajustes \u2192 Fecha y hora. Ajusta la fecha y la hora local con los selectores y comprueba el resultado.",
      "Menu \u2192 Defini\xE7\xF5es \u2192 Data e hora. Acerta a data e a hora local nos seletores e verifica o resultado.",
      "Menu \u2192 Impostazioni \u2192 Data e ora. Imposta la data e l\u2019ora locale con i selettori e controlla il risultato.",
      "Index \u2192 Optiones \u2192 Dies et hora. Rotulis diem et horam loci dispone atque recognosce."
    ],
    clockHistory: [
      "An incorrect clock can leave prayers undated or recorded at the wrong time. Setting it does not repair earlier entries. Save a backup, correct the affected records in the history editor, verify and transfer the corrected history.",
      "Bei falscher Uhrzeit k\xF6nnen Gebete ohne Datum oder mit falschem Zeitstempel gespeichert sein. Das Stellen der Uhr korrigiert fr\xFChere Eintr\xE4ge nicht. Sichere den Verlauf, berichtige die betroffenen Eintr\xE4ge im Verlaufseditor, pr\xFCfe sie und \xFCbertrage den korrigierten Verlauf.",
      "Przy b\u0142\u0119dnym czasie modlitwy mog\u0105 mie\u0107 z\u0142\u0105 dat\u0119 lub jej nie mie\u0107. Ustawienie zegara nie zmienia wcze\u015Bniejszych wpis\xF3w. Zapisz kopi\u0119, popraw wpisy w edytorze historii, sprawd\u017A je i prze\u015Blij poprawion\u0105 histori\u0119.",
      "Une horloge incorrecte peut produire des pri\xE8res sans date ou mal dat\xE9es. La mise \xE0 l\u2019heure ne r\xE9pare pas les entr\xE9es pr\xE9c\xE9dentes. Sauvegardez l\u2019historique, corrigez les entr\xE9es dans l\u2019\xE9diteur, v\xE9rifiez-les et transf\xE9rez l\u2019historique corrig\xE9.",
      "Con la hora incorrecta, las oraciones pueden quedar sin fecha o mal fechadas. Ajustar el reloj no corrige registros anteriores. Guarda una copia, corrige las entradas en el editor del historial, rev\xEDsalas y transfiere el historial corregido.",
      "Com a hora errada as ora\xE7\xF5es podem ficar sem data ou com uma data incorreta. Acertar o rel\xF3gio n\xE3o altera os registos anteriores. Guarde uma c\xF3pia, corrija as entradas no editor do hist\xF3rico, confirme e transfira o hist\xF3rico corrigido.",
      "Con l\u2019ora errata le preghiere possono restare senza data o avere una data sbagliata. Regolare l\u2019orologio non corregge i dati precedenti. Salva una copia, correggi le voci nell\u2019editor della cronologia, controlla e trasferisci la cronologia corretta.",
      "Hora falsa orationes sine die vel die falso servari possunt. Hora emendata priora non corriguntur. Serva exemplum historiae, corrige partes in editore historiae, examina et historiam emendatam transfer."
    ],
    dashboardHelp: [
      "Dashboard help",
      "Dashboard-Hilfe",
      "Pomoc panelu",
      "Aide du tableau de bord",
      "Ayuda del panel",
      "Ajuda do painel",
      "Guida alla dashboard",
      "Auxilium tabulae"
    ],
    dashboardNote: [
      "Choose your model and a section. Tap a screenshot to enlarge it. Return to the original dashboard tab to continue using your connection.",
      "W\xE4hle dein Modell und einen Bereich. Tippe auf ein Bild, um es zu vergr\xF6\xDFern. Wechsle zum Bedienen zur\xFCck in den ge\xF6ffneten Dashboard-Tab. Dort bleibt deine Verbindung erhalten.",
      "Wybierz model i dzia\u0142. Dotknij zrzutu ekranu, aby go powi\u0119kszy\u0107. Wr\xF3\u0107 do pierwotnej karty panelu, aby korzysta\u0107 z istniej\u0105cego po\u0142\u0105czenia.",
      "Choisissez votre mod\xE8le et une rubrique. Touchez une capture pour l\u2019agrandir. Revenez \xE0 l\u2019onglet initial du tableau de bord pour utiliser la connexion en cours.",
      "Elige el modelo y la secci\xF3n. Toca una captura para ampliarla. Vuelve a la pesta\xF1a original del panel para seguir usando la conexi\xF3n.",
      "Escolhe o modelo e a sec\xE7\xE3o. Toca numa imagem para a ampliar. Volta ao separador original do painel para usar a liga\xE7\xE3o atual.",
      "Scegli il modello e la sezione. Tocca una schermata per ingrandirla. Torna alla scheda originale della dashboard per usare la connessione attiva.",
      "Elige instrumentum et caput. Tange imaginem ut amplificetur. Redi ad tabulam iam apertam ut nexu utaris."
    ],
    overviewTitle: [
      "Overview",
      "\xDCbersicht",
      "Przegl\u0105d",
      "Aper\xE7u",
      "Resumen",
      "Resumo",
      "Panoramica",
      "Conspectus"
    ],
    historyTitle: [
      "History",
      "Verlauf",
      "Historia",
      "Historique",
      "Historial",
      "Hist\xF3rico",
      "Cronologia",
      "Historia"
    ],
    avgTitle: [
      "Statistics",
      "Statistik",
      "Statystyki",
      "Statistiques",
      "Estad\xEDsticas",
      "Estat\xEDsticas",
      "Statistiche",
      "Numeri"
    ],
    intentionsTitle: [
      "Intentions",
      "Anliegen",
      "Intencje",
      "Intentions",
      "Intenciones",
      "Inten\xE7\xF5es",
      "Intenzioni",
      "Intentiones"
    ],
    wpTitle: [
      "Wallpaper",
      "Hintergrund",
      "Tapeta",
      "Fond d\u2019\xE9cran",
      "Fondo",
      "Fundo",
      "Sfondo",
      "Imago"
    ],
    rcTitle: [
      "Remote",
      "Fernsteuerung",
      "Sterowanie",
      "T\xE9l\xE9commande",
      "Control remoto",
      "Controle remoto",
      "Telecomando",
      "Moderamen"
    ],
    settingsTitle: [
      "Settings",
      "Einstellungen",
      "Ustawienia",
      "R\xE9glages",
      "Ajustes",
      "Configura\xE7\xF5es",
      "Impostazioni",
      "Optiones"
    ],
    period: [
      "Read a period",
      "Zeitraum auswerten",
      "Przegl\u0105d okresu",
      "Analyser une p\xE9riode",
      "Consultar un per\xEDodo",
      "Consultar um per\xEDodo",
      "Esaminare un periodo",
      "Tempus inspicere"
    ],
    durations: [
      "Times, ring and bars",
      "Zeiten, Ring und S\xE4ulen",
      "Czasy, pier\u015Bcie\u0144 i s\u0142upki",
      "Dur\xE9es, anneau et barres",
      "Duraci\xF3n, anillo y barras",
      "Dura\xE7\xF5es, anel e barras",
      "Durate, anello e colonne",
      "Tempora, anulus et columnae"
    ],
    planner: [
      "Intention scheduler",
      "Anliegen-Planer",
      "Harmonogram intencji",
      "Planning des intentions",
      "Planificador de intenciones",
      "Planeador de inten\xE7\xF5es",
      "Calendario delle intenzioni",
      "Calendarium intentionum"
    ],
    write: [
      "Edit intention texts",
      "Anliegen bearbeiten",
      "Edytuj intencje",
      "Modifier les intentions",
      "Editar intenciones",
      "Editar inten\xE7\xF5es",
      "Modificare le intenzioni",
      "Intentiones emendare"
    ],
    images: [
      "Preview and manage pictures",
      "Bilder pr\xFCfen und verwalten",
      "Podgl\u0105d i zarz\u0105dzanie obrazami",
      "Aper\xE7u et gestion des images",
      "Vista previa y gesti\xF3n de im\xE1genes",
      "Pr\xE9-visualizar e gerir imagens",
      "Anteprima e gestione delle immagini",
      "Imagines inspicere et ordinare"
    ],
    controls: [
      "Display and feedback",
      "Anzeige und R\xFCckmeldung",
      "Ekran i sygna\u0142y",
      "Affichage et signaux",
      "Pantalla y avisos",
      "Ecr\xE3 e sinais",
      "Schermo e segnali",
      "Velum et signa"
    ],
    options: [
      "Adjust screen and wallpaper brightness separately. Set when the rosary switches off. Choose whether it saves your place. On supported S3 models you can enable speech and adjust voice and bell volume separately.",
      "Stelle die Helligkeit von Display und Hintergrund getrennt ein. W\xE4hle die Zeit bis zum Abschalten und ob der Rosenkranz deine letzte Position speichert. Auf unterst\xFCtzten S3-Modellen kannst du die Sprachausgabe einschalten und die Lautst\xE4rke f\xFCr Stimme und Glocke getrennt regeln.",
      "Ustaw osobno jasno\u015B\u0107 ekranu i t\u0142a. Wybierz czas wy\u0142\u0105czenia i zdecyduj, czy zapisywa\u0107 ostatni\u0105 pozycj\u0119. W obs\u0142ugiwanych modelach S3 w\u0142\u0105cz mow\u0119 i ustaw osobno g\u0142o\u015Bno\u015B\u0107 g\u0142osu i dzwonka.",
      "R\xE9glez s\xE9par\xE9ment la luminosit\xE9 de l\u2019\xE9cran et du fond. Choisissez le d\xE9lai d\u2019arr\xEAt et la m\xE9morisation de la position. Sur les S3 compatibles, activez la voix et r\xE9glez s\xE9par\xE9ment le volume de la voix et de la cloche.",
      "Ajusta por separado el brillo de la pantalla y del fondo. Elige el tiempo de apagado y si se guarda la \xFAltima posici\xF3n. En los S3 compatibles, activa la voz y ajusta por separado el volumen de la voz y la campana.",
      "Ajusta o brilho do ecr\xE3 e do fundo separadamente. Escolhe o tempo at\xE9 desligar e se queres guardar a posi\xE7\xE3o. Nos S3 compat\xEDveis podes ativar a voz e regular em separado o volume da voz e do sino.",
      "Regola separatamente la luminosit\xE0 dello schermo e dello sfondo. Scegli il tempo di spegnimento e se salvare la posizione. Sui modelli S3 compatibili attiva la voce e regola separatamente il volume della voce e della campana.",
      "Claritatem veli et imaginis separatim rege. Elige quando instrumentum exstinguatur et utrum locum servet. Si instrumentum S3 vocem habet, eam excita et sonum vocis et campanae separatim rege."
    ],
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
    startTutorial: [
      "Start the animated \u201CFirst steps\u201D tutorial",
      "Animiertes Tutorial \u201EErste Schritte\u201C starten",
      "Uruchom animowany samouczek \u201EPierwsze kroki\u201D",
      "Lancer le tutoriel anim\xE9 \xAB Premiers pas \xBB",
      "Iniciar el tutorial animado \xABPrimeros pasos\xBB",
      "Iniciar o tutorial animado \xABPrimeiros passos\xBB",
      "Avvia il tutorial animato \xABPrimi passi\xBB",
      "Incipe institutionem \xABInitia\xBB imaginibus motis illustratam"
    ],
    turn: [
      "A short press advances the prayer. A long press resets its progress. Use the idle timer to turn the device off automatically.",
      "Ein kurzer Tastendruck schaltet im Gebet weiter. Langes Dr\xFCcken setzt den Gebetsfortschritt zur\xFCck. Eine automatische Abschaltung kannst du in den Einstellungen aktivieren.",
      "Kr\xF3tkie naci\u015Bni\u0119cie przesuwa modlitw\u0119 do przodu. D\u0142ugie zeruje post\u0119p. Ustaw czas automatycznego wy\u0142\u0105czenia po okresie bezczynno\u015Bci.",
      "Un appui bref fait avancer la pri\xE8re. Un appui long remet la progression \xE0 z\xE9ro. R\xE9glez le d\xE9lai d\u2019extinction automatique.",
      "Una pulsaci\xF3n breve avanza en la oraci\xF3n. Una larga reinicia el progreso. Ajusta el apagado autom\xE1tico por inactividad.",
      "Um toque curto avan\xE7a na ora\xE7\xE3o. Um toque longo reinicia o progresso. Defina o tempo para desligar por inatividade.",
      "Una pressione breve fa avanzare la preghiera. Una lunga azzera il progresso. Imposta il tempo di spegnimento per inattivit\xE0.",
      "Brevi pressione globuli ad proximum granum transis. Diutius premendo orationem ab initio repetis. Instrumentum post tempus constitutum sine usu exstinguitur."
    ],
    powerPortrait: [
      "The power button is on the right, below the USB-C port.",
      "Die Einschalttaste liegt rechts unter dem USB-C-Anschluss.",
      "Przycisk zasilania znajduje si\u0119 po prawej stronie, pod portem USB-C.",
      "Le bouton marche/arr\xEAt se trouve \xE0 droite, sous le port USB-C.",
      "El bot\xF3n de encendido est\xE1 en el lado derecho, debajo del puerto USB-C.",
      "O bot\xE3o de ligar fica do lado direito, abaixo da porta USB-C.",
      "Il pulsante di accensione si trova sul lato destro, sotto la porta USB-C.",
      "Globulus ad accendendum in latere dextro infra portum USB-C est."
    ],
    powerLandscape: [
      "The power button is on the top edge, to the right of the USB-C port.",
      "Die Einschalttaste liegt an der Oberkante rechts neben dem USB-C-Anschluss.",
      "Przycisk zasilania znajduje si\u0119 na g\xF3rnej kraw\u0119dzi, na prawo od portu USB-C.",
      "Le bouton marche/arr\xEAt se trouve sur le bord sup\xE9rieur, \xE0 droite du port USB-C.",
      "El bot\xF3n de encendido est\xE1 en el borde superior, a la derecha del puerto USB-C.",
      "O bot\xE3o de ligar fica na parte superior, \xE0 direita da porta USB-C.",
      "Il pulsante di accensione si trova sul bordo superiore, a destra della porta USB-C.",
      "Globulus ad accendendum in margine superiore ad dextram portus USB-C est."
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
    socket: [
      "The USB-C port is between the two buttons.",
      "Der USB-C-Anschluss liegt zwischen den beiden Tasten.",
      "Gniazdo USB-C znajduje si\u0119 mi\u0119dzy dwoma przyciskami.",
      "Le port USB-C se trouve entre les deux boutons.",
      "El puerto USB-C est\xE1 entre los dos botones.",
      "A porta USB-C fica entre os dois bot\xF5es.",
      "La porta USB-C si trova tra i due pulsanti.",
      "Portus USB-C inter duos globulos est."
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
      "Swipe up from the prayer screen to open the menu. Swipe right for mysteries, left for installed intentions and down for the next wallpaper.",
      "Wische im Gebetsbildschirm nach oben zum Men\xFC, nach rechts zu den Geheimnissen, nach links zu den installierten Anliegen und nach unten zum n\xE4chsten Hintergrund.",
      "Na ekranie modlitwy przesu\u0144 palcem w g\xF3r\u0119, aby otworzy\u0107 menu, w prawo do tajemnic, w lewo do zapisanych intencji lub w d\xF3\u0142 do nast\u0119pnej tapety.",
      "Sur l\u2019\xE9cran de pri\xE8re, balayez vers le haut pour le menu, \xE0 droite pour les myst\xE8res, \xE0 gauche pour les intentions enregistr\xE9es ou vers le bas pour le fond suivant.",
      "En la pantalla de oraci\xF3n, desliza hacia arriba para abrir el men\xFA, a la derecha para los misterios, a la izquierda para las intenciones guardadas y hacia abajo para el siguiente fondo.",
      "No ecr\xE3 de ora\xE7\xE3o, desliza para cima para abrir o menu, para a direita para os mist\xE9rios, para a esquerda para as inten\xE7\xF5es guardadas ou para baixo para o fundo seguinte.",
      "Nella schermata di preghiera scorri in alto per il menu, a destra per i misteri, a sinistra per le intenzioni salvate o in basso per lo sfondo successivo.",
      "In imagine Rosarii sursum trahe ad indicem, dextrorsum ad mysteria, sinistrorsum ad intentiones servatas, deorsum ad proximam imaginem."
    ],
    scheduledIntention: [
      "Under \u201CMore prayers\u201D, tap \u201CIntention (Auto)\u201D to open the full text of the scheduled intention. Swipe up to read more.",
      "Tippe unter \u201EWeitere Gebete\u201C auf \u201EAnliegen (Auto)\u201C. Der vollst\xE4ndige Text des geplanten Anliegens \xF6ffnet sich direkt. Wische nach oben, um weiterzulesen.",
      "W sekcji \u201EInne modlitwy\u201D dotknij \u201EIntencja (Auto)\u201D. Od razu otworzy si\u0119 pe\u0142ny tekst zaplanowanej intencji. Przesu\u0144 palcem w g\xF3r\u0119, aby czyta\u0107 dalej.",
      "Dans \xAB Autres pri\xE8res \xBB, touchez \xAB Intention (Auto) \xBB pour ouvrir directement le texte int\xE9gral de l\u2019intention pr\xE9vue. Balayez vers le haut pour poursuivre la lecture.",
      "En \xABM\xE1s oraciones\xBB, toca \xABIntenci\xF3n (Auto)\xBB para abrir el texto completo de la intenci\xF3n programada. Desliza hacia arriba para seguir leyendo.",
      "Em \xABMais ora\xE7\xF5es\xBB, toca em \xABInten\xE7\xE3o (Auto)\xBB para abrir diretamente o texto da inten\xE7\xE3o agendada. Desliza para cima para continuar a ler.",
      "In \xABAltre preghiere\xBB, tocca \xABIntenzione (Auto)\xBB per aprire il testo completo dell\u2019intenzione programmata. Scorri verso l\u2019alto per continuare a leggere.",
      "Sub \xABAliae preces\xBB tange \xABIntentio (Auto)\xBB ut integrum intentionis statutae textum statim legas. Digitum sursum trahe ut pergas."
    ],
    autoHeading: [
      "Intention (Auto)",
      "Anliegen (Auto)",
      "Intencja (Auto)",
      "Intention (Auto)",
      "Intenci\xF3n (Auto)",
      "Inten\xE7\xE3o (Auto)",
      "Intenzione (Auto)",
      "Intentio (Auto)"
    ],
    intentionPreview: [
      "Tap \u201CPray\u201D to start. If the intention changes, read the new text and confirm again.",
      "Tippe auf \u201EBeten\u201C, um zu beginnen. Wechselt das Anliegen, lies den neuen Text und best\xE4tige erneut.",
      "Dotknij \u201EM\xF3dl si\u0119\u201D, aby rozpocz\u0105\u0107. Je\u015Bli intencja si\u0119 zmieni, przeczytaj nowy tekst i potwierd\u017A ponownie.",
      "Touchez \xAB Prier \xBB pour commencer. Si l\u2019intention change, lisez le nouveau texte et confirmez \xE0 nouveau.",
      "Toca \xABRezar\xBB para empezar. Si cambia la intenci\xF3n, lee el nuevo texto y confirma de nuevo.",
      "Toca em \xABRezar\xBB para come\xE7ar. Se a inten\xE7\xE3o mudar, l\xEA o novo texto e confirma novamente.",
      "Tocca \xABPrega\xBB per iniziare. Se l\u2019intenzione cambia, leggi il nuovo testo e conferma di nuovo.",
      "Tange \xABOra\xBB ut incipias. Si intentio mutatur, novum textum lege et iterum confirma."
    ],
    tiles: [
      "Swipe right from the rosary and tap a group. Swipe up over the tiles to see the chaplets and available intentions. Scrolling keeps your place in the prayer.",
      "Wische vom Rosenkranz nach rechts und tippe auf eine Gruppe. Wische \xFCber die Kacheln nach oben, um die Kronen und verf\xFCgbare Anliegen zu sehen. Beim Scrollen bleibt dein Gebetsstand erhalten.",
      "Przesu\u0144 palcem w prawo na ekranie r\xF3\u017Ca\u0144ca i dotknij wybranej cz\u0119\u015Bci. Przesu\u0144 kafelki w g\xF3r\u0119, aby zobaczy\u0107 koronki i dost\u0119pne intencje. Przewijanie nie zmienia miejsca w modlitwie.",
      "Balayez vers la droite depuis le chapelet et touchez un groupe. Faites d\xE9filer les vignettes vers le haut pour voir les autres chapelets et les intentions disponibles. Vous gardez votre place dans la pri\xE8re.",
      "Desliza el dedo a la derecha desde el rosario y toca un grupo. Desliza las tarjetas hacia arriba para ver las coronillas y las intenciones disponibles. Al desplazarte conservas tu lugar en la oraci\xF3n.",
      "Deslize o dedo para a direita a partir do ter\xE7o e toque num grupo. Deslize os cart\xF5es para cima para ver as outras ora\xE7\xF5es e as inten\xE7\xF5es dispon\xEDveis. Ao percorrer a lista mant\xE9m o ponto da ora\xE7\xE3o.",
      "Scorri verso destra dal rosario e tocca un gruppo. Scorri le tessere verso l\u2019alto per vedere le coroncine e le intenzioni disponibili. Lo scorrimento conserva il punto della preghiera.",
      "Ab imagine Rosarii dextrorsum trahe et ordinem mysteriorum tange. Tabellas sursum trahe ut coronas et intentiones videas. Locus in precatione servatur."
    ],
    startAt: [
      "Keep \u201CFrom the start\u201D or tap I\u2013V. Tap \u201CPray\u201D or swipe left twice to return to the rosary and start at your chosen point. On the way back you can choose a different prayer.",
      "Lass \u201EVon Anfang an\u201C ausgew\xE4hlt oder tippe auf I\u2013V. Tippe auf \u201EBeten\u201C oder wische zweimal nach links zum Rosenkranz. Beides \xFCbernimmt deine Auswahl. In der \xDCbersicht kannst du vorher noch ein anderes Gebet w\xE4hlen.",
      "Pozostaw \u201EOd pocz\u0105tku\u201D lub wybierz I\u2013V. Dotknij \u201EM\xF3dl si\u0119\u201D albo przesu\u0144 palcem dwa razy w lewo, aby wr\xF3ci\u0107 do r\xF3\u017Ca\u0144ca i rozpocz\u0105\u0107 od wybranego miejsca. Po pierwszym przesuni\u0119ciu mo\u017Cesz jeszcze wybra\u0107 inn\u0105 modlitw\u0119.",
      "Gardez \xAB Depuis le d\xE9but \xBB ou touchez I\u2013V. Touchez \xAB Prier \xBB ou balayez deux fois vers la gauche pour revenir au chapelet et commencer au point choisi. Apr\xE8s le premier geste, vous pouvez encore choisir une autre pri\xE8re.",
      "Deja \xABDesde el inicio\xBB o toca I\u2013V. Toca \xABRezar\xBB o desliza dos veces a la izquierda para volver al rosario y empezar en el punto elegido. Tras el primer gesto puedes elegir otra oraci\xF3n.",
      "Mant\xE9m \xABDesde o in\xEDcio\xBB ou toca em I\u2013V. Toca em \xABRezar\xBB ou desliza duas vezes para a esquerda para voltar ao ter\xE7o e come\xE7ar no ponto escolhido. Depois do primeiro gesto podes escolher outra ora\xE7\xE3o.",
      "Lascia \xABDall\u2019inizio\xBB o tocca I\u2013V. Tocca \xABPrega\xBB o scorri due volte verso sinistra per tornare al rosario e iniziare dal punto scelto. Dopo il primo gesto puoi ancora scegliere un\u2019altra preghiera.",
      "Serva \xABAb initio\xBB vel tange I\u2013V. Tange \xABOra\xBB vel bis ad sinistram trahe ut ad Rosarium redeas et a loco electo incipias. Post primum motum aliam precationem eligere potes."
    ],
    startAtRound: [
      "Choose I\u2013V or keep \u201CFrom the start\u201D. On the small display the selected title appears above the numbers. Swipe left to go back. Only \u201CPray\u201D confirms your choice.",
      "W\xE4hle I\u2013V oder lass \u201EVon Anfang an\u201C ausgew\xE4hlt. Auf dem kleinen Display steht der gew\xE4hlte Titel \xFCber den Zahlen. Wische nach links, um zur\xFCckzugehen. Erst \u201EBeten\u201C \xFCbernimmt die Auswahl.",
      "Wybierz I\u2013V lub pozostaw \u201EOd pocz\u0105tku\u201D. Na ma\u0142ym ekranie tytu\u0142 wybranej tajemnicy pojawia si\u0119 nad cyframi. Przesu\u0144 palcem w lewo, aby wr\xF3ci\u0107. Wyb\xF3r zatwierdzasz przyciskiem \u201EM\xF3dl si\u0119\u201D.",
      "Choisissez I \xE0 V ou gardez \xAB Depuis le d\xE9but \xBB. Sur le petit \xE9cran, le titre choisi appara\xEEt au-dessus des chiffres. Balayez vers la gauche pour revenir. Seul \xAB Prier \xBB confirme le choix.",
      "Elige I\u2013V o deja \xABDesde el inicio\xBB. En la pantalla peque\xF1a, el t\xEDtulo elegido aparece sobre los n\xFAmeros. Desliza hacia la izquierda para volver. Solo \xABRezar\xBB confirma tu elecci\xF3n.",
      "Escolhe I\u2013V ou mant\xE9m \xABDesde o in\xEDcio\xBB. No ecr\xE3 pequeno, o t\xEDtulo escolhido aparece acima dos n\xFAmeros. Desliza para a esquerda para voltar. S\xF3 \xABRezar\xBB confirma a escolha.",
      "Scegli I\u2013V o lascia \xABDall\u2019inizio\xBB. Sullo schermo piccolo il titolo scelto compare sopra i numeri. Scorri a sinistra per tornare indietro. Solo \xABPrega\xBB conferma la scelta.",
      "Elige I\u2013V aut serva \xABAb initio\xBB. In minore ostensorio titulus electus supra numeros apparet. Ad sinistram trahe ut redeas. Solo \xABOra\xBB electio confirmatur."
    ],
    chapletSwipe: [
      "Swipe up and choose a chaplet. Tap \u201CPray\u201D or swipe left twice to return to the rosary. Chaplets have no I\u2013V selection.",
      "Wische nach oben und w\xE4hle eine Krone. Tippe auf \u201EBeten\u201C oder wische zweimal nach links zum Rosenkranz. Bei den Kronen entf\xE4llt die Auswahl I\u2013V.",
      "Przesu\u0144 kafelki w g\xF3r\u0119 i wybierz koronk\u0119. Dotknij \u201EM\xF3dl si\u0119\u201D albo przesu\u0144 palcem dwa razy w lewo, aby wr\xF3ci\u0107 do r\xF3\u017Ca\u0144ca. Przy koronkach nie wybiera si\u0119 tajemnicy I\u2013V.",
      "Balayez vers le haut et choisissez un chapelet. Touchez \xAB Prier \xBB ou balayez deux fois vers la gauche pour revenir au chapelet. Le choix I \xE0 V ne s\u2019applique pas.",
      "Desliza hacia arriba y elige una coronilla. Toca \xABRezar\xBB o desliza dos veces a la izquierda para volver al rosario. Las coronillas no requieren elegir I\u2013V.",
      "Desliza para cima e escolhe o ter\xE7o. Toca em \xABRezar\xBB ou desliza duas vezes para a esquerda para voltar ao ecr\xE3 do ter\xE7o. N\xE3o \xE9 preciso escolher I\u2013V.",
      "Scorri verso l\u2019alto e scegli una coroncina. Tocca \xABPrega\xBB o scorri due volte verso sinistra per tornare al rosario. Le coroncine non richiedono la scelta I\u2013V.",
      "Sursum trahe et coronam elige. Tange \xABOra\xBB vel bis ad sinistram trahe ut ad Rosarium redeas. In coronis numerus I\u2013V non eligitur."
    ],
    chapletTiles: [
      "Swipe up to find the chaplets. Tap one and confirm with \u201CPray\u201D. Chaplets skip the I\u2013V selection. At the end of the list, swipe up again to open statistics.",
      "Wische nach oben zu den Kronen. Tippe auf eine Krone und best\xE4tige mit \u201EBeten\u201C. Die Auswahl I\u2013V entf\xE4llt. Am Listenende f\xFChrt ein weiteres Wischen nach oben zur Statistik.",
      "Przesu\u0144 kafelki w g\xF3r\u0119, wybierz koronk\u0119 i potwierd\u017A przyciskiem \u201EM\xF3dl si\u0119\u201D. Koronki nie wymagaj\u0105 wyboru tajemnicy I\u2013V. Na ko\u0144cu listy przesu\u0144 palcem jeszcze raz w g\xF3r\u0119, aby otworzy\u0107 statystyki.",
      "Faites d\xE9filer vers le haut, choisissez un chapelet et confirmez avec \xAB Prier \xBB. Le choix I \xE0 V est ignor\xE9. En fin de liste, balayez encore vers le haut pour ouvrir les statistiques.",
      "Desliza hacia arriba, elige una coronilla y confirma con \xABRezar\xBB. Se omite la selecci\xF3n I\u2013V. Al final de la lista, desliza hacia arriba otra vez para ver las estad\xEDsticas.",
      "Deslize para cima, escolha o ter\xE7o e confirme com \xABRezar\xBB. N\xE3o h\xE1 sele\xE7\xE3o I\u2013V. No fim da lista, deslize novamente para cima para ver as estat\xEDsticas.",
      "Scorri verso l\u2019alto, scegli una coroncina e conferma con \xABPrega\xBB. Si salta la scelta I\u2013V. Alla fine dell\u2019elenco scorri ancora verso l\u2019alto per le statistiche.",
      "Sursum trahe, coronam elige et \xABOra\xBB tange. In coronis numerus I\u2013V non eligitur. In fine indicis iterum sursum trahe ut rationes videas."
    ],
    prayNow: [
      "Begin praying",
      "Gebet beginnen",
      "Rozpocznij modlitw\u0119",
      "Commencer \xE0 prier",
      "Empezar a rezar",
      "Come\xE7ar a rezar",
      "Inizia a pregare",
      "Incipe orare"
    ],
    returnPrayer: [
      "After confirmation the rosary opens at your chosen starting point.",
      "Nach dem Best\xE4tigen zeigt der Rosenkranz deinen gew\xE4hlten Startpunkt.",
      "Po zatwierdzeniu r\xF3\u017Caniec pokazuje wybrany punkt pocz\u0105tkowy.",
      "Apr\xE8s confirmation, le chapelet affiche le point de d\xE9part choisi.",
      "Al confirmar, el rosario muestra el punto de inicio elegido.",
      "Depois de confirmar, o ter\xE7o mostra o ponto de in\xEDcio escolhido.",
      "Dopo la conferma il rosario mostra il punto di partenza scelto.",
      "Electione confirmata, Rosarium locum electum ostendit."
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
      "W\xE4hle die Barmherzigkeitskorone in der Liste und kehre zum Kreuz zur\xFCck. Gehe durch die Er\xF6ffnungsgebete und f\xFCnf Ges\xE4tze. Dr\xFCcke nach dem letzten Gebet erneut, um die Korone zu speichern.",
      "Wybierz Koronk\u0119 do Mi\u0142osierdzia Bo\u017Cego i wr\xF3\u0107 do krzy\u017Ca. Przejd\u017A przez modlitwy pocz\u0105tkowe i pi\u0119\u0107 dziesi\u0105tek. Po ostatniej modlitwie naci\u015Bnij ponownie, aby zapisa\u0107 koronk\u0119.",
      "Choisissez la Mis\xE9ricorde divine et revenez \xE0 la croix. Parcourez les pri\xE8res initiales et les cinq dizaines. Appuyez encore apr\xE8s la derni\xE8re pri\xE8re pour enregistrer le chapelet.",
      "Elige la Divina Misericordia y vuelve a la cruz. Avanza por las oraciones iniciales y las cinco decenas. Pulsa otra vez al finalizar para guardar la coronilla.",
      "Escolha a Divina Miseric\xF3rdia e volte \xE0 cruz. Avance pelas ora\xE7\xF5es iniciais e cinco dezenas. Prima novamente no fim para registar o ter\xE7o.",
      "Scegli la Divina Misericordia e torna alla croce. Procedi con le preghiere iniziali e cinque decine. Premi ancora alla fine per registrare la corona.",
      "Elige Coronam Divinae Misericordiae et ad crucem redi. Preces initiales et quinque decades percurre. Post ultimam precem iterum preme ut corona in historia servetur."
    ],
    plan: [
      "In Intentions, expand the editor below the scheduler. Add an entry or load a preset. Edit the title and description, suggest line breaks and check the preview for your model. Packages are appended. Existing intentions and dates stay in place. For a monthly package, choose whether to use its month and year for each entry. Each period runs from the first day through 23:59 on the last day. Choose the mystery and decade and save.",
      "\xD6ffne unter \u201EAnliegen\u201C den Editor unterhalb des Planers. F\xFCge einen Eintrag hinzu oder lade eine Vorlage. Bearbeite Titel und Text, w\xE4hle \u201EUmbr\xFCche vorschlagen\u201C und pr\xFCfe die Vorschau f\xFCr dein Modell. Pakete werden angeh\xE4ngt. Vorhandene Anliegen und Termine bleiben erhalten. Bei Monatspaketen kannst du f\xFCr jedes Anliegen den vorgesehenen Monat samt Jahr \xFCbernehmen. Der Zeitraum reicht vom Monatsersten bis zum letzten Tag um 23:59 Uhr. W\xE4hle noch Geheimnis und Ges\xE4tz und speichere die Zuordnung.",
      "W sekcji Intencje rozwi\u0144 edytor pod harmonogramem. Dodaj wpis lub wczytaj wz\xF3r. Zmie\u0144 tytu\u0142 i opis, zaproponuj podzia\u0142 wierszy i sprawd\u017A podgl\u0105d dla swojego modelu. Pakiety s\u0105 dodawane na ko\u0144cu. Dotychczasowe intencje i daty pozostaj\u0105 bez zmian. Mo\u017Cesz przyj\u0105\u0107 miesi\u0105c i rok ka\u017Cdej intencji z pakietu. Okres trwa od pierwszego dnia do godziny 23:59 ostatniego dnia miesi\u0105ca. Wybierz tajemnic\u0119 i dziesi\u0105tk\u0119, a nast\u0119pnie zapisz.",
      "Dans Intentions, ouvrez l\u2019\xE9diteur sous le planning. Ajoutez une entr\xE9e ou chargez un mod\xE8le. Modifiez le titre et le texte, demandez des sauts de ligne et v\xE9rifiez l\u2019aper\xE7u adapt\xE9 \xE0 votre appareil. Les packs sont ajout\xE9s \xE0 la suite. Vos intentions et dates sont conserv\xE9es. Vous pouvez reprendre le mois et l\u2019ann\xE9e de chaque intention, du premier jour au dernier \xE0 23 h 59. Choisissez le myst\xE8re et la dizaine, puis enregistrez.",
      "En Intenciones, abre el editor bajo el planificador. A\xF1ade una entrada o carga una plantilla. Edita el t\xEDtulo y el texto, solicita saltos de l\xEDnea y comprueba la vista previa de tu modelo. Los paquetes se a\xF1aden al final. Se conservan las intenciones y fechas anteriores. Puedes usar el mes y el a\xF1o de cada intenci\xF3n, desde el primer d\xEDa hasta las 23:59 del \xFAltimo. Elige el misterio y la decena y guarda los cambios.",
      "Em Inten\xE7\xF5es, abra o editor abaixo do plano. Adicione uma entrada ou carregue um modelo. Edite o t\xEDtulo e o texto, pe\xE7a sugest\xF5es de quebras de linha e verifique a pr\xE9-visualiza\xE7\xE3o do dispositivo. Os pacotes s\xE3o adicionados no fim. As inten\xE7\xF5es e datas existentes s\xE3o mantidas. Pode usar o m\xEAs e o ano de cada inten\xE7\xE3o, desde o primeiro dia at\xE9 \xE0s 23:59 do \xFAltimo. Escolha o mist\xE9rio e a dezena e guarde.",
      "In Intentions apri l\u2019editor sotto il calendario. Aggiungi una voce o carica un modello. Modifica titolo e testo, usa Suggest line breaks e verifica l\u2019anteprima del dispositivo. I pacchetti vengono aggiunti in fondo. Le intenzioni e le date esistenti restano invariate. Puoi usare il mese e l\u2019anno di ogni intenzione, dal primo giorno fino alle 23:59 dell\u2019ultimo. Scegli il mistero e la decina e salva.",
      "In Intentions aperi editorem infra calendarium. Adde intentionem vel elige exemplum. Muta titulum et verba, elige Suggest line breaks et inspice imaginem instrumenti. Novae intentiones in fine adduntur. Priores intentiones ac dies servantur. Mensem et annum cuiusque intentionis accipere potes, a primo die mensis usque ad horam 23:59 diei ultimi. Elige mysterium et decadem atque serva."
    ],
    chart: [
      "Menu \u2192 History \u2192 Prayer history. The clock must be running to show the history. Each completed chaplet counts as one. The time axis marks every six hours, weekdays, days 1, 7, 14, 21 and 28, or every other month. Swipe sideways to change periods. The up arrow takes you back.",
      "Men\xFC \u2192 Verlauf \u2192 Gebetsverlauf. F\xFCr den Gebetsverlauf muss die Uhr laufen. Jede vollst\xE4ndig gebetete Krone z\xE4hlt als eins. Die Zeitachse zeigt alle sechs Stunden, die Wochentage, die Monatstage 1, 7, 14, 21 und 28 oder jeden zweiten Monat. Wische seitw\xE4rts zum Bl\xE4ttern. Der Pfeil nach oben f\xFChrt zur\xFCck.",
      "Menu \u2192 Historia \u2192 Historia modlitw. Historia modlitw wymaga dzia\u0142aj\u0105cego zegara. Ka\u017Cda uko\u0144czona koronka liczy si\u0119 jako jedna. O\u015B czasu pokazuje godziny co sze\u015B\u0107 godzin, dni tygodnia, dni miesi\u0105ca 1, 7, 14, 21 i 28 lub co drugi miesi\u0105c. Przesu\u0144 w bok, aby zmieni\u0107 okres. Strza\u0142ka w g\xF3r\u0119 pozwala wr\xF3ci\u0107.",
      "Menu \u2192 Historique \u2192 Pri\xE8res. L\u2019horloge doit fonctionner pour afficher l\u2019historique. Chaque chapelet complet compte pour un. L\u2019axe indique les heures par pas de six, les jours de la semaine, les jours 1, 7, 14, 21 et 28 ou un mois sur deux. Balayez de c\xF4t\xE9 pour changer de p\xE9riode. La fl\xE8che vers le haut permet de revenir.",
      "Men\xFA \u2192 Historial \u2192 Oraciones. El reloj debe estar en marcha para mostrar el historial. Cada coronilla completa cuenta como una. El eje marca las horas de seis en seis, los d\xEDas de la semana, los d\xEDas 1, 7, 14, 21 y 28 o un mes de cada dos. Desliza hacia los lados para cambiar de per\xEDodo. La flecha hacia arriba permite volver.",
      "Menu \u2192 Hist\xF3rico \u2192 Ora\xE7\xF5es. O rel\xF3gio tem de funcionar para mostrar o hist\xF3rico. Cada coroa completa conta como uma. O eixo marca as horas de seis em seis, os dias da semana, os dias 1, 7, 14, 21 e 28 ou os meses alternados. Desliza para os lados para mudar de per\xEDodo. A seta para cima permite voltar.",
      "Menu \u2192 Cronologia \u2192 Preghiere. Per la cronologia deve funzionare l\u2019orologio. Ogni coroncina completa conta come una. L\u2019asse mostra le ore a intervalli di sei, i giorni della settimana, i giorni 1, 7, 14, 21 e 28 o i mesi alterni. Scorri di lato per cambiare periodo. La freccia in alto ti riporta indietro.",
      "Index \u2192 Historia \u2192 Preces. Ad historiam ostendendam horologium currere debet. Quaeque corona perfecta pro una numeratur. In axe temporis notantur quaeque sexta hora, dies hebdomadis, dies mensis 1, 7, 14, 21 et 28 vel menses alterni. Trahe in latus ad tempus mutandum. Sagitta sursum te reducit."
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
      "On phones, choose a category from the gallery dropdown. The number in parentheses shows how many images match your filters. Use the Painted and Graphic checkboxes to show either style or both. Under Saints you can choose between the original portrait of St. Maximilian Kolbe and the Auschwitz memorial image.\n\nSwipe down from the rosary to cycle saved pictures. In the dashboard open Wallpapers, choose a file or preset, preview it and upload. If storage is full, remove an unused picture first.\n\nIn the wallpaper gallery, open Saints or Mysteries and choose a painted or graphic picture. Preview it, upload it and then assign the installed image in Settings under Prayer wallpapers if your firmware supports it.",
      "W\xE4hle auf dem Smartphone die Kategorie im Auswahlmen\xFC der Galerie. Die Zahl in Klammern zeigt, wie viele Bilder zu deinen Filtern passen. Mit den Kontrollk\xE4stchen \u201EMalerisch\u201C und \u201EGrafisch\u201C zeigst du einen Stil oder beide an. Unter \u201EHeilige\u201C findest du neben dem urspr\xFCnglichen Portr\xE4t von Hl. Maximilian Kolbe auch das Gedenkbild \u201EHl. Maximilian Kolbe \xB7 Auschwitz\u201C.\n\nWische auf dem Rosenkranz nach unten, um gespeicherte Bilder durchzuschalten. \xD6ffne im Dashboard \u201EHintergrund\u201C, w\xE4hle eine Datei oder Vorlage, pr\xFCfe die Vorschau und lade das Bild hoch. Bei vollem Speicher l\xF6sche zuerst ein ungenutztes Bild.\n\n\xD6ffne in der Bildergalerie \u201EHeilige\u201C oder \u201EGeheimnisse\u201C und w\xE4hle ein malerisches oder grafisches Bild. Pr\xFCfe die Vorschau und lade es hoch. Unterst\xFCtzt deine Firmware die Zuordnung, w\xE4hle das installierte Bild unter Einstellungen \u2192 Gebetshintergr\xFCnde f\xFCr die gew\xFCnschte Gruppe aus.",
      "Na telefonie wybierz kategori\u0119 z listy rozwijanej w galerii. Liczba w nawiasie wskazuje, ile obraz\xF3w spe\u0142nia wybrane kryteria. Zaznacz \u201EMalarskie\u201D, \u201EGraficzne\u201D lub oba pola. W kategorii \u201E\u015Awi\u0119ci\u201D znajdziesz zar\xF3wno wcze\u015Bniejszy portret \u015Bw. Maksymiliana Kolbego, jak i wizerunek upami\u0119tniaj\u0105cy go w Auschwitz.\n\nPrzesu\u0144 palcem w d\xF3\u0142 na r\xF3\u017Ca\u0144cu, aby zmieni\u0107 t\u0142o. W panelu wybierz tapet\u0119 z pliku lub wzoru, sprawd\u017A podgl\u0105d i wy\u015Blij. Je\u015Bli brakuje miejsca, usu\u0144 niepotrzebny obraz.\n\nW galerii tapet otw\xF3rz \u015Awi\u0119ci lub Tajemnice i wybierz obraz malarski lub graficzny. Sprawd\u017A podgl\u0105d i wy\u015Blij obraz. Je\u015Bli urz\u0105dzenie obs\u0142uguje przypisywanie obraz\xF3w, w ustawieniach otw\xF3rz Tapety modlitw i przypisz tapet\u0119 do grupy.",
      "Sur t\xE9l\xE9phone, choisissez une cat\xE9gorie dans le menu d\xE9roulant de la galerie. Le nombre entre parenth\xE8ses indique combien d\u2019images correspondent aux filtres. Cochez \xAB Peinture \xBB, \xAB Graphique \xBB ou les deux. Dans \xAB Saints \xBB, vous trouverez le portrait original de St Maximilien Kolbe et une image en sa m\xE9moire \xE0 Auschwitz.\n\nGlissez vers le bas sur le rosaire pour changer le fond. Dans le tableau de bord, choisissez un fichier ou un mod\xE8le, v\xE9rifiez l\u2019aper\xE7u et envoyez-le. Si la m\xE9moire est pleine, retirez une image inutilis\xE9e.\n\nDans la galerie de fonds, ouvrez Saints ou Myst\xE8res. Choisissez une peinture ou une illustration, v\xE9rifiez l\u2019aper\xE7u et envoyez-la. Si le micrologiciel le permet, associez-la au groupe dans les r\xE9glages des fonds de pri\xE8re.",
      "En el m\xF3vil, elige una categor\xEDa en el men\xFA desplegable de la galer\xEDa. El n\xFAmero entre par\xE9ntesis indica cu\xE1ntas im\xE1genes coinciden con los filtros. Marca \xABPict\xF3rico\xBB, \xABGr\xE1fico\xBB o ambos. En \xABSantos\xBB encontrar\xE1s el retrato original de S. Maximiliano Kolbe y la imagen en su memoria en Auschwitz.\n\nDesliza hacia abajo en el rosario para cambiar el fondo. Elige un archivo o plantilla en el panel, revisa y sube. Si no queda espacio, borra una imagen que no uses.\n\nEn la galer\xEDa de fondos, abre Santos o Misterios. Elige un estilo, revisa la vista previa y sube la imagen. Si el dispositivo lo permite, as\xEDgnala al grupo en Ajustes de fondos de oraci\xF3n.",
      "No telem\xF3vel, escolhe uma categoria no menu da galeria. O n\xFAmero entre par\xEAnteses indica quantas imagens correspondem aos filtros. Assinala \xABPintura\xBB, \xABGr\xE1fico\xBB ou ambos. Em \xABSantos\xBB encontras o retrato original de S. Maximiliano Kolbe e a imagem em sua mem\xF3ria em Auschwitz.\n\nDeslize para baixo no ros\xE1rio para trocar o fundo. No painel escolha ficheiro ou modelo, confirme a pr\xE9-visualiza\xE7\xE3o e envie. Se faltar espa\xE7o, apague uma imagem sem uso.\n\nNa galeria de fundos, abra Santos ou Mist\xE9rios. Escolha um estilo, verifique a pr\xE9-visualiza\xE7\xE3o e envie a imagem. Se o dispositivo permitir, associe a imagem ao grupo nas defini\xE7\xF5es de fundos de ora\xE7\xE3o.",
      "Sullo smartphone scegli una categoria dal menu a discesa della galleria. Il numero tra parentesi indica quante immagini corrispondono ai filtri. Seleziona \xABPittorico\xBB, \xABGrafico\xBB o entrambi. In \xABSanti\xBB trovi il ritratto originale di S. Massimiliano Kolbe e quello che lo ricorda ad Auschwitz.\n\nScorri in basso sul rosario per cambiare sfondo. Nel pannello scegli un file o modello, verifica l\u2019anteprima e caricalo. Se manca spazio elimina un\u2019immagine inutilizzata.\n\nNella galleria sfondi apri Santi o Misteri. Scegli lo stile, controlla l\u2019anteprima e carica l\u2019immagine. Se il dispositivo lo consente, assegnala al gruppo nelle impostazioni degli sfondi di preghiera.",
      "In telephono mobili ex indice imaginum genus elige. Numerus inter parentheses indicat quot imagines delectui tuo respondeant. Elige \xABPainted\xBB vel \xABGraphic\xBB vel utrumque. In \xABSaints\xBB invenies et pristinam imaginem sancti Maximiliani Kolbe et imaginem in eius memoriam apud Auschwitz.\n\nIn pagina Rosarii deorsum trahe ut imagines mutes. In tabula aperi Fundum, elige fasciculum aut exemplum, inspice et mitte. Si memoria plena est, dele prius imaginem supervacuam.\n\nIn imaginibus elige Sanctos vel Mysteria. Imaginem inspice et mitte. Si instrumentum permittit, imaginem mysteriis in optionibus attribue."
    ],
    searchImages: ["Find a wallpaper", "Motiv suchen", "Wyszukiwanie tapety", "Rechercher un motif", "Buscar una imagen", "Pesquisar uma imagem", "Cercare un\u2019immagine", "Quaerere imaginem"],
    searchImagesHelp: ["Open the dashboard gallery and enter a name. Typing Fatima also finds F\xE1tima. Combine the search with a category and style. Clear the field to see all images matching those filters.", "\xD6ffne im Dashboard die Bildergalerie und gib einen Namen ein. \u201EFatima\u201C findet auch \u201EF\xE1tima\u201C. Du kannst zus\xE4tzlich Kategorie und Stil w\xE4hlen. Leere das Suchfeld, um wieder alle Bilder dieser Auswahl zu sehen.", "Otw\xF3rz galeri\u0119 w panelu i wpisz nazw\u0119. \u201ECzestochowa\u201D znajdzie te\u017C \u201ECz\u0119stochowa\u201D. Mo\u017Cesz te\u017C wybra\u0107 kategori\u0119 i styl. Wyczy\u015B\u0107 pole, aby zn\xF3w zobaczy\u0107 wszystkie obrazy pasuj\u0105ce do filtr\xF3w.", "Ouvrez la galerie du tableau de bord et saisissez un nom. \xAB Fatima \xBB trouve aussi \xAB F\xE1tima \xBB. Ajoutez une cat\xE9gorie et un style si vous le souhaitez. Effacez le texte pour revoir toutes les images correspondant aux filtres.", "Abre la galer\xEDa del panel y escribe un nombre. \xABFatima\xBB tambi\xE9n encuentra \xABF\xE1tima\xBB. Puedes combinar la b\xFAsqueda con la categor\xEDa y el estilo. Borra el texto para ver todas las im\xE1genes de esos filtros.", "Abra a galeria do painel e escreva um nome. \xABFatima\xBB tamb\xE9m encontra \xABF\xE1tima\xBB. Pode filtrar por categoria e estilo. Limpe a pesquisa para ver todas as imagens que correspondem aos filtros.", "Apri la galleria nel pannello e digita un nome. \xABFatima\xBB trova anche \xABF\xE1tima\xBB. Puoi filtrare per categoria e stile. Cancella il testo per rivedere tutte le immagini che corrispondono ai filtri.", "Aperi pinacothecam in tabula et scribe nomen. Si scribis \xABFatima\xBB, invenies etiam \xABF\xE1tima\xBB. Elige quoque genus et modum picturae. Dele nomen ut omnes imagines generis et modi electi videas."],
    wallFiles: [
      "Previews and free slots match your screen shape, whether round, portrait or landscape. The arrow marks an unknown image. Select a thumbnail to open its picture dialog. The file list opens only when you expand Details. You can show the picture on the rosary, delete it or rename it in the file list. Download is only available when the gallery cannot provide a preview. The last picture cannot be deleted. After a successful wallpaper upload, the rosary restarts. Wait for it to start up, then reconnect to the dashboard. In the web galleries, the link by the preview opens the Vatican article in a new tab. The code indicates its language. Some articles cover several people.",
      "Vorschaubilder und freie Pl\xE4tze haben die Form deines Displays, also rund, hochkant oder quer. Ein Pfeil markiert ein unbekanntes Bild. Tippe auf ein Vorschaubild, um den Bilddialog zu \xF6ffnen. Die Dateiliste \xF6ffnet sich erst, wenn du \u201EDetails\u201C aufklappst. Du kannst das Bild auf dem Rosenkranz anzeigen, l\xF6schen oder in der Dateiliste umbenennen. \u201EHerunterladen\u201C erscheint nur, wenn keine Galerievorschau verf\xFCgbar ist. Das letzte Bild l\xE4sst sich nicht l\xF6schen. Nach dem Hochladen des Hintergrundbilds startet der Rosenkranz neu. Warte, bis er wieder eingeschaltet ist, und verbinde ihn erneut mit dem Dashboard. In den Web-Galerien \xF6ffnet der Link an der Vorschau den Vatikan-Beitrag in einem neuen Tab. Das K\xFCrzel zeigt die Sprache an. Manche Beitr\xE4ge stellen mehrere Menschen vor.",
      "Miniatury i wolne miejsca maj\u0105 kszta\u0142t ekranu r\xF3\u017Ca\u0144ca. Mog\u0105 by\u0107 okr\u0105g\u0142e, pionowe lub poziome. Strza\u0142ka oznacza nieznany obraz. Dotknij miniatury, aby otworzy\u0107 okno obrazu. Lista plik\xF3w pojawi si\u0119 dopiero po rozwini\u0119ciu sekcji \u201ESzczeg\xF3\u0142y\u201D. Mo\u017Cesz wy\u015Bwietli\u0107 obraz na r\xF3\u017Ca\u0144cu, usun\u0105\u0107 go lub zmieni\u0107 jego nazw\u0119 na li\u015Bcie plik\xF3w. Pobieranie jest dost\u0119pne tylko wtedy, gdy brakuje podgl\u0105du z galerii. Ostatniego obrazu nie mo\u017Cna usun\u0105\u0107. Po przes\u0142aniu tapety r\xF3\u017Caniec uruchomi si\u0119 ponownie. Poczekaj na zako\u0144czenie uruchamiania i po\u0142\u0105cz si\u0119 ponownie z panelem. W galeriach internetowych link przy podgl\u0105dzie otwiera tekst watyka\u0144ski w nowej karcie. Skr\xF3t wskazuje j\u0119zyk. Niekt\xF3re teksty dotycz\u0105 kilku os\xF3b.",
      "Les vignettes et les emplacements libres reprennent la forme de votre \xE9cran, rond, vertical ou horizontal. La fl\xE8che signale une image inconnue. Touchez une vignette pour ouvrir la fen\xEAtre de l\u2019image. La liste des fichiers s\u2019affiche uniquement si vous ouvrez \xAB D\xE9tails \xBB. Vous pouvez afficher l\u2019image sur le chapelet, la supprimer ou la renommer dans la liste des fichiers. Le t\xE9l\xE9chargement est propos\xE9 uniquement si la galerie ne fournit aucun aper\xE7u. La derni\xE8re image ne peut pas \xEAtre supprim\xE9e. Apr\xE8s le transfert du fond d\u2019\xE9cran, le chapelet red\xE9marre. Attendez la fin du red\xE9marrage, puis reconnectez-le au tableau de bord. Dans les galeries web, le lien pr\xE8s de l\u2019aper\xE7u ouvre l\u2019article du Vatican dans un nouvel onglet. Le code indique la langue. Certains articles pr\xE9sentent plusieurs personnes.",
      "Las miniaturas y los espacios libres tienen la forma de la pantalla de tu rosario, redonda, vertical u horizontal. Una flecha identifica una imagen desconocida. Pulsa una miniatura para abrir el di\xE1logo de la imagen. La lista de archivos solo se abre al desplegar \xABDetalles\xBB. Puedes mostrar la imagen en el rosario, eliminarla o cambiarle el nombre en la lista de archivos. Solo se ofrece la descarga si no hay una vista previa de la galer\xEDa. No se puede eliminar la \xFAltima imagen. Al terminar de subir el fondo, el rosario se reinicia. Espera a que se encienda y vuelve a conectarlo al panel. En las galer\xEDas web, el enlace junto a la vista previa abre el art\xEDculo del Vaticano en otra pesta\xF1a. El c\xF3digo indica el idioma. Algunos art\xEDculos presentan a varias personas.",
      "As miniaturas e os espa\xE7os livres seguem o formato do ecr\xE3 do teu ros\xE1rio, redondo, vertical ou horizontal. A seta indica uma imagem desconhecida. Toca numa miniatura para abrir a janela da imagem. A lista de ficheiros s\xF3 aparece ao expandir \xABDetalhes\xBB. Podes mostrar a imagem no ros\xE1rio, apag\xE1-la ou mudar-lhe o nome na lista de ficheiros. A transfer\xEAncia s\xF3 est\xE1 dispon\xEDvel quando n\xE3o h\xE1 pr\xE9-visualiza\xE7\xE3o na galeria. N\xE3o \xE9 poss\xEDvel apagar a \xFAltima imagem. Ap\xF3s o envio do fundo, o ros\xE1rio reinicia. Aguarde o fim do rein\xEDcio e volte a lig\xE1-lo ao painel. Nas galerias web, o link junto \xE0 pr\xE9-visualiza\xE7\xE3o abre o artigo do Vaticano noutro separador. A sigla indica o idioma. Alguns artigos apresentam v\xE1rias pessoas.",
      "Le anteprime e gli spazi liberi hanno la forma dello schermo del rosario, rotondo, verticale o orizzontale. La freccia indica un\u2019immagine sconosciuta. Tocca una miniatura per aprire la finestra dell\u2019immagine. L\u2019elenco dei file si apre solo espandendo \xABDetails\xBB. Puoi mostrare l\u2019immagine sul rosario, eliminarla o rinominarla nell\u2019elenco dei file. Il download \xE8 disponibile solo se manca l\u2019anteprima della galleria. Non puoi eliminare l\u2019ultima immagine. Dopo il caricamento dello sfondo il rosario si riavvia. Attendi che si riaccenda e ricollegalo alla dashboard. Nelle gallerie web, il link accanto all\u2019anteprima apre l\u2019articolo del Vaticano in una nuova scheda. La sigla indica la lingua. Alcuni articoli presentano pi\xF9 persone.",
      "Imagines parvae et loca vacua formam ostensionis Rosarii tui referunt, rotundam, erectam vel transversam. Sagitta imaginem ignotam indicat. Tange imaginem parvam ut fenestram imaginis aperias. Index fasciculorum apparet tantum si \xABDetails\xBB aperis. Imaginem in Rosario ostendere, delere vel in indice nominare potes. Detrahi potest tantum si in collectione inspici non potest. Ultima imago deleri non potest. Imagine transmissa Rosarium denuo incipit. Exspecta et Rosarium cum tabula iterum coniunge. In imaginum collectionibus interretialibus nexus iuxta imaginem paginam Vaticanam in nova scheda aperit. Litterae linguam indicant. Quaedam paginae de pluribus personis agunt."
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
    speech: [
      "Voice",
      "Stimme",
      "G\u0142os",
      "Voix",
      "Voz",
      "Voz",
      "Voce",
      "Vox"
    ],
    auto: [
      "Auto play",
      "Autowiedergabe",
      "Autodtwarzanie",
      "Lecture auto",
      "Autoreproducci\xF3n",
      "Reprodu\xE7\xE3o auto",
      "Riproduzione automatica",
      "Auto-recitatio"
    ],
    voiceHelp: [
      "Speech requires a voice package. Swipe up from the mystery number, turn speech on and adjust the volume.",
      "F\xFCr die Sprachausgabe brauchst du ein installiertes Stimmpaket. Wische von der Nummer des Geheimnisses nach oben, schalte die Stimme ein und stelle die Lautst\xE4rke ein.",
      "Do odtwarzania modlitw potrzebny jest zainstalowany pakiet g\u0142osowy. Na ekranie numeru tajemnicy przesu\u0144 palcem w g\xF3r\u0119, w\u0142\u0105cz g\u0142os i ustaw g\u0142o\u015Bno\u015B\u0107.",
      "Une voix doit \xEAtre install\xE9e pour \xE9couter les pri\xE8res. Depuis le num\xE9ro du myst\xE8re, balayez vers le haut, activez la voix et r\xE9glez le volume.",
      "Para escuchar las oraciones necesitas una voz instalada. Desliza hacia arriba desde el n\xFAmero del misterio, activa la voz y ajusta el volumen.",
      "Para ouvir as ora\xE7\xF5es, precisa de uma voz instalada. Deslize para cima a partir do n\xFAmero do mist\xE9rio, ative a voz e ajuste o volume.",
      "Per ascoltare le preghiere occorre una voce installata. Scorri verso l\u2019alto dal numero del mistero, attiva la voce e regola il volume.",
      "Ut preces audias, vox iam instituta sit oportet. A numero mysterii sursum trahe, vocem activa et sonum tempera."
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
    live: [
      "Live view in Overview",
      "Live-Ansicht in der \xDCbersicht",
      "Podgl\u0105d na \u017Cywo w przegl\u0105dzie",
      "Vue en direct dans l\u2019aper\xE7u",
      "Vista en directo en el resumen",
      "Vista em direto na vis\xE3o geral",
      "Vista dal vivo nella panoramica",
      "Conspectus rosarii coniuncti"
    ],
    startDashboard: [
      "Open the dashboard",
      "Dashboard \xF6ffnen",
      "Otw\xF3rz panel",
      "Ouvrir le tableau de bord",
      "Abrir el panel",
      "Abrir o painel",
      "Aprire la dashboard",
      "Tabulam aperire"
    ],
    mobileBrowser: [
      "Mobile browsers",
      "Browser auf dem Smartphone",
      "Przegl\u0105darki mobilne",
      "Navigateurs mobiles",
      "Navegadores m\xF3viles",
      "Navegadores m\xF3veis",
      "Browser per smartphone",
      "Navigatra mobilia"
    ],
    browserHelp: [
      "Samsung Internet also offers Chrome if pairing fails even when Connect is available. If the browser cannot connect using Web Bluetooth, tap Open in Chrome on Android or Open in Bluefy on iPhone or iPad. You decide whether to switch. Use the store link to install the browser or copy the link and open it in a compatible browser.",
      "In Samsung Internet kannst du auch dann zu Chrome wechseln, wenn \u201EVerbinden\u201C angezeigt wird und die Kopplung scheitert. Fehlt Web Bluetooth, tippe auf Android auf \u201EIn Chrome \xF6ffnen\u201C, auf dem iPhone oder iPad auf \u201EIn Bluefy \xF6ffnen\u201C. Erst dann \xF6ffnet sich der andere Browser. \xDCber den Store-Link kannst du ihn installieren. Ohne passenden Store oder bei blockiertem Wechsel kopierst du den Link und \xF6ffnest ihn in einem kompatiblen Browser.",
      "W Samsung Internet mo\u017Cesz przej\u015B\u0107 do Chrome tak\u017Ce wtedy, gdy przycisk po\u0142\u0105czenia jest widoczny, ale parowanie si\u0119 nie udaje. Je\u015Bli brakuje Web Bluetooth, wybierz Chrome na Androidzie lub Bluefy na iPhonie i iPadzie. Zmiana nast\u0105pi dopiero po dotkni\u0119ciu przycisku. Zainstaluj przegl\u0105dark\u0119 przez link do sklepu lub skopiuj link i otw\xF3rz go w zgodnej przegl\u0105darce.",
      "Avec Samsung Internet, vous pouvez passer \xE0 Chrome m\xEAme si le bouton de connexion appara\xEEt et que le jumelage \xE9choue. Si Web Bluetooth est indisponible, choisissez Chrome sur Android ou Bluefy sur iPhone et iPad. Le changement n\xE9cessite votre accord. Utilisez le lien vers la boutique pour installer le navigateur ou copiez le lien du tableau de bord dans un navigateur compatible.",
      "En Samsung Internet puedes abrir Chrome aunque veas el bot\xF3n de conexi\xF3n y falle el emparejamiento. Si falta Web Bluetooth, toca Abrir en Chrome en Android o Abrir en Bluefy en iPhone o iPad. T\xFA decides si cambias. Usa el enlace a la tienda para instalar el navegador o copia el enlace del panel y \xE1brelo en un navegador compatible.",
      "No Samsung Internet podes abrir o Chrome mesmo quando o bot\xE3o de liga\xE7\xE3o aparece e o emparelhamento falha. Se o Web Bluetooth n\xE3o estiver dispon\xEDvel, abra o Chrome no Android ou o Bluefy no iPhone ou iPad. A mudan\xE7a requer um toque. Use a liga\xE7\xE3o da loja para instalar o navegador ou copie a liga\xE7\xE3o e abra-a num navegador compat\xEDvel.",
      "Con Samsung Internet puoi passare a Chrome anche se il pulsante di connessione \xE8 visibile ma l\u2019abbinamento non riesce. Se Web Bluetooth non \xE8 disponibile, scegli Chrome su Android o Bluefy su iPhone e iPad. Il cambio avviene solo dopo il tuo tocco. Usa il link allo store per installare il browser oppure copia il link e aprilo in un browser compatibile.",
      "In Samsung Internet, si coniunctio deficit, Chrome eligere potes etiam cum bulla coniungendi apparet. Si Web Bluetooth deest, elige Chrome in Android aut Bluefy in iPhone vel iPad. Navigatrum mutatur tantum si consentis. Utere nexu tabernae aut nexum tabulae exscribe et in navigatro idoneo aperi."
    ],
    startDashboardHelp: [
      "Turn on your Rosary. Choose Bluetooth or, from firmware 2.03 on supported models, USB in a desktop browser with Web Serial. C3 uses Bluetooth. Select your device or port and allow the connection on the Rosary. A thin line along the bottom of the dashboard header shows transfer progress.\n\nAfter an interrupted Bluetooth update the rosary displays a notice on restart. The app and dashboard also show it when you reconnect. The current firmware remains intact until the new version is fully received and verified. Try the update again. Before connecting, check the last dashboard deployment in local time below the links at the bottom.\n\nIf the Rosary is missing from the Bluetooth list, disconnect any USB session in the Dashboard and disconnect Companion. The cable can stay plugged in. The approval prompt appears after you select the Rosary.",
      "Schalte den Rosary ein. W\xE4hle Bluetooth oder ab Firmware 2.03 auf unterst\xFCtzten Ger\xE4ten USB in einem Desktopbrowser mit Web Serial. Der C3 nutzt Bluetooth. W\xE4hle Ger\xE4t oder Anschluss aus und erlaube die Verbindung am Rosary. Eine schmale Linie an der Unterkante der Kopfzeile zeigt den Fortschritt der \xDCbertragung.\n\nNach einem abgebrochenen Bluetooth-Update zeigt der Rosenkranz beim Neustart einen Hinweis. Beim erneuten Verbinden erscheint er auch in der App und im Dashboard. Die bisherige Firmware bleibt intakt, bis die neue vollst\xE4ndig \xFCbertragen und gepr\xFCft wurde. Versuche das Update erneut. Unter den Links am unteren Rand siehst du schon vor dem Verbinden, wann das Dashboard zuletzt ver\xF6ffentlicht wurde. Die Uhrzeit ist deine Ortszeit.\n\nFehlt der Rosary in der Bluetooth-Liste, trenne die USB-Sitzung im Dashboard und die Verbindung in der Companion-App. Das Kabel kann eingesteckt bleiben. Die Freigabe erscheint erst nach der Ger\xE4teauswahl.",
      "W\u0142\u0105cz r\xF3\u017Caniec. Wybierz Bluetooth lub, od wersji 2.03 na obs\u0142ugiwanych modelach, USB w przegl\u0105darce z Web Serial na komputerze. C3 korzysta z Bluetooth. Wybierz urz\u0105dzenie lub port i zezw\xF3l na po\u0142\u0105czenie na r\xF3\u017Ca\u0144cu. Cienka linia przy dolnej kraw\u0119dzi nag\u0142\xF3wka panelu pokazuje post\u0119p przesy\u0142ania.\n\nPo przerwaniu aktualizacji przez Bluetooth r\xF3\u017Caniec wy\u015Bwietla komunikat przy ponownym uruchomieniu. Po po\u0142\u0105czeniu zobaczysz go te\u017C w aplikacji i panelu. Dotychczasowa wersja pozostaje nienaruszona do czasu przes\u0142ania i sprawdzenia ca\u0142ej nowej wersji. Pon\xF3w aktualizacj\u0119. Przed po\u0142\u0105czeniem pod linkami na dole zobaczysz dat\u0119 i godzin\u0119 ostatniej publikacji panelu w czasie lokalnym.\n\nJe\u015Bli r\xF3\u017Ca\u0144ca nie ma na li\u015Bcie Bluetooth, zako\u0144cz sesj\u0119 USB w panelu i roz\u0142\u0105cz aplikacj\u0119 Companion. Kabel mo\u017Ce pozosta\u0107 pod\u0142\u0105czony. Pro\u015Bba o zgod\u0119 pojawi si\u0119 po wybraniu urz\u0105dzenia.",
      "Allumez le chapelet. Choisissez Bluetooth ou, d\xE8s la version 2.03 sur les mod\xE8les compatibles, USB dans un navigateur avec Web Serial sur ordinateur. Le C3 utilise Bluetooth. S\xE9lectionnez l\u2019appareil ou le port et autorisez la connexion sur le chapelet. Une fine ligne au bas de l\u2019en-t\xEAte du tableau de bord indique la progression du transfert.\n\nApr\xE8s une mise \xE0 jour Bluetooth interrompue, le chapelet affiche un message au red\xE9marrage. Il appara\xEEt aussi dans l\u2019application et le tableau de bord \xE0 la reconnexion. La version actuelle reste intacte jusqu\u2019\xE0 la r\xE9ception et \xE0 la v\xE9rification de toute la nouvelle version. Relance la mise \xE0 jour. Avant la connexion, la date et l\u2019heure locales de la derni\xE8re publication du tableau de bord figurent sous les liens en bas de page.\n\nSi le chapelet manque dans la liste Bluetooth, fermez la session USB du tableau de bord et d\xE9connectez Companion. Le c\xE2ble peut rester branch\xE9. La demande appara\xEEt apr\xE8s la s\xE9lection du chapelet.",
      "Enciende el rosario. Elige Bluetooth o, desde la versi\xF3n 2.03 en modelos compatibles, USB en el ordenador con Web Serial. El C3 usa Bluetooth. Elige el dispositivo o puerto y autoriza la conexi\xF3n en el rosario. Una l\xEDnea fina en el borde inferior de la cabecera del panel indica el progreso de la transferencia.\n\nSi se interrumpe una actualizaci\xF3n por Bluetooth, el rosario muestra un aviso al reiniciarse. Tambi\xE9n aparece en la aplicaci\xF3n y en el panel al volver a conectarte. La versi\xF3n actual sigue intacta hasta recibir y verificar la nueva por completo. Repite la actualizaci\xF3n. Antes de conectar, bajo los enlaces al pie de la p\xE1gina ver\xE1s la fecha y la hora local de la \xFAltima publicaci\xF3n del panel.\n\nSi el rosario no aparece en la lista Bluetooth, cierra la sesi\xF3n USB del panel y desconecta Companion. El cable puede seguir enchufado. La solicitud de permiso aparece al elegir el dispositivo.",
      "Ligue o ros\xE1rio. Escolha Bluetooth ou, desde a vers\xE3o 2.03 nos modelos compat\xEDveis, USB no computador com Web Serial. O C3 usa Bluetooth. Escolha o dispositivo ou porta e autorize a liga\xE7\xE3o no ros\xE1rio. Uma linha fina na margem inferior do cabe\xE7alho do painel indica o progresso da transfer\xEAncia.\n\nSe a atualiza\xE7\xE3o por Bluetooth for interrompida, o ter\xE7o apresenta um aviso ao reiniciar. A aplica\xE7\xE3o e o painel tamb\xE9m o mostram quando voltares a ligar. A vers\xE3o atual permanece intacta at\xE9 a nova ser recebida e verificada na \xEDntegra. Repete a atualiza\xE7\xE3o. Antes de ligar, v\xEA a data e a hora local da \xFAltima publica\xE7\xE3o do painel sob as liga\xE7\xF5es no rodap\xE9.\n\nSe o ros\xE1rio n\xE3o aparecer na lista Bluetooth, feche a sess\xE3o USB no painel e desligue a liga\xE7\xE3o \xE0 aplica\xE7\xE3o Companion. O cabo pode ficar ligado. O pedido aparece depois de selecionar o dispositivo.",
      "Accendi il rosario. Scegli Bluetooth o, dalla versione 2.03 sui modelli compatibili, USB sul computer con Web Serial. Il C3 usa Bluetooth. Scegli il dispositivo o la porta e autorizza la connessione sul rosario. Una linea sottile lungo il bordo inferiore dell\u2019intestazione mostra lo stato del trasferimento.\n\nDopo un aggiornamento Bluetooth interrotto, il rosario mostra un avviso al riavvio. Lo vedrai anche nell\u2019app e nel pannello alla riconnessione. La versione attuale rimane intatta fino alla ricezione e verifica completa della nuova. Riprova l\u2019aggiornamento. Prima della connessione, sotto i link in fondo alla pagina trovi la data e l\u2019ora locale dell\u2019ultima pubblicazione del pannello.\n\nSe il rosario non compare nell\u2019elenco Bluetooth, chiudi la sessione USB del pannello e disconnetti Companion. Puoi lasciare il cavo collegato. La richiesta appare dopo la scelta del dispositivo.",
      "Accende Rosarium. Elige Bluetooth vel, a versione 2.03 in instrumentis aptis, USB in computatro cum Web Serial. C3 utitur Bluetooth. Elige instrumentum vel portum et permitte nexum in Rosario. Linea tenuis in imo margine capitis tabulae progressum transmissionis ostendit.\n\nSi renovatio per Bluetooth interrumpitur, rosarium monitionem ostendit cum iterum incipit. Eadem monitio in applicatione et in tabula apparet cum iterum coniungis. Versio prior integra manet donec nova tota recepta et probata est. Iterum conare. Ante coniunctionem sub nexibus in imo paginae diei et horae localis indicium ultimae editionis tabulae vides.\n\nSi Rosarium in indice Bluetooth deest, nexum USB in tabula moderationis et nexum Companion solve. Funis coniunctus manere potest. Postquam Rosarium elegisti, licentia petitur."
    ],
    syncTitle: [
      "Wait for the data",
      "Daten einlesen",
      "Pobieranie danych",
      "Lecture des donn\xE9es",
      "Lectura de datos",
      "Leitura dos dados",
      "Lettura dei dati",
      "Data legere"
    ],
    syncHelp: [
      "The percentage below the bar shows overall progress. The status identifies the current step, from settings and statistics to wallpapers, intentions and history. The dashboard opens after a successful transfer. If it stops, reconnect. Disconnect returns to the start screen.\n\nWith compatible firmware, approve Bluetooth on the device and open Wi-Fi updates in Overview. Download firmware or a language first, join the displayed network and allow local access. Keep Bluetooth on. You can also choose Wi-Fi when sending a voice, sounds or intention records.",
      "Unter dem Balken siehst du den Gesamtfortschritt in Prozent und welche Daten gerade gelesen werden. Auf Einstellungen und Statistik folgen die Liste der Hintergr\xFCnde, die Anliegen und der Gebetsverlauf. Erst nach erfolgreicher \xDCbertragung \xF6ffnet sich das Dashboard. Bei einem Fehler klicke erneut auf \u201EVerbinden\u201C. Mit \u201ETrennen\u201C kehrst du zum Startbildschirm zur\xFCck.\n\nBei passender Firmware best\xE4tige Bluetooth am Ger\xE4t und \xF6ffne in der \xDCbersicht \u201EWLAN-Updates\u201C. Lade Firmware oder Sprache, verbinde dich mit dem angezeigten Netz und erlaube den lokalen Netzwerkzugriff. Lass Bluetooth an. Auch beim Senden von Stimme, T\xF6nen und Anliegen kannst du WLAN w\xE4hlen.",
      "Pod paskiem wida\u0107 procent ca\u0142ego transferu oraz aktualny etap. Panel odczytuje ustawienia, statystyki, list\u0119 tapet, intencje i histori\u0119. Otworzy si\u0119 po udanym przes\u0142aniu danych. W razie b\u0142\u0119du po\u0142\u0105cz ponownie. Przycisk \u201ERoz\u0142\u0105cz\u201D przywraca ekran startowy.\n\nPrzy zgodnym oprogramowaniu zatwierd\u017A Bluetooth na urz\u0105dzeniu i otw\xF3rz Aktualizacje Wi-Fi w przegl\u0105dzie. Pobierz oprogramowanie lub j\u0119zyk, po\u0142\u0105cz si\u0119 z wy\u015Bwietlon\u0105 sieci\u0105 i zezw\xF3l na dost\u0119p lokalny. Pozostaw Bluetooth w\u0142\u0105czony. Wi-Fi dzia\u0142a tak\u017Ce przy przesy\u0142aniu g\u0142osu, d\u017Awi\u0119k\xF3w i intencji.",
      "Sous la barre figurent le pourcentage global et les donn\xE9es en cours de lecture. Le tableau de bord lit les r\xE9glages, les statistiques, la liste des fonds, les intentions et l\u2019historique. Il s\u2019ouvre une fois le transfert r\xE9ussi. En cas d\u2019erreur, reconnectez-vous. La d\xE9connexion ram\xE8ne \xE0 l\u2019accueil.\n\nSi le micrologiciel le permet, autorisez le Bluetooth sur l\u2019appareil et ouvrez Mises \xE0 jour Wi-Fi dans la vue d\u2019ensemble. T\xE9l\xE9chargez le micrologiciel ou la langue, rejoignez le r\xE9seau indiqu\xE9 et autorisez l\u2019acc\xE8s local. Gardez le Bluetooth activ\xE9. Le Wi-Fi est aussi propos\xE9 pour la voix, les sons et les intentions.",
      "Bajo la barra aparecen el porcentaje total y el paso actual. Se leen los ajustes, las estad\xEDsticas, la lista de fondos, las intenciones y el historial. El panel se abre al completar la transferencia. Si falla, vuelve a conectar. Al desconectar, vuelves al inicio.\n\nCon firmware compatible, aprueba Bluetooth en el dispositivo y abre Actualizaciones por Wi-Fi en el resumen. Descarga el firmware o idioma, con\xE9ctate a la red indicada y permite el acceso local. Mant\xE9n Bluetooth activo. Tambi\xE9n puedes enviar la voz, los tonos y las intenciones por Wi-Fi.",
      "A barra indica o progresso total. Por baixo v\xEA a percentagem e a etapa atual. O painel l\xEA as defini\xE7\xF5es, as estat\xEDsticas, a lista de fundos, as inten\xE7\xF5es e o hist\xF3rico. Abre ap\xF3s a transfer\xEAncia. Em caso de erro, volte a ligar. Ao desligar, regressa ao in\xEDcio.\n\nCom firmware compat\xEDvel, autorize o Bluetooth no dispositivo e abra Atualiza\xE7\xF5es por Wi-Fi na vis\xE3o geral. Descarregue o firmware ou o idioma, ligue-se \xE0 rede indicada e permita o acesso local. Mantenha o Bluetooth ligado. Pode enviar voz, sons e inten\xE7\xF5es por Wi-Fi.",
      "Sotto la barra vedi la percentuale complessiva e la fase in corso. La dashboard legge impostazioni, statistiche, elenco degli sfondi, intenzioni e cronologia. Si apre al termine del trasferimento. In caso di errore, riconnettiti. Disconnettiti per tornare alla schermata iniziale.\n\nCon firmware compatibile, autorizza il Bluetooth sul dispositivo e apri Wi-Fi updates nella panoramica. Scarica firmware o lingua, collegati alla rete indicata e consenti l\u2019accesso locale. Mantieni attivo il Bluetooth. Puoi usare il Wi-Fi anche per voce, suoni e intenzioni.",
      "Sub linea vides quot partes centesimae iam transmissae sint et quae data legantur. Tabula legit optiones, numeros, indicem imaginum, intentiones et historiam. Omnibus datis acceptis, tabula aperitur. Si quid deficit, iterum coniunge. Nexu soluto ad initium redis.\n\nSi programma id permittit, confirma Bluetooth in rosario et aperi \xABWi-Fi updates\xBB. Deprome programma aut linguam, elige rete indicatum et permitte aditum localem. Bluetooth activum serva. Per Wi-Fi etiam vocem, sonos et intentiones mittere potes."
    ],
    liveHelp: [
      "Overview shows your model, the active bead and the mystery. Press the rosary button to follow the next bead. Recognized gallery images appear in the preview. Personal or unknown images have a neutral background. The preview disappears when you disconnect.\n\nAfter Bluetooth approval, supported devices running firmware 2.19 or later can also be managed over Wi-Fi. In Overview, select \u201CManage over Wi-Fi\u201D. Join rosary-\u2026 (with firmware 2.19 \xB7 rosary-update-\u2026) without a password and confirm in the dashboard. Keep Bluetooth on and allow local network access. Manage settings, intentions, history and files. Disconnect ends both connections.\n\nFor Wi-Fi updates, download firmware or a language before switching networks. The rosary network has no internet. If it expires, select \u201CRestart Wi-Fi\u201D and rejoin. With older firmware use the displayed password for rosary-app-\u2026. The PIN belongs to File Manager.",
      "In der \xDCbersicht siehst du dein Modell, die aktive Perle und das Geheimnis. Dr\xFCcke die Taste am Rosenkranz und beobachte den Wechsel zur n\xE4chsten Perle. Die Vorschau zeigt erkannte Galeriebilder. Bei eigenen oder unbekannten Bildern bleibt der Hintergrund neutral. Beim Trennen verschwindet die Vorschau.\n\nNach der Bluetooth-Freigabe kannst du den Rosary ab Firmware 2.19 auf unterst\xFCtzten Modellen auch \xFCber WLAN verwalten. W\xE4hle in der \xDCbersicht \u201E\xDCber WLAN verwalten\u201C. Verbinde den Computer ohne Passwort mit rosary-\u2026 (mit Firmware 2.19 \xB7 rosary-update-\u2026) und best\xE4tige im Dashboard. Lass Bluetooth eingeschaltet und erlaube den lokalen Netzwerkzugriff. So kannst du Einstellungen, Anliegen, Verlauf und Dateien verwalten. \u201ETrennen\u201C beendet beide Verbindungen.\n\nF\xFCr \u201EWLAN-Updates\u201C lade Firmware oder Sprache vor dem Netzwechsel. Das Netz des Rosarys hat keinen Internetzugang. Wenn es abl\xE4uft, w\xE4hle \u201EWLAN neu starten\u201C und verbinde dich erneut. Bei \xE4lterer Firmware nutze f\xFCr rosary-app-\u2026 das angezeigte Passwort. Die PIN geh\xF6rt zum Dateimanager.",
      "W przegl\u0105dzie zobaczysz sw\xF3j model, aktywny paciorek i tajemnic\u0119. Naci\u015Bnij przycisk r\xF3\u017Ca\u0144ca, aby zobaczy\u0107 przej\u015Bcie do nast\u0119pnego paciorka. Podgl\u0105d pokazuje rozpoznane tapety z galerii. W\u0142asne lub nieznane zdj\u0119cia zast\u0119puje neutralne t\u0142o. Po roz\u0142\u0105czeniu podgl\u0105d znika.\n\nPo zatwierdzeniu po\u0142\u0105czenia Bluetooth na obs\u0142ugiwanych modelach z oprogramowaniem od 2.19 mo\u017Cesz zarz\u0105dza\u0107 r\xF3\u017Ca\u0144cem przez Wi-Fi. W przegl\u0105dzie wybierz \u201EZarz\u0105dzaj przez Wi-Fi\u201D. Po\u0142\u0105cz komputer z rosary-\u2026 (w wersji 2.19 \xB7 rosary-update-\u2026) bez has\u0142a i potwierd\u017A w panelu. Pozostaw Bluetooth w\u0142\u0105czony i zezw\xF3l na dost\u0119p do sieci lokalnej. Mo\u017Cesz zarz\u0105dza\u0107 ustawieniami, intencjami, histori\u0105 i plikami. \u201ERoz\u0142\u0105cz\u201D ko\u0144czy oba po\u0142\u0105czenia.\n\nPrzed zmian\u0105 sieci pobierz oprogramowanie lub j\u0119zyk w \u201EAktualizacjach Wi-Fi\u201D. Sie\u0107 r\xF3\u017Ca\u0144ca nie ma dost\u0119pu do internetu. Kiedy wyga\u015Bnie, wybierz \u201EUruchom Wi-Fi ponownie\u201D i po\u0142\u0105cz si\u0119 jeszcze raz. Starsze wersje wymagaj\u0105 wy\u015Bwietlonego has\u0142a do rosary-app-\u2026. PIN s\u0142u\u017Cy do obs\u0142ugi mened\u017Cera plik\xF3w.",
      "L\u2019aper\xE7u affiche votre mod\xE8le, le grain actif et le myst\xE8re. Appuyez sur le bouton du rosaire pour suivre le passage au grain suivant. L\u2019aper\xE7u affiche les images reconnues de la galerie. Le fond reste neutre pour les images personnelles ou inconnues. L\u2019aper\xE7u dispara\xEEt \xE0 la d\xE9connexion.\n\nApr\xE8s autorisation Bluetooth, vous pouvez aussi g\xE9rer le chapelet en Wi-Fi sur les mod\xE8les compatibles \xE0 partir du micrologiciel 2.19. Dans la vue d\u2019ensemble, choisissez \xAB G\xE9rer en Wi-Fi \xBB. Rejoignez rosary-\u2026 (avec la version 2.19 \xB7 rosary-update-\u2026) sans mot de passe et confirmez dans le tableau de bord. Gardez le Bluetooth activ\xE9 et autorisez le r\xE9seau local pour g\xE9rer les r\xE9glages, intentions, historiques et fichiers. La d\xE9connexion ferme les deux liaisons.\n\nDans \xAB Mises \xE0 jour Wi-Fi \xBB, t\xE9l\xE9chargez le micrologiciel ou la langue avant de changer de r\xE9seau. Le chapelet ne donne pas acc\xE8s \xE0 internet. Si le r\xE9seau expire, choisissez \xAB Relancer le Wi-Fi \xBB et reconnectez-vous. Une ancienne version demande le mot de passe affich\xE9 pour rosary-app-\u2026. Le PIN sert au gestionnaire de fichiers.",
      "El resumen muestra tu modelo, la cuenta activa y el misterio. Pulsa el bot\xF3n del rosario para ver el paso a la cuenta siguiente. La vista muestra las im\xE1genes reconocidas de la galer\xEDa. Para fotos personales o desconocidas, el fondo es neutro. La vista desaparece al desconectar.\n\nTras autorizar Bluetooth, puedes gestionar el rosario por Wi-Fi en modelos compatibles a partir del firmware 2.19. En el resumen, elige \xABGestionar por Wi-Fi\xBB. Conecta el ordenador a rosary-\u2026 (con firmware 2.19 \xB7 rosary-update-\u2026) sin contrase\xF1a y confirma en el panel. Mant\xE9n Bluetooth activo y permite el acceso a la red local para gestionar ajustes, intenciones, historial y archivos. Al desconectar se cierran ambas conexiones.\n\nEn \xABActualizaciones por Wi-Fi\xBB, descarga el firmware o idioma antes de cambiar de red. La red del rosario no tiene internet. Si caduca, elige \xABReiniciar Wi-Fi\xBB y vuelve a conectarte. Con versiones anteriores, usa la contrase\xF1a indicada para rosary-app-\u2026. El PIN es para el gestor de archivos.",
      "A vis\xE3o geral mostra o modelo, a conta ativa e o mist\xE9rio. Prima o bot\xE3o do ros\xE1rio para acompanhar a passagem \xE0 conta seguinte. A pr\xE9-visualiza\xE7\xE3o mostra as imagens reconhecidas da galeria. Para imagens pessoais ou desconhecidas, o fundo \xE9 neutro. A vista desaparece ao desligar.\n\nAp\xF3s autorizar o Bluetooth, pode gerir o ter\xE7o por Wi-Fi nos modelos compat\xEDveis com firmware 2.19 ou posterior. Na vista geral, escolha \xABGerir por Wi-Fi\xBB. Ligue o computador a rosary-\u2026 (com firmware 2.19 \xB7 rosary-update-\u2026) sem palavra-passe e confirme no painel. Mantenha o Bluetooth ligado e permita o acesso \xE0 rede local para gerir defini\xE7\xF5es, inten\xE7\xF5es, hist\xF3rico e ficheiros. Desligar termina ambas as liga\xE7\xF5es.\n\nEm \xABAtualiza\xE7\xF5es por Wi-Fi\xBB, descarregue o firmware ou idioma antes de mudar de rede. A rede do ter\xE7o n\xE3o tem internet. Se expirar, escolha \xABReiniciar Wi-Fi\xBB e volte a ligar-se. Com firmware anterior, use a palavra-passe indicada para rosary-app-\u2026. O PIN pertence ao gestor de ficheiros.",
      "In Overview vedi il modello, il grano attivo e il mistero. Premi il tasto del rosario per seguire il passaggio al grano successivo. L\u2019anteprima mostra le immagini riconosciute della galleria. Per le immagini personali o sconosciute lo sfondo \xE8 neutro. L\u2019anteprima scompare alla disconnessione.\n\nDopo aver autorizzato il Bluetooth, puoi gestire il rosario via Wi-Fi sui modelli compatibili dal firmware 2.19. In Overview scegli \xABManage over Wi-Fi\xBB. Collega il computer a rosary-\u2026 (con il firmware 2.19 \xB7 rosary-update-\u2026) senza password e conferma nella dashboard. Mantieni attivo il Bluetooth e consenti l\u2019accesso alla rete locale per gestire impostazioni, intenzioni, cronologia e file. Disconnetti per chiudere entrambi i collegamenti.\n\nIn \xABWi-Fi updates\xBB scarica il firmware o la lingua prima di cambiare rete. La rete del rosario non ha internet. Se scade, scegli \xABRestart Wi-Fi\xBB e riconnettiti. Con firmware precedente usa la password mostrata per rosary-app-\u2026. Il PIN serve al gestore dei file.",
      "In Overview vides exemplar, granum praesens et mysterium. Preme globulum rosarii ut transitum ad proximum granum videas. Imagines notae ex collectione monstrantur. Pro imaginibus privatis vel ignotis fundus simplex manet. Nexu soluto imago evanescit.\n\nPostquam Bluetooth permisisti, in exemplaribus aptis a versione 2.19 rosarium per Wi-Fi administrare potes. In Overview elige \xABManage over Wi-Fi\xBB. Computatrum cum rete rosary-\u2026 (in versione 2.19 \xB7 rosary-update-\u2026) sine tessera coniunge et in tabula confirma. Bluetooth activum serva et aditum ad rete locale permitte. Ita optiones, intentiones, historiam et fasciculos administrare potes. \xABDisconnect\xBB utramque coniunctionem finit.\n\nIn \xABWi-Fi updates\xBB deprome programma aut linguam antequam rete mutes. Rete rosarii aditum ad interrete non praebet. Si exspirat, elige \xABRestart Wi-Fi\xBB et iterum coniunge. In versionibus prioribus utere tessera ostensa pro rosary-app-\u2026. PIN ad fasciculos administrandos pertinet."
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
    usbConnectHelp: [
      "Select the USB port in the browser. When the dashboard shows the USB prompt, tap \u201CAllow\u201D on the left of the rosary display. Leave the cable connected during the transfer. On 1.8-inch models with firmware 2.34 or later, select Firmware via USB in Overview, verify the model and confirm. Check the version after restart.",
      "W\xE4hle im Browser den USB-Anschluss. Sobald das Dashboard die USB-Anfrage zeigt, tippe auf dem Rosary links auf \u201EErlauben\u201C. Lass das Kabel w\xE4hrend der \xDCbertragung angeschlossen. W\xE4hle am 1,8-Zoll-Modell ab Firmware 2.34 in der \xDCbersicht \u201EFirmware \xFCber USB\u201C. Pr\xFCfe das Modell und best\xE4tige. Kontrolliere nach dem Neustart die Version.",
      "Wybierz port USB w przegl\u0105darce. Gdy panel poka\u017Ce pro\u015Bb\u0119 o dost\u0119p przez USB, dotknij \u201EZezw\xF3l\u201D po lewej stronie ekranu r\xF3\u017Ca\u0144ca. Nie od\u0142\u0105czaj kabla podczas przesy\u0142ania danych. Na modelach 1,8 cala z oprogramowaniem od wersji 2.34 wybierz Firmware przez USB w przegl\u0105dzie. Sprawd\u017A model, potwierd\u017A i po restarcie sprawd\u017A wersj\u0119.",
      "S\xE9lectionnez le port USB dans le navigateur. Lorsque la demande USB appara\xEEt dans le tableau de bord, touchez \xAB Autoriser \xBB \xE0 gauche sur le chapelet. Laissez le c\xE2ble branch\xE9 pendant le transfert. Sur les mod\xE8les 1,8 pouce \xE0 partir de la version 2.34, choisissez Firmware par USB dans la vue d\u2019ensemble. V\xE9rifiez le mod\xE8le et confirmez. V\xE9rifiez la version apr\xE8s red\xE9marrage.",
      "Elige el puerto USB en el navegador. Cuando aparezca la solicitud USB en el panel, toca \xABPermitir\xBB a la izquierda en la pantalla del rosario. Deja el cable conectado durante la transferencia. En los modelos de 1,8 pulgadas con firmware 2.34 o posterior, elige Firmware por USB en el resumen. Revisa el modelo, confirma y comprueba la versi\xF3n tras reiniciar.",
      "Escolha a porta USB no navegador. Quando o painel mostrar o pedido de liga\xE7\xE3o USB, toque em \xABPermitir\xBB \xE0 esquerda no ecr\xE3 do ros\xE1rio. Deixe o cabo ligado durante a transfer\xEAncia. Nos modelos de 1,8 polegadas com firmware 2.34 ou posterior, escolhe Firmware por USB na vista geral. Confirma o modelo e verifica a vers\xE3o ap\xF3s reiniciar.",
      "Seleziona la porta USB nel browser. Quando compare la richiesta USB nella dashboard, tocca \xABConsenti\xBB a sinistra sul display del rosario. Lascia il cavo collegato durante il trasferimento. Sui modelli da 1,8 pollici con firmware 2.34 o successivo, scegli Firmware tramite USB nella panoramica. Controlla il modello e conferma. Verifica la versione dopo il riavvio.",
      "Elige portum USB in navigatro. Cum in tabula petitio USB apparet, in Rosario tange \xABPermitte\xBB ad sinistram. Dum data transmittuntur, funem ne seiungas. In exemplaribus 1,8 unciarum a versione 2.34 elige Firmware via USB in conspectu. Genus inspice et confirma. Post novum initium versionem inspice."
    ],
    connectHelp: [
      "Tap the green \u201CAllow\u201D button on the left of the rosary display. Keep the device nearby until the transfer finishes.",
      "Tippe auf dem Rosenkranz links auf die gr\xFCne Schaltfl\xE4che \u201EErlauben\u201C. Lass das Ger\xE4t w\xE4hrend der \xDCbertragung in der N\xE4he.",
      "Na ekranie r\xF3\u017Ca\u0144ca dotknij zielonego przycisku \u201EZezw\xF3l\u201D po lewej stronie. Trzymaj urz\u0105dzenie w pobli\u017Cu do ko\u0144ca przesy\u0142ania danych.",
      "Sur le chapelet, touchez le bouton vert \xAB Autoriser \xBB \xE0 gauche. Gardez le chapelet \xE0 proximit\xE9 pendant le transfert.",
      "En la pantalla del rosario, toca el bot\xF3n verde \xABPermitir\xBB de la izquierda. Mant\xE9n el dispositivo cerca hasta que termine la transferencia.",
      "No ecr\xE3 do ros\xE1rio, toque no bot\xE3o verde \xABPermitir\xBB \xE0 esquerda. Mantenha o dispositivo por perto at\xE9 ao fim da transfer\xEAncia.",
      "Sul display del rosario tocca il pulsante verde \xABConsenti\xBB a sinistra. Tieni il dispositivo vicino fino al termine del trasferimento.",
      "In Rosario tange bullam viridem \xABPermitte\xBB ad sinistram. Tene illud prope te donec omnia data transmittantur."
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
      "Open Settings to review device options and paired apps. Remove only an app you recognize. Pair it again to restore access.\n\nOn new rectangular models with firmware 1.81 or later, display and wallpaper brightness both start at 50%. Updates keep saved values. A dash means the reading is unavailable. Reconnect and sync again. A reading of 0% is valid. With firmware 2.10, choose a 12- or 24-hour clock and DD.MM.YYYY or MM/DD/YYYY in Settings. The Rosary and Dashboard share your choices. Vibration appears only on devices with a vibration motor.",
      "\xD6ffne \u201EEinstellungen\u201C f\xFCr die Ger\xE4teoptionen und gekoppelten Apps. Entferne nur die gew\xFCnschte Kopplung. F\xFCr einen erneuten Zugriff koppelst du die App wieder.\n\nBei neuen rechteckigen Modellen sind Display und Hintergrund ab Firmware 1.81 auf jeweils 50 % eingestellt. Updates behalten gespeicherte Werte bei. Ein Strich bedeutet, dass der Wert fehlt. Verbinde dich erneut und synchronisiere noch einmal. 0 % ist ein g\xFCltiger Wert. Mit Firmware 2.10 w\xE4hlst du in den Einstellungen die 12- oder 24-Stunden-Anzeige und TT.MM.JJJJ oder MM/TT/JJJJ. Rosary und Dashboard \xFCbernehmen die Auswahl. Vibration erscheint nur bei Ger\xE4ten mit Vibrationsmotor.",
      "W ustawieniach sprawd\u017A opcje i sparowane aplikacje. Usu\u0144 tylko wybran\u0105 aplikacj\u0119. Aby przywr\xF3ci\u0107 dost\u0119p, sparuj ponownie.\n\nW nowych prostok\u0105tnych modelach od wersji 1.81 jasno\u015B\u0107 ekranu i tapety wynosi domy\u015Blnie po 50%. Aktualizacja zachowuje ustawienia. Kreska oznacza brak odczytu. Po\u0142\u0105cz si\u0119 i zsynchronizuj ponownie. 0% jest prawid\u0142ow\u0105 warto\u015Bci\u0105. Z firmware 2.10 w ustawieniach wybierzesz zegar 12- lub 24-godzinny oraz dat\u0119 DD.MM.RRRR lub MM/DD/RRRR. R\xF3\u017Caniec i panel korzystaj\u0105 z tych samych ustawie\u0144. Wibracje s\u0105 widoczne tylko na urz\u0105dzeniach z silnikiem wibracyjnym.",
      "V\xE9rifiez les r\xE9glages et applications associ\xE9es. Supprimez uniquement l\u2019association souhait\xE9e. Pour r\xE9tablir l\u2019acc\xE8s, associez \xE0 nouveau l\u2019application.\n\nSur les nouveaux mod\xE8les rectangulaires avec le firmware 1.81 ou ult\xE9rieur, la luminosit\xE9 de l\u2019\xE9cran et du fond est r\xE9gl\xE9e \xE0 50 %. Les mises \xE0 jour conservent les r\xE9glages. Un tiret indique une valeur indisponible. Reconnectez-vous et relancez la synchronisation. 0 % est une valeur valide. Avec le micrologiciel 2.10, choisissez le format 12 ou 24 h et JJ.MM.AAAA ou MM/JJ/AAAA dans les r\xE9glages. Le chapelet et le tableau de bord reprennent vos choix. La vibration appara\xEEt uniquement sur les appareils \xE9quip\xE9s d\u2019un vibreur.",
      "Revisa los ajustes y las aplicaciones vinculadas. Elimina solo la vinculaci\xF3n deseada. Vuelve a vincular para recuperar el acceso.\n\nEn los modelos rectangulares nuevos con firmware 1.81 o posterior, el brillo de la pantalla y del fondo empieza al 50 %. Las actualizaciones conservan los ajustes. Un guion indica que falta la lectura. Vuelve a conectar y sincronizar. El 0 % es un valor v\xE1lido. Con el firmware 2.10, elige el formato de 12 o 24 horas y DD.MM.AAAA o MM/DD/AAAA en los ajustes. El rosario y el panel comparten tu selecci\xF3n. La vibraci\xF3n solo aparece en dispositivos con motor de vibraci\xF3n.",
      "Reveja as defini\xE7\xF5es e aplica\xE7\xF5es emparelhadas. Remova apenas a liga\xE7\xE3o desejada. Volte a emparelhar para recuperar o acesso.\n\nNos novos modelos retangulares com firmware 1.81 ou posterior, o brilho do ecr\xE3 e do fundo come\xE7a nos 50 %. As atualiza\xE7\xF5es mant\xEAm os valores guardados. Um tra\xE7o indica que falta a leitura. Volta a ligar e sincroniza de novo. 0 % \xE9 um valor v\xE1lido. Com o firmware 2.10, escolhe nas defini\xE7\xF5es o formato de 12 ou 24 horas e DD.MM.AAAA ou MM/DD/AAAA. O ros\xE1rio e o painel usam as mesmas op\xE7\xF5es. A vibra\xE7\xE3o s\xF3 aparece em dispositivos com motor de vibra\xE7\xE3o.",
      "Controlla impostazioni e app associate. Rimuovi solo l\u2019associazione desiderata. Associa di nuovo per ripristinare l\u2019accesso.\n\nNei nuovi modelli rettangolari con firmware 1.81 o successivo, la luminosit\xE0 dello schermo e dello sfondo \xE8 impostata al 50%. Gli aggiornamenti mantengono i valori salvati. Un trattino indica una lettura mancante. Riconnetti il dispositivo e sincronizza di nuovo. 0% \xE8 un valore valido. Con il firmware 2.10, scegli 12 o 24 ore e GG.MM.AAAA o MM/GG/AAAA nelle impostazioni. Il rosario e il pannello condividono la scelta. La vibrazione appare solo sui dispositivi dotati di motore di vibrazione.",
      "Aperi Optiones ut instrumentum et applicationes coniunctas videas. Tantum coniunctionem electam remove. Iterum coniunge ut aditum restituas.\n\nIn novis rosariis rectangulis a versione 1.81 claritas veli et imaginis initio est 50 %. Cum programma renovatur, optiones servatae manent. Lineola indicat valorem deesse. Rosarium iterum coniunge et data denuo lege. Etiam 0 % valet. In versione 2.10 elige horas XII vel XXIV et diem DD.MM.AAAA vel MM/DD/AAAA. Vibratio tantum in instrumentis motore vibratorio praeditis ostenditur."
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
      "The history editor starts collapsed. Expand the editor below the chart. Filter by prayer, part, intention or date. The list starts at 20 entries per page. Choose 10, 20, 50 or 100 below the list. Filters affect only the view. Downloads and transfers include hidden entries.\n\nOpen history.bin locally or connect. Save the original first. Sort by column, edit or delete a record, then download the copy. Upload replaces device history at the start of the transfer. Keep the connection open until confirmation.\n\nTo add a missed prayer, choose its date, time and mystery group. Select one mystery or all five. A complete set creates five records (I\u2013V) with the same date, time and intention. Review them before saving.",
      "Der Verlaufseditor ist anfangs eingeklappt. Klappe den Verlaufseditor unter dem Diagramm auf. Filtere nach Gebet, Teil, Anliegen oder Datum. Anfangs siehst du 20 Eintr\xE4ge pro Seite. Unten kannst du 10, 20, 50 oder 100 w\xE4hlen. Die Filter \xE4ndern nur die Anzeige. Downloads und \xDCbertragungen enthalten auch ausgeblendete Eintr\xE4ge.\n\n\xD6ffne history.bin lokal oder verbinde das Ger\xE4t. Sichere zuerst das Original. Sortiere \xFCber die Spaltentitel, bearbeite oder l\xF6sche Eintr\xE4ge und lade die Kopie herunter. Beim Hochladen wird der Ger\xE4teverlauf schon zu Beginn ersetzt. Warte auf die Best\xE4tigung.\n\nUm ein Gebet nachzutragen, w\xE4hle Datum, Uhrzeit und Geheimnisgruppe. W\xE4hle einen Teil oder alle f\xFCnf. Der vollst\xE4ndige Rosenkranz erzeugt f\xFCnf Eintr\xE4ge (I\u2013V) mit demselben Datum, derselben Uhrzeit und demselben Anliegen. Pr\xFCfe sie vor dem Speichern.",
      "Edytor historii jest pocz\u0105tkowo zwini\u0119ty. Rozwi\u0144 edytor pod wykresem. Filtruj wed\u0142ug modlitwy, cz\u0119\u015Bci, intencji lub daty. Domy\u015Blnie strona zawiera 20 wpis\xF3w. Na dole wybierz 10, 20, 50 lub 100. Filtry zmieniaj\u0105 tylko widok. Pobieranie i wysy\u0142anie obejmuje te\u017C ukryte wpisy.\n\nOtw\xF3rz history.bin lub po\u0142\u0105cz urz\u0105dzenie. Zapisz orygina\u0142. Sortuj wed\u0142ug kolumn, edytuj lub usu\u0144 wpisy i pobierz kopi\u0119. Wysy\u0142anie zast\u0119puje histori\u0119 ju\u017C na pocz\u0105tku. Poczekaj na potwierdzenie.\n\nAby dopisa\u0107 modlitw\u0119, wybierz dat\u0119, godzin\u0119 i cz\u0119\u015B\u0107 r\xF3\u017Ca\u0144ca. Zaznacz jedn\u0105 tajemnic\u0119 lub wszystkie pi\u0119\u0107. Powstanie pi\u0119\u0107 wpis\xF3w (I\u2013V) z t\u0105 sam\u0105 dat\u0105, godzin\u0105 i intencj\u0105. Sprawd\u017A je przed zapisaniem.",
      "L\u2019\xE9diteur de l\u2019historique est repli\xE9 par d\xE9faut. Ouvrez l\u2019\xE9diteur sous le graphique. Filtrez par pri\xE8re, partie, intention ou date. La liste affiche 20 entr\xE9es par page par d\xE9faut. Choisissez 10, 20, 50 ou 100 en bas. Les filtres changent seulement la vue. Les transferts et t\xE9l\xE9chargements incluent les entr\xE9es masqu\xE9es.\n\nOuvrez history.bin ou connectez l\u2019appareil. Gardez l\u2019original. Triez par colonne, modifiez ou supprimez les entr\xE9es et t\xE9l\xE9chargez la copie. Le transfert remplace l\u2019historique d\xE8s le d\xE9but. Attendez la confirmation.\n\nPour ajouter une pri\xE8re oubli\xE9e, choisissez la date, l\u2019heure et la s\xE9rie de myst\xE8res. S\xE9lectionnez un myst\xE8re ou les cinq. La s\xE9rie compl\xE8te cr\xE9e cinq entr\xE9es (I\u2013V) avec les m\xEAmes date, heure et intention. V\xE9rifiez avant d\u2019enregistrer.",
      "El editor del historial aparece plegado al inicio. Abre el editor bajo el gr\xE1fico. Filtra por oraci\xF3n, parte, intenci\xF3n o fecha. Se muestran 20 entradas por p\xE1gina al inicio. Abajo puedes elegir 10, 20, 50 o 100. Los filtros solo afectan a la vista. Las descargas y transferencias incluyen las entradas ocultas.\n\nAbre history.bin o conecta el dispositivo. Guarda el original. Ordena por columnas, edita o elimina registros y descarga la copia. La carga reemplaza el historial desde el inicio. Espera la confirmaci\xF3n.\n\nPara a\xF1adir una oraci\xF3n que falta, elige fecha, hora y grupo de misterios. Elige uno o los cinco. El grupo completo crea cinco entradas (I\u2013V) con la misma fecha, hora e intenci\xF3n. Rev\xEDsalas antes de guardar.",
      "O editor do hist\xF3rico come\xE7a recolhido. Abra o editor abaixo do gr\xE1fico. Filtre por ora\xE7\xE3o, parte, inten\xE7\xE3o ou data. A lista come\xE7a com 20 entradas por p\xE1gina. Escolha 10, 20, 50 ou 100 em baixo. Os filtros alteram apenas a vista. Os envios e ficheiros incluem as entradas ocultas.\n\nAbra history.bin ou ligue o dispositivo. Guarde o original. Ordene por coluna, edite ou apague registos e transfira a c\xF3pia. O envio substitui o hist\xF3rico logo no in\xEDcio. Aguarde confirma\xE7\xE3o.\n\nPara registar uma ora\xE7\xE3o em falta, escolha data, hora e grupo de mist\xE9rios. Escolha um ou os cinco. O conjunto completo cria cinco registos (I\u2013V) com a mesma data, hora e inten\xE7\xE3o. Confirme antes de guardar.",
      "L\u2019editor della cronologia \xE8 inizialmente chiuso. Apri l\u2019editor sotto il grafico. Filtra per preghiera, parte, intenzione o data. La lista mostra inizialmente 20 voci per pagina. In basso scegli 10, 20, 50 o 100. I filtri cambiano solo la vista. I trasferimenti e i file includono le voci nascoste.\n\nApri history.bin o connetti il dispositivo. Salva l\u2019originale. Ordina per colonna, modifica o elimina voci e scarica la copia. L\u2019invio sostituisce la cronologia fin dall\u2019inizio. Attendi la conferma.\n\nPer aggiungere una preghiera mancante, scegli data, ora e gruppo di misteri. Seleziona un mistero o tutti e cinque. Il gruppo completo crea cinque voci (I\u2013V) con la stessa data, ora e intenzione. Controllale prima di salvare.",
      "Editor historiae initio clausus est. Aperi editorem infra diagramma. Elige orationem, partem, intentionem vel diem. Initio pagina 20 orationes ostendit. Infra elige 10, 20, 50 vel 100. Mutatur tantum quod vides. Fasciculi et transmissiones etiam orationes occultas continent.\n\nAperi history.bin in computatro vel instrumentum coniunge. Exemplar primum serva. Ordina per titulos columnarum, corrige vel dele et copiam depone. Missio historiam instrumenti iam ab initio substituit. Confirmationem exspecta.\n\nUt orationem omissam addas, elige diem, horam et ordinem mysteriorum. Elige unum vel omnia quinque. Ordo integer quinque inscriptiones (I\u2013V) eodem die, hora et intentione efficit. Inspice antequam serves."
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
    soundChoice: ["Sound themes", "Klangthemen", "Motywy d\u017Awi\u0119kowe", "Th\xE8mes sonores", "Temas sonoros", "Temas sonoros", "Temi sonori", "Genera sonorum"],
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
      "Install complete wallpaper sets by USB only. This replaces all wallpapers, including personal pictures.\n\nChoose the painted or graphic set, or build your own in Wallpaper gallery. Quick Start restores the painted set with five images on C3 or nine on AMOLED, including the four mystery groups. Check the preview.",
      "Ganze Hintergrundpakete installierst du nur per USB. Dabei werden alle Hintergrundbilder ersetzt, auch eigene.\n\nW\xE4hle das malerische oder grafische Paket oder stelle in der Bildergalerie dein eigenes zusammen. Quick Start l\xE4dt die malerischen Standardbilder. Auf dem C3 sind es f\xFCnf, auf AMOLED neun inklusive der vier Geheimnisgruppen. Pr\xFCfe die Vorschau.",
      "Ca\u0142e pakiety tapet instaluj tylko przez USB. Zast\u0105pi to wszystkie tapety, r\xF3wnie\u017C w\u0142asne.\n\nWybierz zestaw malarski lub graficzny albo utw\xF3rz w\u0142asny w galerii tapet. Quick Start przywraca zestaw malarski. C3 ma pi\u0119\u0107 obraz\xF3w, a AMOLED dziewi\u0119\u0107, w tym cztery cz\u0119\u015Bci r\xF3\u017Ca\u0144ca. Sprawd\u017A podgl\u0105d.",
      "Les packs complets s\u2019installent uniquement par USB. Toutes les images de fond sont remplac\xE9es, y compris les images personnelles.\n\nChoisissez un lot de peintures ou d\u2019illustrations ou cr\xE9ez le v\xF4tre dans la galerie de fonds. Quick Start r\xE9tablit les images peintes. Le C3 en propose cinq et les mod\xE8les AMOLED neuf, dont les quatre groupes de myst\xE8res. V\xE9rifiez l\u2019aper\xE7u.",
      "Los paquetes completos se instalan solo por USB. Se sustituyen todos los fondos, tambi\xE9n los personales.\n\nElige el paquete pict\xF3rico o gr\xE1fico o crea uno en la galer\xEDa de fondos. Quick Start restaura las im\xE1genes pintadas. El C3 incluye cinco y los modelos AMOLED nueve, con los cuatro grupos de misterios. Revisa la vista previa.",
      "Os pacotes completos instalam-se apenas por USB. Todos os fundos s\xE3o substitu\xEDdos, incluindo os pessoais.\n\nEscolhe o pacote de pinturas ou ilustra\xE7\xF5es ou cria um na galeria de fundos. Quick Start rep\xF5e as imagens pintadas. S\xE3o cinco no C3 e nove nos modelos AMOLED, incluindo os quatro grupos de mist\xE9rios. Verifica a pr\xE9-visualiza\xE7\xE3o.",
      "I pacchetti completi si installano solo tramite USB. Tutti gli sfondi vengono sostituiti, anche quelli personali.\n\nScegli il pacchetto pittorico o grafico o creane uno nella galleria sfondi. Quick Start ripristina le immagini dipinte. Sono cinque sul C3 e nove sui modelli AMOLED, compresi i quattro gruppi di misteri. Controlla l\u2019anteprima.",
      "Fasciculi integri imaginum per USB tantum instituuntur. Omnes imagines, etiam propriae, substituuntur.\n\nElige imagines pictas vel graphicas aut tuas ex imaginibus delige. Quick Start imagines pictas restituit. In C3 quinque sunt, in AMOLED novem cum quattuor generibus mysteriorum. Inspice imagines."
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
      "Compare the average time per bead, decade and rosary in the dashboard. Refresh after completing a prayer.\n\nThe ring and bars share the legend below the bars. Colour identifies the mystery set. Shades distinguish parts I\u2013V. The white segment with an inner outline represents the Chaplet of Peace.",
      "Vergleiche im Dashboard die mittlere Dauer pro Perle, Ges\xE4tz und Rosenkranz. Aktualisiere die Werte nach dem Gebet.\n\nF\xFCr Ring und S\xE4ulen gilt die Legende unter den S\xE4ulen. Die Farbe steht f\xFCr die Geheimnisreihe, die Abstufungen f\xFCr die Teile I\u2013V. Das wei\xDFe Segment mit Innenkontur steht f\xFCr die Friedenskorone.",
      "Por\xF3wnaj w panelu \u015Bredni czas paciorka, dziesi\u0105tki i r\xF3\u017Ca\u0144ca. Od\u015Bwie\u017C po modlitwie.\n\nWykres ko\u0142owy i s\u0142upki maj\u0105 wsp\xF3ln\u0105 legend\u0119 pod s\u0142upkami. Kolor oznacza cz\u0119\u015B\u0107 r\xF3\u017Ca\u0144ca, odcienie rozr\xF3\u017Cniaj\u0105 tajemnice I\u2013V. Bia\u0142y wycinek z obrysem wewn\u0119trznym oznacza Koronk\u0119 Pokoju.",
      "Comparez les dur\xE9es moyennes par grain, dizaine et chapelet dans le tableau de bord. Actualisez apr\xE8s la pri\xE8re.\n\nL\u2019anneau et les barres partagent la l\xE9gende sous les barres. La couleur indique la s\xE9rie de myst\xE8res, les nuances les parties I\u2013V. Le secteur blanc bord\xE9 \xE0 l\u2019int\xE9rieur repr\xE9sente le chapelet de la paix.",
      "Compara en el panel la duraci\xF3n media por cuenta, decena y rosario. Actualiza despu\xE9s de rezar.\n\nEl anillo y las barras comparten la leyenda inferior. El color indica la serie de misterios y los tonos distinguen las partes I\u2013V. El sector blanco con borde interior representa la Coronilla de la Paz.",
      "Compara no painel a dura\xE7\xE3o m\xE9dia por conta, dezena e ros\xE1rio. Atualiza ap\xF3s a ora\xE7\xE3o.\n\nO anel e as barras partilham a legenda abaixo das barras. A cor indica a s\xE9rie de mist\xE9rios e os tons distinguem as partes I\u2013V. A sec\xE7\xE3o branca com contorno interior representa o Ter\xE7o da Paz.",
      "Confronta nella dashboard la durata media per grano, decina e rosario. Aggiorna dopo la preghiera.\n\nL\u2019anello e le colonne condividono la legenda in basso. Il colore indica la serie di misteri e le sfumature le parti I\u2013V. Il settore bianco con bordo interno rappresenta la Corona della Pace.",
      "In tabula compara tempus medium grani, decadis et Rosarii. Renova post orationem.\n\nAnulus et columnae eandem explicationem infra columnas habent. Color ordinem mysteriorum indicat, gradus coloris partes I\u2013V. Pars alba margine interiore Coronam Pacis significat."
    ],
    review: [
      "The first row shows storage, the total number of entries and the selected period. Choose a day, week, month or year and use the arrows. The coloured totals and bars cover that period only. Undated entries appear only in the overall totals. Stripes indicate an intention, which also counts toward its prayer.",
      "Oben siehst du die Speicherbelegung, die Gesamtzahl der Eintr\xE4ge und den gew\xE4hlten Zeitraum. W\xE4hle Tag, Woche, Monat oder Jahr und bl\xE4ttere mit den Pfeilen. Die farbigen Summen und Balken gelten f\xFCr diesen Zeitraum. Eintr\xE4ge ohne Datum z\xE4hlen nur oben mit. Schraffierte Abschnitte kennzeichnen Anliegen, die auch beim jeweiligen Gebet mitz\xE4hlen.",
      "U g\xF3ry wida\u0107 zaj\u0119t\u0105 pami\u0119\u0107, liczb\u0119 wszystkich wpis\xF3w i wybrany okres. Wybierz dzie\u0144, tydzie\u0144, miesi\u0105c lub rok i u\u017Cyj strza\u0142ek. Kolorowe sumy i s\u0142upki dotycz\u0105 tego okresu. Wpisy bez daty licz\u0105 si\u0119 tylko u g\xF3ry. Kreskowanie oznacza intencj\u0119 liczon\u0105 r\xF3wnie\u017C przy modlitwie.",
      "La premi\xE8re ligne indique l\u2019espace utilis\xE9, le nombre total d\u2019entr\xE9es et la p\xE9riode choisie. Choisissez jour, semaine, mois ou ann\xE9e et utilisez les fl\xE8ches. Les totaux color\xE9s et les barres couvrent cette p\xE9riode. Les entr\xE9es sans date comptent seulement en haut. Les hachures indiquent une intention \xE9galement compt\xE9e avec sa pri\xE8re.",
      "La primera fila muestra el espacio utilizado, el total de entradas y el per\xEDodo elegido. Elige d\xEDa, semana, mes o a\xF1o y usa las flechas. Las cifras de colores y las barras corresponden al per\xEDodo. Las entradas sin fecha solo cuentan arriba. Las rayas indican una intenci\xF3n que tambi\xE9n cuenta en su oraci\xF3n.",
      "A primeira linha mostra o espa\xE7o usado, o total de registos e o per\xEDodo escolhido. Escolha dia, semana, m\xEAs ou ano e use as setas. Os totais a cores e as barras correspondem ao per\xEDodo. As entradas sem data s\xF3 contam em cima. As riscas indicam uma inten\xE7\xE3o que tamb\xE9m conta na respetiva ora\xE7\xE3o.",
      "In alto trovi lo spazio usato, il totale delle voci e il periodo scelto. Scegli giorno, settimana, mese o anno e usa le frecce. I totali colorati e le barre riguardano il periodo scelto. Le voci senza data contano solo in alto. Il tratteggio indica un\u2019intenzione conteggiata anche nella preghiera.",
      "Prima linea memoriam occupatam, numerum omnium orationum et tempus electum ostendit. Elige diem, hebdomadam, mensem vel annum et utere sagittis. Summae coloratae et columnae ad illud tempus pertinent. Orationes sine die tantum supra numerantur. Lineae obliquae intentionem significant quae etiam cum oratione numeratur."
    ],
    transfer: [
      "Intention packages now use line breaks for the selected display and orientation.\n\nPackages are appended. Existing intentions and dates stay in place. For a monthly package, choose whether to use its month and year for each entry. Each period runs from the first day through 23:59 on the last day. Choose the mystery and decade and save. With automatic selection on, the latest start date up to today wins. The device shows the intention screens once a package is installed.\n\nTo remove several entries, choose \u201CSelect multiple\u201D in the scheduler. Tick only the intentions to remove, check the count and choose \u201CDelete\u201D. The Rosary restarts once. Reconnect and check the remaining list.\n\nIn the Dashboard, choose \u201CSave Changes\u201D to send the dates to the Rosary. \u201CRefresh\u201D first offers to save pending edits. Cancel keeps your draft open. Automatic selection is saved as soon as you switch it on or off.",
      "Die Zeilenumbr\xFCche der Anliegen-Pakete passen sich dem gew\xE4hlten Display und seiner Ausrichtung an.\n\nPakete werden angeh\xE4ngt. Vorhandene Anliegen und Termine bleiben erhalten. Bei Monatspaketen kannst du f\xFCr jedes Anliegen den vorgesehenen Monat samt Jahr \xFCbernehmen. Der Zeitraum reicht vom Monatsersten bis zum letzten Tag um 23:59 Uhr. W\xE4hle noch Geheimnis und Ges\xE4tz und speichere die Zuordnung. Bei aktiver Automatik gilt das j\xFCngste Startdatum bis einschlie\xDFlich heute. Die Anliegenansichten am Ger\xE4t erscheinen nach Installation eines Pakets.\n\nTippe im Planer auf \u201EMehrere ausw\xE4hlen\u201C. Markiere nur die Anliegen, die du entfernen m\xF6chtest. Pr\xFCfe die Anzahl und best\xE4tige mit \u201EL\xF6schen\u201C. Der Rosary startet einmal neu. Verbinde ihn danach wieder und pr\xFCfe die Liste.\n\nIm Dashboard \xFCbertr\xE4gt \u201E\xC4nderungen speichern\u201C die Termine auf den Rosary. Bei offenen \xC4nderungen fragt \u201EAktualisieren\u201C zuerst, ob du speichern m\xF6chtest. Mit \u201EAbbrechen\u201C bleibt dein Entwurf im Planer. Die automatische Auswahl wird beim Umschalten sofort gespeichert.",
      "Teksty intencji maj\u0105 teraz podzia\u0142 wierszy dostosowany do wybranego wy\u015Bwietlacza i jego orientacji.\n\nPakiety s\u0105 dodawane na ko\u0144cu. Dotychczasowe intencje i daty pozostaj\u0105 bez zmian. Mo\u017Cesz przyj\u0105\u0107 miesi\u0105c i rok ka\u017Cdej intencji z pakietu. Okres trwa od pierwszego dnia do godziny 23:59 ostatniego dnia miesi\u0105ca. Wybierz tajemnic\u0119 i dziesi\u0105tk\u0119, a nast\u0119pnie zapisz. Automatyczny wyb\xF3r stosuje najnowsz\u0105 dat\u0119 nie p\xF3\u017Aniejsz\u0105 ni\u017C dzi\u015B. Ekrany intencji pojawiaj\u0105 si\u0119 po instalacji pakietu.\n\nW harmonogramie wybierz \u201EZaznacz kilka\u201D. Zaznacz tylko intencje do usuni\u0119cia. Sprawd\u017A liczb\u0119 i wybierz \u201EUsu\u0144\u201D. R\xF3\u017Caniec uruchomi si\u0119 ponownie jeden raz. Po\u0142\u0105cz si\u0119 ponownie i sprawd\u017A list\u0119.\n\nNa pulpicie wybierz \u201EZapisz zmiany\u201D, aby przes\u0142a\u0107 daty do r\xF3\u017Ca\u0144ca. Przed od\u015Bwie\u017Ceniem mo\u017Cesz zapisa\u0107 zmiany. \u201EAnuluj\u201D zachowuje wersj\u0119 robocz\u0105. Ustawienie automatycznego wyboru zapisuje si\u0119 od razu.",
      "Les retours \xE0 la ligne des intentions sont adapt\xE9s \xE0 l\u2019\xE9cran choisi et \xE0 son orientation.\n\nLes packs sont ajout\xE9s \xE0 la suite. Vos intentions et dates sont conserv\xE9es. Vous pouvez reprendre le mois et l\u2019ann\xE9e de chaque intention, du premier jour au dernier \xE0 23 h 59. Choisissez le myst\xE8re et la dizaine, puis enregistrez. Le choix automatique retient la date de d\xE9but la plus r\xE9cente jusqu\u2019\xE0 aujourd\u2019hui inclus. Les \xE9crans d\u2019intentions apparaissent apr\xE8s installation du pack.\n\nDans le planificateur, choisissez \xAB S\xE9lection multiple \xBB. Cochez uniquement les intentions \xE0 supprimer, v\xE9rifiez le nombre et choisissez \xAB Supprimer \xBB. Le chapelet red\xE9marre une seule fois. Reconnectez-vous et v\xE9rifiez la liste.\n\nDans le tableau de bord, \xAB Enregistrer les modifications \xBB envoie les dates au chapelet. Avant l\u2019actualisation, vous pouvez enregistrer vos modifications. \xAB Annuler \xBB conserve votre brouillon. Le choix de la s\xE9lection automatique est enregistr\xE9 imm\xE9diatement.",
      "Los saltos de l\xEDnea de las intenciones se adaptan a la pantalla y a la orientaci\xF3n elegidas.\n\nLos paquetes se a\xF1aden al final. Se conservan las intenciones y fechas anteriores. Puedes usar el mes y el a\xF1o de cada intenci\xF3n, desde el primer d\xEDa hasta las 23:59 del \xFAltimo. Elige el misterio y la decena y guarda los cambios. La selecci\xF3n autom\xE1tica toma la fecha de inicio m\xE1s reciente hasta hoy inclusive. Las pantallas de intenciones aparecen al instalar un paquete.\n\nElige \xABSelecci\xF3n m\xFAltiple\xBB en el programador. Marca solo las intenciones que quieras quitar, comprueba el n\xFAmero y pulsa \xABEliminar\xBB. El rosario se reinicia una vez. Vuelve a conectarte y revisa la lista.\n\nEn el panel, \xABGuardar cambios\xBB env\xEDa las fechas al rosario. Antes de actualizar, puedes guardar los cambios pendientes. \xABCancelar\xBB conserva el borrador. El ajuste de selecci\xF3n autom\xE1tica se guarda de inmediato.",
      "As quebras de linha das inten\xE7\xF5es adaptam-se ao ecr\xE3 e \xE0 orienta\xE7\xE3o escolhidos.\n\nOs pacotes s\xE3o adicionados no fim. As inten\xE7\xF5es e datas existentes s\xE3o mantidas. Pode usar o m\xEAs e o ano de cada inten\xE7\xE3o, desde o primeiro dia at\xE9 \xE0s 23:59 do \xFAltimo. Escolha o mist\xE9rio e a dezena e guarde. A sele\xE7\xE3o autom\xE1tica usa a data de in\xEDcio mais recente at\xE9 hoje, inclusive. Os ecr\xE3s de inten\xE7\xF5es aparecem ap\xF3s instalar um pacote.\n\nEscolha \xABSelecionar v\xE1rias\xBB na agenda. Marque apenas as inten\xE7\xF5es a eliminar, confira o n\xFAmero e escolha \xABEliminar\xBB. O ros\xE1rio reinicia uma vez. Volte a ligar-se e verifique a lista.\n\nNo painel, \xABSalvar altera\xE7\xF5es\xBB envia as datas para o ros\xE1rio. Antes de atualizar, pode guardar as altera\xE7\xF5es pendentes. \xABCancelar\xBB mant\xE9m o rascunho. A defini\xE7\xE3o de sele\xE7\xE3o autom\xE1tica \xE9 guardada de imediato.",
      "Le interruzioni di riga delle intenzioni si adattano allo schermo e all\u2019orientamento scelti.\n\nI pacchetti vengono aggiunti in fondo. Le intenzioni e le date esistenti restano invariate. Puoi usare il mese e l\u2019anno di ogni intenzione, dal primo giorno fino alle 23:59 dell\u2019ultimo. Scegli il mistero e la decina e salva. La selezione automatica usa la data di inizio pi\xF9 recente fino a oggi incluso. Le schermate delle intenzioni compaiono dopo l\u2019installazione del pacchetto.\n\nNel programma scegli \xABSelect multiple\xBB. Spunta solo le intenzioni da eliminare, controlla il numero e premi \xABDelete\xBB. Il rosario si riavvia una volta. Riconnettiti e verifica l\u2019elenco.\n\nNel pannello di controllo, salva le modifiche per inviare le date al rosario. Prima di aggiornare puoi salvare le modifiche in sospeso. \xABAnnulla\xBB mantiene aperta la bozza. La selezione automatica viene salvata appena la attivi o la disattivi.",
      "Versus precum aptantur magnitudini et situi imaginis in instrumento electo.\n\nNovae intentiones in fine adduntur. Priores intentiones ac dies servantur. Mensem et annum cuiusque intentionis accipere potes, a primo die mensis usque ad horam 23:59 diei ultimi. Elige mysterium et decadem atque serva. Electio automatica diem initii recentissimum usque ad hodiernum eligit. Paginae intentionum apparent cum fasciculus institutus est.\n\nIn calendario elige \xABSelect multiple\xBB. Nota solas intentiones delendas, numerum inspice et confirma per \xABDelete\xBB. Rosarium semel iterum incipit. Rursus coniunge et indicem inspice.\n\nIn tabula administrationis mutationes serva ut dies ad rosarium mittantur. Antequam data renoventur, rogaberis num mutationes servare velis. Si renovationem omittis, quae scripsisti manent. Electio automatica statim servatur cum eam mutas."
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
  function powerKeyHint(shape, t) {
    if (shape === "round") return "";
    return t(shape === "portrait" ? "powerPortrait" : "powerLandscape");
  }
  function preferredLanguage(...candidates) {
    for (const candidate of candidates) {
      const code = candidate?.trim().toLowerCase().split("-")[0];
      const found = languages.find((lang) => lang === code);
      if (found) return found;
    }
    return "en";
  }
  function language(value) {
    return languages.find((lang) => lang === value) ?? "en";
  }
  function muteHint(shape, t) {
    return shape === "round" ? "" : t(shape === "portrait" ? "mutePortrait" : "muteLandscape") + " " + t("muteHelp");
  }

  // src/profiles.ts
  var models = [
    { id: "esp32-s3-touch-amoled-1-8-portrait", name: "Waveshare ESP32-S3 Touch AMOLED \xB7 1.8\u2033 V2", shape: "portrait", size: "368 \xD7 448", audio: true },
    { id: "esp32-s3-touch-amoled-1-8-landscape", name: "Waveshare ESP32-S3 Touch AMOLED \xB7 1.8\u2033 V2", shape: "landscape", size: "448 \xD7 368", audio: true },
    { id: "esp32-c3-01", name: "ESP32-C3 \xB7 1.28\u2033", shape: "round", size: "240 \xD7 240", audio: false },
    { id: "esp32-s3-touch-amoled-1-75", name: "ESP32-S3 AMOLED \xB7 1.75\u2033", shape: "round", size: "466 \xD7 466", audio: true }
  ];
  function currentModel() {
    const id = new URLSearchParams(location.search).get("device");
    return models.find((m) => m.id === id) ?? models[0];
  }
  function addCase(frame, shape) {
    frame.classList.add("sr-shell", shape);
    const parts = ["sr-face", "sr-aux-key", "sr-usb-port"];
    if (!frame.querySelector(".device__knob")) parts.push("device__knob");
    for (const name of parts) {
      const part = document.createElement("span");
      part.className = name;
      part.setAttribute("aria-hidden", "true");
      frame.append(part);
    }
  }
  var speaker = '<svg aria-hidden="true" class="sr-speaker" viewBox="0 0 24 24"><path d="M1 8h5l7-6v20l-7-6H1Z"/><g stroke="currentColor" fill="none" stroke-width="2.3"><path class="waves" d="M16 8q4 4 0 8M19 5q7 7 0 14"/><path class="silent" d="m16 9 7 7m0-7-7 7"/></g></svg>';
  function preview(labels) {
    const model = currentModel();
    const root = document.documentElement;
    root.dataset.shape = model.shape;
    root.dataset.wallpaperFolder = model.shape === "round" ? "" : model.shape + "/";
    const device2 = document.querySelector(".device");
    if (device2 && model.shape !== "round") {
      addCase(device2, model.shape);
      const cable2 = device2.parentElement?.querySelector(".usbc-cable");
      const socket = device2.querySelector(".sr-usb-port");
      if (cable2 && socket) {
        const axis = document.createElement("span");
        axis.className = "sr-plug-axis";
        axis.append(cable2);
        socket.append(axis);
      }
    }
    root.dataset.audio = String(model.audio);
    if (model.audio) device2?.querySelector(".status")?.insertAdjacentHTML("afterbegin", speaker);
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
    } else {
      const stage = document.querySelector("main");
      stage.before(label);
    }
    function translate() {
      const t = labels(picker.value);
      caption.textContent = t.device;
      select.replaceChildren(...models.map((m) => new Option(m.name.replace("ESP32-S3 Touch ", "") + " \xB7 " + t[m.shape], m.id, false, m === model)));
    }
    select.onchange = () => {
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
    }
    for (const beads of document.querySelectorAll(".beads")) {
      const draw2 = () => layout(beads, model);
      new MutationObserver(draw2).observe(beads, { childList: true });
      draw2();
    }
    const audioLesson = model.shape !== "round" && document.querySelector("[data-prayer-lesson]");
    if (!model.audio || !audioLesson && !views && !document.querySelector(".nav-stage")) return;
    const screen = document.querySelector(".screen");
    for (const key of ["audio", "auto"]) {
      views?.add(new Option("", key), views.querySelector('option[value="intentions"]'));
      const panel = document.createElement("div");
      panel.className = "screen-panel";
      panel.dataset.screen = key;
      panel.setAttribute("aria-hidden", "true");
      screen.append(panel);
      buildAudioPanel(panel, key);
    }
    const feedback = screen.querySelector('[data-screen="settings2"]');
    if (feedback) buildAudioPanel(feedback, "settings2");
  }
  var audioTiles = {
    audio: { title: "l059", label: "l060", volume: 90 },
    auto: { title: "l061", label: "l062", response: "l063" },
    settings2: { title: "l005", label: "l064", volume: 70 }
  };
  function buildAudioPanel(panel, key) {
    const tile = audioTiles[key];
    panel.classList.add("sr-sound");
    const toggle = (label, checked = false) => `<label><span data-label="${label}"></span><input type="checkbox" role="switch"${checked ? " checked" : ""}></label>`;
    const number = panel.querySelector(".settings__num");
    panel.innerHTML = `<strong data-label="${tile.title}"></strong>` + toggle(tile.label, key === "settings2") + ("response" in tile ? toggle(tile.response) : `<input type="range" min="0" max="100" value="${tile.volume}"><output>${tile.volume}%</output>`);
    if (number) panel.prepend(number);
    if ("volume" in tile) {
      const symbol = document.createElement("span");
      symbol.className = "sr-sound-status";
      symbol.setAttribute("aria-hidden", "true");
      symbol.innerHTML = speaker;
      panel.append(symbol);
    }
    const title = panel.querySelector("strong");
    const fitTitle = () => {
      if (!title.offsetWidth) return;
      const available = panel.clientWidth * (document.documentElement.dataset.shape === "round" ? 0.66 : 0.93);
      title.style.scale = String(Math.min(1, available / title.offsetWidth));
    };
    const observer = new ResizeObserver(fitTitle);
    observer.observe(panel);
    observer.observe(title);
    const slider = panel.querySelector("input[type=range]");
    if (!slider) return;
    const enabled = panel.querySelector("[role=switch]");
    const output = panel.querySelector("output");
    const updateVolume = () => {
      output.value = slider.value + "%";
      slider.setAttribute("aria-valuetext", output.value);
      slider.style.setProperty("--volume", output.value);
    };
    slider.addEventListener("input", updateVolume);
    updateVolume();
    if (key === "audio") {
      slider.disabled = !enabled.checked;
      enabled.addEventListener("change", () => {
        slider.disabled = !enabled.checked;
      });
    }
  }
  function soundLabels(text) {
    if (document.documentElement.dataset.audio !== "true") return;
    for (const el2 of document.querySelectorAll(".sr-sound [data-label]")) {
      el2.textContent = text(el2.dataset.label);
    }
    for (const [key, tile] of Object.entries(audioTiles)) {
      const option = document.querySelector('#view-control option[value="' + key + '"]');
      if (option) option.textContent = text(tile.title);
      const slider = document.querySelector(`.sr-sound[data-screen="${key}"] input[type=range]`);
      slider?.setAttribute("aria-label", text(key === "settings2" ? tile.label : tile.title).replace(/\s+/g, " ") + " (%)");
    }
  }
  function layout(beads, model) {
    const n = beads.childElementCount;
    if (n !== 59 && n !== 22) return;
    const [w, h] = model.size.split(" \xD7 ").map(Number);
    const scale = (x) => Math.floor(x * Math.min(w, h) / 240);
    const m = scale(14), r = scale(36), a = m + r, b = w - a, c = h - a;
    const round = w === h, join = round ? h / 2 + scale(110) : h - m;
    const pitch = (round ? 2 * Math.PI * scale(110) : 2 * (w + h - 4 * a) + 2 * Math.PI * r) / 55;
    const intro = (i) => n === 22 ? h / 2 + scale(38) : join - Math.round((4 - i) * pitch);
    beads.parentElement?.style.setProperty("--cross-y", 100 * (intro(0) - scale(32)) / h + "%");
    if (round) {
      Array.from(beads.children).slice(0, n === 22 ? 1 : 4).forEach((el2, i) => {
        const d = scale(i === 0 ? 13 : 9);
        Object.assign(el2.style, {
          left: 100 * (w / 2 - d / 2) / w + "%",
          top: 100 * (intro(i) - d / 2) / h + "%",
          width: 100 * d / w + "%",
          height: 100 * d / h + "%"
        });
      });
      return;
    }
    const path2 = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const arc = " A" + r + " " + r + " 0 0 1 ";
    path2.setAttribute("d", "M" + w / 2 + " " + (h - m) + " H" + a + arc + m + " " + c + " V" + a + arc + a + " " + m + " H" + b + arc + (w - m) + " " + a + " V" + c + arc + b + " " + (h - m) + " Z");
    const total = path2.getTotalLength();
    Array.from(beads.children).forEach((el2, i) => {
      const j = i - 1;
      const point = n === 22 ? i === 0 ? { x: w / 2, y: intro(0) } : path2.getPointAtLength(total * ((Math.floor(j / 3) + 0.5) / 7 + (j % 3 - 1) * 13 / 360)) : i < 4 ? { x: w / 2, y: intro(i) } : path2.getPointAtLength(total * (i - 4) / 55);
      const d = scale(i === 0 || n === 59 && (i - 4) % 11 === 0 ? 15 : n === 22 ? 11 : 10);
      Object.assign(el2.style, {
        left: 100 * (point.x - d / 2) / w + "%",
        top: 100 * (point.y - d / 2) / h + "%",
        width: 100 * d / w + "%",
        height: 100 * d / h + "%"
      });
    });
  }

  // src/companion.ts
  var screens = {
    "usb-connect": [
      ["Android \xB7 Connect via USB", "Connect your configured Rosary with a data cable. Allow access on Android and approve it on the Rosary within 25 seconds. Requires USB host and firmware 2.03 or later."],
      ["Android \xB7 Per USB verbinden", "Schlie\xDFe den eingerichteten Rosary per Datenkabel an. Erlaube den Zugriff auf Android und best\xE4tige ihn innerhalb von 25 Sekunden am Rosary. Erfordert USB-Host und Firmware ab 2.03."],
      ["Android \xB7 Po\u0142\u0105cz przez USB", "Pod\u0142\u0105cz skonfigurowany r\xF3\u017Caniec kablem do transmisji danych. Zezw\xF3l na dost\u0119p w Androidzie i potwierd\u017A na r\xF3\u017Ca\u0144cu w ci\u0105gu 25 sekund. Wymagany tryb hosta USB i oprogramowanie od 2.03."],
      ["Android \xB7 Connexion USB", "Branchez le chapelet configur\xE9 avec un c\xE2ble de donn\xE9es. Autorisez l\u2019acc\xE8s sur Android et confirmez sur le chapelet dans les 25 secondes. Mode h\xF4te USB et firmware 2.03 ou ult\xE9rieur requis."],
      ["Android \xB7 Conectar por USB", "Conecta el rosario configurado con un cable de datos. Permite el acceso en Android y confirma en el rosario en 25 segundos. Requiere host USB y firmware 2.03 o posterior."],
      ["Android \xB7 Ligar por USB", "Liga o ros\xE1rio configurado com um cabo de dados. Autoriza o acesso no Android e confirma no ros\xE1rio em 25 segundos. Requer modo anfitri\xE3o USB e firmware 2.03 ou posterior."],
      ["Android \xB7 Connetti via USB", "Collega il rosario configurato con un cavo dati. Consenti l\u2019accesso su Android e conferma sul rosario entro 25 secondi. Richiede host USB e firmware 2.03 o successivo."],
      ["Android \xB7 Connect via USB", "Rosarium iam paratum fune USB ad telephonum coniunge. Da licentiam in Android et intra 25 secundas in rosario. Versio 2.03 vel recentior et USB host requiruntur."]
    ],
    "usb-switch": [
      ["Android \xB7 Connections \u2192 Use USB connection", "On the home screen tap Connect via USB. If Bluetooth is active, choose Use USB connection. After approval, the status bar shows Connected via USB. Refresh device data or transfer intentions, settings and history over the cable. Use Bluetooth or Wi-Fi for device languages and SD picture packs."],
      ["Android \xB7 Verbindungen \u2192 USB-Verbindung nutzen", "Tippe auf der Startseite auf \u201EPer USB verbinden\u201C. Ist Bluetooth aktiv, w\xE4hle \u201EUSB-Verbindung nutzen\u201C. Nach der Freigabe zeigt die Statusleiste \u201E\xDCber USB verbunden\u201C. Jetzt kannst du Ger\xE4tedaten aktualisieren und Anliegen, Einstellungen und Verlauf \xFCber das Kabel \xFCbertragen. F\xFCr Ger\xE4tesprache und SD-Bildpakete verwende Bluetooth oder WLAN."],
      ["Android \xB7 Po\u0142\u0105czenia \u2192 U\u017Cyj po\u0142\u0105czenia USB", "Na ekranie g\u0142\xF3wnym wybierz po\u0142\u0105czenie USB, r\xF3wnie\u017C wtedy, gdy dzia\u0142a Bluetooth. Po zatwierdzeniu na pasku stanu zobaczysz \u201EPo\u0142\u0105czono przez USB\u201D. Mo\u017Cesz od\u015Bwie\u017Cy\u0107 dane lub przes\u0142a\u0107 intencje, ustawienia i histori\u0119 przez kabel. Do instalacji j\u0119zyka i pakiet\xF3w obraz\xF3w SD u\u017Cyj Bluetooth lub Wi-Fi."],
      ["Android \xB7 Connexions \u2192 Utiliser la connexion USB", "Sur l\u2019\xE9cran d\u2019accueil, choisissez la connexion USB, m\xEAme si le Bluetooth est actif. Apr\xE8s autorisation, la barre d\u2019\xE9tat indique \xAB Connexion USB active \xBB. Actualisez les donn\xE9es ou transf\xE9rez les intentions, les r\xE9glages et l\u2019historique par c\xE2ble. Pour les langues et images SD, utilisez Bluetooth ou Wi-Fi."],
      ["Android \xB7 Conexiones \u2192 Usar conexi\xF3n USB", "En la pantalla de inicio elige la conexi\xF3n USB, incluso si tienes Bluetooth activo. Tras confirmarla, la barra de estado muestra \xABConectado por USB\xBB. Actualiza los datos o transfiere intenciones, ajustes e historial por cable. Para el idioma y los paquetes de im\xE1genes SD usa Bluetooth o Wi-Fi."],
      ["Android \xB7 Liga\xE7\xF5es \u2192 Usar liga\xE7\xE3o USB", "No ecr\xE3 inicial escolhe a liga\xE7\xE3o USB, mesmo com Bluetooth ativo. Ap\xF3s a confirma\xE7\xE3o, a barra de estado mostra \xABLiga\xE7\xE3o USB ativa\xBB. Atualiza os dados ou transfere inten\xE7\xF5es, defini\xE7\xF5es e hist\xF3rico pelo cabo. Usa Bluetooth ou Wi-Fi para o idioma e os pacotes de imagens SD."],
      ["Android \xB7 Connessioni \u2192 Usa la connessione USB", "Nella schermata iniziale scegli la connessione USB, anche se il Bluetooth \xE8 attivo. Dopo la conferma la barra di stato indica \xABConnessione USB attiva\xBB. Aggiorna i dati o trasferisci intenzioni, impostazioni e cronologia tramite cavo. Per lingua e immagini SD usa Bluetooth o Wi-Fi."],
      ["Android \xB7 Use USB connection", "In pagina initiali elige Connect via USB vel, si Bluetooth activum est, Use USB connection. Post confirmationem leges Connected via USB. Nunc data renova vel intentiones, optiones et historiam per funem transfer. Linguam et imagines SD per Bluetooth vel Wi-Fi institue."]
    ],
    "usb-board": [
      ["Android \xB7 USB setup", "Waveshare ESP32-S3 Touch AMOLED 1.8 V2. For a new device only. Choose the display orientation. Setup replaces all internal data. For an existing Rosary, use Updates & Data. Choose a device language, voice, sound theme and wallpaper style. You can add an intention package. Review the size before downloading."],
      ["Android \xB7 USB-Einrichtung", "Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Nur f\xFCr ein neues Ger\xE4t. W\xE4hle die Ausrichtung des Displays. Die Einrichtung ersetzt alle internen Daten. F\xFCr einen eingerichteten Rosary nutze \u201EUpdates & Daten\u201C. W\xE4hle Ger\xE4tesprache, Stimme, Klangthema und Bildstil. Auf Wunsch kannst du ein Anliegenpaket hinzuf\xFCgen. Pr\xFCfe vor dem Download die angezeigte Gr\xF6\xDFe."],
      ["Android \xB7 Konfiguracja USB", "Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Tylko dla nowego urz\u0105dzenia. Wybierz orientacj\u0119 ekranu. Instalacja zast\u0105pi wszystkie dane wewn\u0119trzne. Do aktualizacji u\u017Cyj sekcji aktualizacji i danych. Wybierz j\u0119zyk, g\u0142os, d\u017Awi\u0119k i styl obraz\xF3w. Mo\u017Cesz doda\u0107 pakiet intencji. Sprawd\u017A rozmiar przed pobraniem."],
      ["Android \xB7 Configuration USB", "Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Pour un appareil neuf. Choisissez l\u2019orientation. Toutes les donn\xE9es internes seront remplac\xE9es. Pour un chapelet d\xE9j\xE0 configur\xE9, utilisez les mises \xE0 jour. Choisissez la langue, la voix, les sons et les images. Vous pouvez ajouter des intentions. V\xE9rifiez la taille avant de t\xE9l\xE9charger."],
      ["Android \xB7 Instalaci\xF3n USB", "Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Solo para un dispositivo nuevo. Elige la orientaci\xF3n. Se sustituir\xE1n todos los datos internos. Para un rosario ya configurado, usa las actualizaciones. Elige idioma, voz, sonido y estilo de im\xE1genes. Puedes a\xF1adir un paquete de intenciones. Revisa el tama\xF1o antes de descargar."],
      ["Android \xB7 Configura\xE7\xE3o USB", "Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Apenas para um dispositivo novo. Escolha a orienta\xE7\xE3o. Todos os dados internos ser\xE3o substitu\xEDdos. Para um ros\xE1rio j\xE1 configurado, utilize as atualiza\xE7\xF5es. Escolhe o idioma, a voz, o som e o estilo das imagens. Podes adicionar um pacote de inten\xE7\xF5es. Confere o tamanho antes de transferir."],
      ["Android \xB7 Configurazione USB", "Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Solo per un dispositivo nuovo. Scegli l\u2019orientamento. Tutti i dati interni verranno sostituiti. Per un rosario gi\xE0 configurato usa gli aggiornamenti. Scegli lingua, voce, suono e stile delle immagini. Puoi aggiungere le intenzioni. Controlla la dimensione prima del download."],
      ["Android \xB7 USB setup", "Solum pro novo rosario Waveshare ESP32-S3 Touch AMOLED 1.8 V2. Elige situm verticalem vel horizontalem, linguam, vocem, sonum et imagines. Intentiones addere potes. Inspice magnitudinem antequam fasciculos deprimas."]
    ],
    "usb-confirm": [
      ["Android \xB7 Connect your Rosary", "Connect only the new Rosary using a USB data cable. Allow USB access when Android asks. Keep the app open and the cable connected. All internal data will be permanently erased, including history, intentions, pictures, pairings and settings. The microSD card will not be written to. Hold BOOT, briefly press RESET, then release BOOT and try again."],
      ["Android \xB7 Rosary anschlie\xDFen", "Schlie\xDFe nur den neuen Rosary mit einem USB-Datenkabel an. Erlaube den USB-Zugriff, wenn Android danach fragt. Lass die App ge\xF6ffnet und das Kabel angeschlossen. Alle internen Daten werden unwiderruflich gel\xF6scht, auch Verlauf, Anliegen, Bilder, Kopplungen und Einstellungen. Die microSD-Karte wird nicht beschrieben. Halte BOOT gedr\xFCckt, dr\xFCcke kurz RESET, lasse BOOT los und versuche es erneut."],
      ["Android \xB7 Pod\u0142\u0105cz r\xF3\u017Caniec", "Pod\u0142\u0105cz tylko nowy r\xF3\u017Caniec kablem USB do transmisji danych. Zezw\xF3l na dost\u0119p USB w Androidzie. Nie zamykaj aplikacji ani nie od\u0142\u0105czaj kabla. Wszystkie dane wewn\u0119trzne zostan\u0105 bezpowrotnie usuni\u0119te, w tym historia, intencje, obrazy, parowania i ustawienia. Karta microSD pozostanie bez zmian. Przytrzymaj BOOT, kr\xF3tko naci\u015Bnij RESET, pu\u015B\u0107 BOOT i spr\xF3buj ponownie."],
      ["Android \xB7 Brancher le chapelet", "Branchez uniquement le nouveau chapelet avec un c\xE2ble USB de donn\xE9es. Autorisez l\u2019acc\xE8s USB dans Android. Gardez l\u2019application ouverte et le c\xE2ble branch\xE9. Toutes les donn\xE9es internes seront d\xE9finitivement effac\xE9es, y compris historique, intentions, images, jumelages et r\xE9glages. La carte microSD restera intacte. Maintenez BOOT, appuyez bri\xE8vement sur RESET, rel\xE2chez BOOT et r\xE9essayez."],
      ["Android \xB7 Conecta el rosario", "Conecta solo el rosario nuevo con un cable USB de datos. Autoriza el acceso USB en Android. Mant\xE9n la aplicaci\xF3n abierta y el cable conectado. Se borrar\xE1n para siempre todos los datos internos, incluidos historial, intenciones, im\xE1genes, vinculaciones y ajustes. La tarjeta microSD no se modificar\xE1. Mant\xE9n pulsado BOOT, pulsa brevemente RESET, suelta BOOT y vuelve a intentarlo."],
      ["Android \xB7 Ligar o ros\xE1rio", "Ligue apenas o ros\xE1rio novo com um cabo USB de dados. Autorize o acesso USB no Android. Mantenha a aplica\xE7\xE3o aberta e o cabo ligado. Todos os dados internos ser\xE3o apagados definitivamente, incluindo hist\xF3rico, inten\xE7\xF5es, imagens, emparelhamentos e defini\xE7\xF5es. O cart\xE3o microSD ficar\xE1 intacto. Mantenha BOOT premido, prima RESET brevemente, solte BOOT e tente novamente."],
      ["Android \xB7 Collega il rosario", "Collega solo il nuovo rosario con un cavo dati USB. Autorizza l\u2019accesso USB in Android. Lascia aperta l\u2019app e non scollegare il cavo. Tutti i dati interni saranno eliminati definitivamente, inclusi cronologia, intenzioni, immagini, abbinamenti e impostazioni. La scheda microSD rester\xE0 invariata. Tieni premuto BOOT, premi brevemente RESET, rilascia BOOT e riprova."],
      ["Android \xB7 USB", "Coniunge solum novum rosarium. Omnia in memoria interna delebuntur. Charta microSD integra manet. Da licentiam et exspecta finem probationis. Funem ne removeas."]
    ],
    "intention-schedule": [
      ["Intention wallpapers", words("en")("schedulePicture")],
      ["Bilder im Anliegen-Planer", words("de")("schedulePicture")],
      ["Obrazy intencji", words("pl")("schedulePicture")],
      ["Images des intentions", words("fr")("schedulePicture")],
      ["Im\xE1genes de las intenciones", words("es")("schedulePicture")],
      ["Imagens das inten\xE7\xF5es", words("pt")("schedulePicture")],
      ["Immagini delle intenzioni", words("it")("schedulePicture")],
      ["Imagines intentionum", words("la")("schedulePicture")]
    ],
    "files": [
      [
        "File browser",
        "On Android from 1.0.50, open the file browser to search internal files and a ready SD card. Refresh after changes. Shortcuts open wallpapers, updates, intentions, history or backup. Transfer progress stays visible at the top."
      ],
      [
        "Dateibrowser",
        "\xD6ffne unter Android ab 1.0.50 den Dateibrowser und durchsuche den internen Speicher und eine bereite SD-Karte. Aktualisiere die Liste nach \xC4nderungen. \xDCber die Schaltfl\xE4chen gelangst du zu Hintergr\xFCnden, Updates, Anliegen, Verlauf und Sicherung. Der \xDCbertragungsfortschritt bleibt oben sichtbar."
      ],
      [
        "Przegl\u0105darka plik\xF3w",
        "Na Androidzie od 1.0.50 otw\xF3rz przegl\u0105dark\u0119 plik\xF3w i przeszukaj pami\u0119\u0107 wewn\u0119trzn\u0105 oraz gotow\u0105 kart\u0119 SD. Po zmianach od\u015Bwie\u017C list\u0119. Skr\xF3ty prowadz\u0105 do te\u0142, aktualizacji, intencji, historii i kopii zapasowej. Post\u0119p przesy\u0142ania pozostaje u g\xF3ry."
      ],
      [
        "Explorateur de fichiers",
        "Sous Android d\xE8s la version 1.0.50, ouvrez l\u2019explorateur pour rechercher les fichiers internes et ceux de la carte SD pr\xEAte. Actualisez apr\xE8s modification. Les raccourcis ouvrent les fonds, mises \xE0 jour, intentions, historique et sauvegarde. La progression reste en haut."
      ],
      [
        "Explorador de archivos",
        "En Android desde 1.0.50 abre el explorador para buscar en la memoria interna y la SD preparada. Actualiza la lista tras los cambios. Los accesos abren fondos, actualizaciones, intenciones, historial y copias. El progreso se muestra arriba."
      ],
      [
        "Explorador de ficheiros",
        "No Android desde a vers\xE3o 1.0.50 abra o explorador para pesquisar na mem\xF3ria interna e no cart\xE3o SD pronto. Atualize a lista ap\xF3s altera\xE7\xF5es. Os atalhos abrem fundos, atualiza\xE7\xF5es, inten\xE7\xF5es, hist\xF3rico e c\xF3pias de seguran\xE7a. O progresso fica em cima."
      ],
      [
        "Gestione file",
        "Su Android dalla versione 1.0.50 apri Gestione file per cercare nella memoria interna e sulla SD pronta. Aggiorna dopo le modifiche. I collegamenti aprono sfondi, aggiornamenti, intenzioni, cronologia e backup. L\u2019avanzamento resta in alto."
      ],
      [
        "Index documentorum",
        "In Android a versione 1.0.50 aperi indicem documentorum ut in memoria interna et charta SD parata quaeras. Renova post mutationes. Compendia imagines, renovationes, intentiones, historiam et exemplaria aperiunt. Progressus supra manet."
      ]
    ],
    "prayer-wallpapers": [["Prayer wallpapers", "Available on Android from Companion v1.0.39 with firmware v1.76 or later. In Settings, turn on switching and select an installed image for each prayer. Divine Mercy starts with Jesus and Peace with Medjugorje. Open Individual mysteries to override I\u2013V. A manual selection updates the active assignment. Turn switching off to keep one image everywhere."], ["Gebetshintergr\xFCnde", "Unter Android ab Companion v1.0.39 mit Firmware v1.76 oder neuer verf\xFCgbar. Aktiviere in den Einstellungen \u201EMit dem Gebet wechseln\u201C und w\xE4hle pro Gebet ein installiertes Bild. F\xFCr die Barmherzigkeitskorone ist Jesus voreingestellt, f\xFCr den Friedensrosenkranz Medjugorje. Unter \u201EEinzelne Geheimnisse\u201C kannst du I\u2013V eigene Bilder geben. Ein manueller Bildwechsel bleibt f\xFCr die aktive Zuordnung gespeichert. Schalte den Wechsel aus, um ein Bild f\xFCr alle Gebete zu behalten."], ["T\u0142a modlitw", "Dost\u0119pne na Androidzie od wersji Companion v1.0.39 z oprogramowaniem urz\u0105dzenia v1.76 lub nowszym. W ustawieniach w\u0142\u0105cz zmian\u0119 t\u0142a i wybierz obraz z urz\u0105dzenia dla ka\u017Cdej modlitwy. Dla Koronki do Mi\u0142osierdzia domy\u015Blny jest Jezus, dla r\xF3\u017Ca\u0144ca pokoju Medjugorje. Tajemnicom I\u2013V mo\u017Cesz nada\u0107 osobne t\u0142a. R\u0119czna zmiana zast\u0119puje bie\u017C\u0105cy wyb\xF3r. Wy\u0142\u0105cz zmian\u0119 t\u0142a, aby zachowa\u0107 jeden obraz."], ["Fonds de pri\xE8re", "Disponible sur Android \xE0 partir de Companion v1.0.39 avec le micrologiciel v1.76 ou ult\xE9rieur. Dans les r\xE9glages, activez le changement de fond et choisissez une image install\xE9e par pri\xE8re. Par d\xE9faut, la Mis\xE9ricorde utilise J\xE9sus et la Paix Medjugorje. Vous pouvez choisir une autre image pour chaque myst\xE8re I \xE0 V. Un choix manuel reste associ\xE9 \xE0 la pri\xE8re en cours. D\xE9sactivez le changement pour garder une image partout."], ["Fondos de oraci\xF3n", "Disponible en Android a partir de Companion v1.0.39 con firmware v1.76 o posterior. En Ajustes, activa el cambio de fondo y elige una imagen instalada para cada oraci\xF3n. La Misericordia usa la imagen de Jes\xFAs y la Paz la de Medjugorje. Puedes elegir otro fondo para los misterios I a V. Un cambio manual se guarda para la oraci\xF3n actual. Desactiva el cambio para conservar una sola imagen."], ["Fundos de ora\xE7\xE3o", "Dispon\xEDvel no Android a partir do Companion v1.0.39 com firmware v1.76 ou posterior. Nas defini\xE7\xF5es, ative a mudan\xE7a de fundo e escolha uma imagem instalada por ora\xE7\xE3o. A Miseric\xF3rdia usa Jesus e a Paz usa Medjugorje. Pode escolher outro fundo para cada mist\xE9rio de I a V. A escolha manual fica guardada para a ora\xE7\xE3o atual. Desative a mudan\xE7a para manter uma \xFAnica imagem."], ["Sfondi di preghiera", "Disponibile su Android da Companion v1.0.39 con firmware v1.76 o successivo. Nelle impostazioni attiva il cambio dello sfondo e scegli un\u2019immagine installata per ogni preghiera. Per la Misericordia \xE8 preimpostato Ges\xF9, per la Pace Medjugorje. Puoi scegliere uno sfondo diverso per ogni mistero da I a V. La scelta manuale resta associata alla preghiera corrente. Disattiva il cambio per mantenere una sola immagine."], ["Imagines orationum", "In Android a versione Companion v1.0.39 cum versione instrumenti v1.76 vel recentiore, in configuratione mutationem imaginum activa et cuique orationi imaginem tribue. Pro Misericordia imago Iesu, pro Pace imago Medjugorje adhibetur. Mysteriis I\u2013V singulas imagines tribuere potes. Imago manu electa orationi servatur. Mutationem exstingue ut una imago semper maneat."]],
    "downloads": [
      ["Download optional content?", words("en")("startupAssets")],
      ["Zusatzinhalte laden?", words("de")("startupAssets")],
      ["Pobra\u0107 dodatkowe tre\u015Bci?", words("pl")("startupAssets")],
      ["T\xE9l\xE9charger les contenus facultatifs\u202F?", words("fr")("startupAssets")],
      ["\xBFDescargar contenido opcional?", words("es")("startupAssets")],
      ["Transferir conte\xFAdos opcionais?", words("pt")("startupAssets")],
      ["Scaricare i contenuti facoltativi?", words("it")("startupAssets")],
      ["Download optional content?", words("la")("startupAssets")]
    ],
    "app-settings": [
      ["App Settings", "Open the Companion download page on your phone. On Android, download the APK, open it and confirm installation. On iPhone, follow the TestFlight instructions on that page.\n\nChoose a language at first launch. Later, open the menu and choose App Settings to change the language or select Light, Dark or System. This changes only the phone interface."],
      ["App-Einstellungen", "\xD6ffne die Downloadseite auf deinem Smartphone. Lade unter Android die APK herunter, \xF6ffne sie und best\xE4tige die Installation. Auf dem iPhone findest du dort die Hinweise zur Teilnahme an TestFlight.\n\nW\xE4hle beim ersten Start deine Sprache. Sp\xE4ter kannst du unter \u201EApp-Einstellungen\u201C die Sprache \xE4ndern und zwischen Hell, Dunkel und System wechseln. Die Sprache des Rosenkranzes bleibt dabei unver\xE4ndert."],
      ["Ustawienia aplikacji", "Otw\xF3rz stron\u0119 pobierania na telefonie. Na Androidzie pobierz i otw\xF3rz plik APK, a nast\u0119pnie potwierd\u017A instalacj\u0119. Na iPhonie sprawd\u017A na tej stronie, jak wzi\u0105\u0107 udzia\u0142 w testach przez TestFlight.\n\nPrzy pierwszym uruchomieniu wybierz j\u0119zyk. W ustawieniach aplikacji mo\u017Cesz p\xF3\u017Aniej zmieni\u0107 j\u0119zyk i wybra\u0107 motyw jasny, ciemny lub systemowy. J\u0119zyk r\xF3\u017Ca\u0144ca pozostanie bez zmian."],
      ["R\xE9glages de l\u2019app", "Ouvrez la page de t\xE9l\xE9chargement sur le t\xE9l\xE9phone. Sous Android, t\xE9l\xE9chargez le fichier APK, ouvrez-le et confirmez l\u2019installation. Sur iPhone, consultez les indications pour participer \xE0 TestFlight.\n\nChoisissez une langue au premier lancement. Dans les r\xE9glages de l\u2019application, vous pourrez changer de langue et choisir le th\xE8me clair, sombre ou celui du syst\xE8me. La langue du chapelet reste inchang\xE9e."],
      ["Ajustes de la app", "Abre la p\xE1gina de descarga en el m\xF3vil. En Android, descarga el APK, \xE1brelo y confirma la instalaci\xF3n. En el iPhone, consulta las instrucciones de TestFlight en esa p\xE1gina.\n\nElige el idioma al iniciar la app por primera vez. En los ajustes de la app puedes cambiar el idioma y elegir el tema claro, oscuro o del sistema. El idioma del rosario se mantiene."],
      ["Defini\xE7\xF5es da app", "Abra a p\xE1gina de transfer\xEAncia no telem\xF3vel. No Android, descarregue o APK, abra o ficheiro e confirme a instala\xE7\xE3o. No iPhone, consulte as instru\xE7\xF5es para participar no TestFlight.\n\nEscolha o idioma ao abrir a aplica\xE7\xE3o pela primeira vez. Nas defini\xE7\xF5es da aplica\xE7\xE3o pode mudar o idioma e escolher o tema claro, escuro ou do sistema. O idioma do ros\xE1rio mant\xE9m-se."],
      ["Impostazioni app", "Apri la pagina di download sul telefono. Su Android scarica e apri il file APK, poi conferma l\u2019installazione. Su iPhone consulta le istruzioni per partecipare a TestFlight.\n\nScegli la lingua al primo avvio. Nelle impostazioni dell\u2019app puoi cambiare lingua e scegliere il tema chiaro, scuro o di sistema. La lingua del rosario resta invariata."],
      ["App Settings", "In telephono paginam applicationis aperi. In Android fasciculum APK deprome, aperi et institutionem confirma. In iPhone lege quomodo probationibus per TestFlight interesse possis.\n\nPrimo usu linguam elige. In App Settings postea linguam et speciem claram, obscuram vel systematis eligere potes. Lingua rosarii non mutatur."]
    ],
    "combined": [
      ["Read the combined totals", "The app adds the prayer times from the latest data for each rosary. Scroll down to see the totals. Averages remain averages. This view does not change the data on your rosaries."],
      ["Gemeinsame Gebetszeit", "Die App addiert die Gebetszeiten aus dem letzten Datenstand jedes Rosenkranzes. Scrolle zu \u201EGesamtzeiten\u201C. Die Durchschnittswerte oben bleiben Mittelwerte. Die Zusammenfassung ver\xE4ndert die Daten auf deinen Rosenkr\xE4nzen nicht."],
      ["\u0141\u0105czny czas modlitwy", "Aplikacja sumuje czasy modlitwy z ostatnich danych ka\u017Cdego r\xF3\u017Ca\u0144ca. Przewi\u0144 w d\xF3\u0142 do sum. U g\xF3ry nadal widzisz \u015Brednie. Ten widok nie zmienia danych na r\xF3\u017Ca\u0144cach."],
      ["Temps de pri\xE8re cumul\xE9", "L\u2019application additionne les dur\xE9es des derni\xE8res donn\xE9es de chaque chapelet. Faites d\xE9filer pour voir les totaux. Les moyennes restent en haut. Cet affichage ne modifie aucune donn\xE9e sur les chapelets."],
      ["Tiempo total de oraci\xF3n", "La app suma los tiempos de los \xFAltimos datos de cada rosario. Despl\xE1zate hacia abajo para ver los totales. Arriba se mantienen los promedios. Esta vista no modifica los datos de los rosarios."],
      ["Tempo total de ora\xE7\xE3o", "A aplica\xE7\xE3o soma os tempos dos dados mais recentes de cada ros\xE1rio. Desloque o ecr\xE3 para baixo para ver os totais. As m\xE9dias continuam no topo. Esta vista n\xE3o altera os dados dos ros\xE1rios."],
      ["Tempo di preghiera totale", "L\u2019app somma i tempi degli ultimi dati di ogni rosario. Scorri in basso per vedere i totali. Le medie restano in alto. La vista non modifica i dati sui rosari."],
      ["Tempora coniuncta", "Applicatio tempora precationis ex novissimis utriusque rosarii notitiis addit. Deorsum procede ad summas. Supra tempora media manent. Notitiae in rosariis non mutantur."]
    ],
    "sources": [
      ["Select the data source", "Connect each rosary in turn and refresh its device data. Once two have statistics, open Statistics \u2192 Rosary source. Select a single device or the last option, \u201CCombined statistics\u201D."],
      ["Datenquelle ausw\xE4hlen", "Verbinde beide Rosenkr\xE4nze nacheinander und tippe jeweils auf \u201EGer\xE4tedaten aktualisieren\u201C. Sobald f\xFCr beide Statistiken vorliegen, \xF6ffne \u201EStatistiken\u201C \u2192 \u201ERosenkranzquelle\u201C. W\xE4hle ein einzelnes Ger\xE4t oder f\xFCr alle Ger\xE4te den letzten Eintrag mit \u201EZusammengefasst\u201C."],
      ["Wyb\xF3r \u017Ar\xF3d\u0142a", "Po\u0142\u0105cz kolejno oba r\xF3\u017Ca\u0144ce i od\u015Bwie\u017C dane ka\u017Cdego z nich. Gdy oba maj\u0105 statystyki, otw\xF3rz Statystyki \u2192 \u0179r\xF3d\u0142o r\xF3\u017Ca\u0144ca. Wybierz jedno urz\u0105dzenie lub ostatni\u0105 pozycj\u0119 \u201E\u0141\u0105cznie\u201D."],
      ["Choisir la source", "Connectez chaque chapelet \xE0 tour de r\xF4le et actualisez ses donn\xE9es. Lorsque les deux ont des statistiques, ouvrez Statistiques \u2192 Source du rosaire. Choisissez un chapelet ou la derni\xE8re option \xAB Combin\xE9 \xBB."],
      ["Elegir la fuente", "Conecta cada rosario por turno y actualiza sus datos. Cuando haya estad\xEDsticas de ambos, abre Estad\xEDsticas \u2192 Fuente del rosario. Selecciona un dispositivo o la \xFAltima opci\xF3n, \xABCombinado\xBB."],
      ["Escolher a fonte", "Ligue cada ros\xE1rio \xE0 vez e atualize os dados. Quando ambos tiverem estat\xEDsticas, abra Estat\xEDsticas \u2192 Fonte do ros\xE1rio. Escolha um dispositivo ou a \xFAltima op\xE7\xE3o, \xABCombinado\xBB."],
      ["Scegliere l\u2019origine", "Collega a turno ciascun rosario e aggiorna i dati. Quando entrambi hanno statistiche, apri Statistiche \u2192 Origine rosario. Scegli un dispositivo o l\u2019ultima voce, \xABCombinato\xBB."],
      ["Fontem eligere", "Utrumque rosarium vicissim coniunge et notitias renova. Cum utriusque rationes adsint, aperi \xABStatistics\xBB et \xABRosary source\xBB. Elige unum rosarium aut \xABCombined statistics\xBB."]
    ],
    "paired": [
      ["Use two rosaries in turn", "Disconnect the first rosary without unpairing it. Scan for the second, connect and approve access on its screen. Both stay under \u201CPaired rosaries\u201D. Tap the link icon beside the one you want to use. Only one can be connected at a time."],
      ["Zwei Rosenkr\xE4nze im Wechsel", "Trenne die Verbindung zum ersten Rosenkranz, ohne ihn zu entkoppeln. Suche den zweiten, verbinde ihn und erlaube den Zugriff auf seinem Display. Beide bleiben unter \u201EGekoppelte Rosenkr\xE4nze\u201C gespeichert. Tippe auf das Kettensymbol beim gew\xFCnschten Ger\xE4t. Du kannst jeweils einen Rosenkranz verbinden."],
      ["Korzystanie z dw\xF3ch r\xF3\u017Ca\u0144c\xF3w", "Roz\u0142\u0105cz pierwszy r\xF3\u017Caniec bez usuwania parowania. Wyszukaj drugi, po\u0142\u0105cz go i zezw\xF3l na dost\u0119p na jego ekranie. Oba pozostan\u0105 na li\u015Bcie sparowanych r\xF3\u017Ca\u0144c\xF3w. Dotknij ikony \u0142a\u0144cucha obok wybranego urz\u0105dzenia. Jednocze\u015Bnie mo\u017Cna po\u0142\u0105czy\u0107 jeden r\xF3\u017Caniec."],
      ["Alterner entre deux chapelets", "D\xE9connectez le premier chapelet sans supprimer son jumelage. Recherchez le second, connectez-le et autorisez l\u2019acc\xE8s sur son \xE9cran. Les deux restent jumel\xE9s. Touchez le maillon \xE0 c\xF4t\xE9 du chapelet choisi. Un seul peut \xEAtre connect\xE9 \xE0 la fois."],
      ["Alternar dos rosarios", "Desconecta el primero sin desvincularlo. Busca el segundo, con\xE9ctalo y autoriza el acceso en su pantalla. Ambos quedan en la lista de rosarios vinculados. Toca el icono de cadena junto al que quieras usar. Solo puedes conectar uno a la vez."],
      ["Alternar entre dois ros\xE1rios", "Desligue o primeiro sem anular o emparelhamento. Procure o segundo, ligue-o e autorize o acesso no respetivo ecr\xE3. Ambos ficam emparelhados. Toque no \xEDcone da corrente junto do ros\xE1rio pretendido. S\xF3 pode ligar um de cada vez."],
      ["Alternare due rosari", "Disconnetti il primo senza rimuovere l\u2019abbinamento. Cerca il secondo, collegalo e autorizza l\u2019accesso sul suo schermo. Entrambi restano abbinati. Tocca la catena accanto al rosario desiderato. Puoi collegarne uno alla volta."],
      ["Duo rosaria alternatim adhibere", "Primum rosarium disiunge, servato vinculo. Alterum quaere et coniunge. In eius velo aditum permitte. In indice \xABPaired rosaries\xBB signum catenae iuxta rosarium electum tange. Unum tantum simul coniungitur."]
    ],
    "connection": [
      ["BLE Connection", "Turn on the rosary and Bluetooth on the phone. Open the menu, select BLE Connection and tap \u201CScan for rosaries\u201D. Allow Bluetooth or nearby device access if asked. Tap your device name and approve the first request on the rosary.\n\nWait for the connected status, then tap \u201CRefresh device data\u201D. If nothing appears, wake the rosary, disconnect any other active client and scan again. For a remembered device use the link icon beside its name.\n\nWith firmware 2.20 and Companion 1.0.60 or later, management and updates use the same Wi-Fi network as Dashboard, for example rosary-0abc. Approve the displayed network without entering a password. The app encrypts the connection.\n\nWith compatible firmware, enable Wi-Fi on Home or in the Bluetooth menu after pairing. Confirm the network prompt if asked and leave Bluetooth on. If the browser hotspot is active, turn it off first. Without the switch, continue using Bluetooth.\n\nThe rosary\u2019s Wi-Fi has no internet access. Online downloads may use mobile data and incur charges. If the link drops, the app tries to reconnect before sending. To use Bluetooth instead, turn Wi-Fi off in the app.\n\nThe C3 uses Bluetooth only. On rectangular models, the rosary\u2019s Wi-Fi settings show \u201CConnected to the app\u201D when the app is connected."],
      ["BLE-Verbindung", "Schalte den Rosenkranz und Bluetooth am Handy ein. \xD6ffne im Men\xFC \u201EBLE-Verbindung\u201C und tippe auf \u201ENach Rosenkr\xE4nzen suchen\u201C. Erlaube bei Nachfrage den Zugriff auf Bluetooth oder Ger\xE4te in der N\xE4he. Tippe auf den passenden Ger\xE4tenamen und best\xE4tige die erste Verbindung am Rosenkranz.\n\nWarte auf \u201EVerbunden\u201C und tippe auf \u201EGer\xE4tedaten aktualisieren\u201C. Bleibt die Liste leer, wecke den Rosenkranz auf, trenne bestehende Verbindungen etwa zum Dashboard und suche erneut. Bei einem bekannten Ger\xE4t gen\xFCgt das Kettensymbol neben dem Namen.\n\nAb Firmware 2.20 nutzt Companion ab Version 1.0.60 f\xFCr Verwaltung und Updates dasselbe WLAN wie das Dashboard, zum Beispiel rosary-0abc. Best\xE4tige das angezeigte Netz ohne Passwort. Die App verschl\xFCsselt die \xDCbertragung.\n\nBei passender Firmware kannst du nach dem Koppeln auf der Startseite oder unter BLE-Verbindung WLAN einschalten. Best\xE4tige bei Bedarf die Netzwerkanfrage und lass Bluetooth eingeschaltet. Schalte den Browser-Hotspot am Ger\xE4t vorher aus. Fehlt der Schalter, nutze weiter Bluetooth.\n\nDas WLAN des Rosenkranzes bietet keinen Internetzugang. Downloads k\xF6nnen mobile Daten verbrauchen und Kosten verursachen. Bei einer Unterbrechung versucht die App vor dem Senden, WLAN wiederherzustellen. F\xFCr eine \xDCbertragung per Bluetooth schalte WLAN in der App aus.\n\nDer C3 nutzt ausschlie\xDFlich Bluetooth. Auf den rechteckigen Modellen steht in den WLAN-Einstellungen des Rosenkranzes nach erfolgreicher Verbindung \u201EMit der App verbunden\u201C."],
      ["Po\u0142\u0105czenie BLE", "W\u0142\u0105cz r\xF3\u017Caniec i Bluetooth w telefonie. Otw\xF3rz po\u0142\u0105czenie BLE i wybierz \u201ESzukaj r\xF3\u017Ca\u0144c\xF3w\u201D. Zezw\xF3l na dost\u0119p do Bluetooth lub urz\u0105dze\u0144 w pobli\u017Cu. Dotknij nazwy urz\u0105dzenia i zatwierd\u017A pierwsze po\u0142\u0105czenie na r\xF3\u017Ca\u0144cu.\n\nPo po\u0142\u0105czeniu wybierz \u201EOd\u015Bwie\u017C dane urz\u0105dzenia\u201D. Gdy lista jest pusta, wybud\u017A r\xF3\u017Caniec, roz\u0142\u0105cz inne aktywne po\u0142\u0105czenia i pon\xF3w wyszukiwanie. Przy znanym urz\u0105dzeniu u\u017Cyj ikony \u0142\u0105cza.\n\nOd wersji 2.20 oprogramowania i wersji 1.0.60 aplikacji Companion zarz\u0105dzanie i aktualizacje u\u017Cywaj\u0105 tej samej sieci Wi-Fi co panel, np. rosary-0abc. Potwierd\u017A wybran\u0105 sie\u0107 bez has\u0142a. Aplikacja szyfruje transmisj\u0119.\n\nJe\u015Bli oprogramowanie urz\u0105dzenia na to pozwala, po sparowaniu w\u0142\u0105cz Wi-Fi na ekranie g\u0142\xF3wnym lub w menu Bluetooth. W razie potrzeby potwierd\u017A po\u0142\u0105czenie z sieci\u0105. Pozostaw Bluetooth w\u0142\u0105czony. Najpierw wy\u0142\u0105cz hotspot przegl\u0105darki. Je\u015Bli nie widzisz prze\u0142\u0105cznika, korzystaj nadal z Bluetooth.\n\nSie\u0107 Wi-Fi r\xF3\u017Ca\u0144ca nie zapewnia dost\u0119pu do internetu. Pobieranie mo\u017Ce zu\u017Cywa\u0107 dane kom\xF3rkowe i wi\u0105za\u0107 si\u0119 z kosztami. Po przerwie aplikacja pr\xF3buje wznowi\u0107 po\u0142\u0105czenie przed wys\u0142aniem. Aby wys\u0142a\u0107 dane przez Bluetooth, wy\u0142\u0105cz Wi-Fi w aplikacji.\n\nModel C3 korzysta wy\u0142\u0105cznie z Bluetooth. Po po\u0142\u0105czeniu w ustawieniach Wi-Fi prostok\u0105tnego r\xF3\u017Ca\u0144ca pojawi si\u0119 komunikat \u201EPo\u0142\u0105czono z aplikacj\u0105\u201D."],
      ["Connexion BLE", "Allumez le chapelet et activez le Bluetooth du t\xE9l\xE9phone. Dans le menu BLE, touchez \xAB Rechercher des rosaires \xBB. Autorisez l\u2019acc\xE8s Bluetooth ou aux appareils \xE0 proximit\xE9. Choisissez le bon nom et acceptez la premi\xE8re demande sur le chapelet.\n\nUne fois connect\xE9, touchez \xAB Actualiser les donn\xE9es \xBB. Si la liste est vide, r\xE9veillez le chapelet, fermez les autres connexions et relancez la recherche. Pour un appareil m\xE9moris\xE9, touchez le symbole de lien.\n\nAvec le micrologiciel 2.20 et Companion 1.0.60 ou ult\xE9rieur, la gestion et les mises \xE0 jour utilisent le m\xEAme r\xE9seau Wi-Fi que le tableau de bord, par exemple rosary-0abc. Acceptez le r\xE9seau indiqu\xE9 sans mot de passe. L\u2019application chiffre la connexion.\n\nSi le micrologiciel le permet, activez le Wi-Fi apr\xE8s le jumelage sur l\u2019accueil ou dans le menu Bluetooth. Confirmez la connexion si n\xE9cessaire et gardez le Bluetooth activ\xE9. D\xE9sactivez d\u2019abord le point d\u2019acc\xE8s du navigateur. Sans interrupteur, continuez en Bluetooth.\n\nLe Wi-Fi du chapelet ne donne pas acc\xE8s \xE0 Internet. Les t\xE9l\xE9chargements peuvent utiliser les donn\xE9es mobiles et entra\xEEner des frais. Apr\xE8s une coupure, l\u2019application tente de se reconnecter avant l\u2019envoi. Pour utiliser le Bluetooth, d\xE9sactivez le Wi-Fi dans l\u2019application.\n\nLe C3 utilise uniquement le Bluetooth. Une fois la connexion \xE9tablie, les r\xE9glages Wi-Fi des mod\xE8les rectangulaires indiquent \xAB Connect\xE9 \xE0 l\u2019application \xBB."],
      ["Conexi\xF3n BLE", "Enciende el rosario y activa el Bluetooth del m\xF3vil. En la conexi\xF3n BLE pulsa \xABBuscar rosarios\xBB. Permite el acceso a Bluetooth o a dispositivos cercanos. Toca el nombre correcto y acepta la primera conexi\xF3n en el rosario.\n\nCuando est\xE9 conectado, pulsa \xABActualizar datos\xBB. Si no aparece, activa la pantalla del rosario, cierra otras conexiones y busca de nuevo. Para un dispositivo guardado, usa el icono de enlace.\n\nDesde el firmware 2.20 y Companion 1.0.60, la gesti\xF3n y las actualizaciones usan la misma red Wi-Fi que el panel, por ejemplo rosary-0abc. Confirma la red indicada sin contrase\xF1a. La aplicaci\xF3n cifra la conexi\xF3n.\n\nCon firmware compatible, activa la wifi tras el emparejamiento en Inicio o en el men\xFA Bluetooth. Confirma la conexi\xF3n si se solicita y deja el Bluetooth encendido. Desactiva antes el punto de acceso del navegador. Si no aparece el interruptor, sigue usando Bluetooth.\n\nLa wifi del rosario no da acceso a internet. Las descargas pueden consumir datos m\xF3viles y generar costes. Si se corta la conexi\xF3n, la aplicaci\xF3n intenta restablecerla antes del env\xEDo. Para enviar por Bluetooth, desactiva la wifi en la aplicaci\xF3n.\n\nEl C3 solo usa Bluetooth. Al conectarse, los modelos rectangulares muestran \xABConectado a la aplicaci\xF3n\xBB en los ajustes de wifi del rosario."],
      ["Liga\xE7\xE3o BLE", "Ligue o ros\xE1rio e ative o Bluetooth do telem\xF3vel. Na liga\xE7\xE3o BLE toque em \xABProcurar ros\xE1rios\xBB. Autorize o acesso ao Bluetooth ou a dispositivos pr\xF3ximos. Escolha o nome correto e aceite o primeiro pedido no ros\xE1rio.\n\nDepois da liga\xE7\xE3o, toque em \xABAtualizar dados\xBB. Se a lista estiver vazia, ative o ecr\xE3 do ros\xE1rio, desligue outras liga\xE7\xF5es e repita a pesquisa. Para um dispositivo guardado use o \xEDcone de liga\xE7\xE3o.\n\nA partir do firmware 2.20 e do Companion 1.0.60, a gest\xE3o e as atualiza\xE7\xF5es usam a mesma rede Wi-Fi do painel, por exemplo rosary-0abc. Confirme a rede indicada sem palavra-passe. A aplica\xE7\xE3o cifra a liga\xE7\xE3o.\n\nCom firmware compat\xEDvel, ativa o Wi-Fi ap\xF3s o emparelhamento no ecr\xE3 inicial ou no menu Bluetooth. Confirma a liga\xE7\xE3o se necess\xE1rio e mant\xE9m o Bluetooth ativo. Desativa primeiro o ponto de acesso do navegador. Se o interruptor n\xE3o aparecer, continua a usar o Bluetooth.\n\nA rede Wi-Fi do ter\xE7o n\xE3o d\xE1 acesso \xE0 internet. As transfer\xEAncias podem usar dados m\xF3veis e implicar custos. Se o sinal falhar, a aplica\xE7\xE3o tenta restabelecer a liga\xE7\xE3o antes do envio. Para enviar por Bluetooth, desativa o Wi-Fi na aplica\xE7\xE3o.\n\nO C3 usa apenas Bluetooth. Ap\xF3s a liga\xE7\xE3o, os modelos retangulares mostram \xABLigado \xE0 aplica\xE7\xE3o\xBB nas defini\xE7\xF5es de Wi-Fi do ter\xE7o."],
      ["Connessione BLE", "Accendi il rosario e attiva il Bluetooth del telefono. In Connessione BLE tocca \xABCerca rosari\xBB. Consenti l\u2019accesso al Bluetooth o ai dispositivi vicini. Tocca il nome corretto e approva la prima richiesta sul rosario.\n\nUna volta connesso, tocca \xABAggiorna dati dispositivo\xBB. Se l\u2019elenco \xE8 vuoto, riattiva lo schermo del rosario, chiudi le altre connessioni e ripeti la ricerca. Per un dispositivo salvato usa l\u2019icona del collegamento.\n\nDal firmware 2.20 e da Companion 1.0.60, la gestione e gli aggiornamenti usano la stessa rete Wi-Fi del pannello, per esempio rosary-0abc. Conferma la rete indicata senza password. L\u2019app cifra la connessione.\n\nCon firmware compatibile, dopo l\u2019abbinamento attiva il Wi-Fi nella schermata iniziale o nel menu Bluetooth. Se richiesto, conferma la connessione e lascia attivo il Bluetooth. Disattiva prima l\u2019hotspot del browser. Se il selettore non appare, continua a usare il Bluetooth.\n\nIl Wi-Fi del rosario non offre accesso a Internet. I download possono usare dati mobili a pagamento. Se la connessione si interrompe, l\u2019app tenta di ripristinarla prima di inviare i dati. Per usare il Bluetooth, disattiva il Wi-Fi nell\u2019app.\n\nIl C3 usa solo il Bluetooth. A connessione stabilita, i modelli rettangolari mostrano \xABConnesso all\u2019app\xBB nelle impostazioni Wi-Fi del rosario."],
      ["BLE Connection", "Accende rosarium et Bluetooth in telephono. In BLE Connection preme \xABScan for rosaries\xBB. Permitte accessum ad instrumenta propinqua, tange nomen et primam coniunctionem in rosario confirma.\n\nConiunctione facta preme \xABRefresh device data\xBB. Si nihil apparet, excita rosarium, alias coniunctiones solve et iterum quaere. Ad instrumentum iam cognitum elige signum catenae.\n\nA versione 2.20 cum Companion 1.0.60 vel recentiore eodem reti Wi-Fi ac tabula ad rosarium administrandum et renovandum uteris, exempli gratia rosary-0abc. Rete indicatum sine tessera confirma. Applicatio data cifris protegit.\n\nSi programma rosarii sinit, post coniunctionem Wi-Fi in pagina prima vel in indice Bluetooth activa. Si opus est, nexum confirma. Bluetooth activum maneat. Prius rete navigatoris exstingue. Si optio deest, Bluetooth uti perge.\n\nRete Wi-Fi rosarii aditum ad interrete non praebet. Si quid ex interreti detrahis, usus retis telephonici pecuniam constare potest. Si nexus interrumpitur, programma eum ante transmissionem restituere conatur. Ut per Bluetooth mittas, Wi-Fi in programmate exstingue.\n\nExemplar C3 solo Bluetooth utitur. Nexu constituto, in rosariis rectangulis sub Wi-Fi legitur \xABCum applicatione coniunctum\xBB."]
    ],
    "home": [
      ["Home", "When connected, tap the rosary on Home to open Live view. When disconnected, the Marian logo appears instead.\n\nThe top strip shows the device name, signal and battery when available. Tap it to check the connection. Swipe down on Home to refresh.\n\nUse the bottom bar for Home, Live view and History. More opens the full menu. On a tablet use the sidebar. With several rosaries, check which source is selected before comparing totals. Offline values come from the last sync."],
      ["Startseite", "Bei bestehender Verbindung siehst du deinen Rosenkranz auf der Startseite. Tippe darauf, um die Live-Ansicht zu \xF6ffnen. Ohne Verbindung siehst du das Marien-Logo.\n\nOben siehst du Ger\xE4tenamen, Signalst\xE4rke und Akkustand, soweit verf\xFCgbar. Tippe auf die Leiste, um die Verbindung zu pr\xFCfen. Ziehe die Startseite nach unten, um die Daten zu aktualisieren.\n\nUnten erreichst du Startseite, Live-Ansicht und Verlauf. \xDCber \u201EMehr\u201C \xF6ffnest du das ganze Men\xFC. Auf dem Tablet findest du es seitlich. Pr\xFCfe bei mehreren Rosenkr\xE4nzen die gew\xE4hlte Quelle, bevor du Summen vergleichst. Offline siehst du den letzten synchronisierten Stand."],
      ["Strona g\u0142\xF3wna", "Po po\u0142\u0105czeniu dotknij r\xF3\u017Ca\u0144ca na ekranie g\u0142\xF3wnym, aby otworzy\u0107 podgl\u0105d na \u017Cywo. Bez po\u0142\u0105czenia wida\u0107 znak Maryi.\n\nG\xF3rny pasek pokazuje nazw\u0119, sygna\u0142 i poziom baterii. Dotknij go, aby sprawdzi\u0107 po\u0142\u0105czenie. Przeci\u0105gnij ekran g\u0142\xF3wny w d\xF3\u0142, aby od\u015Bwie\u017Cy\u0107 dane.\n\nNa dole znajdziesz ekran g\u0142\xF3wny, podgl\u0105d, histori\u0119 i pe\u0142ne menu pod trzema kropkami. Na tablecie u\u017Cyj panelu bocznego. Przy kilku r\xF3\u017Ca\u0144cach sprawd\u017A \u017Ar\xF3d\u0142o danych. Bez po\u0142\u0105czenia wida\u0107 ostatnio zsynchronizowane dane."],
      ["Accueil", "Une fois connect\xE9, touchez le chapelet sur l\u2019accueil pour ouvrir la vue en direct. Sans connexion, le monogramme de Marie appara\xEEt.\n\nLa barre sup\xE9rieure affiche le nom, le signal et la batterie. Touchez-la pour v\xE9rifier la connexion. Tirez l\u2019accueil vers le bas pour actualiser.\n\nEn bas, ouvrez l\u2019accueil, la vue en direct ou l\u2019historique. Les trois points donnent acc\xE8s au menu complet. Sur tablette, utilisez le volet lat\xE9ral. V\xE9rifiez la source si vous avez plusieurs chapelets. Hors ligne, vous voyez la derni\xE8re synchronisation."],
      ["Inicio", "Con el dispositivo conectado, pulsa el rosario en Inicio para abrir la vista en directo. Sin conexi\xF3n aparece el s\xEDmbolo de Mar\xEDa.\n\nLa barra superior muestra el nombre, la se\xF1al y la bater\xEDa. T\xF3cala para revisar la conexi\xF3n. Desliza hacia abajo en Inicio para actualizar.\n\nAbajo tienes Inicio, la vista en vivo y el historial. Los tres puntos abren el men\xFA completo. En una tableta usa la barra lateral. Si tienes varios rosarios, revisa la fuente elegida. Sin conexi\xF3n ves la \xFAltima sincronizaci\xF3n."],
      ["In\xEDcio", "Com o dispositivo ligado \xE0 aplica\xE7\xE3o, toca no ros\xE1rio no ecr\xE3 inicial para abrir a vista em direto. Sem liga\xE7\xE3o aparece o s\xEDmbolo de Maria.\n\nA barra superior mostra o nome, o sinal e a bateria. Toque nela para verificar a liga\xE7\xE3o. Arraste a p\xE1gina inicial para baixo para atualizar.\n\nEm baixo encontra o in\xEDcio, a vista em direto e o hist\xF3rico. Os tr\xEAs pontos abrem o menu completo. No tablet use a barra lateral. Se tiver v\xE1rios ros\xE1rios, confirme a origem dos dados. Sem liga\xE7\xE3o v\xEA a \xFAltima sincroniza\xE7\xE3o."],
      ["Home", "Quando il rosario \xE8 connesso, toccalo nella schermata iniziale per aprire la vista in diretta. Senza connessione appare il simbolo di Maria.\n\nLa barra in alto mostra nome, segnale e batteria. Toccala per verificare la connessione. Trascina la Home verso il basso per aggiornare.\n\nIn basso trovi Home, vista live e cronologia. I tre puntini aprono il menu completo. Sul tablet usa la barra laterale. Se hai pi\xF9 rosari, verifica la fonte dei dati. Offline vedi i dati dell\u2019ultima sincronizzazione."],
      ["Home", "Rosario coniuncto, tange eius imaginem in pagina prima ut statum praesentem videas. Sine nexu signum Mariae apparet.\n\nIn parte superiore nomen, signum et vim pilae vides. Tange eam ad nexum inspiciendum. Trahe paginam Home deorsum ut data renoventur.\n\nInfra elige Home, Live view, History vel tria puncta ad omnes partes aperiendas. In tabula utere indice laterali. Si plura rosaria habes, fontem inspice. Sine nexu ultima data servata vides."]
    ],
    "device": [
      ["Live view", "The preview shows the status icons and recognises gallery pictures on the SD card too. The Wi-Fi icon in the app\u2019s status bar confirms an active Wi-Fi connection.\n\nOpen Live view while connected. Advance one bead on the rosary and watch the highlighted bead move. Pull down to refresh if it stays still. The preview follows the connected display shape and device language. Recognized gallery images appear in the preview. Personal or unknown images have a neutral background."],
      ["Live-Ansicht", "Die Vorschau zeigt die Statussymbole und erkennt Galeriebilder auch auf der SD-Karte. Das WLAN-Symbol in der Statusleiste der App best\xE4tigt die aktive WLAN-Verbindung.\n\n\xD6ffne die Live-Ansicht bei bestehender Verbindung. Gehe am Rosenkranz eine Perle weiter und beobachte die Markierung auf dem Handy. Bleibt sie stehen, ziehe die Ansicht zum Aktualisieren nach unten. Form und Gebetstext richten sich nach dem verbundenen Ger\xE4t. Die Vorschau zeigt erkannte Galeriebilder. Bei eigenen oder unbekannten Bildern bleibt der Hintergrund neutral."],
      ["Widok na \u017Cywo", "Podgl\u0105d pokazuje ikony stanu i rozpoznaje obrazy z galerii r\xF3wnie\u017C na karcie SD. Ikona Wi-Fi na pasku stanu aplikacji potwierdza aktywne po\u0142\u0105czenie Wi-Fi.\n\nOtw\xF3rz podgl\u0105d po po\u0142\u0105czeniu. Przejd\u017A do nast\u0119pnego paciorka na r\xF3\u017Ca\u0144cu i sprawd\u017A, czy przesun\u0119\u0142o si\u0119 zaznaczenie. W razie potrzeby przeci\u0105gnij w d\xF3\u0142. Kszta\u0142t ekranu i j\u0119zyk zale\u017C\u0105 od urz\u0105dzenia. Podgl\u0105d pokazuje rozpoznane tapety z galerii. W\u0142asne lub nieznane zdj\u0119cia zast\u0119puje neutralne t\u0142o."],
      ["Vue en direct", "L\u2019aper\xE7u affiche les ic\xF4nes d\u2019\xE9tat et reconna\xEEt aussi les images de la galerie sur la carte SD. L\u2019ic\xF4ne Wi-Fi dans la barre d\u2019\xE9tat de l\u2019application confirme la connexion Wi-Fi.\n\nOuvrez la vue en direct apr\xE8s la connexion. Avancez d\u2019un grain sur le chapelet et observez le rep\xE8re. S\u2019il reste immobile, tirez vers le bas pour actualiser. La forme de l\u2019\xE9cran et la langue suivent l\u2019appareil. L\u2019aper\xE7u affiche les images reconnues de la galerie. Le fond reste neutre pour les images personnelles ou inconnues."],
      ["Vista en directo", "La vista previa muestra los iconos de estado y reconoce tambi\xE9n las im\xE1genes de la galer\xEDa en la tarjeta SD. El icono de Wi-Fi en la barra de estado de la aplicaci\xF3n confirma que la conexi\xF3n est\xE1 activa.\n\nAbre la vista en vivo con el rosario conectado. Avanza una cuenta y observa la marca. Si no cambia, desliza hacia abajo para actualizar. La forma de la pantalla y el idioma corresponden al dispositivo. La vista muestra las im\xE1genes reconocidas de la galer\xEDa. Para fotos personales o desconocidas, el fondo es neutro."],
      ["Vista em direto", "A pr\xE9-visualiza\xE7\xE3o mostra os \xEDcones de estado e reconhece tamb\xE9m as imagens da galeria no cart\xE3o SD. O \xEDcone de Wi-Fi na barra de estado da aplica\xE7\xE3o confirma a liga\xE7\xE3o Wi-Fi.\n\nAbra a vista em direto com o ros\xE1rio ligado. Avance uma conta e observe a marca. Se n\xE3o mudar, arraste para baixo para atualizar. O formato do ecr\xE3 e o idioma seguem o dispositivo. A pr\xE9-visualiza\xE7\xE3o mostra as imagens reconhecidas da galeria. Para imagens pessoais ou desconhecidas, o fundo \xE9 neutro."],
      ["Vista live", "L\u2019anteprima mostra le icone di stato e riconosce le immagini della galleria anche sulla scheda SD. L\u2019icona Wi-Fi nella barra di stato dell\u2019app conferma la connessione Wi-Fi.\n\nApri la vista live con il rosario connesso. Avanza di un grano e osserva il punto evidenziato. Se resta fermo, trascina verso il basso. Forma dello schermo e lingua seguono il dispositivo. L\u2019anteprima mostra le immagini riconosciute della galleria. Per le immagini personali o sconosciute lo sfondo \xE8 neutro."],
      ["Live view", "In imagine praevia signa status et imagines e porticu etiam in scheda SD servantur et ostenduntur. Signum Wi-Fi in summo applicationis nexum activum indicat.\n\nConiuncto rosario aperi Live view. Ad granum sequens progredere et signum observa. Si manet, deorsum trahe. Forma et lingua instrumentum sequuntur. Imagines notae ex collectione monstrantur. Pro imaginibus privatis vel ignotis fundus simplex manet."]
    ],
    "remote": [
      ["Remote Control", "Choose Remote Control to operate the rosary. Tap or swipe on the touch surface, or use the arrows and centre key. Try one gesture and check the response on the device. Only controls supported by its firmware appear."],
      ["Fernsteuerung", "\xD6ffne \u201EFernsteuerung\u201C, um den Rosenkranz zu bedienen. Tippe oder wische auf der Touchfl\xE4che oder nutze die Pfeile und die mittlere Taste. Probiere zun\xE4chst eine einzelne Geste aus und pr\xFCfe die Reaktion am Ger\xE4t. Welche Bedienelemente erscheinen, h\xE4ngt von der Firmware ab."],
      ["Zdalne sterowanie", "Wybierz zdalne sterowanie. Dotknij pola lub przesu\u0144 po nim palcem albo u\u017Cyj strza\u0142ek i \u015Brodkowego przycisku. Sprawd\u017A reakcj\u0119 r\xF3\u017Ca\u0144ca po jednym ge\u015Bcie. Dost\u0119pne elementy zale\u017C\u0105 od oprogramowania urz\u0105dzenia."],
      ["T\xE9l\xE9commande", "Ouvrez la t\xE9l\xE9commande. Touchez la surface tactile ou balayez-la, ou utilisez les fl\xE8ches et la touche centrale. V\xE9rifiez le r\xE9sultat sur le chapelet apr\xE8s un geste. Les commandes d\xE9pendent du micrologiciel."],
      ["Control remoto", "Abre el control remoto. Toca o desliza el dedo en la superficie t\xE1ctil o usa las flechas y el bot\xF3n central. Comprueba el resultado en el rosario tras un gesto. Los controles dependen del firmware."],
      ["Controlo remoto", "Abra o controlo remoto. Toque ou deslize na superf\xEDcie t\xE1til ou use as setas e o bot\xE3o central. Confirme a resposta no ros\xE1rio ap\xF3s um gesto. Os comandos dependem do firmware."],
      ["Controllo remoto", "Apri il controllo remoto. Tocca o scorri sulla superficie tattile oppure usa le frecce e il tasto centrale. Verifica la risposta del rosario dopo un gesto. I comandi dipendono dal firmware."],
      ["Remote Control", "Aperi Remote Control. Tange superficiem aut digitum per eam trahe. Sagittis quoque et clave media uti potes. Post unum gestum effectum in rosario inspice. Instrumenta diversa diversa praebent."]
    ],
    "settings": [
      ["Device Settings", "Connect before changing device settings. Choose whether to resume the last prayer or start with a preset mystery. Check the effect of one change before the next.\n\nAdjust display and wallpaper brightness separately. Choose the idle shutdown time. Pull down to read the values back from the rosary.\n\nOn new rectangular models with firmware 1.81 or later, display and wallpaper brightness both start at 50%. Updates keep saved values. A dash means the reading is unavailable. Reconnect and sync again. A reading of 0% is valid."],
      ["Ger\xE4teeinstellungen", "Verbinde den Rosenkranz und w\xE4hle, ob du das letzte Gebet fortsetzen oder mit einem festen Geheimnis beginnen m\xF6chtest. Pr\xFCfe nach jeder \xC4nderung die Wirkung am Ger\xE4t.\n\nDie Helligkeit des Displays und die des Hintergrundbildes lassen sich getrennt regeln. Lege fest, wann sich das Ger\xE4t bei Inaktivit\xE4t ausschalten soll. Ziehe die Seite nach unten, um die aktuellen Werte erneut auszulesen.\n\nBei neuen rechteckigen Modellen sind Display und Hintergrund ab Firmware 1.81 auf jeweils 50 % eingestellt. Updates behalten gespeicherte Werte bei. Ein Strich bedeutet, dass der Wert fehlt. Verbinde dich erneut und synchronisiere noch einmal. 0 % ist ein g\xFCltiger Wert."],
      ["Ustawienia urz\u0105dzenia", "Po\u0142\u0105cz r\xF3\u017Caniec. Wybierz wznawianie ostatniej modlitwy albo sta\u0142\u0105 tajemnic\u0119 na start. Sprawd\u017A efekt na urz\u0105dzeniu.\n\nUstaw osobno jasno\u015B\u0107 ekranu i tapety oraz czas do wy\u0142\u0105czenia. Przeci\u0105gnij w d\xF3\u0142, aby odczyta\u0107 warto\u015Bci ponownie.\n\nW nowych prostok\u0105tnych modelach od wersji 1.81 jasno\u015B\u0107 ekranu i tapety wynosi domy\u015Blnie po 50%. Aktualizacja zachowuje ustawienia. Kreska oznacza brak odczytu. Po\u0142\u0105cz si\u0119 i zsynchronizuj ponownie. 0% jest prawid\u0142ow\u0105 warto\u015Bci\u0105."],
      ["R\xE9glages de l\u2019appareil", "Connectez le chapelet. Choisissez de reprendre la derni\xE8re pri\xE8re ou de commencer par un myst\xE8re pr\xE9d\xE9fini. V\xE9rifiez le r\xE9sultat sur l\u2019appareil.\n\nR\xE9glez s\xE9par\xE9ment la luminosit\xE9 de l\u2019\xE9cran et celle du fond. Choisissez le d\xE9lai d\u2019arr\xEAt automatique. Tirez vers le bas pour relire les valeurs.\n\nSur les nouveaux mod\xE8les rectangulaires avec le firmware 1.81 ou ult\xE9rieur, la luminosit\xE9 de l\u2019\xE9cran et du fond est r\xE9gl\xE9e \xE0 50 %. Les mises \xE0 jour conservent les r\xE9glages. Un tiret indique une valeur indisponible. Reconnectez-vous et relancez la synchronisation. 0 % est une valeur valide."],
      ["Ajustes del dispositivo", "Conecta el rosario. Elige entre reanudar la \xFAltima oraci\xF3n y empezar con un misterio fijo. Comprueba el resultado en el dispositivo.\n\nAjusta por separado el brillo de la pantalla y del fondo. Elige el tiempo de apagado autom\xE1tico. Desliza hacia abajo para volver a leer los valores.\n\nEn los modelos rectangulares nuevos con firmware 1.81 o posterior, el brillo de la pantalla y del fondo empieza al 50 %. Las actualizaciones conservan los ajustes. Un guion indica que falta la lectura. Vuelve a conectar y sincronizar. El 0 % es un valor v\xE1lido."],
      ["Defini\xE7\xF5es do dispositivo", "Ligue o ros\xE1rio. Escolha entre retomar a \xFAltima ora\xE7\xE3o e come\xE7ar com um mist\xE9rio predefinido. Confira o resultado no dispositivo.\n\nAjuste separadamente o brilho do ecr\xE3 e do fundo. Escolha o tempo at\xE9 desligar. Arraste para baixo para voltar a ler os valores.\n\nNos novos modelos retangulares com firmware 1.81 ou posterior, o brilho do ecr\xE3 e do fundo come\xE7a nos 50 %. As atualiza\xE7\xF5es mant\xEAm os valores guardados. Um tra\xE7o indica que falta a leitura. Volta a ligar e sincroniza de novo. 0 % \xE9 um valor v\xE1lido."],
      ["Impostazioni dispositivo", "Connetti il rosario. Scegli se riprendere l\u2019ultima preghiera o iniziare con un mistero predefinito. Controlla il risultato sul dispositivo.\n\nRegola separatamente la luminosit\xE0 dello schermo e dello sfondo. Imposta il tempo di spegnimento automatico. Trascina verso il basso per rileggere i valori.\n\nNei nuovi modelli rettangolari con firmware 1.81 o successivo, la luminosit\xE0 dello schermo e dello sfondo \xE8 impostata al 50%. Gli aggiornamenti mantengono i valori salvati. Un trattino indica una lettura mancante. Riconnetti il dispositivo e sincronizza di nuovo. 0% \xE8 un valore valido."],
      ["Device Settings", "Rosarium coniunge. Elige utrum orationem pergas an a mysterio definito incipias. Effectum inspice.\n\nLucem imaginis et lucem totius scrinii separatim tempera. Tempus ante exstinctionem elige. Deorsum trahe ut valores relegas.\n\nIn novis rosariis rectangulis a versione 1.81 claritas veli et imaginis initio est 50 %. Cum programma renovatur, optiones servatae manent. Lineola indicat valorem deesse. Rosarium iterum coniunge et data denuo lege. Etiam 0 % valet."]
    ],
    "installed": [
      ["Installed wallpapers", "Dashed circles mark free slots. Tap a thumbnail to open an image. An arrow marks an unknown file. Details shows file names. Deletion requires confirmation and at least one internal file must remain.\n\nWith compatible firmware, switch individual or all wallpapers on or off in internal storage and on microSD. Before disabling assigned images, check the prayers and individual mysteries listed. Keep assigned images active or confirm deactivation. Assignments are saved for when you switch the images back on."],
      ["Installierte Hintergrundbilder", "Gestrichelte Kreise markieren freie Pl\xE4tze. Tippe auf eine Vorschau, um ein Bild zu \xF6ffnen. Ein Pfeil kennzeichnet unbekannte Dateien. Unter \u201EDetails\u201C findest du die Dateinamen. Das L\xF6schen best\xE4tigst du separat. Eine interne Datei muss bleiben.\n\nMit passender Firmware kannst du einzelne oder alle Bilder im internen Speicher und auf der SD-Karte ein- oder ausschalten. Vor dem Deaktivieren siehst du die betroffenen Gebete und einzelnen Geheimnisse. Mit \u201EZugeordnete aktiv lassen\u201C sch\xFCtzt du diese Bilder. Best\xE4tigst du das Deaktivieren, bleiben die Zuordnungen f\xFCr sp\xE4ter gespeichert."],
      ["Zainstalowane tapety", "Przerywane k\xF3\u0142ka oznaczaj\u0105 wolne miejsca. Dotknij miniatury, aby otworzy\u0107 obraz. Strza\u0142ka oznacza nieznany plik. Nazwy plik\xF3w znajdziesz w szczeg\xF3\u0142ach. Usuwanie wymaga potwierdzenia. W pami\u0119ci wewn\u0119trznej musi pozosta\u0107 jeden plik.\n\nZe zgodnym oprogramowaniem mo\u017Cesz w\u0142\u0105czy\u0107 lub wy\u0142\u0105czy\u0107 jedn\u0105 lub wszystkie tapety w pami\u0119ci wewn\u0119trznej i na karcie SD. Przed wy\u0142\u0105czeniem sprawd\u017A list\u0119 modlitw i poszczeg\xF3lnych tajemnic. Pozostaw przypisane obrazy aktywne lub potwierd\u017A wy\u0142\u0105czenie. Przypisania pozostan\u0105 zapisane."],
      ["Fonds install\xE9s", "Les cercles en pointill\xE9s indiquent les places libres. Touchez une miniature pour ouvrir une image. Une fl\xE8che signale un fichier inconnu. Les noms figurent dans les d\xE9tails. Confirmez la suppression et gardez au moins un fichier interne.\n\nAvec un micrologiciel compatible, activez ou d\xE9sactivez une image ou toutes les images en m\xE9moire interne et sur carte SD. V\xE9rifiez les pri\xE8res et les myst\xE8res concern\xE9s. Gardez les images associ\xE9es actives ou confirmez leur d\xE9sactivation. Les associations restent enregistr\xE9es."],
      ["Fondos instalados", "Los c\xEDrculos discontinuos indican espacios libres. Toca una miniatura para abrir la imagen. Una flecha indica un archivo desconocido. En los detalles ver\xE1s los nombres. Confirma la eliminaci\xF3n y conserva al menos un archivo interno.\n\nCon firmware compatible, activa o desactiva uno o todos los fondos de la memoria interna y la tarjeta SD. Revisa las oraciones y los misterios afectados. Mant\xE9n activas las im\xE1genes asignadas o confirma la desactivaci\xF3n. Las asignaciones se conservan."],
      ["Fundos instalados", "Os c\xEDrculos tracejados indicam lugares livres. Toca numa miniatura para abrir a imagem. Uma seta indica um ficheiro desconhecido. Os nomes aparecem nos detalhes. Confirma a elimina\xE7\xE3o e mant\xE9m pelo menos um ficheiro interno.\n\nCom firmware compat\xEDvel, ativa ou desativa um ou todos os fundos na mem\xF3ria interna e no cart\xE3o SD. Verifica as ora\xE7\xF5es e os mist\xE9rios indicados. Mant\xE9m as imagens atribu\xEDdas ativas ou confirma a desativa\xE7\xE3o. As associa\xE7\xF5es ficam guardadas."],
      ["Sfondi installati", "I cerchi tratteggiati indicano gli spazi liberi. Tocca una miniatura per aprire l\u2019immagine. Una freccia indica un file sconosciuto. Nei dettagli trovi i nomi. Conferma l\u2019eliminazione e conserva almeno un file interno.\n\nCon un firmware compatibile, attiva o disattiva uno o tutti gli sfondi della memoria interna e della scheda SD. Controlla le preghiere e i singoli misteri interessati. Mantieni attive le immagini assegnate o conferma la disattivazione. Le assegnazioni restano salvate."],
      ["Imagines in Rosario", "Circuli interrupti loca vacua indicant. Tange imaginem parvam ut eam aperias. Sagitta fasciculum ignotum indicat. Nomina in singulis reperies. Deletionem confirma et saltem unum fasciculum in memoria interna serva.\n\nSi programma id permittit, unam imaginem vel omnes in memoria interna et in scheda SD activa vel inactiva redde. Prius inspice preces et singula mysteria quibus imagines assignatae sunt. Imagines assignatas activas serva vel mutationem confirma. Assignationes servantur."]
    ],
    "mystery-pack": [
      ["20 Rosary mysteries", "With firmware 2.01+ on the rectangular AMOLED, install 20 mystery wallpapers on a ready microSD card and switch them automatically for each decade. Select a style and choose \u201CInstall and enable\u201D. You can disable the pack without removing its images. On supported devices the pack includes four opening pictures. Each appears on the first beads of its group until the first decade begins. Reinstall an existing pack to add the four pictures. This pack enables automatic wallpaper changes from the SD card and reactivates archived images in the pack. Wi-Fi transfers are much faster than Bluetooth."],
      ["20 Rosenkranzgeheimnisse", "Mit Firmware 2.01+ kannst du auf dem rechteckigen AMOLED 20 Bilder auf einer eingerichteten microSD-Karte installieren. Das Bild wechselt automatisch mit jedem Ges\xE4tz. W\xE4hle einen Stil und tippe auf \u201EInstallieren und aktivieren\u201C. Auf unterst\xFCtzten Ger\xE4ten enth\xE4lt das Paket vier Startbilder. Bei den ersten Perlen erscheint das Bild der jeweiligen Gruppe. Mit dem ersten Ges\xE4tz wechselt es. Installiere ein vorhandenes Paket erneut, um die vier Bilder zu erg\xE4nzen. Du kannst das Paket sp\xE4ter ausschalten, ohne die Bilder zu l\xF6schen. Archivierte Motive werden wieder aktiviert. \xDCber WLAN geht die \xDCbertragung deutlich schneller als \xFCber Bluetooth."],
      ["20 tajemnic r\xF3\u017Ca\u0144ca", "Na prostok\u0105tnym AMOLED z oprogramowaniem 2.01+ mo\u017Cna zainstalowa\u0107 20 tapet tajemnic na skonfigurowanej karcie microSD. T\u0142o zmienia si\u0119 automatycznie przy ka\u017Cdej dziesi\u0105tce. Wybierz styl i stuknij \u201EZainstaluj i w\u0142\u0105cz\u201D. Na obs\u0142ugiwanych urz\u0105dzeniach pakiet zawiera cztery obrazy pocz\u0105tkowe. Na pierwszych paciorkach wida\u0107 obraz danej cz\u0119\u015Bci r\xF3\u017Ca\u0144ca a\u017C do pierwszej dziesi\u0105tki. Zainstaluj pakiet ponownie, aby doda\u0107 te obrazy. P\xF3\u017Aniej mo\u017Cesz wy\u0142\u0105czy\u0107 pakiet bez usuwania obraz\xF3w. Pakiet w\u0142\u0105cza automatyczn\u0105 zmian\u0119 t\u0142a z karty SD i przywraca z archiwum nale\u017C\u0105ce do niego obrazy. Przesy\u0142anie przez Wi-Fi jest znacznie szybsze ni\u017C przez Bluetooth."],
      ["20 myst\xE8res du rosaire", "Sur le mod\xE8le AMOLED rectangulaire avec le micrologiciel 2.01+, installez 20 images des myst\xE8res sur une carte microSD configur\xE9e. Le fond change \xE0 chaque dizaine. Choisissez un style et lancez l\u2019installation. Sur les appareils compatibles, le pack contient quatre images d\u2019ouverture. Celle de chaque s\xE9rie appara\xEEt d\xE8s les premiers grains et reste visible jusqu\u2019\xE0 la premi\xE8re dizaine. R\xE9installez le pack pour ajouter ces images. Vous pouvez d\xE9sactiver le pack sans effacer les images. Ce pack active le changement automatique du fond depuis la carte SD et r\xE9active les images du pack archiv\xE9es. Le transfert est bien plus rapide en Wi-Fi qu\u2019en Bluetooth."],
      ["20 misterios del rosario", "Con el firmware 2.01+ en el AMOLED rectangular, instala 20 fondos de los misterios en una tarjeta microSD configurada. El fondo cambia con cada decena. Elige un estilo e instala el paquete. En los dispositivos compatibles, el paquete incluye cuatro im\xE1genes iniciales. La de cada grupo aparece en las primeras cuentas hasta que empieza la primera decena. Vuelve a instalar el paquete para a\xF1adir estas im\xE1genes. Puedes desactivar el paquete sin borrarlas. El paquete activa el cambio autom\xE1tico de fondo desde la tarjeta SD y recupera las im\xE1genes del paquete que est\xE9n archivadas. La transferencia por Wi-Fi es mucho m\xE1s r\xE1pida que por Bluetooth."],
      ["20 mist\xE9rios do ros\xE1rio", "No AMOLED retangular com firmware 2.01+, instala 20 imagens dos mist\xE9rios num cart\xE3o microSD configurado. O fundo muda a cada dezena. Escolhe um estilo e instala o pacote. Nos dispositivos compat\xEDveis, o pacote inclui quatro imagens iniciais. A de cada grupo aparece nas primeiras contas at\xE9 come\xE7ar a primeira dezena. Volta a instalar o pacote para adicionar estas imagens. Podes desativar o pacote sem apagar as imagens. O pacote ativa a mudan\xE7a autom\xE1tica do fundo a partir do cart\xE3o SD e reativa as imagens do pacote que estavam arquivadas. A transfer\xEAncia por Wi-Fi \xE9 muito mais r\xE1pida do que por Bluetooth."],
      ["20 misteri del rosario", "Sul modello AMOLED rettangolare con firmware 2.01+, installa le 20 immagini dei misteri su una scheda microSD configurata. Lo sfondo cambia a ogni decina. Scegli uno stile e installa il pacchetto. Sui dispositivi compatibili il pacchetto include quattro immagini iniziali. Quella di ciascun gruppo appare sui primi grani fino all\u2019inizio della prima decina. Reinstalla il pacchetto per aggiungere queste immagini. Puoi disattivare il pacchetto senza cancellarle. Il pacchetto attiva il cambio automatico dello sfondo dalla scheda SD e riattiva le immagini archiviate del pacchetto. Il trasferimento tramite Wi-Fi \xE8 molto pi\xF9 rapido rispetto al Bluetooth."],
      ["Viginti mysteria Rosarii", "In exemplari AMOLED oblongo cum versione 2.01+ et charta microSD parata, viginti imagines mysteriorum institue. Imago ad singulas decades mutatur. Genus elige et imagines institue. In exemplaribus idoneis fasciculus quattuor imagines initiales continet. In primis granis imago cuiusque seriei usque ad primam decadem ostenditur. Ut has imagines addas, fasciculum iterum institue. Mutationem imaginum sistere potes imaginibus servatis. Transmissio per Wi-Fi celerior est quam per Bluetooth."]
    ],
    "card": [
      ["SD card archive", "Under Installed wallpapers, switch between internal storage and the SD card. This leaves your upload destination unchanged. The counters show how many pictures are active and inactive. Use a switch for one picture, select several, or enable or disable all on the card. Inactive pictures stay on the card."],
      ["Archiv auf der SD-Karte", "Wechsle bei den installierten Hintergrundbildern zwischen internem Speicher und SD-Karte. Das Ziel f\xFCr den n\xE4chsten Upload bleibt gleich. Die Z\xE4hler zeigen, wie viele Bilder aktiv und inaktiv sind. Schalte einzelne Bilder um, tippe auf \u201EMehrere ausw\xE4hlen\u201C oder aktiviere und deaktiviere alle Bilder auf der Karte. Inaktive Bilder bleiben auf der Karte gespeichert."],
      ["Archiwum na karcie SD", "W zainstalowanych tapetach prze\u0142\u0105czaj widok mi\u0119dzy pami\u0119ci\u0105 wewn\u0119trzn\u0105 a kart\u0105 SD. Miejsce wysy\u0142ania pozostanie bez zmian. Liczniki pokazuj\u0105 liczb\u0119 aktywnych i nieaktywnych obraz\xF3w. Mo\u017Cesz w\u0142\u0105czy\u0107 lub wy\u0142\u0105czy\u0107 jeden obraz, kilka zaznaczonych albo wszystkie na karcie. Nieaktywne obrazy pozostan\u0105 na karcie."],
      ["Archives sur la carte SD", "Dans les fonds install\xE9s, passez de la m\xE9moire interne \xE0 la carte SD. La destination des envois reste la m\xEAme. Les compteurs indiquent les images actives et inactives. Activez ou d\xE9sactivez une image, une s\xE9lection ou toutes les images de la carte. Les images inactives restent sur la carte."],
      ["Archivo de la tarjeta SD", "En los fondos instalados, cambia entre la memoria interna y la tarjeta SD. El destino de los env\xEDos no cambia. Los contadores muestran las im\xE1genes activas e inactivas. Puedes activar o desactivar una imagen, varias seleccionadas o todas las de la tarjeta. Las inactivas permanecen en la tarjeta."],
      ["Arquivo do cart\xE3o SD", "Nos fundos instalados, alterna entre a mem\xF3ria interna e o cart\xE3o SD. O destino do envio mant\xE9m-se. Os contadores indicam as imagens ativas e inativas. Podes ativar ou desativar uma imagem, v\xE1rias ou todas as imagens no cart\xE3o. As inativas continuam guardadas no cart\xE3o."],
      ["Archivio della scheda SD", "Negli sfondi installati passa dalla memoria interna alla scheda SD. La destinazione degli invii resta invariata. I contatori indicano le immagini attive e inattive. Attiva o disattiva un\u2019immagine, una selezione o tutte le immagini della scheda. Quelle inattive restano sulla scheda."],
      ["Imagines in charta SD", "Inter imagines iam receptas elige memoriam internam vel chartam SD. Locus quo imagines mittentur idem manet. Numeri imagines activas et inactivas indicant. Unam, plures electas vel omnes in charta activa aut inactiva redde. Imagines inactivae in charta servantur."]
    ],
    "photo": [
      ["Your own photos", "Choose a preset or open a photo from the camera or gallery. Drag and pinch to fit the preview. Check the orientation and upload while connected.\n\nWait for confirmation, then tap the filename to show it. If storage is full, remove a picture you no longer need before retrying."],
      ["Eigene Fotos", "W\xE4hle eine Vorlage oder ein Foto aus Kamera oder Galerie. Verschiebe das Bild und passe den Ausschnitt mit zwei Fingern an. Pr\xFCfe die Ausrichtung in der Vorschau und lade das Bild bei bestehender Verbindung hoch.\n\nWarte auf die Best\xE4tigung und tippe in der Liste auf den Dateinamen, um das Bild anzuzeigen. Ist der Speicher voll, l\xF6sche zuerst ein Bild, das du nicht mehr brauchst."],
      ["W\u0142asne zdj\u0119cia", "Wybierz wz\xF3r lub zdj\u0119cie z aparatu albo galerii. Przesu\u0144 i powi\u0119ksz zdj\u0119cie dwoma palcami. Sprawd\u017A orientacj\u0119 i wy\u015Blij obraz.\n\nPoczekaj na potwierdzenie i dotknij nazwy pliku, aby go wy\u015Bwietli\u0107. Je\u015Bli brakuje miejsca, usu\u0144 niepotrzebny obraz."],
      ["Vos photos", "Choisissez un mod\xE8le ou une photo de la galerie ou de l\u2019appareil photo. D\xE9placez-la et pincez pour cadrer. V\xE9rifiez l\u2019orientation et envoyez l\u2019image.\n\nAttendez la confirmation puis touchez le nom du fichier pour l\u2019afficher. Si la m\xE9moire est pleine, supprimez une image inutile."],
      ["Tus fotos", "Elige un dise\xF1o o una foto de la c\xE1mara o galer\xEDa. Arrastra y ajusta el encuadre con dos dedos. Revisa la orientaci\xF3n y env\xEDa la imagen.\n\nEspera la confirmaci\xF3n y toca el nombre del archivo para mostrarlo. Si falta espacio, elimina una imagen que ya no uses."],
      ["As tuas fotografias", "Escolha um modelo ou uma fotografia da c\xE2mara ou da galeria. Arraste e ajuste o enquadramento com dois dedos. Confira a orienta\xE7\xE3o e envie a imagem.\n\nAguarde a confirma\xE7\xE3o e toque no nome do ficheiro para o mostrar. Se faltar espa\xE7o, elimine uma imagem desnecess\xE1ria."],
      ["Le tue foto", "Scegli un modello o una foto dalla fotocamera o dalla galleria. Spostala e regola l\u2019inquadratura con due dita. Verifica l\u2019orientamento e invia l\u2019immagine.\n\nAttendi la conferma e tocca il nome del file per visualizzarlo. Se manca spazio elimina un\u2019immagine che non usi pi\xF9."],
      ["Imagines tuae", "Elige imaginem paratam aut photographiam. Move eam et duobus digitis magnitudinem apta. Situm inspice et imaginem mitte.\n\nExspecta confirmationem, deinde nomen tange ut imago appareat. Si memoria plena est, imaginem supervacuam dele."]
    ],
    "wallpaper": [
      ["Wallpaper", "Choose internal storage or microSD, then a category from the drop-down. On compatible devices use Wi-Fi for multiple images, or Bluetooth for microSD. Tap the checklist, then the circle at the upper right of each image. Swipe left or right through all selected thumbnails in the gallery and before sending. Tap \xD7 in the gallery to remove a picture from the selection.\n\nEnter a name, place or motif in the search field. Try Kolbe or Fatima. Accents are optional. The category counts reflect your search and style choices. Apostles also appear under Saints. Look for your country under Patron saints. Angels includes Michael, Gabriel and Raphael.\n\nUse the Painted and Graphic checkboxes to show either style or both. Under Saints you can choose between the original portrait of St. Maximilian Kolbe and the Auschwitz memorial image.\n\nIn the wallpaper gallery, open Saints or Mysteries and choose a painted or graphic picture. Preview it, upload it and then assign the installed image in Settings under Prayer wallpapers if your firmware supports it.\n\nInstall complete wallpaper sets by USB only. This replaces all wallpapers, including personal pictures."],
      ["Hintergrundbild", "W\xE4hle den internen Speicher oder die SD-Karte und dann eine Kategorie im Aufklappmen\xFC. Auf kompatiblen Ger\xE4ten kannst du \xFCber WLAN mehrere Bilder senden, auf die SD-Karte auch \xFCber Bluetooth. Tippe auf das Listensymbol und dann auf den Kreis oben rechts in jedem Bild. Wische in der Galerie und vor dem Senden nach links oder rechts durch alle ausgew\xE4hlten Bilder. Mit \xD7 entfernst du in der Galerie ein Bild aus der Auswahl.\n\nGib einen Namen, einen Ort oder ein Motiv in das Suchfeld ein, etwa Kolbe oder Fatima. Akzente kannst du weglassen. Die Zahlen bei den Kategorien folgen deiner Suche und den gew\xE4hlten Stilen. Die Apostel findest du auch unter \u201EHeilige\u201C. Unter \u201ESchutzpatronen\u201C kannst du nach deinem Land suchen. Unter \u201EEngel\u201C findest du Michael, Gabriel und Raphael.\n\nMit den Kontrollk\xE4stchen \u201EMalerisch\u201C und \u201EGrafisch\u201C zeigst du einen Stil oder beide an. Unter \u201EHeilige\u201C findest du neben dem urspr\xFCnglichen Portr\xE4t von Hl. Maximilian Kolbe auch das Gedenkbild \u201EHl. Maximilian Kolbe \xB7 Auschwitz\u201C.\n\n\xD6ffne in der Bildergalerie \u201EHeilige\u201C oder \u201EGeheimnisse\u201C und w\xE4hle ein malerisches oder grafisches Bild. Pr\xFCfe die Vorschau und lade es hoch. Unterst\xFCtzt deine Firmware die Zuordnung, w\xE4hle das installierte Bild unter Einstellungen \u2192 Gebetshintergr\xFCnde f\xFCr die gew\xFCnschte Gruppe aus.\n\nGanze Hintergrundpakete installierst du nur per USB. Dabei werden alle Hintergrundbilder ersetzt, auch eigene."],
      ["Tapeta", "Wybierz pami\u0119\u0107 wewn\u0119trzn\u0105 lub kart\u0119 SD, a nast\u0119pnie kategori\u0119 z listy. Na zgodnych urz\u0105dzeniach mo\u017Cesz wys\u0142a\u0107 kilka tapet przez Wi-Fi, a na kart\u0119 SD tak\u017Ce przez Bluetooth. Dotknij ikony listy i k\xF3\u0142ek w prawym g\xF3rnym rogu obraz\xF3w. Przesuwaj palcem po miniaturach w lewo i w prawo w galerii i przed wys\u0142aniem. W galerii dotknij \xD7, aby usun\u0105\u0107 obraz z zaznaczenia.\n\nWpisz w polu wyszukiwania imi\u0119, nazw\u0119 miejsca lub motywu, np. Kolbe lub Fatima. Mo\u017Cesz pomin\u0105\u0107 znaki diakrytyczne. Liczby przy kategoriach uwzgl\u0119dniaj\u0105 wyszukiwanie i wybrane style. Aposto\u0142\xF3w znajdziesz tak\u017Ce w kategorii \u201E\u015Awi\u0119ci\u201D. W kategorii \u201EPatroni kraj\xF3w\u201D wyszukaj sw\xF3j kraj. W kategorii \u201EAnio\u0142owie\u201D znajdziesz Micha\u0142a, Gabriela i Rafa\u0142a.\n\nZaznacz \u201EMalarskie\u201D, \u201EGraficzne\u201D lub oba pola. W kategorii \u201E\u015Awi\u0119ci\u201D znajdziesz zar\xF3wno wcze\u015Bniejszy portret \u015Bw. Maksymiliana Kolbego, jak i wizerunek upami\u0119tniaj\u0105cy go w Auschwitz.\n\nW galerii tapet otw\xF3rz \u015Awi\u0119ci lub Tajemnice i wybierz obraz malarski lub graficzny. Sprawd\u017A podgl\u0105d i wy\u015Blij obraz. Je\u015Bli urz\u0105dzenie obs\u0142uguje przypisywanie obraz\xF3w, w ustawieniach otw\xF3rz Tapety modlitw i przypisz tapet\u0119 do grupy.\n\nCa\u0142e pakiety tapet instaluj tylko przez USB. Zast\u0105pi to wszystkie tapety, r\xF3wnie\u017C w\u0142asne."],
      ["Fond d\u2019\xE9cran", "Choisissez la m\xE9moire interne ou la carte SD puis une cat\xE9gorie dans le menu. Sur les appareils compatibles, envoyez plusieurs images par Wi-Fi ou, sur la carte SD, \xE9galement par Bluetooth. Touchez la liste puis le cercle en haut \xE0 droite de chaque image. Dans la galerie et avant l\u2019envoi, balayez les miniatures vers la gauche ou la droite pour revoir votre s\xE9lection. Dans la galerie, touchez \xD7 pour retirer une image de la s\xE9lection.\n\nSaisissez un nom, un lieu ou un motif, par exemple Kolbe ou Fatima. Les accents sont facultatifs. Les nombres par cat\xE9gorie tiennent compte de la recherche et des styles choisis. Les ap\xF4tres figurent aussi parmi les saints. Cherchez votre pays dans \xAB Saints patrons \xBB. La cat\xE9gorie \xAB Anges \xBB r\xE9unit Michel, Gabriel et Rapha\xEBl.\n\nCochez \xAB Peinture \xBB, \xAB Graphique \xBB ou les deux. Dans \xAB Saints \xBB, vous trouverez le portrait original de St Maximilien Kolbe et une image en sa m\xE9moire \xE0 Auschwitz.\n\nDans la galerie de fonds, ouvrez Saints ou Myst\xE8res. Choisissez une peinture ou une illustration, v\xE9rifiez l\u2019aper\xE7u et envoyez-la. Si le micrologiciel le permet, associez-la au groupe dans les r\xE9glages des fonds de pri\xE8re.\n\nLes packs complets s\u2019installent uniquement par USB. Toutes les images de fond sont remplac\xE9es, y compris les images personnelles."],
      ["Fondo de pantalla", "Elige memoria interna o tarjeta SD y una categor\xEDa del men\xFA. En dispositivos compatibles env\xEDa varias im\xE1genes por Wi-Fi o, para la tarjeta SD, tambi\xE9n por Bluetooth. Toca el icono de lista y los c\xEDrculos de la esquina superior derecha. Desliza las miniaturas hacia los lados para revisar todas las im\xE1genes en la galer\xEDa y antes de enviarlas. En la galer\xEDa, pulsa \xD7 para quitar una imagen de la selecci\xF3n.\n\nBusca un nombre, un lugar o un motivo, por ejemplo Kolbe o Fatima. Puedes omitir las tildes. Las cifras por categor\xEDa reflejan la b\xFAsqueda y los estilos elegidos. Los ap\xF3stoles tambi\xE9n aparecen en Santos. Busca tu pa\xEDs en \xABSantos patronos\xBB. En \xAB\xC1ngeles\xBB encontrar\xE1s a Miguel, Gabriel y Rafael.\n\nMarca \xABPict\xF3rico\xBB, \xABGr\xE1fico\xBB o ambos. En \xABSantos\xBB encontrar\xE1s el retrato original de S. Maximiliano Kolbe y la imagen en su memoria en Auschwitz.\n\nEn la galer\xEDa de fondos, abre Santos o Misterios. Elige un estilo, revisa la vista previa y sube la imagen. Si el dispositivo lo permite, as\xEDgnala al grupo en Ajustes de fondos de oraci\xF3n.\n\nLos paquetes completos se instalan solo por USB. Se sustituyen todos los fondos, tambi\xE9n los personales."],
      ["Papel de parede", "Escolhe a mem\xF3ria interna ou o cart\xE3o SD e uma categoria no menu. Em dispositivos compat\xEDveis envia v\xE1rias imagens por Wi-Fi ou, para o cart\xE3o SD, tamb\xE9m por Bluetooth. Toca na lista e nos c\xEDrculos no canto superior direito. Desliza as miniaturas para os lados na galeria e antes do envio para veres toda a sele\xE7\xE3o. Na galeria, toca em \xD7 para retirares uma imagem da sele\xE7\xE3o.\n\nPesquise um nome, local ou motivo, como Kolbe ou Fatima. Pode omitir os acentos. Os n\xFAmeros por categoria refletem a pesquisa e os estilos escolhidos. Os ap\xF3stolos aparecem tamb\xE9m em Santos. Procura o teu pa\xEDs em \xABPadroeiros\xBB. Em \xABAnjos\xBB encontras Miguel, Gabriel e Rafael.\n\nAssinala \xABPintura\xBB, \xABGr\xE1fico\xBB ou ambos. Em \xABSantos\xBB encontras o retrato original de S. Maximiliano Kolbe e a imagem em sua mem\xF3ria em Auschwitz.\n\nNa galeria de fundos, abra Santos ou Mist\xE9rios. Escolha um estilo, verifique a pr\xE9-visualiza\xE7\xE3o e envie a imagem. Se o dispositivo permitir, associe a imagem ao grupo nas defini\xE7\xF5es de fundos de ora\xE7\xE3o.\n\nOs pacotes completos instalam-se apenas por USB. Todos os fundos s\xE3o substitu\xEDdos, incluindo os pessoais."],
      ["Sfondo", "Scegli memoria interna o scheda SD e una categoria dal menu. Sui dispositivi compatibili invia pi\xF9 immagini tramite Wi-Fi o, sulla scheda SD, anche tramite Bluetooth. Tocca l\u2019elenco e i cerchi in alto a destra. Scorri le miniature verso destra o sinistra nella galleria e prima dell\u2019invio per rivedere la selezione. Tocca \xD7 nella galleria per deselezionare una foto.\n\nCerca un nome, un luogo o un soggetto, per esempio Kolbe o Fatima. Puoi omettere gli accenti. I numeri per categoria riflettono la ricerca e gli stili scelti. Gli apostoli compaiono anche tra i santi. Cerca il tuo Paese in \xABSanti patroni\xBB. In \xABAngeli\xBB trovi Michele, Gabriele e Raffaele.\n\nSeleziona \xABPittorico\xBB, \xABGrafico\xBB o entrambi. In \xABSanti\xBB trovi il ritratto originale di S. Massimiliano Kolbe e quello che lo ricorda ad Auschwitz.\n\nNella galleria sfondi apri Santi o Misteri. Scegli lo stile, controlla l\u2019anteprima e carica l\u2019immagine. Se il dispositivo lo consente, assegnala al gruppo nelle impostazioni degli sfondi di preghiera.\n\nI pacchetti completi si installano solo tramite USB. Tutti gli sfondi vengono sostituiti, anche quelli personali."],
      ["Wallpaper", "Elige memoriam internam vel schedam SD, deinde genus ex indice. Si programma id sinit, plures imagines per Wi-Fi mitte, in schedam SD etiam per Bluetooth. Tange indicem et circulum in angulo dextro superiore cuiusque imaginis. In imaginum indice et ante transmissionem imagines electas digito ad dextram vel ad sinistram move. In indice tange \xD7 ut imaginem ex numero electarum eximas.\n\nInsere nomen, locum vel argumentum, ut Kolbe vel Fatima. Accentus omitti possunt. Numeri imaginum secundum quaestionem et genera electa mutantur. Apostoli etiam inter sanctos inveniuntur. In \xABPatron saints\xBB patriam tuam quaere. In \xABAngels\xBB Michaelem, Gabrielem et Raphaelem invenies.\n\nElige \xABPainted\xBB vel \xABGraphic\xBB vel utrumque. In \xABSaints\xBB invenies et pristinam imaginem sancti Maximiliani Kolbe et imaginem in eius memoriam apud Auschwitz.\n\nIn imaginibus elige Sanctos vel Mysteria. Imaginem inspice et mitte. Si instrumentum permittit, imaginem mysteriis in optionibus attribue.\n\nFasciculi integri imaginum per USB tantum instituuntur. Omnes imagines, etiam propriae, substituuntur."]
    ],
    "history": [
      ["History", "Pull down to sync, then choose day, week, month or year. Move between periods with the arrows. For a weekly view compare the seven bars with the legend. Colours identify prayers and hatching marks intentions.\n\nIf the chart is empty, check the selected rosary, last entry date and period. Go back one week to find earlier records."],
      ["Verlauf", "Ziehe die Seite zum Synchronisieren nach unten. W\xE4hle Tag, Woche, Monat oder Jahr und wechsle mit den Pfeilen den Zeitraum. In der Wochenansicht steht jeder Balken f\xFCr einen Tag. Die Farben unterscheiden die Gebete, die Schraffur kennzeichnet Anliegen.\n\nIst die Grafik leer, pr\xFCfe die Quelle und das Datum des letzten Eintrags. Gehe mit dem linken Pfeil eine Woche zur\xFCck, um \xE4ltere Gebete zu sehen."],
      ["Historia", "Przeci\u0105gnij w d\xF3\u0142, aby zsynchronizowa\u0107 dane. Wybierz dzie\u0144, tydzie\u0144, miesi\u0105c lub rok i zmieniaj okres strza\u0142kami. W tygodniu ka\u017Cdy s\u0142upek oznacza dzie\u0144. Kolory rozr\xF3\u017Cniaj\u0105 modlitwy, a kreskowanie oznacza intencje.\n\nJe\u015Bli wykres jest pusty, sprawd\u017A r\xF3\u017Caniec i dat\u0119 ostatniego wpisu. Cofnij si\u0119 o tydzie\u0144."],
      ["Historique", "Tirez vers le bas pour synchroniser. Choisissez jour, semaine, mois ou ann\xE9e et changez de p\xE9riode avec les fl\xE8ches. Chaque barre de la semaine repr\xE9sente un jour. Les couleurs distinguent les pri\xE8res et les hachures indiquent les intentions.\n\nSi le graphique est vide, v\xE9rifiez le chapelet et la date de la derni\xE8re entr\xE9e. Revenez \xE0 la semaine pr\xE9c\xE9dente."],
      ["Historial", "Desliza hacia abajo para sincronizar. Elige d\xEDa, semana, mes o a\xF1o y cambia de periodo con las flechas. Cada barra semanal representa un d\xEDa. Los colores identifican oraciones y el rayado indica intenciones.\n\nSi el gr\xE1fico est\xE1 vac\xEDo, revisa el rosario y la fecha del \xFAltimo registro. Retrocede una semana."],
      ["Hist\xF3rico", "Arraste para baixo para sincronizar. Escolha dia, semana, m\xEAs ou ano e mude o per\xEDodo com as setas. Na semana, cada barra representa um dia. As cores distinguem as ora\xE7\xF5es e as riscas assinalam inten\xE7\xF5es.\n\nSe o gr\xE1fico estiver vazio, confira o ros\xE1rio e a data do \xFAltimo registo. Recue uma semana."],
      ["Cronologia", "Trascina verso il basso per sincronizzare. Scegli giorno, settimana, mese o anno e cambia periodo con le frecce. Ogni barra settimanale indica un giorno. I colori distinguono le preghiere e il tratteggio indica le intenzioni.\n\nSe il grafico \xE8 vuoto, verifica il rosario e la data dell\u2019ultima voce. Torna alla settimana precedente."],
      ["History", "Deorsum trahe ut data renoventur. Elige diem, hebdomadam, mensem aut annum. Sagittis tempus muta. In hebdomada singulae columnae singulos dies indicant. Colores orationes, lineae intentiones significant.\n\nSi nihil vides, rosarium et diem ultimae notae inspice. Ad hebdomadam priorem redi."]
    ],
    "statistics": [
      ["Statistics", "Read the average time per bead, decade and rosary first. Scroll down for totals and the distribution of mysteries. Compare like units and the same data source. These totals can cover more than the period shown in History."],
      ["Statistiken", "Oben findest du die durchschnittliche Dauer pro Perle, Ges\xE4tz und Rosenkranz. Scrolle f\xFCr die Gesamtzeiten und die Verteilung der Geheimnisse nach unten. Vergleiche dieselbe Einheit und dieselbe Datenquelle. Die Gesamtwerte k\xF6nnen mehr als die im Verlauf gew\xE4hlte Woche umfassen."],
      ["Statystyki", "Na g\xF3rze znajdziesz \u015Bredni czas paciorka, dziesi\u0105tki i r\xF3\u017Ca\u0144ca. Ni\u017Cej sprawd\u017A \u0142\u0105czny czas i podzia\u0142 tajemnic. Por\xF3wnuj te same jednostki i \u017Ar\xF3d\u0142a. Sumy mog\u0105 obejmowa\u0107 wi\u0119cej ni\u017C wybrany tydzie\u0144 historii."],
      ["Statistiques", "Consultez les dur\xE9es moyennes par grain, dizaine et chapelet. Faites d\xE9filer pour les totaux et la r\xE9partition des myst\xE8res. Comparez les m\xEAmes unit\xE9s et la m\xEAme source. Les totaux peuvent d\xE9passer la p\xE9riode de l\u2019historique."],
      ["Estad\xEDsticas", "Consulta la media por cuenta, decena y rosario. Baja para ver los totales y el reparto de misterios. Compara la misma unidad y fuente. Los totales pueden abarcar m\xE1s que el periodo del historial."],
      ["Estat\xEDsticas", "Consulte a dura\xE7\xE3o m\xE9dia por conta, dezena e ros\xE1rio. Des\xE7a para ver os totais e a distribui\xE7\xE3o dos mist\xE9rios. Compare a mesma unidade e origem. Os totais podem abranger mais do que o per\xEDodo do hist\xF3rico."],
      ["Statistiche", "Controlla la durata media per grano, decina e rosario. Scorri per i totali e la distribuzione dei misteri. Confronta la stessa unit\xE0 e fonte. I totali possono coprire pi\xF9 del periodo della cronologia."],
      ["Statistics", "Inspice tempus medium unius grani, decadis et rosarii. Infra vides tempora tota et distributionem mysteriorum. Eundem fontem elige. Summa etiam priores hebdomadas complecti potest."]
    ],
    "history-editor": [
      [
        "History Editor",
        "Refresh before editing. Filter by date, prayer, part or intention, then tap the pencil beside a record. Correct local date and time, prayer, part or intention. Check the proposed date carefully for an undated entry.\n\nTap \u201CSave as backup\u201D. This creates a local backup. To apply it later, open \u201CBackup & Restore\u201D, review the saved history and restore only the intended data to the correct device.\n\nTo add a missed prayer, choose its date, time and mystery group. Select one mystery or all five. A complete set creates five records (I\u2013V) with the same date, time and intention. Review them before saving."
      ],
      [
        "Verlaufseditor",
        "Aktualisiere den Verlauf vor dem Bearbeiten. Filtere nach Datum, Gebet, Teil oder Anliegen und tippe beim Eintrag auf den Stift. Korrigiere Datum und Ortszeit, Gebet, Teil oder Anliegen. Fehlt das Datum, pr\xFCfe besonders den vorgeschlagenen Tag.\n\nW\xE4hle \u201EAls Sicherung speichern\u201C. Die \xC4nderung liegt zun\xE4chst nur auf dem Handy. \xD6ffne \u201ESicherung & Wiederherstellung\u201C, pr\xFCfe den gesicherten Verlauf und stelle bei Bedarf gezielt den Verlauf auf dem richtigen Ger\xE4t wieder her.\n\nUm ein Gebet nachzutragen, w\xE4hle Datum, Uhrzeit und Geheimnisgruppe. W\xE4hle einen Teil oder alle f\xFCnf. Der vollst\xE4ndige Rosenkranz erzeugt f\xFCnf Eintr\xE4ge (I\u2013V) mit demselben Datum, derselben Uhrzeit und demselben Anliegen. Pr\xFCfe sie vor dem Speichern."
      ],
      [
        "Edytor historii",
        "Od\u015Bwie\u017C histori\u0119 przed edycj\u0105. Filtruj wed\u0142ug daty, modlitwy, cz\u0119\u015Bci lub intencji. Dotknij o\u0142\xF3wka i popraw dane. Przy wpisie bez daty sprawd\u017A proponowany dzie\u0144 i czas lokalny.\n\nWybierz \u201EZapisz jako kopi\u0119 zapasow\u0105\u201D. Zmiana jest lokalna. W \u201EKopia i przywracanie\u201D sprawd\u017A kopi\u0119 i przywr\xF3\u0107 sam\u0105 histori\u0119 na w\u0142a\u015Bciwym urz\u0105dzeniu.\n\nAby dopisa\u0107 modlitw\u0119, wybierz dat\u0119, godzin\u0119 i cz\u0119\u015B\u0107 r\xF3\u017Ca\u0144ca. Zaznacz jedn\u0105 tajemnic\u0119 lub wszystkie pi\u0119\u0107. Powstanie pi\u0119\u0107 wpis\xF3w (I\u2013V) z t\u0105 sam\u0105 dat\u0105, godzin\u0105 i intencj\u0105. Sprawd\u017A je przed zapisaniem."
      ],
      [
        "\xC9diteur d\u2019historique",
        "Actualisez avant de modifier. Filtrez par date, pri\xE8re, partie ou intention. Touchez le crayon et corrigez les donn\xE9es. Pour une entr\xE9e sans date, v\xE9rifiez le jour et l\u2019heure locale propos\xE9s.\n\nTouchez \xAB Enregistrer une sauvegarde \xBB. La copie reste sur le t\xE9l\xE9phone. Dans \xAB Sauvegarde et restauration \xBB, v\xE9rifiez la copie et restaurez seulement l\u2019historique sur le bon appareil.\n\nPour ajouter une pri\xE8re oubli\xE9e, choisissez la date, l\u2019heure et la s\xE9rie de myst\xE8res. S\xE9lectionnez un myst\xE8re ou les cinq. La s\xE9rie compl\xE8te cr\xE9e cinq entr\xE9es (I\u2013V) avec les m\xEAmes date, heure et intention. V\xE9rifiez avant d\u2019enregistrer."
      ],
      [
        "Editor del historial",
        "Actualiza antes de editar. Filtra por fecha, oraci\xF3n, parte o intenci\xF3n. Toca el l\xE1piz y corrige los datos. Si falta la fecha, comprueba el d\xEDa y la hora local propuestos.\n\nPulsa \xABGuardar como copia de seguridad\xBB. La copia queda en el m\xF3vil. En \xABCopia y restauraci\xF3n\xBB rev\xEDsala y restaura solo el historial en el dispositivo correcto.\n\nPara a\xF1adir una oraci\xF3n que falta, elige fecha, hora y grupo de misterios. Elige uno o los cinco. El grupo completo crea cinco entradas (I\u2013V) con la misma fecha, hora e intenci\xF3n. Rev\xEDsalas antes de guardar."
      ],
      [
        "Editor de hist\xF3rico",
        "Atualize antes de editar. Filtre por data, ora\xE7\xE3o, parte ou inten\xE7\xE3o. Toque no l\xE1pis e corrija os dados. Se faltar a data, confira o dia e a hora local sugeridos.\n\nToque em \xABGuardar como c\xF3pia de seguran\xE7a\xBB. A c\xF3pia fica no telem\xF3vel. Em \xABC\xF3pia e restauro\xBB, reveja a c\xF3pia e restaure apenas o hist\xF3rico no dispositivo certo.\n\nPara registar uma ora\xE7\xE3o em falta, escolha data, hora e grupo de mist\xE9rios. Escolha um ou os cinco. O conjunto completo cria cinco registos (I\u2013V) com a mesma data, hora e inten\xE7\xE3o. Confirme antes de guardar."
      ],
      [
        "Editor della cronologia",
        "Aggiorna prima di modificare. Filtra per data, preghiera, parte o intenzione. Tocca la matita e correggi i dati. Per una voce senza data verifica giorno e ora locale proposti.\n\nTocca \xABSalva come backup\xBB. La copia resta sul telefono. In \xABBackup e ripristino\xBB controllala e ripristina solo la cronologia sul dispositivo giusto.\n\nPer aggiungere una preghiera mancante, scegli data, ora e gruppo di misteri. Seleziona un mistero o tutti e cinque. Il gruppo completo crea cinque voci (I\u2013V) con la stessa data, ora e intenzione. Controllale prima di salvare."
      ],
      [
        "History Editor",
        "Primum renova. Elige diem, orationem, partem vel intentionem. Tange stilum et corrige notam. Si dies deest, diem et horam loci propositam examina.\n\nPreme \xABSave as backup\xBB. Exemplar in telephono manet. In \xABBackup & Restore\xBB inspice exemplar et solam historiam in rosario recto restitue.\n\nUt orationem omissam addas, elige diem, horam et ordinem mysteriorum. Elige unum vel omnia quinque. Ordo integer quinque inscriptiones (I\u2013V) eodem die, hora et intentione efficit. Inspice antequam serves."
      ]
    ],
    "intentions-editor": [
      ["Intentions Editor", "Read the current list from the rosary before editing. Choose an entry or create one, enter a title and description and check the preview. Packages are appended. Existing intentions and dates stay in place. For a monthly package, choose whether to use its month and year for each entry. Each period runs from the first day through 23:59 on the last day. Choose the mystery and decade and save.\n\nIn \u201CIntentions Scheduler\u201D, enter a start date manually if you skipped the dates. You can also enable automatic selection. Tap \u201CSave schedule\u201D and check the next date on the rosary."],
      ["Gebetsanliegen-Editor", "Lies vor der Bearbeitung die vorhandenen Anliegen vom Rosenkranz ein. \xD6ffne einen Eintrag oder lege einen neuen an. Pakete werden angeh\xE4ngt. Vorhandene Anliegen und Termine bleiben erhalten. Bei Monatspaketen kannst du f\xFCr jedes Anliegen den vorgesehenen Monat samt Jahr \xFCbernehmen. Der Zeitraum reicht vom Monatsersten bis zum letzten Tag um 23:59 Uhr. W\xE4hle noch Geheimnis und Ges\xE4tz und speichere die Zuordnung.\n\nWenn du keine Termine \xFCbernommen hast, kannst du das Startdatum im \u201EGebetsanliegen-Planer\u201C selbst eintragen. Aktiviere bei Bedarf die automatische Auswahl nach Startdatum. Tippe auf \u201EZeitplan speichern\u201C und pr\xFCfe die Zuordnung am Rosenkranz."],
      ["Edytor intencji", "Najpierw odczytaj list\u0119 z r\xF3\u017Ca\u0144ca. Otw\xF3rz lub dodaj wpis, podaj tytu\u0142 i opis i sprawd\u017A podgl\u0105d. Pakiety s\u0105 dodawane na ko\u0144cu. Dotychczasowe intencje i daty pozostaj\u0105 bez zmian. Mo\u017Cesz przyj\u0105\u0107 miesi\u0105c i rok ka\u017Cdej intencji z pakietu. Okres trwa od pierwszego dnia do godziny 23:59 ostatniego dnia miesi\u0105ca. Wybierz tajemnic\u0119 i dziesi\u0105tk\u0119, a nast\u0119pnie zapisz.\n\nJe\u015Bli pomijasz daty z pakietu, dat\u0119 pocz\u0105tkow\u0105 mo\u017Cesz ustawi\u0107 w sekcji \u201EHarmonogram intencji\u201D. W razie potrzeby w\u0142\u0105cz wyb\xF3r automatyczny. Naci\u015Bnij \u201EZapisz harmonogram\u201D i sprawd\u017A wynik na r\xF3\u017Ca\u0144cu."],
      ["\xC9diteur d\u2019intentions", "Lisez d\u2019abord les intentions du chapelet. Ouvrez ou cr\xE9ez une entr\xE9e, saisissez titre et texte et v\xE9rifiez l\u2019aper\xE7u. Les packs sont ajout\xE9s \xE0 la suite. Vos intentions et dates sont conserv\xE9es. Vous pouvez reprendre le mois et l\u2019ann\xE9e de chaque intention, du premier jour au dernier \xE0 23 h 59. Choisissez le myst\xE8re et la dizaine, puis enregistrez.\n\nSi vous avez ignor\xE9 les dates, vous pouvez saisir la date de d\xE9but dans \xAB Planificateur d\u2019intentions \xBB. Activez au besoin la s\xE9lection automatique. Touchez \xAB Enregistrer le planning \xBB et v\xE9rifiez le chapelet."],
      ["Editor de intenciones", "Lee primero la lista del rosario. Abre o crea una entrada, escribe el t\xEDtulo y el texto y revisa la vista previa. Los paquetes se a\xF1aden al final. Se conservan las intenciones y fechas anteriores. Puedes usar el mes y el a\xF1o de cada intenci\xF3n, desde el primer d\xEDa hasta las 23:59 del \xFAltimo. Elige el misterio y la decena y guarda los cambios.\n\nSi omites las fechas, puedes introducir la fecha de inicio en \xABProgramador de intenciones\xBB. Activa la selecci\xF3n autom\xE1tica si quieres. Pulsa \xABGuardar horario\xBB y verifica el rosario."],
      ["Editor de inten\xE7\xF5es", "Leia primeiro a lista do ros\xE1rio. Abra ou crie uma entrada, escreva o t\xEDtulo e a descri\xE7\xE3o e veja a pr\xE9-visualiza\xE7\xE3o. Os pacotes s\xE3o adicionados no fim. As inten\xE7\xF5es e datas existentes s\xE3o mantidas. Pode usar o m\xEAs e o ano de cada inten\xE7\xE3o, desde o primeiro dia at\xE9 \xE0s 23:59 do \xFAltimo. Escolha o mist\xE9rio e a dezena e guarde.\n\nSe ignorar as datas, pode definir a data de in\xEDcio em \xABAgenda de inten\xE7\xF5es\xBB. Se quiser, ative a sele\xE7\xE3o autom\xE1tica. Toque em \xABGuardar agenda\xBB e confirme no ros\xE1rio."],
      ["Editor intenzioni", "Leggi prima l\u2019elenco dal rosario. Apri o crea una voce, inserisci titolo e testo e controlla l\u2019anteprima. I pacchetti vengono aggiunti in fondo. Le intenzioni e le date esistenti restano invariate. Puoi usare il mese e l\u2019anno di ogni intenzione, dal primo giorno fino alle 23:59 dell\u2019ultimo. Scegli il mistero e la decina e salva.\n\nSe salti le date, puoi inserire la data di inizio in \xABProgramma intenzioni\xBB. Se vuoi, attiva la selezione automatica. Tocca \xABSalva programma\xBB e verifica sul rosario."],
      ["Intentions Editor", "Primum lege intentiones e rosario. Aperi aut crea notam. Novae intentiones in fine adduntur. Priores intentiones ac dies servantur. Mensem et annum cuiusque intentionis accipere potes, a primo die mensis usque ad horam 23:59 diei ultimi. Elige mysterium et decadem atque serva.\n\nSi dies omisisti, in \xABIntentions Scheduler\xBB diem initialem eligere potes. Si vis, electionem automaticam permitte. Preme \xABSave schedule\xBB et rem in rosario proba."]
    ],
    "backup": [
      ["Backup & Restore", "With the rosary connected, tap \u201CCreate unified backup\u201D. Open the dated record and check which categories were saved. A category marked unavailable is missing from this copy.\n\nBefore restoring, save the current state separately. Verify device name and date, choose only the categories to replace, then tap \u201CRestore selected\u201D. Keep the connection open until completion and refresh the affected screens.\n\nWhen you restore intention texts, the rosary counts down before restarting. Confirm the result with OK after the start screen. For other device data the confirmation appears without restarting."],
      ["Sicherung & Wiederherstellung", "Verbinde das Ger\xE4t und tippe auf \u201EGesamtsicherung erstellen\u201C. \xD6ffne den neuen Eintrag im Sicherungsverlauf. Pr\xFCfe je Kategorie, was tats\xE4chlich gespeichert wurde. Als nicht verf\xFCgbar markierte Daten fehlen in dieser Kopie.\n\nSichere vor einer Wiederherstellung den aktuellen Stand separat. Pr\xFCfe Ger\xE4tenamen und Datum der gew\xFCnschten Kopie. W\xE4hle nur die Kategorien aus, die du ersetzen m\xF6chtest, und tippe auf \u201EAuswahl wiederherstellen\u201C. Warte bis zum Abschluss und aktualisiere danach die betroffenen Ansichten.\n\nWenn du Anliegentexte wiederherstellst, z\xE4hlt der Rosenkranz die Sekunden bis zum Neustart herunter. Best\xE4tige die Meldung nach dem Startbild mit OK. Bei anderen Ger\xE4tedaten erscheint die Best\xE4tigung ohne Neustart."],
      ["Kopia i przywracanie", "Po po\u0142\u0105czeniu wybierz \u201EUtw\xF3rz pe\u0142n\u0105 kopi\u0119\u201D. Otw\xF3rz nowy wpis i sprawd\u017A zapisane kategorie. Niedost\u0119pnych danych nie ma w kopii.\n\nPrzed przywr\xF3ceniem zapisz bie\u017C\u0105cy stan osobno. Sprawd\u017A urz\u0105dzenie i dat\u0119, zaznacz tylko kategorie do zast\u0105pienia i wybierz \u201EPrzywr\xF3\u0107 wybrane\u201D. Poczekaj na zako\u0144czenie i od\u015Bwie\u017C dane.\n\nPo przywr\xF3ceniu tekst\xF3w intencji r\xF3\u017Caniec odlicza sekundy do ponownego uruchomienia. Po ekranie startowym potwierd\u017A komunikat przyciskiem OK. Przy przywracaniu innych danych urz\u0105dzenia potwierdzenie pojawia si\u0119 bez ponownego uruchomienia."],
      ["Sauvegarde et restauration", "Une fois connect\xE9, touchez \xAB Cr\xE9er une sauvegarde compl\xE8te \xBB. Ouvrez la nouvelle copie et v\xE9rifiez les cat\xE9gories enregistr\xE9es. Les donn\xE9es indisponibles en sont absentes.\n\nSauvegardez s\xE9par\xE9ment l\u2019\xE9tat actuel. V\xE9rifiez le nom et la date, s\xE9lectionnez uniquement les cat\xE9gories \xE0 remplacer et touchez \xAB Restaurer la s\xE9lection \xBB. Attendez la fin puis actualisez.\n\nSi vous restaurez les textes des intentions, un compte \xE0 rebours pr\xE9c\xE8de le red\xE9marrage du chapelet. Apr\xE8s l\u2019\xE9cran de d\xE9marrage, validez avec OK. Pour les autres donn\xE9es de l\u2019appareil, la confirmation appara\xEEt sans red\xE9marrage."],
      ["Copia y restauraci\xF3n", "Con el rosario conectado, pulsa \xABCrear copia completa\xBB. Abre la nueva copia y comprueba qu\xE9 categor\xEDas se guardaron. Los datos no disponibles quedan fuera.\n\nGuarda aparte el estado actual. Revisa el nombre y la fecha, elige solo las categor\xEDas que vas a reemplazar y toca \xABRestaurar selecci\xF3n\xBB. Espera al final y actualiza.\n\nAl restaurar los textos de las intenciones, ver\xE1s una cuenta atr\xE1s antes de que el rosario se reinicie. Tras la pantalla de inicio, confirma con OK. Para otros datos del dispositivo, la confirmaci\xF3n aparece sin reiniciar."],
      ["C\xF3pia e restauro", "Com o ros\xE1rio ligado, toque em \xABCriar c\xF3pia completa\xBB. Abra a nova c\xF3pia e confira as categorias guardadas. Os dados indispon\xEDveis ficam de fora.\n\nGuarde o estado atual em separado. Confira o nome e a data, escolha apenas as categorias a substituir e toque em \xABRestaurar sele\xE7\xE3o\xBB. Aguarde a conclus\xE3o e atualize.\n\nAo restaurar os textos das inten\xE7\xF5es, o ros\xE1rio mostra uma contagem decrescente antes de reiniciar. Depois do ecr\xE3 inicial, confirma com OK. Para os outros dados do dispositivo, a confirma\xE7\xE3o aparece sem reiniciar."],
      ["Backup e ripristino", "Con il rosario connesso, tocca \xABCrea backup completo\xBB. Apri la nuova copia e verifica le categorie salvate. I dati non disponibili restano esclusi.\n\nSalva a parte lo stato attuale. Controlla nome e data, seleziona solo le categorie da sostituire e tocca \xABRipristina selezionati\xBB. Attendi il termine e aggiorna.\n\nSe ripristini i testi delle intenzioni, il rosario mostra un conto alla rovescia prima del riavvio. Dopo la schermata iniziale conferma con OK. Per gli altri dati del dispositivo la conferma appare senza riavvio."],
      ["Backup & Restore", "Coniuncto rosario preme \xABCreate unified backup\xBB. Aperi novum exemplar et inspice quae servata sint. Quae desunt restitui non possunt.\n\nServa statum praesentem separatim. Inspice nomen et diem. Elige tantum quae restituere vis et preme \xABRestore selected\xBB. Finem exspecta et data renova.\n\nTextibus intentionum restitutis Rosarium secunda numerat antequam denuo incipiat. Post imaginem initialem nuntium confirma premendo OK. Ceteris datis restitutis nuntius statim apparet."]
    ],
    "firmware": [
      ["Android \xB7 Firmware via USB", "On a 1.8-inch Rosary with firmware 2.34 or later, connect by USB and approve the connection. When the Rosary offers firmware updates over USB, check the model, orientation and version. Keep the cable connected until restart. USB setup erases data."],
      ["Android \xB7 Firmware \xFCber USB", "Verbinde den 1,8-Zoll-Rosary ab Firmware 2.34 per USB und best\xE4tige am Rosary. Erscheint \u201E\xDCber USB installieren\u201C im Bereich Firmware, pr\xFCfe Modell, Ausrichtung und Version. Lass das Kabel bis zum Neustart angeschlossen. Die separate USB-Einrichtung l\xF6scht Daten."],
      ["Android \xB7 Firmware przez USB", "Po\u0142\u0105cz Rosary 1,8 cala z oprogramowaniem 2.34 lub nowszym przez USB i zatwierd\u017A dost\u0119p na r\xF3\u017Ca\u0144cu. Je\u015Bli pojawi si\u0119 opcja instalacji przez USB, sprawd\u017A model, orientacj\u0119 i wersj\u0119. Nie od\u0142\u0105czaj kabla do restartu. Osobna konfiguracja USB usuwa dane."],
      ["Android \xB7 Firmware par USB", "Sur le Rosary 1,8 pouce \xE0 partir de la version 2.34, connectez le c\xE2ble et autorisez la connexion. Si le chapelet accepte la mise \xE0 jour par USB, v\xE9rifiez le mod\xE8le, l\u2019orientation et la version. Gardez le c\xE2ble branch\xE9 jusqu\u2019au red\xE9marrage. La configuration USB efface les donn\xE9es."],
      ["Android \xB7 Firmware por USB", "Conecta por USB el Rosary de 1,8 pulgadas con firmware 2.34 o posterior y confirma en el rosario. Si aparece la opci\xF3n de instalar por USB, revisa el modelo, la orientaci\xF3n y la versi\xF3n. Mant\xE9n el cable conectado hasta el reinicio. La configuraci\xF3n USB borra los datos."],
      ["Android \xB7 Firmware por USB", "Liga por USB o Rosary de 1,8 polegadas com firmware 2.34 ou posterior e confirma no ros\xE1rio. Se puderes instalar por USB, verifica o modelo, a orienta\xE7\xE3o e a vers\xE3o. Mant\xE9m o cabo ligado at\xE9 reiniciar. A configura\xE7\xE3o USB apaga os dados."],
      ["Android \xB7 Firmware tramite USB", "Collega il Rosary da 1,8 pollici con firmware 2.34 o successivo tramite USB e autorizza sul rosario. Se compare l\u2019installazione via USB, verifica modello, orientamento e versione. Lascia il cavo collegato fino al riavvio. La configurazione USB cancella i dati."],
      ["Android \xB7 Firmware via USB", "Rosarium 1,8 unciarum a versione 2.34 per USB coniunge et confirma in rosario. Si licet, inspice genus, situm et versionem. Funem ne removeas antequam rosarium denuo incipiat. Configuratio USB data delet."]
    ],
    "updates": [
      [
        "Updates & Data",
        "Choose up to three tones. Play a sample before or after selecting it. For intentions, choose a language first, then a package.\n\nBack up first. With internet access and Bluetooth connected, tap \u201CCheck for updates\u201D. Compare the installed and offered versions. Confirm the model and orientation before installing. If unsure, check the hardware label first.\n\nChoose device language and, on supported models, a voice package separately. Transfer one package at a time. Keep the app open until it confirms completion. After a restart reconnect and check the installed version.\n\nThe bar stays just below the device status strip, even when you scroll. The current step and percentage appear beneath it, first for the download and then for installation on the rosary. Keep the app open and the rosary nearby. After an interrupted Bluetooth update the rosary displays a notice on restart. The app and dashboard also show it when you reconnect. The current firmware remains intact until the new version is fully received and verified. Try the update again.\n\nOn compatible S3 AMOLED devices with firmware 2.04 or later the app prepares the cached notification tones before joining Wi-Fi. Under Notification tones choose one to three themes and confirm. Only the internal tones are replaced. The voice and SD card stay unchanged. Choose the active theme in Settings.\n\nOn compatible devices choose Download and install via Wi-Fi to prepare the cached package before joining the Rosary network. An active Wi-Fi link carries firmware, language, voice and intentions. Keep Bluetooth on. Switch Wi-Fi off explicitly to return to Bluetooth.\n\nOn compatible S3 AMOLED devices with firmware 2.04 or later, install notification tones via USB under Updates & Data. The voice and SD card stay unchanged."
      ],
      [
        "Updates & Daten",
        "W\xE4hle bis zu drei T\xF6ne aus. \xDCber die Wiedergabetaste kannst du jeden Ton vor und nach der Auswahl vorh\xF6ren. W\xE4hle bei den Gebetsanliegen zuerst die Sprache, dann das Paket.\n\nErstelle zuerst eine Sicherung. Verbinde das Handy mit dem Internet und den Rosenkranz per Bluetooth. Tippe auf \u201ENach Updates suchen\u201C und vergleiche die installierte mit der angebotenen Version. Pr\xFCfe vor dem Installieren Modell und Ausrichtung. Bei Unklarheiten hilft die Beschriftung am Ger\xE4t.\n\nDie Ger\xE4tesprache und bei kompatiblen Modellen die Stimme w\xE4hlst du getrennt aus. \xDCbertrage jeweils ein Paket und lasse die App bis zur Best\xE4tigung ge\xF6ffnet. Verbinde dich nach einem Neustart erneut und kontrolliere die installierte Version.\n\nDer Balken bleibt beim Scrollen direkt unter der Ger\xE4te-Statusleiste sichtbar. Darunter siehst du den aktuellen Schritt und die Prozentzahl, zuerst f\xFCr den Download und dann f\xFCr die Installation auf dem Rosenkranz. Lass die App ge\xF6ffnet und den Rosenkranz in der N\xE4he. Nach einem abgebrochenen Bluetooth-Update zeigt der Rosenkranz beim Neustart einen Hinweis. Beim erneuten Verbinden erscheint er auch in der App und im Dashboard. Die bisherige Firmware bleibt intakt, bis die neue vollst\xE4ndig \xFCbertragen und gepr\xFCft wurde. Versuche das Update erneut.\n\nBei kompatiblen S3-AMOLED-Ger\xE4ten ab Firmware 2.04 bereitet die App vor dem WLAN-Wechsel die gespeicherten Hinweist\xF6ne vor. W\xE4hle unter \u201EHinweist\xF6ne\u201C ein bis drei Klangthemen und best\xE4tige. Nur die internen T\xF6ne werden ersetzt. Stimme und SD-Karte bleiben unver\xE4ndert. Das aktive Klangthema w\xE4hlst du in den Einstellungen.\n\nW\xE4hle bei kompatiblen Ger\xE4ten \u201ELaden und \xFCber WLAN installieren\u201C. Die App bereitet das gespeicherte Paket vor dem Netzwechsel vor. Bei aktivem WLAN laufen Firmware, Sprache, Stimme und Anliegen dar\xFCber. Lass Bluetooth eingeschaltet. F\xFCr eine \xDCbertragung per Bluetooth schalte WLAN in der App aus.\n\nAuf kompatiblen S3-AMOLED-Ger\xE4ten ab Firmware 2.04 kannst du unter \u201EUpdates & Daten\u201C auch Hinweist\xF6ne \xFCber USB installieren. Stimme und SD-Karte bleiben dabei unver\xE4ndert."
      ],
      [
        "Aktualizacje i dane",
        "Wybierz do trzech d\u017Awi\u0119k\xF3w. Mo\u017Cesz ich pos\u0142ucha\u0107 przed wyborem i po nim. Dla intencji wybierz najpierw j\u0119zyk, potem pakiet.\n\nUtw\xF3rz kopi\u0119. Po\u0142\u0105cz telefon z internetem i r\xF3\u017Caniec przez Bluetooth. Wybierz \u201ESprawd\u017A aktualizacje\u201D. Por\xF3wnaj wersje i przed instalacj\u0105 sprawd\u017A model oraz orientacj\u0119 ekranu.\n\nJ\u0119zyk urz\u0105dzenia i g\u0142os w obs\u0142ugiwanych modelach wybiera si\u0119 oddzielnie. Wysy\u0142aj po jednym pakiecie. Nie zamykaj aplikacji do potwierdzenia. Po restarcie po\u0142\u0105cz si\u0119 ponownie i sprawd\u017A wersj\u0119.\n\nPasek post\u0119pu pozostaje tu\u017C pod paskiem stanu urz\u0105dzenia, tak\u017Ce podczas przewijania. Ni\u017Cej wida\u0107 bie\u017C\u0105cy etap i post\u0119p w procentach, najpierw podczas pobierania, a potem podczas instalacji na r\xF3\u017Ca\u0144cu. Pozostaw aplikacj\u0119 otwart\u0105 i trzymaj r\xF3\u017Caniec w pobli\u017Cu. Po przerwaniu aktualizacji przez Bluetooth r\xF3\u017Caniec wy\u015Bwietla komunikat przy ponownym uruchomieniu. Po po\u0142\u0105czeniu zobaczysz go te\u017C w aplikacji i panelu. Dotychczasowa wersja pozostaje nienaruszona do czasu przes\u0142ania i sprawdzenia ca\u0142ej nowej wersji. Pon\xF3w aktualizacj\u0119.\n\nNa zgodnych urz\u0105dzeniach S3 AMOLED od wersji 2.04 przed po\u0142\u0105czeniem Wi-Fi aplikacja przygotowuje zapisane d\u017Awi\u0119ki. W sekcji \u201ED\u017Awi\u0119ki powiadomie\u0144\u201D wybierz od jednego do trzech motyw\xF3w i potwierd\u017A. Zmieni\u0105 si\u0119 tylko d\u017Awi\u0119ki wewn\u0119trzne. G\u0142os i karta SD pozostan\u0105 bez zmian. Aktywny motyw wybierz w ustawieniach.\n\nNa zgodnym urz\u0105dzeniu wybierz \u201EPobierz i zainstaluj przez Wi-Fi\u201D. Aplikacja przygotuje zapisany pakiet przed zmian\u0105 sieci. Aktywne Wi-Fi przesy\u0142a oprogramowanie, j\u0119zyk, g\u0142os i intencje. Pozostaw Bluetooth w\u0142\u0105czony. Aby wr\xF3ci\u0107 do Bluetooth, wy\u0142\u0105cz Wi-Fi w aplikacji.\n\nNa zgodnych urz\u0105dzeniach S3 AMOLED od wersji 2.04 w sekcji Aktualizacje i dane mo\u017Cesz te\u017C zainstalowa\u0107 d\u017Awi\u0119ki powiadomie\u0144 przez USB. G\u0142os i karta SD pozostan\u0105 bez zmian."
      ],
      [
        "Mises \xE0 jour et donn\xE9es",
        "Choisissez jusqu\u2019\xE0 trois sons. \xC9coutez chaque extrait avant ou apr\xE8s la s\xE9lection. Pour les intentions, choisissez la langue puis le paquet.\n\nCr\xE9ez une sauvegarde. Avec Internet et Bluetooth, touchez \xAB Rechercher des mises \xE0 jour \xBB. Comparez les versions et v\xE9rifiez le mod\xE8le et l\u2019orientation avant l\u2019installation.\n\nChoisissez s\xE9par\xE9ment la langue du chapelet et la voix sur les mod\xE8les compatibles. Transf\xE9rez un lot \xE0 la fois. Gardez l\u2019application ouverte jusqu\u2019\xE0 confirmation. Apr\xE8s red\xE9marrage, reconnectez-vous et contr\xF4lez la version.\n\nLa barre de progression reste juste sous la barre d\u2019\xE9tat de l\u2019appareil, m\xEAme quand vous faites d\xE9filer la page. L\u2019\xE9tape en cours et le pourcentage s\u2019affichent en dessous, d\u2019abord pour le t\xE9l\xE9chargement, puis pour l\u2019installation sur le chapelet. Garde l\u2019application ouverte et le chapelet \xE0 proximit\xE9. Apr\xE8s une mise \xE0 jour Bluetooth interrompue, le chapelet affiche un message au red\xE9marrage. Il appara\xEEt aussi dans l\u2019application et le tableau de bord \xE0 la reconnexion. La version actuelle reste intacte jusqu\u2019\xE0 la r\xE9ception et \xE0 la v\xE9rification de toute la nouvelle version. Relance la mise \xE0 jour.\n\nSur les S3 AMOLED compatibles \xE0 partir de la version 2.04, l\u2019application pr\xE9pare les sons enregistr\xE9s avant la connexion Wi-Fi. Dans \xAB Sons de notification \xBB, choisissez un \xE0 trois th\xE8mes et confirmez. Seuls les sons internes sont remplac\xE9s. La voix et la carte SD restent inchang\xE9es. Activez le th\xE8me dans les r\xE9glages.\n\nSur les mod\xE8les compatibles, choisissez \xAB T\xE9l\xE9charger et installer en Wi-Fi \xBB avant de changer de r\xE9seau. Le Wi-Fi actif transmet le micrologiciel, la langue, la voix et les intentions. Gardez le Bluetooth activ\xE9. Pour l\u2019utiliser seul, d\xE9sactivez le Wi-Fi dans l\u2019application.\n\nSur les mod\xE8les S3 AMOLED compatibles \xE0 partir du firmware 2.04, installez aussi les sons de notification par USB dans Mises \xE0 jour et donn\xE9es. La voix et la carte SD restent inchang\xE9es."
      ],
      [
        "Actualizaciones y datos",
        "Elige hasta tres tonos. Puedes escucharlos antes y despu\xE9s de elegirlos. Para las intenciones, selecciona el idioma y luego el paquete.\n\nCrea una copia. Con Internet y Bluetooth, pulsa \xABBuscar actualizaciones\xBB. Compara las versiones y comprueba el modelo y la orientaci\xF3n antes de instalar.\n\nElige por separado el idioma del dispositivo y la voz en modelos compatibles. Env\xEDa un paquete cada vez. Mant\xE9n la app abierta hasta recibir confirmaci\xF3n. Tras el reinicio vuelve a conectar y comprueba la versi\xF3n.\n\nLa barra de progreso permanece justo debajo de la barra de estado del dispositivo, incluso al desplazarte por la p\xE1gina. Debajo ver\xE1s la etapa y el porcentaje, primero durante la descarga y luego durante la instalaci\xF3n en el rosario. Mant\xE9n la aplicaci\xF3n abierta y el rosario cerca. Si se interrumpe una actualizaci\xF3n por Bluetooth, el rosario muestra un aviso al reiniciarse. Tambi\xE9n aparece en la aplicaci\xF3n y en el panel al volver a conectarte. La versi\xF3n actual sigue intacta hasta recibir y verificar la nueva por completo. Repite la actualizaci\xF3n.\n\nEn los S3 AMOLED compatibles desde la versi\xF3n 2.04, la app prepara los tonos guardados antes de activar el Wi-Fi. En \xABTonos de aviso\xBB elige entre uno y tres temas y confirma. Solo se sustituyen los tonos internos. La voz y la tarjeta SD no cambian. Activa el tema en Ajustes.\n\nEn equipos compatibles elige \xABDescargar e instalar por Wi-Fi\xBB antes de cambiar de red. La conexi\xF3n Wi-Fi activa transmite firmware, idioma, voz e intenciones. Mant\xE9n Bluetooth activo. Para volver a Bluetooth, desactiva el Wi-Fi en la aplicaci\xF3n.\n\nEn los modelos S3 AMOLED compatibles con firmware 2.04 o posterior, instala tambi\xE9n los tonos por USB en Actualizaciones y datos. La voz y la tarjeta SD no cambian."
      ],
      [
        "Atualiza\xE7\xF5es e dados",
        "Escolhe at\xE9 tr\xEAs sons. Podes ouvi-los antes e depois da sele\xE7\xE3o. Para as inten\xE7\xF5es, escolhe o idioma e depois o pacote.\n\nCrie uma c\xF3pia. Com Internet e Bluetooth, toque em \xABProcurar atualiza\xE7\xF5es\xBB. Compare as vers\xF5es e confira o modelo e a orienta\xE7\xE3o antes de instalar.\n\nEscolha separadamente o idioma do dispositivo e a voz nos modelos compat\xEDveis. Transfira um pacote de cada vez. Mantenha a aplica\xE7\xE3o aberta at\xE9 \xE0 confirma\xE7\xE3o. Ap\xF3s o rein\xEDcio, volte a ligar e confira a vers\xE3o.\n\nA barra de progresso permanece logo abaixo da barra de estado do dispositivo, mesmo ao percorrer a p\xE1gina. Por baixo aparecem a etapa atual e a percentagem, primeiro durante a transfer\xEAncia e depois durante a instala\xE7\xE3o no ter\xE7o. Mant\xE9m a aplica\xE7\xE3o aberta e o ter\xE7o por perto. Se a atualiza\xE7\xE3o por Bluetooth for interrompida, o ter\xE7o apresenta um aviso ao reiniciar. A aplica\xE7\xE3o e o painel tamb\xE9m o mostram quando voltares a ligar. A vers\xE3o atual permanece intacta at\xE9 a nova ser recebida e verificada na \xEDntegra. Repete a atualiza\xE7\xE3o.\n\nNos S3 AMOLED compat\xEDveis a partir da vers\xE3o 2.04, a aplica\xE7\xE3o prepara os tons guardados antes de ligar o Wi-Fi. Em \xABTons de aviso\xBB, escolha entre um e tr\xEAs temas e confirme. S\xF3 os tons internos s\xE3o substitu\xEDdos. A voz e o cart\xE3o SD n\xE3o se alteram. Escolha o tema ativo nas defini\xE7\xF5es.\n\nNos modelos compat\xEDveis, escolha \xABBaixar e instalar por Wi-Fi\xBB antes de mudar de rede. O Wi-Fi ativo transmite firmware, idioma, voz e inten\xE7\xF5es. Mantenha o Bluetooth ligado. Para regressar ao Bluetooth, desligue o Wi-Fi na aplica\xE7\xE3o.\n\nNos modelos S3 AMOLED compat\xEDveis com firmware 2.04 ou posterior, instala tamb\xE9m os tons por USB em Atualiza\xE7\xF5es e dados. A voz e o cart\xE3o SD ficam inalterados."
      ],
      [
        "Aggiornamenti e dati",
        "Scegli fino a tre suoni. Puoi ascoltarli prima e dopo la scelta. Per le intenzioni scegli prima la lingua, poi il pacchetto.\n\nCrea un backup. Con Internet e Bluetooth attivi tocca \xABControlla aggiornamenti\xBB. Confronta le versioni e verifica modello e orientamento prima di installare.\n\nScegli separatamente la lingua del dispositivo e la voce sui modelli compatibili. Trasferisci un pacchetto alla volta. Lascia aperta l\u2019app fino alla conferma. Dopo il riavvio riconnetti e verifica la versione.\n\nLa barra di avanzamento rimane subito sotto la barra di stato del dispositivo, anche quando scorri la pagina. Sotto vedi la fase in corso e la percentuale, prima durante il download e poi durante l\u2019installazione sul rosario. Tieni aperta l\u2019app e il rosario vicino. Dopo un aggiornamento Bluetooth interrotto, il rosario mostra un avviso al riavvio. Lo vedrai anche nell\u2019app e nel pannello alla riconnessione. La versione attuale rimane intatta fino alla ricezione e verifica completa della nuova. Riprova l\u2019aggiornamento.\n\nSui dispositivi S3 AMOLED compatibili dalla versione 2.04, l\u2019app prepara i toni salvati prima di attivare il Wi-Fi. In \xABToni di avviso\xBB scegli da uno a tre temi e conferma. Cambiano solo i toni interni. Voce e scheda SD restano invariate. Attiva il tema nelle impostazioni.\n\nSui modelli compatibili scegli \xABScarica e installa tramite Wi-Fi\xBB prima di cambiare rete. Il Wi-Fi attivo trasferisce firmware, lingua, voce e intenzioni. Mantieni attivo il Bluetooth. Per tornare al Bluetooth, disattiva il Wi-Fi nell\u2019app.\n\nSui modelli S3 AMOLED compatibili con firmware 2.04 o successivo puoi installare i toni via USB in Aggiornamenti e dati. La voce e la scheda SD restano invariate."
      ],
      [
        "Updates & Data",
        "Elige usque ad tres sonos. Ante et post electionem eos audire potes. Pro intentionibus primum linguam, deinde fasciculum elige.\n\nPrimum fac exemplar. Coniunge telephonum interreti et rosarium per Bluetooth. Preme \xABCheck for updates\xBB. Compara versiones et ante institutionem genus et situm scrinii inspice.\n\nLinguam et vocem, si licet, separatim elige. Singulos fasciculos mitte. Applicationem apertam tene usque ad confirmationem. Post novum initium coniunge et versionem inspice.\n\nLinea progressus statim sub indice status machinae manet, etiam dum paginam volvis. Sub linea vides quid agatur et quot partes e centum iam perfectae sint, primum dum programma recipitur, deinde dum in rosario instituitur. Applicationem apertam et rosarium prope tene. Si renovatio per Bluetooth interrumpitur, rosarium monitionem ostendit cum iterum incipit. Eadem monitio in applicatione et in tabula apparet cum iterum coniungis. Versio prior integra manet donec nova tota recepta et probata est. Iterum conare.\n\nIn aptis instrumentis S3 AMOLED a versione 2.04 applicatio sonos servatos ante nexum Wi-Fi parat. Sub \xABNotification tones\xBB elige unum, duo vel tria genera sonorum et confirma. Soli soni interni mutantur. Vox et charta SD integrae manent. In \xABSettings\xBB elige genus sonorum quo uti vis.\n\nSi licet, elige \xABDownload and install via Wi-Fi\xBB antequam rete mutes. Per Wi-Fi mittuntur programma, lingua, vox et intentiones. Bluetooth activum serva. Ut solo Bluetooth utaris, Wi-Fi in applicatione exstingue.\n\nIn exemplaribus S3 AMOLED idoneis a versione 2.04 in Updates & Data sonos monitionum quoque per USB instituere potes. Vox et charta SD non mutantur."
      ]
    ]
  };
  function appImage(view, lang, theme) {
    return "companion/" + (lang === "la" ? "en" : lang) + "-" + (theme === "dark" ? "dark" : "light") + "-" + view + ".webp";
  }
  function companionChapters(lang) {
    const item = (image) => {
      const [title, body] = screens[image][languages.indexOf(lang)];
      if (image === "backup") return { image, title, body: body + "\n\n" + words(lang)("sdBackupHelp") + "\n\n" + words(lang)("sdBackupProgressHelp") };
      if (image === "intention-schedule") return { image, title, body: words(lang)("intentionDuration") + "\n\n" + words(lang)("intentionExpiry") + "\n\n" + body };
      if (image === "intentions-editor") return { image, title, body: body + "\n\n" + words(lang)("intentionDuration") + "\n\n" + words(lang)("readerHelp") + "\n\n" + words(lang)("intentionExpiry") };
      if (image === "settings") return { image, title, body: [body, words(lang)("formatChoice"), words(lang)("intentionExpiry"), words(lang)("masterMute"), words(lang)("idleTimer")].join("\n\n") };
      if (image === "prayer-wallpapers") return { image, title, body: body + "\n\n" + words(lang)("prayerDefaults") };
      return { image, title, body };
    };
    return [
      { id: "appStart", items: [item("app-settings"), item("downloads")] },
      { id: "pairing", items: [item("connection"), item("paired"), item("usb-connect"), item("usb-switch"), item("usb-board"), item("usb-confirm")] },
      { id: "appNavigation", items: [item("home")] },
      { id: "control", items: [item("device"), item("remote")] },
      { id: "personalize", items: [item("settings"), item("prayer-wallpapers"), item("installed"), item("files"), item("card"), item("mystery-pack"), item("wallpaper"), item("photo")] },
      { id: "activity", items: [item("history"), item("statistics"), item("sources"), item("combined")] },
      { id: "corrections", items: [item("history-editor")] },
      { id: "schedule", items: [item("intentions-editor"), item("intention-schedule")] },
      { id: "safekeeping", items: [item("backup")] },
      { id: "packages", items: [item("firmware"), item("updates")] }
    ];
  }

  // src/installation.ts
  var instructions = {
    "en": {
      "battery": "Install the battery \xB7 Waveshare video",
      "title": "Installation guide",
      "prepare": "Choose \u201CExisting device\u201D for updates. Bluetooth opens first. For a wired update, select USB and choose the components to update. Choose \u201CNew device\u201D for the first USB installation. \u201CGuided installation\u201D takes you through each choice and a final review. \u201CI know my way around\u201D opens all settings on one page. Use Chrome or Edge on a computer with a USB data cable. Back up existing data first. In guided setup, Back stays at the top left and Next at the top right until the final review.",
      "select": "Check the model printed on the board. Under Hardware select",
      "rect": "Portrait is preselected. For the rectangular Waveshare ESP32-S3 Touch AMOLED 1.8, check for V2. Order the version with a case and a battery. Choose portrait for an upright display or landscape for a wide one. In Auto mode, turn the device 180\xB0 and the display follows. Portrait stays vertical and landscape stays horizontal. The two layouts use different firmware.",
      "round": "Portrait is preselected. For a round model, open \u201CI have a different Rosary\u201D in guided setup. Only a few round models are in circulation for testing. They are not publicly available. Unless you have one, stay with the Waveshare 1.8 V2. Use the C3 option for the round ESP32-C3 only. For the round 1.75\u2033 AMOLED select ESP32-S3 Touch AMOLED 1.75.",
      "language": "For a new device only USB is available. Full installation and erasing all data are preselected. Erasing all data requires separate confirmation. For updates, \u201CSelected components only\u201D is preset with every available component checked. Uncheck anything you want to keep. The device language sets the menus, prayer names and mysteries on the display.",
      "wallpapers": "On AMOLED devices the tenth slot is free for another picture. Choose the painted or graphic set, or build your own in Wallpaper gallery. The gallery needs internet access. Both preset styles are included in the installer. Use \xD7 to remove a picture from the selection. The remaining pictures move up. Use + to add another from the gallery. Quick Start restores the painted set with five images on C3 or nine on AMOLED, including the four mystery groups. Check the preview. Selecting wallpapers replaces all existing wallpapers. In the web galleries, the link by the preview opens the Vatican article in a new tab. The code indicates its language. Some articles cover several people. In the package gallery, each + marks one free slot.",
      "intentions": "Spiritual Adoption is available in eight languages. The Pope\u2019s 2027 intentions are available in seven languages. Open the PDF beside the package to check the original text. Choose a language, then select one or more intentions. If you don\u2019t need any, select Next. You can create your own intentions in the editor at any time. For monthly packages you can use the dates for the specified year. When updating without erasing, USB preserves existing slots and schedules and skips identical prayers. Current Bluetooth firmware appends entries. Full erasure resets the schedule. To import months and years too, use Bluetooth or the new device setup.",
      "voice": "In guided setup, first choose up to three sound themes. Three are preselected. Clear a checkbox to swap a theme. In the next step choose the audio language and listen to the voices. OmniVoice is preselected. You can also use Chatterbox. The transfer replaces the voice and all sound themes. After restart choose the active theme in the dashboard.",
      "example": "You can choose the spoken language separately. You can keep the menus in English and hear the prayers in Latin.",
      "voiceUpdate": "You can install a missing voice or replace it at any time without reinstalling the firmware. In the web installer, open Bluetooth, then \u201CUpload audio via Bluetooth\u201D. Choose the audio set, language and voice. Click \u201CConnect & Upload\u201D, select your Smart Rosary and approve the transfer on its display. Wait for confirmation. A Bluetooth voice pack restores the default sounds.\n\nOn an existing S3 AMOLED with firmware 2.04 or newer, select one to three themes. For USB, open Audio and the sound picker, then choose \u201CTransfer sounds only\u201D. For Bluetooth, use the separate sound picker and OK \u2192 Connect & Upload. Allow access on the Rosary and wait for confirmation. Voice and microSD files are preserved.",
      "voiceAction": "Install or change a voice",
      "silent": "The C3 has no speech output. USB installation skips audio on this model.",
      "write": "Check \u201CErase the entire device before flashing\u201D before you continue. Clear it to skip a full erase. A full erase deletes all device data, including prayer history, settings and intentions. Click Connect & Upload.",
      "portTitle": "Which USB port should I choose?",
      "portPick": "If your browser asks for a serial port, select the entry for your rosary, often called \u201CUSB JTAG/serial debug unit\u201D, then click Connect. Names and numbers vary.",
      "portCheck": "Unsure? Before starting the transfer, unplug the rosary and reconnect it. Choose the port that disappears and returns. Keep the cable connected throughout installation.",
      "confirm": "Check the model and erase option before confirming. With selected components, answer No to keep your choices or Yes for a full installation with erase. Empty flash or a recognized Waveshare V2 demo selects full installation automatically. Confirm only if you want to delete all data. Cancel to stop before writing.",
      "finish": "Keep the cable connected until installation completes. Restart if needed, check the language and connect the app to set the clock. If no port appears, try another data cable or USB port.",
      "update": "Bluetooth is for an existing installation. Select the desired update, choose the correct Smart Rosary and approve access on its display. Install complete wallpaper sets by USB only. This replaces all wallpapers, including personal pictures. For individual pictures such as PMK D\xFCsseldorf, use Bluetooth in the dashboard or the Smart Rosary app. Coming in the next firmware and app versions \xB7 After an interrupted Bluetooth update the rosary displays a notice on restart. The app and dashboard also show it when you reconnect. The current firmware remains intact until the new version is fully received and verified. Try the update again."
    },
    "de": {
      "battery": "Akku einbauen \xB7 Waveshare-Video",
      "title": "Installationsanleitung",
      "prepare": "W\xE4hle f\xFCr Updates \u201EVorhandenes Ger\xE4t\u201C. Zuerst \xF6ffnet sich die Bluetooth-Ansicht. F\xFCr ein Update per Kabel w\xE4hle USB und dann die gew\xFCnschten Bereiche. F\xFCr die erste USB-Installation w\xE4hle \u201ENeues Ger\xE4t\u201C. \u201EGef\xFChrte Installation\u201C f\xFChrt dich durch die Auswahl bis zur Schlusskontrolle. \u201EIch kenne mich aus\u201C zeigt alle Einstellungen auf einer Seite. Verwende Chrome oder Edge am Computer und ein USB-Datenkabel. Sichere vorhandene Daten vorher. In der gef\xFChrten Installation bleibt \u201EZur\xFCck\u201C oben links. Bis zur Schlusskontrolle findest du \u201EWeiter\u201C immer oben rechts.",
      "select": "Pr\xFCfe die Modellbezeichnung auf der Platine. W\xE4hle unter Hardware",
      "rect": "Das Hochformat ist vorausgew\xE4hlt. Pr\xFCfe beim rechteckigen Waveshare ESP32-S3 Touch AMOLED 1.8 die Kennzeichnung V2. Bestelle die Variante mit Geh\xE4use und Akku. W\xE4hle \u201Eportrait\u201C f\xFCr Hochformat oder \u201Elandscape\u201C f\xFCr Querformat. Im Modus \u201EAuto\u201C dreht sich die Anzeige mit, wenn du das Ger\xE4t um 180\xB0 drehst. Hochformat bleibt hochkant, Querformat bleibt waagerecht. F\xFCr den Wechsel zwischen beiden brauchst du wegen der unterschiedlichen Bildschirmaufteilung die andere Firmware.",
      "round": "Das Hochformat ist vorausgew\xE4hlt. F\xFCr einen runden Rosary \xF6ffne in der gef\xFChrten Installation \u201EIch habe einen anderen Rosary\u201C. Die runden Modelle sind nur in kleiner St\xFCckzahl f\xFCr Tests im Umlauf und nicht \xF6ffentlich erh\xE4ltlich. Wenn du keines davon hast, bleib beim Waveshare 1.8 V2. W\xE4hle die C3-Option nur f\xFCr den runden ESP32-C3. F\xFCr das runde 1,75-Zoll-Modell w\xE4hle ESP32-S3 Touch AMOLED 1.75.",
      "language": "Bei einem neuen Ger\xE4t ist nur USB verf\xFCgbar. Komplettinstallation und vollst\xE4ndiges L\xF6schen sind vorausgew\xE4hlt. Das L\xF6schen aller Daten musst du separat best\xE4tigen. F\xFCr Updates ist \u201ENur ausgew\xE4hlte Bereiche\u201C mit allen verf\xFCgbaren H\xE4kchen voreingestellt. Entferne die H\xE4kchen bei allem, was du behalten m\xF6chtest. Die Ger\xE4tesprache gilt f\xFCr Men\xFCs, Gebetsnamen und Geheimnisse auf dem Display.",
      "wallpapers": "Auf dem AMOLED bleibt der zehnte Platz f\xFCr ein weiteres Bild frei. W\xE4hle das malerische oder grafische Paket oder stelle in der Bildergalerie dein eigenes zusammen. Die Galerie braucht eine Internetverbindung. Beide festen Bildpakete sind im Installer enthalten. Mit \xD7 entfernst du ein Bild aus der Auswahl. Die \xFCbrigen Bilder r\xFCcken nach. \xDCber + f\xFCgst du ein Bild aus der Galerie hinzu. Quick Start l\xE4dt die malerischen Standardbilder. Auf dem C3 sind es f\xFCnf, auf AMOLED neun inklusive der vier Geheimnisgruppen. Pr\xFCfe die Vorschau. Bei Auswahl eines Hintergrundpakets werden alle bisherigen Hintergrundbilder ersetzt. In den Web-Galerien \xF6ffnet der Link an der Vorschau den Vatikan-Beitrag in einem neuen Tab. Das K\xFCrzel zeigt die Sprache an. Manche Beitr\xE4ge stellen mehrere Menschen vor. In der Paketgalerie steht jedes K\xE4stchen mit + f\xFCr einen freien Platz.",
      "intentions": "Die Geistige Adoption gibt es in acht Sprachen. Die Gebetsanliegen des Papstes f\xFCr 2027 gibt es in sieben Sprachen. \xD6ffne das PDF beim Paket, um den Wortlaut zu pr\xFCfen. W\xE4hle die Sprache und markiere dann eine oder mehrere Intentionen. Wenn du keine brauchst, klicke einfach auf \u201EWeiter\u201C. Eigene Intentionen kannst du jederzeit im Editor erstellen. Bei Monatspaketen kannst du die Termine f\xFCr das angegebene Jahr \xFCbernehmen. Beim Aktualisieren ohne L\xF6schen beh\xE4lt USB die bisherigen Pl\xE4tze und Zuordnungen im Zeitplan und \xFCberspringt identische Gebete. Die aktuelle Bluetooth-Firmware h\xE4ngt Eintr\xE4ge an. Vollst\xE4ndiges L\xF6schen setzt den Zeitplan zur\xFCck. F\xFCr die \xDCbernahme von Monat und Jahr nutze Bluetooth oder die Neueinrichtung.",
      "voice": "In der gef\xFChrten Installation w\xE4hlst du zuerst bis zu drei Klangthemen. Drei sind vorausgew\xE4hlt. Entferne ein H\xE4kchen, um ein anderes Thema zu w\xE4hlen. Im n\xE4chsten Schritt w\xE4hlst du Audiosprache und Stimme und h\xF6rst die Sprachproben an. OmniVoice ist vorausgew\xE4hlt. Alternativ gibt es Chatterbox. Die \xDCbertragung ersetzt die Stimme und alle Klangthemen. Nach dem Neustart w\xE4hlst du das aktive Thema im Dashboard.",
      "example": "Die Sprache der Sprachausgabe w\xE4hlst du separat. Du kannst zum Beispiel das Men\xFC auf Deutsch nutzen und die Gebete auf Latein h\xF6ren.",
      "voiceUpdate": "Du kannst eine Stimme jederzeit nachinstallieren oder wechseln. Die Firmware musst du daf\xFCr nicht neu installieren. \xD6ffne im Web-Installer unter \u201EBluetooth\u201C den Bereich \u201EAudio per Bluetooth hochladen\u201C. W\xE4hle Audioset, Sprache und Stimme. Klicke auf \u201EVerbinden & Hochladen\u201C, w\xE4hle deinen Smart Rosary und best\xE4tige den Zugriff auf dem Ger\xE4t. Warte auf die Erfolgsmeldung. Ein Sprachpaket per Bluetooth setzt die T\xF6ne auf die Standardauswahl zur\xFCck.\n\nW\xE4hle beim S3 AMOLED ab Firmware 2.04 \u201EVorhandenes Ger\xE4t\u201C. Unter USB \xF6ffnest du bei Audio die Status- und Hinweist\xF6ne. W\xE4hle ein bis drei Klangthemen und klicke auf \u201ENur T\xF6ne \xFCbertragen\u201C. Unter Bluetooth verwendest du die eigene Tonauswahl und \u201EOK \u2192 Verbinden & Hochladen\u201C. Erlaube die Verbindung am Rosary und warte auf die Best\xE4tigung. Stimme und microSD bleiben unver\xE4ndert.",
      "voiceAction": "Stimme installieren oder wechseln",
      "silent": "Der C3 hat keine Sprachausgabe. Die USB-Installation \xFCberspringt bei diesem Modell die Audiodaten.",
      "write": "Pr\xFCfe das H\xE4kchen bei \u201EVor dem Flashen vollst\xE4ndig l\xF6schen\u201C. Entferne es, wenn du den Speicher nicht vollst\xE4ndig l\xF6schen m\xF6chtest. Beim vollst\xE4ndigen L\xF6schen gehen alle Daten auf dem Ger\xE4t verloren, auch der Gebetsverlauf, die Einstellungen und die Intentionen. Klicke auf \u201EVerbinden & Hochladen\u201C.",
      "portTitle": "Welcher USB-Anschluss ist der richtige?",
      "portPick": "Fragt der Browser nach einem seriellen Port, w\xE4hle den Eintrag deines Rosenkranzes und klicke auf \u201EVerbinden\u201C. Oft hei\xDFt er \u201EUSB JTAG/serial debug unit\u201C. Name und Nummer k\xF6nnen abweichen.",
      "portCheck": "Unsicher? Ziehe vor Beginn der \xDCbertragung das USB-Kabel ab und stecke es wieder ein. W\xE4hle den Anschluss, der verschwindet und wieder erscheint. Lass das Kabel w\xE4hrend der Installation eingesteckt.",
      "confirm": "Pr\xFCfe vor der Best\xE4tigung das Modell und die L\xF6schoption. Bei \u201ENur ausgew\xE4hlte Bereiche\u201C beh\xE4lt \u201ENein\u201C deine Auswahl. \u201EJa\u201C wechselt zur Komplettinstallation mit L\xF6schen. Bei leerem Speicher oder erkannter Waveshare-V2-Demo ist diese bereits vorausgew\xE4hlt. Best\xE4tige nur, wenn alle Daten gel\xF6scht werden d\xFCrfen. Mit \u201EAbbrechen\u201C wird nichts geschrieben.",
      "finish": "Lass das Kabel bis zur Erfolgsmeldung angeschlossen. Starte das Ger\xE4t bei Bedarf neu, pr\xFCfe die Sprache und verbinde die App zum Stellen der Uhr. Fehlt der Anschluss, probiere ein anderes Datenkabel oder einen anderen USB-Port.",
      "update": "Bluetooth ist f\xFCr bereits installierte Ger\xE4te gedacht. W\xE4hle das gew\xFCnschte Update, dann den passenden Smart Rosary und best\xE4tige den Zugriff auf seinem Display. Ganze Hintergrundpakete installierst du nur per USB. Dabei werden alle Hintergrundbilder ersetzt, auch eigene. Einzelne Bilder wie PMK D\xFCsseldorf \xFCbertr\xE4gst du per Bluetooth mit dem Dashboard oder der Smart Rosary App. Vorschau auf die n\xE4chste Firmware- und App-Version \xB7 Nach einem abgebrochenen Bluetooth-Update zeigt der Rosenkranz beim Neustart einen Hinweis. Beim erneuten Verbinden erscheint er auch in der App und im Dashboard. Die bisherige Firmware bleibt intakt, bis die neue vollst\xE4ndig \xFCbertragen und gepr\xFCft wurde. Versuche das Update erneut."
    },
    "pl": {
      "battery": "Monta\u017C akumulatora \xB7 Film Waveshare",
      "title": "Instrukcja instalacji",
      "prepare": "Wybierz \u201EU\u017Cywane urz\u0105dzenie\u201D przy aktualizacji. Najpierw otworzy si\u0119 zak\u0142adka Bluetooth. Aby u\u017Cy\u0107 kabla, wybierz USB i zaznacz sk\u0142adniki do aktualizacji. Wybierz \u201ENowe urz\u0105dzenie\u201D przy pierwszej instalacji przez USB. \u201EInstalacja z przewodnikiem\u201D prowadzi krok po kroku do podsumowania. \u201EZnam si\u0119 na tym\u201D pokazuje wszystkie opcje na jednej stronie. U\u017Cyj Chrome lub Edge na komputerze oraz kabla USB do transmisji danych. Najpierw wykonaj kopi\u0119 danych. W instalacji krok po kroku przycisk cofania jest u g\xF3ry po lewej, a przej\u015Bcie dalej po prawej, a\u017C do podsumowania.",
      "select": "Sprawd\u017A model na p\u0142ytce. W polu sprz\u0119tu wybierz",
      "rect": "Domy\u015Blnie wybrano uk\u0142ad pionowy. Na prostok\u0105tnym Waveshare ESP32-S3 Touch AMOLED 1.8 sprawd\u017A oznaczenie V2. Zam\xF3w wersj\u0119 z obudow\u0105 i akumulatorem. Wybierz \u201Eportrait\u201D dla uk\u0142adu pionowego lub \u201Elandscape\u201D dla poziomego. W trybie \u201EAuto\u201D ekran obraca si\u0119 wraz z urz\u0105dzeniem o 180\xB0. Uk\u0142ad pionowy pozostaje pionowy, a poziomy pozostaje poziomy. Zmiana uk\u0142adu wymaga innej wersji oprogramowania.",
      "round": "Domy\u015Blnie wybrano uk\u0142ad pionowy. Je\u015Bli masz okr\u0105g\u0142y model, w instalacji z przewodnikiem wybierz \u201EMam inny r\xF3\u017Caniec\u201D. Okr\u0105g\u0142e modele powsta\u0142y w niewielkiej liczbie wy\u0142\u0105cznie do test\xF3w i nie s\u0105 og\xF3lnie dost\u0119pne. Je\u015Bli takiego nie masz, pozosta\u0144 przy Waveshare 1.8 V2. Opcja C3 jest tylko dla okr\u0105g\u0142ego ESP32-C3. Dla okr\u0105g\u0142ego ekranu 1,75\u2033 wybierz ESP32-S3 Touch AMOLED 1.75.",
      "language": "Dla nowego urz\u0105dzenia dost\u0119pne jest tylko USB. Domy\u015Blnie wybrano pe\u0142n\u0105 instalacj\u0119 i usuni\u0119cie wszystkich danych. Usuni\u0119cie wszystkich danych wymaga osobnego potwierdzenia. Przy aktualizacji domy\u015Blnie zaznaczone s\u0105 wszystkie dost\u0119pne elementy w trybie \u201ETylko wybrane elementy\u201D. Odznacz te, kt\xF3re chcesz zachowa\u0107. J\u0119zyk urz\u0105dzenia okre\u015Bla j\u0119zyk menu, nazw modlitw i tajemnic na ekranie.",
      "wallpapers": "W modelach AMOLED dziesi\u0105te miejsce pozostaje wolne na dodatkowy obraz. Wybierz zestaw malarski lub graficzny albo utw\xF3rz w\u0142asny w galerii tapet. Galeria wymaga dost\u0119pu do internetu. Instalator zawiera oba gotowe zestawy. Znakiem \xD7 usuniesz obraz z zestawu. Pozosta\u0142e obrazy przesun\u0105 si\u0119 na wolne miejsca. Znakiem + dodasz obraz z galerii. Quick Start przywraca zestaw malarski. C3 ma pi\u0119\u0107 obraz\xF3w, a AMOLED dziewi\u0119\u0107, w tym cztery cz\u0119\u015Bci r\xF3\u017Ca\u0144ca. Sprawd\u017A podgl\u0105d. Instalacja pakietu tapet zast\u0119puje wszystkie zapisane tapety. W galeriach internetowych link przy podgl\u0105dzie otwiera tekst watyka\u0144ski w nowej karcie. Skr\xF3t wskazuje j\u0119zyk. Niekt\xF3re teksty dotycz\u0105 kilku os\xF3b. W galerii pakietu ka\u017Cde pole z plusem oznacza jedno wolne miejsce.",
      "intentions": "Duchowa Adopcja jest dost\u0119pna w o\u015Bmiu j\u0119zykach. Papieskie intencje na rok 2027 s\u0105 dost\u0119pne w siedmiu j\u0119zykach. Otw\xF3rz plik PDF przy pakiecie, aby sprawdzi\u0107 oryginalny tekst. Wybierz j\u0119zyk, a nast\u0119pnie zaznacz jedn\u0105 lub kilka intencji. Je\u015Bli \u017Cadnej nie potrzebujesz, kliknij \u201EDalej\u201D. W\u0142asne intencje mo\u017Cesz w ka\u017Cdej chwili utworzy\u0107 w edytorze. Mo\u017Cesz zastosowa\u0107 daty z pakietu na wskazany rok. Przy aktualizacji bez kasowania USB zachowuje miejsca i harmonogram, pomijaj\u0105c identyczne modlitwy. Aktualne oprogramowanie przez Bluetooth dopisuje intencje. Pe\u0142ne kasowanie usuwa harmonogram. Aby przej\u0105\u0107 miesi\u0105ce i lata, u\u017Cyj Bluetooth lub konfiguracji nowego urz\u0105dzenia.",
      "voice": "W instalacji krok po kroku wybierz najpierw do trzech motyw\xF3w d\u017Awi\u0119kowych. Trzy s\u0105 ju\u017C zaznaczone. Odznacz jeden, aby wybra\u0107 inny. W kolejnym kroku wybierz j\u0119zyk nagra\u0144 i pos\u0142uchaj g\u0142os\xF3w. Domy\u015Blnie wybrano OmniVoice. Mo\u017Cesz te\u017C wybra\u0107 Chatterbox. Przes\u0142anie zast\u0105pi g\u0142os i wszystkie motywy. Po ponownym uruchomieniu wybierz aktywny motyw w panelu.",
      "example": "J\u0119zyk nagra\u0144 mo\u017Cesz wybra\u0107 osobno. Mo\u017Cesz na przyk\u0142ad korzysta\u0107 z polskiego menu i s\u0142ucha\u0107 modlitw po \u0142acinie.",
      "voiceUpdate": "G\u0142os mo\u017Cesz doinstalowa\u0107 lub zmieni\u0107 w dowolnej chwili bez ponownej instalacji oprogramowania. W instalatorze internetowym wybierz Bluetooth i przejd\u017A do sekcji \u201EWgraj audio przez Bluetooth\u201D. Wybierz zestaw nagra\u0144, j\u0119zyk i g\u0142os. Kliknij \u201EPo\u0142\u0105cz i wgraj\u201D, wybierz sw\xF3j Smart Rosary i zezw\xF3l na dost\u0119p na ekranie urz\u0105dzenia. Poczekaj na potwierdzenie. Pakiet g\u0142osowy przez Bluetooth przywraca domy\u015Blne d\u017Awi\u0119ki.\n\nNa S3 AMOLED od wersji 2.04 wybierz istniej\u0105ce urz\u0105dzenie i od jednego do trzech motyw\xF3w. Dla USB w sekcji audio otw\xF3rz wyb\xF3r d\u017Awi\u0119k\xF3w i kliknij \u201EPrze\u015Blij tylko d\u017Awi\u0119ki\u201D. Dla Bluetooth u\u017Cyj osobnego wyboru i OK \u2192 Po\u0142\u0105cz i prze\u015Blij. Potwierd\u017A dost\u0119p na r\xF3\u017Ca\u0144cu i poczekaj na wynik. G\u0142os i microSD pozostaj\u0105 bez zmian.",
      "voiceAction": "Zainstaluj lub zmie\u0144 g\u0142os",
      "silent": "C3 nie obs\u0142uguje mowy. Instalator USB pomija nagrania dla tego modelu.",
      "write": "Sprawd\u017A opcj\u0119 \u201EWyczy\u015B\u0107 ca\u0142\u0105 pami\u0119\u0107 przed instalacj\u0105\u201D. Odznacz j\u0105, je\u015Bli nie chcesz kasowa\u0107 ca\u0142ej pami\u0119ci. Pe\u0142ne kasowanie usuwa wszystkie dane urz\u0105dzenia, w tym histori\u0119 modlitwy, ustawienia i intencje. Kliknij \u201EPo\u0142\u0105cz i wgraj\u201D.",
      "portTitle": "Kt\xF3ry port USB wybra\u0107?",
      "portPick": "Je\u015Bli przegl\u0105darka poprosi o port szeregowy, wybierz sw\xF3j r\xF3\u017Caniec i kliknij \u201EPo\u0142\u0105cz\u201D. Cz\u0119sto jest to \u201EUSB JTAG/serial debug unit\u201D. Nazwa i numer mog\u0105 si\u0119 r\xF3\u017Cni\u0107.",
      "portCheck": "Masz w\u0105tpliwo\u015Bci? Przed rozpocz\u0119ciem przesy\u0142ania od\u0142\u0105cz r\xF3\u017Caniec i pod\u0142\u0105cz go ponownie. Wybierz port, kt\xF3ry znika i pojawia si\u0119 ponownie. Nie od\u0142\u0105czaj kabla podczas instalacji.",
      "confirm": "Przed potwierdzeniem sprawd\u017A model i opcj\u0119 kasowania. Przy wybranych elementach \u201ENie\u201D zachowuje wyb\xF3r, a \u201ETak\u201D oznacza pe\u0142n\u0105 instalacj\u0119 z usuni\u0119ciem danych. Przy pustej pami\u0119ci lub rozpoznanej wersji demonstracyjnej Waveshare V2 instalator sam wybiera pe\u0142n\u0105 instalacj\u0119. Potwierd\u017A tylko wtedy, gdy chcesz usun\u0105\u0107 wszystkie dane. Anulowanie zatrzyma instalacj\u0119 przed zapisem.",
      "finish": "Nie od\u0142\u0105czaj kabla do zako\u0144czenia instalacji. W razie potrzeby uruchom urz\u0105dzenie ponownie. Sprawd\u017A j\u0119zyk i po\u0142\u0105cz aplikacj\u0119, aby ustawi\u0107 zegar. Je\u015Bli nie ma portu, wypr\xF3buj inny kabel lub port USB.",
      "update": "Bluetooth s\u0142u\u017Cy do aktualizacji po instalacji. Wybierz aktualizacj\u0119 i w\u0142a\u015Bciwy Smart Rosary, a nast\u0119pnie zezw\xF3l na dost\u0119p na ekranie urz\u0105dzenia. Ca\u0142e pakiety tapet instaluj tylko przez USB. Zast\u0105pi to wszystkie tapety, r\xF3wnie\u017C w\u0142asne. Pojedyncze tapety, np. PMK D\xFCsseldorf, prze\u015Blij przez Bluetooth w panelu lub aplikacji Smart Rosary. W nast\u0119pnych wersjach oprogramowania i aplikacji \xB7 Po przerwaniu aktualizacji przez Bluetooth r\xF3\u017Caniec wy\u015Bwietla komunikat przy ponownym uruchomieniu. Po po\u0142\u0105czeniu zobaczysz go te\u017C w aplikacji i panelu. Dotychczasowa wersja pozostaje nienaruszona do czasu przes\u0142ania i sprawdzenia ca\u0142ej nowej wersji. Pon\xF3w aktualizacj\u0119."
    },
    "fr": {
      "battery": "Installer la batterie \xB7 Vid\xE9o Waveshare",
      "title": "Guide d\u2019installation",
      "prepare": "Choisissez \xAB Appareil existant \xBB pour une mise \xE0 jour. L\u2019onglet Bluetooth s\u2019ouvre en premier. Pour une mise \xE0 jour par c\xE2ble, choisissez USB puis les \xE9l\xE9ments \xE0 mettre \xE0 jour. Choisissez \xAB Nouvel appareil \xBB pour la premi\xE8re installation USB. \xAB Installation guid\xE9e \xBB vous accompagne jusqu\u2019au r\xE9capitulatif. \xAB Je connais la proc\xE9dure \xBB regroupe les r\xE9glages sur une page. Utilisez Chrome ou Edge sur ordinateur avec un c\xE2ble de donn\xE9es USB. Sauvegardez vos donn\xE9es au pr\xE9alable. Dans le parcours guid\xE9, revenez en arri\xE8re en haut \xE0 gauche et avancez en haut \xE0 droite jusqu\u2019au r\xE9capitulatif.",
      "select": "V\xE9rifiez la r\xE9f\xE9rence sur la carte. Dans la liste du mat\xE9riel, choisissez",
      "rect": "Le mode portrait est pr\xE9s\xE9lectionn\xE9. Sur le Waveshare ESP32-S3 Touch AMOLED 1.8 rectangulaire, v\xE9rifiez la mention V2. Commandez la version avec bo\xEEtier et batterie. Choisissez \xAB portrait \xBB \xE0 la verticale ou \xAB landscape \xBB \xE0 l\u2019horizontale. En mode \xAB Auto \xBB, l\u2019\xE9cran suit une rotation de 180\xB0 de l\u2019appareil. Le mode portrait reste vertical et le paysage horizontal. Chaque disposition n\xE9cessite son propre micrologiciel.",
      "round": "Le mode portrait est pr\xE9s\xE9lectionn\xE9. Pour un mod\xE8le rond, ouvrez \xAB J\u2019ai un autre chapelet \xBB dans l\u2019installation guid\xE9e. Les rares mod\xE8les ronds sont r\xE9serv\xE9s aux essais et ne sont pas distribu\xE9s au public. Si vous n\u2019en avez pas, gardez le Waveshare 1.8 V2. R\xE9servez l\u2019option C3 au mod\xE8le rond ESP32-C3. Pour l\u2019\xE9cran rond de 1,75\u2033, choisissez ESP32-S3 Touch AMOLED 1.75.",
      "language": "Pour un appareil neuf, seul le port USB est disponible. L\u2019installation compl\xE8te et l\u2019effacement de toutes les donn\xE9es sont pr\xE9s\xE9lectionn\xE9s. L\u2019effacement de toutes les donn\xE9es n\xE9cessite une confirmation distincte. Pour les mises \xE0 jour, le mode \xAB \xC9l\xE9ments s\xE9lectionn\xE9s uniquement \xBB coche tous les \xE9l\xE9ments disponibles par d\xE9faut. D\xE9cochez ceux \xE0 conserver. La langue de l\u2019appareil d\xE9termine celle des menus, des noms des pri\xE8res et des myst\xE8res \xE0 l\u2019\xE9cran.",
      "wallpapers": "Sur les mod\xE8les AMOLED, la dixi\xE8me place reste libre pour une autre image. Choisissez un lot de peintures ou d\u2019illustrations ou cr\xE9ez le v\xF4tre dans la galerie de fonds. La galerie n\xE9cessite une connexion Internet. Les deux lots pr\xE9d\xE9finis sont inclus dans le programme d\u2019installation. Retirez une image de la s\xE9lection avec \xD7. Les autres se d\xE9calent. Utilisez + pour ajouter une image de la galerie. Quick Start r\xE9tablit les images peintes. Le C3 en propose cinq et les mod\xE8les AMOLED neuf, dont les quatre groupes de myst\xE8res. V\xE9rifiez l\u2019aper\xE7u. L\u2019installation d\u2019un pack remplace tous les fonds enregistr\xE9s. Dans les galeries web, le lien pr\xE8s de l\u2019aper\xE7u ouvre l\u2019article du Vatican dans un nouvel onglet. Le code indique la langue. Certains articles pr\xE9sentent plusieurs personnes. Dans la galerie du pack, chaque case avec un + indique un emplacement libre.",
      "intentions": "L\u2019adoption spirituelle est disponible en huit langues. Les intentions du pape pour 2027 sont disponibles en sept langues. Ouvrez le PDF \xE0 c\xF4t\xE9 du pack pour v\xE9rifier le texte original. Choisissez une langue, puis cochez une ou plusieurs intentions. Si vous n\u2019en souhaitez aucune, passez \xE0 l\u2019\xE9tape suivante. Cr\xE9ez vos propres intentions \xE0 tout moment dans l\u2019\xE9diteur. Vous pouvez utiliser les dates du pack pour l\u2019ann\xE9e indiqu\xE9e. Sans effacement, la mise \xE0 jour USB conserve les positions et le calendrier et ignore les pri\xE8res identiques. Le micrologiciel actuel ajoute les intentions par Bluetooth. Un effacement complet supprime le calendrier. Pour importer les mois et les ann\xE9es, utilisez Bluetooth ou la configuration initiale.",
      "voice": "En mode guid\xE9, choisissez d\u2019abord jusqu\u2019\xE0 trois th\xE8mes sonores. Trois sont pr\xE9s\xE9lectionn\xE9s. D\xE9cochez un th\xE8me pour le remplacer. \xC0 l\u2019\xE9tape suivante, choisissez la langue audio et \xE9coutez les voix. OmniVoice est pr\xE9s\xE9lectionn\xE9. Vous pouvez aussi choisir Chatterbox. Le transfert remplace la voix et tous les th\xE8mes. Apr\xE8s le red\xE9marrage, activez le th\xE8me voulu dans le tableau de bord.",
      "example": "La langue audio se choisit s\xE9par\xE9ment. Vous pouvez garder les menus en fran\xE7ais et \xE9couter les pri\xE8res en latin.",
      "voiceUpdate": "Vous pouvez installer ou remplacer une voix \xE0 tout moment sans r\xE9installer le micrologiciel. Dans l\u2019installateur web, ouvrez Bluetooth, puis \xAB T\xE9l\xE9verser l\u2019audio via Bluetooth \xBB. Choisissez le jeu audio, la langue et la voix. Cliquez sur \xAB Connecter et t\xE9l\xE9verser \xBB, s\xE9lectionnez votre Smart Rosary et autorisez le transfert sur son \xE9cran. Attendez la confirmation. Un pack vocal par Bluetooth r\xE9tablit les sons par d\xE9faut.\n\nSur le S3 AMOLED \xE0 partir de la version 2.04, choisis un appareil existant et s\xE9lectionne un \xE0 trois th\xE8mes. En USB, ouvre les sons sous Audio puis \xAB Transf\xE9rer uniquement les sons \xBB. En Bluetooth, utilise la s\xE9lection d\xE9di\xE9e puis OK \u2192 Connecter et envoyer. Autorise l\u2019acc\xE8s sur le chapelet et attends la confirmation. La voix et la carte microSD restent intactes.",
      "voiceAction": "Installer ou changer de voix",
      "silent": "Le C3 ne propose pas de synth\xE8se vocale. L\u2019installation USB ignore les donn\xE9es audio de ce mod\xE8le.",
      "write": "V\xE9rifiez la case \xAB Tout effacer avant l\u2019installation \xBB. D\xE9cochez-la pour \xE9viter un effacement complet. L\u2019effacement complet supprime toutes les donn\xE9es, y compris l\u2019historique de pri\xE8re, les r\xE9glages et les intentions. Cliquez sur \xAB Connecter et t\xE9l\xE9verser \xBB.",
      "portTitle": "Quel port USB choisir ?",
      "portPick": "Si le navigateur demande un port s\xE9rie, s\xE9lectionnez votre chapelet et cliquez sur \xAB Connexion \xBB. Le port est souvent nomm\xE9 \xAB USB JTAG/serial debug unit \xBB. Le nom et le num\xE9ro peuvent varier.",
      "portCheck": "En cas de doute, d\xE9branchez puis rebranchez le chapelet avant le transfert. Choisissez le port qui dispara\xEEt puis r\xE9appara\xEEt. Laissez le c\xE2ble branch\xE9 pendant l\u2019installation.",
      "confirm": "V\xE9rifiez le mod\xE8le et l\u2019option d\u2019effacement avant de confirmer. Pour les \xE9l\xE9ments s\xE9lectionn\xE9s, \xAB Non \xBB conserve le choix et \xAB Oui \xBB lance une installation compl\xE8te avec effacement. Si la m\xE9moire est vide ou si la d\xE9mo Waveshare V2 est reconnue, ce mode est pr\xE9s\xE9lectionn\xE9. Confirmez uniquement pour supprimer toutes les donn\xE9es. Annuler emp\xEAche toute \xE9criture.",
      "finish": "Laissez le c\xE2ble branch\xE9 jusqu\u2019\xE0 la fin. Red\xE9marrez si n\xE9cessaire, v\xE9rifiez la langue et connectez l\u2019application pour r\xE9gler l\u2019heure. Si le port manque, essayez un autre c\xE2ble ou port USB.",
      "update": "Bluetooth sert aux mises \xE0 jour apr\xE8s installation. Choisissez la mise \xE0 jour et le bon Smart Rosary, puis autorisez l\u2019acc\xE8s sur son \xE9cran. Les packs complets s\u2019installent uniquement par USB. Toutes les images de fond sont remplac\xE9es, y compris les images personnelles. Pour une seule image comme PMK D\xFCsseldorf, utilisez le Bluetooth depuis le tableau de bord ou l\u2019application Smart Rosary. Dans les prochaines versions du micrologiciel et de l\u2019application \xB7 Apr\xE8s une mise \xE0 jour Bluetooth interrompue, le chapelet affiche un message au red\xE9marrage. Il appara\xEEt aussi dans l\u2019application et le tableau de bord \xE0 la reconnexion. La version actuelle reste intacte jusqu\u2019\xE0 la r\xE9ception et \xE0 la v\xE9rification de toute la nouvelle version. Relance la mise \xE0 jour."
    },
    "es": {
      "battery": "Instalar la bater\xEDa \xB7 V\xEDdeo de Waveshare",
      "title": "Gu\xEDa de instalaci\xF3n",
      "prepare": "Para actualizar, elige \xABDispositivo existente\xBB. Se abre primero la pesta\xF1a Bluetooth. Para actualizar por cable, elige USB y selecciona los componentes. Para instalar por USB por primera vez, elige \xABDispositivo nuevo\xBB. \xABInstalaci\xF3n guiada\xBB te lleva paso a paso hasta el resumen final. \xABYa s\xE9 c\xF3mo hacerlo\xBB re\xFAne los ajustes en una p\xE1gina. Usa Chrome o Edge en un ordenador y un cable USB de datos. Guarda antes una copia de los datos. En la instalaci\xF3n guiada, vuelve atr\xE1s arriba a la izquierda y avanza arriba a la derecha hasta el resumen.",
      "select": "Comprueba el modelo de la placa. En la lista de hardware elige",
      "rect": "Se preselecciona la orientaci\xF3n vertical. En el Waveshare ESP32-S3 Touch AMOLED 1.8 rectangular comprueba la marca V2. Pide la versi\xF3n con carcasa y bater\xEDa. Elige \xABportrait\xBB en vertical o \xABlandscape\xBB en horizontal. En modo \xABAuto\xBB, la pantalla gira 180\xB0 al darle la vuelta al dispositivo. El formato vertical sigue siendo vertical y el horizontal sigue siendo horizontal. Cada dise\xF1o requiere su propio firmware.",
      "round": "Se preselecciona la orientaci\xF3n vertical. Para el modelo redondo, abre \xABTengo otro rosario\xBB en la instalaci\xF3n guiada. Solo circulan unos pocos modelos redondos para pruebas. No est\xE1n disponibles al p\xFAblico. Si no tienes uno, sigue con el Waveshare 1.8 V2. Usa C3 solo para el ESP32-C3 redondo. Para el modelo redondo de 1,75\u2033 elige ESP32-S3 Touch AMOLED 1.75.",
      "language": "En un dispositivo nuevo solo se admite USB. La instalaci\xF3n completa y el borrado de todos los datos est\xE1n preseleccionados. Debes confirmar por separado el borrado de todos los datos. Para actualizar, \xABSolo elementos seleccionados\xBB incluye todos los elementos disponibles de forma predeterminada. Desmarca los que quieras conservar. El idioma del dispositivo determina el de los men\xFAs, los nombres de las oraciones y los misterios en pantalla.",
      "wallpapers": "En los modelos AMOLED queda libre el d\xE9cimo espacio para otra imagen. Elige el paquete pict\xF3rico o gr\xE1fico o crea uno en la galer\xEDa de fondos. La galer\xEDa necesita conexi\xF3n a Internet. El instalador incluye los dos paquetes predeterminados. Con \xD7 quitas una imagen de la selecci\xF3n. Las dem\xE1s se desplazan para ocupar su lugar. Con + a\xF1ades otra de la galer\xEDa. Quick Start restaura las im\xE1genes pintadas. El C3 incluye cinco y los modelos AMOLED nueve, con los cuatro grupos de misterios. Revisa la vista previa. Instalar un paquete de fondos sustituye todos los fondos guardados. En las galer\xEDas web, el enlace junto a la vista previa abre el art\xEDculo del Vaticano en otra pesta\xF1a. El c\xF3digo indica el idioma. Algunos art\xEDculos presentan a varias personas. En la galer\xEDa del paquete, cada casilla con + indica un espacio libre.",
      "intentions": "La adopci\xF3n espiritual est\xE1 disponible en ocho idiomas. Las intenciones del papa para 2027 est\xE1n disponibles en siete idiomas. Abre el PDF junto al paquete para comprobar el texto original. Elige el idioma y marca una o varias intenciones. Si no necesitas ninguna, pasa al siguiente paso. Puedes crear tus propias intenciones en el editor en cualquier momento. Puedes usar las fechas del paquete para el a\xF1o indicado. Al actualizar sin borrar, USB conserva las posiciones y la programaci\xF3n y omite oraciones id\xE9nticas. El firmware actual a\xF1ade entradas por Bluetooth. El borrado completo elimina la programaci\xF3n. Para importar los meses y a\xF1os, usa Bluetooth o la configuraci\xF3n inicial.",
      "voice": "En la instalaci\xF3n guiada, elige primero hasta tres temas sonoros. Hay tres preseleccionados. Desmarca uno para elegir otro. En el siguiente paso, elige el idioma del audio y escucha las voces. OmniVoice est\xE1 preseleccionado. Tambi\xE9n puedes usar Chatterbox. La transferencia sustituye la voz y todos los temas. Tras reiniciar, elige el tema activo en el panel.",
      "example": "Puedes elegir el idioma del audio por separado. Puedes usar el men\xFA en espa\xF1ol y escuchar las oraciones en lat\xEDn.",
      "voiceUpdate": "Puedes instalar o cambiar la voz en cualquier momento sin reinstalar el firmware. En el instalador web, abre Bluetooth y busca \xABSubir audio por Bluetooth\xBB. Elige el conjunto de audio, el idioma y la voz. Pulsa \xABConectar y subir\xBB, selecciona tu Smart Rosary y autoriza el acceso en la pantalla del dispositivo. Espera la confirmaci\xF3n. El paquete de voz por Bluetooth restablece los tonos predeterminados.\n\nEn un S3 AMOLED con firmware 2.04 o posterior elige el dispositivo existente y de uno a tres temas. En USB, abre los sonidos en Audio y pulsa \xABTransferir solo los sonidos\xBB. En Bluetooth, usa el selector independiente y OK \u2192 Conectar y subir. Autoriza el acceso en el rosario y espera la confirmaci\xF3n. Se conservan la voz y la microSD.",
      "voiceAction": "Instalar o cambiar la voz",
      "silent": "El C3 no tiene salida de voz. La instalaci\xF3n USB omite los datos de audio en este modelo.",
      "write": "Revisa la casilla \xABBorrar toda la memoria antes de instalar\xBB. Desm\xE1rcala si no quieres borrar toda la memoria. El borrado completo elimina todos los datos, incluidos el historial de oraci\xF3n, los ajustes y las intenciones. Pulsa \xABConectar y subir\xBB.",
      "portTitle": "\xBFQu\xE9 puerto USB debo elegir?",
      "portPick": "Si el navegador solicita un puerto serie, selecciona el del rosario y pulsa \xABConectar\xBB. Suele llamarse \xABUSB JTAG/serial debug unit\xBB. El nombre y el n\xFAmero pueden variar.",
      "portCheck": "Si tienes dudas, desconecta y vuelve a conectar el rosario antes de iniciar la transferencia. Elige el puerto que desaparece y vuelve a aparecer. Mant\xE9n el cable conectado durante la instalaci\xF3n.",
      "confirm": "Antes de confirmar, comprueba el modelo y la opci\xF3n de borrado. Con los componentes seleccionados, \xABNo\xBB mantiene la selecci\xF3n y \xABS\xED\xBB elige la instalaci\xF3n completa con borrado. Si la memoria est\xE1 vac\xEDa o se reconoce la demo de Waveshare V2, se preselecciona la instalaci\xF3n completa. Confirma solo si deseas borrar todos los datos. Cancelar evita la escritura.",
      "finish": "Mant\xE9n el cable conectado hasta que termine la instalaci\xF3n. Reinicia si hace falta, comprueba el idioma y conecta la aplicaci\xF3n para ajustar la hora. Si no aparece el puerto, prueba otro cable o puerto USB.",
      "update": "Bluetooth permite actualizar un dispositivo ya instalado. Elige la actualizaci\xF3n y el Smart Rosary correcto y autoriza el acceso en la pantalla. Los paquetes completos se instalan solo por USB. Se sustituyen todos los fondos, tambi\xE9n los personales. Env\xEDa im\xE1genes individuales como PMK D\xFCsseldorf por Bluetooth desde el panel o la aplicaci\xF3n Smart Rosary. En las pr\xF3ximas versiones del firmware y de la aplicaci\xF3n \xB7 Si se interrumpe una actualizaci\xF3n por Bluetooth, el rosario muestra un aviso al reiniciarse. Tambi\xE9n aparece en la aplicaci\xF3n y en el panel al volver a conectarte. La versi\xF3n actual sigue intacta hasta recibir y verificar la nueva por completo. Repite la actualizaci\xF3n."
    },
    "pt": {
      "battery": "Instalar a bateria \xB7 V\xEDdeo da Waveshare",
      "title": "Guia de instala\xE7\xE3o",
      "prepare": "Para atualizar escolhe \xABDispositivo existente\xBB. O separador Bluetooth abre primeiro. Para atualizar por cabo, escolha USB e selecione os componentes. Na primeira instala\xE7\xE3o por USB escolhe \xABNovo dispositivo\xBB. A \xABInstala\xE7\xE3o guiada\xBB leva-te passo a passo at\xE9 ao resumo. \xABJ\xE1 sei como fazer\xBB mostra todas as op\xE7\xF5es numa p\xE1gina. Usa o Chrome ou Edge num computador e um cabo USB de dados. Faz primeiro uma c\xF3pia dos dados. Na instala\xE7\xE3o guiada, volte atr\xE1s no canto superior esquerdo e avance no canto superior direito at\xE9 ao resumo.",
      "select": "Confirme o modelo na placa. Na lista de hardware escolha",
      "rect": "A orienta\xE7\xE3o vertical est\xE1 pr\xE9-selecionada. No Waveshare ESP32-S3 Touch AMOLED 1.8 retangular confirme a indica\xE7\xE3o V2. Encomende a vers\xE3o com caixa e bateria. Escolha \xABportrait\xBB na vertical ou \xABlandscape\xBB na horizontal. No modo \xABAuto\xBB, o ecr\xE3 acompanha a rota\xE7\xE3o de 180\xB0 do dispositivo. O formato vertical mant\xE9m-se vertical e o horizontal mant\xE9m-se horizontal. Cada disposi\xE7\xE3o requer o seu pr\xF3prio firmware.",
      "round": "A orienta\xE7\xE3o vertical est\xE1 pr\xE9-selecionada. Para os modelos redondos abre \xABTenho outro ter\xE7o\xBB na instala\xE7\xE3o guiada. H\xE1 poucos modelos redondos em circula\xE7\xE3o, apenas para testes. N\xE3o est\xE3o dispon\xEDveis ao p\xFAblico. Se n\xE3o tens um, mant\xE9m o Waveshare 1.8 V2. Use C3 apenas para o ESP32-C3 redondo. Para o modelo redondo de 1,75\u2033 escolha ESP32-S3 Touch AMOLED 1.75.",
      "language": "Num dispositivo novo, s\xF3 est\xE1 dispon\xEDvel a liga\xE7\xE3o USB. A instala\xE7\xE3o completa e a elimina\xE7\xE3o de todos os dados est\xE3o pr\xE9-selecionadas. A elimina\xE7\xE3o de todos os dados exige uma confirma\xE7\xE3o separada. Nas atualiza\xE7\xF5es, \xABApenas elementos selecionados\xBB come\xE7a com todos os elementos dispon\xEDveis marcados. Desmarque os que pretende manter. O idioma do dispositivo define o dos menus, dos nomes das ora\xE7\xF5es e dos mist\xE9rios no ecr\xE3.",
      "wallpapers": "Nos modelos AMOLED o d\xE9cimo espa\xE7o fica livre para outra imagem. Escolhe o pacote de pinturas ou ilustra\xE7\xF5es ou cria um na galeria de fundos. A galeria requer liga\xE7\xE3o \xE0 Internet. O instalador inclui os dois pacotes predefinidos. Usa \xD7 para retirar uma imagem da sele\xE7\xE3o. As restantes avan\xE7am. Com + adicionas uma imagem da galeria. Quick Start rep\xF5e as imagens pintadas. S\xE3o cinco no C3 e nove nos modelos AMOLED, incluindo os quatro grupos de mist\xE9rios. Verifica a pr\xE9-visualiza\xE7\xE3o. A instala\xE7\xE3o de um pacote de fundos substitui todos os fundos guardados. Nas galerias web, o link junto \xE0 pr\xE9-visualiza\xE7\xE3o abre o artigo do Vaticano noutro separador. A sigla indica o idioma. Alguns artigos apresentam v\xE1rias pessoas. Na galeria do pacote, cada quadrado com + indica um espa\xE7o livre.",
      "intentions": "A ado\xE7\xE3o espiritual est\xE1 dispon\xEDvel em oito idiomas. As inten\xE7\xF5es do Papa para 2027 est\xE3o dispon\xEDveis em sete l\xEDnguas. Abre o PDF junto ao pacote para verificar o texto original. Escolhe o idioma e seleciona uma ou mais inten\xE7\xF5es. Se n\xE3o precisares de nenhuma, avan\xE7a para o passo seguinte. Podes criar as tuas pr\xF3prias inten\xE7\xF5es no editor a qualquer momento. Pode usar as datas do pacote para o ano indicado. Ao atualizar sem apagar, o USB mant\xE9m as posi\xE7\xF5es e o agendamento e ignora ora\xE7\xF5es id\xEAnticas. O firmware atual acrescenta inten\xE7\xF5es por Bluetooth. Apagar tudo elimina o agendamento. Para importar os meses e anos, use Bluetooth ou a configura\xE7\xE3o inicial.",
      "voice": "Na instala\xE7\xE3o guiada, escolhe primeiro at\xE9 tr\xEAs temas sonoros. H\xE1 tr\xEAs pr\xE9-selecionados. Desmarca um para escolher outro. No passo seguinte, escolhe o idioma do \xE1udio e ouve as vozes. O OmniVoice est\xE1 pr\xE9-selecionado. Tamb\xE9m podes usar o Chatterbox. O envio substitui a voz e todos os temas. Ap\xF3s reiniciar, escolhe o tema ativo no painel.",
      "example": "Podes escolher o idioma do \xE1udio em separado. Pode manter os menus em portugu\xEAs e ouvir as ora\xE7\xF5es em latim.",
      "voiceUpdate": "Pode instalar ou mudar a voz a qualquer momento sem reinstalar o firmware. No instalador web, abra Bluetooth e procure \xABEnviar \xE1udio via Bluetooth\xBB. Escolha o conjunto de \xE1udio, o idioma e a voz. Prima \xABConectar e enviar\xBB, selecione o seu Smart Rosary e autorize o acesso no ecr\xE3 do dispositivo. Aguarde a confirma\xE7\xE3o. O pacote de voz por Bluetooth rep\xF5e os sons predefinidos.\n\nNum S3 AMOLED com firmware 2.04 ou posterior, escolhe o dispositivo existente e um a tr\xEAs temas. Em USB, abre os sons em \xC1udio e escolhe \xABTransferir apenas os sons\xBB. Em Bluetooth, usa a sele\xE7\xE3o separada e OK \u2192 Ligar e enviar. Autoriza o acesso no ros\xE1rio e espera pela confirma\xE7\xE3o. A voz e a microSD ficam inalteradas.",
      "voiceAction": "Instalar ou mudar a voz",
      "silent": "O C3 n\xE3o tem sa\xEDda de voz. A instala\xE7\xE3o USB ignora os dados de \xE1udio neste modelo.",
      "write": "Verifique a op\xE7\xE3o \xABApagar toda a mem\xF3ria antes de instalar\xBB. Desmarque-a para evitar a elimina\xE7\xE3o total. A elimina\xE7\xE3o completa apaga todos os dados, incluindo o hist\xF3rico de ora\xE7\xE3o, as defini\xE7\xF5es e as inten\xE7\xF5es. Prima \xABConectar e enviar\xBB.",
      "portTitle": "Que porta USB devo escolher?",
      "portPick": "Se o navegador pedir uma porta s\xE9rie, selecione a do ter\xE7o e clique em \xABLigar\xBB. O nome habitual \xE9 \xABUSB JTAG/serial debug unit\xBB. O nome e o n\xFAmero podem variar.",
      "portCheck": "Em caso de d\xFAvida, desligue e volte a ligar o ter\xE7o antes da transfer\xEAncia. Escolha a porta que desaparece e volta a aparecer. Mantenha o cabo ligado durante a instala\xE7\xE3o.",
      "confirm": "Verifique o modelo e a op\xE7\xE3o de apagar antes de confirmar. Com os componentes selecionados, \xABN\xE3o\xBB mant\xE9m a sele\xE7\xE3o e \xABSim\xBB escolhe a instala\xE7\xE3o completa com apagamento. Se a mem\xF3ria estiver vazia ou a demonstra\xE7\xE3o Waveshare V2 for reconhecida, a instala\xE7\xE3o completa fica pr\xE9-selecionada. Confirme apenas para apagar todos os dados. Cancelar impede a escrita.",
      "finish": "Mantenha o cabo ligado at\xE9 concluir. Reinicie se necess\xE1rio, confirme o idioma e ligue a aplica\xE7\xE3o para acertar o rel\xF3gio. Se n\xE3o aparecer a porta, tente outro cabo ou porta USB.",
      "update": "O Bluetooth permite atualizar um dispositivo j\xE1 instalado. Selecione a atualiza\xE7\xE3o e o Smart Rosary correto e autorize o acesso no ecr\xE3. Os pacotes completos instalam-se apenas por USB. Todos os fundos s\xE3o substitu\xEDdos, incluindo os pessoais. Transfira imagens individuais como PMK D\xFCsseldorf por Bluetooth no painel ou na aplica\xE7\xE3o Smart Rosary. Nas pr\xF3ximas vers\xF5es do firmware e da aplica\xE7\xE3o \xB7 Se a atualiza\xE7\xE3o por Bluetooth for interrompida, o ter\xE7o apresenta um aviso ao reiniciar. A aplica\xE7\xE3o e o painel tamb\xE9m o mostram quando voltares a ligar. A vers\xE3o atual permanece intacta at\xE9 a nova ser recebida e verificada na \xEDntegra. Repete a atualiza\xE7\xE3o."
    },
    "it": {
      "battery": "Montaggio della batteria \xB7 Video Waveshare",
      "title": "Guida all\u2019installazione",
      "prepare": "Per gli aggiornamenti scegli \xABDispositivo esistente\xBB. Si apre prima la scheda Bluetooth. Per aggiornare via cavo, scegli USB e seleziona i componenti. Per la prima installazione USB scegli \xABNuovo dispositivo\xBB. \xABInstallazione guidata\xBB ti accompagna fino al riepilogo. \xABSo come fare\xBB mostra tutte le opzioni su una pagina. Usa Chrome o Edge su un computer con un cavo dati USB. Salva prima i dati. Nella procedura guidata, torna indietro in alto a sinistra e avanza in alto a destra fino al riepilogo.",
      "select": "Controlla il modello sulla scheda. Nell\u2019elenco dell\u2019hardware scegli",
      "rect": "\xC8 preselezionata la modalit\xE0 verticale. Sul Waveshare ESP32-S3 Touch AMOLED 1.8 rettangolare verifica la sigla V2. Ordina la versione con custodia e batteria. Scegli \xABportrait\xBB in verticale o \xABlandscape\xBB in orizzontale. In modalit\xE0 \xABAuto\xBB lo schermo segue la rotazione di 180\xB0 del dispositivo. Il formato verticale resta verticale e quello orizzontale resta orizzontale. Ogni disposizione richiede un firmware diverso.",
      "round": "\xC8 preselezionata la modalit\xE0 verticale. Per un modello rotondo apri \xABHo un altro rosario\xBB nella procedura guidata. I pochi modelli rotondi in circolazione servono solo per i test e non sono disponibili al pubblico. Se non ne hai uno, mantieni il Waveshare 1.8 V2. Usa C3 solo per il modello rotondo ESP32-C3. Per il modello rotondo da 1,75\u2033 scegli ESP32-S3 Touch AMOLED 1.75.",
      "language": "Per un dispositivo nuovo \xE8 disponibile solo USB. L\u2019installazione completa e la cancellazione di tutti i dati sono preselezionate. La cancellazione di tutti i dati richiede una conferma separata. Per gli aggiornamenti, \xABSolo elementi selezionati\xBB include inizialmente tutti gli elementi disponibili. Deseleziona quelli da conservare. La lingua del dispositivo determina quella dei menu, dei nomi delle preghiere e dei misteri sullo schermo.",
      "wallpapers": "Sui modelli AMOLED il decimo spazio resta libero per un\u2019altra immagine. Scegli il pacchetto pittorico o grafico o creane uno nella galleria sfondi. La galleria richiede una connessione a Internet. Il programma di installazione include entrambi i pacchetti predefiniti. Con \xD7 rimuovi un\u2019immagine dalla selezione. Le altre scorrono per occupare lo spazio libero. Con + aggiungi un\u2019immagine dalla galleria. Quick Start ripristina le immagini dipinte. Sono cinque sul C3 e nove sui modelli AMOLED, compresi i quattro gruppi di misteri. Controlla l\u2019anteprima. Installare un pacchetto di sfondi sostituisce tutti gli sfondi salvati. Nelle gallerie web, il link accanto all\u2019anteprima apre l\u2019articolo del Vaticano in una nuova scheda. La sigla indica la lingua. Alcuni articoli presentano pi\xF9 persone. Nella galleria del pacchetto ogni riquadro con + indica uno spazio libero.",
      "intentions": "L\u2019adozione spirituale \xE8 disponibile in otto lingue. Le intenzioni del Papa per il 2027 sono disponibili in sette lingue. Apri il PDF accanto al pacchetto per verificare il testo originale. Scegli la lingua e seleziona una o pi\xF9 intenzioni. Se non ne desideri nessuna, passa alla fase successiva. Puoi creare le tue intenzioni nell\u2019editor in qualsiasi momento. Puoi usare le date del pacchetto per l\u2019anno indicato. Aggiornando senza cancellare, USB mantiene le posizioni e il calendario e salta le preghiere identiche. Il firmware attuale aggiunge voci via Bluetooth. La cancellazione completa azzera il calendario. Per importare i mesi e gli anni usa Bluetooth o la configurazione iniziale.",
      "voice": "Nell\u2019installazione guidata scegli prima fino a tre temi sonori. Tre sono preselezionati. Deselezionane uno per sceglierne un altro. Nel passaggio successivo scegli la lingua audio e ascolta le voci. OmniVoice \xE8 preselezionato. Puoi anche usare Chatterbox. Il trasferimento sostituisce la voce e tutti i temi. Dopo il riavvio scegli il tema attivo nel pannello.",
      "example": "Puoi scegliere la lingua dell\u2019audio separatamente. Puoi usare i menu in italiano e ascoltare le preghiere in latino.",
      "voiceUpdate": "Puoi installare o cambiare la voce in qualsiasi momento senza reinstallare il firmware. Nel programma di installazione web apri Bluetooth, poi \xABCarica audio via Bluetooth\xBB. Scegli il set audio, la lingua e la voce. Premi \xABConnetti e carica\xBB, seleziona il tuo Smart Rosary e autorizza l\u2019accesso sullo schermo del dispositivo. Attendi la conferma. Il pacchetto vocale via Bluetooth ripristina i suoni predefiniti.\n\nSu S3 AMOLED dalla versione 2.04 scegli il dispositivo esistente e da uno a tre temi. In USB, apri i suoni in Audio e scegli \xABTrasferisci solo i suoni\xBB. In Bluetooth, usa la selezione separata e OK \u2192 Connetti e carica. Consenti l\u2019accesso sul rosario e attendi la conferma. La voce e la microSD restano invariate.",
      "voiceAction": "Installa o cambia voce",
      "silent": "Il C3 non ha uscita vocale. L\u2019installazione USB salta i dati audio su questo modello.",
      "write": "Controlla la casella \xABCancella tutta la memoria prima di installare\xBB. Deselezionala per evitare la cancellazione completa. La cancellazione completa elimina tutti i dati, compresi la cronologia delle preghiere, le impostazioni e le intenzioni. Premi \xABConnetti e carica\xBB.",
      "portTitle": "Quale porta USB devo scegliere?",
      "portPick": "Se il browser chiede una porta seriale, seleziona quella del rosario e fai clic su \xABConnetti\xBB. Spesso si chiama \xABUSB JTAG/serial debug unit\xBB. Nome e numero possono variare.",
      "portCheck": "Hai dubbi? Prima del trasferimento scollega il rosario e ricollegalo. Scegli la porta che scompare e riappare. Lascia il cavo collegato durante l\u2019installazione.",
      "confirm": "Prima di confermare verifica il modello e l\u2019opzione di cancellazione. Con i componenti selezionati, \xABNo\xBB mantiene la scelta e \xABS\xEC\xBB seleziona l\u2019installazione completa con cancellazione. Se la memoria \xE8 vuota o viene riconosciuta la demo Waveshare V2, l\u2019installazione completa \xE8 preselezionata. Conferma solo per eliminare tutti i dati. Annulla per interrompere prima della scrittura.",
      "finish": "Lascia collegato il cavo fino al termine. Riavvia se necessario, verifica la lingua e collega l\u2019app per regolare l\u2019ora. Se la porta non appare, prova un altro cavo o un\u2019altra porta USB.",
      "update": "Bluetooth serve per aggiornare un dispositivo gi\xE0 configurato. Scegli l\u2019aggiornamento e lo Smart Rosary corretto, poi autorizza l\u2019accesso sullo schermo. I pacchetti completi si installano solo tramite USB. Tutti gli sfondi vengono sostituiti, anche quelli personali. Invia singole immagini come PMK D\xFCsseldorf tramite Bluetooth dalla dashboard o dall\u2019app Smart Rosary. Nelle prossime versioni del firmware e dell\u2019app \xB7 Dopo un aggiornamento Bluetooth interrotto, il rosario mostra un avviso al riavvio. Lo vedrai anche nell\u2019app e nel pannello alla riconnessione. La versione attuale rimane intatta fino alla ricezione e verifica completa della nuova. Riprova l\u2019aggiornamento."
    },
    "la": {
      "battery": "Accumulatorem inserere \xB7 Pellicula Waveshare",
      "title": "Ratio instituendi",
      "prepare": "Ad renovandum elige \xABExisting device\xBB. Primum tabula Bluetooth aperitur. Ad renovandum per funem elige USB, deinde partes renovandas. Ad primam institutionem per USB elige \xABNew device\xBB. \xABGuided installation\xBB te gradatim ad summarium ducit. \xABI know my way around\xBB omnes optiones simul ostendit. Utere Chrome vel Edge in computatro et fune USB ad data transferenda. Prius serva copiam datorum. In institutione gradatim ducta redi summo loco ad sinistram et progredere ad dextram usque ad summarium.",
      "select": "Examina exemplar in tabula. In indice instrumentorum elige",
      "rect": "Forma erecta initio electa est. In instrumento rectangulo Waveshare ESP32-S3 Touch AMOLED 1.8 quaere notam V2. Exemplar cum theca et accumulatore eme. Elige \xABportrait\xBB ad situm erectum vel \xABlandscape\xBB ad transversum. In modo \xABAuto\xBB, si instrumentum 180\xB0 vertis, imago quoque vertitur. Forma erecta manet erecta et transversa manet transversa. Utraque forma proprium programma requirit.",
      "round": "Forma erecta initio electa est. Pro instrumento rotundo elige \xABI have a different Rosary\xBB. Pauca tantum exemplaria rotunda ad probationes facta sunt. Publice non venduntur. Elige C3 solum pro ESP32-C3 rotundo. Pro instrumento rotundo 1.75\u2033 elige ESP32-S3 Touch AMOLED 1.75.",
      "language": "In novo instrumento sola conexio USB adhibetur. \xABFull installation\xBB et deletio omnium datorum iam electae sunt. Deletionem omnium datorum separatim confirmare debes. Ad renovationem \xABSelected components only\xBB initio omnes partes quae adsunt complectitur. Signum remove ab iis quae servare vis. Lingua instrumenti etiam in indicibus, nominibus precum et mysteriis adhibetur.",
      "wallpapers": "In exemplaribus AMOLED locus decimus ad aliam imaginem vacat. Elige imagines pictas vel graphicas aut tuas ex imaginibus delige. Ad imagines ex collectione deligendas conexio interretialis requiritur. Utraque series praefinita in instrumento institutionis continetur. Per \xD7 imaginem ex delectis remove. Reliquae locum vacuum occupant. Per + aliam ex imaginum collectione adde. Quick Start imagines pictas restituit. In C3 quinque sunt, in AMOLED novem cum quattuor generibus mysteriorum. Inspice imagines. Si imagines eligis, omnes imagines servatae substituuntur. In imaginum collectionibus interretialibus nexus iuxta imaginem paginam Vaticanam in nova scheda aperit. Litterae linguam indicant. Quaedam paginae de pluribus personis agunt. In pinacotheca singula quadrata signo + notata singulos locos vacuos indicant.",
      "intentions": "Adoptio spiritalis octo linguis praesto est. Intentiones Summi Pontificis pro anno 2027 septem linguis praesto sunt. Ad textum inspiciendum, documentum PDF iuxta fasciculum aperi. Elige linguam, deinde unam vel plures intentiones elige. Si nullam vis, perge. Intentiones tuas in editore quovis tempore scribere potes. Si sine deletione renovas, USB loca et ordinem temporum servat et preces easdem omittit. Per Bluetooth novae intentiones adduntur. Si omnia deles, etiam ordo temporum deletur. Ut menses et annos accipias, utere Bluetooth vel prima institutione.",
      "voice": "In institutione gradatim ducta primum elige usque ad tria genera sonorum. Tria iam electa sunt. Si aliud vis, unum prius remove. Deinde elige linguam et audi voces. OmniVoice iam electum est. Potes etiam Chatterbox eligere. Transmissio vocem et omnia genera sonorum mutat. Instrumento rursus accenso, genus in tabula moderationis elige.",
      "example": "Linguam vocis separatim eligere potes. Exempli gratia, indice Latino uti et preces Germanice audire potes.",
      "voiceUpdate": "Vocem quovis tempore addere aut mutare potes, etiam sine nova totius programmatis institutione. In pagina institutionis elige Bluetooth, deinde \xABUpload audio via Bluetooth\xBB. Elige fasciculum sonorum, linguam vocemque. Preme \xABConnect & Upload\xBB, elige tuum Smart Rosary et permitte accessum in ostensorio. Exspecta confirmationem. Vox per Bluetooth imposita sonos pristinos restituit.\n\nIn S3 AMOLED iam instructo a versione 2.04 elige unum ad tria genera sonorum. Per USB sub Audio elige \xABTransfer sounds only\xBB. Per Bluetooth elige sonos separatim, deinde OK \u2192 Connect & Upload. In Rosario aditum concede et confirmationem exspecta. Vox et documenta in charta microSD servantur.",
      "voiceAction": "Vocem instituere vel mutare",
      "silent": "C3 voce caret. In hoc instrumento soni per USB non scribuntur.",
      "write": "Inspice utrum \xABErase the entire device before flashing\xBB electum sit. Signum remove si totam memoriam delere non vis. Si totam memoriam deles, omnia data, etiam historia precum, optiones et intentiones, delebuntur. Preme bullam connexionis et transmissionis.",
      "portTitle": "Quem portum USB eligam?",
      "portPick": "Si navigatrum portum serialem requirit, elige portum Rosarii tui et preme \xABConnect\xBB. Saepe \xABUSB JTAG/serial debug unit\xBB appellatur. Nomen et numerus variari possunt.",
      "portCheck": "Si dubitas, ante transmissionem funem detrahe atque rursus coniunge. Elige portum qui evanescit ac rursus apparet. Durante institutione funem ne detraxeris.",
      "confirm": "Ante confirmationem exemplar fabricae et optionem delendi recognosce. Si partes elegisti, \xABNo\xBB electionem servat, \xABYes\xBB omnia delet et totum programma instituit. Si memoria vacua est vel demonstratio Waveshare V2 agnoscitur, institutio plena iam electa est. Confirma tantum si omnia data delere vis. \xABCancel\xBB scripturam impedit.",
      "finish": "Funem ne removeas ante finem. Si opus est, instrumentum rursus accende. Examina linguam et coniunge applicationem ad horologium ordinandum. Si portus deest, alium funem vel portum USB proba.",
      "update": "Bluetooth ad instrumentum iam instructum renovandum adhibetur. Elige renovationem et instrumentum tuum Smart Rosary. Fasciculi integri imaginum per USB tantum instituuntur. Omnes imagines, etiam propriae, substituuntur. Singulas imagines, velut PMK D\xFCsseldorf, per Bluetooth e tabula vel applicatione Smart Rosary mitte. In proximis editionibus programmatis et applicationis \xB7 Si renovatio per Bluetooth interrumpitur, rosarium monitionem ostendit cum iterum incipit. Eadem monitio in applicatione et in tabula apparet cum iterum coniungis. Versio prior integra manet donec nova tota recepta et probata est. Iterum conare."
    }
  };
  function installation(language2, id, name) {
    const t = instructions[language2] ?? instructions.en;
    const rectangular = id.startsWith("esp32-s3-touch-amoled-1-8-");
    const audio = id !== "esp32-c3-01";
    return {
      title: t.title,
      port: { title: t.portTitle, pick: t.portPick, check: t.portCheck },
      battery: rectangular ? { label: t.battery, href: "https://www.youtube.com/watch?v=QyjqcGFo9sU" } : null,
      voice: audio ? { example: t.example, update: t.voiceUpdate, action: t.voiceAction } : null,
      steps: [
        t.prepare,
        t.select + " " + name + ". " + (rectangular ? t.rect : t.round),
        t.language,
        audio ? t.voice + " " + t.example : t.silent,
        t.wallpapers,
        t.intentions,
        t.write,
        t.portPick + " Windows (COM3), macOS (cu.usbmodem\u2026), Linux (/dev/ttyACM0, /dev/ttyUSB0). " + t.portCheck,
        t.confirm,
        t.finish
      ],
      update: t.update
    };
  }

  // src/manual.ts
  function frameShot(frame, photo, shape) {
    frame.replaceChildren();
    if (!shape) {
      frame.append(photo);
      return;
    }
    const bezel = document.createElement("span");
    const glass = document.createElement("span");
    bezel.className = "device__bezel";
    glass.className = "glass-overlay";
    glass.setAttribute("aria-hidden", "true");
    bezel.append(photo, glass);
    frame.append(bezel);
    if (shape === "round") {
      frame.classList.add("device");
      const knob = el("span");
      knob.className = "device__knob";
      knob.setAttribute("aria-hidden", "true");
      frame.append(knob);
    } else addCase(frame, shape);
  }
  var dashboard = "https://drlechk.github.io/smartrosary-dashboard/";
  var chromeFlag = "chrome://flags/#enable-webmcp-testing";
  var aiGuide = [
    ["p", "webmcpChrome"],
    ["h4", "webmcpHelp"],
    ["p", "webmcpConnect"],
    ["blockquote", "webmcpBattery"],
    ["blockquote", "webmcpTotals"],
    ["blockquote", "webmcpYear"],
    ["blockquote", "webmcpPackage"],
    ["blockquote", "webmcpSchedule"],
    ["p", "webmcpReview"],
    ["p", "webmcpPrivacy"],
    ["h4", "webmcpChat"],
    ["p", "webmcpDraft"],
    ["blockquote", "webmcpExample"],
    ["h4", "webmcpSave"],
    ["p", "webmcpUpload"],
    ["p", "webmcpDates"],
    ["h4", "webmcpSkill"],
    ["p", "webmcpSkillInfo"],
    ["p", "webmcpSkillChat"],
    ["p", "webmcpSkillClaude"],
    ["p", "webmcpSkillGemini"],
    ["p", "webmcpSkillCLI"],
    ["p", "webmcpSkillBridge"],
    ["p", "webmcpSkillCheck"]
  ];
  function webPage(lang) {
    const t = words(lang);
    return (image, title, body) => ({
      image,
      title: t(title),
      body: image === "webmcp-light" ? aiGuide.map(([, key]) => t(key).replace("{flag}", chromeFlag)).join("\n\n") : [t(body), image === "intentions-editor" ? t("readerHelp") + "\n\n" + t("intentionExpiry") : image === "intentionsTitle" ? t("intentionDuration") + "\n\n" + t("schedulePicture") + "\n\n" + t("plannerSave") : image === "sd-browser-light" ? t("mysteryOpenings") + "\n\n" + t("mysteryZip") : image === "sd-browser-backups-light" ? t("sdBackupProgressHelp") : ""].filter(Boolean).join("\n\n"),
      link: ["backupOptions", "dashboard-start", "dashboard-sync", "dashboard-browsers"].includes(image) ? dashboard + "#overviewTitle" : image === "entryOptions" || image === "history-editor" ? dashboard + "#historyEditorTitle" : image === "wallpaper-search" ? dashboard + "#wpTitle" : image.startsWith("sd-browser") ? dashboard + "#filesTitle" : image === "prayer-wallpapers" || image === "webmcp-light" ? dashboard + "#settingsTitle" : image === "intentions-editor" ? dashboard + "#intentionsEditorTitle" : image.endsWith("Title") ? dashboard + "#" + image : "https://drlechk.github.io/smartrosary-" + (image === "listen" ? "audio" : image) + "/"
    });
  }
  function usbConsent(model, lang) {
    if (model.id === "esp32-c3-01") return [];
    const t = words(lang);
    return [{ image: "usbConsent", title: t("connect").replace("Bluetooth", "USB"), body: t("usbConnectHelp") }];
  }
  function dashboardChapters(lang, model = models[0]) {
    const t = words(lang);
    const page = webPage(lang);
    return [
      { id: "overviewTitle", items: [
        page("dashboard-start", "startDashboard", "startDashboardHelp"),
        page("dashboard-browsers", "mobileBrowser", "browserHelp"),
        { image: "consent", title: t("connect"), body: t("connectHelp") + "\n\n" + t("fix") },
        ...usbConsent(model, lang),
        page("dashboard-sync", "syncTitle", "syncHelp"),
        { ...page("overviewTitle", "live", "liveHelp"), body: t("liveHelp") + " " + t("liveStatus") },
        page("overviewTitle", "backup", "backupHelp"),
        page("backupOptions", "components", "componentsHelp")
      ] },
      { id: "historyTitle", items: [
        page("historyTitle", "period", "review"),
        page("history-editor", "editor", "editHelp"),
        { ...page("entryOptions", "entry", "entryHelp"), body: t("entryHelp") + "\n\n" + t("clockHistory") }
      ] },
      { id: "avgTitle", items: [page("avgTitle", "durations", "averages")] },
      { id: "intentionsTitle", items: [
        page("intentionsTitle", "planner", "transfer"),
        page("intentions-editor", "write", "plan")
      ] },
      { id: "wpTitle", items: [page("wallpaper-search", "searchImages", "searchImagesHelp"), { ...page("wpTitle", "images", "wall"), body: t("wall") + "\n\n" + t("wallFiles") + "\n\n" + t("fileAssignment") }] },
      { id: "filesTitle", items: [
        page("sd-browser-light", "sdFiles", "sdFilesHelp"),
        page("sd-browser-backups-light", "sdBackupTitle", "sdBackupHelp")
      ] },
      { id: "rcTitle", items: [page("rcTitle", "remote", "remoteHelp")] },
      { id: "settingsTitle", items: [{ ...page("settingsTitle", "controls", "options"), body: [t("options"), t("config"), t("idleTimer"), t("usbOff") + " " + t("usbAvailability"), t("masterMute"), ...model.audio ? [t("soundPreview")] : []].join("\n\n") }, { ...page("prayer-wallpapers", "wallpaperRules", "wallpaperRulesHelp"), body: [t("wallpaperRulesHelp"), t("prayerDefaults"), ...model.shape === "round" ? [] : [t("mysteryOpenings"), t("packPreviews")]].join("\n\n") }, page("webmcp-light", "webmcp", "webmcpHelp")] }
    ];
  }
  function deviceMenuHelp(model, lang) {
    const copy = window.SmartRosaryHowtoI18n.dictionaries[lang].tutorials.nav.points;
    const extra = model.shape !== "round" ? "rectShortcuts" : model.audio ? "soundShortcuts" : "hapticShortcuts";
    return copy.menu.body + " " + copy[extra].body;
  }
  function chapters(model, lang) {
    const t = words(lang);
    const copy = window.SmartRosaryHowtoI18n.dictionaries[lang].tutorials;
    const point = (image, body) => {
      const source = copy.nav.points[image];
      return { image, title: source.title, body: body ?? source.body };
    };
    const page = webPage(lang);
    const prayer = (start, end) => copy.praying.steps.slice(start, end).map((step, i) => {
      const index = start + i;
      if (index === 2) return { image: "praying2", title: step.title, body: t(model.shape === "round" ? "startAtRound" : "startAt") };
      if (index === 3) return { image: "praying3", title: t("prayNow"), body: t("returnPrayer") };
      if (index === 10) return { image: "praying10", title: step.title, body: t(model.shape === "round" ? "chapletTiles" : "chapletSwipe") + " " + step.body };
      const body = model.audio && index === 6 ? t("nextBead") : model.audio && index === 9 ? t("finishPrayer") : step.body;
      return { image: "praying" + index, title: step.title, body };
    });
    const guide = [];
    function add(id, ...items) {
      guide.push({ id, items });
    }
    guide.push({
      id: "intro",
      tutorial: { href: "010_onoff.html?lang=" + lang + "&device=" + model.id, label: t("startTutorial") },
      items: [
        { image: "power-off", title: t("power"), body: model.audio ? [powerKeyHint(model.shape, t), t("s3power")].filter(Boolean).join(" ") : copy.onoff.steps[0].body + " " + copy.onoff.steps[3].body },
        { image: "splash", title: copy.onoff.steps[1].title, body: copy.onoff.steps[1].body },
        { image: "charging1", title: t("charge"), body: (model.shape === "round" ? "" : t("socket") + " ") + t("plug") + "\n\n" + t("usbOff") + " " + t("usbAvailability") }
      ]
    });
    const usbLabel = model.shape === "round" ? model.audio ? "ESP32-S3 Touch AMOLED 1.75" : "Smart Rosary ESP32-C3" : "Waveshare 1.8 V2 \xB7 " + model.shape;
    const install = installation(lang, model.id, usbLabel);
    const setup = page("web-installer", "installer", "installHelp");
    setup.link += "?device=" + model.id + "#installation";
    if (install.battery) setup.battery = install.battery;
    setup.body = install.steps.map((step, i) => i + (install.battery ? 2 : 1) + ". " + step).join("\n\n") + "\n\n" + install.update;
    setup.image = model.audio && model.shape === "round" ? "install175" : "web-installer";
    const voiceAction = install.voice ? {
      href: setup.link.replace("#installation", "#otaAudioBox"),
      label: install.voice.action
    } : void 0;
    setup.action = voiceAction;
    if (install.voice) setup.body += "\n\n" + install.voice.update.split("\n\n")[0];
    if (install.battery) {
      setup.body = t("computerSetup") + "\n\n" + setup.body;
    }
    add("installation", setup);
    if (install.battery) {
      guide[guide.length - 1].items.push({
        image: "setup-android",
        title: t("androidGuide"),
        body: t("androidSetup"),
        link: "https://drlechk.github.io/smartrosary-web-installer/?setup=android&lang=" + (lang === "la" ? "en" : lang)
      });
    }
    if (install.voice) {
      const toneStep = {
        image: "tone-update-light",
        title: t("soundChoice"),
        body: install.voice.update.split("\n\n").at(-1),
        link: "https://drlechk.github.io/smartrosary-web-installer/?setup=existing#separateSounds"
      };
      guide[guide.length - 1].items.push(toneStep);
    }
    add(
      "clock",
      { image: "warning", title: t("warning"), body: t("clockSync") },
      point("datetime", t("clockSet")),
      point("clockFormat"),
      { ...page("history-editor", "editor", "editHelp"), body: t("clockHistory") }
    );
    add(
      "nav",
      point("rosary", t("directions") + " " + t("arrowHelp") + (model.shape === "round" ? "" : " " + t("hostStatus"))),
      point("menu", deviceMenuHelp(model, lang)),
      { image: "quick", title: t("quickPanel"), body: t("quickHelp") },
      { image: "quickBrightness", title: t("quickLight"), body: t("quickLightHelp") },
      { image: "gallery", title: t("quickGallery"), body: t("quickGalleryHelp") },
      ...model.shape === "round" ? [] : [point("wifiOff"), point("sd")],
      point("mysteries", t("tiles") + " " + t("scheduledIntention")),
      point("mystery", t(model.shape === "round" ? "startAtRound" : "startAt")),
      { image: "wallpaper", title: copy.nav.points.wallpaper.title, body: t("wall") }
    );
    if (model.shape !== "round") add(
      "sdGuide",
      point("sd", t("cardStart")),
      point("sdSetup"),
      point("sdInfo"),
      { image: "sdBackup", title: t("sdBackupTitle"), body: t("sdBackupHelp") },
      { image: "sdBackupProgress", title: t("sdBackupProgressTitle"), body: t("sdBackupProgressHelp") },
      point("sdReload"),
      point("sdDelete"),
      point("sdProgress"),
      point("wifi"),
      point("wifiApp"),
      page("sd-browser-light", "sdFiles", "sdFilesHelp")
    );
    add("rosary", { image: "praying0", title: t("rosary"), body: t("turn") }, ...prayer(2, 10));
    add("mercy", { image: "mercy", title: t("mercy"), body: t("mercySteps") });
    add("peace", ...prayer(10, 15));
    add(
      "intent",
      point("intentionsList", copy.nav.points.intentionsList.body + " " + t("listScroll")),
      point("intentions"),
      { image: "scheduledIntention", title: t("autoHeading"), body: t("scheduledIntention") + " " + t("intentionPreview") },
      page("intentions-editor", "intent", "plan"),
      page("intentionsTitle", "intent", "transfer")
    );
    const withLegend = (text) => text + "\n\n" + copy.nav.legendHint;
    add(
      "stats",
      point("menuStats"),
      point("statsHistory", withLegend(t("chart") + " " + copy.nav.historyHint)),
      point("statsDurations"),
      point("statsTotals"),
      point("statsSets", withLegend(copy.nav.points.statsSets.body)),
      point("statsParts"),
      page("avgTitle", "stats", "averages")
    );
    add(
      "settings",
      point("menuSettings"),
      point("menuDisplay"),
      point("settings5", [model.shape === "round" ? copy.nav.points.settings5.body : t("orientation"), model.audio ? t("lastRotation") : ""].filter(Boolean).join(" ")),
      ...model.audio ? [point("menuSound"), point("theme"), { image: "bell", title: t("bell"), body: t("soundDefaults") + " " + t("bellHelp") }] : [{ ...point("settings2"), image: "vibrationOff" }],
      point("menuPower"),
      point("settings1"),
      point("settings6"),
      point("settingsUsb", t("usbSwitch") + "\n\n" + t("usbAvailability")),
      point("datetime", t("time")),
      point("clockFormat"),
      point("menuSettingsExpiry"),
      point("touch"),
      point("touchPoint"),
      point("touchCheck"),
      point("touchSave"),
      point("settings7"),
      ...model.audio ? [point("diag", t("diagHelp"))] : []
    );
    if (model.audio && install.voice) add(
      "voice",
      {
        image: "audio",
        title: t("speech"),
        action: voiceAction,
        body: [t("soundDefaults"), t("voiceRoute"), t("voicePress"), install.voice.example, install.voice.update].join("\n\n")
      },
      { image: "auto", title: t("auto"), body: t("autoHelp") + " " + t("peaceManual") },
      ...model.shape === "round" ? [] : [{ image: "muted", title: t("muteTitle"), body: muteHint(model.shape, t) + " " + t("muteDetail") }],
      page("listen", "listen", "listenHelp")
    );
    add(
      "web",
      page("dashboard-start", "startDashboard", "startDashboardHelp"),
      page("dashboard-browsers", "mobileBrowser", "browserHelp"),
      { image: "consent", title: t("connect"), body: t("connectHelp") },
      ...usbConsent(model, lang),
      page("dashboard-sync", "syncTitle", "syncHelp"),
      { ...page("overviewTitle", "live", "liveHelp"), body: t("liveHelp") + " " + t("liveStatus") },
      { ...page("settingsTitle", "settings", "config"), body: [t("config"), t("idleTimer"), t("usbOff") + " " + t("usbAvailability"), ...model.audio ? [t("masterMute"), t("soundPreview")] : []].join("\n\n") },
      { ...page("prayer-wallpapers", "wallpaperRules", "wallpaperRulesHelp"), body: [t("wallpaperRulesHelp"), t("prayerDefaults"), ...model.shape === "round" ? [] : [t("mysteryOpenings"), t("packPreviews")]].join("\n\n") },
      page("webmcp-light", "webmcp", "webmcpHelp"),
      page("rcTitle", "remote", "remoteHelp"),
      page("wallpaper-search", "searchImages", "searchImagesHelp"),
      { ...page("wpTitle", "screen", "wall"), body: t("wall") + "\n\n" + t("wallFiles") + "\n\n" + t("fileAssignment") }
    );
    add(
      "maintenance",
      page("overviewTitle", "backup", "backupHelp"),
      page("backupOptions", "components", "componentsHelp"),
      point("reboot"),
      ...["restored", "updated"].map((image) => ({ ...point("reboot"), image })),
      point("failed"),
      page("historyTitle", "stats", "review"),
      page("history-editor", "editor", "editHelp"),
      page("entryOptions", "entry", "entryHelp")
    );
    add("trouble", { image: "settings7", title: t("trouble"), body: t("fix") });
    return guide;
  }
  function screenshot(row, lang, model) {
    if (row.image === "power-off") return "screens/power-off.svg";
    if (row.image === "splash") {
      const folder2 = model.shape === "round" ? model.audio ? "" : "c3/" : model.shape + "/";
      return "../bg/" + folder2 + "splash.png";
    }
    const hardwareDependent = !row.link || row.image.endsWith("Title") || ["intentions-editor", "history-editor", "web-installer", "prayer-wallpapers", "wallpaper-search"].includes(row.image);
    const amoled = model.shape === "round" && model.audio && (["overviewTitle", "settingsTitle", "wpTitle", "avgTitle", "historyTitle", "intentionsTitle", "rcTitle", "prayer-wallpapers", "wallpaper-search", "history-editor", "intentions-editor", "consent", "usbConsent"].includes(row.image) || row.image.startsWith("menu") || row.image.startsWith("clockFormat") || row.image.startsWith("stats") || row.image.startsWith("touch") || ["theme", "restored", "updated", "failed", "reboot", "diag", "intentionsList", "intentions", "settings1", "settings5", "settings6", "settingsUsb", "datetime", "settings7"].includes(row.image) || ["quick", "quickBrightness", "gallery", "decade", "peace", "charging1", "rosary", "wallpaper", "mercy", "audio", "auto", "bell", "mysteries", "mystery", "praying2", "praying10", "scheduledIntention"].includes(row.image) || /^praying(0|[3-9]|1[1-4])$/.test(row.image));
    const folder = amoled ? "amoled175/" : model.shape !== "round" && hardwareDependent ? model.shape + "/" : "";
    return "screens/" + lang + "/" + folder + row.image + ".webp";
  }
  function el(tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }
  function manual(root) {
    const selector = document.querySelector("#howto-language-control");
    const lang = language(selector.value);
    const t = words(lang);
    document.documentElement.lang = lang;
    selector.value = lang;
    selector.addEventListener("change", () => {
      const url = new URL(location.href);
      if (document.documentElement.dataset.locale) {
        url.pathname = url.pathname.replace(/-[a-z]{2}\.html$/, "-" + selector.value + ".html");
        url.searchParams.delete("lang");
      } else url.searchParams.set("lang", selector.value);
      location.assign(url);
    });
    const dashboardOnly = root.hasAttribute("data-dashboard");
    const app = root.hasAttribute("data-companion");
    const first = app ? "appStart" : dashboardOnly ? "overviewTitle" : "intro";
    const heading = app ? "Smart Rosary Companion \xB7 " + t("appGuide") : t(dashboardOnly ? "dashboardHelp" : "manual");
    document.title = heading + " \xB7 Smart Rosary";
    const hero = el("section");
    hero.className = "manual-hero";
    hero.append(el("h1", heading), el("p", t(app ? "appNote" : dashboardOnly ? "dashboardNote" : "note")));
    const help = el("a", t("dashboardHelp") + " \u2192");
    const appLink = el("a", app ? "Android \xB7 APK / iOS \xB7 TestFlight \u2197" : t("appGuide") + " \u2192");
    if (!dashboardOnly && !app) hero.append(help);
    hero.append(appLink);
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
    const modelPicker = field("device", choice);
    modelPicker.className = "sr-model";
    if (!app) root.before(modelPicker);
    controls.append(field("search", search), field("section", jump));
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
    const enlarged = el("span");
    enlarged.append(photo);
    const resize = el("button", "\uFF0B");
    resize.type = "button";
    resize.setAttribute("aria-label", t("enlarge"));
    resize.setAttribute("aria-pressed", "false");
    resize.onclick = () => {
      const full = zoom.classList.toggle("natural");
      resize.textContent = full ? "\u2212" : "\uFF0B";
      resize.setAttribute("aria-pressed", String(full));
      enlarged.scrollTo(0, 0);
    };
    zoom.append(close, resize, enlarged, caption);
    function openPreview() {
      zoom.classList.remove("natural");
      resize.hidden = !photo.classList.contains("web-shot");
      resize.textContent = "\uFF0B";
      resize.setAttribute("aria-pressed", "false");
      zoom.showModal();
      enlarged.scrollTo(0, 0);
      zoom.scrollTo(0, 0);
    }
    root.replaceChildren(hero, controls, layout2, empty, zoom);
    let model = currentModel();
    choice.value = model.id;
    const urlFor = (chapter) => {
      const url = new URL(location.href);
      if (document.documentElement.dataset.locale === lang) url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      if (!app) url.searchParams.set("device", model.id);
      url.hash = chapter;
      return url;
    };
    function updateUrl(chapter) {
      if (location.protocol !== "file:") history.replaceState(null, "", urlFor(chapter));
    }
    const requestedChapter = location.hash;
    updateUrl(requestedChapter);
    const fold = (value) => value.toLocaleLowerCase(lang).normalize("NFD").replace(/\p{Mark}/gu, "");
    function currentChapter() {
      if (location.hash === "#webmcp" || location.hash === "#webmcp-skill") return content.querySelector("#webmcp")?.closest("section")?.id || first;
      return location.hash.slice(1) || first;
    }
    function mark() {
      const id = currentChapter();
      for (const a of menu.querySelectorAll("a")) {
        if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      }
      jump.value = id;
    }
    function display() {
      if (!app) {
        document.documentElement.dataset.shape = model.shape;
        document.documentElement.dataset.audio = String(model.audio);
      }
      const filter = fold(search.value.trim());
      menu.replaceChildren();
      content.replaceChildren();
      jump.replaceChildren();
      const suffix = document.documentElement.dataset.locale ? "-" + lang + ".html" : ".html";
      const url = new URL("dashboard" + suffix, location.href);
      url.search = urlFor("").search;
      help.href = url.href;
      const appUrl = new URL(app ? "https://drlechk.github.io/smartrosary/app.html" : "companion" + suffix, location.href);
      if (app || suffix === ".html") appUrl.searchParams.set("lang", app && (lang === "la" || lang === "it") ? "en" : lang);
      if (!app) appUrl.searchParams.set("device", model.id);
      appLink.href = appUrl.href;
      const sections = app ? companionChapters(lang) : dashboardOnly ? dashboardChapters(lang, model) : chapters(model, lang);
      for (const chapter of sections) {
        const title = t(chapter.id);
        const items = chapter.items.filter((item) => fold([title, chapter.tutorial?.label, item.title, item.body].join(" ")).includes(filter));
        if (!items.length) continue;
        const link = el("a", title);
        link.href = urlFor(chapter.id).href;
        menu.append(link);
        jump.add(new Option(title, chapter.id));
        const section = el("section");
        section.id = chapter.id;
        section.append(el("h2", title));
        if (chapter.tutorial) {
          const tutorial = el("a", chapter.tutorial.label + " \u2192");
          tutorial.className = "manual-tutorial";
          tutorial.href = chapter.tutorial.href;
          section.append(tutorial);
        }
        for (const row of items) {
          const article = el("article");
          if (row.image === "webmcp-light") article.id = "webmcp";
          const button = el("button");
          button.type = "button";
          button.setAttribute("aria-label", t("enlarge") + " \xB7 " + row.title);
          const pic = el("img");
          const web = app || Boolean(row.link);
          pic.loading = "lazy";
          if (app) {
            pic.width = 550;
            pic.height = 1143;
            pic.dataset.view = row.image;
            pic.src = appImage(row.image, lang, document.documentElement.dataset.srTheme);
          } else if (row.image.startsWith("sd-browser-") || row.image === "tone-update-light" || row.image === "webmcp-light") {
            pic.dataset.sdShot = row.image;
            pic.src = cardBrowserImage(pic.dataset.sdShot);
          } else pic.src = screenshot(row, lang, model);
          pic.alt = row.title;
          pic.className = app ? "app-shot" : web ? "web-shot" : "display-shot " + model.shape;
          const frame = el("span");
          frame.className = web ? "" : "manual-frame " + model.shape;
          frameShot(frame, pic, web ? void 0 : model.shape);
          button.append(frame);
          button.onclick = () => {
            enlarged.className = frame.className;
            frameShot(enlarged, photo, web ? void 0 : model.shape);
            photo.className = pic.className;
            if (app) photo.dataset.view = row.image;
            if (pic.dataset.sdShot) photo.dataset.sdShot = pic.dataset.sdShot;
            else delete photo.dataset.sdShot;
            photo.src = pic.src;
            photo.alt = pic.alt;
            caption.textContent = row.title;
            openPreview();
          };
          const description = el("div");
          description.append(el("h3", row.title));
          if (row.battery) {
            const video = el("a", "1. " + row.battery.label + " \u2197");
            video.href = row.battery.href;
            video.target = "_blank";
            video.rel = "noopener noreferrer";
            description.append(video);
          }
          if (row.battery && chapter.id === "installation") {
            const android = el("a", t("androidGuide") + " \u2197");
            android.href = "https://drlechk.github.io/smartrosary-web-installer/?setup=android&lang=" + (lang === "la" ? "en" : lang);
            description.append(el("br"), android);
          }
          for (const [position, paragraph] of row.body.split("\n\n").entries()) {
            if (position === 0 && row.battery && chapter.id === "installation") {
              description.append(el("h4", paragraph));
              continue;
            }
            const tag = row.image === "webmcp-light" ? aiGuide[position]?.[0] : void 0;
            if (tag && paragraph.includes(chromeFlag)) {
              const [before, after = ""] = paragraph.split(chromeFlag);
              const note = el("p", before);
              note.append(el("code", chromeFlag), after);
              description.append(note);
              continue;
            }
            const section2 = el(tag ?? "p", paragraph);
            description.append(section2);
            const topic = tag && aiGuide[position]?.[1];
            if (topic === "webmcpSkill") {
              section2.id = "webmcp-skill";
              const logo = document.createElement("img");
              logo.src = "../smartrosary-logo.svg";
              logo.alt = "";
              logo.width = logo.height = 28;
              logo.style.verticalAlign = "middle";
              section2.prepend(logo, " ");
            }
            if (topic === "webmcpSkillInfo") {
              const links = el("p");
              const archive = el("a", "\u2193 smartrosary-webmcp.zip");
              archive.href = "https://github.com/drlechk/smartrosary-mcp/releases/latest/download/smartrosary-webmcp.zip";
              archive.download = "smartrosary-webmcp.zip";
              const view = el("a", "SKILL.md \u2197");
              view.href = "https://github.com/drlechk/smartrosary-mcp/blob/main/skills/smartrosary-webmcp/SKILL.md";
              view.target = "_blank";
              view.rel = "noopener noreferrer";
              links.append(archive, " \xB7 ", view);
              description.append(links);
            }
            if (topic === "webmcpSkillBridge") {
              const bridge = el("a", "Codex \xB7 smartrosary-mcp \u2197");
              bridge.href = "https://github.com/drlechk/smartrosary-mcp#optional-local-bridge-for-codex";
              bridge.target = "_blank";
              bridge.rel = "noopener noreferrer";
              const desktop = el("a", "\u2193 smartrosary-codex.zip");
              desktop.href = "https://github.com/drlechk/smartrosary-mcp/releases/latest/download/smartrosary-codex.zip";
              section2.append(" ", desktop, " \xB7 ", bridge);
            }
            if (topic === "webmcpSkillCheck") {
              const sources = el("p");
              for (const [name, url2] of [
                ["ChatGPT", "https://help.openai.com/en/articles/20001066-skills-in-chatgpt"],
                ["Claude", "https://support.claude.com/en/articles/12512180-use-skills-in-claude"],
                ["Codex", "https://developers.openai.com/codex/skills/"],
                ["Google Gemini", "https://support.google.com/gemini/answer/18977944"],
                ["Gemini CLI", "https://geminicli.com/docs/cli/skills/"]
              ]) {
                const link2 = el("a", name + " \u2197");
                link2.href = url2;
                link2.target = "_blank";
                link2.rel = "noopener noreferrer";
                if (sources.childNodes.length) sources.append(" \xB7 ");
                sources.append(link2);
              }
              description.append(sources);
            }
            if (chapter.id !== "installation" || app || !["web-installer", "install175"].includes(row.image)) continue;
            const index = position - (row.battery ? 1 : 0);
            if (index === 0) {
              const offer = el("p", t("skillOffer"));
              const setup = el("a", t("webmcp") + " \u2197");
              setup.href = "dashboard-" + lang + ".html#webmcp-skill";
              offer.append(" ", setup);
              description.append(offer);
            }
            const images = index === 0 ? ["device-start", "setup-routes"] : index === 1 && model.shape !== "round" ? ["setup-model"] : index === 3 && model.audio ? ["setup-tones", "setup-audio"] : index === 4 && model.shape === "portrait" ? ["setup-wallpapers"] : index === 5 ? [model.audio ? "setup-intentions" : "setup-intentions-c3"] : index === 6 ? model.shape === "portrait" ? ["setup-review", "usb-erase"] : ["usb-erase"] : [];
            for (const image of images) {
              const detail = el("img");
              detail.src = "screens/" + lang + "/" + image + ".webp";
              detail.alt = "";
              detail.loading = "lazy";
              detail.className = "web-shot";
              const preview2 = el("button");
              preview2.type = "button";
              preview2.className = "install-preview";
              const name = {
                "device-start": t("installer"),
                "setup-routes": t("installation"),
                "setup-model": t("device"),
                "setup-intentions": t("intentionsTitle"),
                "setup-intentions-c3": t("intentionsTitle"),
                "setup-wallpapers": t("wpTitle"),
                "setup-review": t("installer"),
                "setup-tones": t("soundChoice"),
                "setup-audio": t("listen"),
                "usb-erase": t("installation")
              }[image] || row.title;
              preview2.setAttribute("aria-label", t("enlarge") + " \xB7 " + name);
              preview2.title = t("enlarge");
              preview2.append(detail);
              preview2.onclick = () => {
                enlarged.className = "";
                frameShot(enlarged, photo, void 0);
                photo.className = "web-shot";
                photo.src = detail.src;
                photo.alt = name;
                caption.textContent = name;
                openPreview();
              };
              description.append(preview2);
            }
          }
          if (row.link) {
            const a = el("a", t("open") + " \u2197");
            const destination = new URL(row.link);
            destination.searchParams.set(row.image === "listen" ? "ui" : "lang", lang);
            a.href = destination.href;
            a.setAttribute("aria-label", t("open") + " \xB7 " + row.title);
            description.append(a);
          }
          if (row.action) {
            const a = el("a", row.action.label + " \u2197");
            const destination = new URL(row.action.href);
            destination.searchParams.set("lang", lang === "la" ? "en" : lang);
            a.href = destination.href;
            if (row.link) description.append(el("br"));
            description.append(a);
          }
          article.append(button, description);
          section.append(article);
        }
        content.append(section);
      }
      empty.hidden = content.childElementCount > 0;
      if (!menu.querySelector('[href$="#' + CSS.escape(currentChapter()) + '"]')) {
        updateUrl(content.firstElementChild?.id || "");
      }
      mark();
    }
    function cardBrowserImage(image = "sd-browser-light") {
      const mode = document.documentElement.dataset.srTheme === "dark" ? "dark" : "light";
      return "screens/" + lang + "/" + image.replace(/-light$/, "-" + mode) + ".webp";
    }
    document.addEventListener("sr-theme", () => {
      for (const pic of root.querySelectorAll("img[data-sd-shot]")) pic.src = cardBrowserImage(pic.dataset.sdShot);
    });
    if (app) document.addEventListener("sr-theme", () => {
      for (const pic of root.querySelectorAll("img[data-view]")) {
        pic.src = appImage(pic.dataset.view, lang, document.documentElement.dataset.srTheme);
      }
    });
    choice.onchange = () => {
      model = models.find((m) => m.id === choice.value);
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
    if (requestedChapter) requestAnimationFrame(() => document.getElementById(requestedChapter.slice(1))?.scrollIntoView());
  }

  // src/main.ts
  var pages = [
    ["010_onoff.html", "power"],
    ["011_charging.html", "charge"],
    ["020_nav.html", "nav"],
    ["030_praying.html", "prayer"]
  ];
  var languagePicker = document.querySelector("#howto-language-control");
  if (languagePicker) {
    const key = "sr-howto-lang";
    let saved = null;
    try {
      saved = localStorage.getItem(key);
    } catch {
    }
    const requested = new URLSearchParams(location.search).get("lang");
    document.documentElement.lang = languagePicker.value = preferredLanguage(requested, document.documentElement.dataset.locale ?? null, saved, navigator.language);
    languagePicker.addEventListener("change", () => {
      try {
        localStorage.setItem(key, languagePicker.value);
      } catch {
      }
    });
    window.addEventListener("pageshow", () => {
      languagePicker.value = document.documentElement.lang;
    });
  }
  function setupNavigation() {
    const picker = document.querySelector("#howto-language-control");
    const tabs = document.querySelector("#tutorials");
    const select = document.querySelector("#howto-selector");
    const book = document.querySelector("#manual-link");
    const mobile = document.querySelector("#screen-picker");
    const current = location.pathname.split("/").pop()?.replace(/-[a-z]{2}\.html$/, ".html");
    const handbook = document.querySelector("#manual[data-dashboard],#manual[data-companion]");
    const quick = document.createElement("details");
    quick.className = "quick-start";
    const summary = document.createElement("summary");
    const list = document.createElement("div");
    quick.append(summary, list);
    document.addEventListener("click", (event) => {
      if (!quick.contains(event.target)) quick.open = false;
    });
    quick.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        quick.open = false;
        summary.focus();
      }
    });
    document.addEventListener("focusin", (event) => {
      if (!quick.contains(event.target)) quick.open = false;
    });
    const urlFor = (file) => {
      const url = new URL(file, location.href);
      if (document.documentElement.dataset.locale && /^(guide|dashboard|companion)\.html$/.test(file)) {
        url.pathname = url.pathname.replace(/\.html$/, "-" + picker.value + ".html");
      } else url.searchParams.set("lang", picker.value);
      const device2 = document.querySelector("#model")?.value ?? currentModel().id;
      if (file !== "companion.html" || location.search.includes("device=")) url.searchParams.set("device", device2);
      return url.href;
    };
    const compact = matchMedia("(max-width:1180px)");
    function placeBook() {
      if (compact.matches) select.after(book);
      else quick.after(book);
    }
    compact.addEventListener("change", placeBook);
    function render() {
      const t = words(language(picker.value));
      const onward = document.getElementById("continue-lesson");
      const index = pages.findIndex(([file]) => file === current);
      if (onward && index >= 0 && index < pages.length - 1) {
        onward.href = urlFor(pages[index + 1][0]);
        onward.textContent = t(["continueCharge", "continueNav", "continuePrayer"][index]);
      }
      tabs.setAttribute("aria-label", t("learn"));
      select.setAttribute("aria-label", t("learn"));
      tabs.replaceChildren(quick);
      placeBook();
      select.replaceChildren();
      list.replaceChildren();
      const group = document.createElement("optgroup");
      group.label = summary.textContent = t("quickStart");
      select.append(group);
      const link = (where, file, title) => {
        const a = document.createElement("a");
        a.href = urlFor(file);
        a.textContent = title;
        const active = file === current;
        if (active) a.setAttribute("aria-current", "page");
        where.append(a);
        (where === list ? group : select).append(new Option(title, file, false, active));
      };
      link(list, "guide.html#installation", t("installation"));
      for (const [file, key] of pages) link(list, file, t(key));
      select.add(new Option(t("manual"), "guide.html", false, current === "guide.html"));
      link(tabs, "companion.html", t("appGuide"));
      link(tabs, "dashboard.html", t("dashboardHelp"));
      if (handbook) {
        const chapters2 = document.createElement("optgroup");
        chapters2.label = t("section");
        for (const section of handbook.querySelectorAll(".manual-layout section")) {
          const hash = "#" + section.id;
          chapters2.append(new Option(section.querySelector("h2").textContent, hash, false, location.hash === hash));
        }
        select.append(chapters2);
      }
      if (current === "guide.html") book.setAttribute("aria-current", "page");
      book.href = urlFor("guide.html");
      book.title = t("manual");
      book.setAttribute("aria-label", t("manual"));
      book.querySelector("span").textContent = t("manual");
      if (mobile) mobile.setAttribute("aria-label", t("screen"));
      picker.setAttribute("aria-label", t("language"));
    }
    select.onchange = () => {
      if (select.value.startsWith("#")) location.hash = select.value;
      else location.assign(urlFor(select.value));
    };
    if (handbook) {
      handbook.querySelector("input").addEventListener("input", render);
      addEventListener("hashchange", () => {
        select.value = location.hash || current || "";
      });
      if (handbook.hasAttribute("data-dashboard")) {
        document.querySelector(".sr-wordmark span").textContent = words(language(picker.value))("dashboardHelp");
      }
    }
    picker.addEventListener("change", render);
    document.addEventListener("modelchange", render);
    window.addEventListener("load", render, { once: true });
    render();
    document.addEventListener("keydown", (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return;
      const direction = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" }[e.key];
      if (!direction) return;
      const id = mobile ? "nav-device-" + direction : direction === "left" ? "howto-prev" : direction === "right" ? "howto-next" : "";
      const button = document.getElementById(id);
      const target2 = button?.hidden && id === "howto-next" ? document.getElementById("continue-lesson") : button;
      if (target2 && !target2.hasAttribute("disabled") && !target2.hidden) {
        e.preventDefault();
        target2.click();
      }
    });
  }
  addEventListener("DOMContentLoaded", () => {
    const root = document.getElementById("manual");
    enableTheme();
    if (root) manual(root);
    setupNavigation();
    window.addEventListener("load", async () => {
      await document.fonts.ready;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const html = document.documentElement;
        if (!html.hasAttribute("data-starting")) return;
        delete html.dataset.starting;
        html.dataset.ready = "";
      }));
    }, { once: true });
  });
  if (document.querySelector(".howto-stage,.nav-stage")) {
    let showPrayerTiles = function(lang, lesson) {
      const folder = model.shape === "round" ? model.audio ? "amoled175/" : "" : model.shape + "/";
      const shots = {};
      for (const key of [
        "mysteries",
        "mystery",
        "more",
        "menu",
        "menuStats",
        "menuSettings",
        "menuDisplay",
        "menuPower",
        "intentions",
        "parts1",
        "parts2",
        "parts3",
        "parts4",
        "confirm5",
        "confirm6",
        "confirm0",
        "scheduledIntention",
        "settings1",
        "settings5",
        "settings6",
        "settings7",
        "settingsUsb",
        "datetime",
        "clockFormat",
        "menuSettingsExpiry",
        "touch",
        "touchPoint",
        "touchCheck",
        "touchSave"
      ]) shots[key] = key;
      if (model.shape !== "round") {
        for (const key of ["wifiOff", "wifi", "wifiApp", "sd", "sdInfo", "sdDelete", "sdReload"]) shots[key] = key;
      }
      if (model.audio) {
        shots.diag = "diag";
        shots.menuSound = "menuSound";
        shots.theme = "theme";
        if (lesson) {
          shots.audio = "audio";
          shots.auto = "auto";
          shots.audioOn = "audioOn";
        }
      } else shots.settings2 = "vibrationOff";
      if (document.querySelector(".nav-stage")) {
        shots["intentions-list"] = "intentionsList";
        for (const key of ["Durations", "Totals", "Sets", "Parts"]) shots["stats-" + key.toLowerCase()] = "stats" + key;
      }
      for (const panel of document.querySelectorAll(".screen-panel[data-screen]")) {
        const key = shots[panel.dataset.screen];
        if (!key) continue;
        const shot = panel.querySelector(".sr-picker-shot") ?? new Image();
        shot.alt = "";
        shot.className = "sr-picker-shot";
        shot.src = "screens/" + language(lang) + "/" + folder + key + ".webp";
        if (!shot.parentNode) panel.append(shot);
      }
    }, slideScreens = function(panels, view, x, y) {
      const from = panels.find((p) => p.classList.contains("screen-panel--active"));
      const to = panels.find((p) => p.dataset.screen === view);
      if (!to) return;
      for (const panel of panels) {
        panel.getAnimations().forEach((animation) => animation.cancel());
        panel.style.transition = "none";
        panel.style.transform = "none";
        panel.style.visibility = panel === to ? "visible" : "hidden";
        panel.classList.toggle("screen-panel--active", panel === to);
        panel.setAttribute("aria-hidden", String(panel !== to));
      }
      if (!from || from === to || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const slide = { duration: 230, easing: "ease-out" };
      const move = (sign) => "translate3d(" + x * 100 * sign + "%," + y * 100 * sign + "%,0)";
      from.animate([{ visibility: "visible", transform: "none" }, { visibility: "visible", transform: move(-1) }], slide);
      to.animate([{ transform: move(1) }, { transform: "none" }], slide);
    };
    showPrayerTiles2 = showPrayerTiles, slideScreens2 = slideScreens;
    preview((lang) => {
      const t = words(language(lang));
      return { device: t("device"), round: t("round"), portrait: t("portrait"), landscape: t("landscape") };
    });
    const model = currentModel();
    Object.assign(window, { slideScreens, showPrayerTiles, soundLabels, stepCards, profileCopy(key, lang) {
      const t = words(language(lang));
      if (key === "menu") return { body: deviceMenuHelp(model, language(lang)) };
      if (key === "scheduledIntention") return { body: t("scheduledIntention") };
      if (key === "powerKey") return { body: powerKeyHint(model.shape, t) };
      if (key === "settingsUsb") return { body: t("usbOff") + " " + t("usbAvailability") };
      if (key === "unplug") return { title: t("unplugTitle"), body: t("usbOff") + " " + t("usbAvailability") };
      if (key === "datetime") {
        const url = new URL("guide.html", location.href);
        url.searchParams.set("lang", lang);
        url.searchParams.set("device", model.id);
        url.hash = "clock";
        return { body: t("clockSet"), help: t("warning"), href: url.href };
      }
      if (model.audio) {
        if (key === "audio") {
          const url = new URL("guide.html", location.href);
          url.searchParams.set("lang", lang);
          url.searchParams.set("device", model.id);
          url.hash = "voice";
          return { title: t("speech"), body: t("voiceRoute"), help: t("installation"), href: url.href };
        }
        if (key === "auto") return { title: t("auto"), body: t("autoHelp") };
        if (key === "settings2") return { title: t("bell"), body: t("bellHelp") };
        if (key === "off") return { title: t("power"), body: t("s3power") };
        if (key === "prayer6") return { body: t("nextBead") };
        if (key === "prayer9") return { body: t("finishPrayer") };
      }
      if (key === "mysteries" || key === "prayer1") return { body: t("tiles") };
      if (key === "mystery" || key === "prayer2") return { body: t(model.shape === "round" ? "startAtRound" : "startAt") };
      if (key === "prayer3") return { title: t("prayNow"), body: t("returnPrayer") };
      if (key === "prayer10") return { body: t(model.shape === "round" ? "chapletTiles" : "chapletSwipe") };
      if (model.shape !== "round") {
        if (key === "startSpeech") return { title: t("voiceStart"), body: t("voicePress") };
        if (key === "mute") return { title: t("muteTitle"), body: muteHint(model.shape, t) };
        if (key === "settings5") return { body: t("orientation") };
        if (key === "plug") return { body: t("socket") + " " + t("plug") };
      }
      return void 0;
    } });
  }
  var showPrayerTiles2;
  var slideScreens2;
})();
