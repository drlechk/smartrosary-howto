(() => {
  window.SmartRosaryHowtoI18n.registerLanguage("es", {
    common: {
      navigationLabel: "Navegación del tutorial",
      progressLabel: "Progreso del tutorial",
      language: "Idioma",
      previous: "Anterior",
      next: "Siguiente",
      stepCounter: "Paso {current} de {total}",
    },
    tutorials: {
      onoff: {
        rotation: {
          title: "Giro automático de 180°",
          body: "Vuelve a encender el rosario. Selecciona la orientación «Auto» y gira el dispositivo 180°. Al dejar de moverlo, la imagen se endereza. Se mantiene el formato vertical u horizontal.",
        },
        documentTitle: "Smart Rosary: Encender y apagar",
        panelTitle: "Encender y apagar",
        panelBody: "Recorre los pasos con Siguiente o Anterior. La tarjeta señala el botón que se utiliza en cada paso.",
        steps: [
          {
            title: "Pulsar brevemente una vez",
            body: "Pulsa brevemente una vez el botón del dispositivo. SmartRosary se encenderá.",
            off: true,
            pressed: true,
          },
          {
            title: "El emblema de María",
            body: "Durante dos segundos verás sobre un paisaje el símbolo de María en un círculo dorado, el nombre Smart Rosary y la versión del firmware. Luego se muestra el fondo de oración elegido. El de fábrica es Fátima.",
            booting: true,
          },
          {
            title: "La pantalla del rosario está activa",
            body: "La pantalla del rosario está activa y lista para usarse.",
            on: true,
          },
          {
            title: "Mantener pulsado 3 segundos para apagar",
            body: "Mantén pulsado el botón del dispositivo durante 3 segundos para apagar SmartRosary.",
            on: true,
            pressed: true,
          },
          {
            title: "SmartRosary está apagado",
            body: "La pantalla está apagada. SmartRosary está completamente apagado.",
            off: true,
          },
        ],
      },
      charging: {
        documentTitle: "Smart Rosary Howto: Carga",
        panelTitle: "Carga",
        panelBody: "Cargue el dispositivo utilizando un cable USB-C. Se enciende automáticamente cuando se conecta.",
        steps: [
          {
            title: "Conectar cable de carga",
            body: "Conecte el cable USB-C en el lado izquierdo del dispositivo.",
            off: true,
            plugged: false,
          },
          {
            title: "El indicador de batería muestra la carga",
            body: "Al conectar el cable aparece la pantalla de inicio durante dos segundos. Después, el icono animado de la batería indica la carga.",
            booting: true,
            plugged: true,
          },
          {
            title: "La carga se indica en el icono de la batería",
            body: "El icono de la batería muestra una animación de carga mientras está conectado.",
            on: true,
            plugged: true,
            charging: true,
          },
          {
            title: "Desconectar apaga el rosario automáticamente",
            body: "Al desconectar el cable, el dispositivo se apaga.",
            off: true,
            plugged: false,
          },
        ],
      },
      praying: {
        documentTitle: "Smart Rosary Howto: Oración",
        panelTitle: "Oración",
        panelBody: "Empieza en la pantalla del Rosario, desliza a la derecha para elegir un misterio, vuelve deslizando y pulsa el botón cuenta a cuenta.",
        steps: [
          {
            title: "Empezar en la pantalla del Rosario",
            body: "La pantalla del Rosario muestra las cuentas, la hora y la batería. Todavía no hay ningún grupo de misterios seleccionado.",
            view: "rosary",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Deslizar a la derecha a Misterios",
            body: "Desliza a la derecha desde la pantalla del Rosario para abrir el rodillo de Misterios. La selección actual es -.",
            view: "mysteries",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Seleccionar un misterio",
            body: "Elige el grupo de misterios que quieres rezar. Aquí se seleccionan los misterios gozosos como ejemplo.",
            view: "mysteries",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Volver deslizando al Rosario",
            body: "Vuelve deslizando al Rosario. Los misterios gozosos están seleccionados, pero todavía no hay ninguna cuenta activa.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Seleccionar la primera cuenta roja",
            body: "Pulsa el botón del dispositivo para seleccionar la primera cuenta roja. Así empieza el avance por las cuentas.",
            view: "rosary",
            bead: 1,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Llegar a la primera cuenta del misterio",
            body: "Sigue pulsando hasta la primera cuenta roja del primer misterio gozoso. La pantalla del Rosario muestra los misterios gozosos, el título de parte I y el texto desplazado del primer misterio.",
            view: "rosary",
            bead: 5,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Avanzar por el primer misterio",
            body: "Continúa con las cuentas azules del primer misterio. Las cuentas pequeñas confirman cada avance con una vibración breve.",
            view: "rosary",
            bead: 10,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Comenzar el segundo misterio",
            body: "Avanza hasta la primera cuenta roja del segundo misterio gozoso. La pantalla del Rosario cambia a la parte II y al texto del segundo misterio.",
            view: "rosary",
            bead: 16,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Llegar a la última cuenta azul",
            body: "Avanza por todos los misterios gozosos hasta la última cuenta azul del quinto misterio. La pantalla del Rosario muestra la parte V y el texto desplazado del quinto misterio.",
            view: "rosary",
            bead: 59,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Misterio completo",
            body: "Pulsa una vez más. El rosario se reinicia después de la última cuenta grande, la vibración más larga confirma el final y el misterio gozoso queda completo.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
            pressed: true,
          },
          {
            "title": "Coronilla de la Paz",
            "body": "Selecciona la Coronilla de la Paz en la lista de Misterios. Tiene 22 cuentas: el Credo y siete grupos de tres oraciones.",
            "view": "mysteries",
            "bead": 0,
            "mysterySet": 6,
            "pressed": false
          },
          {
            "title": "Credo",
            "body": "Vuelve a la pantalla de oración y pulsa el botón. Reza el Credo en la primera cuenta roja.",
            "view": "rosary",
            "bead": 1,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Grupo I–VII",
            "body": "En cada grupo, reza el Padrenuestro, el Avemaría y el Gloria. Los grupos 1–3 son por la victoria de María; los grupos 4–6, por la derrota de Satanás.",
            "view": "rosary",
            "bead": 2,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Gloria",
            "body": "El grupo 7 es por el triunfo del Inmaculado Corazón de María. En la cuenta 22, reza el Gloria y después «Reina de la Paz, ruega por nosotros».",
            "view": "rosary",
            "bead": 22,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Coronilla de la Paz completada",
            "body": "Pulsa una vez más para terminar. Las cuentas se reinician; la Coronilla de la Paz se registra por separado en las estadísticas y aparece en blanco en el historial.",
            "view": "rosary",
            "bead": 0,
            "mysterySet": 6,
            "pressed": true
          },
        ],
      },
      nav: {
        documentTitle: "Smart Rosary: Navegación",
        panelTitle: "Navegación",
        panelBody: "Toca el dispositivo y desliza hacia una posición mostrada en el mapa de navegación con forma de cruz.",
        miniNavLabel: "Mapa de navegación con forma de cruz",
        optionalNote: "(opcional si está instalado y activado)",
        legendHint: "La leyenda cuenta cada grupo de misterios por separado. Cada cinco decenas completas, el número aumenta en uno. Cada punto a la derecha indica una decena completa más. Por ejemplo, un 1 con dos puntos significa siete decenas. Al completar diez, verás un 2 sin puntos.",
        historyHint: "Desliza a la izquierda para ir más al pasado y a la derecha para volver hacia ahora. Cambia el período entre día, semana, mes y año.",
        historySwipeHint: "Izquierda para historial anterior, derecha hacia ahora.",
        touchHint: "Toca el dispositivo y desliza en la dirección deseada.",
        intentionPlaceholder: "La intención aparecería en este lugar si estuviera configurada.",
        intentionSubtitle: "Junio 2026",
        intentionItems: ["Mayo 2026", "Junio 2026", "Personal"],
        points: {
          wallpaper: {
            short: "Fondo",
            title: "Cambiar el fondo de pantalla",
            body: "Desliza hacia abajo desde la pantalla del rosario. SmartRosary permanece en la pantalla de oración y muestra el siguiente fondo guardado.",
          },
          mystery: {
            short: "Misterio",
            title: "Seleccionar un Misterio",
            body: "La pantalla del extremo izquierdo permite elegir el número del misterio. Úsala cuando quieras empezar el rosario en una decena concreta.",
          },
          mysteries: {
            short: "Misterios",
            title: "Seleccionar un grupo de Misterios",
            body: "Aquí eliges el grupo de misterios, por ejemplo gozosos, luminosos, dolorosos o gloriosos. Desde este punto, deslizar hacia abajo abre las estadísticas. También está disponible la Coronilla de la Paz, con 22 cuentas.",
          },
          rosary: {
            short: "Rosario",
            title: "Pantalla del rosario",
            body: "Esta es la pantalla central de oración. Desde aquí accedes a Misterios a la izquierda, Intenciones a la derecha, Ajustes abajo y al fondo arriba. También está disponible la Coronilla de la Paz, con 22 cuentas.",
          },
          intentions: {
            short: "Intención",
            title: "Ver la Intención actual",
            body: "Si hay intenciones configuradas, aparecen aquí. Así puedes ver la intención de oración seleccionada directamente en el dispositivo.",
          },
          statsHistory: {
            short: "Historial",
            title: "Historial",
            body: "Este mosaico muestra tu historial de oraciones para el período seleccionado. La vista semanal empieza el domingo y el rango de fechas muestra el último día incluido de la semana. El blanco identifica la Coronilla de la Paz, separada de la Coronilla de la Divina Misericordia.",
          },
          intentionsList: {
            short: "Intenciones",
            title: "Elegir una Intención",
            body: "Esta lista permite cambiar entre las intenciones de oración disponibles. La selección se muestra después en la pantalla de Intención. En el próximo firmware, un separador indica el número de intenciones en cada vuelta. No se puede seleccionar.",
          },
          statsDurations: {
            short: "Tiempos",
            title: "Estadísticas: tiempos",
            body: "Este panel muestra tiempos medios típicos, como duración por cuenta, decena, rosario y coronilla.",
          },
          statsTotals: {
            short: "Totales",
            title: "Estadísticas: tiempo total",
            body: "Aquí ves el tiempo de oración acumulado. Ayuda a entender cuánto tiempo se ha dedicado a la oración en total.",
          },
          statsSets: {
            short: "Grupos",
            title: "Estadísticas: grupos de Misterios",
            body: "El gráfico muestra cuántas veces se ha rezado cada grupo de misterios, para ver rápidamente la distribución de la práctica. El blanco identifica la Coronilla de la Paz, separada de la Coronilla de la Divina Misericordia.",
          },
          statsParts: {
            short: "Partes",
            title: "Estadísticas: partes I-V",
            body: "Las barras muestran cómo se distribuyen las partes I a V dentro de los grupos de misterios.",
          },
          settings1: {
            short: "Ajustes 1",
            title: "Ajustes 1/8: comportamiento inicial",
            body: "Elige si el rosario empieza con el misterio seleccionado o continúa desde el último estado guardado.",
          },
          settings2: {
            short: "Ajustes 2",
            title: "Ajustes 2/8: háptica",
            body: "Activa o desactiva la respuesta háptica. Una vibración breve confirma las interacciones.",
          },
          settings6: {
            short: "Ajustes 3",
            title: "Ajustes 3/8: apagado automático",
            body: "Desde la versión 1.80, el apagado automático viene configurado en «Nunca». Puedes elegir 1, 3, 5 o 10 minutos. Las actualizaciones conservan el tiempo guardado.",
          },
          settingsUsb: {
            short: "USB",
            title: "Ajustes 4/8 · Apagar al desconectar el USB",
            body: "Por defecto, el rosario se apaga al desconectar el cable USB. Para seguir con la batería, desactiva esta opción en la página siguiente al temporizador de apagado o en los ajustes del panel. La elección se guarda. El temporizador sigue funcionando por separado.",
          },
          settings3: {
            short: "Ajustes 6",
            title: "Ajustes 6/8: brillo de pantalla",
            body: "Ajusta el brillo de la pantalla. Bájalo para más autonomía o súbelo en entornos luminosos.",
          },
          datetime: {
            short: "Ajustes 5",
            title: "Ajustes 5/8: fecha y hora",
            body: "Muestra la fecha y hora actuales. Los selectores usan el reloj sincronizado con el navegador en la maqueta.",
          },
          settings4: {
            short: "Ajustes 7",
            title: "Ajustes 7/8: brillo del fondo",
            body: "Define con qué intensidad se ve el fondo detrás de la pantalla del rosario.",
          },
          settings5: {
            short: "Ajustes 8",
            title: "Ajustes 8/8: orientación",
            body: "Gira la orientación de la pantalla para adaptarla a cómo llevas o sujetas el dispositivo.",
          },
          settings7: {
            short: "Info del dispositivo",
            title: "Información del dispositivo",
            body: "La última página de ajustes muestra el ID del dispositivo, las versiones de firmware e idioma y el código QR de SmartRosary.",
          },
        },
        wallpaper: {
          short: "Fondo",
          title: "Cambiar el fondo de pantalla",
          body: "Desliza hacia abajo en la pantalla del rosario para mostrar el siguiente fondo.",
        },
        settings: {
          short: "Ajustes",
          title: "Abrir Ajustes",
          body: "Desliza hacia arriba en la pantalla del rosario para abrir Ajustes.",
          screenBody: "Selecciona un ajuste",
        },
        deviceInfo: {
          short: "Info del dispositivo",
          title: "Información del dispositivo",
          body: "Muestra el identificador del dispositivo, las versiones de firmware e idioma y un código QR que enlaza con la web de SmartRosary.",
          qrLabel: "Código QR que enlaza con la web de SmartRosary: https://drlechk.github.io/smartrosary/",
        },
        steps: [
          {
            short: "Misterio",
            title: "Seleccionar Misterio",
            body: "Elige el número del misterio utilizado en el rosario.",
          },
          {
            short: "Misterios",
            title: "Seleccionar Misterios",
            body: "Elige el grupo de misterios.",
          },
          {
            short: "Rosario",
            title: "Rosario – posición inicial",
            body: "La pantalla principal de oración y el punto de inicio de la navegación.",
          },
          {
            short: "Intención",
            title: "Ver Intención",
            body: "Muestra la intención de oración seleccionada actualmente.",
          },
          {
            short: "Intenciones",
            title: "Seleccionar Intenciones",
            body: "Elige una intención de oración disponible.",
          },
        ],
      },
    },
  });
})();
