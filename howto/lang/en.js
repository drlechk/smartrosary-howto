(() => {
  window.SmartRosaryHowtoI18n.registerLanguage("en", {
    common: {
      navigationLabel: "Tutorial navigation",
      progressLabel: "Tutorial progress",
      language: "Language",
      previous: "Back",
      next: "Next",
      stepCounter: "Step {current} of {total}",
    },
    tutorials: {
      onoff: {
        rotation: {
          title: "Automatic 180° rotation",
          body: "Switch the rosary back on. Set the orientation to “Auto” and turn the device 180°. When you hold it still, the display flips upright. Portrait stays portrait and landscape stays landscape.",
        },
        documentTitle: "Smart Rosary Howto: Power on and off",
        panelTitle: "Power on and off",
        panelBody: "Move through each step with Next or Back. The card points to the button the user should press in this flow.",
        steps: [
          {
            title: "Press once briefly",
            body: "Press the device button once briefly. SmartRosary powers on.",
            off: true,
            pressed: true,
          },
          {
            title: "Marian logo at startup",
            body: "For two seconds the landscape shows the Marian logo in a gold ring, Smart Rosary and the firmware version. Your prayer background then appears. The factory default is Fátima.",
            booting: true,
          },
          {
            title: "Rosary screen is active",
            body: "The Rosary screen is active and ready to use.",
            on: true,
          },
          {
            title: "Press for 3 seconds to power off",
            body: "Hold the device button for 3 seconds to power off SmartRosary.",
            on: true,
            pressed: true,
          },
          {
            title: "SmartRosary is powered off",
            body: "The screen is off. SmartRosary is completely powered off.",
            off: true,
          },
        ],
      },
      charging: {
        documentTitle: "Smart Rosary Howto: Charging",
        panelTitle: "Charging",
        panelBody: "Charge the device using a USB-C cable. It turns on automatically when plugged in.",
        steps: [
          {
            title: "Put in charging cable",
            body: "Plug the USB-C cable into the left side of the device.",
            off: true,
            plugged: false,
          },
          {
            title: "Battery indicator shows charging",
            body: "When you connect the cable, the start screen appears for two seconds. The animated battery then shows charging.",
            booting: true,
            plugged: true,
          },
          {
            title: "Charging is indicated on battery icon",
            body: "The battery icon shows a charging animation while plugged in.",
            on: true,
            plugged: true,
            charging: true,
          },
          {
            title: "Unplug shuts down rosary automatically",
            body: "When you unplug the cable, the device turns off.",
            off: true,
            plugged: false,
          },
        ],
      },
      praying: {
        documentTitle: "Smart Rosary Howto: Praying",
        panelTitle: "Praying",
        panelBody: "Start from the Rosary screen, swipe right to choose a mystery, swipe back, then press the device button to advance bead by bead.",
        steps: [
          {
            title: "Start on the Rosary screen",
            body: "The Rosary screen shows the beads, time, and battery. No mystery group is selected yet.",
            view: "rosary",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Swipe right to Mysteries",
            body: "Swipe right from the Rosary screen to open the Mysteries roller. The current selection is -.",
            view: "mysteries",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Select a mystery",
            body: "Select the mystery group you want to pray. Joyful Mysteries is selected here as an example.",
            view: "mysteries",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Swipe back to Rosary",
            body: "Swipe back to Rosary. Joyful Mysteries is selected, but no bead is active yet.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Press for the first red bead",
            body: "Press the device button to select the first red bead. This starts the bead progression.",
            view: "rosary",
            bead: 1,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Reach the first mystery bead",
            body: "Continue pressing to the first red bead of the first Joyful mystery. The Rosary screen shows Joyful Mysteries, the part title I, and the scrolling first mystery text.",
            view: "rosary",
            bead: 5,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Move through the first mystery",
            body: "Continue with the blue beads of the first mystery. Small beads confirm each advance with a short vibration.",
            view: "rosary",
            bead: 10,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Start the second mystery",
            body: "Advance to the first red bead of the second Joyful mystery. The Rosary screen changes to part II and the second mystery text.",
            view: "rosary",
            bead: 16,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Reach the last blue bead",
            body: "Continue through the whole Joyful mystery to the last blue bead of the fifth mystery. The Rosary screen shows part V and the scrolling fifth mystery text.",
            view: "rosary",
            bead: 59,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Mystery complete",
            body: "Press once more. The rosary resets after the final big bead, the longer vibration confirms the end, and the Joyful mystery is complete.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
            pressed: true,
          },
          {
            "title": "Chaplet of Peace",
            "body": "Select Chaplet of Peace in the Mysteries list. It uses 22 beads: the Creed and seven groups of three prayers.",
            "view": "mysteries",
            "bead": 0,
            "mysterySet": 6,
            "pressed": false
          },
          {
            "title": "Creed",
            "body": "Return to the prayer screen and press the button. Pray the Creed on the first red bead.",
            "view": "rosary",
            "bead": 1,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Group I–VII",
            "body": "In each group, pray Our Father, Hail Mary, and Glory Be. Groups 1–3 are for the victory of Mary; groups 4–6 are for the defeat of Satan.",
            "view": "rosary",
            "bead": 2,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Glory Be",
            "body": "Group 7 is for the triumph of the Immaculate Heart of Mary. On bead 22, pray Glory Be, then “Queen of Peace, pray for us.”",
            "view": "rosary",
            "bead": 22,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Chaplet of Peace complete",
            "body": "Press once more to finish. The beads reset; Chaplet of Peace is recorded separately in statistics and shown in white in history.",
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
        panelBody: "Touch the device and swipe toward a position shown in the cross-shaped navigation map.",
        miniNavLabel: "Cross-shaped navigation map",
        optionalNote: "(optional if installed and enabled)",
        legendHint: "The legend counts each set of mysteries separately. Every five completed decades add one to the number. Each small dot to its right stands for one more completed decade. For example, 1 with two dots means seven decades. At ten, you see 2 with no dots.",
        historyHint: "Swipe left to go farther into the past, right to return toward now. Change the period between day, week, month, and year.",
        historySwipeHint: "Swipe left for older history, right toward now.",
        touchHint: "Touch the device and swipe in the desired direction.",
        intentionPlaceholder: "The intention would appear in this place if configured.",
        intentionSubtitle: "June 2026",
        intentionItems: ["May 2026", "June 2026", "Personal"],
        points: {
          wallpaper: {
            short: "Wallpaper",
            title: "Change wallpaper",
            body: "Swipe down from the Rosary screen. SmartRosary stays on the prayer screen and fades in the next saved background image.",
          },
          mystery: {
            short: "Mystery",
            title: "Select a single Mystery",
            body: "The far-left screen selects the mystery number. Use it when you want to start the rosary at a specific decade instead of the beginning.",
          },
          mysteries: {
            short: "Mysteries",
            title: "Select a Mystery group",
            body: "Choose the mystery group here, such as Joyful, Luminous, Sorrowful, or Glorious. From this point, swiping down opens the statistics branch. Chaplet of Peace is also available, with 22 beads.",
          },
          rosary: {
            short: "Rosary",
            title: "Rosary screen",
            body: "This is the central prayer screen. From here you can reach Mysteries on the left, Intentions on the right, Settings below, and the wallpaper action above. Chaplet of Peace is also available, with 22 beads.",
          },
          intentions: {
            short: "Intention",
            title: "View current Intention",
            body: "If intentions are configured, they appear here. This lets you see the currently selected prayer intention directly on the device.",
          },
          statsHistory: {
            short: "History",
            title: "History",
            body: "This tile displays your prayer history for the selected time period. Week history starts on Sunday and the date range shows the inclusive last day of the week. White marks Chaplet of Peace, separately from Divine Mercy chaplets.",
          },
          intentionsList: {
            short: "Intentions",
            title: "Choose an Intention",
            body: "Use this list to switch between available prayer intentions. The selected item is then shown on the Intention screen. In the next firmware the divider shows the number of intentions each time the list repeats. You can scroll past it.",
          },
          statsDurations: {
            short: "Times",
            title: "Statistics: durations",
            body: "This statistics tile shows typical average times, including bead, decade, rosary, and chaplet durations.",
          },
          statsTotals: {
            short: "Totals",
            title: "Statistics: total time",
            body: "This tile shows accumulated prayer time. It helps you see how much time has been spent in prayer overall.",
          },
          statsSets: {
            short: "Groups",
            title: "Statistics: Mystery groups",
            body: "The chart shows how often each mystery group has been prayed, making the distribution of your prayer practice easy to scan. White marks Chaplet of Peace, separately from Divine Mercy chaplets.",
          },
          statsParts: {
            short: "Parts",
            title: "Statistics: parts I-V",
            body: "The bars show how the prayed parts I to V are distributed within the mystery groups.",
          },
          settings1: {
            short: "Settings 1",
            title: "Settings 1/8: start behavior",
            body: "Choose whether the rosary starts with the selected mystery or resumes from the last saved state.",
          },
          settings2: {
            short: "Settings 2",
            title: "Settings 2/8: haptics",
            body: "Enable or disable haptic feedback. It confirms interactions with a short vibration.",
          },
          settings6: {
            short: "Settings 3",
            title: "Settings 3/8: auto shutdown",
            body: "From firmware 1.80 the idle timer defaults to Never. Choose 1, 3, 5 or 10 minutes to enable it. An update keeps a saved timer.",
          },
          settingsUsb: {
            short: "USB",
            title: "Settings 4/8 · Power off when USB is unplugged",
            body: "By default the rosary switches off when you unplug USB. To continue on battery, turn this option off on the page after the shutdown timer or in Dashboard settings. The choice is saved. The inactivity timer still applies.",
          },
          settings3: {
            short: "Settings 6",
            title: "Settings 6/8: screen brightness",
            body: "Adjust the display brightness. Lower it for longer runtime or raise it for brighter surroundings.",
          },
          datetime: {
            short: "Settings 5",
            title: "Settings 5/8: date and time",
            body: "View the current date and time. The rollers show the browser-synced clock used by the mockup.",
          },
          settings4: {
            short: "Settings 7",
            title: "Settings 7/8: wallpaper brightness",
            body: "Set how strongly the wallpaper is visible behind the Rosary screen.",
          },
          settings5: {
            short: "Settings 8",
            title: "Settings 8/8: orientation",
            body: "Rotate the display orientation so the screen matches how the device is worn or held.",
          },
          settings7: {
            short: "Device Info",
            title: "Device Info",
            body: "The last settings page shows the device ID, firmware and language versions, and the QR code for the SmartRosary website.",
          },
        },
        wallpaper: {
          short: "Wallpaper",
          title: "Change wallpaper",
          body: "Swipe down on the Rosary screen to show the next wallpaper.",
        },
        settings: {
          short: "Settings",
          title: "Open Settings",
          body: "Swipe up on the Rosary screen to open Settings.",
          screenBody: "Select a setting",
        },
        deviceInfo: {
          short: "Device Info",
          title: "Device Info",
          body: "Shows the device ID, firmware and language versions, and a QR code linking to the SmartRosary website.",
          qrLabel: "QR code linking to the SmartRosary website: https://drlechk.github.io/smartrosary/",
        },
        steps: [
          {
            short: "Mystery",
            title: "Select Mystery",
            body: "Choose the mystery number used for the rosary.",
          },
          {
            short: "Mysteries",
            title: "Select Mysteries",
            body: "Choose the group of mysteries.",
          },
          {
            short: "Rosary",
            title: "Rosary – starting position",
            body: "The central prayer screen and starting point for navigation.",
          },
          {
            short: "Intention",
            title: "View Intention",
            body: "Shows the currently selected prayer intention.",
          },
          {
            short: "Intentions",
            title: "Select Intentions",
            body: "Choose an available prayer intention.",
          },
        ],
      },
    },
  });
})();
