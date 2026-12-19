(() => {
  window.SmartRosaryHowtoI18n.registerLanguage("la", {
    common: {
      navigationLabel: "Navigatio institutionis",
      progressLabel: "Progressus institutionis",
      language: "Lingua",
      previous: "Retro",
      next: "Porro",
      stepCounter: "Gradus {current} ex {total}",
    },
    tutorials: {
      onoff: {
        rotation: {
          title: "Conversio automatica per 180°",
          body: "Rosarium iterum accende. Elige «Auto» et rosarium per 180° verte. Ubi instrumentum immotum tenes, imago rursus recta apparet. Forma verticalis vel horizontalis eadem manet.",
        },
        documentTitle: "Smart Rosary: Accendere et exstinguere",
        panelTitle: "Accendere et exstinguere",
        panelBody: "Per gradus Porro vel Retro procede. Chartula globulum in quoque gradu adhibendum indicat.",
        steps: [
          {
            title: "Semel breviter preme",
            body: "Globulum instrumenti semel breviter preme. SmartRosary accenditur.",
            off: true,
            pressed: true,
          },
          {
            title: "Signum Mariae",
            body: "Per duo secunda ante prospectum regionis apparent signum Mariae in circulo aureo, nomen Smart Rosary et numerus versionis programmatis. Deinde imago ad orandum electa ostenditur. Initio imago Fatimensis adhibetur.",
            booting: true,
          },
          {
            title: "Pagina rosarii activa est",
            body: "Pagina rosarii activa est et adhiberi potest.",
            on: true,
          },
          {
            title: "Per 3 secundas preme ut exstinguatur",
            body: "Globulum instrumenti per 3 secundas tene ut SmartRosary exstinguatur.",
            on: true,
            pressed: true,
          },
          {
            title: "SmartRosary exstinctum est",
            body: "Conspicuum obscurum est. SmartRosary omnino exstinctum est.",
            off: true,
          },
        ],
      },
      charging: {
        documentTitle: "Smart Rosary Howto: De incursu",
        panelTitle: "Incursus",
        panelBody: "Instrumentum per filum USB-C incurre. Sponte accenditur cum annectitur.",
        steps: [
          {
            title: "Filum incursionis insere",
            body: "Filum USB-C in latere sinistro instrumenti infige.",
            off: true,
            plugged: false,
          },
          {
            title: "Index pilae onerationem ostendit",
            body: "Fune coniuncto imago initialis per duo secunda apparet. Deinde signum pilae mobile ostendit pilam onerari.",
            booting: true,
            plugged: true,
          },
          {
            title: "Incursus in imagine altilium ostenditur",
            body: "Imago altilium incursionem animatam ostendit dum connexum est.",
            on: true,
            plugged: true,
            charging: true,
          },
          {
            title: "Deiunctio rosarium sponte extinguit",
            body: "Cum filum deiungis, instrumentum extinguitur.",
            off: true,
            plugged: false,
          },
        ],
      },
      praying: {
        documentTitle: "Smart Rosary Howto: Oratio",
        panelTitle: "Oratio",
        panelBody: "In pagina Rosarii incipe, dextrorsum trahe ut mysterium eligas, retro trahe, deinde globulum grano post granum preme.",
        steps: [
          {
            title: "In pagina Rosarii incipe",
            body: "Pagina Rosarii grana, horam et pilam ostendit. Ordo mysteriorum nondum electus est.",
            view: "rosary",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Dextrorsum ad Mysteria trahe",
            body: "Ex pagina Rosarii dextrorsum trahe ut rotulum Mysteriorum aperias. Electio praesens est -.",
            view: "mysteries",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Mysterium elige",
            body: "Ordinem mysteriorum quem orare vis elige. Mysteria gaudiosa hic exempli gratia electa sunt.",
            view: "mysteries",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Retro ad Rosarium trahe",
            body: "Retro ad Rosarium trahe. Mysteria gaudiosa electa sunt, sed nullum granum adhuc activum est.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Primum granum rubrum elige",
            body: "Globulum instrumenti preme ut primum granum rubrum eligatur. Sic progressus granorum incipit.",
            view: "rosary",
            bead: 1,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Ad primum granum mysterii perveni",
            body: "Perge premere ad primum granum rubrum primi mysterii gaudiosi. Pagina Rosarii Mysteria gaudiosa, titulum partis I, et textum primi mysterii motum ostendit.",
            view: "rosary",
            bead: 5,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Per primum mysterium procede",
            body: "Per grana caerulea primi mysterii procede. Grana parva singulos progressus brevi vibratione confirmant.",
            view: "rosary",
            bead: 10,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Secundum mysterium incipe",
            body: "Procede ad primum granum rubrum secundi mysterii gaudiosi. Pagina Rosarii ad partem II et textum secundi mysterii transit.",
            view: "rosary",
            bead: 16,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Ad ultimum granum caeruleum perveni",
            body: "Per omnia mysteria gaudiosa procede usque ad ultimum granum caeruleum quinti mysterii. Pagina Rosarii partem V et textum quinti mysterii motum ostendit.",
            view: "rosary",
            bead: 59,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Mysterium completum",
            body: "Semel iterum preme. Rosarium post ultimum granum magnum restituitur, longior vibratio finem confirmat, et mysterium gaudiosum completum est.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
            pressed: true,
          },
          {
            "title": "Coronula Pacis",
            "body": "Elige Coronulam Pacis in indice Mysteriorum. Sunt 22 grana: Symbolum fidei et septem ternarum precum series.",
            "view": "mysteries",
            "bead": 0,
            "mysterySet": 6,
            "pressed": false
          },
          {
            "title": "Symbolum Apostolorum",
            "body": "Redi ad precationis velum et preme globulum. Ad primum granum rubrum recita Symbolum fidei.",
            "view": "rosary",
            "bead": 1,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Coetus I–VII",
            "body": "In unaquaque serie recita Pater noster, Ave Maria et Gloria Patri. Series 1–3 sunt pro victoria Mariae; series 4–6 pro clade Satanae.",
            "view": "rosary",
            "bead": 2,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Gloria Patri",
            "body": "Series septima est pro triumpho Immaculati Cordis Mariae. Ad granum 22 recita Gloria Patri, deinde «Regina Pacis, ora pro nobis».",
            "view": "rosary",
            "bead": 22,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Coronula Pacis completa",
            "body": "Preme iterum ad finem. Grana restituuntur; Coronula Pacis separatim numeratur et in historia colore albo ostenditur.",
            "view": "rosary",
            "bead": 0,
            "mysterySet": 6,
            "pressed": true
          },
        ],
      },
      nav: {
        documentTitle: "Smart Rosary: Navigatio",
        panelTitle: "Navigatio",
        panelBody: "Instrumentum tange et ad locum in tabula navigationis cruciformi monstratum trahe.",
        miniNavLabel: "Tabula navigationis cruciformis",
        optionalNote: "(optionale, si institutum et activum est)",
        legendHint: "In singulis mysteriorum ordinibus decades separatim numerantur. Quinque decadibus completis numerus uno augetur. Unumquodque punctum ad dextram unam praeterea decadem completam significat. Numerus 1 cum duobus punctis septem decades indicat. Decem decadibus completis vides 2 sine punctis.",
        historyHint: "Sinistrorsum trahe ut longius in praeteritum eas, dextrorsum ut ad nunc redeas. Tempus inter diem, hebdomadam, mensem et annum mutare potes.",
        historySwipeHint: "Sinistra ad vetera, dextra ad nunc.",
        touchHint: "Instrumentum tange et in partem desideratam trahe.",
        intentionPlaceholder: "Intentio hoc loco appareret si configurata esset.",
        intentionSubtitle: "Iunius 2026",
        intentionItems: ["Maius 2026", "Iunius 2026", "Propria"],
        points: {
          wallpaper: {
            short: "Fundus",
            title: "Imaginem fundi mutare",
            body: "Ex pagina rosarii deorsum trahe. SmartRosary in pagina orationis manet et sequentem imaginem fundi servatam ostendit.",
          },
          mystery: {
            short: "Mysterium",
            title: "Unum Mysterium eligere",
            body: "Pagina extrema sinistra numerum mysterii eligit. Ea utere si rosarium a certa decade incipere vis.",
          },
          mysteries: {
            short: "Mysteria",
            title: "Ordinem Mysteriorum eligere",
            body: "Hic ordo mysteriorum eligitur, ut gaudiosa, luminosa, dolorosa vel gloriosa. Hinc sursum trahendo statistica aperiuntur. Praesto est etiam Coronula Pacis cum 22 granis.",
          },
          rosary: {
            short: "Rosarium",
            title: "Pagina rosarii",
            body: "Haec est pagina centralis orationis. Hinc ad Mysteria sinistra, ad Intentiones dextra, ad Optiones deorsum, et ad Fundum sursum pervenis. Praesto est etiam Coronula Pacis cum 22 granis.",
          },
          intentions: {
            short: "Intentio",
            title: "Intentionem praesentem videre",
            body: "Si intentiones configuratae sunt, hic apparent. Sic intentionem orationis electam directe in instrumento videre potes.",
          },
          statsHistory: {
            short: "Historia",
            title: "Historia",
            body: "Hic titulus historiam orationum tuarum pro tempore electo ostendit. Tabulam continet orationum completarum per gregem mysteriorum. Color albus Coronulam Pacis indicat, a Corona Divinae Misericordiae distinctam.",
          },
          intentionsList: {
            short: "Intentiones",
            title: "Intentionem eligere",
            body: "Haec index inter intentiones orationis praesto mutare sinit. Electa deinde in pagina Intentionis ostenditur. In proxima versione linea numerum intentionum ante quemque circuitum indicat. Eligi non potest.",
          },
          statsDurations: {
            short: "Tempora",
            title: "Statistica: tempora",
            body: "Haec tessera tempora media ostendit, inter grana, decades, rosarium et coronulam.",
          },
          statsTotals: {
            short: "Summae",
            title: "Statistica: tempus totum",
            body: "Hic tempus orationis congestum vides. Sic facile perspicitur quantum temporis in oratione consumptum sit.",
          },
          statsSets: {
            short: "Ordines",
            title: "Statistica: ordines Mysteriorum",
            body: "Schema ostendit quotiens quisque ordo mysteriorum oratus sit, ut distributio cito legatur. Color albus Coronulam Pacis indicat, a Corona Divinae Misericordiae distinctam.",
          },
          statsParts: {
            short: "Partes",
            title: "Statistica: partes I-V",
            body: "Virgae ostendunt quomodo partes I ad V intra ordines mysteriorum distribuantur.",
          },
          settings1: {
            short: "Opt. 1",
            title: "Optiones 1/8: initium",
            body: "Elige utrum rosarium a mysterio electo incipiat an statum novissime servatum resumere debeat.",
          },
          settings2: {
            short: "Opt. 2",
            title: "Optiones 2/8: tactus",
            body: "Responsionem hapticam activa vel exstingue. Brevis vibratio actiones confirmat.",
          },
          settings6: {
            short: "Opt. 3",
            title: "Optiones 3/8: exstinctio automatica",
            body: "Inde a versione 1.80 instrumentum per se non exstinguitur, nisi spatium 1, 3, 5 vel 10 minutorum elegeris. Versio nova tempus iam electum servat.",
          },
          settingsUsb: {
            short: "USB",
            title: "Optiones 4/8 · Exstingue remoto fune USB",
            body: "Fune USB detracto rosarium ex more exstinguitur. Ut vi pilae uti pergas, hanc optionem in pagina post tempus cessationis vel in optionibus tabulae inactiva. Electio servatur. Tempus cessationis separatim valet.",
          },
          settings3: {
            short: "Opt. 6",
            title: "Optiones 6/8: claritas ostensorii",
            body: "Claritatem conspicui compone. Minue ad usum diuturniorem vel auge in loco claro.",
          },
          datetime: {
            short: "Opt. 5",
            title: "Optiones 5/8: dies et tempus",
            body: "Diem et tempus praesens ostendit. Rotulae horologium cum navigatro in exemplo synchronizatum monstrant.",
          },
          settings4: {
            short: "Opt. 7",
            title: "Optiones 7/8: claritas fundi",
            body: "Constitue quam clare imago fundi post paginam rosarii appareat.",
          },
          settings5: {
            short: "Opt. 8",
            title: "Optiones 8/8: orientatio",
            body: "Orientationem conspicui verte ut modo gerendi vel tenendi instrumenti congruat.",
          },
          settings7: {
            short: "Info dispositivi",
            title: "Notitiae dispositivi",
            body: "Ultima pagina identitatem dispositivi, versiones firmware et linguae, atque codicem QR SmartRosary ostendit.",
          },
        },
        wallpaper: {
          short: "Fundus",
          title: "Imaginem fundi mutare",
          body: "In pagina rosarii deorsum trahe ut sequens imago fundi ostendatur.",
        },
        settings: {
          short: "Optiones",
          title: "Optiones aperire",
          body: "In pagina rosarii sursum trahe ut Optiones aperiantur.",
          screenBody: "Optionem elige",
        },
        deviceInfo: {
          short: "Info dispositivi",
          title: "Notitiae dispositivi",
          body: "Identitatem dispositivi, versiones firmware et linguae, atque codicem QR ad paginam SmartRosary ostendit.",
          qrLabel: "Codex QR ad paginam SmartRosary: https://drlechk.github.io/smartrosary/",
        },
        steps: [
          {
            short: "Mysterium",
            title: "Mysterium eligere",
            body: "Numerum mysterii ad rosarium adhibendum elige.",
          },
          {
            short: "Mysteria",
            title: "Mysteria eligere",
            body: "Ordinem mysteriorum elige.",
          },
          {
            short: "Rosarium",
            title: "Rosarium – locus initialis",
            body: "Pagina principalis orationis et initium navigationis.",
          },
          {
            short: "Intentio",
            title: "Intentionem videre",
            body: "Intentionem orationis nunc electam ostendit.",
          },
          {
            short: "Intentiones",
            title: "Intentiones eligere",
            body: "Intentionem orationis praesto positam elige.",
          },
        ],
      },
    },
  });
})();
