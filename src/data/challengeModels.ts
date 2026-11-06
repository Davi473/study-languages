export interface ChallengeModel {
  id: string;
  label: string;
  en: string;
  pt: string;
}

export const CHALLENGE_MODELS: Record<string, ChallengeModel[]> = {
  // =========================================================================
  // SEMANA 01 (A0 -> A1: Fundação, To Be, Família e Sobrevivência)
  // =========================================================================
  'en_a0_semana-01_day_1': [
    {
      id: 'w1-d1-m1',
      label: 'Modelo 1 (Apresentação Completa)',
      en: "Hi! Nice to meet you! I'm Alex. I'm from São Paulo, Brazil. I live in São Paulo with my family, and I'm twenty-eight years old.",
      pt: 'Oi! Prazer em conhecer você! Eu sou o Alex. Sou de São Paulo, Brasil. Moro em São Paulo com minha família e tenho 28 anos.'
    },
    {
      id: 'w1-d1-m2',
      label: 'Modelo 2 (Curto e Direto)',
      en: "Hi! Nice to meet you! I'm Lucas, I'm from Brazil, I live in Curitiba, and I'm thirty years old.",
      pt: 'Oi! Prazer em conhecer você! Sou o Lucas, sou do Brasil, moro em Curitiba e tenho 30 anos.'
    }
  ],
  'en_a0_semana-01_day_2': [
    {
      id: 'w1-d2-m1',
      label: 'Modelo 1 (Gostos e Desgostos)',
      en: "I like coffee, music, movies, sports, and technology a lot. I don't like waking up early, I don't like traffic, and I don't like cold weather.",
      pt: 'Eu gosto muito de café, música, filmes, esportes e tecnologia. Não gosto de acordar cedo, não gosto de trânsito e não gosto de frio.'
    },
    {
      id: 'w1-d2-m2',
      label: 'Modelo 2 (Rotina e Comida)',
      en: "I like pizza, chocolate, dogs, travelling, and English a lot. I don't like working on Sundays, and I don't like noisy places.",
      pt: 'Eu gosto muito de pizza, chocolate, cachorros, viajar e inglês. Não gosto de trabalhar aos domingos e não gosto de lugares barulhentos.'
    }
  ],
  'en_a0_semana-01_day_3': [
    {
      id: 'w1-d3-m1',
      label: 'Modelo 1 (Objetos no Escritório/Quarto)',
      en: "This is my phone, and that's my computer. This is my table, and this is my chair. I have a notebook, and I have a cup of coffee.",
      pt: 'Este é o meu celular e aquele é o meu computador. Esta é minha mesa e esta é minha cadeira. Eu tenho um caderno e tenho uma xícara de café.'
    },
    {
      id: 'w1-d3-m2',
      label: 'Modelo 2 (O Que Eu Tenho)',
      en: "I have a job, I have a car, and I have a dog. This is my house, this is my key, and that's my television.",
      pt: 'Eu tenho um emprego, tenho um carro e tenho um cachorro. Esta é minha casa, esta é minha chave e aquela é minha televisão.'
    }
  ],
  'en_a0_semana-01_day_4': [
    {
      id: 'w1-d4-m1',
      label: 'Modelo 1 (3 Pessoas da Família)',
      en: "This is my family. Her name is Maria. She's my mother and she lives in Brazil. His name is Lucas. He's my brother and he lives in São Paulo. And her name is Ana. She's my wife and she lives with me.",
      pt: 'Esta é minha família. O nome dela é Maria. Ela é minha mãe e mora no Brasil. O nome dele é Lucas. Ele é meu irmão e mora em São Paulo. E o nome dela é Ana. Ela é minha esposa e mora comigo.'
    },
    {
      id: 'w1-d4-m2',
      label: 'Modelo 2 (Curto — He\'s / She\'s)',
      en: "He's my brother Carlos, and he lives in Brazil. She's my mother Helena, and she lives with my family. He's my friend Pedro, and he lives near my house.",
      pt: 'Ele é meu irmão Carlos e mora no Brasil. Ela é minha mãe Helena e mora com minha família. Ele é meu amigo Pedro e mora perto da minha casa.'
    }
  ],
  'en_a0_semana-01_day_5': [
    {
      id: 'w1-d5-m1',
      label: 'Modelo 1 (As 6 Frases de Sobrevivência)',
      en: "Excuse me, can you help me, please? Sorry, I'm a beginner in English. Can you speak slowly, please? Can you repeat that, please? What does this word mean? Thank you so much!",
      pt: 'Com licença, pode me ajudar, por favor? Desculpe, sou iniciante em inglês. Pode falar devagar, por favor? Pode repetir isso, por favor? O que significa esta palavra? Muito obrigado!'
    }
  ],
  'en_a0_semana-01_day_6': [
    {
      id: 'w1-d6-m1',
      label: 'Modelo 1 (Rotina em 8 Frases)',
      en: "I live in Brazil with my family. I work from home from Monday to Friday. I speak Portuguese and a little bit of English. I study English every day. I like coffee in the morning. It's very good!",
      pt: 'Moro no Brasil com minha família. Trabalho de casa de segunda a sexta. Falo português e um pouquinho de inglês. Estudo inglês todos os dias. Gosto de café de manhã. É muito bom!'
    }
  ],
  'en_a0_semana-01_day_7': [
    {
      id: 'w1-d7-m1',
      label: 'Modelo Checkpoint A0 (Apresentação Completa)',
      en: "Hi! Nice to meet you! I'm from Brazil, and I live in a nice city with my family. I'm thirty years old. I work from Monday to Friday, and I study English every day because I like learning new things. My mother lives near my house, and she's great. In my free time, I like music, movies, and coffee a lot. Sorry, I'm a beginner in English, but it's very good to practice speaking out loud. Thank you so much!",
      pt: 'Oi! Prazer em conhecer você! Sou do Brasil e moro em uma cidade legal com minha família. Tenho 30 anos. Trabalho de segunda a sexta e estudo inglês todos os dias porque gosto de aprender coisas novas...'
    }
  ],

  // =========================================================================
  // SEMANA 02 (A0 -> A1: Want, Need, Can, Horas, Números e Pedidos)
  // =========================================================================
  'en_a0_semana-02_day_1': [
    {
      id: 'w2-d1-m1',
      label: 'Modelo 1 (Want to, Need to, Have to)',
      en: "Today I want to speak English with confidence. I want to watch a movie tonight. I need to work this afternoon, and I need to pay my bills. I have to wake up early tomorrow, and I have to study every day.",
      pt: 'Hoje eu quero falar inglês com confiança. Quero assistir a um filme hoje à noite. Preciso trabalhar esta tarde e preciso pagar minhas contas. Tenho que acordar cedo amanhã e tenho que estudar todos os dias.'
    }
  ],
  'en_a0_semana-02_day_2': [
    {
      id: 'w2-d2-m1',
      label: 'Modelo 1 (Dias da Semana e Horários)',
      en: "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, and Sunday. From Monday to Friday, I wake up at seven o'clock in the morning. I start work at eight thirty. I have lunch at noon, and I go to bed at eleven PM.",
      pt: 'Segunda, terça, quarta, quinta, sexta, sábado e domingo. De segunda a sexta, acordo às 7h da manhã. Começo a trabalhar às 8h30. Almoço ao meio-dia e vou dormir às 23h.'
    }
  ],
  'en_a0_semana-02_day_3': [
    {
      id: 'w2-d3-m1',
      label: 'Modelo 1 (I can / I can\'t)',
      en: "I can speak Portuguese, I can drive a car, I can cook dinner, and I can read in English. Right now, I can't speak English very fast, and I can't play the guitar, but I'm learning!",
      pt: 'Eu sei falar português, sei dirigir, sei fazer o jantar e consigo ler em inglês. Agora não consigo falar inglês muito rápido e não sei tocar violão, mas estou aprendendo!'
    }
  ],
  'en_a0_semana-02_day_4': [
    {
      id: 'w2-d4-m1',
      label: 'Modelo 1 (Pedido no Café/Restaurante)',
      en: "Hi! How are you doing? I'd like a large coffee with milk, please. And can I get a cheese sandwich for here? How much is it? Can I pay by credit card? Thank you so much!",
      pt: 'Oi! Tudo bem? Eu gostaria de um café grande com leite, por favor. E você me vê um sanduíche de queijo para comer aqui? Quanto custa? Posso pagar com cartão de crédito? Muito obrigado!'
    }
  ],
  'en_a0_semana-02_day_5': [
    {
      id: 'w2-d5-m1',
      label: 'Modelo 1 (As 6 Perguntas e Respostas)',
      en: "What do you do? I work in technology. Where do you live? I live in Brazil. When do you study English? I study every morning. Who is your best friend? My best friend is Lucas. Why are you learning English? Because I want a better job. How do you go to work? I work from home.",
      pt: 'O que você faz? Trabalho com tecnologia. Onde você mora? Moro no Brasil. Quando você estuda inglês? Estudo toda manhã. Quem é seu melhor amigo? É o Lucas. Por que está aprendendo inglês? Porque quero um emprego melhor. Como vai ao trabalho? Trabalho de casa.'
    }
  ],
  'en_a0_semana-02_day_6': [
    {
      id: 'w2-d6-m1',
      label: 'Modelo 1 (Telefone, E-mail e Preços)',
      en: "My phone number is nine eight seven six five four three two one. My email is contact at gmail dot com. This coffee is five dollars, and this book is twenty-five dollars.",
      pt: 'Meu telefone é 98765-4321. Meu e-mail é contact@gmail.com. Este café custa 5 dólares e este livro custa 25 dólares.'
    }
  ],
  'en_a0_semana-02_day_7': [
    {
      id: 'w2-d7-m1',
      label: 'Modelo Checkpoint A0 -> A1',
      en: "Hi! I'm from Brazil and I live with my family. From Monday to Friday, I wake up at seven o'clock and I work hard. Every day, I need to practice my English because I want to travel and get better opportunities. Right now, I can understand a lot of things and I can order food at a restaurant. Thank you for listening!",
      pt: 'Oi! Sou do Brasil e moro com minha família. De segunda a sexta, acordo às 7h e trabalho duro. Todos os dias preciso praticar meu inglês porque quero viajar e conseguir melhores oportunidades...'
    }
  ],

  // =========================================================================
  // SEMANA 03 (A1 -> A2: Presente, Rotina e Fluência Inicial)
  // =========================================================================
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_1': [
    {
      id: 'w3-d1-m1',
      label: 'Modelo 1 (Quem Sou Eu — Nível A1/A2)',
      en: "Hi! I'm from Brazil and I work full-time. Most of the time, I'm pretty busy during the week, but in my free time I'm really into music, technology, and working out. I'm currently focusing on improving my English speaking skills.",
      pt: 'Oi! Sou do Brasil e trabalho em período integral. Na maior parte do tempo sou bem ocupado durante a semana, mas no tempo livre curto muito música, tecnologia e treinar. Atualmente estou focado em melhorar minha fala em inglês.'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_2': [
    {
      id: 'w3-d2-m1',
      label: 'Modelo 1 (Rotina Real de Segunda a Sexta)',
      en: "The first thing I do in the morning is drink a cup of coffee and check my messages. After that, I get ready for work. It usually takes me about thirty minutes to start my tasks. At the end of the day, I like to relax and watch a series.",
      pt: 'A primeira coisa que faço de manhã é tomar uma xícara de café e checar minhas mensagens. Depois disso, me arrumo para o trabalho. Geralmente levo uns 30 minutos para começar minhas tarefas. No fim do dia, gosto de relaxar e assistir a uma série.'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_3': [
    {
      id: 'w3-d3-m1',
      label: 'Modelo 1 (Falando na 3ª Pessoa)',
      en: "My brother works as a software developer, and he's really into video games. My mother works from home, and she loves cooking for the family. On weekends, we usually hang out together and have lunch.",
      pt: 'Meu irmão trabalha como desenvolvedor de software e curte muito videogame. Minha mãe trabalha de casa e adora cozinhar para a família. Nos fins de semana, geralmente passamos um tempo juntos e almoçamos.'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_4': [
    {
      id: 'w3-d4-m1',
      label: 'Modelo 1 (Present Continuous — Fase Atual)',
      en: "Right now, I'm working on a very interesting project and I'm learning how to speak English more naturally. Lately, I'm trying to wake up earlier and organize my schedule better.",
      pt: 'Neste momento, estou trabalhando em um projeto muito interessante e aprendendo a falar inglês com mais naturalidade. Ultimamente, estou tentando acordar mais cedo e organizar melhor minha rotina.'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_5': [
    {
      id: 'w3-d5-m1',
      label: 'Modelo 1 (Hobbies e Frequência)',
      en: "Whenever I have some free time, I love listening to podcasts and going for a walk. I try to work out three times a week because it helps me clear my mind. Once in a while, I also play games with my friends.",
      pt: 'Sempre que tenho tempo livre, adoro ouvir podcasts e caminhar. Tento treinar três vezes por semana porque me ajuda a clarear a mente. De vez em quando, também jogo com meus amigos.'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_6': [
    {
      id: 'w3-d6-m1',
      label: 'Modelo 1 (Perguntas de Entrevista)',
      en: "Where are you from originally? What do you do for a living? What does a typical day look like for you? What do you like to do in your free time? Are you working on any exciting projects right now?",
      pt: 'De onde você é originalmente? O que você faz da vida? Como é um dia típico para você? O que gosta de fazer no tempo livre? Você está trabalhando em algum projeto empolgante agora?'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_7': [
    {
      id: 'w3-d7-m1',
      label: 'Modelo Checkpoint Semana 3',
      en: "Let me tell you a little bit about my routine. From Monday to Friday, I wake up early, have a strong coffee, and focus on my work. Right now, I'm dedicating two hours a day to my English studies because I want to reach the B1 level. In my free time, I'm really into sports and spending time with my family.",
      pt: 'Deixe-me contar um pouco sobre minha rotina. De segunda a sexta, acordo cedo, tomo um café forte e foco no meu trabalho. Neste momento, estou dedicando duas horas por dia aos meus estudos de inglês...'
    }
  ],

  // =========================================================================
  // SEMANA 04 (A2: Passado Simples e Histórias)
  // =========================================================================
  'en_b1_semana-02-passado-e-historias.html_day_1': [
    {
      id: 'w4-d1-m1',
      label: 'Modelo 1 (Meu Dia de Ontem)',
      en: "Yesterday was a busy day. I woke up at seven, drank some coffee, and started working at eight. In the afternoon, I had a meeting and finished all my tasks. At night, I cooked dinner, watched an episode of a series, and went to bed around eleven.",
      pt: 'Ontem foi um dia corrido. Acordei às sete, tomei café e comecei a trabalhar às oito. À tarde, tive uma reunião e terminei todas as minhas tarefas. À noite, fiz o jantar, assisti a um episódio de uma série e fui dormir por volta das onze.'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_2': [
    {
      id: 'w4-d2-m1',
      label: 'Modelo 1 (Último Fim de Semana)',
      en: "Last weekend, I had a great time. On Saturday, I went out with my family and we ate at a nice restaurant. On Sunday, I didn't go anywhere because I wanted to rest, so I just stayed home and studied English.",
      pt: 'No último fim de semana, me diverti muito. No sábado, saí com minha família e comemos em um restaurante legal. No domingo, não fui a lugar nenhum porque queria descansar, então só fiquei em casa e estudei inglês.'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_3': [
    {
      id: 'w4-d3-m1',
      label: 'Modelo 1 (Melhor Viagem)',
      en: "A couple of years ago, I went to the beach with my family. It took us about four hours to get there by car. We stayed at a great place, walked on the beach every morning, and ate delicious food. Looking back, it was an amazing trip.",
      pt: 'Alguns anos atrás, fui à praia com minha família. Levamos cerca de quatro horas para chegar lá de carro. Ficamos em um ótimo lugar, caminhamos na praia todas as manhãs e comemos comida deliciosa. Olhando para trás, foi uma viagem incrível.'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_4': [
    {
      id: 'w4-d4-m1',
      label: 'Modelo 1 (Uma Compra Recente)',
      en: "Last month, I bought a new pair of headphones online. Before buying it, I looked for reviews and compared prices for a few days. It arrived really fast, and the sound quality is great. It was totally worth it!",
      pt: 'No mês passado, comprei um fone de ouvido novo online. Antes de comprar, procurei avaliações e comparei preços por alguns dias. Chegou super rápido e a qualidade do som é ótima. Valeu totalmente a pena!'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_5': [
    {
      id: 'w4-d5-m1',
      label: 'Modelo 1 (Used to — 5 Anos Atrás)',
      en: "Back when I was younger, my routine was completely different. I used to have a lot more free time, and I used to play sports almost every day. I didn't use to study English seriously, but now I practice every single day.",
      pt: 'Lá atrás quando eu era mais novo, minha rotina era completamente diferente. Eu costumava ter muito mais tempo livre e costumava praticar esportes quase todos os dias. Eu não costumava estudar inglês a sério, mas agora pratico todos os dias.'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_6': [
    {
      id: 'w4-d6-m1',
      label: 'Modelo 1 (Algo que Não Saiu como Planejado)',
      en: "The other day, I planned to finish a project early, but it didn't work out the way I planned. My computer had an update problem, and it took me two hours to fix it. At first, I was worried, but everything went well in the end.",
      pt: 'Outro dia, planejei terminar um projeto cedo, mas não deu certo do jeito que planejei. Meu computador teve um problema de atualização e levei duas horas para consertar. No começo fiquei preocupado, mas tudo correu bem no final.'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_7': [
    {
      id: 'w4-d7-m1',
      label: 'Modelo Checkpoint Semana 4 (Passado)',
      en: "Yesterday I woke up early, worked on my projects, and studied English. Last weekend was also great because I met my friends and we talked a lot. Back when I started studying English, I thought it was going to be too hard, but I found out that practicing every day makes a huge difference. It was totally worth it!",
      pt: 'Ontem acordei cedo, trabalhei nos meus projetos e estudei inglês. O último fim de semana também foi ótimo porque encontrei meus amigos e conversamos bastante...'
    }
  ],

  // =========================================================================
  // SEMANA 05 (A2: Futuro Natural, Planos, Convites e Negociação)
  // =========================================================================
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_1': [
    {
      id: 'w5-d1-m1',
      label: 'Modelo 1 (Planos de Curto Prazo)',
      en: "Tonight, I'm gonna relax and watch a movie. Tomorrow morning, I'm planning to wake up early and finish my tasks. This weekend, I'm meeting my friends for lunch, and I'm really looking forward to it!",
      pt: 'Hoje à noite, vou relaxar e assistir a um filme. Amanhã de manhã, estou planejando acordar cedo e terminar minhas tarefas. Neste fim de semana, vou encontrar meus amigos para almoçar e estou muito ansioso por isso!'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_2': [
    {
      id: 'w5-d2-m1',
      label: 'Modelo 1 (Minhas 3 Maiores Metas)',
      en: "My main goal for this year is to speak English fluently. Second, I'm planning to grow in my career and work on bigger projects. Third, I'm thinking about travelling abroad next year.",
      pt: 'Minha principal meta para este ano é falar inglês fluentemente. Segundo, estou planejando crescer na carreira e trabalhar em projetos maiores. Terceiro, estou pensando em viajar para o exterior no ano que vem.'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_3': [
    {
      id: 'w5-d3-m1',
      label: 'Modelo 1 (Aceitando, Recusando e Reagendando)',
      en: "That sounds great, count me in! Actually, I'd love to go on Thursday, but I'm afraid I can't make it today because I already have plans. How about Friday afternoon instead? Does three PM work for you?",
      pt: 'Parece ótimo, pode contar comigo! Na verdade, eu adoraria ir na quinta, mas receio que não vou conseguir ir hoje porque já tenho planos. Que tal sexta à tarde em vez disso? Às 15h funciona para você?'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_4': [
    {
      id: 'w5-d4-m1',
      label: 'Modelo 1 (Previsões para Daqui a 5 Anos)',
      en: "In five years, I think I'll have a great international career and I'll speak English every day. Technology will probably change the way we work, and artificial intelligence will help us save a lot of time.",
      pt: 'Daqui a cinco anos, acho que terei uma ótima carreira internacional e falarei inglês todos os dias. A tecnologia provavelmente vai mudar a forma como trabalhamos e a IA nos ajudará a economizar muito tempo.'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_5': [
    {
      id: 'w5-d5-m1',
      label: 'Modelo 1 (Áudio de Trabalho / Reunião)',
      en: "Hey! Are you free tomorrow morning for a quick call? We're gonna review the new project and organize the next steps. Don't worry about the report, I'll take care of it and I'll send it to you as soon as possible.",
      pt: 'Ei! Você está livre amanhã de manhã para uma ligação rápida? Vamos revisar o novo projeto e organizar os próximos passos. Não se preocupe com o relatório, eu cuido disso e te envio o mais rápido possível.'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_6': [
    {
      id: 'w5-d6-m1',
      label: 'Modelo 1 (Viagem dos Sonhos)',
      en: "In the future, I'm planning to travel to the United States and Europe. I'm thinking about visiting famous museums and trying local food. I'm really looking forward to speaking English with native speakers there!",
      pt: 'No futuro, estou planejando viajar para os Estados Unidos e Europa. Estou pensando em visitar museus famosos e experimentar a comida local. Estou muito ansioso para falar inglês com nativos lá!'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_7': [
    {
      id: 'w5-d7-m1',
      label: 'Modelo Checkpoint (Passado, Presente e Futuro)',
      en: "Last week, I worked a lot and studied all the past verbs. Today, I'm practicing my pronunciation and recording my voice in English. Next week, I'm gonna learn new connectors and I'll keep practicing every single day!",
      pt: 'Na semana passada, trabalhei bastante e estudei todos os verbos no passado. Hoje, estou praticando minha pronúncia e gravando minha voz em inglês. Na semana que vem, vou aprender novos conectores e continuarei praticando todos os dias!'
    }
  ],

  // =========================================================================
  // SEMANA 06 (A2+ / B1: Conectores, Fillers, Opiniões e Comparações)
  // =========================================================================
  'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_1': [
    {
      id: 'w6-d1-m1',
      label: 'Modelo 1 (Comparando Cidades)',
      en: "Well, to be honest with you, living in a big city has many opportunities, but on the other hand, traffic is terrible. A smaller city is much quieter and not nearly as expensive as a big capital. All in all, I prefer a peaceful place.",
      pt: 'Bom, para ser sincero com você, morar em uma cidade grande tem muitas oportunidades, mas por outro lado o trânsito é terrível. Uma cidade menor é muito mais tranquila e nem de perto tão cara quanto uma grande capital. No geral, prefiro um lugar tranquilo.'
    }
  ],
  'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_2': [
    {
      id: 'w6-d2-m1',
      label: 'Modelo 1 (Remoto vs. Presencial)',
      en: "From my point of view, working from home is way better than going to the office every day. One of the biggest advantages is saving time in traffic. On the other hand, the main downside is that you miss talking to people in person. All in all, I prefer remote work.",
      pt: 'Do meu ponto de vista, trabalhar de casa é muito melhor do que ir ao escritório todos os dias. Uma das maiores vantagens é economizar tempo no trânsito. Por outro lado, a principal desvantagem é sentir falta de conversar pessoalmente. No geral, prefiro o trabalho remoto.'
    }
  ],
  'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_3': [
    {
      id: 'w6-d3-m1',
      label: 'Modelo 1 (Mudança de Opinião — Actually)',
      en: "Actually, I used to think that learning English as an adult was too difficult, but now I realize that consistency is the secret. The more I practice speaking out loud, the easier it gets!",
      pt: 'Na verdade, eu costumava achar que aprender inglês depois de adulto era difícil demais, mas agora percebo que a consistência é o segredo. Quanto mais pratico falar em voz alta, mais fácil fica!'
    }
  ],

  // =========================================================================
  // SEMANA 07 (B1 Inicial: Situações Reais, Imprevistos e Past Continuous)
  // =========================================================================
  'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_1': [
    {
      id: 'w7-d1-m1',
      label: 'Modelo 1 (Imprevisto Tecnológico)',
      en: "Last week, I was working on my computer when, all of a sudden, the internet went down. My phone battery was about to die, so at that moment I had no idea what to do. Luckily, the connection came back ten minutes later.",
      pt: 'Na semana passada, eu estava trabalhando no meu computador quando, de repente, a internet caiu. A bateria do meu celular estava prestes a acabar, então naquele momento eu não fazia ideia do que fazer. Por sorte, a conexão voltou dez minutos depois.'
    }
  ],
  'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_2': [
    {
      id: 'w7-d2-m1',
      label: 'Modelo 1 (Problema no Hotel)',
      en: "Excuse me, there seems to be a problem with my room. For some reason, the air conditioner isn't working properly and the Wi-Fi is very slow. Would it be possible to move to another room, please?",
      pt: 'Com licença, parece haver um problema com meu quarto. Por algum motivo, o ar-condicionado não está funcionando direito e o Wi-Fi está muito lento. Seria possível mudar para outro quarto, por favor?'
    }
  ],

  // =========================================================================
  // SEMANA 08 (B1: Present Perfect, Experiências, For & Since)
  // =========================================================================
  'en_b1_semana-06-experiencias-present-perfect.html_day_1': [
    {
      id: 'w8-d1-m1',
      label: 'Modelo 1 (Experiências + Passado Simples)',
      en: "I've traveled to some amazing places in Brazil. For example, I went to the Northeast two years ago and it was unforgettable. I've also watched many movies in English—last week I watched a great documentary and understood almost everything!",
      pt: 'Já viajei para lugares incríveis no Brasil. Por exemplo, fui ao Nordeste há dois anos e foi inesquecível. Também já assisti a muitos filmes em inglês — semana passada assisti a um ótimo documentário e entendi quase tudo!'
    }
  ],
  'en_b1_semana-06-experiencias-present-perfect.html_day_2': [
    {
      id: 'w8-d2-m1',
      label: 'Modelo 1 (I\'ve never... mas quero fazer)',
      en: "I've never been abroad, but I've always wanted to visit Canada and the United States. I've never tried snowboarding either, and I'd love to try it someday!",
      pt: 'Nunca estive no exterior, mas sempre quis visitar o Canadá e os Estados Unidos. Também nunca experimentei snowboard, e adoraria experimentar algum dia!'
    }
  ],

  // =========================================================================
  // SEMANA 09 (B1: Conditionals, Conselhos e Paraphrasing)
  // =========================================================================
  'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_1': [
    {
      id: 'w9-d1-m1',
      label: 'Modelo 1 (Second Conditional — Hipóteses)',
      en: "If I had more free time during the week, I'd travel more and learn another language. And if I could live anywhere in the world for a year, I'd probably choose a city where everyone speaks English.",
      pt: 'Se eu tivesse mais tempo livre durante a semana, viajaria mais e aprenderia outro idioma. E se eu pudesse morar em qualquer lugar do mundo por um ano, provavelmente escolheria uma cidade onde todos falam inglês.'
    }
  ],
  'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_2': [
    {
      id: 'w9-d2-m1',
      label: 'Modelo 1 (Conselhos para Iniciante)',
      en: "If I were you, I'd practice speaking out loud every single day from day one. You should definitely focus on complete chunks instead of isolated words. As long as you stay consistent, you'll reach fluency much faster!",
      pt: 'Se eu fosse você, praticaria falar em voz alta todos os dias desde o primeiro dia. Você definitivamente deveria focar em chunks completos em vez de palavras isoladas. Contanto que você mantenha a consistência, alcançará a fluência muito mais rápido!'
    }
  ],

  // =========================================================================
  // SEMANA 10 (Consolidação B1: Phrasal Verbs, Argumentação e Simulação)
  // =========================================================================
  'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_1': [
    {
      id: 'w10-d1-m1',
      label: 'Modelo 1 (História com Phrasal Verbs)',
      en: "This week, I had to deal with a few unexpected tasks at work, but I figured out how to solve them quickly. Even when things get tough, I never give up. On Friday, I'm looking forward to catching up with my friends.",
      pt: 'Esta semana, tive que lidar com algumas tarefas inesperadas no trabalho, mas descobri como resolvê-las rapidamente. Mesmo quando as coisas ficam difíceis, nunca desisto. Na sexta-feira, estou ansioso para pôr o papo em dia com meus amigos.'
    }
  ]
};

export function getModelsForChallenge(
  storageKey: string,
  challengeTitle: string,
  weekChunks: { en: string; pt: string }[],
  modelsMap: Record<string, ChallengeModel[]> = CHALLENGE_MODELS,
  placeholderFallback = 'something nice'
): ChallengeModel[] {
  if (modelsMap[storageKey]) {
    return modelsMap[storageKey];
  }

  // Smart fallback generated from the week's chunks if not explicitly mapped
  const sample1 = weekChunks.slice(0, 3);
  const sample2 = weekChunks.slice(3, 6);

  const cleanChunk = (text: string) =>
    text
      .replace(/\[\+\s*verb-ing\s*\/?\s*noun?\]/gi, 'doing this')
      .replace(/\[\+\s*verb-ing\]/gi, 'working on this')
      .replace(/\[\+\s*participle\]/gi, 'done that')
      .replace(/\[verb\]/gi, 'practice English')
      .replace(/\[.*?\]/g, placeholderFallback)
      .replace(/\.\.\./g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const models: ChallengeModel[] = [];

  if (sample1.length > 0) {
    models.push({
      id: `${storageKey}-auto-1`,
      label: `Modelo Sugerido 1 (${challengeTitle.split(':')[0]})`,
      en: sample1.map((c) => cleanChunk(c.en)).join(' '),
      pt: sample1.map((c) => c.pt.replace(/\.\.\./g, '')).join(' ')
    });
  }

  if (sample2.length > 0) {
    models.push({
      id: `${storageKey}-auto-2`,
      label: `Modelo Sugerido 2 (${challengeTitle.split(':')[0]})`,
      en: sample2.map((c) => cleanChunk(c.en)).join(' '),
      pt: sample2.map((c) => c.pt.replace(/\.\.\./g, '')).join(' ')
    });
  }

  return models;
}
