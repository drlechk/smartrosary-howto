(() => {
  window.SmartRosaryHowtoI18n.registerLanguage("fr", {
    common: {
      navigationLabel: "Navigation du tutoriel",
      progressLabel: "Progression du tutoriel",
      language: "Langue",
      previous: "Précédent",
      next: "Suivant",
      stepCounter: "Étape {current} sur {total}",
    },
    tutorials: {
      onoff: {
        rotation: {
          title: "Rotation automatique à 180°",
          body: "Rallumez le chapelet. Réglez l’orientation sur « Auto » et tournez l’appareil de 180°. Dès que vous le tenez immobile, l’image se remet à l’endroit. Le format portrait ou paysage reste inchangé.",
        },
        documentTitle: "Smart Rosary : Allumer et éteindre",
        panelTitle: "Allumer et éteindre",
        panelBody: "Parcourez les étapes avec Suivant ou Précédent. La carte indique le bouton utilisé à chaque étape.",
        steps: [
          {
            title: "Appuyer brièvement une fois",
            body: "Appuyez brièvement une fois sur le bouton de l’appareil. SmartRosary s’allume.",
            off: true,
            pressed: true,
          },
          {
            title: "Le monogramme de Marie",
            body: "Pendant deux secondes, un paysage apparaît avec le monogramme de Marie dans un cercle doré, le nom Smart Rosary et la version du micrologiciel. Le fond de prière choisi apparaît ensuite. Par défaut, il représente Fátima.",
            booting: true,
          },
          {
            title: "L’écran du rosaire est actif",
            body: "L’écran du rosaire est actif et prêt à être utilisé.",
            on: true,
          },
          {
            title: "Maintenir pendant 3 secondes pour éteindre",
            body: "Maintenez le bouton de l’appareil pendant 3 secondes pour éteindre SmartRosary.",
            on: true,
            pressed: true,
          },
          {
            title: "SmartRosary est éteint",
            body: "L’écran est éteint. SmartRosary est complètement éteint.",
            off: true,
          },
        ],
      },
      charging: {
        documentTitle: "Smart Rosary Howto: Charge",
        panelTitle: "Charge",
        panelBody: "Chargez l'appareil à l'aide d'un câble USB-C. Il s'allume automatiquement lorsqu'il est branché.",
        steps: [
          {
            title: "Brancher le câble de charge",
            body: "Branchez le câble USB-C sur le côté gauche de l'appareil.",
            off: true,
            plugged: false,
          },
          {
            title: "L'indicateur de batterie montre la charge",
            body: "Au branchement, l’écran de démarrage apparaît pendant deux secondes. L’animation de la batterie indique ensuite la charge.",
            booting: true,
            plugged: true,
          },
          {
            title: "La charge est indiquée sur l'icône de la batterie",
            body: "L'icône de la batterie affiche une animation de charge lorsqu'il est branché.",
            on: true,
            plugged: true,
            charging: true,
          },
          {
            title: "Débrancher éteint le chapelet automatiquement",
            body: "Lorsque vous débranchez le câble, l'appareil s'éteint.",
            off: true,
            plugged: false,
          },
        ],
      },
      praying: {
        documentTitle: "Smart Rosary Howto: Prier",
        panelTitle: "Prier",
        panelBody: "Commencez sur l'écran du Rosaire, balayez à droite pour choisir un mystère, revenez par balayage, puis appuyez grain par grain.",
        steps: [
          {
            title: "Commencer sur l'écran du Rosaire",
            body: "L'écran du Rosaire affiche les grains, l'heure et la batterie. Aucun groupe de mystères n'est encore sélectionné.",
            view: "rosary",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Balayer à droite vers Mystères",
            body: "Balayez à droite depuis l'écran du Rosaire pour ouvrir le rouleau des Mystères. La sélection actuelle est -.",
            view: "mysteries",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Choisir un mystère",
            body: "Choisissez le groupe de mystères que vous voulez prier. Les mystères joyeux sont sélectionnés ici comme exemple.",
            view: "mysteries",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Revenir au Rosaire",
            body: "Revenez au Rosaire par balayage. Les mystères joyeux sont sélectionnés, mais aucun grain n'est encore actif.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Sélectionner le premier grain rouge",
            body: "Appuyez sur le bouton de l'appareil pour sélectionner le premier grain rouge. Cela lance l'avance des grains.",
            view: "rosary",
            bead: 1,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Atteindre le premier grain du mystère",
            body: "Continuez à appuyer jusqu'au premier grain rouge du premier mystère joyeux. L'écran du Rosaire affiche les mystères joyeux, le titre de partie I et le texte défilant du premier mystère.",
            view: "rosary",
            bead: 5,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Avancer dans le premier mystère",
            body: "Continuez avec les grains bleus du premier mystère. Les petits grains confirment chaque avance par une courte vibration.",
            view: "rosary",
            bead: 10,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Commencer le deuxième mystère",
            body: "Avancez jusqu'au premier grain rouge du deuxième mystère joyeux. L'écran du Rosaire passe à la partie II et au texte du deuxième mystère.",
            view: "rosary",
            bead: 16,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Atteindre le dernier grain bleu",
            body: "Continuez tous les mystères joyeux jusqu'au dernier grain bleu du cinquième mystère. L'écran du Rosaire affiche la partie V et le texte défilant du cinquième mystère.",
            view: "rosary",
            bead: 59,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Mystère terminé",
            body: "Appuyez encore une fois. Le rosaire se remet à zéro après le dernier gros grain, la vibration plus longue confirme la fin et le mystère joyeux est terminé.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
            pressed: true,
          },
          {
            "title": "Chapelet de la Paix",
            "body": "Choisissez le Chapelet de la Paix dans la liste des Mystères. Il comporte 22 grains : le Credo et sept groupes de trois prières.",
            "view": "mysteries",
            "bead": 0,
            "mysterySet": 6,
            "pressed": false
          },
          {
            "title": "Credo",
            "body": "Revenez à l’écran de prière et appuyez sur le bouton. Récitez le Credo sur le premier grain rouge.",
            "view": "rosary",
            "bead": 1,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Groupe I–VII",
            "body": "Dans chaque groupe, récitez le Notre Père, le Je vous salue Marie et le Gloire au Père. Les groupes 1–3 sont pour la victoire de Marie ; les groupes 4–6, pour la défaite de Satan.",
            "view": "rosary",
            "bead": 2,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Gloire au Père",
            "body": "Le groupe 7 est pour le triomphe du Cœur Immaculé de Marie. Au grain 22, récitez le Gloire au Père, puis « Reine de la Paix, priez pour nous ».",
            "view": "rosary",
            "bead": 22,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Chapelet de la Paix terminé",
            "body": "Appuyez encore une fois pour terminer. Les grains sont réinitialisés ; le Chapelet de la Paix est compté séparément dans les statistiques et apparaît en blanc dans l’historique.",
            "view": "rosary",
            "bead": 0,
            "mysterySet": 6,
            "pressed": true
          },
        ],
      },
      nav: {
        documentTitle: "Smart Rosary : Navigation",
        panelTitle: "Navigation",
        panelBody: "Touchez l’appareil et balayez vers une position indiquée sur la carte de navigation en forme de croix.",
        miniNavLabel: "Carte de navigation en forme de croix",
        optionalNote: "(facultatif si installé et activé)",
        legendHint: "La légende compte séparément chaque série de mystères. Le nombre augmente de un toutes les cinq dizaines terminées. Chaque petit point à droite représente une dizaine supplémentaire terminée. Ainsi, 1 suivi de deux points signifie sept dizaines. À dix dizaines, tu vois 2 sans point.",
        historyHint: "Balayez vers la gauche pour remonter plus loin dans le passé, vers la droite pour revenir vers maintenant. Changez la période entre jour, semaine, mois et année.",
        historySwipeHint: "À gauche pour l'historique ancien, à droite vers maintenant.",
        touchHint: "Touchez l’appareil et balayez dans la direction souhaitée.",
        intentionPlaceholder: "L'intention apparaîtrait à cet endroit si elle était configurée.",
        intentionSubtitle: "Juin 2026",
        intentionItems: ["Mai 2026", "Juin 2026", "Personnelle"],
        points: {
          wallpaper: {
            short: "Fond",
            title: "Changer le fond d’écran",
            body: "Balayez vers le bas depuis l’écran du rosaire. SmartRosary reste sur l’écran de prière et affiche l’image de fond suivante.",
          },
          mystery: {
            short: "Mystère",
            title: "Choisir un Mystère",
            body: "L’écran tout à gauche sert à choisir le numéro du mystère. Utilisez-le pour commencer le rosaire à une dizaine précise.",
          },
          mysteries: {
            short: "Mystères",
            title: "Choisir un groupe de Mystères",
            body: "Choisissez ici le groupe de mystères, par exemple joyeux, lumineux, douloureux ou glorieux. Depuis ce point, le balayage vers le bas ouvre les statistiques. Le Chapelet de la Paix, avec 22 grains, est également disponible.",
          },
          rosary: {
            short: "Rosaire",
            title: "Écran du rosaire",
            body: "C’est l’écran central de prière. Il mène aux Mystères à gauche, aux Intentions à droite, aux Réglages en bas et au fond d’écran en haut. Le Chapelet de la Paix, avec 22 grains, est également disponible.",
          },
          intentions: {
            short: "Intention",
            title: "Voir l’Intention actuelle",
            body: "Si des intentions sont configurées, elles apparaissent ici. Tu vois ainsi l’intention de prière sélectionnée directement sur l’appareil.",
          },
          statsHistory: {
            short: "Historique",
            title: "Historique",
            body: "Cette tuile affiche ton historique de prières pour la période sélectionnée. La vue semaine commence le dimanche et la plage de dates affiche le dernier jour inclus de la semaine. Le blanc indique le Chapelet de la Paix, séparément du Chapelet de la Divine Miséricorde.",
          },
          intentionsList: {
            short: "Intentions",
            title: "Choisir une Intention",
            body: "Cette liste permet de passer d’une intention de prière disponible à une autre. L’élément choisi s’affiche ensuite sur l’écran Intention. Dans le prochain micrologiciel, un séparateur indique le nombre d’intentions à chaque tour. Il ne peut pas être sélectionné.",
          },
          statsDurations: {
            short: "Temps",
            title: "Statistiques : temps",
            body: "Cette tuile affiche les durées moyennes typiques, par perle, dizaine, rosaire et chapelet.",
          },
          statsTotals: {
            short: "Totaux",
            title: "Statistiques : temps total",
            body: "Cette tuile affiche le temps de prière cumulé et donne une vue d’ensemble du temps passé en prière.",
          },
          statsSets: {
            short: "Groupes",
            title: "Statistiques : groupes de Mystères",
            body: "Le graphique indique combien de fois chaque groupe de mystères a été prié, afin de lire rapidement la répartition. Le blanc indique le Chapelet de la Paix, séparément du Chapelet de la Divine Miséricorde.",
          },
          statsParts: {
            short: "Parties",
            title: "Statistiques : parties I-V",
            body: "Les barres montrent la répartition des parties I à V dans les groupes de mystères.",
          },
          settings1: {
            short: "Régl. 1",
            title: "Réglages 1/8 : démarrage",
            body: "Choisissez si le rosaire démarre avec le mystère sélectionné ou reprend le dernier état enregistré.",
          },
          settings2: {
            short: "Régl. 2",
            title: "Réglages 2/8 : retour haptique",
            body: "Activez ou désactivez le retour haptique. Une courte vibration confirme les interactions.",
          },
          settings6: {
            short: "Régl. 3",
            title: "Réglages 3/8 : arrêt automatique",
            body: "Depuis la version 1.80, le délai d’arrêt est réglé sur « Jamais » à la première utilisation. Vous pouvez choisir 1, 3, 5 ou 10 minutes. Une mise à jour conserve le délai enregistré.",
          },
          settingsUsb: {
            short: "USB",
            title: "Réglages 4/8 · Éteindre au retrait du câble USB",
            body: "Par défaut, le rosaire s’éteint quand vous débranchez le câble USB. Pour continuer sur batterie, désactivez cette option sur la page qui suit la minuterie d’arrêt ou dans les réglages du tableau de bord. Le choix est mémorisé. La minuterie reste indépendante.",
          },
          settings3: {
            short: "Régl. 6",
            title: "Réglages 6/8 : luminosité de l’écran",
            body: "Réglez la luminosité de l’écran. Baissez-la pour plus d’autonomie ou augmentez-la dans un environnement lumineux.",
          },
          datetime: {
            short: "Régl. 5",
            title: "Réglages 5/8 : date et heure",
            body: "Affiche la date et l’heure actuelles. Les rouleaux utilisent l’horloge synchronisée avec le navigateur dans la maquette.",
          },
          settings4: {
            short: "Régl. 7",
            title: "Réglages 7/8 : luminosité du fond",
            body: "Définissez l’intensité avec laquelle le fond apparaît derrière l’écran du rosaire.",
          },
          settings5: {
            short: "Régl. 8",
            title: "Réglages 8/8 : orientation",
            body: "Tournez l’orientation de l’écran pour l’adapter à la manière dont l’appareil est porté ou tenu.",
          },
          settings7: {
            short: "Infos appareil",
            title: "Informations appareil",
            body: "La dernière page affiche l’identifiant de l’appareil, les versions du firmware et de la langue, ainsi que le QR code SmartRosary.",
          },
        },
        wallpaper: {
          short: "Fond",
          title: "Changer le fond d’écran",
          body: "Balayez vers le bas sur l’écran du rosaire pour afficher le fond suivant.",
        },
        settings: {
          short: "Réglages",
          title: "Ouvrir les Réglages",
          body: "Balayez vers le haut sur l’écran du rosaire pour ouvrir les Réglages.",
          screenBody: "Sélectionnez un réglage",
        },
        deviceInfo: {
          short: "Infos appareil",
          title: "Informations sur l’appareil",
          body: "Affiche l’identifiant de l’appareil, les versions du firmware et de la langue, ainsi qu’un code QR vers le site SmartRosary.",
          qrLabel: "Code QR vers le site SmartRosary : https://drlechk.github.io/smartrosary/",
        },
        steps: [
          {
            short: "Mystère",
            title: "Sélectionner le Mystère",
            body: "Choisissez le numéro du mystère utilisé pour le rosaire.",
          },
          {
            short: "Mystères",
            title: "Sélectionner les Mystères",
            body: "Choisissez le groupe de mystères.",
          },
          {
            short: "Rosaire",
            title: "Rosaire – position de départ",
            body: "L’écran principal de prière et le point de départ de la navigation.",
          },
          {
            short: "Intention",
            title: "Afficher l’Intention",
            body: "Affiche l’intention de prière actuellement sélectionnée.",
          },
          {
            short: "Intentions",
            title: "Sélectionner les Intentions",
            body: "Choisissez une intention de prière disponible.",
          },
        ],
      },
    },
  });
})();
