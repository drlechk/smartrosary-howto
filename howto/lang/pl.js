(() => {
  window.SmartRosaryHowtoI18n.registerLanguage("pl", {
    common: {
      navigationLabel: "Nawigacja samouczka",
      progressLabel: "Postęp samouczka",
      language: "Język",
      previous: "Wstecz",
      next: "Dalej",
      stepCounter: "Krok {current} z {total}",
    },
    tutorials: {
      onoff: {
        rotation: {
          title: "Automatyczny obrót o 180°",
          body: "Włącz różaniec ponownie. Ustaw orientację na „Auto” i obróć urządzenie o 180°. Gdy zatrzymasz ruch, obraz obróci się tak, by można go było odczytać. Układ pionowy pozostaje pionowy, a poziomy pozostaje poziomy.",
        },
        documentTitle: "Smart Rosary: Włączanie i wyłączanie",
        panelTitle: "Włączanie i wyłączanie",
        panelBody: "Przechodź między krokami za pomocą przycisków Dalej i Wstecz. Karta wskazuje przycisk używany w danym kroku.",
        steps: [
          {
            title: "Naciśnij krótko jeden raz",
            body: "Naciśnij krótko przycisk urządzenia. SmartRosary zostanie włączony.",
            off: true,
            pressed: true,
          },
          {
            title: "Znak Maryi przy uruchamianiu",
            body: "Przez dwie sekundy na tle krajobrazu widać znak Maryi w złotym kręgu, napis Smart Rosary i wersję oprogramowania. Potem pojawia się wybrana tapeta modlitwy. Fabrycznie ustawiona jest Fatima.",
            booting: true,
          },
          {
            title: "Ekran różańca jest aktywny",
            body: "Ekran różańca jest aktywny i gotowy do użycia.",
            on: true,
          },
          {
            title: "Przytrzymaj 3 sekundy, aby wyłączyć",
            body: "Przytrzymaj przycisk urządzenia przez 3 sekundy, aby wyłączyć SmartRosary.",
            on: true,
            pressed: true,
          },
          {
            title: "SmartRosary jest wyłączony",
            body: "Ekran jest wyłączony. SmartRosary jest całkowicie wyłączony.",
            off: true,
          },
        ],
      },
      charging: {
        documentTitle: "Smart Rosary Howto: Ładowanie",
        panelTitle: "Ładowanie",
        panelBody: "Naładuj urządzenie za pomocą kabla USB-C. Włącza się ono automatycznie po podłączeniu.",
        steps: [
          {
            title: "Podłącz kabel ładowania",
            body: "Podłącz kabel USB-C z lewej strony urządzenia.",
            off: true,
            plugged: false,
          },
          {
            title: "Wskaźnik baterii pokazuje ładowanie",
            body: "Po podłączeniu kabla przez dwie sekundy widać ekran startowy. Następnie animacja baterii pokazuje ładowanie.",
            booting: true,
            plugged: true,
          },
          {
            title: "Ładowanie jest sygnalizowane na ikonie baterii",
            body: "Ikona baterii wyświetla animację ładowania po podłączeniu.",
            on: true,
            plugged: true,
            charging: true,
          },
          {
            title: "Odłączenie automatycznie wyłącza różaniec",
            body: "Po odłączeniu kabla urządzenie się wyłącza.",
            off: true,
            plugged: false,
          },
        ],
      },
      praying: {
        documentTitle: "Smart Rosary Howto: Modlitwa",
        panelTitle: "Modlitwa",
        panelBody: "Zacznij na ekranie Różańca, przesuń w prawo, aby wybrać tajemnicę, wróć przesunięciem i naciskaj przycisk perła po perle.",
        steps: [
          {
            title: "Zacznij na ekranie Różańca",
            body: "Ekran Różańca pokazuje perły, godzinę i baterię. Grupa tajemnic nie jest jeszcze wybrana.",
            view: "rosary",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Przesuń w prawo do Tajemnic",
            body: "Przesuń w prawo z ekranu Różańca, aby otworzyć rolkę Tajemnic. Aktualny wybór to -.",
            view: "mysteries",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Wybierz tajemnicę",
            body: "Wybierz grupę tajemnic, którą chcesz się modlić. Tajemnice radosne są tutaj wybrane jako przykład.",
            view: "mysteries",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Wróć przesunięciem do Różańca",
            body: "Wróć przesunięciem do Różańca. Tajemnice radosne są wybrane, ale żadna perła nie jest jeszcze aktywna.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Wybierz pierwszą czerwoną perłę",
            body: "Naciśnij przycisk urządzenia, aby wybrać pierwszą czerwoną perłę. To rozpoczyna przechodzenie przez perły.",
            view: "rosary",
            bead: 1,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Dojdź do pierwszej perły tajemnicy",
            body: "Naciskaj dalej do pierwszej czerwonej perły pierwszej tajemnicy radosnej. Ekran Różańca pokazuje tajemnice radosne, tytuł części I i przewijany tekst pierwszej tajemnicy.",
            view: "rosary",
            bead: 5,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Przejdź przez pierwszą tajemnicę",
            body: "Kontynuuj przez niebieskie perły pierwszej tajemnicy. Małe perły potwierdzają każdy krok krótką wibracją.",
            view: "rosary",
            bead: 10,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Zacznij drugą tajemnicę",
            body: "Przejdź do pierwszej czerwonej perły drugiej tajemnicy radosnej. Ekran Różańca zmienia się na część II i tekst drugiej tajemnicy.",
            view: "rosary",
            bead: 16,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Dojdź do ostatniej niebieskiej perły",
            body: "Przejdź przez całe tajemnice radosne do ostatniej niebieskiej perły piątej tajemnicy. Ekran Różańca pokazuje część V i przewijany tekst piątej tajemnicy.",
            view: "rosary",
            bead: 59,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Tajemnica zakończona",
            body: "Naciśnij jeszcze raz. Różaniec resetuje się po ostatniej dużej perle, dłuższa wibracja potwierdza koniec i tajemnice radosne są zakończone.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
            pressed: true,
          },
          {
            "title": "Koronka Pokoju",
            "body": "Wybierz Koronkę Pokoju na liście Tajemnice. Ma 22 paciorki: Wierzę w Boga oraz siedem grup po trzy modlitwy.",
            "view": "mysteries",
            "bead": 0,
            "mysterySet": 6,
            "pressed": false
          },
          {
            "title": "Wierzę w Boga",
            "body": "Wróć do ekranu modlitwy i naciśnij przycisk. Na pierwszym czerwonym paciorku odmów Wierzę w Boga.",
            "view": "rosary",
            "bead": 1,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Grupa I–VII",
            "body": "W każdej grupie odmów Ojcze nasz, Zdrowaś Maryjo i Chwała Ojcu. Grupy 1–3 są za zwycięstwo Maryi, a grupy 4–6 za pokonanie szatana.",
            "view": "rosary",
            "bead": 2,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Chwała Ojcu",
            "body": "Grupa 7 jest za triumf Niepokalanego Serca Maryi. Na paciorku 22 odmów Chwała Ojcu, a następnie „Królowo Pokoju, módl się za nami”.",
            "view": "rosary",
            "bead": 22,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Koronka Pokoju zakończona",
            "body": "Naciśnij jeszcze raz, aby zakończyć. Paciorki się resetują; Koronka Pokoju jest zapisywana osobno w statystykach i oznaczana bielą w historii.",
            "view": "rosary",
            "bead": 0,
            "mysterySet": 6,
            "pressed": true
          },
        ],
      },
      nav: {
        documentTitle: "Smart Rosary: Nawigacja",
        panelTitle: "Nawigacja",
        panelBody: "Dotknij urządzenia i przesuń palcem w stronę pozycji pokazanej na krzyżowej mapie nawigacji.",
        miniNavLabel: "Krzyżowa mapa nawigacji",
        optionalNote: "(opcjonalne, jeśli zainstalowano i włączono)",
        legendHint: "Legenda podlicza każdą część różańca osobno. Po każdych pięciu odmówionych dziesiątkach liczba rośnie o jeden. Każda kropka po prawej oznacza jedną dodatkową odmówioną dziesiątkę. Na przykład 1 z dwiema kropkami oznacza siedem dziesiątek. Po dziesięciu zobaczysz 2 bez kropek.",
        historyHint: "Przesuń w lewo, aby cofnąć się dalej w historię, a w prawo, aby wrócić do teraz. Okres można zmienić między dniem, tygodniem, miesiącem i rokiem.",
        historySwipeHint: "W lewo starsza historia, w prawo powrót do teraz.",
        touchHint: "Dotknij urządzenia i przesuń palcem w wybranym kierunku.",
        intentionPlaceholder: "W tym miejscu pojawiłaby się intencja, jeśli została skonfigurowana.",
        intentionSubtitle: "Czerwiec 2026",
        intentionItems: ["Maj 2026", "Czerwiec 2026", "Osobista"],
        points: {
          wallpaper: {
            short: "Tapeta",
            title: "Zmiana tapety",
            body: "Przesuń w dół z ekranu różańca. SmartRosary pozostaje na ekranie modlitwy i pokazuje następne zapisane tło.",
          },
          mystery: {
            short: "Tajemnica",
            title: "Wybór pojedynczej Tajemnicy",
            body: "Skrajny lewy ekran służy do wyboru numeru tajemnicy. Użyj go, gdy chcesz rozpocząć różaniec od konkretnej dziesiątki.",
          },
          mysteries: {
            short: "Tajemnice",
            title: "Wybór grupy Tajemnic",
            body: "Tutaj wybierasz grupę tajemnic, na przykład radosne, światła, bolesne lub chwalebne. Z tego miejsca gest w dół prowadzi do statystyk. Dostępna jest również Koronka Pokoju z 22 paciorkami.",
          },
          rosary: {
            short: "Różaniec",
            title: "Ekran różańca",
            body: "To główny ekran modlitwy. Stąd przejdziesz w lewo do tajemnic, w prawo do intencji, w dół do ustawień i w górę do zmiany tapety. Dostępna jest również Koronka Pokoju z 22 paciorkami.",
          },
          intentions: {
            short: "Intencja",
            title: "Podgląd aktualnej Intencji",
            body: "Jeśli intencje są skonfigurowane, pojawią się tutaj. Dzięki temu aktualnie wybrana intencja modlitewna jest widoczna bezpośrednio na urządzeniu.",
          },
          statsHistory: {
            short: "Historia",
            title: "Historia",
            body: "Ten kafelek wyświetla historię modlitw w wybranym okresie. Widok tygodnia zaczyna się w niedzielę, a zakres dat pokazuje włącznie ostatni dzień tygodnia. Biały kolor oznacza Koronkę Pokoju, osobno od Koronki do Miłosierdzia Bożego.",
          },
          intentionsList: {
            short: "Intencje",
            title: "Wybór Intencji",
            body: "Na tej liście przełączasz dostępne intencje modlitewne. Wybrana pozycja pojawia się potem na ekranie Intencji. W kolejnej wersji separator pokazuje liczbę intencji przed każdym powtórzeniem listy. Nie można go wybrać.",
          },
          statsDurations: {
            short: "Czasy",
            title: "Statystyki: czasy",
            body: "Ten kafelek pokazuje typowe średnie czasy, między innymi dla paciorka, dziesiątki, różańca i koronki.",
          },
          statsTotals: {
            short: "Sumy",
            title: "Statystyki: czas łączny",
            body: "Tutaj widzisz zsumowany czas modlitwy. Dzięki temu łatwo sprawdzić, ile czasu łącznie spędzono na modlitwie.",
          },
          statsSets: {
            short: "Grupy",
            title: "Statystyki: grupy Tajemnic",
            body: "Wykres pokazuje, jak często modlono się poszczególnymi grupami tajemnic, aby szybko zobaczyć rozkład praktyki modlitewnej. Biały kolor oznacza Koronkę Pokoju, osobno od Koronki do Miłosierdzia Bożego.",
          },
          statsParts: {
            short: "Części",
            title: "Statystyki: części I-V",
            body: "Słupki pokazują, jak części I do V rozkładają się w obrębie grup tajemnic.",
          },
          settings1: {
            short: "Ustaw. 1",
            title: "Ustawienia 1/8: sposób startu",
            body: "Wybierz, czy różaniec ma zaczynać się od wybranej tajemnicy, czy od ostatnio zapisanego stanu.",
          },
          settings2: {
            short: "Ustaw. 2",
            title: "Ustawienia 2/8: haptyka",
            body: "Włącz lub wyłącz informację haptyczną. Krótka wibracja potwierdza interakcje z urządzeniem.",
          },
          settings6: {
            short: "Ustaw. 3",
            title: "Ustawienia 3/8: automatyczne wyłączenie",
            body: "Od wersji 1.80 domyślne ustawienie to „Nigdy”. Możesz wybrać 1, 3, 5 lub 10 minut bezczynności. Aktualizacja zachowuje zapisany czas.",
          },
          settingsUsb: {
            short: "USB",
            title: "Ustawienia 4/8 · Wyłącz po odłączeniu kabla USB",
            body: "Domyślnie różaniec wyłącza się po odłączeniu kabla USB. Aby nadal korzystać z baterii, wyłącz tę opcję na stronie za ustawieniem czasu bezczynności lub w ustawieniach panelu. Różaniec zapamięta wybór. Czas bezczynności działa niezależnie.",
          },
          settings3: {
            short: "Ustaw. 6",
            title: "Ustawienia 6/8: jasność ekranu",
            body: "Dostosuj jasność wyświetlacza. Zmniejsz ją dla dłuższej pracy lub zwiększ w jasnym otoczeniu.",
          },
          datetime: {
            short: "Ustaw. 5",
            title: "Ustawienia 5/8: data i czas",
            body: "Sprawdź bieżącą datę i godzinę. Rolki pokazują zegar zsynchronizowany z przeglądarką w makiecie.",
          },
          settings4: {
            short: "Ustaw. 7",
            title: "Ustawienia 7/8: jasność tapety",
            body: "Ustaw, jak mocno tapeta ma być widoczna za ekranem różańca.",
          },
          settings5: {
            short: "Ustaw. 8",
            title: "Ustawienia 8/8: orientacja",
            body: "Obróć orientację ekranu, aby wyświetlacz pasował do sposobu noszenia lub trzymania urządzenia.",
          },
          settings7: {
            short: "Info urządzenia",
            title: "Informacje o urządzeniu",
            body: "Ostatnia strona ustawień pokazuje identyfikator urządzenia, wersje firmware i języka oraz kod QR strony SmartRosary.",
          },
        },
        wallpaper: {
          short: "Tapeta",
          title: "Zmiana tapety",
          body: "Przesuń palcem w dół na ekranie różańca, aby wyświetlić następną tapetę.",
        },
        settings: {
          short: "Ustawienia",
          title: "Otwieranie Ustawień",
          body: "Przesuń palcem w górę na ekranie różańca, aby otworzyć Ustawienia.",
          screenBody: "Wybierz ustawienie",
        },
        deviceInfo: {
          short: "Info urządzenia",
          title: "Informacje o urządzeniu",
          body: "Wyświetla identyfikator urządzenia, wersję firmware i języka oraz kod QR prowadzący do strony SmartRosary.",
          qrLabel: "Kod QR prowadzący do strony SmartRosary: https://drlechk.github.io/smartrosary/",
        },
        steps: [
          {
            short: "Tajemnica",
            title: "Wybór Tajemnicy",
            body: "Wybierz numer tajemnicy używanej w różańcu.",
          },
          {
            short: "Tajemnice",
            title: "Wybór Tajemnic",
            body: "Wybierz grupę tajemnic.",
          },
          {
            short: "Różaniec",
            title: "Różaniec – pozycja początkowa",
            body: "Główny ekran modlitwy i punkt początkowy nawigacji.",
          },
          {
            short: "Intencja",
            title: "Wyświetlanie Intencji",
            body: "Wyświetla aktualnie wybraną intencję modlitewną.",
          },
          {
            short: "Intencje",
            title: "Wybór Intencji",
            body: "Wybierz dostępną intencję modlitewną.",
          },
        ],
      },
    },
  });
})();
