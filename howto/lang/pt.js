(() => {
  window.SmartRosaryHowtoI18n.registerLanguage("pt", {
    common: {
      navigationLabel: "Navegação do tutorial",
      progressLabel: "Progresso do tutorial",
      language: "Idioma",
      previous: "Anterior",
      next: "Seguinte",
      stepCounter: "Passo {current} de {total}",
    },
    tutorials: {
      onoff: {
        rotation: {
          title: "Rotação automática de 180°",
          body: "Volta a ligar o rosário. Escolhe a orientação «Auto» e roda o dispositivo 180°. Assim que o mantiveres imóvel, a imagem volta à posição correta. O formato vertical ou horizontal mantém-se.",
        },
        documentTitle: "Smart Rosary: Ligar e desligar",
        panelTitle: "Ligar e desligar",
        panelBody: "Percorra os passos com Seguinte ou Anterior. O cartão indica o botão utilizado em cada passo.",
        steps: [
          {
            title: "Premir brevemente uma vez",
            body: "Prima brevemente uma vez o botão do dispositivo. O SmartRosary liga-se.",
            off: true,
            pressed: true,
          },
          {
            title: "Símbolo de Maria ao ligar",
            body: "Durante dois segundos, uma paisagem serve de fundo ao símbolo de Maria num círculo dourado, ao nome Smart Rosary e à versão do firmware. Segue-se o fundo de oração escolhido. De fábrica, é Fátima.",
            booting: true,
          },
          {
            title: "O ecrã do rosário está ativo",
            body: "O ecrã do rosário está ativo e pronto a utilizar.",
            on: true,
          },
          {
            title: "Manter premido durante 3 segundos para desligar",
            body: "Mantenha o botão do dispositivo premido durante 3 segundos para desligar o SmartRosary.",
            on: true,
            pressed: true,
          },
          {
            title: "O SmartRosary está desligado",
            body: "O ecrã está desligado. O SmartRosary está completamente desligado.",
            off: true,
          },
        ],
      },
      charging: {
        documentTitle: "Smart Rosary Howto: Carregamento",
        panelTitle: "Carregamento",
        panelBody: "Carregue o dispositivo usando um cabo USB-C. Liga automaticamente quando conectado.",
        steps: [
          {
            title: "Ligar o cabo de carregamento",
            body: "Ligue o cabo USB-C no lado esquerdo do dispositivo.",
            off: true,
            plugged: false,
          },
          {
            title: "O indicador da bateria mostra o carregamento",
            body: "Ao ligar o cabo, o ecrã inicial aparece durante dois segundos. Depois, o ícone animado da bateria indica o carregamento.",
            booting: true,
            plugged: true,
          },
          {
            title: "O carregamento é indicado no ícone da bateria",
            body: "O ícone da bateria mostra uma animação de carregamento enquanto está ligado.",
            on: true,
            plugged: true,
            charging: true,
          },
          {
            title: "Desligar o cabo desliga o rosário automaticamente",
            body: "Quando desliga o cabo, o dispositivo desliga-se.",
            off: true,
            plugged: false,
          },
        ],
      },
      praying: {
        documentTitle: "Smart Rosary Howto: Rezar",
        panelTitle: "Rezar",
        panelBody: "Comece no ecrã do Rosário, deslize para a direita para escolher um mistério, volte com um deslize e prima o botão conta a conta.",
        steps: [
          {
            title: "Começar no ecrã do Rosário",
            body: "O ecrã do Rosário mostra as contas, a hora e a bateria. Ainda não há grupo de mistérios selecionado.",
            view: "rosary",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Deslizar para a direita até Mistérios",
            body: "Deslize para a direita a partir do ecrã do Rosário para abrir o rolo de Mistérios. A seleção atual é -.",
            view: "mysteries",
            bead: 0,
            mysterySet: 0,
          },
          {
            title: "Escolher um mistério",
            body: "Escolha o grupo de mistérios que quer rezar. Os mistérios gozosos ficam selecionados aqui como exemplo.",
            view: "mysteries",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Voltar ao Rosário",
            body: "Volte ao Rosário com um deslize. Os mistérios gozosos estão selecionados, mas ainda não há conta ativa.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
          },
          {
            title: "Selecionar a primeira conta vermelha",
            body: "Prima o botão do dispositivo para selecionar a primeira conta vermelha. Isto inicia o avanço das contas.",
            view: "rosary",
            bead: 1,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Chegar à primeira conta do mistério",
            body: "Continue a premir até à primeira conta vermelha do primeiro mistério gozoso. O ecrã do Rosário mostra os mistérios gozosos, o título da parte I e o texto deslocado do primeiro mistério.",
            view: "rosary",
            bead: 5,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Avançar pelo primeiro mistério",
            body: "Continue pelas contas azuis do primeiro mistério. As contas pequenas confirmam cada avanço com uma vibração curta.",
            view: "rosary",
            bead: 10,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Começar o segundo mistério",
            body: "Avance até à primeira conta vermelha do segundo mistério gozoso. O ecrã do Rosário muda para a parte II e para o texto do segundo mistério.",
            view: "rosary",
            bead: 16,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Chegar à última conta azul",
            body: "Avance por todos os mistérios gozosos até à última conta azul do quinto mistério. O ecrã do Rosário mostra a parte V e o texto deslocado do quinto mistério.",
            view: "rosary",
            bead: 59,
            mysterySet: 1,
            pressed: true,
          },
          {
            title: "Mistério concluído",
            body: "Prima mais uma vez. O rosário reinicia após a última conta grande, a vibração mais longa confirma o fim e o mistério gozoso fica concluído.",
            view: "rosary",
            bead: 0,
            mysterySet: 1,
            pressed: true,
          },
          {
            "title": "Terço da Paz",
            "body": "Selecione o Terço da Paz na lista de Mistérios. Tem 22 contas: o Credo e sete grupos de três orações.",
            "view": "mysteries",
            "bead": 0,
            "mysterySet": 6,
            "pressed": false
          },
          {
            "title": "Credo",
            "body": "Volte ao ecrã de oração e prima o botão. Reze o Credo na primeira conta vermelha.",
            "view": "rosary",
            "bead": 1,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Grupo I–VII",
            "body": "Em cada grupo, reze o Pai-Nosso, a Ave-Maria e o Glória. Os grupos 1–3 são pela vitória de Maria; os grupos 4–6, pela derrota de Satanás.",
            "view": "rosary",
            "bead": 2,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Glória ao Pai",
            "body": "O grupo 7 é pelo triunfo do Imaculado Coração de Maria. Na conta 22, reze o Glória e depois «Rainha da Paz, rogai por nós».",
            "view": "rosary",
            "bead": 22,
            "mysterySet": 6,
            "pressed": true
          },
          {
            "title": "Terço da Paz concluído",
            "body": "Prima mais uma vez para terminar. As contas são reiniciadas; o Terço da Paz é registado separadamente nas estatísticas e aparece a branco no histórico.",
            "view": "rosary",
            "bead": 0,
            "mysterySet": 6,
            "pressed": true
          },
        ],
      },
      nav: {
        documentTitle: "Smart Rosary: Navegação",
        panelTitle: "Navegação",
        panelBody: "Toque no dispositivo e deslize na direção de uma posição apresentada no mapa de navegação em forma de cruz.",
        miniNavLabel: "Mapa de navegação em forma de cruz",
        optionalNote: "(opcional se estiver instalado e ativado)",
        legendHint: "A legenda conta cada grupo de mistérios em separado. A cada cinco dezenas completas, o número aumenta uma unidade. Cada ponto à direita indica mais uma dezena completa. Por exemplo, 1 com dois pontos significa sete dezenas. Ao completares dez, verás 2 sem pontos.",
        historyHint: "Deslize para a esquerda para ir mais longe no passado e para a direita para voltar até agora. Altere o período entre dia, semana, mês e ano.",
        historySwipeHint: "Esquerda para histórico antigo, direita até agora.",
        touchHint: "Toque no dispositivo e deslize na direção pretendida.",
        intentionPlaceholder: "A intenção apareceria neste local se estivesse configurada.",
        intentionSubtitle: "Junho 2026",
        intentionItems: ["Maio 2026", "Junho 2026", "Pessoal"],
        points: {
          wallpaper: {
            short: "Fundo",
            title: "Alterar o papel de parede",
            body: "Deslize para baixo a partir do ecrã do rosário. O SmartRosary permanece no ecrã de oração e mostra a imagem de fundo seguinte.",
          },
          mystery: {
            short: "Mistério",
            title: "Selecionar um Mistério",
            body: "O ecrã mais à esquerda escolhe o número do mistério. Use-o quando quiser iniciar o rosário numa dezena específica.",
          },
          mysteries: {
            short: "Mistérios",
            title: "Selecionar um grupo de Mistérios",
            body: "Escolha aqui o grupo de mistérios, como gozosos, luminosos, dolorosos ou gloriosos. A partir deste ponto, deslizar para baixo abre as estatísticas. Também está disponível o Terço da Paz, com 22 contas.",
          },
          rosary: {
            short: "Rosário",
            title: "Ecrã do rosário",
            body: "Este é o ecrã central de oração. A partir daqui chega aos Mistérios à esquerda, às Intenções à direita, às Definições em baixo e ao fundo em cima. Também está disponível o Terço da Paz, com 22 contas.",
          },
          intentions: {
            short: "Intenção",
            title: "Ver a Intenção atual",
            body: "Se houver intenções configuradas, elas aparecem aqui. Assim vê a intenção de oração selecionada diretamente no dispositivo.",
          },
          statsHistory: {
            short: "Histórico",
            title: "Histórico",
            body: "Este quadro exibe o histórico de orações para o período selecionado. A vista semanal começa no domingo e o intervalo de datas mostra o último dia incluído da semana. O branco identifica o Terço da Paz, separado da Coroa da Divina Misericórdia.",
          },
          intentionsList: {
            short: "Intenções",
            title: "Escolher uma Intenção",
            body: "Esta lista permite alternar entre intenções de oração disponíveis. A seleção aparece depois no ecrã Intenção. No próximo firmware, um separador mostra o número de intenções a cada volta. Não é selecionável.",
          },
          statsDurations: {
            short: "Tempos",
            title: "Estatísticas: tempos",
            body: "Este painel mostra tempos médios típicos, incluindo conta, dezena, rosário e terço da misericórdia.",
          },
          statsTotals: {
            short: "Totais",
            title: "Estatísticas: tempo total",
            body: "Aqui vê o tempo de oração acumulado. Isto ajuda a perceber quanto tempo foi dedicado à oração no total.",
          },
          statsSets: {
            short: "Grupos",
            title: "Estatísticas: grupos de Mistérios",
            body: "O gráfico mostra quantas vezes cada grupo de mistérios foi rezado, facilitando a leitura da distribuição. O branco identifica o Terço da Paz, separado da Coroa da Divina Misericórdia.",
          },
          statsParts: {
            short: "Partes",
            title: "Estatísticas: partes I-V",
            body: "As barras mostram como as partes I a V se distribuem dentro dos grupos de mistérios.",
          },
          settings1: {
            short: "Def. 1",
            title: "Definições 1/8: comportamento inicial",
            body: "Escolha se o rosário começa com o mistério selecionado ou retoma o último estado guardado.",
          },
          settings2: {
            short: "Def. 2",
            title: "Definições 2/8: háptica",
            body: "Ative ou desative o retorno háptico. Uma vibração breve confirma as interações.",
          },
          settings6: {
            short: "Def. 3",
            title: "Definições 3/8: desligar automático",
            body: "Desde a versão 1.80, o desligamento automático está definido como «Nunca» na primeira utilização. Podes escolher 1, 3, 5 ou 10 minutos. As atualizações mantêm o tempo guardado.",
          },
          settingsUsb: {
            short: "USB",
            title: "Definições 4/8 · Desligar ao retirar o cabo USB",
            body: "Por predefinição, o rosário desliga-se ao retirar o cabo USB. Para continuar com a bateria, desativa esta opção na página a seguir ao temporizador ou nas definições do painel. A escolha fica guardada. O temporizador mantém-se independente.",
          },
          settings3: {
            short: "Def. 6",
            title: "Definições 6/8: brilho do ecrã",
            body: "Ajuste o brilho do ecrã. Reduza-o para maior autonomia ou aumente-o em ambientes luminosos.",
          },
          datetime: {
            short: "Def. 5",
            title: "Definições 5/8: data e hora",
            body: "Mostra a data e a hora atuais. Os seletores usam o relógio sincronizado com o navegador na maquete.",
          },
          settings4: {
            short: "Def. 7",
            title: "Definições 7/8: brilho do fundo",
            body: "Defina a intensidade com que o fundo aparece atrás do ecrã do rosário.",
          },
          settings5: {
            short: "Def. 8",
            title: "Definições 8/8: orientação",
            body: "Rode a orientação do ecrã para corresponder à forma como o dispositivo é usado ou segurado.",
          },
          settings7: {
            short: "Info do dispositivo",
            title: "Informações do dispositivo",
            body: "A última página mostra o ID do dispositivo, as versões do firmware e idioma e o código QR do SmartRosary.",
          },
        },
        wallpaper: {
          short: "Fundo",
          title: "Alterar o papel de parede",
          body: "Deslize para baixo no ecrã do rosário para mostrar o papel de parede seguinte.",
        },
        settings: {
          short: "Definições",
          title: "Abrir Definições",
          body: "Deslize para cima no ecrã do rosário para abrir as Definições.",
          screenBody: "Selecione uma definição",
        },
        deviceInfo: {
          short: "Info do dispositivo",
          title: "Informações do dispositivo",
          body: "Mostra o identificador do dispositivo, as versões do firmware e do idioma e um código QR para o site SmartRosary.",
          qrLabel: "Código QR para o site SmartRosary: https://drlechk.github.io/smartrosary/",
        },
        steps: [
          {
            short: "Mistério",
            title: "Selecionar Mistério",
            body: "Escolha o número do mistério utilizado no rosário.",
          },
          {
            short: "Mistérios",
            title: "Selecionar Mistérios",
            body: "Escolha o grupo de mistérios.",
          },
          {
            short: "Rosário",
            title: "Rosário – posição inicial",
            body: "O ecrã principal de oração e o ponto inicial da navegação.",
          },
          {
            short: "Intenção",
            title: "Ver Intenção",
            body: "Mostra a intenção de oração atualmente selecionada.",
          },
          {
            short: "Intenções",
            title: "Selecionar Intenções",
            body: "Escolha uma intenção de oração disponível.",
          },
        ],
      },
    },
  });
})();
