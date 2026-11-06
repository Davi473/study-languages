export interface ChunkItem {
  id: number;
  en: string;
  pt: string;
  note?: string;
}

export interface ChunkCategory {
  title: string;
  items: ChunkItem[];
}

export interface ShadowingScript {
  id: string;
  title: string;
  subtitle: string;
  lines: {
    speaker?: string;
    text: string;
  }[];
}

export interface DailyChallenge {
  day: number;
  storageKey: string;
  title: string;
  description: string;
  isCheckpoint?: boolean;
}

export interface SpecialTip {
  title: string;
  items: string[];
}

export type CourseModule = 'A0-A1' | 'A1-B1';

export function formatWeekNum(n: number): string {
  return String(n).padStart(2, '0');
}

export interface WeekData {
  week: number;
  module: CourseModule;
  slug: string;
  badge: string;
  level: string;
  shortTitle: string;
  title: string;
  description: string;
  goal: string;
  specialTip?: SpecialTip;
  chunkCategories: ChunkCategory[];
  scripts: ShadowingScript[];
  challenges: DailyChallenge[];
  roleplayTitle: string;
  roleplayPrompt: string;
}

export interface FlashcardItem {
  id: number;
  front: string;
  back: string;
  week: number;
  module: CourseModule;
}

export const ROUTINE_BLOCKS = [
  {
    id: 'chunks',
    block: 'Bloco 1 • Parte A',
    title: 'Aquecimento & Chunks no Flashcards Deluxe',
    minutes: 20,
    color: 'indigo',
    steps: [
      'Estudar e repetir em voz alta os 15 a 25 chunks (blocos de frases) da semana no app Flashcards Deluxe ou no Estúdio Interativo.',
      'Ouvir a pronúncia nativa clicando no botão de áudio de cada chunk.',
      'Criar 3 frases reais sobre a sua própria vida usando os blocos novos.'
    ]
  },
  {
    id: 'shadowing',
    block: 'Bloco 1 • Parte B',
    title: 'Input Compreensível + Técnica de Shadowing',
    minutes: 40,
    color: 'indigo',
    steps: [
      '15 min: Ler e ouvir o Script de Shadowing da semana entendendo 100% do sentido e observando o Connected Speech.',
      '25 min: Fazer o Shadowing ativo (repetir em voz alta junto com o áudio, imitando ritmo, velocidade e emoção em menos de 45s).'
    ]
  },
  {
    id: 'monologue',
    block: 'Bloco 2 • Parte A',
    title: 'Monólogo Gravado Sem Ler',
    minutes: 20,
    color: 'emerald',
    steps: [
      '5 min: Planejar mentalmente 3 tópicos sobre a pergunta do dia (sem escrever o texto inteiro!).',
      '5 min: Gravar um áudio de 3 a 5 minutos respondendo ao desafio do dia usando o gravador integrado.',
      '10 min: Ouvir sua gravação, identificar onde travou, anotar o chunk que faltou e regravar mais fluido.'
    ]
  },
  {
    id: 'roleplay',
    block: 'Bloco 2 • Parte B',
    title: 'Simulação de Conversa / Roleplay por Voz',
    minutes: 40,
    color: 'purple',
    steps: [
      'Copiar o Prompt de Roleplay da semana e colar no ChatGPT Voice, Gemini Live ou parceiro de estudos.',
      'Foco em velocidade de resposta: responder em menos de 2 segundos usando fillers ("Well, actually...", "Let me think...").'
    ]
  }
];

export const GOLDEN_RULES = [
  {
    title: 'Proibido estudar em silêncio',
    desc: 'Se a sua boca não está se mexendo, você está treinando leitura, não fala. A fala é um exercício motor (músculos da língua e maxilar).'
  },
  {
    title: 'Use a Regra dos 2 Segundos',
    desc: 'Quando alguém (ou a IA) fizer uma pergunta, comece a responder em até 2 segundos usando um starter ("Well, to be honest...", "That\'s a good question..."). Isso impede seu cérebro de abrir o "tradutor mental" do português.'
  },
  {
    title: 'Não pare a frase por causa de uma palavra',
    desc: 'Esqueceu como se diz "liquidificador"? Diga "that machine you use to make juice in the kitchen" e continue falando! Isso é o que define um falante B1.'
  }
];

