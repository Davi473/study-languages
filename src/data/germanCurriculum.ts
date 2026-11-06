export interface GermanCard {
  id: number;
  level: 'A1' | 'A2' | 'B1';
  category: string;
  portuguese: string;
  german: string;
  pronunciation: string;
  grammarTip?: string;
}

export const GERMAN_CARDS: GermanCard[] = [
  // ==========================================
  // NÍVEL A1 • SOBREVIVÊNCIA, SAUDAÇÕES & BASE
  // ==========================================
  {
    id: 1,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Olá! Prazer em te conhecer. Eu sou o Davi.',
    german: 'Hallo! Schön, dich kennenzulernen. Ich bin Davi.',
    pronunciation: 'Rá-lo! Chên, dirr ké-nen-tsu-lér-nen. Ixr bin Davi.',
    grammarTip: 'Em alemão, "Schön, dich kennenzulernen" é o clássico "prazer em conhecê-lo".'
  },
  {
    id: 2,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Eu sou do Brasil e moro em São Paulo.',
    german: 'Ich komme aus Brasilien und wohne in São Paulo.',
    pronunciation: 'Ixr kó-me áus Bra-zi-li-en unt vô-ne in São Paulo.',
    grammarTip: 'Usar "aus" para origem de país e "in" para cidades.'
  },
  {
    id: 3,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Como vai você hoje? / Tudo bem?',
    german: 'Wie geht es dir heute?',
    pronunciation: 'Vi guêt és dir rôite?',
    grammarTip: 'Informal: "Wie geht es dir?" (abreviado: "Wie geht\'s?"). Formal: "Wie geht es Ihnen?".'
  },
  {
    id: 4,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Estou muito bem, obrigado! E você?',
    german: 'Mir geht es sehr gut, danke! Und dir?',
    pronunciation: 'Mir guêt és zêr gut, dán-ke! Unt dir?',
    grammarTip: 'No alemão se diz literalmente: "Para mim vai muito bem" (Mir geht es).'
  },
  {
    id: 5,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Eu tenho vinte e cinco anos.',
    german: 'Ich bin fünfundzwanzig Jahre alt.',
    pronunciation: 'Ixr bin fúnf-unt-tsván-tsicr Iá-re alt.',
    grammarTip: 'Idade em alemão usa o verbo SER (Ich bin...), nunca "ter" (haben).'
  },
  {
    id: 6,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Eu falo português e um pouco de alemão.',
    german: 'Ich spreche Portugiesisch und ein bisschen Deutsch.',
    pronunciation: 'Ixr chpré-rrê Por-tu-gui-zich unt ain bís-rren Dóitch.',
    grammarTip: 'Idioma alemão termina em "-isch" com som chiado suave.'
  },
  {
    id: 7,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Como se diz isso em alemão?',
    german: 'Wie heißt das auf Deutsch?',
    pronunciation: 'Vi ráist das áuf Dóitch?',
    grammarTip: 'Frase de ouro para apontar objetos e aprender vocabulário novo.'
  },
  {
    id: 8,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Com licença, você pode me ajudar, por favor?',
    german: 'Entschuldigung, können Sie mir bitte helfen?',
    pronunciation: 'Ent-chúl-di-gung, kén-nen zi mir bí-te rél-fen?',
    grammarTip: 'Forma polida formal usando "können Sie".'
  },
  {
    id: 9,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Desculpe, sou iniciante. Pode falar mais devagar, por favor?',
    german: 'Entschuldigung, ich bin Anfänger. Können Sie bitte langsamer sprechen?',
    pronunciation: 'Ent-chúl-di-gung, ixr bin An-fên-guer. Kén-nen zi bí-te lán-gza-mer chpré-rren?',
    grammarTip: 'Langsamer = comparativo de langsam (devagar ➔ mais devagar).'
  },
  {
    id: 10,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Você pode repetir isso, por favor? O que significa isso?',
    german: 'Können Sie das bitte wiederholen? Was bedeutet das?',
    pronunciation: 'Kén-nen zi das bí-te vi-der-rô-len? Vas be-dói-tet das?',
    grammarTip: '"wiederholen" (repetir) e "bedeuten" (significar).'
  },
  {
    id: 11,
    level: 'A1',
    category: 'Restaurante & Compras',
    portuguese: 'Eu gostaria de um café com leite, por favor.',
    german: 'Ich möchte bitte einen Kaffee mit Milch.',
    pronunciation: 'Ixr mérr-te bí-te ái-nen Ka-fê mit Míl-rri.',
    grammarTip: '"Ich möchte" é a forma mais educada de pedir algo (Eu gostaria).'
  },
  {
    id: 12,
    level: 'A1',
    category: 'Restaurante & Compras',
    portuguese: 'A conta, por favor. Posso pagar com cartão?',
    german: 'Die Rechnung, bitte. Kann ich mit Karte zahlen?',
    pronunciation: 'Di Récr-nung, bí-te. Kan ixr mit Kár-te tsá-len?',
    grammarTip: 'Na Alemanha pergunte sempre sobre pagar com cartão (mit Karte zahlen).'
  },
  {
    id: 13,
    level: 'A1',
    category: 'Restaurante & Compras',
    portuguese: 'Quanto custa isto?',
    german: 'Wie viel kostet das?',
    pronunciation: 'Vi fil kós-tet das?',
    grammarTip: '"Wie viel" = quanto. "kosten" = custar.'
  },
  {
    id: 14,
    level: 'A1',
    category: 'Locomoção & Cidade',
    portuguese: 'Onde fica o banheiro, por favor?',
    german: 'Wo ist die Toilette, bitte?',
    pronunciation: 'Vo ist di Toa-lé-te, bí-te?',
    grammarTip: '"Wo ist...?" serve para localizar qualquer lugar na cidade.'
  },
  {
    id: 15,
    level: 'A1',
    category: 'Rotina & Dia a Dia',
    portuguese: 'Eu preciso trabalhar e estudar hoje.',
    german: 'Ich muss heute arbeiten und lernen.',
    pronunciation: 'Ixr mus rôite ár-bai-ten unt lér-nen.',
    grammarTip: 'Com verbos modais (müssen), os outros verbos vão para o FINAL no infinitivo.'
  },
  {
    id: 16,
    level: 'A1',
    category: 'Rotina & Dia a Dia',
    portuguese: 'Eu não gosto de acordar cedo.',
    german: 'Ich stehe nicht gern früh auf.',
    pronunciation: 'Ixr chtê-e nírrt guérn fry áuf.',
    grammarTip: 'Verbo separável: "aufstehen". O prefixo "auf" vai para o final da frase!'
  },
  {
    id: 17,
    level: 'A1',
    category: 'Rotina & Dia a Dia',
    portuguese: 'No meu tempo livre, eu gosto de ouvir música.',
    german: 'In meiner Freizeit höre ich gern Musik.',
    pronunciation: 'In mái-ner Frái-tsait ré-re ixr guérn Mu-zík.',
    grammarTip: 'Verbo na 2ª posição! Ao iniciar com "In meiner Freizeit", o verbo vem logo depois.'
  },
  {
    id: 18,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Eu tenho que ir agora. Até logo!',
    german: 'Ich muss jetzt gehen. Bis bald!',
    pronunciation: 'Ixr mus iétst guê-en. Bis balt!',
    grammarTip: '"Bis bald" = até logo. "Bis später" = até mais tarde.'
  },
  {
    id: 19,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'O que você quer fazer hoje?',
    german: 'Was möchtest du heute machen?',
    pronunciation: 'Vas mérr-test du rôite má-rren?',
    grammarTip: '"Was" (O quê) + modal "möchtest" + sujeito "du" + tempo "heute" + verbo final "machen".'
  },
  {
    id: 20,
    level: 'A1',
    category: 'Apresentação & Sobrevivência',
    portuguese: 'Sim, com muito prazer! Muito obrigado pela ajuda.',
    german: 'Ja, sehr gerne! Vielen Dank für die Hilfe.',
    pronunciation: 'Ia, zêr guér-ne! Fî-len Dank fyr di Ríl-fe.',
    grammarTip: '"Vielen Dank für..." rege caso acusativo (die Hilfe).'
  },

  // ==========================================
  // NÍVEL A2 • HISTÓRIAS, COMPROMISSOS & VIAGEM
  // ==========================================
  {
    id: 21,
    level: 'A2',
    category: 'Rotina & Trabalho',
    portuguese: 'De segunda a sexta, eu começo a trabalhar às oito horas.',
    german: 'Von Montag bis Freitag fange ich um acht Uhr an zu arbeiten.',
    pronunciation: 'Fon Món-tak bis Frái-tak fán-gue ixr um arrt Ur an tsu ár-bai-ten.',
    grammarTip: '"anfangen" = começar (separável). "um acht Uhr" para horas fixas.'
  },
  {
    id: 22,
    level: 'A2',
    category: 'Rotina & Trabalho',
    portuguese: 'O que você costuma fazer nos finais de semana?',
    german: 'Was machst du normalerweise am Wochenende?',
    pronunciation: 'Vas marrst du nor-má-ler-vai-ze am Vórren-en-de?',
    grammarTip: '"am Wochenende" = no fim de semana (contração de an + dem).'
  },
  {
    id: 23,
    level: 'A2',
    category: 'Passado & Histórias',
    portuguese: 'Ontem eu trabalhei até tarde.',
    german: 'Gestern habe ich bis spät gearbeitet.',
    pronunciation: 'Gués-tern rá-be ixr bis chpêt gue-ár-bai-tet.',
    grammarTip: 'Passado falado (Perfekt): haben + particípio (gearbeitet) no final da frase.'
  },
  {
    id: 24,
    level: 'A2',
    category: 'Passado & Histórias',
    portuguese: 'Eu já morei em Berlim por um ano.',
    german: 'Ich habe schon ein Jahr in Berlin gewohnt.',
    pronunciation: 'Ixr rá-be chon ain Iar in Ber-lín gue-vônt.',
    grammarTip: 'Perfekt com wohnen: "habe ... gewohnt".'
  },
  {
    id: 25,
    level: 'A2',
    category: 'Passado & Histórias',
    portuguese: 'O que você fez no último fim de semana?',
    german: 'Was hast du letztes Wochenende gemacht?',
    pronunciation: 'Vas rast du léts-tes Vórren-en-de gue-marrt?',
    grammarTip: '"gemacht" é o particípio passado do verbo "machen" (fazer).'
  },
  {
    id: 26,
    level: 'A2',
    category: 'Locomoção & Viagem',
    portuguese: 'Eu gostaria de comprar uma passagem de trem para Munique.',
    german: 'Ich möchte eine Fahrkarte nach München kaufen.',
    pronunciation: 'Ixr mérrte ái-ne Far-kár-te nar Mún-rren káu-fen.',
    grammarTip: '"nach München" = para Munique (para cidades e países sem artigo usa-se nach).'
  },
  {
    id: 27,
    level: 'A2',
    category: 'Locomoção & Viagem',
    portuguese: 'Você sabe onde fica a estação central?',
    german: 'Wissen Sie, wo der Hauptbahnhof ist?',
    pronunciation: 'Vís-sen zi, vo der Ráupt-ban-rôf ist?',
    grammarTip: 'Oração subordinada com "wo": o verbo "ist" vai para o final!'
  },
  {
    id: 28,
    level: 'A2',
    category: 'Locomoção & Viagem',
    portuguese: 'Desculpe pelo atraso, o trem estava atrasado.',
    german: 'Entschuldigung für die Verspätung, der Zug hatte Verspätung.',
    pronunciation: 'Ent-chúl-di-gung fyr di Fer-chpê-tung, der Tsuk rá-te Fer-chpê-tung.',
    grammarTip: 'Ter atraso = "Verspätung haben".'
  },
  {
    id: 29,
    level: 'A2',
    category: 'Comunicação & Cotidiano',
    portuguese: 'Eu não posso falar agora, estou no trânsito.',
    german: 'Ich kann jetzt nicht sprechen, ich bin im Stau.',
    pronunciation: 'Ixr kan iétst nírrt chpré-rren, ixr bin im Chtáu.',
    grammarTip: '"im Stau stehen / sein" = estar no congestionamento / trânsito parado.'
  },
  {
    id: 30,
    level: 'A2',
    category: 'Comunicação & Cotidiano',
    portuguese: 'O tempo está muito agradável hoje, não é?',
    german: 'Das Wetter ist heute sehr schön, nicht wahr?',
    pronunciation: 'Das Vé-ter ist rôite zêr chên, nírrt var?',
    grammarTip: '"nicht wahr?" equivale ao nosso "né?" ou "não é verdade?".'
  },
  {
    id: 31,
    level: 'A2',
    category: 'Rotina & Dia a Dia',
    portuguese: 'Eu faço compras no supermercado todo sábado.',
    german: 'Ich kaufe jeden Samstag im Supermarkt ein.',
    pronunciation: 'Ixr káu-fe iê-den Zams-tak im Zu-per-markt ain.',
    grammarTip: 'Verbo separável "einkaufen" (fazer compras de mercado).'
  },
  {
    id: 32,
    level: 'A2',
    category: 'Social & Compromissos',
    portuguese: 'Você tem tempo livre amanhã à noite?',
    german: 'Hast du morgen Abend Zeit?',
    pronunciation: 'Rast du mór-guen Á-bent Tsait?',
    grammarTip: '"Zeit haben" = ter tempo livre para fazer algo.'
  },
  {
    id: 33,
    level: 'A2',
    category: 'Social & Compromissos',
    portuguese: 'Nós podemos nos encontrar às sete horas na frente do cinema.',
    german: 'Wir können uns um sieben Uhr vor dem Kino treffen.',
    pronunciation: 'Vir kén-nen uns um zî-ben Ur for dem Kî-no trê-fen.',
    grammarTip: '"sich treffen" é reflexivo (wir treffen uns). O verbo modal joga treffen para o fim.'
  },
  {
    id: 34,
    level: 'A2',
    category: 'Opiniões & Preferências',
    portuguese: 'Eu acho este casaco muito bonito, mas é um pouco caro.',
    german: 'Ich finde diese Jacke sehr schön, aber sie ist etwas teuer.',
    pronunciation: 'Ixr fín-de dî-ze Iá-ke zêr chên, á-ber zi ist ét-vas tói-er.',
    grammarTip: '"finden" em alemão é muito usado no sentido de achar/ter opinião sobre algo.'
  },
  {
    id: 35,
    level: 'A2',
    category: 'Saúde & Emergências',
    portuguese: 'Eu não estou me sentindo bem hoje, tenho dor de cabeça.',
    german: 'Ich fühle mich heute nicht gut, ich habe Kopfschmerzen.',
    pronunciation: 'Ixr fý-le mirr rôite nírrt gut, ixr rá-be Kópf-chmer-tsen.',
    grammarTip: 'Dores em partes do corpo: parte + Schmerzen (Kopfschmerzen, Bauchschmerzen).'
  },

  // ==========================================
  // NÍVEL B1 • OPINIÕES, CONECTORES & AUTONOMIA
  // ==========================================
  {
    id: 36,
    level: 'B1',
    category: 'Opiniões & Argumentação',
    portuguese: 'Na minha opinião, aprender idiomas abre muitas portas.',
    german: 'Meiner Meinung nach öffnet Sprachenlernen viele Türen.',
    pronunciation: 'Mái-ner Mái-nung nar éf-net Chprá-rren-lér-nen fî-le Tý-ren.',
    grammarTip: '"Meiner Meinung nach" é a expressão B1 por excelência. Inverte verbo e sujeito logo a seguir.'
  },
  {
    id: 37,
    level: 'B1',
    category: 'Opiniões & Argumentação',
    portuguese: 'Embora seja difícil, eu pratico alemão todos os dias.',
    german: 'Obwohl es schwierig ist, übe ich jeden Tag Deutsch.',
    pronunciation: 'Op-vôl és chví-rirr ist, ý-be ixr iê-den Tak Dóitch.',
    grammarTip: '"Obwohl" (embora) joga o verbo conjugado ("ist") pro final da primeira oração.'
  },
  {
    id: 38,
    level: 'B1',
    category: 'Trabalho & Motivação',
    portuguese: 'Estou aprendendo alemão porque quero melhores oportunidades de trabalho.',
    german: 'Ich lerne Deutsch, weil ich bessere Berufschancen möchte.',
    pronunciation: 'Ixr lér-ne Dóitch, vail ixr bé-se-re Be-rúfs-chan-sen mérrte.',
    grammarTip: 'O conector "weil" (porque) sempre desloca o verbo ("möchte") para o fim da oração.'
  },
  {
    id: 39,
    level: 'B1',
    category: 'Hipóteses & Condicional (Konjunktiv II)',
    portuguese: 'Se eu tivesse mais tempo, eu viajaria para a Alemanha.',
    german: 'Wenn ich mehr Zeit hätte, würde ich nach Deutschland reisen.',
    pronunciation: 'Ven ixr mêr Tsait ré-te, vúr-de ixr nar Dóit-chlant rái-zen.',
    grammarTip: 'Konjunktiv II clássico para sonhos e hipóteses: "hätte" (tivesse) e "würde reisen" (viajaria).'
  },
  {
    id: 40,
    level: 'B1',
    category: 'Comunicação Polida & Pedidos Formais',
    portuguese: 'Você poderia me explicar isso de forma mais detalhada?',
    german: 'Könnten Sie mir das bitte etwas genauer erklären?',
    pronunciation: 'Kén-ten zi mir das bí-te ét-vas gue-náu-er er-klê-ren?',
    grammarTip: '"Könnten Sie..." é o pedido de máxima cortesia B1 ("O senhor/a senhora poderia...").'
  },
  {
    id: 41,
    level: 'B1',
    category: 'Opiniões & Argumentação',
    portuguese: 'Eu concordo totalmente com você nesse ponto.',
    german: 'Ich stimme dir in diesem Punkt vollkommen zu.',
    pronunciation: 'Ixr chtí-me dir in dî-zem Punkt fol-kó-men tsu.',
    grammarTip: '"zustimmen" (concordar) é separável e rege dativo (dir / Ihnen).'
  },
  {
    id: 42,
    level: 'B1',
    category: 'Opiniões & Argumentação',
    portuguese: 'Por um lado é interessante, mas por outro lado é bastante caro.',
    german: 'Einerseits ist es interessant, aber andererseits ist es ziemlich teuer.',
    pronunciation: 'Ái-ner-zaits ist és in-te-re-sant, á-ber án-de-rer-zaits ist és tsîm-licr tói-er.',
    grammarTip: 'Conector duplo B1: "Einerseits... andererseits..." (Por um lado... por outro lado...).'
  },
  {
    id: 43,
    level: 'B1',
    category: 'Rotina & Autonomia',
    portuguese: 'Eu já me acostumei com a rotina de estudos diária.',
    german: 'Ich habe mich an die tägliche Lernroutine gewöhnt.',
    pronunciation: 'Ixr rá-be mirr an di têk-li-rrê Lérn-ru-tî-ne gue-vênt.',
    grammarTip: '"sich gewöhnen an + Akkusativ" (acostumar-se com algo).'
  },
  {
    id: 44,
    level: 'B1',
    category: 'Trabalho & E-mails',
    portuguese: 'Ficaria muito grato se você pudesse me confirmar por e-mail.',
    german: 'Ich wäre Ihnen sehr dankbar, wenn Sie mir das per E-Mail bestätigen könnten.',
    pronunciation: 'Ixr vê-re I-nen zêr dánk-bar, ven zi mir das per I-mêil be-chtê-ti-guen kén-ten.',
    grammarTip: 'Fórmula clássica de correspondência profissional alemã de nível B1.'
  },
  {
    id: 45,
    level: 'B1',
    category: 'Metas & Futuro',
    portuguese: 'Eu pretendo fazer a prova oficial de alemão no próximo semestre.',
    german: 'Ich habe vor, die offizielle Deutschprüfung im nächsten Semester abzulegen.',
    pronunciation: 'Ixr rá-be for, di o-fi-tsi-é-le Dóitch-prý-fung im nêrrs-ten Ze-més-ter áp-tsu-lê-guen.',
    grammarTip: '"vorhaben ... zu + Infinitiv" (pretender/planejar fazer algo).'
  },
  {
    id: 46,
    level: 'B1',
    category: 'Conversação Natural',
    portuguese: 'Eu consigo entender quase tudo, mas ainda tenho um pouco de vergonha de falar.',
    german: 'Ich kann fast alles verstehen, aber ich habe noch etwas Angst zu sprechen.',
    pronunciation: 'Ixr kan fast á-les fer-chtê-en, á-ber ixr rá-be norr ét-vas Angst tsu chpré-rren.',
    grammarTip: '"Angst haben ... zu + Infinitiv" expressa receio ou timidez natural no aprendizado.'
  },
  {
    id: 47,
    level: 'B1',
    category: 'Locomoção & Imprevistos',
    portuguese: 'Infelizmente eu perdi a conexão do trem e tive que esperar uma hora.',
    german: 'Leider habe ich den Anschlusszug verpasst und musste eine Stunde warten.',
    pronunciation: 'Lái-der rá-be ixr den Án-chlus-tsuk fer-pást unt mús-te ái-ne Chtún-de vár-ten.',
    grammarTip: 'Uso de Präteritum do modal "müssen" ➔ "musste" (tive que).'
  },
  {
    id: 48,
    level: 'B1',
    category: 'Opiniões & Argumentação',
    portuguese: 'O maior benefício de morar fora é conhecer culturas diferentes.',
    german: 'Der größte Vorteil daran ist, verschiedene Kulturen kennenzulernen.',
    pronunciation: 'Der grés-te Fór-tail da-rán ist, fer-chî-de-ne Kul-tú-ren ké-nen-tsu-lér-nen.',
    grammarTip: 'Superlativo "der größte Vorteil" + oração infinitiva com "zu".'
  },
  {
    id: 49,
    level: 'B1',
    category: 'Trabalho & Reuniões',
    portuguese: 'Podemos marcar uma reunião para a próxima terça-feira às dez horas?',
    german: 'Können wir einen Termin für nächsten Dienstag um zehn Uhr vereinbaren?',
    pronunciation: 'Kén-nen vir ái-nen Ter-mîn fyr nêrrs-ten Dîns-tak um tsên Ur fer-áin-ba-ren?',
    grammarTip: '"einen Termin vereinbaren" é a combinação perfeita para agendar reuniões ou consultas na Alemanha.'
  },
  {
    id: 50,
    level: 'B1',
    category: 'Metas & Fluência',
    portuguese: 'Com paciência e prática constante, passo a passo alcançamos a fluência.',
    german: 'Mit Geduld und ständiger Übung erreicht man Schritt für Schritt die Sprachkompetenz.',
    pronunciation: 'Mit Gue-dúlt unt chtên-di-guer Ý-bung er-ráirrt man Chrit fyr Chrit di Chprárr-kom-pe-tents.',
    grammarTip: '"Schritt für Schritt" = passo a passo. Pronome "man" para generalizações.'
  }
];
