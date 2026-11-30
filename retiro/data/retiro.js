/* ============================================================
   CONTEÚDO DO RETIRO — é SÓ ESTE ARQUIVO que você edita.
   - hora: texto livre ("14h00"); vazio = continua o horário do item anterior
   - tarefas: lista de ações do momento
   - quem: responsáveis (opcional)
   - musica: "A definir" gera a etiqueta; deixe vazio para ocultar
   - discernimento: se existir, aparece o botão "+"
   Cuidado com aspas e vírgulas: cada item termina com vírgula.
   Mesma estrutura poderá virar JSON na plataforma de eventos.
   ============================================================ */
window.RETIRO = {
  titulo: "Retiro de Reavivamento 2.0",
  tema: "Enchei as talhas de água",
  versiculo: "Jo 2,7",
  datas: "09 e 10 de janeiro",
  local: "Capela São Sebastião",
  endereco: "Rod. Margarida da Graça Martins – Caiubi",
  atualizadoEm: "29/11/2026",
  // datas reais para o destaque do "agora" (ano-mês-dia)
  diasISO: { sabado: "2027-01-09", domingo: "2027-01-10" },

  dias: [
    {
      id: "sabado",
      nome: "Sábado",
      lema: "Morrer e nascer de novo para gerar frutos",
      itens: [
        { hora: "14h00", titulo: "Check-in",
          tarefas: ["Coletamos os celulares", "Acolhemos os jovens", "Direcionamos para acomodar as bagagens nos quartos", "Direcionamos para o auditório"] },

        { hora: "15h00", titulo: "Início no auditório", destaque: true,
          tarefas: ["Reflexão e oração para desarmar os jovens", "Louvor", "Momento mariano", "Momento do Espírito Santo"],
          musica: "A definir",
          discernimento: {
            titulo: "Reflexão e oração",
            paragrafos: [
              "Conduzimos uma reflexão e, em seguida, uma oração que leva os jovens a se “desarmarem”, para que estejam disponíveis ao que Deus realizará neste retiro.",
              "Este momento é importante porque sentimos que alguns jovens tiveram resistência a este retiro. Nosso objetivo é quebrar essa resistência, para que se abram ao novo de Deus."
            ]
          } },

        { hora: "", titulo: "1ª Pregação: Semente", destaque: true,
          tarefas: ["Pregação", "Momento de oração", "Breve intervalo (10 min)"],
          palavra: "Jo 3,3-8",
          musica: "Coragem – Fraternidade São João Paulo II",
          discernimento: {
            titulo: "Não se espante: é preciso nascer de novo",
            palavra: "Jo 3,3-8",
            paragrafos: [
              "Para falar de morte e vida, o Senhor nos fez refletir sobre a semente. Ela precisa morrer para dar frutos: é a partir da sua morte que gera vida. Se não morre, não cresce uma árvore e, consequentemente, não há fruto nem vida.",
              "Ele nos diz que o Geração ID precisa morrer para gerar vida. Morrer para este mundo e nascer do alto. Morrer para o ID significa esquecer as glórias deste mundo: o querer ser visto, o querer ser o melhor grupo de jovens, o querer ter mais jovens apenas para nos destacarmos entre os demais grupos. Nascer de novo nos leva a buscar as coisas do alto, dar as devidas glórias ao Senhor e servir por amor, com alegria e prontidão, não por reconhecimento ou mérito.",
              "Como Nicodemos, que agiu bem ao procurar Jesus, também estamos fazendo a coisa certa, mas por motivos (intenções) errados. Ele procurou o Senhor à noite para se esconder dos homens; nós, ao contrário, temos agido para sermos notados por eles.",
              "É preciso reconhecer a necessidade de morrer e de nascer de novo. Só assim, reconfigurados à identidade de Cristo, geraremos vida, isto é, jovens dispostos e disponíveis para entregar a vida ao Senhor.",
              "Não é que o Geração ID deva morrer para nascer outro grupo. O Senhor nos pede que retornemos à nossa essência para vivê-la, não como há dez anos, mas conforme os tempos atuais exigem. Reconhecer a nossa dependência de Deus e retornar à essência."
            ]
          } },

        { hora: "16h00", titulo: "2ª Pregação: A casa em ruínas", destaque: true,
          tarefas: ["Momento do Espírito Santo", "Pregação", "Momento de oração"],
          palavra: "Ag 1,1-14",
          musica: "Vem e reconstrói – Colo de Deus",
          discernimento: {
            titulo: "A casa está em ruínas",
            palavra: "Ag 1,1-14",
            paragrafos: [
              "Nesta Palavra, o profeta Ageu diz ao povo judeu, em nome do Senhor, que precisa reconstruir o Templo, em ruínas após o exílio na Pérsia, enquanto cada um corre para a própria casa, bem revestida. Como o povo pode ficar tranquilo, na sua comodidade, vivendo como se nada acontecesse, enquanto a casa do Senhor perece?",
              "Assim o Senhor também nos exorta hoje: refletirmos sobre os caminhos que temos trilhado e os frutos que estamos colhendo. Ele nos levou à conclusão de que o ID não está perecendo por falta de ação, mas porque cada um age por conta própria, como se pertencêssemos a grupos distintos, cada qual indo numa direção. Pela terceira lei de Newton, forças de mesma intensidade, na mesma direção e em sentidos opostos, se anulam. É isso que vivemos: cada um agindo por si, não chegamos a lugar nenhum.",
              "Outra moção que recebemos foi a da torre de Babel: uma confusão em que um fala algo e o outro escuta coisa diferente do que foi dito.",
              "No versículo 8, o Senhor pede ao povo: subir ao monte, trazer madeira e construir a Casa. O primeiro passo indica que todos precisamos caminhar na mesma direção e no mesmo sentido. Para isso, precisamos escutar (não apenas ouvir) uns aos outros. A virtude que nos leva a subir ao monte, escutar o próximo e reconhecer que a casa está em ruínas é justamente a mais baixa e pequena: a humildade. É preciso descer os degraus do orgulho, da inimizade e da indiferença que nos afastam uns dos outros.",
              "Em seguida, o Senhor pede que levemos a madeira, isto é, que coloquemos à disposição dEle os dons que Ele mesmo nos deu: o tempo, as virtudes, a música, a oração, a palavra, a dança. Por fim, construir a Casa: todos agindo com o mesmo propósito de salvar almas, reconduzir as ovelhas perdidas ao caminho do Senhor, confirmar na fé os irmãos confusos e aflitos e, juntos, buscar a santidade, amar Jesus Eucarístico e glorificar o Senhor."
            ]
          } },

        { hora: "17h00", titulo: "Lanche reforçado" },

        { hora: "17h30", titulo: "Momento do caixão", destaque: true,
          quem: "Padre Ênio e Padre Rodrigo Elias",
          tarefas: ["Conduzimos os jovens para estarem diante do caixão"],
          musica: "A definir",
          discernimento: {
            titulo: "Momento do caixão",
            paragrafos: [
              "Precisamos levar os jovens a refletir sobre a necessidade de mudança e de conversão. Se continuarmos como estamos, o destino do Geração ID será a morte; o dos servos e dos integrantes (quem participa, mas ainda não serve) será a dispersão, o esfriamento e, talvez, até o abandono da fé.",
              "O objetivo não é dizer que o grupo vai morrer, mas que precisamos agir para evitar que cheguemos a esse ponto. Retomamos o que foi ministrado na 1ª e na 2ª pregação, refletindo sobre o que precisa morrer em cada um (orgulho, vaidade, julgamentos, indiferença, nossos pecados), para que cada pessoa e, consequentemente, o grupo, sejam melhores."
            ]
          } },

        { hora: "18h30", titulo: "Perdão e lava-pés", destaque: true,
          quem: "Padre Ênio e Padre Rodrigo Elias",
          tarefas: ["Conduzimos o momento de perdão e o lava-pés"],
          musica: "A definir",
          discernimento: {
            titulo: "Momento do lava-pés",
            paragrafos: [
              "Logo depois de reconhecermos os pecados, somos chamados a lavar os pés uns dos outros, pedindo perdão pelas ofensas e feridas que, inevitavelmente, causamos aos irmãos. Seguimos o exemplo de Jesus, que se abaixou para lavar os pés dos discípulos, mesmo sendo imensuravelmente superior a eles, e assim exercitamos a humildade.",
              "Neste momento, queremos também que algum padre esteja disponível para atender confissões, em local adequado. Durante a ministração, convidamos os jovens a receber o sacramento da Reconciliação."
            ]
          } },

        { hora: "19h30", titulo: "Adoração ao Santíssimo Sacramento",
          quem: "Padre Ênio e Padre Rodrigo Elias",
          tarefas: ["Formamos um círculo com todos, e Jesus passa sobre cada pessoa", "Bênção com Jesus Eucarístico", "Confissões"] },

        { hora: "20h30", titulo: "Jantar especial",
          tarefas: ["Banho", "Dormir"],
          nota: "Sugestão: pizza e som ambiente." },

        { hora: "22h00", titulo: "Encerramento" }
      ]
    },

    {
      id: "domingo",
      nome: "Domingo",
      lema: "Retorne a essência e encha as talhas de água",
      itens: [
        { hora: "06h00", titulo: "Despertar" },
        { hora: "07h00", titulo: "Café da manhã" },
        { hora: "07h50", titulo: "Chegada ao auditório",
          tarefas: ["Conduzimos os jovens ao auditório", "Na entrada, entregamos a cada jovem o documento com o discernimento da Palavra do Geração ID (1Pd)"] },

        { hora: "08h00", titulo: "Louvorzão",
          tarefas: ["Louvor, muito louvor", "Momento mariano", "Momento do Espírito Santo"] },

        { hora: "08h30", titulo: "1ª Pregação: Essência", destaque: true,
          tarefas: ["Pregação", "Dinâmica do Polegar Identidade", "Momento de oração", "Breve intervalo (10 min)", "Confissões"],
          palavra: "1Pd 2,4-10",
          musica: "Odres novos – Gerados pela Imaculada",
          discernimento: {
            titulo: "Essência",
            palavra: "1Pd 2,4-10",
            paragrafos: [
              "Deus suscitou em nossos corações algumas palavras estritamente ligadas ao carisma (a essência) do Geração: Eucaristia, Alegria, Amizade, Humildade e Autenticidade. Esta pregação é um convite de Deus para que o Geração ID retorne à sua essência. Por definição, somos identidade de Cristo por meio de uma experiência eucarística: discernimos a Palavra e a identidade do grupo diante de Jesus Eucarístico, no sacrário.",
              "Por onde chegava, a nossa alegria era notável: a alegria de quem sabe que é amado por Deus, como nos recorda Santo Tomás de Aquino, pois fomos escolhidos por Aquele que nos tirou das trevas e nos chamou à sua luz maravilhosa (v. 9). Desde o início, a amizade entre os servos, a coordenação, os integrantes e até outros grupos da cidade e da diocese foi importante para fortalecer a caminhada na fé. No começo, nem ministério de música tínhamos, e muitas vezes pedimos ajuda a amigos de outros grupos para ministrar aos sábados à noite. Lavávamos e organizávamos a Casa de Maria nas tardes antes dos grupos, buscávamos o som da paróquia, ornamentávamos a capela para acolher Jesus Eucarístico: sempre muito serviço, feito com alegria. E assim foi por bons anos.",
              "Desde sempre vivemos o carisma de forma intensa e autêntica, como sacerdotes, profetas e reis (v. 9), oferecendo nossas vidas e nossos dons verdadeiramente como sacrifícios espirituais (v. 4). Essa é a essência a que Jesus nos convida a retornar: não mais como antes, mas do modo como o Espírito Santo nos conduzir."
            ]
          } },

        { hora: "10h00", titulo: "2ª Pregação: Enchei as Talhas de Água", destaque: true,
          tarefas: ["Louvor", "Momento do Espírito Santo", "Pregação"],
          palavra: "Jo 2,1-11",
          musica: "A definir",
          discernimento: {
            titulo: "Ide e enchei as talhas",
            palavra: "Jo 2,1-11",
            paragrafos: [
              "Jesus nos convida a refletir: por que o Geração ID existe? Qual missão nos foi confiada? A resposta que Ele nos mostra é uma só: existimos para salvar almas, levar os jovens a conhecer o amor de Jesus, saírem das trevas e entrarem na sua luz maravilhosa, para que busquem a santidade e sejam salvos.",
              "Mesmo assim, precisamos ter consciência de que quem opera a graça é o próprio Senhor; somos apenas instrumentos dela. A conversão e a salvação de alguém não são fruto das mãos dos homens, mas graça de Deus, a partir de uma disposição e de um esforço humano.",
              "Em Caná, Nossa Senhora vê a necessidade do casal, que já estava sem vinho na festa, e recorre a Jesus. Ele poderia ter feito o milagre apenas com as duas ou três medidas que já estavam nas talhas (v. 6), mas quis que elas transbordassem de água, para que a graça fosse derramada em abundância. E quis também a cooperação dos homens para realizar o milagre.",
              "Assim também conosco: Jesus nos pede que encham as nossas talhas de água, isto é, que entreguemos a Ele a nossa pequenez, as nossas fraquezas, os nossos dons e o nosso tempo, tudo à sua disposição, para que Ele transforme a água em vinho. Como no Evangelho, em que o mestre-sala elogia o noivo porque o segundo vinho é melhor que o primeiro, o vinho novo que Jesus deseja derramar por meio do ID neste tempo é melhor que o primeiro (aquele mover de Deus no retiro de reavivamento de há dez anos).",
              "Precisamos seguir a ordem de Nossa Senhora e obedecer ao Senhor, fazendo exatamente o que Ele nos pede: todos juntos, num só movimento, e não cada um buscando uma fonte distinta, encher as talhas de água para cooperar com a graça abundante que nos espera."
            ]
          } },

        { hora: "11h00", titulo: "Momento eucarístico", tarefas: ["Reflexão e compromisso"] },
        { hora: "12h00", titulo: "Almoço" },
        { hora: "13h30", titulo: "Partilha" },
        { hora: "15h00", titulo: "Missa", quem: "Padre Agnaldo ou Padre Ênio" }
      ]
    }
  ]
};