export const WEEKS_DATA: WeekData[] = [
  {
    week: 1,
    module: 'A0-A1',
    slug: 'semana-a0-01-primeiros-passos-e-sobrevivencia.html',
    badge: 'Semana 01 de 10 • A0 → A1 (Base 1)',
    level: 'A0 (Do Zero)',
    shortTitle: 'Fundação A0 & Sobrevivência',
    title: 'Semana 01: Fundação A0 — Sons do Inglês, "To Be", Apresentação e Sobrevivência Imediata',
    description: 'Sons essenciais do inglês, verbo To Be com contrações, cumprimentos, família e kit de sobrevivência.',
    goal: 'Sair do zero absoluto (A0) perdendo o medo de abrir a boca: dominar a pronúncia base sem colocar "i" no final das palavras, apresentar-se com segurança usando contrações reais (I\'m, You\'re, He\'s, It\'s) e usar frases de sobrevivência desde o primeiro dia.',
    specialTip: {
      title: 'Dica de Ouro Fonética A0: Os 4 Sons que Destravam o Iniciante Brasileiro',
      items: [
        '1. O "E" no final das palavras em inglês é MUDO: name → "neim" | like → "laik" | live → "liv" | have → "rév" (Nunca diga "neimi" ou "laiki"!).',
        '2. Pare na consoante seca (sem adicionar "i" no final): work → "uôrk" (não "uórki") | good → "gud" (não "gudi") | Brasil em inglês termina com L no céu da boca: Brazil → "bra-zêl".',
        '3. Nativos sempre usam contrações na fala: I am → I\'m ("aim") | You are → You\'re ("iôr") | He is → He\'s ("riz") | She is → She\'s ("xiz") | It is → It\'s ("its").',
        '4. Perca o medo do "TH": coloque de leve a ponta da língua entre os dentes e sopre em Thank you ("fénk iu") e Think ("fink"), ou vibre em This ("dês") e That ("dét").'
      ]
    },
    chunkCategories: [
      {
        title: 'Cumprimentos, Identidade e Verbo "To Be" Natural (Contrações)',
        items: [
          { id: 1, en: "Hi! Nice to meet you. I'm [name].", pt: 'Oi! Prazer em conhecer você. Eu sou o(a) [nome].', note: 'Pronúncia: "Nais tu mit iu. Aim..."' },
          { id: 2, en: "I'm from [city], Brazil.", pt: 'Eu sou de [cidade], Brasil.', note: 'Pronúncia: "Aim frôm..."' },
          { id: 3, en: 'I live in [city] with my family.', pt: 'Eu moro em [cidade] com a minha família.', note: 'Pronúncia conectada: "Ai li-vin..."' },
          { id: 4, en: "I'm [age] years old.", pt: 'Eu tenho [idade] anos de idade.', note: 'Em inglês você "é" X anos velho: "I\'m twenty-five years old" (nunca use "I have" para idade!).' },
          { id: 5, en: 'How are you doing today?', pt: 'Como você está hoje? / Tudo bem?', note: 'Pronúncia: "Rau ar iu du-in tu-dei?"' },
          { id: 6, en: "I'm doing great, thanks! And you?", pt: 'Estou muito bem, obrigado! E você?' },
          { id: 7, en: 'See you later! Have a good day!', pt: 'Até mais tarde! Tenha um bom dia!', note: 'Pronúncia: "Si iu lei-rer! Ré-va gud dei!"' }
        ]
      },
      {
        title: 'Suas Primeiras Frases de Ação, Gostos e Rotina Básica (A0)',
        items: [
          { id: 8, en: 'I like [coffee / music / sports] a lot.', pt: 'Eu gosto muito de [café / música / esportes].' },
          { id: 9, en: "I don't like waking up early.", pt: 'Eu não gosto de acordar cedo.', note: 'O "t" de don\'t quase some na fala rápida: "Ai dôn laik..."' },
          { id: 10, en: 'I have a [job / car / dog / brother].', pt: 'Eu tenho um [emprego / carro / cachorro / irmão].', note: 'Pronúncia conectada: "Ai ré-va..."' },
          { id: 11, en: 'I work from home / I work in an office.', pt: 'Eu trabalho de casa / Eu trabalho em um escritório.' },
          { id: 12, en: 'I study English every day.', pt: 'Eu estudo inglês todos os dias.' },
          { id: 13, en: 'I speak Portuguese and a little bit of English.', pt: 'Eu falo português e um pouquinho de inglês.', note: 'Pronúncia: "a li-rôl bi-rôv In-glish"' }
        ]
      },
      {
        title: 'Apontando Coisas, Pessoas e Lugares (This / That / He / She / It)',
        items: [
          { id: 14, en: "He's my brother / She's my friend.", pt: 'Ele é meu irmão / Ela é minha amiga.' },
          { id: 15, en: 'What is this in English?', pt: 'O que é isto em inglês?', note: 'Use para perguntar o nome de qualquer objeto perto de você.' },
          { id: 16, en: "This is my phone, and that's my computer.", pt: 'Este é o meu celular, e aquele é o meu computador.' },
          { id: 17, en: 'Where is the bathroom, please?', pt: 'Onde fica o banheiro, por favor?' },
          { id: 18, en: "It's really good! / It's very easy.", pt: 'É muito bom! / É muito fácil.', note: 'Em inglês, sempre coloque "It\'s" antes de dizer "é bom / é fácil".' },
          { id: 19, en: "It's too expensive / It's cheap.", pt: 'É caro demais / É barato.' }
        ]
      },
      {
        title: 'Kit de Sobrevivência A0 (Para Não Voltar ao Português!)',
        items: [
          { id: 20, en: 'Excuse me, can you help me, please?', pt: 'Com licença, você pode me ajudar, por favor?' },
          { id: 21, en: "Sorry, I'm a beginner in English.", pt: 'Desculpe, eu sou iniciante em inglês.' },
          { id: 22, en: 'Can you speak slowly, please?', pt: 'Você pode falar devagar, por favor?' },
          { id: 23, en: 'Can you repeat that, please?', pt: 'Você pode repetir isso, por favor?' },
          { id: 24, en: 'What does [word] mean?', pt: 'O que significa [palavra]?', note: 'Pronúncia: "Uót dâz ... min?"' },
          { id: 25, en: "Thank you so much! / You're welcome!", pt: 'Muito obrigado(a)! / De nada (por nada)!' }
        ]
      }
    ],
    scripts: [
      {
        id: 'w0-a',
        title: 'Script A: Minha Primeira Apresentação em Inglês (Nível A0)',
        subtitle: 'Dias 1 a 3 • Ouça na velocidade 0.85x primeiro e depois em 1.0x',
        lines: [
          {
            text: "Hi! Nice to meet you! I'm from Brazil, and I live in a nice city with my family. I speak Portuguese, and right now I'm a beginner in English. I study English every day because I like learning new things. I work from Monday to Friday, and in my free time, I like music, movies, and coffee a lot! It's very good to practice speaking out loud. Thank you so much for listening!"
          }
        ]
      },
      {
        id: 'w0-b',
        title: 'Script B: Primeiro Diálogo de Sobrevivência (Conhecendo Alguém)',
        subtitle: 'Dias 4 a 7 • Treine fazer a pergunta (A) e dar a resposta (B)',
        lines: [
          { speaker: 'A', text: 'Hi! How are you doing today?' },
          { speaker: 'B', text: "I'm doing great, thanks! And you?" },
          { speaker: 'A', text: "I'm good! Nice to meet you. Where are you from?" },
          { speaker: 'B', text: "I'm from Brazil. Sorry, I'm a beginner in English, so I speak a little bit slowly." },
          { speaker: 'A', text: 'No problem at all! Your English is really good!' },
          { speaker: 'B', text: 'Thank you so much!' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'en_a0_semana-01_day_1', title: 'Dia 1: Destravando a Identidade (1 a 2 min)', description: 'Grave seu primeiro áudio dizendo "Hi! Nice to meet you!", seu nome ("I\'m..."), de onde você é ("I\'m from..."), onde mora ("I live in...") e sua idade ("I\'m X years old"). Repita 3 vezes até sair sem gaguejar!' },
      { day: 2, storageKey: 'en_a0_semana-01_day_2', title: 'Dia 2: O Que Eu Gosto e Não Gosto ("I like / I don\'t like")', description: 'Fale 5 coisas de que você gosta muito ("I like ... a lot") e 3 coisas de que você não gosta ("I don\'t like..."). Cuide para não falar "laiki"!' },
      { day: 3, storageKey: 'en_a0_semana-01_day_3', title: 'Dia 3: O Que Eu Tenho e Objetos ao Redor ("I have / This is")', description: 'Olhe ao seu redor no quarto ou escritório e aponte 6 objetos em voz alta usando "This is my..." e "I have a...".' },
      { day: 4, storageKey: 'en_a0_semana-01_day_4', title: 'Dia 4: Apresentando 3 Pessoas da Família ("He\'s / She\'s")', description: 'Apresente 3 pessoas importantes para você dizendo o nome delas, quem são ("He\'s my brother / She\'s my mother / She\'s my wife") e onde moram.' },
      { day: 5, storageKey: 'en_a0_semana-01_day_5', title: 'Dia 5: Kit de Sobrevivência em Ação', description: 'Grave um áudio treinando de cor todas as 6 frases de sobrevivência: pedindo ajuda ("Excuse me, can you help me?"), pedindo para falar devagar, pedindo para repetir e perguntando o significado de uma palavra.' },
      { day: 6, storageKey: 'en_a0_semana-01_day_6', title: 'Dia 6: Minha Rotina Básica em 8 Frases Curtas', description: 'Junte os blocos que aprendeu para falar onde você trabalha/estuda, que línguas você fala e o que faz todos os dias ("I study English every day").' },
      { day: 7, storageKey: 'en_a0_semana-01_day_7', title: 'Dia 7: Checkpoint A0 (Primeira Vitória!)', description: 'Grave 2 a 3 minutos seguidos se apresentando por completo, falando da sua família, do que gosta e usando as frases da Semana 01 sem ler o papel!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay A0 (Tutor Bilíngue Paciente — 40 min/dia)',
    roleplayPrompt: `Act as an extremely patient, warm, and encouraging English teacher helping an absolute beginner (Level A0 moving to A1) who speaks Brazilian Portuguese.
Rules for our voice session:
1. Speak slowly and use very simple, short sentences (A0/A1 vocabulary only).
2. Ask me ONE basic question at a time: my name, where I'm from, my age, my family, things I like ("I like..."), and things I have ("I have...").
3. If I get stuck or ask in Portuguese, give me the exact English chunk to repeat out loud, explain the pronunciation simply in Portuguese, and ask me to say the full sentence again.
4. Praise my effort and help me feel confident speaking from day one.
Let's start now: greet me slowly and ask my name!`
  },
  {
    week: 2,
    module: 'A0-A1',
    slug: 'semana-a0-02-verbos-poderosos-pedidos-e-numeros.html',
    badge: 'Semana 02 de 10 • A0 → A1 (Base 2)',
    level: 'A0 → A1',
    shortTitle: 'Want, Need, Can & Pedidos',
    title: 'Semana 02: Construindo Frases no Dia a Dia — Want, Need, Can, Horas, Números e Pedidos',
    description: 'Os verbos multiplicadores (want to, need to, can), horas, preços, dias da semana e perguntas básicas.',
    goal: 'Concluir a base A0 → A1 aprendendo a "Fórmula Multiplicadora": juntar I want to (quero), I need to (preciso), I have to (tenho que) e I can (posso/consigo) com verbos do dia a dia para se virar em cafés, lojas, viagens e conversas básicas.',
    specialTip: {
      title: 'A Fórmula Multiplicadora A0 → A1: Como Criar 100+ Frases Sem Decorar Gramática',
      items: [
        'Basta juntar um BLOCO PODEROSO + um VERBO DE AÇÃO simples (go, eat, drink, buy, work, study, sleep, pay, speak, help):',
        '• I want to + ação ("I want to eat" / Na fala rápida: "I wanna eat") = Eu quero comer.',
        '• I need to + ação ("I need to go now") = Eu preciso ir agora.',
        '• I can + ação ("I can help you" / Negativa: "I can\'t talk now") = Eu posso ajudar / Não posso falar agora.',
        '• Para transformar em pergunta, basta colocar "Do you...?" ou "Can I...?" na frente: "Do you want to go?" | "Can I pay by card?"'
      ]
    },
    chunkCategories: [
      {
        title: 'Os Verbos Multiplicadores (Want to / Need to / Have to / Would like)',
        items: [
          { id: 1, en: 'I want to learn English fast.', pt: 'Eu quero aprender inglês rápido.', note: 'Na fala natural, "want to" vira "wanna": "I wanna learn English fast."' },
          { id: 2, en: 'Today, I need to [work / study / buy food].', pt: 'Hoje, eu preciso [trabalhar / estudar / comprar comida].' },
          { id: 3, en: 'I have to go now. Talk to you later!', pt: 'Eu tenho que ir agora. Falo com você mais tarde!' },
          { id: 4, en: 'Do you want to grab something to eat?', pt: 'Você quer pegar alguma coisa para comer?' },
          { id: 5, en: 'What do you want to do today?', pt: 'O que você quer fazer hoje?', note: 'Pronúncia natural: "Uót du iu uô-na du tu-dei?"' },
          { id: 6, en: "I don't need this right now, thank you.", pt: 'Eu não preciso disto agora, obrigado(a).' },
          { id: 7, en: "I'd like a coffee with milk, please.", pt: 'Eu gostaria de um café com leite, por favor.', note: '"I\'d like" ("aid laik") é a forma mais educada de pedir comida ou bebida.' }
        ]
      },
      {
        title: 'Habilidades, Permissão e Pedidos Práticos (Can / Can\'t / Can I)',
        items: [
          { id: 8, en: 'I can understand a lot, but I want to speak better.', pt: 'Eu consigo entender bastante, mas quero falar melhor.' },
          { id: 9, en: "Sorry, I can't talk right now. I'm busy.", pt: 'Desculpe, não posso falar agora. Estou ocupado(a).' },
          { id: 10, en: 'Can I get [a water / the menu / the check], please?', pt: 'Você pode me trazer [uma água / o cardápio / a conta], por favor?' },
          { id: 11, en: 'Can I pay by credit card?', pt: 'Posso pagar com cartão de crédito?' },
          { id: 12, en: 'Can you send me a message on WhatsApp?', pt: 'Você pode me mandar uma mensagem no WhatsApp?' },
          { id: 13, en: 'How can I get to the [hotel / airport / station]?', pt: 'Como eu consigo chegar ao [hotel / aeroporto / estação]?' }
        ]
      },
      {
        title: 'Horas, Dias da Semana, Números e Preços',
        items: [
          { id: 14, en: "What time is it? / It's [eight] o'clock.", pt: 'Que horas são? / São [oito] horas em ponto.' },
          { id: 15, en: 'From Monday to Friday, I start at [eight] AM.', pt: 'De segunda a sexta, eu começo às [oito] da manhã.' },
          { id: 16, en: 'On the weekend, I like to rest at home.', pt: 'No fim de semana, eu gosto de descansar em casa.' },
          { id: 17, en: 'How much is this? / How much does it cost?', pt: 'Quanto custa isto? / Quanto custa?' },
          { id: 18, en: "It's [twenty] dollars. / I'll take it!", pt: 'Custa [vinte] dólares. / Eu vou levar!' },
          { id: 19, en: 'My phone number is... / My email is...', pt: 'Meu número de telefone é... / Meu e-mail é...', note: 'Dica: em números de telefone, o zero é lido como a letra "O" ("ou").' }
        ]
      },
      {
        title: 'As 6 Perguntas Essenciais (What, Where, When, Who, Why, How)',
        items: [
          { id: 20, en: 'Where do you live? / Where do you work?', pt: 'Onde você mora? / Onde você trabalha?' },
          { id: 21, en: 'What time do you usually wake up?', pt: 'A que horas você geralmente acorda?' },
          { id: 22, en: 'Who do you live with?', pt: 'Com quem você mora?' },
          { id: 23, en: "When is your birthday? / It's in [month].", pt: 'Quando é o seu aniversário? / É em [mês].' },
          { id: 24, en: 'Why are you learning English?', pt: 'Por que você está aprendendo inglês?' },
          { id: 25, en: 'Because I want better opportunities in my life!', pt: 'Porque eu quero oportunidades melhores na minha vida!', note: 'Use "Why" na pergunta e "Because" na resposta!' }
        ]
      }
    ],
    scripts: [
      {
        id: 'w02-a',
        title: 'Script A: Um Dia Prático com "Want to", "Need to" e Horários',
        subtitle: 'Dias 1 a 3 • Praticando os verbos multiplicadores e dias da semana',
        lines: [
          {
            text: "From Monday to Friday, I usually wake up at seven AM. First, I need to drink a big cup of coffee because I don't like waking up tired! Then, I have to work from eight AM to five PM. After work, I want to relax a little bit, but I also need to study English for two hours. Why am I learning English? Because I want better opportunities in my career and I want to travel! Right now, I can understand a lot, and every day I can speak a little better."
          }
        ]
      },
      {
        id: 'w02-b',
        title: 'Script B: No Café e nas Compras (Situação Real A1)',
        subtitle: 'Dias 4 a 7 • Pratique pedir, perguntar o preço e pagar',
        lines: [
          { speaker: 'A', text: 'Hi there! How can I help you today?' },
          { speaker: 'B', text: "Hi! I'd like a large coffee with milk and a cheese sandwich, please." },
          { speaker: 'A', text: 'Sure! Anything else?' },
          { speaker: 'B', text: 'Can I also get a bottle of water, please? How much is everything?' },
          { speaker: 'A', text: "It's twelve dollars." },
          { speaker: 'B', text: 'Great! Can I pay by credit card?' },
          { speaker: 'A', text: 'Yes, of course! Here you go. Have a good day!' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'en_a0_semana-02_day_1', title: 'Dia 1: O Que Eu Quero, Preciso e Tenho Que Fazer Hoje', description: 'Grave 2 a 3 minutos criando 5 frases reais com "I want to..." (ou "I wanna..."), 5 frases com "I need to..." e 3 frases com "I have to..." sobre o seu dia de hoje.' },
      { day: 2, storageKey: 'en_a0_semana-02_day_2', title: 'Dia 2: Meus Horários e Dias da Semana', description: 'Diga os 7 dias da semana em voz alta e conte a que horas você acorda, começa a trabalhar/estudar, almoça e vai dormir ("From Monday to Friday, I...").' },
      { day: 3, storageKey: 'en_a0_semana-02_day_3', title: 'Dia 3: O Que Eu Consigo e Não Consigo Fazer ("I can / I can\'t")', description: 'Conte 5 coisas que você sabe/consegue fazer ("I can cook / I can drive / I can speak Portuguese") e 4 coisas que você ainda não sabe ou não pode fazer agora ("I can\'t...").' },
      { day: 4, storageKey: 'en_a0_semana-02_day_4', title: 'Dia 4: Simulando um Pedido em Restaurante e Loja', description: 'Simule em voz alta que você entrou em um café nos EUA: cumprimente o atendente, peça uma bebida e uma comida com "I\'d like..." e "Can I get...", pergunte o preço ("How much is it?") e pergunte se pode pagar com cartão.' },
      { day: 5, storageKey: 'en_a0_semana-02_day_5', title: 'Dia 5: Dominando as 6 Perguntas (What, Where, When, Who, Why, How)', description: 'Grave um áudio fazendo 6 perguntas completas para um amigo imaginário e depois respondendo a cada uma delas com os seus próprios dados!' },
      { day: 6, storageKey: 'en_a0_semana-02_day_6', title: 'Dia 6: Soletrando, Números, Telefone e E-mail', description: 'Diga em inglês sua data de aniversário, seu número de telefone dígito por dígito, seu e-mail (usando "@" = "at" e "." = "dot") e o preço de 4 coisas que você comprou recentemente.' },
      { day: 7, storageKey: 'en_a0_semana-02_day_7', title: 'Dia 7: Checkpoint de Graduação A0 → A1 (3 Minutos!)', description: 'Parabéns! Fale por 3 minutos ininterruptos juntando tudo das Semanas 01 e 02: quem você é, sua família, seus horários da semana, o que você quer e precisa fazer este mês e por que está aprendendo inglês. Você agora está pronto para o módulo A1 → B1!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay A0 → A1 (3 Situações Práticas Guiadas — 40 min/dia)',
    roleplayPrompt: `Act as a friendly, patient English coach for a student finishing the A0 -> A1 foundation module.
Today we will practice 3 short, practical survival roleplays one by one:
Roleplay 1 (Coffee Shop): You are a barista. Help me order food and drinks using "I'd like...", "Can I get...", ask the price ("How much is it?"), and pay by card.
Roleplay 2 (Daily Needs & Schedule): Ask me about my week, what time I wake up, what I want to do ("I want to..."), and what I need to do today ("I need to...").
Roleplay 3 (WH- Questions): Ask me simple Where, When, Who, and Why questions, and encourage me to ask you questions back.
Speak clearly at an A1 pace and give me encouraging feedback after each roleplay. Let's start Roleplay 1 at the coffee shop!`
  },
  {
    week: 3,
    module: 'A1-B1',
    slug: 'semana-01-rotina-e-fluencia-presente.html',
    badge: 'Semana 03 de 10 • A1 → A2',
    level: 'A1 → A2',
    shortTitle: 'Presente & Rotina Real',
    title: 'Semana 03: Destravamento do Presente, Rotina Real e Fluência Inicial',
    description: 'Present Simple, Present Continuous, perguntas de sobrevivência e conectores iniciais.',
    goal: 'Sair das respostas curtas de nível A1 ("I work. I like music.") e falar com naturalidade sobre quem você é, sua rotina, o que está fazendo no momento e manter uma conversa viva fazendo perguntas.',
    chunkCategories: [
      {
        title: 'Falando sobre você e sua rotina (Present Simple)',
        items: [
          { id: 1, en: 'I work as a [profession] / I study [field]...', pt: 'Eu trabalho como... / Eu estudo...', note: 'Pronúncia conectada: "I wor-ka-za..."' },
          { id: 2, en: 'On weekdays, I usually wake up around [time]...', pt: 'Nos dias de semana, eu geralmente acordo por volta das...' },
          { id: 3, en: 'The first thing I do in the morning is...', pt: 'A primeira coisa que faço de manhã é...' },
          { id: 4, en: 'It takes me about [X] minutes to get to...', pt: 'Leva cerca de X minutos para eu chegar em...' },
          { id: 5, en: "In my free time, I'm really into...", pt: 'No meu tempo livre, eu curto muito...', note: 'Ex: "In my free time, I\'m really into playing video games and working out."' },
          { id: 6, en: "I'm not a big fan of...", pt: 'Eu não sou muito fã de...' },
          { id: 7, en: 'It depends on the day, but most of the time I...', pt: 'Depende do dia, mas na maioria das vezes eu...' },
          { id: 8, en: 'Once or twice a week, I like to...', pt: 'Uma ou duas vezes por semana, eu gosto de...' }
        ]
      },
      {
        title: 'Falando sobre o momento atual (Present Continuous)',
        items: [
          { id: 9, en: "Right now, I'm focusing on...", pt: 'Neste momento, estou focando em...' },
          { id: 10, en: "These days, I'm trying to improve my...", pt: 'Ultimamente/Nesses dias, estou tentando melhorar meu...' },
          { id: 11, en: "I'm currently working on a project that...", pt: 'Atualmente estou trabalhando em um projeto que...' },
          { id: 12, en: "At the moment, I'm looking for...", pt: 'No momento, estou procurando por...' }
        ]
      },
      {
        title: 'Perguntas de Sobrevivência e Manutenção de Conversa',
        items: [
          { id: 13, en: 'What do you do for a living?', pt: 'O que você faz da vida / qual sua profissão?' },
          { id: 14, en: 'What do you like to do for fun?', pt: 'O que você gosta de fazer para se divertir?' },
          { id: 15, en: "How's your day going so far?", pt: 'Como está sendo o seu dia até agora?' },
          { id: 16, en: 'What about you? How do you usually...?', pt: 'E você? Como você costuma...?' },
          { id: 17, en: 'Wait, what do you mean by [...]?', pt: 'Espera, o que você quer dizer com [...]?' },
          { id: 18, en: 'How do you say [...] in English?', pt: 'Como se diz [...] em inglês?' },
          { id: 19, en: 'Sorry, could you speak a little slower, please?', pt: 'Desculpe, você poderia falar um pouco mais devagar, por favor?' },
          { id: 20, en: 'Let me see if I got this right...', pt: 'Deixa eu ver se entendi direito...' }
        ]
      },
      {
        title: 'Conectores Iniciais para Juntar Frases',
        items: [
          { id: 21, en: '...because it helps me to...', pt: '...porque isso me ajuda a...' },
          { id: 22, en: '...so I usually have to...', pt: '...então eu geralmente tenho que...' },
          { id: 23, en: "...especially when I'm tired.", pt: '...especialmente quando estou cansado.' },
          { id: 24, en: 'To be honest, I prefer...', pt: 'Para ser sincero, eu prefiro...' },
          { id: 25, en: 'Besides that, I also...', pt: 'Além disso, eu também...' }
        ]
      }
    ],
    scripts: [
      {
        id: 'w1-a',
        title: 'Script A: Falando sobre a Rotina Real',
        subtitle: 'Treinar nos Dias 1 a 3 • Meta: falar fluido em menos de 45 segundos',
        lines: [
          {
            text: "Hi! To be honest, my routine is pretty busy during the week. On weekdays, I usually wake up around seven [wake-u-paround] and the first thing I do is make some coffee. I work as a developer, so I spend most of my day in front of the computer. In the afternoon, I usually have a lot of tasks to finish, but around six PM, I like to take a break. In my free time, I'm really into watching movies and learning new skills. These days, I'm trying to practice my English every single day because I want to speak fluently soon."
          }
        ]
      },
      {
        id: 'w1-b',
        title: 'Script B: Diálogo Natural de Apresentação',
        subtitle: 'Treinar nos Dias 4 a 7 • Pratique os dois papéis (A e B)',
        lines: [
          { speaker: 'A', text: "Hey! How's your day going so far?" },
          { speaker: 'B', text: 'Pretty good, thanks! A bit busy, to be honest. What about you?' },
          { speaker: 'A', text: 'Same here! By the way, what do you do for a living?' },
          { speaker: 'B', text: "I'm currently working on a tech project, so my schedule is kind of crazy right now. What do you like to do for fun when you're not working?" },
          { speaker: 'A', text: "It depends on the day, but most of the time I like going to the gym or hanging out with friends. I'm not a big fan of staying home all weekend." }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'en_b1_semana-01-rotina-e-fluencia-presente.html_day_1', title: 'Dia 1: Quem é você?', description: 'Fale seu nome, de onde é, o que faz da vida, o que gosta e o que não gosta de fazer (Use pelo menos 5 chunks da lista).' },
      { day: 2, storageKey: 'en_b1_semana-01-rotina-e-fluencia-presente.html_day_2', title: 'Dia 2: Rotina Ideal vs. Real', description: 'Descreva sua manhã e sua tarde perfeitas versus sua rotina real de segunda a sexta.' },
      { day: 3, storageKey: 'en_b1_semana-01-rotina-e-fluencia-presente.html_day_3', title: 'Dia 3: Pessoas Próximas (3ª Pessoa)', description: 'Fale sobre 3 pessoas próximas a você (um amigo, familiar ou colega): quem são, o que fazem e o que vocês gostam de fazer juntos (treine "He/She works as...", "He\'s really into...").' },
      { day: 4, storageKey: 'en_b1_semana-01-rotina-e-fluencia-presente.html_day_4', title: 'Dia 4: Fase Atual (Present Continuous)', description: 'O que você está fazendo nesta fase da sua vida? Fale sobre seus projetos atuais, o que está estudando e o que está tentando melhorar.' },
      { day: 5, storageKey: 'en_b1_semana-01-rotina-e-fluencia-presente.html_day_5', title: 'Dia 5: Meus Hobbies e Frequência', description: 'Fale sobre seus hobbies: explique por que você gosta deles e com que frequência você os pratica.' },
      { day: 6, storageKey: 'en_b1_semana-01-rotina-e-fluencia-presente.html_day_6', title: 'Dia 6: Entrevistando um Colega', description: 'Grave um áudio fazendo 10 perguntas diferentes como se estivesse entrevistando um novo colega estrangeiro.' },
      { day: 7, storageKey: 'en_b1_semana-01-rotina-e-fluencia-presente.html_day_7', title: 'Dia 7: Checkpoint da Semana 1', description: 'Fale por 4 minutos ininterruptos resumindo sua rotina, seus interesses e por que está aprendendo inglês, sem ler nenhuma nota.', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay para Prática de Voz (40 min/dia)',
    roleplayPrompt: `Act as a friendly native English speaker meeting me for the first time at a coffee shop. 
My current level is A1 moving to A2. 
Rules for our conversation:
1. Ask me one question at a time about my daily routine, job/studies, hobbies, and what I'm currently working on.
2. Keep your responses natural and around 2-3 sentences long.
3. Encourage me to ask you questions back.
4. At the end of every 3 exchanges, briefly point out 1 way I can sound more natural using common English chunks, then continue the conversation.
Let's start now: greet me and ask how my day is going!`
  },
  {
    week: 4,
    module: 'A1-B1',
    slug: 'semana-02-passado-e-historias.html',
    badge: 'Semana 04 de 10 • A2',
    level: 'A2',
    shortTitle: 'Passado & Histórias',
    title: 'Semana 04: Domínio do Passado Simples e Contação de Histórias',
    description: 'Os 30 verbos irregulares mais usados, pronúncia do -ED e narrativa de eventos passados.',
    goal: 'Parar de falar tudo no presente quando quer contar algo que já aconteceu. Automatizar os 30 verbos irregulares mais frequentes da língua inglesa dentro de frases reais e contar histórias completas sobre ontem, o fim de semana ou viagens passadas.',
    specialTip: {
      title: 'Dica de Ouro de Pronúncia: Verbos Regulares com "-ED"',
      items: [
        'Nunca pronuncie o "-ed" como "édi" em todos os verbos!',
        'Som de /t/ ou /d/ seco (a língua só bate no céu da boca): worked → "workt" | watched → "watcht" | helped → "helpt" | played → "pleyd" | called → "cald" | lived → "livd".',
        'Só tem som de "-id" quando o verbo já termina em T ou D: wanted → "wan-tid" | decided → "de-sai-did" | started → "star-tid".'
      ]
    },
    chunkCategories: [
      {
        title: 'Iniciando Histórias no Passado',
        items: [
          { id: 1, en: 'Yesterday, I ended up [+ verb-ing]...', pt: 'Ontem, eu acabei fazendo...', note: 'Ex: "Yesterday, I ended up working until late."' },
          { id: 2, en: 'Last weekend, I went to...', pt: 'No último fim de semana, eu fui para...' },
          { id: 3, en: 'A few days ago, I saw...', pt: 'Alguns dias atrás, eu vi...' },
          { id: 4, en: 'The other day, I was talking to...', pt: 'Outro dia, eu estava conversando com...' },
          { id: 5, en: 'Back when I was younger, I used to...', pt: 'Lá atrás quando eu era mais novo, eu costumava...' }
        ]
      },
      {
        title: 'Os Verbos Irregulares Mais Usados em Chunks Prontos',
        items: [
          { id: 6, en: 'I had a great time at...', pt: 'Eu me diverti muito em...', note: 'have → had' },
          { id: 7, en: 'I made a mistake, so I had to...', pt: 'Eu cometi um erro, então tive que...', note: 'make → made' },
          { id: 8, en: 'It took me two hours to...', pt: 'Me levou duas horas para...', note: 'take → took' },
          { id: 9, en: 'I got home pretty late because...', pt: 'Cheguei em casa bem tarde porque...', note: 'get → got' },
          { id: 10, en: 'He told me that... / I said that...', pt: 'Ele me disse que... / Eu disse que...', note: 'tell → told / say → said' },
          { id: 11, en: 'I thought it was going to be easy, but...', pt: 'Eu achei que ia ser fácil, mas...', note: 'think → thought' },
          { id: 12, en: 'I bought it online last month.', pt: 'Eu comprei isso online mês passado.', note: 'buy → bought' },
          { id: 13, en: 'I found out that...', pt: 'Eu descobri que...', note: 'find → found' },
          { id: 14, en: 'I forgot to tell you about...', pt: 'Eu esqueci de te contar sobre...', note: 'forget → forgot' },
          { id: 15, en: 'We met at a... / We left around...', pt: 'Nós nos encontramos em... / Nós saímos por volta das...', note: 'meet → met / leave → left' }
        ]
      },
      {
        title: 'Negativas e Perguntas no Passado (Sem Errar o "Did")',
        items: [
          { id: 16, en: "I didn't have time to...", pt: 'Eu não tive tempo de...' },
          { id: 17, en: "It didn't work out the way I planned.", pt: 'Não deu certo do jeito que planejei.' },
          { id: 18, en: "I didn't know what to do, so I...", pt: 'Eu não sabia o que fazer, então eu...' },
          { id: 19, en: 'How was your weekend? Did you do anything fun?', pt: 'Como foi seu fim de semana? Fez algo divertido?' },
          { id: 20, en: 'Where did you go? / What did you guys do?', pt: 'Para onde você foi? / O que vocês fizeram?' },
          { id: 21, en: 'How long did it take?', pt: 'Quanto tempo levou?' }
        ]
      },
      {
        title: 'Fechando uma História',
        items: [
          { id: 22, en: 'At first, I was a bit worried, but then...', pt: 'No começo, fiquei um pouco preocupado, mas depois...' },
          { id: 23, en: 'Everything went well in the end.', pt: 'Tudo correu bem no final.' },
          { id: 24, en: 'It was totally worth it!', pt: 'Valeu totalmente a pena!' },
          { id: 25, en: 'Looking back, it was a great experience.', pt: 'Olhando para trás, foi uma ótima experiência.' }
        ]
      }
    ],
    scripts: [
      {
        id: 'w2-a',
        title: 'Script A: Contando Como Foi o Fim de Semana',
        subtitle: 'Dias 1 a 3 • Foco nos verbos irregulares e pronúncia do -ED',
        lines: [
          {
            text: "Man, last weekend was super busy! On Saturday morning, I woke up early and went to the gym. After that, I met a couple of friends for lunch, and we had a great time catching up. At first, we wanted to watch a movie, but we ended up walking around the city instead. I got home pretty late because traffic was terrible. On Sunday, I didn't do much—I just stayed home, cooked something nice, and watched a series. It was exactly what I needed!"
          }
        ]
      },
      {
        id: 'w2-b',
        title: 'Script B: Contando um Imprevisto que Deu Certo',
        subtitle: 'Dias 4 a 7 • Narrativa fluida no passado',
        lines: [
          {
            text: "A few months ago, I took a short trip, and something funny happened. I thought I knew the way to the hotel, so I didn't check the map on my phone. Of course, I got completely lost! It took me almost an hour to realize I was going the wrong way. I didn't know what to do, so I asked a local guy for help. He told me how to get there and even showed me a great restaurant nearby. In the end, it was totally worth it!"
          }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'en_b1_semana-02-passado-e-historias.html_day_1', title: 'Dia 1: Meu Dia de Ontem Completo', description: 'O que você fez ontem desde a hora em que acordou até a hora de dormir? (Use pelo menos 10 verbos no passado).' },
      { day: 2, storageKey: 'en_b1_semana-02-passado-e-historias.html_day_2', title: 'Dia 2: Último Fim de Semana', description: 'Como foi o seu último fim de semana? O que você fez e o que você não fez ("I didn\'t...")?' },
      { day: 3, storageKey: 'en_b1_semana-02-passado-e-historias.html_day_3', title: 'Dia 3: Melhor Viagem ou Passeio', description: 'Conte sobre a melhor viagem ou passeio que você já fez nos últimos anos: para onde foi, com quem foi, quanto tempo levou e o que comeram/fizeram.' },
      { day: 4, storageKey: 'en_b1_semana-02-passado-e-historias.html_day_4', title: 'Dia 4: Uma Compra Recente', description: 'Conte sobre algo que você comprou recentemente ("I bought..."): por que escolheu isso, quanto tempo pesquisou e se valeu a pena ("It was worth it").' },
      { day: 5, storageKey: 'en_b1_semana-02-passado-e-historias.html_day_5', title: 'Dia 5: Como Era Minha Vida ("Used to")', description: 'Fale sobre como era a sua vida 5 ou 10 anos atrás usando "I used to..." (o que você costumava fazer, onde morava, do que gostava).' },
      { day: 6, storageKey: 'en_b1_semana-02-passado-e-historias.html_day_6', title: 'Dia 6: Algo que Não Saiu como Planejado', description: 'Conte uma história de um dia em que algo não saiu como planejado ("It didn\'t work out the way I planned"), mas você resolveu no final.' },
      { day: 7, storageKey: 'en_b1_semana-02-passado-e-historias.html_day_7', title: 'Dia 7: Checkpoint da Semana 2', description: 'Fale por 4 minutos seguidos contando 2 histórias reais do seu passado sem escorregar para o tempo presente.', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay para Prática de Voz (40 min/dia)',
    roleplayPrompt: `Act as a close friend catching up with me on Monday morning.
Our goal today is to practice the Past Simple (regular and irregular verbs) naturally.
Rules:
1. Ask me detailed questions about my yesterday, my last weekend, a recent trip, and how my life was 5 years ago.
2. Every time I accidentally use a verb in the present instead of the past (e.g., "Yesterday I go"), gently repeat the correct past form ("Oh, you went there! Nice!") and ask a follow-up question.
3. Keep the conversation dynamic and natural. Start by asking me how my weekend was!`
  },
  {
    week: 5,
    module: 'A1-B1',
    slug: 'semana-03-futuro-planos-e-negociacao.html',
    badge: 'Semana 05 de 10 • A2',
    level: 'A2',
    shortTitle: 'Futuro & Negociação',
    title: 'Semana 05: Futuro Natural, Planos, Convites e Negociação',
    description: "Gonna, planning to, will ('ll), convites e como aceitar ou recusar com naturalidade.",
    goal: 'Dominar as 3 formas reais de falar sobre o futuro na conversação cotidiana (planos já decididos, intenções e decisões tomadas na hora) e saber marcar, aceitar ou recusar compromissos com educação e naturalidade.',
    chunkCategories: [
      {
        title: 'Planos e Intenções (Going to / Gonna / Planning to)',
        items: [
          { id: 1, en: "Tomorrow, I'm gonna [verb]...", pt: 'Amanhã, eu vou... (fala natural)', note: 'Na fala real, "going to" quase sempre vira "gonna" antes de um verbo.' },
          { id: 2, en: "Next week, I'm planning to...", pt: 'Semana que vem, estou planejando...' },
          { id: 3, en: "I'm thinking about [+ verb-ing]...", pt: 'Estou pensando em fazer...', note: 'Ex: "I\'m thinking about starting a new course next month."' },
          { id: 4, en: 'My goal for this year is to...', pt: 'Minha meta para este ano é...' },
          { id: 5, en: "I'm looking forward to [+ verb-ing / noun]...", pt: 'Estou ansioso por / aguardando muito...', note: 'Ex: "I\'m really looking forward to the weekend!"' },
          { id: 6, en: "Tonight, I'm meeting [someone] / I'm having...", pt: 'Hoje à noite, vou encontrar... (Present Continuous para compromissos agendados)' }
        ]
      },
      {
        title: "Decisões na Hora, Promessas e Previsões (Will → 'll)",
        items: [
          { id: 7, en: "I think I'll just...", pt: 'Acho que vou apenas...', note: 'Pronúncia: "I\'ll" soa como "ai-ol" ou "al".' },
          { id: 8, en: "Don't worry, I'll take care of it.", pt: 'Não se preocupe, eu cuido disso.' },
          { id: 9, en: "I'll let you know as soon as possible.", pt: 'Eu te aviso o mais rápido possível.' },
          { id: 10, en: "I'll get back to you on that.", pt: 'Eu te dou um retorno sobre isso depois.' },
          { id: 11, en: "It'll probably take around...", pt: 'Provavelmente vai levar cerca de...' },
          { id: 12, en: "Who knows what'll happen?", pt: 'Quem sabe o que vai acontecer?' }
        ]
      },
      {
        title: 'Fazendo Convites e Marcando Horários',
        items: [
          { id: 13, en: 'Are you free this Friday?', pt: 'Você está livre nesta sexta?' },
          { id: 14, en: 'Do you wanna grab a coffee sometime?', pt: 'Você quer tomar um café qualquer hora dessas? (want to = wanna)' },
          { id: 15, en: 'What are you up to this weekend?', pt: 'O que você vai aprontar/fazer neste fim de semana?' },
          { id: 16, en: 'How about [day/time] instead?', pt: 'Que tal [dia/horário] em vez disso?' },
          { id: 17, en: 'Does [time] work for you?', pt: 'Às [horário] funciona para você?' }
        ]
      },
      {
        title: 'Aceitando e Recusando sem Parecer Rude',
        items: [
          { id: 18, en: 'That sounds great! Count me in.', pt: 'Parece ótimo! Pode contar comigo.' },
          { id: 19, en: 'Yeah, that works for me!', pt: 'Sim, esse horário dá certo para mim!' },
          { id: 20, en: "I'd love to, but I already have plans.", pt: 'Eu adoraria, mas já tenho planos.' },
          { id: 21, en: "I'm afraid I can't make it today.", pt: 'Receio que não vou conseguir ir hoje.' },
          { id: 22, en: 'Can we take a rain check?', pt: 'Podemos deixar para uma próxima vez?' },
          { id: 23, en: "Let's play it by ear.", pt: 'Vamos ver como as coisas andam / decidir na hora.' },
          { id: 24, en: "I'm not 100% sure yet, it depends on...", pt: 'Ainda não tenho 100% de certeza, depende de...' },
          { id: 25, en: "As soon as I finish this, I'll...", pt: 'Assim que eu terminar isso, eu vou...' }
        ]
      }
    ],
    scripts: [
      {
        id: 'w3-a',
        title: 'Script A: Falando sobre Planos e Metas',
        subtitle: 'Dias 1 a 3 • Praticando gonna, planning to, thinking about e looking forward to',
        lines: [
          {
            text: "What are you up to this weekend? Personally, I'm really looking forward to getting some rest, but I also have a few plans. On Saturday morning, I'm gonna study English for two hours, and then I'm meeting a friend for lunch. We're thinking about trying a new place downtown. For the rest of the year, my main goal is to speak English with confidence. I know it'll take consistent effort, but as soon as I reach B1, I'm planning to travel abroad!"
          }
        ]
      },
      {
        id: 'w3-b',
        title: 'Script B: Negociando um Compromisso',
        subtitle: 'Dias 4 a 7 • Recusando educadamente e propondo novo horário',
        lines: [
          { speaker: 'A', text: 'Hey! Are you free this Thursday afternoon? Do you wanna go over the project together?' },
          { speaker: 'B', text: "I'd love to, but I'm afraid I can't make it on Thursday. I already have an appointment at three. How about Friday morning instead? Does ten AM work for you?" },
          { speaker: 'A', text: "Yeah, that works for me! I'll send you the link tomorrow, and I'll let you know if anything changes." },
          { speaker: 'B', text: 'Sounds great! Talk to you on Friday then!' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'en_b1_semana-03-futuro-planos-e-negociacao.html_day_1', title: 'Dia 1: Planos de Curto Prazo', description: 'O que você vai fazer hoje à noite, amanhã e no próximo fim de semana? (Treine a pronúncia de "I\'m gonna..." e "I\'m planning to...").' },
      { day: 2, storageKey: 'en_b1_semana-03-futuro-planos-e-negociacao.html_day_2', title: 'Dia 2: Minhas 3 Maiores Metas', description: 'Quais são as suas 3 maiores metas para os próximos 12 meses (carreira, estudos, saúde ou viagens) e como você vai alcançá-las?' },
      { day: 3, storageKey: 'en_b1_semana-03-futuro-planos-e-negociacao.html_day_3', title: 'Dia 3: Respondendo a 3 Convites', description: 'Grave 3 respostas diferentes para convites de amigos: (1) aceitando com entusiasmo, (2) recusando educadamente porque tem outro compromisso, e (3) propondo mudar o dia e o horário.' },
      { day: 4, storageKey: 'en_b1_semana-03-futuro-planos-e-negociacao.html_day_4', title: 'Dia 4: Previsões para Daqui a 5 Anos', description: 'Faça previsões: como você acha que será a sua vida daqui a 5 anos? E como acha que a tecnologia vai mudar o seu trabalho/estudos? (Treine "I think it\'ll...", "People will probably...").' },
      { day: 5, storageKey: 'en_b1_semana-03-futuro-planos-e-negociacao.html_day_5', title: 'Dia 5: Áudio de Trabalho/Estudo', description: 'Simule um áudio de WhatsApp para um colega de trabalho ou estudo combinando uma reunião, explicando o que vocês vão discutir e prometendo entregar sua parte ("I\'ll take care of...").' },
      { day: 6, storageKey: 'en_b1_semana-03-futuro-planos-e-negociacao.html_day_6', title: 'Dia 6: Viagem dos Sonhos', description: 'Fale sobre uma viagem dos sonhos que você planeja fazer no futuro: para onde vai, o que está pensando em visitar ("I\'m thinking about visiting...") e pelo que está mais ansioso ("I\'m looking forward to...").' },
      { day: 7, storageKey: 'en_b1_semana-03-futuro-planos-e-negociacao.html_day_7', title: 'Dia 7: Checkpoint dos 3 Tempos Verbais', description: 'Fale por 4 minutos conectando os 3 tempos verbais que você já domina: o que você fez na semana passada (Passado), o que está fazendo hoje (Presente) e o que vai fazer na semana que vem (Futuro).', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay para Prática de Voz (40 min/dia)',
    roleplayPrompt: `Act as my busy friend or coworker trying to schedule two different events with me: 
1) A study/work meeting during the week, and 
2) A fun weekend trip together.
Rules:
1. Suggest times that conflict with my schedule at first so I have to politely decline ("I'm afraid I can't make it") and propose alternatives ("How about...?", "Does X work for you?").
2. Ask me about my future plans and goals for the next months.
3. Encourage me to use natural spoken contractions like "gonna", "wanna", and "I'll".
Start by asking me what I'm up to this week!`
  },
  {
    week: 6,
    module: 'A1-B1',
    slug: 'semana-04-conectores-opinioes-e-comparacoes.html',
    badge: 'Semana 06 de 10 • A2+ / Ponte B1',
    level: 'A2+ / Ponte B1',
    shortTitle: 'Conectores & Opiniões',
    title: 'Semana 06: Conectores, Muletas Naturais (Fillers), Opiniões e Comparações',
    description: 'Muletas naturais para ganhar tempo pensando, argumentação e comparações A2+/B1.',
    goal: 'Atingir o coração do Nível A2+: parar de dar respostas curtas e secas. Aprender a usar fillers (para pensar em inglês sem silêncio constrangedor), conectar frases longas com fluidez e defender opiniões comparando opções.',
    chunkCategories: [
      {
        title: 'Fillers: Como Ganhar Tempo para Pensar Sem Travar',
        items: [
          { id: 1, en: 'Well, to be honest with you...', pt: 'Bom, para ser sincero com você...' },
          { id: 2, en: "That's a really good question. Let me think...", pt: 'Essa é uma ótima pergunta. Deixa eu pensar...' },
          { id: 3, en: "How can I put this? It's like...", pt: 'Como posso explicar isso? É tipo...' },
          { id: 4, en: 'The thing is...', pt: 'A questão é a seguinte... / O negócio é que...' },
          { id: 5, en: 'What I mean is...', pt: 'O que eu quero dizer é...' },
          { id: 6, en: 'You know what I mean?', pt: 'Você entende o que eu quero dizer?' }
        ]
      },
      {
        title: 'Conectores que Fazem Você Soar B1 Imediatamente',
        items: [
          { id: 7, en: 'Actually, I used to think that..., but now...', pt: 'Na verdade, eu costumava achar que..., mas agora...', note: 'Cuidado: "actually" significa "na verdade"!' },
          { id: 8, en: 'On the other hand...', pt: 'Por outro lado...' },
          { id: 9, en: "Even though it's hard, I still...", pt: 'Mesmo sendo difícil, eu ainda...' },
          { id: 10, en: 'Not only..., but also...', pt: 'Não apenas..., mas também...' },
          { id: 11, en: 'As a result, I decided to...', pt: 'Como resultado, eu decidi...' },
          { id: 12, en: 'Anyway, going back to what I was saying...', pt: 'Enfim, voltando ao que eu estava dizendo...' }
        ]
      },
      {
        title: 'Dando Opiniões e Concordando/Discordando com Educação',
        items: [
          { id: 13, en: 'From my point of view... / In my opinion...', pt: 'Do meu ponto de vista... / Na minha opinião...' },
          { id: 14, en: "As far as I'm concerned...", pt: 'No que diz respeito a mim / Pelo que vejo...' },
          { id: 15, en: "I couldn't agree more!", pt: 'Concordo plenamente!' },
          { id: 16, en: 'I see your point, but...', pt: 'Eu entendo o seu ponto, mas...' },
          { id: 17, en: "I'm not so sure about that, because...", pt: 'Não tenho tanta certeza disso, porque...' },
          { id: 18, en: 'It really depends on the situation.', pt: 'Depende muito da situação.' }
        ]
      },
      {
        title: 'Comparando Coisas de Forma Natural',
        items: [
          { id: 19, en: 'X is way better / much easier than Y.', pt: 'X é muito melhor / muito mais fácil que Y.' },
          { id: 20, en: "It's not nearly as expensive as...", pt: 'Não é nem de perto tão caro quanto...' },
          { id: 21, en: 'The more I practice, the easier it gets.', pt: 'Quanto mais eu pratico, mais fácil fica.' },
          { id: 22, en: 'Compared to last year, my English is...', pt: 'Comparado ao ano passado, meu inglês está...' },
          { id: 23, en: 'One of the biggest advantages of X is that...', pt: 'Uma das maiores vantagens de X é que...' },
          { id: 24, en: 'The main downside is...', pt: 'A principal desvantagem / ponto negativo é...' },
          { id: 25, en: 'All in all, I prefer X over Y.', pt: 'No geral / Somando tudo, eu prefiro X a Y.' }
        ]
      }
    ],
    scripts: [
      {
        id: 'w4-a',
        title: 'Script A: Defendendo uma Opinião (Trabalho Remoto vs. Presencial)',
        subtitle: 'Dias 1 a 3 • Usando fillers, vantagens, desvantagens e conclusão',
        lines: [
          {
            text: "That's a really good question. To be honest with you, it really depends on the person, but from my point of view, working from home is way better than going to the office every day. One of the biggest advantages is that you don't waste two hours in traffic. On the other hand, the main downside is that it can get a little lonely sometimes. Even though I miss talking to coworkers in person, all in all, I still prefer working from home because I'm much more productive."
          }
        ]
      },
      {
        id: 'w4-b',
        title: 'Script B: Discordando com Educação em uma Conversa',
        subtitle: 'Dias 4 a 7 • Discordância elegante de nível B1',
        lines: [
          { speaker: 'A', text: "I think learning a new language is almost impossible when you're an adult." },
          { speaker: 'B', text: "I see your point, but I'm not so sure about that. Actually, adults have a huge advantage because we know how to organize our study routine. The thing is, most people give up too early. The more you practice speaking every day, the easier it gets. You know what I mean?" }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_1', title: 'Dia 1: Comparando Duas Cidades/Lugares', description: 'Compare duas cidades ou dois lugares que você conhece (qual é melhor para morar, qual é mais barato, vantagens e desvantagens de cada um).' },
      { day: 2, storageKey: 'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_2', title: 'Dia 2: Remoto vs. Presencial', description: 'Trabalho/estudo remoto vs. presencial: dê os dois lados da moeda usando "On one hand... On the other hand..." e conclua com "All in all, I prefer...".' },
      { day: 3, storageKey: 'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_3', title: 'Dia 3: Mudança de Opinião ("Actually...")', description: 'Fale sobre uma mudança de opinião que você teve na vida usando "Actually, I used to think that..., but now I realize that...".' },
      { day: 4, storageKey: 'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_4', title: 'Dia 4: Autodidata vs. Escola Tradicional', description: 'Compare aprender inglês sozinho vs. em uma escola tradicional: o que é way better e qual é the main downside de cada um?' },
      { day: 5, storageKey: 'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_5', title: 'Dia 5: Treino da Regra dos 2 Segundos', description: 'Abra uma lista de 5 perguntas aleatórias (sobre filmes, comida, esportes, tecnologia, dinheiro) e comece a responder imediatamente usando um filler ("Well, that\'s a good question...").' },
      { day: 6, storageKey: 'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_6', title: 'Dia 6: Prós e Contras da IA / Redes Sociais', description: 'Fale sobre os prós e contras das redes sociais ou da Inteligência Artificial hoje em dia.' },
      { day: 7, storageKey: 'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_7', title: 'Dia 7: Checkpoint da Metade do Programa (Semana 4)', description: 'Grave um áudio de 5 minutos debatendo um tema polêmico ou de seu interesse, usando pelo menos 8 conectores/fillers desta semana sem ler.', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay para Prática de Voz (40 min/dia)',
    roleplayPrompt: `Act as an engaging debate partner who loves discussing everyday topics (like remote work vs. office, big city vs. small town, watching movies at home vs. cinema, AI in daily life).
Rules:
1. Ask for my opinion on a topic, then politely take the opposite view so I have to defend my point using connectors ("I see your point, but...", "On the other hand...", "The main downside is...").
2. Remind me to start my answers with natural fillers ("Well, to be honest...", "That's a good question...") so I don't pause silently.
Let's start with our first topic!`
  },
  {
    week: 7,
    module: 'A1-B1',
    slug: 'semana-05-situacoes-reais-e-imprevistos.html',
    badge: 'Semana 07 de 10 • B1 Inicial',
    level: 'B1 Inicial',
    shortTitle: 'Situações & Imprevistos',
    title: 'Semana 07: Situações Reais, Imprevistos e Passado em Andamento',
    description: 'Resolução de problemas, Polite Requests e narrativas com Past Continuous + Past Simple.',
    goal: 'Saber se virar em situações práticas da vida real (resolver problemas em viagens, restaurantes, hotéis, compras ou no trabalho), fazer pedidos muito educados (Polite Requests) e narrar cenas completas usando o Passado Contínuo + Passado Simples ("Eu estava fazendo X quando Y aconteceu").',
    chunkCategories: [
      {
        title: 'Explicando Problemas e Imprevistos Sem Travar',
        items: [
          { id: 1, en: 'Excuse me, there seems to be a problem with...', pt: 'Com licença, parece haver um problema com...' },
          { id: 2, en: "For some reason, this isn't working properly.", pt: 'Por algum motivo, isso não está funcionando direito.' },
          { id: 3, en: 'I think there was a misunderstanding.', pt: 'Acho que houve um mal-entendido.' },
          { id: 4, en: 'Something came up at the last minute.', pt: 'Surgiu um imprevisto de última hora.' },
          { id: 5, en: 'My battery is about to die.', pt: 'Minha bateria está prestes a acabar.' },
          { id: 6, en: 'I ran out of [time/money/battery]...', pt: 'Fiquei sem [tempo/dinheiro/bateria]...' }
        ]
      },
      {
        title: 'Fazendo Pedidos Educados (Polite Requests — Nível B1)',
        items: [
          { id: 7, en: 'Would it be possible to...?', pt: 'Seria possível...?' },
          { id: 8, en: 'Do you mind if I [+ present verb]?', pt: 'Você se importa se eu...?', note: 'Ex: "Do you mind if I open the window?"' },
          { id: 9, en: 'Would you mind [+ verb-ing]?', pt: 'Você se importaria de fazer...?', note: 'Ex: "Would you mind sending me that file again?"' },
          { id: 10, en: 'Could you do me a huge favor?', pt: 'Você poderia me fazer um grande favor?' },
          { id: 11, en: 'Could you help me figure this out?', pt: 'Você poderia me ajudar a resolver/entender isso?' },
          { id: 12, en: 'Do you have any idea where/how...?', pt: 'Você tem alguma ideia de onde/como...?' }
        ]
      },
      {
        title: 'Narrando Contexto no Passado (Past Continuous + Past Simple)',
        items: [
          { id: 13, en: 'I was walking down the street when...', pt: 'Eu estava andando pela rua quando...' },
          { id: 14, en: 'While I was working, I realized that...', pt: 'Enquanto eu estava trabalhando, percebi que...' },
          { id: 15, en: 'I was about to leave when...', pt: 'Eu estava prestes a sair quando...' },
          { id: 16, en: 'All of a sudden, out of nowhere...', pt: 'De repente, do nada...' },
          { id: 17, en: 'At that moment, I had no idea what to do.', pt: 'Naquele momento, eu não fazia ideia do que fazer.' },
          { id: 18, en: 'Luckily, someone helped me out.', pt: 'Por sorte, alguém me ajudou.' }
        ]
      },
      {
        title: 'Sugerindo Soluções e Reagindo a Problemas',
        items: [
          { id: 19, en: "Why don't we try [+ verb-ing]?", pt: 'Por que nós não tentamos fazer...?' },
          { id: 20, en: 'Perhaps we could...', pt: 'Talvez nós pudéssemos...' },
          { id: 21, en: 'The best way to fix this is to...', pt: 'A melhor forma de consertar isso é...' },
          { id: 22, en: "Don't sweat it, mistakes happen!", pt: 'Não esquenta com isso, erros acontecem!' },
          { id: 23, en: 'Let me double-check that for you.', pt: 'Deixa eu conferir isso duas vezes para você.' },
          { id: 24, en: "I'll make sure it doesn't happen again.", pt: 'Vou garantir que isso não aconteça de novo.' },
          { id: 25, en: 'Thank goodness everything worked out!', pt: 'Graças a Deus tudo deu certo!' }
        ]
      }
    ],
    scripts: [
      {
        id: 'w5-a',
        title: 'Script A: Contando uma História com Contexto (Past Continuous)',
        subtitle: 'Dias 1 a 3 • Combinando ações em andamento com imprevistos',
        lines: [
          {
            text: "Something crazy happened to me last week. I was working on an important presentation at home when, all of a sudden, the power went out! To make matters worse, my laptop battery was about to die, and I realized that my files weren't saved in the cloud. At that moment, I panicked a little, but then I decided to use my phone's hotspot. While I was uploading the file, my laptop shut down at 1%! Luckily, the upload finished just in time. Thank goodness everything worked out!"
          }
        ]
      },
      {
        id: 'w5-b',
        title: 'Script B: Resolvendo um Problema num Hotel/Restaurante',
        subtitle: 'Dias 4 a 7 • Polite Requests na prática',
        lines: [
          { speaker: 'A', text: "Hi! Excuse me, there seems to be a problem with my reservation. I booked a quiet room with a desk, but the room I got is right next to the elevator and the Wi-Fi isn't working properly." },
          { speaker: 'B', text: "Oh, I'm so sorry about that! Let me double-check that for you." },
          { speaker: 'A', text: 'Thanks! Would it be possible to move to another room on a higher floor? I have a few work calls today.' },
          { speaker: 'B', text: "Of course! I'll take care of it right away." }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_1', title: 'Dia 1: Imprevisto Tecnológico ou Doméstico', description: 'Conte sobre um imprevisto tecnológico ou doméstico que você já passou (faltou luz, internet caiu, celular quebrou, perdeu a chave) usando "I was [doing X] when [Y happened]".' },
      { day: 2, storageKey: 'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_2', title: 'Dia 2: Resolvendo Problema em Hotel/Aeroporto', description: 'Simule que você está em um aeroporto ou hotel no exterior e sua mala sumiu ou seu quarto veio errado: explique o problema com calma e educação usando "There seems to be a problem..." e "Would it be possible to...".' },
      { day: 3, storageKey: 'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_3', title: 'Dia 3: 5 Pedidos Super Educados (Polite Requests)', description: 'Grave 5 pedidos super educados para um chefe, cliente ou colega de trabalho usando "Would you mind + -ing", "Do you mind if I..." e "Could you help me figure this out?".' },
      { day: 4, storageKey: 'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_4', title: 'Dia 4: Prestes a Sair ("I was about to...")', description: 'Conte sobre um dia em que você estava prestes a fazer algo ("I was about to...") quando algo inesperado mudou seus planos ("Something came up at the last minute").' },
      { day: 5, storageKey: 'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_5', title: 'Dia 5: Solução Passo a Passo', description: 'Explique passo a passo como você resolveu um problema difícil no seu trabalho ou nos estudos recentemente.' },
      { day: 6, storageKey: 'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_6', title: 'Dia 6: Reclamação e Pedido de Troca/Reembolso', description: 'Simule uma ligação para o suporte técnico ou atendimento ao cliente explicando que um produto que você comprou não está funcionando direito ("isn\'t working properly") e pedindo reembolso ou troca.' },
      { day: 7, storageKey: 'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_7', title: 'Dia 7: Checkpoint da Semana 5', description: 'Grave um áudio de 4 a 5 minutos contando duas histórias de imprevistos da vida real e como você os resolveu, misturando Past Continuous e Past Simple com naturalidade.', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay para Prática de Voz (40 min/dia)',
    roleplayPrompt: `We are going to do 3 consecutive real-life problem-solving roleplays today:
Scenario 1: You are a hotel receptionist and my room has no Wi-Fi and a broken air conditioner.
Scenario 2: You are my coworker/manager and I need to explain a last-minute technical issue that delayed my task, and propose a solution.
Scenario 3: You are an airline agent and my flight was just canceled.
Rules:
1. Stay in character and make me explain the problem clearly, ask polite questions ("Would it be possible to...", "Would you mind..."), and negotiate a solution.
2. After each scenario, give me quick feedback on my fluency and politeness chunks before moving to the next scenario.
Let's start with Scenario 1!`
  },
  {
    week: 8,
    module: 'A1-B1',
    slug: 'semana-06-experiencias-present-perfect.html',
    badge: 'Semana 08 de 10 • B1',
    level: 'B1',
    shortTitle: 'Present Perfect & Vida',
    title: 'Semana 08: Entrada no B1 — Experiências de Vida (Present Perfect na Prática)',
    description: "Experiências de vida (Have you ever / I've never), for & since e a ponte para o Past Simple.",
    goal: 'Perder totalmente o medo do Present Perfect (have/has + verbo no particípio). Você vai aprender a usá-lo do jeito que os nativos realmente usam na fala: para contar experiências de vida (sem dizer a data exata), falar de mudanças recentes e dizer há quanto tempo você faz algo (for / since).',
    specialTip: {
      title: 'Entendendo o Present Perfect em 1 Minuto (Sem Complicação)',
      items: [
        'Se você diz QUANDO aconteceu (yesterday, last year, in 2022), use o Passado Simples: "I went to São Paulo last year."',
        'Se o que importa é A EXPERIÊNCIA (já fiz / nunca fiz / já aconteceu até hoje) ou CONTINUA ATÉ HOJE, use I\'ve (I have):',
        '"I\'ve been to São Paulo three times." (Experiência acumulada) | "I\'ve never tried sushi." (Experiência até hoje) | "I\'ve lived here for five years." (Começou há 5 anos e ainda moro aqui!)'
      ]
    },
    chunkCategories: [
      {
        title: "Falando de Experiências de Vida (Have you ever / I've never)",
        items: [
          { id: 1, en: 'Have you ever [+ participle]?', pt: 'Você já fez [tal coisa] alguma vez na vida?', note: 'Ex: "Have you ever traveled abroad?" / "Have you ever tried...?"' },
          { id: 2, en: "I've never been to..., but I'd love to go!", pt: 'Eu nunca fui para..., mas adoraria ir!', note: 'Diga "I\'ve been to", nunca "I\'ve gone to" para lugares visitados.' },
          { id: 3, en: "I've already done/seen that.", pt: 'Eu já fiz/vi isso.' },
          { id: 4, en: "I haven't finished it yet.", pt: 'Eu ainda não terminei isso.' },
          { id: 5, en: "It's one of the best movies I've ever seen!", pt: 'É um dos melhores filmes que eu já vi na vida!' },
          { id: 6, en: "This is the first time I've ever [+ participle]...", pt: 'Esta é a primeira vez que eu faço...' },
          { id: 7, en: "So far, it's been amazing.", pt: 'Até agora, tem sido incrível.' }
        ]
      },
      {
        title: 'Falando de Há Quanto Tempo Você Faz Algo (For & Since)',
        items: [
          { id: 8, en: "I've been working/studying here for [X months/years].", pt: 'Estou trabalhando/estudando aqui há X meses/anos.' },
          { id: 9, en: "I've been learning English since [month/year].", pt: 'Estou aprendendo inglês desde [mês/ano].' },
          { id: 10, en: "Lately, I've been thinking a lot about...", pt: 'Ultimamente, tenho pensado muito sobre...' },
          { id: 11, en: "Recently, I've been trying to...", pt: 'Recentemente, tenho tentado...' },
          { id: 12, en: 'How long have you been [+ verb-ing]?', pt: 'Há quanto tempo você faz/está fazendo...?' },
          { id: 13, en: "I haven't seen him in ages / for a long time.", pt: 'Eu não o vejo há séculos / há muito tempo.' }
        ]
      },
      {
        title: 'Mudanças e Resultados no Presente',
        items: [
          { id: 14, en: 'My English has improved a lot over the last few weeks.', pt: 'Meu inglês melhorou muito nas últimas semanas.' },
          { id: 15, en: 'Things have changed a lot since then.', pt: 'As coisas mudaram muito desde então.' },
          { id: 16, en: "I've just finished [+ verb-ing / noun].", pt: 'Acabei de terminar...' },
          { id: 17, en: "I've learned a lot from that experience.", pt: 'Aprendi muito com aquela experiência.' },
          { id: 18, en: "I've made up my mind.", pt: 'Já me decidi / tomei minha decisão.' },
          { id: 19, en: 'Have you heard about...?', pt: 'Você ficou sabendo sobre...?' },
          { id: 20, en: "I've always wanted to...", pt: 'Eu sempre quis...' }
        ]
      },
      {
        title: 'A Ponte B1: Começa no Present Perfect → Detalha no Passado Simples!',
        items: [
          { id: 21, en: "Yes, I've been there once. I went there two years ago and it was great!", pt: 'Sim, já estive lá uma vez. Fui há dois anos e foi ótimo!' },
          { id: 22, en: "I've watched that series! Actually, I finished it last month.", pt: 'Eu já assisti essa série! Na verdade, terminei mês passado.' },
          { id: 23, en: "I've met him before—we worked together in 2023.", pt: 'Já o conheci antes — trabalhamos juntos em 2023.' },
          { id: 24, en: "I've tried it a couple of times, but I didn't really like it.", pt: 'Já experimentei algumas vezes, mas não gostei muito.' },
          { id: 25, en: "To be honest, I've never thought about it that way.", pt: 'Para ser sincero, nunca pensei nisso por esse ângulo.' }
        ]
      }
    ],
    scripts: [
      {
        id: 'w6-a',
        title: 'Script A: Falando de Experiências e Evolução Pessoal',
        subtitle: 'Dias 1 a 3 • Praticando I\'ve been + -ing, for e mudanças recentes',
        lines: [
          {
            text: "Lately, I've been reflecting on how much things have changed over the last few years. I've been working in my field for a while now, and I've learned so many new skills. When it comes to English, I've been studying consistently for six weeks, and my speaking has improved a lot! I've never lived abroad, but I've always wanted to spend a few months in another country. So far, this journey has been challenging, but super rewarding!"
          }
        ]
      },
      {
        id: 'w6-b',
        title: 'Script B: A Ponte Perfeita (Present Perfect + Past Simple)',
        subtitle: 'Dias 4 a 7 • Abre com experiência geral e detalha no passado simples',
        lines: [
          { speaker: 'A', text: 'Hey, have you ever tried rock climbing?' },
          { speaker: 'B', text: "Actually, yes! I've tried it once! I went to an indoor climbing gym with my friends last year. At first, I was terrified, but I ended up loving it. What about you? How long have you been doing it?" },
          { speaker: 'A', text: "I've been climbing for about two years now, since 2024. It's the best sport I've ever tried!" }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'en_b1_semana-06-experiencias-present-perfect.html_day_1', title: 'Dia 1: 5 Experiências + Detalhes (A Ponte B1)', description: 'Fale sobre 5 coisas interessantes que você já fez na vida ("I\'ve...") e para cada uma delas, adicione os detalhes no Passado Simples ("I did it in [ano]...").' },
      { day: 2, storageKey: 'en_b1_semana-06-experiencias-present-perfect.html_day_2', title: 'Dia 2: 5 Coisas que Nunca Fiz ("I\'ve never...")', description: 'Fale sobre 5 coisas que você nunca fez, mas que sempre quis fazer ("I\'ve never..., but I\'ve always wanted to...").' },
      { day: 3, storageKey: 'en_b1_semana-06-experiencias-present-perfect.html_day_3', title: 'Dia 3: Há Quanto Tempo (For & Since)', description: 'Treine o I\'ve been + -ing com for e since: fale há quanto tempo você mora na sua cidade, há quanto tempo trabalha/estuda na sua área, e o que você tem feito ultimamente ("Lately, I\'ve been...").' },
      { day: 4, storageKey: 'en_b1_semana-06-experiencias-present-perfect.html_day_4', title: 'Dia 4: Os Melhores da Minha Vida ("I\'ve ever...")', description: 'Fale sobre o melhor filme que você já viu ("the best movie I\'ve ever seen"), o melhor lugar que já visitou e a melhor comida que já provou.' },
      { day: 5, storageKey: 'en_b1_semana-06-experiencias-present-perfect.html_day_5', title: 'Dia 5: Already & Yet na Rotina', description: 'Conte o que você já fez hoje ("Today, I\'ve already...") e o que você ainda não conseguiu fazer ("I haven\'t ... yet").' },
      { day: 6, storageKey: 'en_b1_semana-06-experiencias-present-perfect.html_day_6', title: 'Dia 6: Mudanças nos Últimos 3 Anos', description: 'Fale sobre como a sua vida mudou nos últimos 3 anos ("My life has changed a lot because...").' },
      { day: 7, storageKey: 'en_b1_semana-06-experiencias-present-perfect.html_day_7', title: 'Dia 7: Checkpoint da Semana 6', description: 'Fale por 5 minutos sobre sua trajetória de vida, conquistas e coisas que ainda quer viver, alternando perfeitamente entre Present Perfect (experiência geral) e Past Simple (quando aconteceu).', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay para Prática de Voz (40 min/dia)',
    roleplayPrompt: `Act as an interviewer on a podcast about life experiences, career growth, and travel.
Our goal today is to master the Present Perfect ("I've done", "I've never...", "I've been doing X for/since...") and naturally switch to the Past Simple when giving specific details.
Rules:
1. Ask me "Have you ever...?" and "How long have you been...?" questions.
2. If I say "I am living here for 5 years" (a common Brazilian mistake), gently remind me to say "I've been living here for 5 years".
3. Keep the tone inspiring and conversational. Start with your first podcast question!`
  },
  {
    week: 9,
    module: 'A1-B1',
    slug: 'semana-07-hipoteses-conselhos-e-paraphrasing.html',
    badge: 'Semana 09 de 10 • B1',
    level: 'B1',
    shortTitle: 'Conditionals & Paraphrasing',
    title: 'Semana 09: Hipóteses (Conditionals), Conselhos e a Técnica de Paraphrasing',
    description: 'First & Second Conditionals, conselhos e como explicar qualquer palavra sem travar.',
    goal: 'Dominar dois superpoderes do Nível B1: (1) Falar de possibilidades reais e imaginárias ("Se acontecer X, eu farei Y" / "Se eu fosse você, eu faria...") e (2) Paraphrasing (Circunlóquio): a habilidade de explicar qualquer palavra ou ideia que você esqueceu em inglês sem travar e sem recorrer ao português!',
    chunkCategories: [
      {
        title: 'Condicionais Reais (First Conditional — Planos e Condições)',
        items: [
          { id: 1, en: "If everything goes well, I'll...", pt: 'Se tudo correr bem, eu vou...' },
          { id: 2, en: "If I have enough time today, I'm gonna...", pt: 'Se eu tiver tempo suficiente hoje, eu vou...' },
          { id: 3, en: "If it rains this weekend, I'll probably just...", pt: 'Se chover neste fim de semana, provavelmente vou só...' },
          { id: 4, en: "As long as I practice every day, I'll...", pt: 'Contanto que eu pratique todos os dias, eu vou...' },
          { id: 5, en: "Unless something comes up, I'll be there.", pt: 'A menos que surja um imprevisto, estarei lá.' },
          { id: 6, en: 'In case you need anything, just let me know.', pt: 'Caso você precise de qualquer coisa, é só me avisar.' }
        ]
      },
      {
        title: 'Hipóteses Imaginárias e Conselhos (Second Conditional)',
        items: [
          { id: 7, en: "If I were you, I'd [+ verb]...", pt: 'Se eu fosse você, eu faria... ("I\'d" = I would)', note: 'Pronúncia: "I\'d" soa como "aid".' },
          { id: 8, en: "If I had more free time, I'd definitely...", pt: 'Se eu tivesse mais tempo livre, eu com certeza...' },
          { id: 9, en: "If I could live anywhere in the world, I'd choose...", pt: 'Se eu pudesse morar em qualquer lugar do mundo, eu escolheria...' },
          { id: 10, en: 'What would you do if you were in my shoes?', pt: 'O que você faria se estivesse no meu lugar?' },
          { id: 11, en: 'It would be amazing if we could...', pt: 'Seria incrível se nós pudéssemos...' },
          { id: 12, en: 'Without technology, it would be much harder to...', pt: 'Sem tecnologia, seria muito mais difícil...' }
        ]
      },
      {
        title: 'Dando Bons Conselhos',
        items: [
          { id: 13, en: 'You should definitely try [+ verb-ing]...', pt: 'Você com certeza deveria tentar...' },
          { id: 14, en: "Make sure you don't...", pt: 'Certifique-se de não...' },
          { id: 15, en: "Whatever you do, don't give up!", pt: 'Faça o que fizer, não desista!' },
          { id: 16, en: 'It might be a good idea to...', pt: 'Pode ser uma boa ideia...' }
        ]
      },
      {
        title: 'Paraphrasing: Como Explicar Qualquer Palavra que Você Esqueceu!',
        items: [
          { id: 17, en: "I forgot the exact word in English, but it's like...", pt: 'Esqueci a palavra exata em inglês, mas é tipo...' },
          { id: 18, en: "It's the thing you use when you want to...", pt: 'É aquela coisa que você usa quando quer...', note: 'Ex (saca-rolhas): "It\'s the tool you use when you want to open a bottle of wine."' },
          { id: 19, en: "It's a person whose job is to...", pt: 'É uma pessoa cujo trabalho é...', note: 'Ex (encanador): "It\'s the person whose job is to fix water pipes in your house."' },
          { id: 20, en: "It's the opposite of... / It's similar to...", pt: 'É o oposto de... / É parecido com...' },
          { id: 21, en: "It's a place where people go to...", pt: 'É um lugar onde as pessoas vão para...' },
          { id: 22, en: "It's that feeling you get when...", pt: 'É aquela sensação que você tem quando...' },
          { id: 23, en: 'What do you call that thing that...?', pt: 'Como se chama aquela coisa que...?' },
          { id: 24, en: 'Let me put it another way...', pt: 'Deixa eu explicar de outra forma...' },
          { id: 25, en: 'Does that make sense?', pt: 'Isso faz sentido?' }
        ]
      }
    ],
    scripts: [
      {
        id: 'w7-a',
        title: 'Script A: Falando de Hipóteses e Sonhos (Second Conditional)',
        subtitle: 'Dias 1 a 3 • Dominando If I had / I\'d definitely',
        lines: [
          {
            text: "What would I do if I had an extra two hours every day? Well, if I had more free time, I'd definitely learn another skill, like playing an instrument or cooking better. Also, if I could work from anywhere in the world, I'd probably spend a few months living in a different country just to experience the culture. Of course, if everything goes well with my English studies this year, that might actually happen sooner than I think!"
          }
        ]
      },
      {
        id: 'w7-b',
        title: 'Script B: Destravando com Paraphrasing na Conversa Real',
        subtitle: 'Dias 4 a 7 • Explicando palavras esquecidas sem parar de falar',
        lines: [
          { speaker: 'A', text: "Yesterday I had to call a guy to fix my bathroom sink... I forgot the exact word in English, but it's the person whose job is to fix water pipes." },
          { speaker: 'B', text: 'Oh, you mean a plumber!' },
          { speaker: 'A', text: 'Yes, a plumber! And he also used that metal tool you use when you want to tighten a bolt... what do you call that thing?' },
          { speaker: 'B', text: 'A wrench!' },
          { speaker: 'A', text: "Exactly! If I were you, I'd keep his number because he did a great job." }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_1', title: 'Dia 1: Se Eu Ganhasse na Loteria / 1 Ano Livre', description: 'Responda em 4 minutos: O que você faria se ganhasse na loteria ou se não precisasse trabalhar por 1 ano inteiro? ("If I didn\'t have to work, I\'d...").' },
      { day: 2, storageKey: 'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_2', title: 'Dia 2: Conselhos para um Iniciante', description: 'Dê conselhos para um amigo que está começando a aprender inglês do zero agora: o que você faria no lugar dele? ("If I were you, I\'d...", "You should definitely...", "As long as you...").' },
      { day: 3, storageKey: 'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_3', title: 'Dia 3: Treino de Fogo de Paraphrasing (8 Palavras)', description: 'Explique estas 8 palavras em inglês PROIBIDO dizer o nome delas: 1. Guarda-chuva (umbrella) | 2. Liquidificador (blender) | 3. Eletricista (electrician) | 4. Fone de ouvido (headphones) | 5. Passaporte (passport) | 6. Travesseiro (pillow) | 7. Contador (accountant) | 8. Semáforo (traffic light).' },
      { day: 4, storageKey: 'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_4', title: 'Dia 4: Paraphrasing de Sentimentos e Situações', description: 'Explique em inglês (sem saber a palavra difícil) o que é: Saudade, Vergonha alheia, Procrastinação e Fuso horário, usando "It\'s that feeling you get when..." ou "It\'s when you...".' },
      { day: 5, storageKey: 'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_5', title: 'Dia 5: Planos Condicionais (If / As long as / Unless)', description: 'Fale sobre planos condicionais para o próximo ano usando If, As long as (contanto que) e Unless (a menos que).' },
      { day: 6, storageKey: 'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_6', title: 'Dia 6: 3 Dilemas Éticos/Divertidos', description: 'Responda a 3 dilemas éticos/divertidos (ex.: Se você pudesse viajar no tempo, iria para o passado ou para o futuro? Por quê?).' },
      { day: 7, storageKey: 'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_7', title: 'Dia 7: Checkpoint da Semana 7', description: 'Grave um áudio de 5 minutos falando sobre como seria sua vida ideal (Conditionals) e explicando 3 conceitos complexos da sua área de trabalho/estudo como se estivesse explicando para uma criança de 10 anos (Paraphrasing).', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay para Prática de Voz (40 min/dia)',
    roleplayPrompt: `Today we are going to play a two-part speaking game at B1 level:
Part 1 (15 min - The Taboo / Paraphrasing Game): Give me a secret word in Portuguese or a concept (like "microwave", "dentist", "jealousy", "credit card", "alarm clock") one by one, and ask me to explain what it is in English WITHOUT using the word itself, using chunks like "It's the thing you use when...", "It's a person whose job is to...".
Part 2 (25 min - Hypothetical Scenarios): Ask me creative "What would you do if...?" questions and ask me for advice on fictional problems so I can use "If I were you, I'd..." and "As long as...".
Let's start with Part 1!`
  },
  {
    week: 10,
    module: 'A1-B1',
    slug: 'semana-08-fluencia-b1-debates-e-simulacao.html',
    badge: 'Semana 10 de 10 • Consolidação B1',
    level: 'Consolidação B1',
    shortTitle: 'Consolidação B1 & Exame',
    title: 'Semana 10: Consolidação B1 — Phrasal Verbs, Argumentação e Simulação Final',
    description: 'Phrasal verbs essenciais, estruturação de debates e Simulação Oficial de 30 Minutos.',
    goal: 'Consolidar a sua fluência de Nível B1 (Independent Speaker). Você vai incorporar os Phrasal Verbs mais usados na vida real, aprender a contar histórias longas com emoção, estruturar argumentos claros (Introdução → Ponto 1 → Ponto 2 → Conclusão) e realizar a Simulação Oficial de Conversação de 30 Minutos.',
    chunkCategories: [
      {
        title: 'Os 12 Phrasal Verbs Mais Úteis da Conversação Diária (Em Chunks!)',
        items: [
          { id: 1, en: 'I need to figure out how to...', pt: 'Preciso descobrir/entender como fazer...' },
          { id: 2, en: 'Everything worked out in the end.', pt: 'Tudo deu certo no final.' },
          { id: 3, en: 'I ended up [+ verb-ing]...', pt: 'Acabei fazendo...' },
          { id: 4, en: 'Look out for... / Watch out!', pt: 'Fique atento a... / Cuidado!' },
          { id: 5, en: "I'm trying to cut down on [sugar/coffee/spending]...", pt: 'Estou tentando reduzir o consumo de...' },
          { id: 6, en: 'We need to come up with a better idea.', pt: 'Precisamos bolar/criar uma ideia melhor.' },
          { id: 7, en: "Don't put it off until tomorrow!", pt: 'Não adie / não deixe isso para amanhã!' },
          { id: 8, en: 'It turned out to be much easier than I thought.', pt: 'Acabou se revelando muito mais fácil do que eu pensava.' },
          { id: 9, en: 'I get along really well with...', pt: 'Eu me dou super bem com...' },
          { id: 10, en: 'I ran into an old friend yesterday.', pt: 'Encontrei por acaso um velho amigo ontem.' },
          { id: 11, en: "I'm really looking forward to it.", pt: 'Estou muito ansioso por isso.' },
          { id: 12, en: 'Never give up on your goals.', pt: 'Nunca desista dos seus objetivos.' }
        ]
      },
      {
        title: 'Estruturando Respostas de Nível B1+ (Fala Organizada)',
        items: [
          { id: 13, en: 'There are two main reasons why I think...', pt: 'Existem duas razões principais pelas quais eu acho que...' },
          { id: 14, en: 'First of all, we have to consider...', pt: 'Primeiramente, temos que considerar...' },
          { id: 15, en: 'Another important point is that...', pt: 'Outro ponto importante é que...' },
          { id: 16, en: 'For instance, in my own experience...', pt: 'Por exemplo, na minha própria experiência...' },
          { id: 17, en: 'That reminds me of a time when...', pt: 'Isso me lembra de uma vez em que...' },
          { id: 18, en: 'Long story short...', pt: 'Resumindo a história...' },
          { id: 19, en: 'At the end of the day, what really matters is...', pt: 'No fim das contas, o que realmente importa é...' },
          { id: 20, en: 'Looking ahead, my next step is to...', pt: 'Olhando para frente, meu próximo passo é...' }
        ]
      },
      {
        title: 'Expressando Emoção e Reações Naturais (Active Listening)',
        items: [
          { id: 21, en: 'No way! Are you serious?', pt: 'Não acredito! Você está falando sério?' },
          { id: 22, en: 'That makes total sense.', pt: 'Isso faz todo o sentido.' },
          { id: 23, en: 'I know exactly how you feel.', pt: 'Eu sei exatamente como você se sente.' },
          { id: 24, en: 'Wait a second, let me get this straight...', pt: 'Espera um segundo, deixa eu ver se entendi direito...' },
          { id: 25, en: "I'm really proud of how far I've come.", pt: 'Estou muito orgulhoso de quão longe eu cheguei.' }
        ]
      }
    ],
    scripts: [
      {
        id: 'w8-a',
        title: 'Script A: Argumentação e Storytelling de Nível B1',
        subtitle: 'Dias 1 a 3 • Discurso estruturado com Phrasal Verbs e Conectores',
        lines: [
          {
            text: "When people ask me how I learned to speak English faster, there are two main reasons why this method worked out for me. First of all, instead of memorizing grammar rules in silence, I focused on speaking out loud from day one. Another important point is that I learned how to come up with simple ways to explain my ideas whenever I forgot a word. At first, I thought it would take years, but it turned out to be much faster once I practiced two hours a day. At the end of the day, what really matters is consistency. I'm really proud of how far I've come!"
          }
        ]
      },
      {
        id: 'w8-b',
        title: 'Script B: Conversa Fluida com Phrasal Verbs',
        subtitle: 'Dias 4 a 7 • Reações naturais e fluência espontânea',
        lines: [
          { speaker: 'A', text: 'Hey! Guess who I ran into yesterday? Mark! We ended up talking for an hour at a coffee shop.' },
          { speaker: 'B', text: "No way! Are you serious? How's he doing?" },
          { speaker: 'A', text: "He's doing great! He told me he was trying to figure out his next career move, and he finally came up with a plan to start his own business. He didn't put it off this time!" },
          { speaker: 'B', text: "That makes total sense. He's super smart, so I'm sure everything will work out for him." }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_1', title: 'Dia 1: Histórias com 12 Phrasal Verbs', description: 'Use os 12 Phrasal Verbs da lista para contar histórias reais sobre a sua semana, seus hábitos e seus amigos.' },
      { day: 2, storageKey: 'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_2', title: 'Dia 2: Discurso Estruturado (Habilidade do Século 21)', description: 'Estruture uma resposta completa de 4 minutos usando "There are two main reasons why...", "First of all...", "Another important point is..." e "At the end of the day..." sobre o tema: Qual é a habilidade mais importante para aprender no século 21?' },
      { day: 3, storageKey: 'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_3', title: 'Dia 3: Storytelling de 5 Minutos', description: 'Conte uma história longa (5 minutos) de algo marcante na sua vida, usando "That reminds me of a time when..." no início e "Long story short..." antes da conclusão.' },
      { day: 4, storageKey: 'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_4', title: 'Dia 4: Entrevista / Apresentação Profissional', description: 'Simule uma entrevista de emprego ou apresentação profissional em inglês (5 minutos): quem você é, sua experiência (Present Perfect + Past Simple), como você lida com problemas (Paraphrasing + Phrasal verbs) e seus objetivos futuros.' },
      { day: 5, storageKey: 'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_5', title: 'Dia 5: Análise Crítica (Livro, Filme ou Projeto)', description: 'Fale por 5 minutos sobre um livro, filme, documentário ou projeto complexo: resuma a história, dê sua opinião crítica e diga para quem você recomendaria ("If you\'re into X, you should definitely...").' },
      { day: 6, storageKey: 'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_6', title: 'Dia 6: Reflexão de Evolução (Semana 1 vs. Semana 8)', description: 'Compare o seu primeiro áudio gravado no Dia 1 da Semana 1 com a sua fala hoje. Grave 5 minutos em inglês refletindo sobre a sua evolução ("Compared to eight weeks ago, my English has...").' },
      { day: 7, storageKey: 'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_7', title: 'Dia 7: A GRANDE SIMULAÇÃO FINAL DE NÍVEL B1 (30 Minutos)', description: 'Faça uma sessão de 30 minutos contínuos 100% em inglês usando o Prompt da Simulação Final abaixo!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt da Simulação Final de Certificação B1 (Dia 7)',
    roleplayPrompt: `Act as an official CEFR B1 Speaking Examiner and friendly conversation partner.
We are going to have a complete 25-to-30-minute spoken session divided into 4 parts to test my B1 speaking fluency:
Part 1 (Warm-up & Present): My daily life, work/studies, hobbies, and current projects.
Part 2 (Past & Life Experiences): Stories from my past, a problem I solved, and life experiences using Present Perfect and Past Simple.
Part 3 (Future & Hypotheticals): My future plans, goals, and "What would you do if...?" scenarios.
Part 4 (Opinions & Debate): Discussing pros and cons of a modern topic and defending my point of view using connectors.

At the end of our 4 parts, give me a detailed assessment of my performance:
- My strongest B1 skills (fluency, connectors, chunks, paraphrasing)
- Specific areas to keep polishing on my way to B2.
Let's begin Part 1 now!`
  }
];

export const INITIAL_FLASHCARDS: FlashcardItem[] = [
  // Módulo Base A0 -> A1 (Semanas 01 e 02)
  { id: 1, week: 1, module: 'A0-A1', front: "Hi! Nice to meet you. I'm [name].", back: 'Oi! Prazer em conhecer você. Eu sou o(a) [nome]. [Pronúncia: Nais tu mit iu. Aim...]' },
  { id: 2, week: 1, module: 'A0-A1', front: "I'm from Brazil, and I live in [city].", back: 'Eu sou do Brasil e moro em [cidade]. [Pronúncia: Aim frôm Bra-zêl, and ai li-vin...]' },
  { id: 3, week: 1, module: 'A0-A1', front: "I'm twenty-five years old.", back: 'Eu tenho 25 anos de idade. (Em inglês usa-se "I\'m", nunca "I have"!)' },
  { id: 4, week: 1, module: 'A0-A1', front: 'How are you doing today?', back: 'Como você está hoje? / Tudo bem? [Pronúncia: Rau ar iu du-in tu-dei?]' },
  { id: 5, week: 1, module: 'A0-A1', front: "I'm doing great, thanks! And you?", back: 'Estou muito bem, obrigado! E você?' },
  { id: 6, week: 1, module: 'A0-A1', front: 'I like coffee and music a lot.', back: 'Eu gosto muito de café e música. [Cuidado: like soa "laik", não "laiki"]' },
  { id: 7, week: 1, module: 'A0-A1', front: "I don't like waking up early.", back: 'Eu não gosto de acordar cedo. [Pronúncia: Ai dôn laik...]' },
  { id: 8, week: 1, module: 'A0-A1', front: 'I speak Portuguese and a little bit of English.', back: 'Eu falo português e um pouquinho de inglês. [Pronúncia: a li-rôl bi-rôv In-glish]' },
  { id: 9, week: 1, module: 'A0-A1', front: 'What is this in English?', back: 'O que é isto em inglês? (Perfeito para apontar objetos no nível A0)' },
  { id: 10, week: 1, module: 'A0-A1', front: 'Excuse me, can you help me, please?', back: 'Com licença, você pode me ajudar, por favor?' },
  { id: 11, week: 1, module: 'A0-A1', front: "Sorry, I'm a beginner. Can you speak slowly, please?", back: 'Desculpe, sou iniciante. Você pode falar devagar, por favor?' },
  { id: 12, week: 1, module: 'A0-A1', front: 'Can you repeat that, please? What does it mean?', back: 'Você pode repetir isso, por favor? O que isso significa?' },
  { id: 13, week: 2, module: 'A0-A1', front: 'I want to learn English fast.', back: 'Eu quero aprender inglês rápido. [Na fala rápida: "I wanna learn..."]' },
  { id: 14, week: 2, module: 'A0-A1', front: 'Today, I need to work and study.', back: 'Hoje, eu preciso trabalhar e estudar. (need to + verbo simples)' },
  { id: 15, week: 2, module: 'A0-A1', front: 'I have to go now. See you later!', back: 'Eu tenho que ir agora. Até mais tarde!' },
  { id: 16, week: 2, module: 'A0-A1', front: 'What do you want to do today?', back: 'O que você quer fazer hoje? [Pronúncia: Uót du iu uô-na du tu-dei?]' },
  { id: 17, week: 2, module: 'A0-A1', front: "I'd like a coffee with milk, please.", back: 'Eu gostaria de um café com leite, por favor. [Pronúncia: Aid laik...]' },
  { id: 18, week: 2, module: 'A0-A1', front: 'I can understand a lot, but I want to speak better.', back: 'Eu consigo entender bastante, mas quero falar melhor.' },
  { id: 19, week: 2, module: 'A0-A1', front: "Sorry, I can't talk right now. I'm busy.", back: 'Desculpe, não posso falar agora. Estou ocupado(a).' },
  { id: 20, week: 2, module: 'A0-A1', front: 'Can I get the menu / the check, please?', back: 'Você pode me trazer o cardápio / a conta, por favor?' },
  { id: 21, week: 2, module: 'A0-A1', front: 'How much is this? Can I pay by credit card?', back: 'Quanto custa isto? Posso pagar com cartão de crédito?' },
  { id: 22, week: 2, module: 'A0-A1', front: 'From Monday to Friday, I start at eight AM.', back: 'De segunda a sexta, eu começo às 8h da manhã.' },
  { id: 23, week: 2, module: 'A0-A1', front: 'Where do you live? Who do you live with?', back: 'Onde você mora? Com quem você mora?' },
  { id: 24, week: 2, module: 'A0-A1', front: 'Why are you learning English? Because I want better opportunities!', back: 'Por que você está aprendendo inglês? Porque quero oportunidades melhores!' },

  // Módulo Evolução A1 -> B1 (Semanas 03 a 10)
  { id: 25, week: 3, module: 'A1-B1', front: 'On weekdays, I usually wake up around seven.', back: 'Nos dias de semana, eu geralmente acordo por volta das sete. [Pronúncia: wake-u-paround]' },
  { id: 26, week: 3, module: 'A1-B1', front: 'The first thing I do in the morning is...', back: 'A primeira coisa que eu faço de manhã é...' },
  { id: 27, week: 3, module: 'A1-B1', front: 'I work as a [profissão]...', back: 'Eu trabalho como [profissão]... [Pronúncia: I wor-ka-za...]' },
  { id: 28, week: 3, module: 'A1-B1', front: "In my free time, I'm really into...", back: 'No meu tempo livre, eu curto muito... (+ verbo com -ing ou substantivo)' },
  { id: 29, week: 3, module: 'A1-B1', front: "I'm not a big fan of...", back: 'Eu não sou muito fã de...' },
  { id: 30, week: 3, module: 'A1-B1', front: 'It depends on the day, but most of the time I...', back: 'Depende do dia, mas na maioria das vezes eu...' },
  { id: 31, week: 3, module: 'A1-B1', front: "Right now, I'm focusing on...", back: 'Neste momento, estou focando em...' },
  { id: 32, week: 3, module: 'A1-B1', front: "These days, I'm trying to improve my...", back: 'Ultimamente / Nesses dias, estou tentando melhorar meu...' },
  { id: 33, week: 3, module: 'A1-B1', front: 'What do you do for a living?', back: 'O que você faz da vida? (Qual sua profissão?)' },
  { id: 34, week: 3, module: 'A1-B1', front: "How's your day going so far?", back: 'Como está sendo o seu dia até agora?' },
  { id: 35, week: 3, module: 'A1-B1', front: 'Wait, what do you mean by that?', back: 'Espera, o que você quer dizer com isso?' },
  { id: 36, week: 4, module: 'A1-B1', front: 'Yesterday, I ended up working until late.', back: 'Ontem, eu acabei trabalhando até tarde. (ended up + verbo -ing)' },
  { id: 37, week: 4, module: 'A1-B1', front: 'We had a great time last weekend.', back: 'Nós nos divertimos muito no último fim de semana.' },
  { id: 38, week: 4, module: 'A1-B1', front: 'It took me about an hour to get there.', back: 'Me levou cerca de uma hora para chegar lá.' },
  { id: 39, week: 4, module: 'A1-B1', front: 'I thought it was going to be easy, but...', back: 'Eu achei que ia ser fácil, mas...' },
  { id: 40, week: 4, module: 'A1-B1', front: 'I found out that...', back: 'Eu descobri que...' },
  { id: 41, week: 4, module: 'A1-B1', front: "It didn't work out the way I planned.", back: 'Não deu certo do jeito que eu planejei.' },
  { id: 42, week: 4, module: 'A1-B1', front: 'At first, I was a bit worried, but then...', back: 'No começo, fiquei um pouco preocupado, mas depois...' },
  { id: 43, week: 4, module: 'A1-B1', front: 'In the end, it was totally worth it!', back: 'No final, valeu totalmente a pena!' },
  { id: 44, week: 5, module: 'A1-B1', front: "Tomorrow, I'm gonna focus on...", back: 'Amanhã, eu vou focar em... (gonna = going to na fala rápida)' },
  { id: 45, week: 5, module: 'A1-B1', front: "Next month, I'm planning to...", back: 'No mês que vem, estou planejando...' },
  { id: 46, week: 5, module: 'A1-B1', front: "I'm thinking about starting a new project.", back: 'Estou pensando em começar um novo projeto. (thinking about + -ing)' },
  { id: 47, week: 5, module: 'A1-B1', front: "I'm really looking forward to the weekend!", back: 'Estou muito ansioso pelo fim de semana!' },
  { id: 48, week: 5, module: 'A1-B1', front: "Don't worry, I'll take care of it.", back: "Não se preocupe, eu cuido disso. [Pronúncia de I'll: 'ai-ol']" },
  { id: 49, week: 5, module: 'A1-B1', front: "I'll let you know as soon as possible.", back: 'Eu te aviso o mais rápido possível.' },
  { id: 50, week: 5, module: 'A1-B1', front: 'Are you free this Friday? Does ten AM work for you?', back: 'Você está livre nesta sexta? Às 10h funciona para você?' },
  { id: 51, week: 5, module: 'A1-B1', front: "I'd love to, but I'm afraid I can't make it today.", back: 'Eu adoraria, mas receio que não vou conseguir ir hoje.' },
  { id: 52, week: 5, module: 'A1-B1', front: 'How about tomorrow morning instead?', back: 'Que tal amanhã de manhã em vez disso?' },
  { id: 53, week: 6, module: 'A1-B1', front: 'Well, to be honest with you...', back: 'Bom, para ser sincero com você... (Filler para ganhar tempo)' },
  { id: 54, week: 6, module: 'A1-B1', front: "That's a really good question. Let me think...", back: 'Essa é uma ótima pergunta. Deixa eu pensar...' },
  { id: 55, week: 6, module: 'A1-B1', front: "The thing is, it's not that simple.", back: 'A questão é que / O negócio é que não é tão simples assim.' },
  { id: 56, week: 6, module: 'A1-B1', front: 'Actually, I used to think that..., but now...', back: 'Na verdade, eu costumava achar que..., mas agora...' },
  { id: 57, week: 6, module: 'A1-B1', front: 'On the other hand, the main downside is...', back: 'Por outro lado, a principal desvantagem é...' },
  { id: 58, week: 6, module: 'A1-B1', front: "Even though it's challenging, I still enjoy it.", back: 'Mesmo sendo desafiador, eu ainda gosto.' },
  { id: 59, week: 6, module: 'A1-B1', front: 'From my point of view, X is way better than Y.', back: 'Do meu ponto de vista, X é muito melhor que Y.' },
  { id: 60, week: 6, module: 'A1-B1', front: "I see your point, but I'm not so sure about that.", back: 'Eu entendo o seu ponto, mas não tenho tanta certeza disso.' },
  { id: 61, week: 6, module: 'A1-B1', front: 'The more I practice, the easier it gets.', back: 'Quanto mais eu pratico, mais fácil fica.' },
  { id: 62, week: 6, module: 'A1-B1', front: 'All in all, I prefer working from home.', back: 'No geral / Somando tudo, eu prefiro trabalhar de casa.' },
  { id: 63, week: 7, module: 'A1-B1', front: 'Excuse me, there seems to be a problem with...', back: 'Com licença, parece haver um problema com...' },
  { id: 64, week: 7, module: 'A1-B1', front: "For some reason, this isn't working properly.", back: 'Por algum motivo, isso não está funcionando direito.' },
  { id: 65, week: 7, module: 'A1-B1', front: 'Something came up at the last minute.', back: 'Surgiu um imprevisto de última hora.' },
  { id: 66, week: 7, module: 'A1-B1', front: 'Would it be possible to change my reservation?', back: 'Seria possível mudar a minha reserva?' },
  { id: 67, week: 7, module: 'A1-B1', front: 'Would you mind sending me that again?', back: 'Você se importaria de me enviar isso de novo? (Would you mind + -ing)' },
  { id: 68, week: 7, module: 'A1-B1', front: 'Could you help me figure this out?', back: 'Você poderia me ajudar a resolver/entender isso?' },
  { id: 69, week: 7, module: 'A1-B1', front: 'I was working when, all of a sudden, the power went out.', back: 'Eu estava trabalhando quando, de repente, a luz acabou.' },
  { id: 70, week: 7, module: 'A1-B1', front: 'I was about to leave when you called me.', back: 'Eu estava prestes a sair quando você me ligou.' },
  { id: 71, week: 8, module: 'A1-B1', front: 'Have you ever traveled abroad?', back: 'Você já viajou para o exterior alguma vez na vida?' },
  { id: 72, week: 8, module: 'A1-B1', front: "I've never been there, but I'd love to go!", back: 'Eu nunca estive lá, mas adoraria ir!' },
  { id: 73, week: 8, module: 'A1-B1', front: "I've been studying English for two months.", back: 'Estou estudando inglês há dois meses. (Começou no passado e continua)' },
  { id: 74, week: 8, module: 'A1-B1', front: "Lately, I've been thinking a lot about my career.", back: 'Ultimamente, tenho pensado muito sobre a minha carreira.' },
  { id: 75, week: 8, module: 'A1-B1', front: 'My English has improved a lot recently.', back: 'Meu inglês melhorou muito recentemente.' },
  { id: 76, week: 8, module: 'A1-B1', front: "Yes, I've been there once. I went there last year.", back: 'Sim, já estive lá uma vez. Fui lá no ano passado. (Ponte Present Perfect -> Past Simple)' },
  { id: 77, week: 9, module: 'A1-B1', front: "If everything goes well, I'll finish it today.", back: 'Se tudo correr bem, vou terminar isso hoje.' },
  { id: 78, week: 9, module: 'A1-B1', front: "As long as you practice every day, you'll get fluent.", back: 'Contanto que você pratique todos os dias, você ficará fluente.' },
  { id: 79, week: 9, module: 'A1-B1', front: "If I were you, I'd focus on speaking.", back: "Se eu fosse você, eu focaria na fala. [Pronúncia de I'd: 'aid']" },
  { id: 80, week: 9, module: 'A1-B1', front: "If I had more free time, I'd definitely travel more.", back: 'Se eu tivesse mais tempo livre, eu com certeza viajaria mais.' },
  { id: 81, week: 9, module: 'A1-B1', front: "I forgot the exact word, but it's the thing you use when you want to...", back: 'Esqueci a palavra exata, mas é aquela coisa que você usa quando quer... (Paraphrasing)' },
  { id: 82, week: 9, module: 'A1-B1', front: "It's a person whose job is to...", back: 'É uma pessoa cujo trabalho é... (Paraphrasing para profissões)' },
  { id: 83, week: 10, module: 'A1-B1', front: 'We need to come up with a better solution.', back: 'Precisamos bolar/criar uma solução melhor.' },
  { id: 84, week: 10, module: 'A1-B1', front: 'It turned out to be much easier than I expected.', back: 'Acabou se revelando muito mais fácil do que eu esperava.' },
  { id: 85, week: 10, module: 'A1-B1', front: 'At the end of the day, what really matters is consistency.', back: 'No fim das contas, o que realmente importa é a consistência.' }
];
