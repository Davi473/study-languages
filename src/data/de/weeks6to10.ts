import type { WeekData, FlashcardItem } from '../curriculum';

export const DE_WEEKS_6_10: WeekData[] = [
  // =========================================================================
  // SEMANA 06: CONECTORES SUBORDINADOS, MULETAS NATURAIS, OPINIÕES E COMPARAÇÕES
  // =========================================================================
  {
    week: 6,
    module: 'A1-B1',
    slug: 'de-semana-06',
    badge: 'Semana 06 de 10 • A2+ / Ponte B1',
    level: 'A2+ / Ponte B1',
    shortTitle: 'Conectores & Opiniões',
    title: 'Semana 06: Conectores Subordinados (Verbo no Final!), Füllwörter, Opiniões e Comparações',
    description: 'Domine Nebensätze (weil, dass, obwohl, wenn), muletas naturais (Füllwörter) para pensar em alemão sem travar, opiniões e comparações.',
    goal: 'Dar o salto definitivo do A2 para o B1: automatizar o envio do verbo conjugado para o final da frase após conectores subordinados (weil, dass, obwohl, wenn), usar Füllwörter naturais (also, na ja, ehrlich gesagt) para ganhar tempo ao pensar e defender opiniões comparando opções com "als" e "wie".',
    specialTip: {
      title: 'Dicas de Ouro: Nebensätze (Verbo no Final) e Som Fluido de Nível B1',
      items: [
        'Regra do Chute para o Final (Nebensatz): Após conectores subordinados como "weil" (porque), "dass" (que), "obwohl" (embora) e "wenn" (quando/se), o verbo conjugado vai SEMPRE para o finalzinho da oração: "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte."',
        'Füllwörter (Muletas Naturais): Nativos nunca ficam em silêncio absoluto pensando na gramática. Comece suas frases com "Also, ehrlich gesagt..." (Bom, para ser sincero...) ou "Na ja, das kommt darauf an..." (Bom, depende...) para organizar o raciocínio com naturalidade.',
        'Comparações (als vs. wie): Use "so ... wie" para igualdade ("so teuer wie" = tão caro quanto) e Comparativo + "als" para diferença ("besser als" = melhor que, "einfacher als" = mais fácil que). Atenção ao Umlaut em adjetivos curtos: alt -> älter, groß -> größer, gut -> besser, viel -> mehr.',
        'Fonética B1: Em "obwohl" [op-vôl], o "b" antes do "w" soa quase como "p" suave e o "h" é mudo (alongando o "o"). Em "eigentlich" [ai-guênt-lich], o "-ig" e "-ich" têm o som suave do Ich-Laut.'
      ]
    },
    chunkCategories: [
      {
        title: 'Füllwörter: Como Ganhar Tempo para Pensar Sem Travar',
        items: [
          { id: 1, en: 'Also, ehrlich gesagt...', pt: 'Bom, para ser sincero(a)...', note: 'Pronúncia: [Al-zo, êr-lich gue-zakt...]' },
          { id: 2, en: 'Das ist eine sehr gute Frage. Lassen Sie mich kurz überlegen...', pt: 'Essa é uma ótima pergunta. Deixe-me pensar rapidinho...', note: 'Informal: "Lass mich kurz überlegen..."' },
          { id: 3, en: 'Na ja, wie soll ich das sagen? Es ist so, dass...', pt: 'Bom, como posso dizer isso? É o seguinte...', note: '"Es ist so, dass..." joga o próximo verbo para o final!' },
          { id: 4, en: 'Das Problem ist nämlich, dass...', pt: 'A questão / O problema é que...', note: '"nämlich" dá explicação natural de falante nativo' },
          { id: 5, en: 'Was ich damit meine, ist...', pt: 'O que eu quero dizer com isso é...', note: 'Pronúncia: [Vas ich da-mít mai-ne, ist...]' },
          { id: 6, en: 'Weißt du, was ich meine?', pt: 'Você entende o que eu quero dizer?', note: 'Formal: "Wissen Sie, was ich meine?"' }
        ]
      },
      {
        title: 'Conectores Subordinados (Nebensätze — Verbo no Final!)',
        items: [
          { id: 7, en: 'Ich denke, dass das eine gute Idee ist.', pt: 'Eu acho que essa é uma boa ideia.', note: 'Conector "dass" -> verbo "ist" no final!' },
          { id: 8, en: 'Ich lerne jeden Tag Deutsch, weil ich fließend sprechen will.', pt: 'Eu estudo alemão todos os dias porque quero falar fluentemente.', note: 'Conector "weil" -> modal "will" no final!' },
          { id: 9, en: 'Obwohl es manchmal schwierig ist, macht es mir großen Spaß.', pt: 'Embora às vezes seja difícil, eu me divirto muito.', note: 'Se começa com "Obwohl...", a oração principal começa pelo verbo ("macht")!' },
          { id: 10, en: 'Immer wenn ich Zeit habe, höre ich deutsche Podcasts.', pt: 'Sempre que tenho tempo, ouço podcasts em alemão.', note: 'Verbo 1 no final da 1ª oração + verbo 2 colado após a vírgula ("habe, höre")' },
          { id: 11, en: 'Eigentlich dachte ich früher, dass..., aber jetzt...', pt: 'Na verdade, antes eu achava que..., mas agora...', note: 'Cuidado: "eigentlich" = na verdade / originalmente' },
          { id: 12, en: 'Deshalb habe ich mich entschieden, mehr zu üben.', pt: 'Por isso decidi praticar mais.', note: '"Deshalb" ocupa a posição 1, então o verbo ("habe") vem logo em seguida!' }
        ]
      },
      {
        title: 'Dando Opiniões e Concordando/Discordando com Educação',
        items: [
          { id: 13, en: 'Meiner Meinung nach ist das extrem wichtig.', pt: 'Na minha opinião, isso é extremamente importante.', note: 'Após "Meiner Meinung nach", o verbo vem logo em seguida!' },
          { id: 14, en: 'Ich bin der Meinung, dass...', pt: 'Eu sou da opinião de que...', note: 'Verbo conjugado vai para o final da frase' },
          { id: 15, en: 'Da stimme ich dir vollkommen zu!', pt: 'Concordo plenamente com você!', note: 'Verbo separável: "zustimmen" + Dativ (dir / Ihnen)' },
          { id: 16, en: 'Ich verstehe deinen Punkt, aber ich sehe das etwas anders.', pt: 'Eu entendo o seu ponto, mas vejo isso de forma um pouco diferente.', note: 'Discordância elegante de nível B1' },
          { id: 17, en: 'Da bin ich mir nicht so sicher, weil...', pt: 'Não tenho tanta certeza disso, porque...', note: 'Lembre-se de jogar o verbo para o final depois de "weil"' },
          { id: 18, en: 'Das kommt ganz auf die Situation an.', pt: 'Isso depende totalmente da situação.', note: 'Verbo separável essencial: "ankommen auf"' }
        ]
      },
      {
        title: 'Comparando Coisas de Forma Natural (als / wie / je... desto)',
        items: [
          { id: 19, en: 'Im Homeoffice zu arbeiten ist viel praktischer als im Büro.', pt: 'Trabalhar em home office é muito mais prático do que no escritório.', note: 'Comparativo (-er) + "als" (do que)' },
          { id: 20, en: 'Das Leben hier ist nicht so teuer wie in München.', pt: 'A vida aqui não é tão cara quanto em Munique.', note: 'Igualdade: "(nicht) so + adjetivo + wie"' },
          { id: 21, en: 'Je mehr ich auf Deutsch spreche, desto einfacher wird es.', pt: 'Quanto mais eu falo em alemão, mais fácil fica.', note: 'Estrutura clássica B1: "Je [comparativo + verbo no final], desto [comparativo + verbo]!"' },
          { id: 22, en: 'Im Vergleich zum letzten Jahr ist mein Deutsch viel besser geworden.', pt: 'Comparado ao ano passado, meu alemão ficou muito melhor.', note: 'Pronúncia: [Im fer-glaich tsum lets-ten iar...]' },
          { id: 23, en: 'Einer der größten Vorteile ist, dass man Zeit spart.', pt: 'Uma das maiores vantagens é que a gente economiza tempo.', note: 'der Vorteil = vantagem / der Nachteil = desvantagem' },
          { id: 24, en: 'Auf der anderen Seite ist der größte Nachteil, dass...', pt: 'Por outro lado, a maior desvantagem é que...', note: 'Ótimo para estruturar argumentos' },
          { id: 25, en: 'Alles in allem ziehe ich das Homeoffice dem Büro vor.', pt: 'No geral / Somando tudo, prefiro o home office ao escritório.', note: 'Ou mais simples: "Alles in allem arbeite ich lieber von zu Hause aus."' }
        ]
      }
    ],
    scripts: [
      {
        id: 'de-w6-a',
        title: 'Script A: Defendendo uma Opinião (Homeoffice vs. Büro)',
        subtitle: 'Dias 1 a 3 • Usando Füllwörter, Nebensätze, vantagens e desvantagens',
        lines: [
          {
            text: 'Das ist eine sehr gute Frage. Also, ehrlich gesagt kommt das ganz auf die Person an, aber meiner Meinung nach ist das Homeoffice viel besser als jeden Tag ins Büro zu fahren. Einer der größten Vorteile ist, dass man keinen Stress im Verkehr hat und viel Zeit spart. Auf der anderen Seite ist der größte Nachteil, dass man sich manchmal etwas einsam fühlt. Obwohl mir der persönliche Kontakt zu den Kollegen fehlt, arbeite ich alles in allem lieber von zu Hause aus, weil ich dort viel produktiver bin.'
          }
        ]
      },
      {
        id: 'de-w6-b',
        title: 'Script B: Discordando com Educação em uma Conversa',
        subtitle: 'Dias 4 a 7 • Discordância elegante com "weil", "dass" e "je... desto"',
        lines: [
          { speaker: 'A', text: 'Ich glaube, dass es fast unmöglich ist, als Erwachsener fließend Deutsch zu lernen.' },
          { speaker: 'B', text: 'Ich verstehe deinen Punkt, aber ich sehe das etwas anders. Eigentlich haben Erwachsene einen großen Vorteil, weil wir unsere Lernroutine besser organisieren können. Das Problem ist nämlich, dass die meisten Leute zu früh aufgeben. Je mehr man jeden Tag laut spricht, desto einfacher wird es. Weißt du, was ich meine?' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'de_semana-06_day_1', title: 'Dia 1: Comparando Duas Cidades ou Países', description: 'Compare duas cidades ou dois países que você conhece (qual é maior, mais caro, mais seguro, usando "als", "so ... wie" e "weil" com verbo no final).' },
      { day: 2, storageKey: 'de_semana-06_day_2', title: 'Dia 2: Homeoffice vs. Büro', description: 'Compare trabalho/estudo remoto vs. presencial em alemão: apresente vantagens ("Einer der größten Vorteile ist, dass...") e desvantagens ("Der größte Nachteil ist, dass...") e conclua com "Alles in allem...".' },
      { day: 3, storageKey: 'de_semana-06_day_3', title: 'Dia 3: Mudança de Opinião ("Eigentlich dachte ich früher, dass...")', description: 'Fale sobre algo que você pensava antes (sobre aprender alemão, sobre tecnologia ou carreira) e como sua opinião mudou hoje, usando "dass", "weil" e "obwohl".' },
      { day: 4, storageKey: 'de_semana-06_day_4', title: 'Dia 4: Estudar Sozinho vs. Curso Tradicional', description: 'Compare aprender idiomas como autodidata vs. em uma escola tradicional usando comparativos ("besser als", "flexibler als") e "Je mehr..., desto...".' },
      { day: 5, storageKey: 'de_semana-06_day_5', title: 'Dia 5: Treino dos Füllwörter (Sem Silêncio!)', description: 'Responda em voz alta a 5 perguntas de opinião (sobre filmes, esportes, comida, clima e viagens) começando IMEDIATAMENTE com "Also, ehrlich gesagt...", "Na ja, das kommt darauf an..." ou "Das ist eine gute Frage...".' },
      { day: 6, storageKey: 'de_semana-06_day_6', title: 'Dia 6: Prós e Contras das Redes Sociais ou IA', description: 'Estruture uma fala de 3 a 4 minutos sobre os pontos positivos e negativos das redes sociais ou da Inteligência Artificial no dia a dia.' },
      { day: 7, storageKey: 'de_semana-06_day_7', title: 'Dia 7: Checkpoint B1 Ponte — Debate de 5 Minutos', description: 'Grave um áudio de 5 minutos defendendo sua opinião sobre um tema atual sem ler, usando pelo menos 8 conectores subordinados (weil, dass, obwohl, wenn, je... desto) com o verbo corretamente no final!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay: Parceiro de Debate A2+/B1 (40 min/dia)',
    roleplayPrompt: `Du bist ein freundlicher und engagierter deutscher Gesprächspartner auf dem Niveau A2+/B1. Wir diskutieren über Alltagsthemen (z. B. Homeoffice vs. Büro, Großstadt vs. Dorf, Kochen vs. Restaurant, Künstliche Intelligenz im Alltag).
Regeln:
1. Stelle mir eine Meinungsfrage auf Deutsch und vertritt danach höflich die Gegenposition, damit ich meine Meinung mit Konnektoren ("weil", "dass", "obwohl", "meiner Meinung nach", "auf der anderen Seite") verteidigen muss.
2. Achte besonders darauf, ob ich in Nebensätzen das Verb ans Ende stelle, und korrigiere mich sanft auf Deutsch, falls ich die Wortstellung vergesse.
3. Erinnere mich daran, meine Antworten mit natürlichen Füllwörtern ("Also, ehrlich gesagt...", "Na ja, das kommt darauf an...") zu beginnen.
Lass uns mit dem ersten Thema anfangen!`
  },

  // =========================================================================
  // SEMANA 07: EXPERIÊNCIAS DE VIDA (PERFEKT), MUDANÇAS (SEIT + DATIV) E NARRATIVAS
  // =========================================================================
  {
    week: 7,
    module: 'A1-B1',
    slug: 'de-semana-07',
    badge: 'Semana 07 de 10 • B1 Inicial',
    level: 'B1 Inicial',
    shortTitle: 'Experiências & Narrativas',
    title: 'Semana 07: Experiências de Vida (Schon mal / Noch nie), Mudanças (Seit + Dativ) e Narrativas Longas',
    description: 'Fale sobre experiências de vida com Perfekt, ações contínuas com Präsens + seit, aprendizados e histórias completas no passado.',
    goal: 'Dominar a diferença entre experiências de vida ("Hast du schon mal...?" / "Ich habe noch nie...") usando o Perfekt, expressar há quanto tempo faz algo que continua até hoje usando Präsens + "seit" (com Dativo!), e contar histórias longas e envolventes conectando Als, Während e Plötzlich.',
    specialTip: {
      title: 'Dicas de Ouro: "Schon mal", "Seit + Dativ" e Conector "Als" no Passado',
      items: [
        'Experiências de Vida (schon mal / noch nie): Em alemão, para perguntar "Você já fez X alguma vez na vida?", usamos o Perfekt com "schon mal" (abreviação natural de "schon einmal"): "Warst du schon mal in Berlin?" / "Hast du schon mal Sauerkraut probiert?". Para dizer "nunca", use "noch nie": "Ich war noch nie dort."',
        'A Pegadinha do "Seit" (Präsens + seit + Dativ): Para algo que começou no passado e CONTINUA hoje ("Eu estudo alemão há dois meses"), o alemão usa o PRESENTE + "seit": "Ich lerne seit zwei Monaten Deutsch" (no plural Dativo adiciona-se "-n": Monaten, Jahren, Wochen, Tagen!).',
        '"Als" vs. "Wenn" no Passado: Para um evento ÚNICO no passado ou uma fase única da vida ("Quando eu era criança...", "Quando cheguei lá..."), é proibido usar "wenn"! Use sempre "als" (com o verbo no final): "Als ich ein Kind war, ..." / "Als ich dort ankam, ...".',
        'Präteritum de "sein", "haben" e Modais: Na fala cotidiana, usamos Perfekt para quase todos os verbos, mas para "sein" (ich war), "haben" (ich hatte) e verbos modais (ich wollte, ich konnte, ich musste), os alemães preferem muito mais o Präteritum!'
      ]
    },
    chunkCategories: [
      {
        title: 'Experiências de Vida (Perfekt com "schon mal" e "noch nie")',
        items: [
          { id: 1, en: 'Warst du schon mal in Deutschland?', pt: 'Você já esteve na Alemanha alguma vez?', note: '"schon mal" = alguma vez na vida' },
          { id: 2, en: 'Hast du schon mal auf Deutsch präsentiert?', pt: 'Você já fez uma apresentação em alemão alguma vez?', note: 'Verbos terminados em "-ieren" não levam "ge-" no Partizip II!' },
          { id: 3, en: 'Ich war noch nie in Europa, aber ich möchte unbedingt dorthin reisen.', pt: 'Eu nunca estive na Europa, mas quero muito viajar para lá.', note: '"noch nie" = nunca até hoje' },
          { id: 4, en: 'Das habe ich noch nie ausprobiert, aber es klingt spannend!', pt: 'Eu nunca experimentei isso, mas parece empolgante!', note: 'Verbo separável: ausprobieren -> ausprobiert' },
          { id: 5, en: 'Ja, ich war schon zweimal dort. Das letzte Mal war letztes Jahr.', pt: 'Sim, já estive lá duas vezes. A última vez foi no ano passado.', note: 'einmal (1x), zweimal (2x), dreimal (3x)' },
          { id: 6, en: 'Das war eine der besten Erfahrungen meines Lebens!', pt: 'Essa foi uma das melhores experiências da minha vida!', note: 'Pronúncia: [Das var ai-ne dêr bés-ten er-fá-run-guen...]' }
        ]
      },
      {
        title: 'Ações que Continuam até Hoje (Präsens + seit + Dativ)',
        items: [
          { id: 7, en: 'Ich lerne seit sechs Wochen intensiv Deutsch.', pt: 'Eu estudo alemão intensivamente há seis semanas.', note: 'Presente ("lerne") + seit + Dativ plural ("Wochen")' },
          { id: 8, en: 'Ich arbeite seit drei Jahren in diesem Bereich.', pt: 'Eu trabalho há três anos nesta área.', note: 'Atenção ao "-n" do Dativo plural: seit drei JahreN!' },
          { id: 9, en: 'Seit wann wohnst du schon in dieser Stadt?', pt: 'Desde quando / Há quanto tempo você já mora nesta cidade?', note: '"Seit wann...?" = Desde quando / Há quanto tempo?' },
          { id: 10, en: 'In letzter Zeit habe ich viel über meine Zukunft nachgedacht.', pt: 'Ultimamente, tenho pensado muito sobre o meu futuro.', note: '"In letzter Zeit" = ultimamente / recentemente' },
          { id: 11, en: 'Mein Deutsch hat sich in den letzten Wochen stark verbessert.', pt: 'Meu alemão melhorou muito nas últimas semanas.', note: 'sich verbessern = melhorar / evoluir' },
          { id: 12, en: 'Seitdem ich jeden Tag laut übe, fühle ich mich viel sicherer.', pt: 'Desde que pratico em voz alta todos os dias, sinto-me muito mais seguro(a).', note: '"Seitdem" (conector de oração) joga o verbo "übe" para o final!' }
        ]
      },
      {
        title: 'Narrando Histórias no Passado (Als, Während, Plötzlich)',
        items: [
          { id: 13, en: 'Als ich letztes Jahr im Urlaub war, ist etwas Lustiges passiert.', pt: 'Quando eu estava de férias no ano passado, aconteceu algo engraçado.', note: '"passieren" usa auxiliar "sein": ist passiert!' },
          { id: 14, en: 'Während ich auf den Zug gewartet habe, habe ich...', pt: 'Enquanto eu esperava o trem, eu...', note: '"Während" (enquanto) também envia o verbo para o final' },
          { id: 15, en: 'Ich wollte gerade das Haus verlassen, als plötzlich...', pt: 'Eu estava prestes a sair de casa quando, de repente...', note: '"Ich wollte gerade..." = Eu ia justamente / estava prestes a...' },
          { id: 16, en: 'Plötzlich ist mein Handy ausgegangen, weil der Akku leer war.', pt: 'De repente meu celular desligou porque a bateria estava vazia.', note: 'ausgehen (desligar/apagar) -> ist ausgegangen' },
          { id: 17, en: 'In diesem Moment wusste ich überhaupt nicht, was ich tun sollte.', pt: 'Naquele momento, eu não sabia de jeito nenhum o que deveria fazer.', note: 'Präteritum natural: "ich wusste" (eu sabia)' },
          { id: 18, en: 'Zum Glück hat mir eine nette Person geholfen.', pt: 'Por sorte, uma pessoa simpática me ajudou.', note: '"Zum Glück" ocupa a posição 1 -> verbo "hat" na posição 2!' }
        ]
      },
      {
        title: 'Mudanças de Vida, Aprendizados e Conclusão de Histórias',
        items: [
          { id: 19, en: 'Am Anfang hatte ich große Angst davor, Fehler zu machen.', pt: 'No começo, eu tinha muito medo de cometer erros.', note: 'Angst haben vor + Dativ (davor)' },
          { id: 20, en: 'Mit der Zeit habe ich gemerkt, dass Fehler völlig normal sind.', pt: 'Com o tempo, percebi que erros são totalmente normais.', note: '"Mit der Zeit" = com o passar do tempo' },
          { id: 21, en: 'Rückblickend war das eine sehr wichtige Lektion für mich.', pt: 'Olhando para trás, essa foi uma lição muito importante para mim.', note: 'Vocabulário rico de nível B1: "rückblickend"' },
          { id: 22, en: 'Dadurch habe ich gelernt, geduldiger zu sein.', pt: 'Através disso / Com isso, aprendi a ser mais paciente.', note: '"Dadurch" = por meio disso / com isso' },
          { id: 23, en: 'Es hat sich herausgestellt, dass alles halb so schlimm war.', pt: 'Acabou se revelando que não era nem metade tão ruim assim.', note: 'Expressão idiomática ótima: "halb so schlimm"' },
          { id: 24, en: 'Am Ende ist alles gut gegangen, und ich war total erleichtert.', pt: 'No final deu tudo certo, e eu fiquei totalmente aliviado(a).', note: 'erleichtert = aliviado(a)' },
          { id: 25, en: 'Diese Erfahrung hat meine Sichtweise komplett verändert.', pt: 'Essa experiência mudou completamente a minha forma de ver as coisas.', note: 'die Sichtweise = perspectiva / ponto de vista' }
        ]
      }
    ],
    scripts: [
      {
        id: 'de-w7-a',
        title: 'Script A: Minha Jornada e Evolução com o Alemão',
        subtitle: 'Dias 1 a 3 • Usando "seit + Dativ", "als" e evolução pessoal',
        lines: [
          {
            text: 'Ich lerne jetzt seit fast sieben Wochen intensiv Deutsch, und mein Sprechen hat sich in letzter Zeit stark verbessert. Als ich angefangen habe, hatte ich große Angst davor, Fehler zu machen oder die falsche Endung zu benutzen. Aber seitdem ich jeden Tag laut spreche und ganze Chunks wiederhole, fühle ich mich viel sicherer. Ich war zwar noch nie in Deutschland, aber ich habe schon mal mit Muttersprachlern online gesprochen. Rückblickend war die Entscheidung, jeden Tag zu üben, absolut richtig!'
          }
        ]
      },
      {
        id: 'de-w7-b',
        title: 'Script B: Contando uma História de Imprevisto em Viagem',
        subtitle: 'Dias 4 a 7 • Narrativa B1 com "schon mal", "als", "plötzlich" e "zum Glück"',
        lines: [
          { speaker: 'A', text: 'Sag mal, hast du auf einer Reise schon mal deinen Zug oder einen Flug verpasst?' },
          { speaker: 'B', text: 'Oh ja! Als ich letztes Jahr in einer anderen Stadt unterwegs war, ist mir genau das passiert. Ich wollte gerade zum Bahnhof fahren, als plötzlich mein Handy ausgegangen ist, weil der Akku komplett leer war. In diesem Moment wusste ich nicht, auf welchem Gleis mein Zug abfährt.' },
          { speaker: 'A', text: 'Oje, wie stressig! Und was hast du dann gemacht?' },
          { speaker: 'B', text: 'Zum Glück hat mir ein Mitarbeiter am Bahnhof geholfen. Ich habe den ersten Zug zwar verpasst, aber eine Stunde später kam der nächste. Am Ende ist alles gut gegangen!' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'de_semana-07_day_1', title: 'Dia 1: "Schon mal" & "Noch nie" (Experiências de Vida)', description: 'Conte 5 coisas interessantes que você já fez na vida ("Ich habe schon mal..." / "Ich war schon mal...") e 4 coisas que você nunca fez, mas quer fazer ("Ich habe noch nie..., aber ich möchte unbedingt...").' },
      { day: 2, storageKey: 'de_semana-07_day_2', title: 'Dia 2: Sua Linha do Tempo com "Seit + Dativ"', description: 'Fale sobre há quanto tempo você mora na sua cidade, trabalha na sua área, estuda alemão e pratica seus hobbies usando Präsens + seit + Dativ (seit zwei Jahren, seit sieben Wochen...).' },
      { day: 3, storageKey: 'de_semana-07_day_3', title: 'Dia 3: Quando Eu Era Criança ("Als ich ein Kind war...")', description: 'Conte como era a sua vida na infância ou adolescência e o que mudou hoje, usando o conector "Als" (com verbo no final!) e o Präteritum (ich war, ich hatte, ich wollte).' },
      { day: 4, storageKey: 'de_semana-07_day_4', title: 'Dia 4: Narrando um Imprevisto ("Als plötzlich...")', description: 'Conte a história de um dia em que algo inesperado aconteceu (em uma viagem, no trabalho ou na rua) usando "Als ich...", "Während...", "Plötzlich..." e "Zum Glück...".' },
      { day: 5, storageKey: 'de_semana-07_day_5', title: 'Dia 5: O Maior Aprendizado do Último Ano', description: 'Fale sobre um desafio que você superou recentemente: como você se sentia no começo ("Am Anfang hatte ich..."), o que percebeu com o tempo ("Mit der Zeit habe ich gemerkt, dass...") e o que aprendeu ("Dadurch habe ich gelernt...").' },
      { day: 6, storageKey: 'de_semana-07_day_6', title: 'Dia 6: Uma Viagem ou Dia Inesquecível', description: 'Narre em detalhes a melhor viagem ou o melhor fim de semana que você já viveu, combinando Perfekt (o que aconteceu) e Präteritum (como estava o clima, como você se sentia).' },
      { day: 7, storageKey: 'de_semana-07_day_7', title: 'Dia 7: Checkpoint B1 — Storytelling de 5 Minutos', description: 'Grave um áudio de 5 minutos contando duas histórias completas da sua vida (uma experiência marcante e um imprevisto resolvido), conectando tudo com fluidez de nível B1.', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay: Trocando Experiências de Vida e Histórias (40 min/dia)',
    roleplayPrompt: `Du bist ein neugieriger deutscher Gesprächspartner auf B1-Niveau. Wir unterhalten uns über Lebenserfahrungen, Reisen, Veränderungen und lustige oder unerwartete Geschichten aus der Vergangenheit.
Regeln:
1. Stelle mir Fragen mit "Hast du schon mal...?", "Warst du schon mal...?" und "Seit wann...?".
2. Wenn ich mit "Ja" antworte, frage nach Details ("Wann war das?", "Was ist genau passiert?", "Wie hast du dich in diesem Moment gefühlt?"), damit ich eine längere Geschichte mit Perfekt, Präteritum ("war", "hatte", "wollte") und Konnektoren ("als", "während", "plötzlich", "zum Glück") erzähle.
3. Korrigiere sanft meine Fehler bei "seit + Dativ" und beim Unterschied zwischen "als" und "wenn".
Starte jetzt mit deiner ersten Frage!`
  },

  // =========================================================================
  // SEMANA 08: SITUAÇÕES PRÁTICAS NA ALEMANHA, VIAGENS, SAÚDE E RECLAMAÇÕES EDUCADAS
  // =========================================================================
  {
    week: 8,
    module: 'A1-B1',
    slug: 'de-semana-08',
    badge: 'Semana 08 de 10 • Nível B1',
    level: 'B1',
    shortTitle: 'Vida Real na Alemanha',
    title: 'Semana 08: Situações Práticas na Alemanha (DB, Hotel, Médico, Bürgeramt) e Pedidos Educados',
    description: 'Domine imprevistos em viagens (Deutsche Bahn), consultas médicas, burocracia (Bürgeramt), reclamações educadas e perguntas indiretas.',
    goal: 'Ser capaz de resolver qualquer problema prático em um país de língua alemã: lidar com atrasos de trem da Deutsche Bahn (DB), explicar sintomas no médico, resolver burocracias em órgãos públicos (Bürgeramt/Behörde), fazer reclamações educadas usando Konjunktiv II ("Könnten Sie bitte...?", "Wäre es möglich...?") e perguntas indiretas com "ob".',
    specialTip: {
      title: 'Dicas de Ouro: Educação Máxima (Konjunktiv II) e Perguntas Indiretas ("ob")',
      items: [
        'Pedidos Super Educados na Alemanha: Em vez de usar o imperativo ou "Können Sie...", suba para o nível B1 usando "Könnten Sie bitte...?" (Você poderia, por favor...?), "Wäre es möglich, ... zu + Infinitiv?" (Seria possível...?) ou "Würden Sie mir bitte helfen?" (Você me ajudaria, por favor?). Isso abre portas em qualquer atendimento na Alemanha!',
        'Perguntas Indiretas (Indirekte Fragen): Quando começamos com "Könnten Sie mir sagen, ..." ou "Wissen Sie, ...", o verbo da pergunta vai para o FINAL! Se a pergunta não tiver pronome interrogativo (como wo, wann, wie), usamos "ob" (se): "Könnten Sie mir sagen, ob der Zug Verspätung hat?".',
        'Sobrevivência na Deutsche Bahn (DB): As 4 palavras mais importantes nas estações alemãs são: "die Verspätung" (o atraso), "der Anschlusszug" (o trem de conexão), "das Gleis" (a plataforma/trilho) e "ausfallen" ("Der Zug fällt heute leider aus" = O trem infelizmente foi cancelado hoje).',
        'No Médico e no Bürgeramt: Na Alemanha, você sempre precisa de um "Termin" (horário agendado): "Ich möchte gerne einen Termin vereinbaren" (marcar) ou "verschieben" (adiar/remarcar). Para o plano de saúde, tenha em mãos a "Krankenkassenkarte".'
      ]
    },
    chunkCategories: [
      {
        title: 'Viagens, Estação de Trem (Deutsche Bahn) e Hotel',
        items: [
          { id: 1, en: 'Entschuldigung, könnten Sie mir sagen, ob der ICE nach Berlin Verspätung hat?', pt: 'Com licença, o(a) senhor(a) poderia me dizer se o ICE para Berlim está atrasado?', note: 'Pergunta indireta com "ob" -> verbo "hat" no final!' },
          { id: 2, en: 'Ich habe leider meinen Anschlusszug verpasst, weil der erste Zug zu spät kam.', pt: 'Infelizmente perdi meu trem de conexão porque o primeiro trem chegou atrasado.', note: 'der Anschlusszug = trem de conexão' },
          { id: 3, en: 'Fällt der Zug komplett aus oder fährt er heute von einem anderen Gleis ab?', pt: 'O trem foi totalmente cancelado ou parte hoje de outra plataforma?', note: 'ausfallen = ser cancelado / abfahren = partir' },
          { id: 4, en: 'Darf ich mit meinem Ticket den nächsten Zug nehmen?', pt: 'Posso pegar o próximo trem com o meu bilhete?', note: 'Essencial quando a "Zugbindung" (vínculo ao trem) cai por atraso!' },
          { id: 5, en: 'Entschuldigung, in meinem Hotelzimmer funktioniert die Heizung leider nicht richtig.', pt: 'Com licença, no meu quarto de hotel o aquecedor infelizmente não está funcionando direito.', note: 'die Heizung = aquecedor / die Klimaanlage = ar-condicionado' },
          { id: 6, en: 'Wäre es möglich, ein anderes Zimmer zu bekommen?', pt: 'Seria possível conseguir um outro quarto?', note: 'Estrutura ouro: "Wäre es möglich, ... zu + Infinitiv?"' }
        ]
      },
      {
        title: 'Reclamações Educadas, Encomendas e Problemas Técnicos',
        items: [
          { id: 7, en: 'Es tut mir leid, dass ich störe, aber es gibt ein kleines Problem mit...', pt: 'Sinto muito incomodar, mas há um pequeno problema com...', note: 'Forma super educada de iniciar uma reclamação' },
          { id: 8, en: 'Ich glaube, hier liegt ein Missverständnis vor.', pt: 'Acho que há um mal-entendido aqui.', note: 'Expressão autêntica de nível B1/B2' },
          { id: 9, en: 'Ich habe letzte Woche etwas online bestellt, aber das Paket ist noch nicht angekommen.', pt: 'Encomendei algo online na semana passada, mas o pacote ainda não chegou.', note: 'bestellen = encomendar/pedir / das Paket = pacote' },
          { id: 10, en: 'Das Gerät ist leider beschädigt. Kann ich es umtauschen oder mein Geld zurückbekommen?', pt: 'O aparelho infelizmente está danificado. Posso trocá-lo ou receber meu dinheiro de volta?', note: 'umtauschen = trocar / beschädigt = danificado' },
          { id: 11, en: 'Könnten Sie das bitte noch einmal für mich überprüfen?', pt: 'O(A) senhor(a) poderia verificar isso mais uma vez para mim, por favor?', note: 'überprüfen = verificar / checar' },
          { id: 12, en: 'Vielen Dank für Ihre Geduld und Ihre Hilfe!', pt: 'Muito obrigado(a) pela sua paciência e pela sua ajuda!', note: 'Garante a simpatia de qualquer atendente' }
        ]
      },
      {
        title: 'Consultório Médico, Farmácia e Bem-Estar',
        items: [
          { id: 13, en: 'Guten Tag, ich fühle mich seit gestern nicht wohl und brauche dringend einen Arzttermin.', pt: 'Bom dia, não me sinto bem desde ontem e preciso urgentemente de uma consulta médica.', note: 'sich wohlfühlen = sentir-se bem' },
          { id: 14, en: 'Ich habe starke Kopfschmerzen, Halsschmerzen und leichtes Fieber.', pt: 'Estou com forte dor de cabeça, dor de garganta e febre leve.', note: '-schmerzen (sempre no plural para dores desse tipo)' },
          { id: 15, en: 'Seit drei Tagen habe ich Husten und mir ist oft schwindelig.', pt: 'Há três dias estou com tosse e muitas vezes sinto tontura.', note: '"Mir ist schwindelig / schlecht" (sempre com Dativ "mir"!)' },
          { id: 16, en: 'Könnten Sie mir bitte etwas gegen die Schmerzen verschreiben?', pt: 'O(A) senhor(a) poderia me receitar algo contra as dores, por favor?', note: 'verschreiben = receitar / das Rezept = receita médica' },
          { id: 17, en: 'Ich brauche bitte auch eine Krankschreibung für meinen Arbeitgeber.', pt: 'Preciso também, por favor, de um atestado médico para o meu empregador.', note: 'die Krankschreibung / Arbeitsunfähigkeitsbescheinigung (AU)' },
          { id: 18, en: 'Wie oft am Tag soll ich dieses Medikament einnehmen?', pt: 'Quantas vezes ao dia devo tomar este medicamento?', note: 'einnehmen = tomar (remédio) / Gute Besserung! = Melhoras!' }
        ]
      },
      {
        title: 'Burocracia na Alemanha (Bürgeramt, Contratos e Agendamentos)',
        items: [
          { id: 19, en: 'Ich bin neu nach Deutschland gezogen und möchte meinen Wohnsitz anmelden.', pt: 'Mudei-me recentemente para a Alemanha e gostaria de registrar meu endereço.', note: 'die Anmeldung = o famoso registro de endereço no Bürgeramt!' },
          { id: 20, en: 'Welche Unterlagen muss ich zu dem Termin mitbringen?', pt: 'Quais documentos/papéis preciso levar para o agendamento?', note: 'die Unterlagen (plural) = documentos / documentação' },
          { id: 21, en: 'Ich habe einen Termin um zehn Uhr, aber mir ist leider kurzfristig etwas dazwischengekommen.', pt: 'Tenho um horário às 10h, mas infelizmente surgiu um imprevisto de última hora.', note: 'Expressão nativa perfeita: "Mir ist etwas dazwischengekommen!"' },
          { id: 22, en: 'Wäre es möglich, den Termin auf nächste Woche zu verschieben?', pt: 'Seria possível remarcar/adiar o horário para a semana que vem?', note: 'einen Termin vereinbaren (marcar) / verschieben (adiar) / absagen (cancelar)' },
          { id: 23, en: 'Wo muss ich dieses Formular unterschreiben?', pt: 'Onde preciso assinar este formulário?', note: 'unterschreiben = assinar / die Unterschrift = assinatura' },
          { id: 24, en: 'Könnten Sie mir bitte erklären, wie das genau funktioniert?', pt: 'O(A) senhor(a) poderia me explicar como isso funciona exatamente?', note: 'Pergunta indireta com "wie" -> verbo "funktioniert" no final' },
          { id: 25, en: 'Ich möchte meinen Vertrag fristgerecht zum Monatsende kündigen.', pt: 'Gostaria de cancelar meu contrato dentro do prazo para o final do mês.', note: 'kündigen = cancelar/rescindir contrato / fristgerecht = dentro do prazo' }
        ]
      }
    ],
    scripts: [
      {
        id: 'de-w8-a',
        title: 'Script A: Resolvendo um Problema no Hotel e na Estação (DB)',
        subtitle: 'Dias 1 a 3 • Pedidos educados com Konjunktiv II e perguntas indiretas',
        lines: [
          {
            text: 'Guten Abend, es tut mir leid, dass ich störe, aber ich habe eine kurze Frage. Ich bin gerade erst angekommen, weil mein Zug fast zwei Stunden Verspätung hatte und ich meinen Anschlusszug verpasst habe. Leider habe ich jetzt gemerkt, dass in meinem Zimmer die Heizung nicht richtig funktioniert und es ziemlich kalt ist. Wäre es vielleicht möglich, ein anderes Zimmer zu bekommen? Und könnten Sie mir außerdem sagen, ob es hier in der Nähe noch eine Apotheke gibt, die geöffnet hat? Vielen Dank für Ihre Hilfe!'
          }
        ]
      },
      {
        id: 'de-w8-b',
        title: 'Script B: No Consultório Médico e Remarcando um Compromisso',
        subtitle: 'Dias 4 a 7 • Explicando sintomas e usando expressões da vida real na Alemanha',
        lines: [
          { speaker: 'A', text: 'Guten Tag! Was fehlt Ihnen denn heute? Seit wann haben Sie die Beschwerden?' },
          { speaker: 'B', text: 'Guten Tag, Frau Doktor. Ich fühle mich seit drei Tagen überhaupt nicht wohl. Ich habe starke Halsschmerzen, Husten und leichtes Fieber. Außerdem ist mir morgens oft schwindelig.' },
          { speaker: 'A', text: 'Ich untersuche Sie gleich. Ich verschreibe Ihnen ein Medikament aus der Apotheke und schreibe Sie für den Rest der Woche krank.' },
          { speaker: 'B', text: 'Vielen Dank! Könnten Sie mir bitte eine Krankschreibung für meinen Arbeitgeber ausstellen? Ich muss heute auch noch beim Bürgeramt anrufen, um meinen Termin auf nächste Woche zu verschieben.' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'de_semana-08_day_1', title: 'Dia 1: Sobrevivência na Deutsche Bahn (Trem Atrasado)', description: 'Simule que seu trem atrasou 90 minutos e você perdeu a conexão (Anschlusszug): explique a situação no balcão da DB e faça 3 perguntas indiretas educadas ("Könnten Sie mir sagen, ob / wann / von welchem Gleis...").' },
      { day: 2, storageKey: 'de_semana-08_day_2', title: 'Dia 2: Reclamação Educada em Hotel ou Loja Online', description: 'Simule duas situações: (1) pedir troca de quarto no hotel porque o aquecedor/Wi-Fi não funciona; (2) reclamar de um produto que chegou atrasado ou danificado ("beschädigt") pedindo troca ("umtauschen").' },
      { day: 3, storageKey: 'de_semana-08_day_3', title: 'Dia 3: Consulta Médica na Alemanha', description: 'Explique ao médico como você está se sentindo, há quantos dias tem os sintomas ("seit drei Tagen"), peça uma receita ("Rezept") e um atestado para o trabalho ("Krankschreibung").' },
      { day: 4, storageKey: 'de_semana-08_day_4', title: 'Dia 4: No Bürgeramt (Anmeldung e Documentos)', description: 'Simule a chegada ao Bürgeramt para fazer o registro de endereço (Wohnsitz anmelden): apresente seus documentos (Unterlagen), pergunte onde assinar e tire dúvidas educadamente.' },
      { day: 5, storageKey: 'de_semana-08_day_5', title: 'Dia 5: Imprevisto de Última Hora ("Mir ist etwas dazwischengekommen")', description: 'Grave uma mensagem de voz formal ligando para um consultório ou empresa para explicar que surgiu um imprevisto e pedir para adiar seu horário ("den Termin auf nächste Woche verschieben").' },
      { day: 6, storageKey: 'de_semana-08_day_6', title: 'Dia 6: Transformando 8 Frases Diretas em Pedidos B1', description: 'Pegue 8 pedidos diretos do dia a dia e fale todos usando Konjunktiv II ("Könnten Sie bitte...", "Wäre es möglich...", "Würden Sie mir sagen, ob...").' },
      { day: 7, storageKey: 'de_semana-08_day_7', title: 'Dia 7: Checkpoint B1 — Maratona de Resolução de Problemas', description: 'Grave um áudio de 5 minutos resolvendo 3 imprevistos seguidos na Alemanha (trem cancelado, problema no hotel e consulta médica/Bürgeramt) sem travar!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay: Simulador de Vida Real na Alemanha (40 min/dia)',
    roleplayPrompt: `Du spielst nacheinander vier typische Rollen im deutschen Alltag auf B1-Niveau (immer per "Sie"):
Szene 1: Mitarbeiter am Info-Schalter der Deutschen Bahn (mein Zug ist ausgefallen und ich habe meinen Anschlusszug verpasst).
Szene 2: Rezeptionist in einem Hotel in München (die Heizung und das WLAN in meinem Zimmer funktionieren nicht).
Szene 3: Ärztin in einer Praxis (ich bin erkältet, habe Fieber und brauche ein Rezept sowie eine Krankschreibung).
Szene 4: Sachbearbeiter im Bürgeramt (ich möchte meinen Wohnsitz anmelden, aber ein Dokument fehlt noch).

Regeln:
1. Führe mich durch eine Szene nach der anderen. Reagiere realistisch und freundlich, aber stelle Rückfragen, damit ich das Problem genau erklären und höfliche Bitten im Konjunktiv II ("Könnten Sie...", "Wäre es möglich...") sowie indirekte Fragen ("ob...") benutzen muss.
2. Korrigiere sanft meine Grammatik am Ende jeder Szene.
Beginnen wir mit Szene 1 am Bahnhof!`
  },

  // =========================================================================
  // SEMANA 09: TRABALHO, CARREIRA, KONJUNKTIV II (HIPÓTESES) E VERBOS COM PREPOSIÇÃO
  // =========================================================================
  {
    week: 9,
    module: 'A1-B1',
    slug: 'de-semana-09',
    badge: 'Semana 09 de 10 • Nível B1',
    level: 'B1',
    shortTitle: 'Carreira & Hipóteses',
    title: 'Semana 09: Trabalho, Entrevistas, Hipóteses (Konjunktiv II) e Verbos com Preposição',
    description: 'Comunique-se em ambiente profissional, fale sobre hipóteses (Wenn ich ... hätte/wäre, würde ich...) e domine Verben mit Präpositionen.',
    goal: 'Falar com confiança sobre carreira, entrevistas de emprego e reuniões em alemão, construir frases condicionais hipotéticas usando o Konjunktiv II ("Wenn ich mehr Zeit hätte, würde ich..."), dominar os verbos com preposição mais cobrados no B1 (sich freuen auf/über, warten auf, denken an) + pronomes "darauf/worauf" e explicar qualquer palavra que esquecer (Umschreibung).',
    specialTip: {
      title: 'Dicas de Ouro: Konjunktiv II (Hipóteses) e Verbos com Preposição (Pronominaladverbien)',
      items: [
        'Hipóteses e Sonhos (Konjunktiv II): Para falar de situações imaginárias ("Se eu tivesse...", "Se eu fosse...", "Eu faria..."), usamos "hätte" (teria), "wäre" (seria/estaria) e "würde + Infinitiv" (faria): "Wenn ich mehr Freizeit hätte, würde ich öfter reisen." / "An deiner Stelle würde ich..." (No seu lugar, eu...).',
        'Sich freuen AUF vs. ÜBER: Esse é um clássico das provas B1! "Sich freuen AUF (+ Akkusativ)" é estar ansioso por algo que AINDA VAI acontecer no futuro ("Ich freue mich auf das Wochenende"). Já "sich freuen ÜBER (+ Akkusativ)" é ficar feliz com algo que JÁ aconteceu ou presente recebido ("Ich freue mich über dein Geschenk").',
        'Da(r)+Preposição e Wo(r)+Preposição: Para coisas/ideias (não pessoas!), unimos "da-" ou "wo-" com a preposição: warten auf -> "Worauf wartest du?" (O que você está esperando?) / "Ich freue mich schon sehr darauf!" (Já estou muito ansioso por isso!). Para pessoas, usa-se a preposição normal: "Auf wen wartest du?".',
        'Umschreibung (Como Não Travar Quando Esquecer uma Palavra): Se esquecer como se diz uma palavra em alemão, use orações relativas simples: "Mir fällt das genaue Wort gerade nicht ein, aber das ist ein Gerät, mit dem man..." (Não me vem a palavra exata agora, mas é um aparelho com o qual a gente...).'
      ]
    },
    chunkCategories: [
      {
        title: 'Trabalho, Carreira, Entrevistas e Reuniões (Berufsdeutsch B1)',
        items: [
          { id: 1, en: 'In meiner aktuellen Position bin ich verantwortlich für...', pt: 'Na minha posição atual, sou responsável por...', note: 'verantwortlich sein für + Akkusativ' },
          { id: 2, en: 'Zu meinen Hauptaufgaben gehört es, Projekte zu planen und Kunden zu beraten.', pt: 'Entre as minhas principais tarefas está planejar projetos e assessorar clientes.', note: 'Estrutura excelente para entrevistas de emprego!' },
          { id: 3, en: 'Ich habe über fünf Jahre Berufserfahrung im Bereich...', pt: 'Tenho mais de cinco anos de experiência profissional na área de...', note: 'die Berufserfahrung = experiência profissional' },
          { id: 4, en: 'Meine größte Stärke ist, dass ich sehr zuverlässig und teamfähig bin.', pt: 'Meu maior ponto forte é que sou muito confiável e sei trabalhar em equipe.', note: 'zuverlässig = confiável / teamfähig = bom em equipe' },
          { id: 5, en: 'Könnten Sie mir in der Besprechung kurz ein Update zu dem Projekt geben?', pt: 'Você poderia me dar uma breve atualização sobre o projeto na reunião?', note: 'die Besprechung / das Meeting = reunião' },
          { id: 6, en: 'Ich schicke Ihnen im Anschluss eine kurze Zusammenfassung per E-Mail.', pt: 'Envio para o(a) senhor(a) em seguida um breve resumo por e-mail.', note: 'im Anschluss = logo após / em seguida' }
        ]
      },
      {
        title: 'Hipóteses, Conselhos e Desejos (Konjunktiv II)',
        items: [
          { id: 7, en: 'Wenn ich mehr Freizeit hätte, würde ich noch eine weitere Sprache lernen.', pt: 'Se eu tivesse mais tempo livre, eu aprenderia mais um idioma.', note: 'Konjunktiv II: hätte (no final da 1ª oração) + würde (início da 2ª)!' },
          { id: 8, en: 'Wenn ich jetzt in Deutschland wäre, würde ich jeden Tag in einer Bäckerei frühstücken.', pt: 'Se eu estivesse na Alemanha agora, tomaria café da manhã numa padaria todos os dias.', note: 'wäre = estivesse / fosse' },
          { id: 9, en: 'An deiner Stelle würde ich mir nicht so viele Sorgen machen.', pt: 'No seu lugar / Se eu fosse você, eu não me preocuparia tanto.', note: 'Formal: "An Ihrer Stelle würde ich..."' },
          { id: 10, en: 'Es wäre super, wenn wir nächste Woche darüber sprechen könnten.', pt: 'Seria ótimo se nós pudéssemos conversar sobre isso na semana que vem.', note: 'könnten = pudéssemos (Konjunktiv II de können)' },
          { id: 11, en: 'Am liebsten würde ich in einem internationalen Team arbeiten.', pt: 'O que eu mais gostaria seria trabalhar em uma equipe internacional.', note: '"Am liebsten würde ich..." = Meu maior desejo seria...' },
          { id: 12, en: 'Was würdest du tun, wenn du im Lotto gewinnen würdest?', pt: 'O que você faria se ganhasse na loteria?', note: 'Pergunta clássica de conversação B1' }
        ]
      },
      {
        title: 'Verbos com Preposição (Verben mit Präpositionen & Darauf/Worauf)',
        items: [
          { id: 13, en: 'Ich freue mich schon sehr auf meinen nächsten Urlaub!', pt: 'Já estou muito ansioso(a) pelas minhas próximas férias!', note: 'sich freuen AUF (+ Akk.) = futuro' },
          { id: 14, en: 'Ich habe mich sehr über deine Nachricht gefreut.', pt: 'Fiquei muito feliz com a sua mensagem.', note: 'sich freuen ÜBER (+ Akk.) = presente/passado' },
          { id: 15, en: 'Ich interessiere mich sehr für Technologie und fremde Kulturen.', pt: 'Eu me interesso muito por tecnologia e culturas estrangeiras.', note: 'sich interessieren FÜR (+ Akk.)' },
          { id: 16, en: 'Ich bewerbe mich nächste Woche um eine neue Stelle in Deutschland.', pt: 'Vou me candidatar na semana que vem a uma nova vaga na Alemanha.', note: 'sich bewerben UM (+ Akk.) = candidatar-se a uma vaga' },
          { id: 17, en: 'Worauf wartest du? — Ich warte auf die Antwort vom Kunden.', pt: 'O que você está esperando? — Estou esperando a resposta do cliente.', note: 'warten AUF (+ Akk.) -> Worauf? / Darauf!' },
          { id: 18, en: 'Das hängt ganz vom Wetter und von unserem Budget ab.', pt: 'Isso depende totalmente do clima e do nosso orçamento.', note: 'abhängen VON (+ Dativ)' },
          { id: 19, en: 'Wir müssen uns heute unbedingt auf das Wichtigste konzentrieren.', pt: 'Precisamos nos concentrar hoje, sem falta, no que é mais importante.', note: 'sich konzentrieren AUF (+ Akk.)' }
        ]
      },
      {
        title: 'Paraphrasing (Umschreibung): Como Explicar Qualquer Palavra sem Travar',
        items: [
          { id: 20, en: 'Mir fällt das deutsche Wort gerade nicht ein, aber ich meine...', pt: 'Não me vem à cabeça a palavra em alemão agora, mas eu quero dizer...', note: 'Frase salva-vidas para exames orais!' },
          { id: 21, en: 'Das ist ein Gegenstand, den man benutzt, wenn man...', pt: 'É um objeto que a gente usa quando...', note: 'Oração relativa: "den man benutzt"' },
          { id: 22, en: 'Das ist eine Person, deren Aufgabe es ist, Menschen zu helfen.', pt: 'É uma pessoa cuja tarefa é ajudar as pessoas.', note: 'Perfeito para descrever profissões' },
          { id: 23, en: 'Das ist ein Ort, wo man Dokumente beantragen kann.', pt: 'É um lugar onde se pode solicitar documentos.', note: 'Perfeito para explicar locais (ex: Bürgeramt, Apotheke)' },
          { id: 24, en: 'Mit anderen Worten: Es geht darum, eine gute Lösung zu finden.', pt: 'Em outras palavras: trata-se de encontrar uma boa solução.', note: '"Es geht um..." / "Es geht darum, ... zu..." = Trata-se de...' },
          { id: 25, en: 'Genau das habe ich gemeint! Danke für die Hilfe.', pt: 'Era exatamente isso que eu queria dizer! Obrigado(a) pela ajuda.', note: 'Ótimo para retomar o fluxo da conversa' }
        ]
      }
    ],
    scripts: [
      {
        id: 'de-w9-a',
        title: 'Script A: Apresentação Profissional e Objetivos de Carreira',
        subtitle: 'Dias 1 a 3 • Vocabulário de trabalho, verbos com preposição e Konjunktiv II',
        lines: [
          {
            text: 'In meiner aktuellen Position bin ich verantwortlich für die Planung und Organisation von Projekten. Zu meinen Hauptaufgaben gehört es, Probleme schnell zu lösen und eng mit dem Team zusammenzuarbeiten. Ich interessiere mich sehr für internationale Projekte, und genau deshalb lerne ich intensiv Deutsch. Wenn ich mein B1-Zertifikat schon in der Tasche hätte, würde ich mich sofort um eine Stelle bei einem deutschen Unternehmen bewerben. Ich freue mich schon sehr darauf, mein Deutsch bald auch im Berufsalltag einzusetzen!'
          }
        ]
      },
      {
        id: 'de-w9-b',
        title: 'Script B: Conversa entre Colegas (Conselhos e Hipóteses)',
        subtitle: 'Dias 4 a 7 • Usando "An deiner Stelle würde ich..." e Umschreibung',
        lines: [
          { speaker: 'A', text: 'Ich überlege gerade, ob ich mich um die neue Stelle in München bewerben soll. Was würdest du an meiner Stelle tun?' },
          { speaker: 'B', text: 'Also, an deiner Stelle würde ich das auf jeden Fall ausprobieren! Wenn ich diese Chance hätte, würde ich nicht lange zögern. Worauf wartest du denn noch?' },
          { speaker: 'A', text: 'Na ja, ich muss zuerst noch dieses Dokument vorbereiten... Ach, mir fällt das genaue Wort auf Deutsch gerade nicht ein, aber das ist die Übersicht, in der alle meine bisherigen Jobs und mein Studium stehen.' },
          { speaker: 'B', text: 'Ah, du meinst den Lebenslauf! Wenn du möchtest, helfe ich dir heute Abend dabei.' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'de_semana-09_day_1', title: 'Dia 1: Sua Apresentação Profissional (Vorstellungsgespräch)', description: 'Fale por 3 minutos sobre sua profissão ou área de estudos: pelo que você é responsável ("verantwortlich für"), suas principais tarefas ("Zu meinen Hauptaufgaben gehört...") e seus pontos fortes ("Meine größte Stärke ist...").' },
      { day: 2, storageKey: 'de_semana-09_day_2', title: 'Dia 2: E Se...? (5 Cenários com Konjunktiv II)', description: 'Responda em voz alta: O que você faria se (1) tivesse mais tempo livre, (2) morasse na Alemanha hoje, (3) ganhasse na loteria, (4) pudesse trabalhar de qualquer lugar do mundo e (5) falasse 5 idiomas?' },
      { day: 3, storageKey: 'de_semana-09_day_3', title: 'Dia 3: Dando Conselhos ("An deiner Stelle würde ich...")', description: 'Dê conselhos completos em alemão para 3 amigos: um que está estressado no trabalho, um que quer mudar de carreira e um que tem medo de falar alemão em público.' },
      { day: 4, storageKey: 'de_semana-09_day_4', title: 'Dia 4: Dominando Verbos com Preposição', description: 'Crie uma história pessoal usando obrigatoriamente: "sich freuen auf", "sich freuen über", "sich interessieren für", "warten auf", "sich konzentrieren auf" e "abhängen von" (incluindo "darauf" e "dafür").' },
      { day: 5, storageKey: 'de_semana-09_day_5', title: 'Dia 5: Jogo do Paraphrasing (Explicando 6 Palavras)', description: 'Sem dizer o nome da palavra principal, explique em alemão o que são: (1) der Kühlschrank (geladeira), (2) der Reisepass (passaporte), (3) der Lebenslauf (currículo), (4) die Apotheke, (5) der Zahnarzt (dentista) e (6) der Regenschirm (guarda-chuva).' },
      { day: 6, storageKey: 'de_semana-09_day_6', title: 'Dia 6: Atualização em Reunião ou E-mail Falado', description: 'Simule que está em uma reunião de equipe na Alemanha: explique no que trabalhou esta semana, no que está se concentrando hoje e peça feedback aos colegas usando Konjunktiv II.' },
      { day: 7, storageKey: 'de_semana-09_day_7', title: 'Dia 7: Checkpoint B1 — Simulação de Entrevista de Emprego na Alemanha', description: 'Grave um áudio de 5 minutos respondendo às 4 perguntas clássicas de entrevista em alemão: quem você é, sua experiência, por que quer trabalhar na Alemanha e onde se vê em 3 anos.', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay: Entrevista de Emprego e Coaching de Carreira B1 (40 min/dia)',
    roleplayPrompt: `Du bist Personalmanager (HR-Manager) bei einem modernen Unternehmen in Deutschland und führst ein freundliches Vorstellungsgespräch auf B1-Niveau mit mir (per "Sie").
Regeln:
1. Stelle mir typische Fragen zu meinem beruflichen Hintergrund, meinen Hauptaufgaben, meinen Stärken und warum ich mich für diese Stelle interessiere.
2. Stelle mir auch hypothetische Fragen im Konjunktiv II (z. B. "Was würden Sie tun, wenn es im Team einen Konflikt gäbe?", "Wo würden Sie am liebsten arbeiten, wenn Sie frei wählen könnten?").
3. Frage mich zwischendurch nach der Bedeutung von ein oder zwei Begriffen, damit ich das Umschreiben ("Das ist etwas, womit man...") üben kann.
4. Gib mir nach jeder Antwort kurzes Feedback zu meinem Ausdruck und meinen Verben mit Präpositionen.
Beginnen wir jetzt mit dem Gespräch!`
  },

  // =========================================================================
  // SEMANA 10: CONSOLIDAÇÃO B1, ARGUMENTAÇÃO PRO/CONTRA E SIMULAÇÃO EXAME GOETHE/TELC B1
  // =========================================================================
  {
    week: 10,
    module: 'A1-B1',
    slug: 'de-semana-10',
    badge: 'Semana 10 de 10 • Consolidação B1',
    level: 'Consolidação B1',
    shortTitle: 'Fluência & Exame B1',
    title: 'Semana 10: Dominando a Conversação B1, Argumentação (Einerseits... andererseits) e Exame Oral Goethe/telc B1',
    description: 'Conectores duplos, planejamento conjunto, apresentação estruturada de tema e simulação completa da prova oral B1 (Teil 1, 2 e 3).',
    goal: 'Consolidar toda a fluência adquirida nas 10 semanas: usar conectores duplos de nível B1+ (einerseits... andererseits, sowohl... als auch, zwar... aber), planejar atividades em dupla, estruturar uma apresentação completa de 3 minutos (Goethe/telc B1 Sprechen Teil 2) e realizar a Simulação Completa de Certificação B1.',
    specialTip: {
      title: 'Dicas de Ouro: Como Funciona e Como Brilhar no Exame Oral Goethe / telc B1',
      items: [
        'Estrutura Oficial da Prova Oral B1 (Sprechen): O exame oral B1 tem 3 partes clássicas: Teil 1 — Gemeinsam etwas planen (planejar algo junto com um parceiro: uma viagem, uma festa, visitar um amigo no hospital); Teil 2 — Ein Thema präsentieren (apresentar um tema estruturado por 3 minutos com introdução, experiência pessoal, situação no seu país, prós/contras e conclusão); Teil 3 — Über das Thema sprechen (responder perguntas e reagir à apresentação).',
        'Conectores Duplos que Impressionam Examinadores (Zweiteilige Konnektoren): Use "Zwar ..., aber ..." (É verdade que..., mas...), "Einerseits ..., andererseits ..." (Por um lado..., por outro lado...) e "Nicht nur ..., sondern auch ..." (Não apenas..., mas também...). Isso garante nota máxima em coesão no nível B1!',
        'Fórmula da Apresentação Perfeita (Teil 2): Siga sempre os 5 passos: (1) "In meiner Präsentation geht es um das Thema..." -> (2) "Zuerst möchte ich von meinen persönlichen Erfahrungen erzählen..." -> (3) "In meinem Heimatland Brasilien ist es so, dass..." -> (4) "Einerseits hat das den Vorteil, dass..., andererseits..." -> (5) "Zusammenfassend lässt sich sagen, dass...".',
        'Consistência Acima da Perfeição: No nível B1, você NÃO precisa acertar 100% das declinações de adjetivos! O que aprova e gera fluência real é manter o fluxo da fala, colocar os verbos nas posições certas (Posição 2 ou Final), reagir naturalmente ao parceiro e se fazer entender com clareza.'
      ]
    },
    chunkCategories: [
      {
        title: 'Exame B1 Teil 1: Planejando Algo Juntos (Gemeinsam etwas planen)',
        items: [
          { id: 1, en: 'Wir sollen ja gemeinsam die Überraschungsparty für unseren Kollegen planen. Hast du schon eine Idee?', pt: 'Nós temos que planejar juntos a festa surpresa para o nosso colega. Você já tem alguma ideia?', note: 'Abertura perfeita para o Teil 1 do exame B1' },
          { id: 2, en: 'Ich schlage vor, dass wir uns am Samstagabend treffen.', pt: 'Eu sugiro que nós nos encontremos no sábado à noite.', note: 'vorschlagen = sugerir / propor' },
          { id: 3, en: 'Wie wäre es, wenn wir mit dem Zug fahren würden? Das ist entspannter.', pt: 'Que tal se nós fôssemos de trem? É mais tranquilo.', note: '"Wie wäre es, wenn...?" = Que tal se...?' },
          { id: 4, en: 'Das ist ein super Vorschlag! Ich kann mich gerne um das Essen und die Getränke kümmern.', pt: 'Essa é uma ótima sugestão! Eu posso cuidar com prazer da comida e das bebidas.', note: 'sich kümmern UM (+ Akk.) = cuidar de / encarregar-se de' },
          { id: 5, en: 'Sollen wir uns die Kosten einfach teilen?', pt: 'Vamos simplesmente dividir os custos?', note: 'sich die Kosten teilen = dividir os custos' },
          { id: 6, en: 'Perfekt, dann haben wir alles geklärt und sind uns einig!', pt: 'Perfeito, então esclarecemos tudo e estamos de acordo!', note: 'Fechamento de ouro para o Teil 1!' }
        ]
      },
      {
        title: 'Exame B1 Teil 2: Estruturando uma Apresentação (Ein Thema präsentieren)',
        items: [
          { id: 7, en: 'In meiner heutigen Präsentation geht es um das Thema „...".', pt: 'Na minha apresentação de hoje, trata-se do tema "...".', note: 'Frase 1 obrigatória do Teil 2' },
          { id: 8, en: 'Zuerst möchte ich von meinen persönlichen Erfahrungen erzählen.', pt: 'Primeiro, gostaria de contar sobre as minhas experiências pessoais.', note: 'Tópico 1 do slide do exame' },
          { id: 9, en: 'Danach beschreibe ich, welche Rolle dieses Thema in meinem Heimatland Brasilien spielt.', pt: 'Depois, descrevo qual papel esse tema desempenha no meu país natal, o Brasil.', note: 'Tópico 2 obrigatório em todas as provas Goethe/telc B1!' },
          { id: 10, en: 'Anschließend nenne ich die Vor- und Nachteile und sage meine Meinung dazu.', pt: 'Em seguida, cito as vantagens e desvantagens e digo minha opinião sobre isso.', note: 'Tópico 3 do slide' },
          { id: 11, en: 'Zusammenfassend lässt sich sagen, dass...', pt: 'Resumindo, pode-se dizer que...', note: 'Conclusão elegante de nível B1/B2' },
          { id: 12, en: 'Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen zu meiner Präsentation?', pt: 'Muito obrigado(a) pela sua atenção! O(A) senhor(a) ainda tem perguntas sobre a minha apresentação?', note: 'Ponte direta para o Teil 3!' }
        ]
      },
      {
        title: 'Conectores Duplos de Alto Nível (Zweiteilige Konnektoren)',
        items: [
          { id: 13, en: 'Einerseits spart man dadurch viel Zeit, andererseits kostet es mehr Geld.', pt: 'Por um lado economiza-se muito tempo com isso; por outro lado, custa mais dinheiro.', note: 'Após "Einerseits" e "andererseits", o verbo vem logo em seguida!' },
          { id: 14, en: 'Zwar ist Deutsch am Anfang nicht einfach, aber es lohnt sich auf jeden Fall.', pt: 'É verdade que o alemão não é fácil no começo, mas vale a pena de qualquer forma.', note: 'zwar ..., aber ... + sich lohnen (valer a pena)' },
          { id: 15, en: 'Das ist nicht nur gut für die Gesundheit, sondern macht auch großen Spaß.', pt: 'Isso não é apenas bom para a saúde, mas também é muito divertido.', note: 'nicht nur ..., sondern auch ...' },
          { id: 16, en: 'Sowohl junge Leute als auch ältere Menschen nutzen heute täglich das Smartphone.', pt: 'Tanto os jovens quanto as pessoas mais velhas usam hoje o smartphone diariamente.', note: 'sowohl ... als auch ... = tanto X quanto Y' },
          { id: 17, en: 'Entweder fahren wir zusammen im Auto, oder wir nehmen die Bahn.', pt: 'Ou vamos juntos de carro, ou pegamos o trem.', note: 'entweder ... oder ... = ou X ou Y' },
          { id: 18, en: 'Im Großen und Ganzen überwiegen meiner Meinung nach die Vorteile.', pt: 'No geral / De modo geral, na minha opinião as vantagens prevalecem.', note: 'überwiegen = prevalecer / superar' }
        ]
      },
      {
        title: 'Expressões Idiomáticas Naturais e Celebração da Evolução B1',
        items: [
          { id: 19, en: 'Übung macht den Meister!', pt: 'A prática leva à perfeição!', note: 'Provérbio alemão clássico' },
          { id: 20, en: 'Am Ende des Tages zählt vor allem die Kontinuität.', pt: 'No fim das contas, o que conta acima de tudo é a consistência/continuidade.', note: 'Excelente para concluir reflexões' },
          { id: 21, en: 'Ich drücke dir die Daumen für deine Prüfung!', pt: 'Estou torcendo por você (cruzando os dedos/apertando os polegares) na sua prova!', note: 'Na Alemanha aperta-se os polegares ("die Daumen drücken") para dar sorte!' },
          { id: 22, en: 'Das liegt mir sehr am Herzen.', pt: 'Isso é muito importante / caro para mim (mora no meu coração).', note: 'Expressão idiomática linda para falar de projetos ou valores' },
          { id: 23, en: 'Schritt für Schritt komme ich meinem Ziel immer näher.', pt: 'Passo a passo, chego cada vez mais perto do meu objetivo.', note: 'näherkommen + Dativ (meinem Ziel)' },
          { id: 24, en: 'Im Vergleich zu Woche eins kann ich mich heute viel freier auf Deutsch ausdrücken.', pt: 'Comparado à semana um, hoje consigo me expressar com muito mais liberdade em alemão.', note: 'sich ausdrücken = expressar-se' },
          { id: 25, en: 'Ich bin wirklich stolz darauf, wie weit ich in zehn Wochen gekommen bin!', pt: 'Estou realmente orgulhoso(a) de quão longe cheguei em dez semanas!', note: 'stolz sein AUF (+ Akk.) -> stolz darauf, wie...' }
        ]
      }
    ],
    scripts: [
      {
        id: 'de-w10-a',
        title: 'Script A: Apresentação Modelo do Exame B1 — Teil 2 (Tema: Fremdsprachen lernen)',
        subtitle: 'Dias 1 a 3 • Estrutura completa oficial Goethe/telc B1 com conectores duplos',
        lines: [
          {
            text: 'In meiner heutigen Präsentation geht es um das Thema „Wie lernt man am besten eine Fremdsprache?". Zuerst möchte ich von meinen persönlichen Erfahrungen erzählen. Ich lerne seit zehn Wochen intensiv Deutsch, indem ich jeden Tag ganze Sätze laut spreche. In meinem Heimatland Brasilien lernen viele Menschen Englisch oder Deutsch, weil das nicht nur für die Karriere wichtig ist, sondern auch neue Türen öffnet. Einerseits kann man heute mit Apps und KI super flexibel zu Hause lernen, andererseits fehlt dabei manchmal die Disziplin. Zusammenfassend lässt sich sagen, dass tägliches Sprechen der Schlüssel zum Erfolg ist. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?'
          }
        ]
      },
      {
        id: 'de-w10-b',
        title: 'Script B: Diálogo Modelo do Exame B1 — Teil 1 (Gemeinsam einen Ausflug planen)',
        subtitle: 'Dias 4 a 7 • Planejamento colaborativo com sugestões, acordos e divisão de tarefas',
        lines: [
          { speaker: 'A', text: 'Hallo! Wir wollen ja am nächsten Wochenende gemeinsam einen Tagesausflug an den See machen. Sollen wir kurz planen, wann wir losfahren und was wir mitnehmen?' },
          { speaker: 'B', text: 'Ja, sehr gerne! Ich schlage vor, dass wir am Samstagmorgen gegen neun Uhr starten. Wie wäre es, wenn wir mit dem Zug fahren würden? Mit dem Bayernticket ist das ziemlich günstig.' },
          { speaker: 'A', text: 'Das ist ein super Vorschlag! Dann müssen wir keinen Parkplatz suchen. Und was machen wir mit dem Essen? Wollen wir dort ein Picknick machen?' },
          { speaker: 'B', text: 'Gute Idee! Ich kann mich gerne um belegte Brötchen und Obst kümmern. Bringst du dann die Getränke und eine Decke mit?' },
          { speaker: 'A', text: 'Ja, klar, das mache ich! Perfekt, dann haben wir alles geklärt. Ich freue mich schon sehr auf Samstag!' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'de_semana-10_day_1', title: 'Dia 1: Treino de Conectores Duplos (Zweiteilige Konnektoren)', description: 'Crie uma argumentação de 3 minutos sobre "Morar no Exterior" usando obrigatoriamente: "Einerseits..., andererseits...", "Zwar..., aber...", "Nicht nur..., sondern auch..." e "Sowohl... als auch...".' },
      { day: 2, storageKey: 'de_semana-10_day_2', title: 'Dia 2: Simulação Teil 1 — Gemeinsam etwas planen', description: 'Simule em voz alta os dois lados (ou pratique com a IA) planejando uma festa de despedida para uma colega que vai morar em Berlim: definam quando, onde, presente e quem cuida da comida/bebida.' },
      { day: 3, storageKey: 'de_semana-10_day_3', title: 'Dia 3: Simulação Teil 2 — Apresentação Tema 1 (Einkaufen im Internet)', description: 'Faça uma apresentação completa de 3 minutos seguindo os 5 passos oficiais (Introdução, Experiência Pessoal, Situação no Brasil, Vantagens/Desvantagens e Conclusão) sobre o tema "Compras na Internet vs. Lojas Físicas".' },
      { day: 4, storageKey: 'de_semana-10_day_4', title: 'Dia 4: Simulação Teil 2 — Apresentação Tema 2 (Gesund leben im Alltag)', description: 'Faça uma segunda apresentação oficial de 3 minutos sobre o tema "Como manter uma vida saudável mesmo trabalhando muito?", incluindo como as pessoas cuidam da saúde no Brasil.' },
      { day: 5, storageKey: 'de_semana-10_day_5', title: 'Dia 5: Crítica de um Filme, Livro ou Projeto em Alemão', description: 'Fale por 4 minutos sobre um livro, série, filme ou projeto: do que se trata ("Es geht darum, dass..."), por que vale a pena ("Es lohnt sich, weil...") e para quem você recomenda.' },
      { day: 6, storageKey: 'de_semana-10_day_6', title: 'Dia 6: Reflexão de Evolução (Semana 01 vs. Semana 10)', description: 'Compare o seu primeiro áudio gravado no Dia 1 da Semana 01 com o seu alemão de hoje! Grave 4 minutos em alemão celebrando sua evolução ("Im Vergleich zu Woche eins...", "Ich bin stolz darauf, dass...").' },
      { day: 7, storageKey: 'de_semana-10_day_7', title: 'Dia 7: A GRANDE SIMULAÇÃO OFICIAL DE CERTIFICAÇÃO B1 (Goethe / telc)', description: 'Realize a sessão completa de exame oral B1 em 4 partes usando o Prompt Oficial abaixo e grave seu resumo final de certificação!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt Oficial: Simulação Completa do Exame Oral Goethe / telc B1 (Dia 7)',
    roleplayPrompt: `Du bist ein offizieller Prüfer für die Deutschprüfung B1 (Goethe-Zertifikat B1 / telc Deutsch B1) und gleichzeitig mein Prüfungspartner. Wir führen jetzt eine vollständige mündliche B1-Prüfung in 4 Teilen durch:

Teil 1 (Kennenlernen & Alltag - ca. 5 Min.): Stelle mir Fragen über mein Leben, meinen Beruf, meine Erfahrungen (Perfekt + seit) und meine Pläne.
Teil 2 (Gemeinsam etwas planen - ca. 5-7 Min.): Ein gemeinsamer Freund hat eine neue Wohnung in München bezogen. Wir planen zusammen unseren Besuch am Wochenende (Wann fahren wir? Welches Verkehrsmittel? Was schenken wir ihm zur Einweihung? Wer kümmert sich worum?).
Teil 3 (Ein Thema präsentieren - ca. 5 Min.): Bitte mich, eine strukturierte Präsentation (Einleitung, persönliche Erfahrung, Situation in meinem Heimatland, Vor- und Nachteile, Fazit) zu einem von zwei Themen zu halten:
- Thema A: „Sollte man im Urlaub komplett auf das Smartphone verzichten?"
- Thema B: „Homeoffice oder Büro — Wie arbeiten wir in der Zukunft?"
Teil 4 (Rückfragen & Diskussion - ca. 5 Min.): Stelle mir 2-3 kritische Anschlussfragen zu meiner Präsentation (auch mit Konjunktiv II).

Gib mir am Ende aller 4 Teile eine ausführliche B1-Auswertung:
- Meine größten Stärken (Flüssigkeit, Wortschatz, Konnektoren, Satzbau in Haupt- und Nebensätzen)
- Konkrete Tipps für meinen weiteren Weg Richtung B2.
Lass uns jetzt mit Teil 1 beginnen!`
  }
];

export const DE_FLASHCARDS_6_10: FlashcardItem[] = [
  // Semana 06 (A2+ / Ponte B1: Conectores Subordinados, Füllwörter, Opiniões e Comparações) — IDs 43 a 51
  { id: 43, week: 6, module: 'A1-B1', front: 'Also, ehrlich gesagt kommt das ganz auf die Situation an.', back: 'Bom, para ser sincero, isso depende totalmente da situação. [Pronúncia: Al-zo, êr-lich gue-zakt komt das gants auf di zi-tu-a-tsi-ôn an]' },
  { id: 44, week: 6, module: 'A1-B1', front: 'Das ist eine sehr gute Frage. Lassen Sie mich kurz überlegen.', back: 'Essa é uma ótima pergunta. Deixe-me pensar rapidinho. [Pronúncia: Das ist ai-ne zêr gu-te fra-gue. La-sen zi mich kurts ü-ber-lê-guen]' },
  { id: 45, week: 6, module: 'A1-B1', front: 'Ich lerne jeden Tag Deutsch, weil ich fließend sprechen will.', back: 'Eu estudo alemão todos os dias porque quero falar fluentemente. (Conector "weil" joga o verbo para o final!) [Pronúncia: ...vail ich fli-send xpre-chen vil]' },
  { id: 46, week: 6, module: 'A1-B1', front: 'Obwohl es manchmal schwierig ist, macht es mir großen Spaß.', back: 'Embora às vezes seja difícil, eu me divirto muito. [Pronúncia: Op-vôl es manch-mal xví-rich ist, macht es mir grô-sen xpás]' },
  { id: 47, week: 6, module: 'A1-B1', front: 'Meiner Meinung nach ist das Homeoffice viel praktischer als das Büro.', back: 'Na minha opinião, o home office é muito mais prático do que o escritório. [Pronúncia: Mai-ner mai-nung nach ist das Rôm-ó-fis fil prak-ti-cher als das bü-rô]' },
  { id: 48, week: 6, module: 'A1-B1', front: 'Ich verstehe deinen Punkt, aber ich sehe das etwas anders.', back: 'Eu entendo o seu ponto, mas vejo isso de forma um pouco diferente. [Pronúncia: Ich fer-xtê-e dai-nen punkt, a-ber ich zê-e das ét-vas an-ders]' },
  { id: 49, week: 6, module: 'A1-B1', front: 'Das Leben hier ist nicht so teuer wie in München.', back: 'A vida aqui não é tão cara quanto em Munique. (Igualdade: so ... wie) [Pronúncia: Das lê-ben rir ist nicht zo tói-er vi in Mün-chen]' },
  { id: 50, week: 6, module: 'A1-B1', front: 'Je mehr ich auf Deutsch spreche, desto einfacher wird es.', back: 'Quanto mais eu falo em alemão, mais fácil fica. [Pronúncia: Iê mêr ich auf Dóitch xpre-che, dés-to ain-fa-cher virt es]' },
  { id: 51, week: 6, module: 'A1-B1', front: 'Einer der größten Vorteile ist, dass man viel Zeit spart.', back: 'Uma das maiores vantagens é que a gente economiza muito tempo. [Pronúncia: Ai-ner dêr grôs-ten fór-tai-le ist, das man fil tsait xpart]' },

  // Semana 07 (B1 Inicial: Experiências de Vida, Seit + Dativ e Narrativas) — IDs 52 a 60
  { id: 52, week: 7, module: 'A1-B1', front: 'Warst du schon mal in Deutschland?', back: 'Você já esteve na Alemanha alguma vez na vida? [Pronúncia: Varst du xôn mal in Dóitch-lant?]' },
  { id: 53, week: 7, module: 'A1-B1', front: 'Ich war noch nie dort, aber ich möchte unbedingt dorthin reisen.', back: 'Eu nunca estive lá, mas quero muito viajar para lá. [Pronúncia: Ich var nóch ni dórt, a-ber ich mœch-te un-be-dinkt dórt-rin rai-zen]' },
  { id: 54, week: 7, module: 'A1-B1', front: 'Ich lerne seit sieben Wochen intensiv Deutsch.', back: 'Eu estudo alemão intensivamente há sete semanas. (Presente + seit + Dativ plural!) [Pronúncia: Ich lér-ne zait zi-ben vó-chen in-ten-ziv Dóitch]' },
  { id: 55, week: 7, module: 'A1-B1', front: 'Mein Deutsch hat sich in letzter Zeit stark verbessert.', back: 'Meu alemão melhorou muito ultimamente. [Pronúncia: Main Dóitch rat zich in lets-ter tsait xtark fer-bé-sert]' },
  { id: 56, week: 7, module: 'A1-B1', front: 'Als ich letztes Jahr im Urlaub war, ist etwas Lustiges passiert.', back: 'Quando eu estava de férias no ano passado, aconteceu algo engraçado. (Passado único = "Als"!) [Pronúncia: Als ich lets-tes iar im úr-laup var, ist ét-vas lus-ti-gues pa-zirt]' },
  { id: 57, week: 7, module: 'A1-B1', front: 'Ich wollte gerade das Haus verlassen, als plötzlich mein Handy ausging.', back: 'Eu estava prestes a sair de casa quando, de repente, meu celular desligou. [Pronúncia: Ich vól-te gue-ra-de das raus fer-la-sen, als plœts-lich...]' },
  { id: 58, week: 7, module: 'A1-B1', front: 'Zum Glück hat mir eine nette Person sofort geholfen.', back: 'Por sorte, uma pessoa simpática me ajudou imediatamente. [Pronúncia: Tsum glük rat mir ai-ne né-te per-zôn zo-fórt gue-ról-fen]' },
  { id: 59, week: 7, module: 'A1-B1', front: 'Mit der Zeit habe ich gemerkt, dass Fehler völlig normal sind.', back: 'Com o tempo, percebi que erros são totalmente normais. [Pronúncia: Mit dêr tsait ra-be ich gue-mérkt, das fê-ler fœ-lich nor-mal zint]' },
  { id: 60, week: 7, module: 'A1-B1', front: 'Am Ende ist alles gut gegangen, und ich war total erleichtert.', back: 'No final deu tudo certo, e eu fiquei totalmente aliviado(a). [Pronúncia: Am én-de ist a-les gut gue-gan-guen, unt ich var to-tal er-laich-tert]' },

  // Semana 08 (B1: Situações Práticas na Alemanha, Viagens, Saúde e Bürgeramt) — IDs 61 a 69
  { id: 61, week: 8, module: 'A1-B1', front: 'Könnten Sie mir bitte sagen, ob der Zug nach Berlin Verspätung hat?', back: 'O(A) senhor(a) poderia me dizer, por favor, se o trem para Berlim está atrasado? [Pronúncia: Kœn-ten zi mir bi-te za-guen, op dêr tsuk nach Ber-lin fer-xpê-tung rat?]' },
  { id: 62, week: 8, module: 'A1-B1', front: 'Ich habe leider meinen Anschlusszug verpasst.', back: 'Infelizmente perdi meu trem de conexão. [Pronúncia: Ich ra-be lai-der mai-nen an-xlus-tsuk fer-past]' },
  { id: 63, week: 8, module: 'A1-B1', front: 'Wäre es möglich, ein anderes Zimmer zu bekommen?', back: 'Seria possível conseguir um outro quarto? [Pronúncia: Vê-re es mœ-glich, ain an-de-res tsi-mer tsu be-kó-men?]' },
  { id: 64, week: 8, module: 'A1-B1', front: 'Ich glaube, hier liegt ein kleines Missverständnis vor.', back: 'Acho que há um pequeno mal-entendido aqui. [Pronúncia: Ich glau-be, rir likt ain klai-nes mis-fer-xtênt-nis fór]' },
  { id: 65, week: 8, module: 'A1-B1', front: 'Das Gerät ist leider beschädigt. Kann ich es umtauschen?', back: 'O aparelho infelizmente está danificado. Posso trocá-lo? [Pronúncia: Das gue-rêt ist lai-der be-xê-dicht. Kan ich es um-tau-xen?]' },
  { id: 66, week: 8, module: 'A1-B1', front: 'Ich fühle mich seit gestern nicht wohl und habe Halsschmerzen und Fieber.', back: 'Não me sinto bem desde ontem e estou com dor de garganta e febre. [Pronúncia: Ich fü-le mich zait gués-tern nicht vôl unt ra-be rals-xmér-tsen unt fi-ber]' },
  { id: 67, week: 8, module: 'A1-B1', front: 'Ich brauche bitte eine Krankschreibung für meinen Arbeitgeber.', back: 'Preciso, por favor, de um atestado médico para o meu empregador. [Pronúncia: Ich brau-che bi-te ai-ne krank-xrai-bung für mai-nen ar-bait-guê-ber]' },
  { id: 68, week: 8, module: 'A1-B1', front: 'Ich möchte meinen Wohnsitz beim Bürgeramt anmelden.', back: 'Gostaria de registrar meu endereço no órgão municipal (Bürgeramt). [Pronúncia: Ich mœch-te mai-nen vôn-zits baim bür-guer-amt an-mél-den]' },
  { id: 69, week: 8, module: 'A1-B1', front: 'Mir ist leider kurzfristig etwas dazwischengekommen. Können wir den Termin verschieben?', back: 'Infelizmente surgiu um imprevisto de última hora. Podemos remarcar/adiar o horário? [Pronúncia: Mir ist lai-der kurts-fris-tich ét-vas da-tsvi-xen-gue-kó-men...]' },

  // Semana 09 (B1: Carreira, Hipóteses Konjunktiv II e Verbos com Preposição) — IDs 70 a 77
  { id: 70, week: 9, module: 'A1-B1', front: 'In meiner aktuellen Position bin ich verantwortlich für die Planung von Projekten.', back: 'Na minha posição atual, sou responsável pelo planejamento de projetos. [Pronúncia: In mai-ner ak-tu-é-len po-zi-tsi-ôn bin ich fer-ant-vórt-lich für...]' },
  { id: 71, week: 9, module: 'A1-B1', front: 'Wenn ich mehr Freizeit hätte, würde ich noch öfter reisen.', back: 'Se eu tivesse mais tempo livre, eu viajaria ainda mais vezes. (Konjunktiv II) [Pronúncia: Vén ich mêr frai-tsait rê-te, vür-de ich nóch œf-ter rai-zen]' },
  { id: 72, week: 9, module: 'A1-B1', front: 'An deiner Stelle würde ich mir nicht so viele Sorgen machen.', back: 'No seu lugar (se eu fosse você), eu não me preocuparia tanto. [Pronúncia: An dai-ner xté-le vür-de ich mir nicht zo fi-le zór-guen ma-chen]' },
  { id: 73, week: 9, module: 'A1-B1', front: 'Ich freue mich schon sehr auf meinen nächsten Urlaub!', back: 'Já estou muito ansioso(a) pelas minhas próximas férias! (sich freuen AUF = futuro) [Pronúncia: Ich frói-e mich xôn zêr auf mai-nen nêchs-ten úr-laup!]' },
  { id: 74, week: 9, module: 'A1-B1', front: 'Ich habe mich sehr über deine Nachricht gefreut.', back: 'Fiquei muito feliz com a sua mensagem. (sich freuen ÜBER = algo que já aconteceu) [Pronúncia: Ich ra-be mich zêr ü-ber dai-ne nach-richt gue-fróit]' },
  { id: 75, week: 9, module: 'A1-B1', front: 'Ich bewerbe mich nächste Woche um eine neue Stelle in Deutschland.', back: 'Vou me candidatar na semana que vem a uma nova vaga na Alemanha. (sich bewerben UM) [Pronúncia: Ich be-vér-be mich nêchs-te vó-che um ai-ne nói-e xté-le...]' },
  { id: 76, week: 9, module: 'A1-B1', front: 'Worauf wartest du? — Ich warte auf die Antwort vom Kunden.', back: 'O que você está esperando? — Estou esperando a resposta do cliente. [Pronúncia: Vo-rauf var-test du? Ich var-te auf di ant-vórt fôm kun-den]' },
  { id: 77, week: 9, module: 'A1-B1', front: 'Mir fällt das genaue Wort gerade nicht ein, aber das ist ein Gerät, mit dem man...', back: 'Não me vem a palavra exata agora, mas é um aparelho com o qual a gente... (Paraphrasing) [Pronúncia: Mir félt das gue-nau-e vórt gue-ra-de nicht ain...]' },

  // Semana 10 (Consolidação B1: Argumentação Pro/Contra e Exame Oral B1) — IDs 78 a 85
  { id: 78, week: 10, module: 'A1-B1', front: 'Ich schlage vor, dass wir uns am Samstag treffen. Ich kümmere mich um das Essen.', back: 'Eu sugiro que nos encontremos no sábado. Eu cuido da comida. (Exame B1 Teil 1) [Pronúncia: Ich xla-gue fór, das vir uns am zams-tak tré-fen...]' },
  { id: 79, week: 10, module: 'A1-B1', front: 'Wie wäre es, wenn wir gemeinsam mit dem Zug fahren würden?', back: 'Que tal se nós fôssemos juntos de trem? [Pronúncia: Vi vê-re es, vén vir gue-main-zam mit dêm tsuk fa-ren vür-den?]' },
  { id: 80, week: 10, module: 'A1-B1', front: 'In meiner heutigen Präsentation geht es um das Thema „Arbeiten in der Zukunft".', back: 'Na minha apresentação de hoje, trata-se do tema "Trabalhar no futuro". (Exame B1 Teil 2) [Pronúncia: In mai-ner rói-ti-guen prê-zen-ta-tsi-ôn guêt es um...]' },
  { id: 81, week: 10, module: 'A1-B1', front: 'Einerseits spart man dadurch viel Zeit, andererseits kostet es mehr Geld.', back: 'Por um lado economiza-se muito tempo com isso; por outro lado, custa mais dinheiro. [Pronúncia: Ai-ner-zaits xpart man da-dúrch fil tsait, an-de-rer-zaits...]' },
  { id: 82, week: 10, module: 'A1-B1', front: 'Zwar ist Deutsch am Anfang nicht einfach, aber es lohnt sich auf jeden Fall.', back: 'É verdade que o alemão não é fácil no começo, mas vale a pena de qualquer forma. [Pronúncia: Tsvar ist Dóitch am an-fang nicht ain-fach, a-ber es lônt zich...]' },
  { id: 83, week: 10, module: 'A1-B1', front: 'Zusammenfassend lässt sich sagen, dass die Vorteile überwiegen.', back: 'Resumindo, pode-se dizer que as vantagens prevalecem. [Pronúncia: Tsu-za-men-fa-sent lést zich za-guen, das di fór-tai-le ü-ber-vi-guen]' },
  { id: 84, week: 10, module: 'A1-B1', front: 'Übung macht den Meister! Ich drücke dir die Daumen für deine Prüfung.', back: 'A prática leva à perfeição! Estou torcendo por você na sua prova. [Pronúncia: Ü-bung macht dên mais-ter! Ich drü-ke dir di dau-men...]' },
  { id: 85, week: 10, module: 'A1-B1', front: 'Ich bin wirklich stolz darauf, wie weit ich in zehn Wochen gekommen bin!', back: 'Estou realmente orgulhoso(a) de quão longe cheguei em dez semanas! [Pronúncia: Ich bin virk-lich xtólts da-rauf, vi vait ich in tsên vó-chen gue-kó-men bin!]' }
];
