export interface ChallengeModel {
  id: string;
  label: string;
  en: string;
  pt: string;
  pronunciation?: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
}

export const CHALLENGE_MODELS: Record<string, ChallengeModel[]> = {
  // =========================================================================
  // SEMANA 01 (A0 -> A1: Fundação, To Be, Família e Sobrevivência)
  // =========================================================================
  'en_a0_semana-01_day_1': [
    {
      id: 'w1-d1-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "Hi! Nice to meet you. I'm Alex, and I'm from Brazil.",
      pt: 'Oi! Prazer em conhecer você. Eu sou o Alex e sou do Brasil.',
      pronunciation: 'Rái! Náis tu mít iú. Áim Álex, énd áim frôm Bra-zêl.'
    },
    {
      id: 'w1-d1-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Hi! I'm Lucas, and I'm from Brazil. I live in São Paulo, and I'm thirty years old.",
      pt: 'Oi! Sou o Lucas e sou do Brasil. Moro em São Paulo e tenho 30 anos.',
      pronunciation: 'Rái! Áim Lúcas, énd áim frôm Bra-zêl. Ái lív in São Paulo, énd áim fâr-ri iírz ôld.'
    },
    {
      id: 'w1-d1-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Hi! Nice to meet you! I'm Alex. I'm from São Paulo, Brazil. I live in São Paulo with my family, and I'm twenty-eight years old.",
      pt: 'Oi! Prazer em conhecer você! Eu sou o Alex. Sou de São Paulo, Brasil. Moro em São Paulo com minha família e tenho 28 anos.'
    }
  ],
  'en_a0_semana-01_day_2': [
    {
      id: 'w1-d2-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I like coffee and music. I don't like traffic.",
      pt: 'Eu gosto de café e música. Eu não gosto de trânsito.',
      pronunciation: 'Ái láik có-fi énd miú-zik. Ái dônt láik tré-fik.'
    },
    {
      id: 'w1-d2-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "I like pizza, movies, and sports a lot. I don't like waking up early.",
      pt: 'Eu gosto muito de pizza, filmes e esportes. Não gosto de acordar cedo.',
      pronunciation: 'Ái láik pít-sa, mú-viz énd spôrts a lót. Ái dônt láik uêi-kin âp âr-li.'
    },
    {
      id: 'w1-d2-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "I like coffee, music, movies, sports, and technology a lot. I don't like waking up early, I don't like traffic, and I don't like cold weather.",
      pt: 'Eu gosto muito de café, música, filmes, esportes e tecnologia. Não gosto de acordar cedo, não gosto de trânsito e não gosto de frio.'
    }
  ],
  'en_a0_semana-01_day_3': [
    {
      id: 'w1-d3-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'This is my phone, and I have a computer.',
      pt: 'Este é o meu celular, e eu tenho um computador.',
      pronunciation: 'Dês iz mái fôun, énd ái rév a com-piú-rer.'
    },
    {
      id: 'w1-d3-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "This is my phone, and that's my computer. I have a notebook and a cup of coffee.",
      pt: 'Este é meu celular e aquele é meu computador. Tenho um caderno e uma xícara de café.',
      pronunciation: 'Dês iz mái fôun, énd déts mái com-piú-rer. Ái rév a nôut-buk énd a câp óv có-fi.'
    },
    {
      id: 'w1-d3-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "This is my phone, and that's my computer. This is my table, and this is my chair. I have a notebook, and I have a cup of coffee.",
      pt: 'Este é o meu celular e aquele é o meu computador. Esta é minha mesa e esta é minha cadeira. Eu tenho um caderno e tenho uma xícara de café.'
    }
  ],
  'en_a0_semana-01_day_4': [
    {
      id: 'w1-d4-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "She's my mother Maria, and he's my brother Lucas.",
      pt: 'Ela é minha mãe Maria, e ele é meu irmão Lucas.',
      pronunciation: 'Xíz mái mâ-der Maria, énd ríz mái brâ-der Lucas.'
    },
    {
      id: 'w1-d4-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "This is my family. She's my mother Maria, and she lives in Brazil. He's my brother Lucas.",
      pt: 'Esta é minha família. Ela é minha mãe Maria e mora no Brasil. Ele é meu irmão Lucas.',
      pronunciation: 'Dês iz mái fé-mi-li. Xíz mái mâ-der Maria, énd xí lívz in Bra-zêl. Ríz mái brâ-der Lucas.'
    },
    {
      id: 'w1-d4-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "This is my family. Her name is Maria. She's my mother and she lives in Brazil. His name is Lucas. He's my brother and he lives in São Paulo.",
      pt: 'Esta é minha família. O nome dela é Maria. Ela é minha mãe e mora no Brasil. O nome dele é Lucas. Ele é meu irmão e mora em São Paulo.'
    }
  ],
  'en_a0_semana-01_day_5': [
    {
      id: 'w1-d5-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Excuse me, can you help me, please? Speak slowly, please.',
      pt: 'Com licença, pode me ajudar, por favor? Fale devagar, por favor.',
      pronunciation: 'Eks-kiúz mi, kén iú rélp mi, plíz? Spík slôu-li, plíz.'
    },
    {
      id: 'w1-d5-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Sorry, I'm a beginner in English. Can you speak slowly and repeat that, please?",
      pt: 'Desculpe, sou iniciante em inglês. Pode falar devagar e repetir isso, por favor?',
      pronunciation: 'Só-ri, áim a bi-guí-ner in Ín-glish. Kén iú spík slôu-li énd ri-pít dét, plíz?'
    },
    {
      id: 'w1-d5-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Excuse me, can you help me, please? Sorry, I'm a beginner in English. Can you speak slowly, please? Can you repeat that, please? Thank you so much!",
      pt: 'Com licença, pode me ajudar, por favor? Desculpe, sou iniciante em inglês. Pode falar devagar, por favor? Pode repetir isso, por favor? Muito obrigado!'
    }
  ],
  'en_a0_semana-01_day_6': [
    {
      id: 'w1-d6-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'I work from home, and I study English every day.',
      pt: 'Eu trabalho de casa e estudo inglês todos os dias.',
      pronunciation: 'Ái uôrk frôm rôum, énd ái stâ-di Ín-glish é-vri dêi.'
    },
    {
      id: 'w1-d6-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'I live in Brazil and I work from home. I speak Portuguese and a little bit of English.',
      pt: 'Moro no Brasil e trabalho de casa. Falo português e um pouquinho de inglês.',
      pronunciation: 'Ái lív in Bra-zêl énd ái uôrk frôm rôum. Ái spík Por-tchu-guíz énd a lí-rôl bít óv Ín-glish.'
    },
    {
      id: 'w1-d6-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "I live in Brazil with my family. I work from home from Monday to Friday. I speak Portuguese and a little bit of English. I study English every day. It's very good!",
      pt: 'Moro no Brasil com minha família. Trabalho de casa de segunda a sexta. Falo português e um pouquinho de inglês. Estudo inglês todos os dias. É muito bom!'
    }
  ],
  'en_a0_semana-01_day_7': [
    {
      id: 'w1-d7-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "Hi! I'm from Brazil. I like coffee, and I study English every day.",
      pt: 'Oi! Sou do Brasil. Gosto de café e estudo inglês todos os dias.',
      pronunciation: 'Rái! Áim frôm Bra-zêl. Ái láik có-fi, énd ái stâ-di Ín-glish é-vri dêi.'
    },
    {
      id: 'w1-d7-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Hi! Nice to meet you! I'm from Brazil and I live with my family. I work every day and I like music and coffee a lot.",
      pt: 'Oi! Prazer em conhecer você! Sou do Brasil e moro com minha família. Trabalho todos os dias e gosto muito de música e café.',
      pronunciation: 'Rái! Náis tu mít iú! Áim frôm Bra-zêl énd ái lív uíth mái fé-mi-li. Ái uôrk é-vri dêi énd ái láik miú-zik énd có-fi a lót.'
    },
    {
      id: 'w1-d7-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Hi! Nice to meet you! I'm from Brazil, and I live in a nice city with my family. I'm thirty years old. I work from Monday to Friday, and I study English every day because I like learning new things. Thank you so much!",
      pt: 'Oi! Prazer em conhecer você! Sou do Brasil e moro em uma cidade legal com minha família. Tenho 30 anos. Trabalho de segunda a sexta e estudo inglês todos os dias porque gosto de aprender coisas novas. Muito obrigado!'
    }
  ],

  // =========================================================================
  // SEMANA 02 (A0 -> A1: Want, Need, Can, Horas, Números e Pedidos)
  // =========================================================================
  'en_a0_semana-02_day_1': [
    {
      id: 'w2-d1-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Today I want to study English, and I need to work.',
      pt: 'Hoje eu quero estudar inglês e preciso trabalhar.',
      pronunciation: 'Tu-dêi ái uânt tu stâ-di Ín-glish, énd ái níd tu uôrk.'
    },
    {
      id: 'w2-d1-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Today I want to speak English. I need to work now, and I have to wake up early tomorrow.',
      pt: 'Hoje quero falar inglês. Preciso trabalhar agora e tenho que acordar cedo amanhã.',
      pronunciation: 'Tu-dêi ái uânt tu spík Ín-glish. Ái níd tu uôrk náu, énd ái rév tu uêik âp âr-li tu-mó-rou.'
    },
    {
      id: 'w2-d1-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Today I want to speak English with confidence. I want to watch a movie tonight. I need to work this afternoon, and I have to wake up early tomorrow.',
      pt: 'Hoje eu quero falar inglês com confiança. Quero assistir a um filme hoje à noite. Preciso trabalhar esta tarde e tenho que acordar cedo amanhã.'
    }
  ],
  'en_a0_semana-02_day_2': [
    {
      id: 'w2-d2-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I wake up at seven o'clock, and I start work at eight.",
      pt: 'Eu acordo às sete em ponto e começo a trabalhar às oito.',
      pronunciation: 'Ái uêik âp ét sé-ven o-clók, énd ái stárt uôrk ét êit.'
    },
    {
      id: 'w2-d2-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "From Monday to Friday, I wake up at seven o'clock. On the weekend, I like to rest at home.",
      pt: 'De segunda a sexta, acordo às sete horas. No fim de semana, gosto de descansar em casa.',
      pronunciation: 'Frôm Mân-dei tu Frái-dei, ái uêik âp ét sé-ven o-clók. Ón da uík-énd, ái láik tu rést ét rôum.'
    },
    {
      id: 'w2-d2-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, and Sunday. From Monday to Friday, I wake up at seven o'clock. I start work at eight, and I go to bed at eleven.",
      pt: 'Segunda, terça, quarta, quinta, sexta, sábado e domingo. De segunda a sexta, acordo às 7h. Começo a trabalhar às 8h e vou dormir às 23h.'
    }
  ],
  'en_a0_semana-02_day_3': [
    {
      id: 'w2-d3-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I can speak Portuguese, and I can read in English.",
      pt: 'Eu sei falar português e consigo ler em inglês.',
      pronunciation: 'Ái kén spík Por-tchu-guíz, énd ái kén ríd in Ín-glish.'
    },
    {
      id: 'w2-d3-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "I can drive a car and I can cook. I can't speak English fast yet, but I want to learn.",
      pt: 'Sei dirigir e sei cozinhar. Ainda não consigo falar inglês rápido, mas quero aprender.',
      pronunciation: 'Ái kén dráiv a cár énd ái kén cúk. Ái ként spík Ín-glish fést iét, bât ái uânt tu lârn.'
    },
    {
      id: 'w2-d3-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "I can speak Portuguese, I can drive a car, I can cook dinner, and I can read in English. Right now, I can't speak English very fast, but I'm learning!",
      pt: 'Eu sei falar português, sei dirigir, sei fazer o jantar e consigo ler em inglês. Agora não consigo falar inglês muito rápido, mas estou aprendendo!'
    }
  ],
  'en_a0_semana-02_day_4': [
    {
      id: 'w2-d4-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "Hi! I'd like a coffee with milk, please. How much is it?",
      pt: 'Oi! Eu gostaria de um café com leite, por favor. Quanto custa?',
      pronunciation: 'Rái! Áid láik a có-fi uíth mílk, plíz. Ráu mâtch iz ít?'
    },
    {
      id: 'w2-d4-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Hi! I'd like a coffee and a sandwich, please. How much is it? Can I pay by credit card?",
      pt: 'Oi! Gostaria de um café e um sanduíche, por favor. Quanto custa? Posso pagar com cartão?',
      pronunciation: 'Rái! Áid láik a có-fi énd a sénd-uitch, plíz. Ráu mâtch iz ít? Kén ái pêi bái cré-dit cárd?'
    },
    {
      id: 'w2-d4-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Hi! How are you doing? I'd like a large coffee with milk, please. And can I get a cheese sandwich? How much is it? Can I pay by credit card? Thank you!",
      pt: 'Oi! Tudo bem? Eu gostaria de um café grande com leite, por favor. E pode me trazer um sanduíche de queijo? Quanto custa? Posso pagar com cartão de crédito? Obrigado!'
    }
  ],
  'en_a0_semana-02_day_5': [
    {
      id: 'w2-d5-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Where do you live? I live in Brazil.',
      pt: 'Onde você mora? Eu moro no Brasil.',
      pronunciation: 'Uér du iú lív? Ái lív in Bra-zêl.'
    },
    {
      id: 'w2-d5-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Where do you live? I live in Brazil. Why are you learning English? Because I want a better job.',
      pt: 'Onde você mora? Moro no Brasil. Por que está aprendendo inglês? Porque quero um emprego melhor.',
      pronunciation: 'Uér du iú lív? Ái lív in Bra-zêl. Uái ár iú lâr-nin Ín-glish? Bi-cóz ái uânt a bé-rer djób.'
    },
    {
      id: 'w2-d5-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'What do you do? I work in technology. Where do you live? I live in Brazil. When do you study English? Every morning. Why? Because I want a better job.',
      pt: 'O que você faz? Trabalho com tecnologia. Onde você mora? Moro no Brasil. Quando você estuda inglês? Toda manhã. Por quê? Porque quero um emprego melhor.'
    }
  ],
  'en_a0_semana-02_day_6': [
    {
      id: 'w2-d6-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'This coffee is five dollars, and this book is ten dollars.',
      pt: 'Este café custa cinco dólares e este livro custa dez dólares.',
      pronunciation: 'Dês có-fi iz fáiv dó-larz, énd dês búk iz tén dó-larz.'
    },
    {
      id: 'w2-d6-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'My phone number is nine eight seven six. This coffee is five dollars.',
      pt: 'Meu telefone é 9876. Este café custa 5 dólares.',
      pronunciation: 'Mái fôun nâm-ber iz náin êit sé-ven síks. Dês có-fi iz fáiv dó-larz.'
    },
    {
      id: 'w2-d6-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'My phone number is nine eight seven six five four three two one. My email is contact at gmail dot com. This coffee is five dollars, and this book is twenty dollars.',
      pt: 'Meu telefone é 98765-4321. Meu e-mail é contact@gmail.com. Este café custa 5 dólares e este livro custa 20 dólares.'
    }
  ],
  'en_a0_semana-02_day_7': [
    {
      id: 'w2-d7-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'I wake up at seven. I need to work, and I want to speak English.',
      pt: 'Eu acordo às sete. Preciso trabalhar e quero falar inglês.',
      pronunciation: 'Ái uêik âp ét sé-ven. Ái níd tu uôrk, énd ái uânt tu spík Ín-glish.'
    },
    {
      id: 'w2-d7-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "I'm from Brazil and I wake up at seven o'clock. Every day I study English because I want better opportunities.",
      pt: 'Sou do Brasil e acordo às sete horas. Todos os dias estudo inglês porque quero melhores oportunidades.',
      pronunciation: 'Áim frôm Bra-zêl énd ái uêik âp ét sé-ven o-clók. É-vri dêi ái stâ-di Ín-glish bi-cóz ái uânt bé-rer o-por-tú-ni-tiz.'
    },
    {
      id: 'w2-d7-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Hi! I'm from Brazil and I live with my family. From Monday to Friday, I wake up at seven o'clock and I work hard. Every day, I need to practice my English because I want to travel. Thank you!",
      pt: 'Oi! Sou do Brasil e moro com minha família. De segunda a sexta, acordo às 7h e trabalho duro. Todos os dias preciso praticar meu inglês porque quero viajar. Obrigado!'
    }
  ],

  // =========================================================================
  // SEMANA 03 (A1 -> A2: Presente, Rotina e Fluência Inicial)
  // =========================================================================
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_1': [
    {
      id: 'w3-d1-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I'm from Brazil, and in my free time I like music and sports.",
      pt: 'Sou do Brasil e, no meu tempo livre, gosto de música e esportes.',
      pronunciation: 'Áim frôm Bra-zêl, énd in mái frí táim ái láik miú-zik énd spôrts.'
    },
    {
      id: 'w3-d1-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Hi! I work full-time during the week. In my free time, I'm really into music and technology.",
      pt: 'Oi! Trabalho em período integral durante a semana. No tempo livre, curto muito música e tecnologia.',
      pronunciation: 'Rái! Ái uôrk fúl-táim dú-rin da uík. In mái frí táim, áim rí-li ín-tu miú-zik énd tek-nó-lo-dji.'
    },
    {
      id: 'w3-d1-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Hi! I'm from Brazil and I work full-time. Most of the time, I'm pretty busy during the week, but in my free time I'm really into music, technology, and working out.",
      pt: 'Oi! Sou do Brasil e trabalho em período integral. Na maior parte do tempo sou bem ocupado durante a semana, mas no tempo livre curto muito música, tecnologia e treinar.'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_2': [
    {
      id: 'w3-d2-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'In the morning, I drink coffee and start work at eight.',
      pt: 'De manhã, eu tomo café e começo a trabalhar às oito.',
      pronunciation: 'In da mór-nin, ái drínk có-fi énd stárt uôrk ét êit.'
    },
    {
      id: 'w3-d2-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'The first thing I do in the morning is drink coffee. At night, I like to relax and watch a movie.',
      pt: 'A primeira coisa que faço de manhã é tomar café. À noite, gosto de relaxar e assistir a um filme.',
      pronunciation: 'Da fârst fín ái dú in da mór-nin iz drínk có-fi. Ét náit, ái láik tu ri-léks énd uótch a mú-vi.'
    },
    {
      id: 'w3-d2-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'The first thing I do in the morning is drink a cup of coffee and check my messages. After that, I get ready for work. At the end of the day, I like to relax and watch a series.',
      pt: 'A primeira coisa que faço de manhã é tomar uma xícara de café e checar minhas mensagens. Depois disso, me arrumo para o trabalho. No fim do dia, gosto de relaxar e assistir a uma série.'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_3': [
    {
      id: 'w3-d3-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'My brother works in an office, and he likes video games.',
      pt: 'Meu irmão trabalha em um escritório e gosta de videogame.',
      pronunciation: 'Mái brâ-der uôrks in én ó-fis, énd rí láiks ví-di-ou guêimz.'
    },
    {
      id: 'w3-d3-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'My brother works with technology, and my mother works from home. On weekends, we have lunch together.',
      pt: 'Meu irmão trabalha com tecnologia e minha mãe trabalha de casa. Nos fins de semana, almoçamos juntos.',
      pronunciation: 'Mái brâ-der uôrks uíth tek-nó-lo-dji, énd mái mâ-der uôrks frôm rôum. Ón uík-éndz, uí rév lântch tu-gué-der.'
    },
    {
      id: 'w3-d3-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "My brother works as a software developer, and he's really into video games. My mother works from home, and she loves cooking for the family. On weekends, we usually hang out together.",
      pt: 'Meu irmão trabalha como desenvolvedor de software e curte muito videogame. Minha mãe trabalha de casa e adora cozinhar para a família. Nos fins de semana, geralmente passamos um tempo juntos.'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_4': [
    {
      id: 'w3-d4-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "Right now, I'm studying English and working on a new project.",
      pt: 'Neste momento, estou estudando inglês e trabalhando em um novo projeto.',
      pronunciation: 'Ráit náu, áim stâ-din Ín-glish énd uôr-kin ón a niú pró-djekt.'
    },
    {
      id: 'w3-d4-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Right now, I'm focusing on my English studies. These days, I'm trying to practice every day.",
      pt: 'Neste momento, estou focando nos meus estudos de inglês. Ultimamente, estou tentando praticar todos os dias.',
      pronunciation: 'Ráit náu, áim fôu-ca-sin ón mái Ín-glish stâ-diz. Díz dêiz, áim trái-in tu prék-tis é-vri dêi.'
    },
    {
      id: 'w3-d4-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Right now, I'm working on a very interesting project and I'm learning how to speak English more naturally. Lately, I'm trying to wake up earlier and organize my schedule better.",
      pt: 'Neste momento, estou trabalhando em um projeto muito interessante e aprendendo a falar inglês com mais naturalidade. Ultimamente, estou tentando acordar mais cedo e organizar melhor minha rotina.'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_5': [
    {
      id: 'w3-d5-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'In my free time, I like listening to music and going for a walk.',
      pt: 'No meu tempo livre, gosto de ouvir música e fazer uma caminhada.',
      pronunciation: 'In mái frí táim, ái láik lí-se-nin tu miú-zik énd gôu-in fór a uók.'
    },
    {
      id: 'w3-d5-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'I like working out three times a week. On weekends, I also play games with my friends.',
      pt: 'Gosto de treinar três vezes por semana. Nos fins de semana, também jogo com meus amigos.',
      pronunciation: 'Ái láik uôr-kin áut frí táimz a uík. Ón uík-éndz, ái ól-sou plêi guêimz uíth mái fréndz.'
    },
    {
      id: 'w3-d5-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Whenever I have some free time, I love listening to podcasts and going for a walk. I try to work out three times a week because it helps me clear my mind.',
      pt: 'Sempre que tenho tempo livre, adoro ouvir podcasts e caminhar. Tento treinar três vezes por semana porque me ajuda a clarear a mente.'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_6': [
    {
      id: 'w3-d6-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Where are you from? What do you do for a living?',
      pt: 'De onde você é? O que você faz da vida?',
      pronunciation: 'Uér ár iú frôm? Uót du iú dú fór a lí-vin?'
    },
    {
      id: 'w3-d6-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "How's your day going? What do you do for a living, and what do you like to do for fun?",
      pt: 'Como está sendo seu dia? O que você faz da vida e o que gosta de fazer para se divertir?',
      pronunciation: 'Ráuz iór dêi gôu-in? Uót du iú dú fór a lí-vin, énd uót du iú láik tu dú fór fân?'
    },
    {
      id: 'w3-d6-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Where are you from originally? What do you do for a living? What does a typical day look like for you? What do you like to do in your free time?',
      pt: 'De onde você é originalmente? O que você faz da vida? Como é um dia típico para você? O que gosta de fazer no tempo livre?'
    }
  ],
  'en_b1_semana-01-rotina-e-fluencia-presente.html_day_7': [
    {
      id: 'w3-d7-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "On weekdays, I wake up early and work. Right now, I'm learning English.",
      pt: 'Nos dias de semana, acordo cedo e trabalho. Agora, estou aprendendo inglês.',
      pronunciation: 'Ón uík-dêiz, ái uêik âp âr-li énd uôrk. Ráit náu, áim lâr-nin Ín-glish.'
    },
    {
      id: 'w3-d7-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "From Monday to Friday, I wake up early and focus on my work. In my free time, I'm really into sports and music.",
      pt: 'De segunda a sexta, acordo cedo e foco no meu trabalho. No meu tempo livre, curto muito esportes e música.',
      pronunciation: 'Frôm Mân-dei tu Frái-dei, ái uêik âp âr-li énd fôu-cus ón mái uôrk. In mái frí táim, áim rí-li ín-tu spôrts énd miú-zik.'
    },
    {
      id: 'w3-d7-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Let me tell you a little bit about my routine. From Monday to Friday, I wake up early, have a strong coffee, and focus on my work. Right now, I'm dedicating time every day to my English studies.",
      pt: 'Deixe-me contar um pouco sobre minha rotina. De segunda a sexta, acordo cedo, tomo um café forte e foco no meu trabalho. Neste momento, estou dedicando tempo todos os dias aos meus estudos de inglês.'
    }
  ],

  // =========================================================================
  // SEMANA 04 (A2: Passado Simples e Histórias)
  // =========================================================================
  'en_b1_semana-02-passado-e-historias.html_day_1': [
    {
      id: 'w4-d1-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Yesterday I woke up early, drank coffee, and worked.',
      pt: 'Ontem eu acordei cedo, tomei café e trabalhei.',
      pronunciation: 'Iés-ter-dei ái uôuk âp âr-li, drénk có-fi, énd uôrk-t.'
    },
    {
      id: 'w4-d1-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Yesterday was a busy day. I woke up at seven, worked all day, and watched a movie at night.',
      pt: 'Ontem foi um dia corrido. Acordei às sete, trabalhei o dia todo e assisti a um filme à noite.',
      pronunciation: 'Iés-ter-dei uóz a bí-zi dêi. Ái uôuk âp ét sé-ven, uôrk-t ól dêi, énd uótch-t a mú-vi ét náit.'
    },
    {
      id: 'w4-d1-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Yesterday was a busy day. I woke up at seven, drank some coffee, and started working at eight. At night, I cooked dinner, watched a series, and went to bed around eleven.',
      pt: 'Ontem foi um dia corrido. Acordei às sete, tomei café e comecei a trabalhar às oito. À noite, fiz o jantar, assisti a uma série e fui dormir por volta das onze.'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_2': [
    {
      id: 'w4-d2-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Last weekend I stayed home, rested, and studied English.',
      pt: 'No último fim de semana fiquei em casa, descansei e estudei inglês.',
      pronunciation: 'Lést uík-énd ái stêid rôum, rés-tid, énd stâ-did Ín-glish.'
    },
    {
      id: 'w4-d2-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Last weekend, I had a great time. On Saturday I went out with my family, and on Sunday I stayed home.',
      pt: 'No último fim de semana, me diverti muito. No sábado saí com minha família e no domingo fiquei em casa.',
      pronunciation: 'Lést uík-énd, ái réd a grêit táim. Ón Sé-rer-dei ái uént áut uíth mái fé-mi-li, énd ón Sân-dei ái stêid rôum.'
    },
    {
      id: 'w4-d2-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Last weekend, I had a great time. On Saturday, I went out with my family and we ate at a nice restaurant. On Sunday, I didn't go anywhere because I wanted to rest.",
      pt: 'No último fim de semana, me diverti muito. No sábado, saí com minha família e comemos em um restaurante legal. No domingo, não fui a lugar nenhum porque queria descansar.'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_3': [
    {
      id: 'w4-d3-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Last year, I went to the beach with my family. It was great!',
      pt: 'No ano passado, fui à praia com minha família. Foi ótimo!',
      pronunciation: 'Lést iír, ái uént tu da bítch uíth mái fé-mi-li. Ít uóz grêit!'
    },
    {
      id: 'w4-d3-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Last year, I went to the beach with my family. We walked on the beach and ate delicious food.',
      pt: 'No ano passado, fui à praia com minha família. Caminhamos na praia e comemos comida deliciosa.',
      pronunciation: 'Lést iír, ái uént tu da bítch uíth mái fé-mi-li. Uí uók-t ón da bítch énd êit di-lí-shas fúd.'
    },
    {
      id: 'w4-d3-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'A couple of years ago, I went to the beach with my family. It took us about four hours to get there by car. We walked on the beach every morning and ate delicious food. It was an amazing trip.',
      pt: 'Alguns anos atrás, fui à praia com minha família. Levamos cerca de quatro horas para chegar lá de carro. Caminhamos na praia todas as manhãs e comemos comida deliciosa. Foi uma viagem incrível.'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_4': [
    {
      id: 'w4-d4-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Last month, I bought a new phone online. It was worth it!',
      pt: 'No mês passado, comprei um celular novo online. Valeu a pena!',
      pronunciation: 'Lést mânth, ái bót a niú fôun ón-láin. Ít uóz uôrth ít!'
    },
    {
      id: 'w4-d4-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Last month, I bought new headphones online. It arrived fast, and the quality is really good.',
      pt: 'No mês passado, comprei fones novos online. Chegou rápido e a qualidade é muito boa.',
      pronunciation: 'Lést mânth, ái bót niú réd-fôunz ón-láin. Ít a-ráivd fést, énd da kuó-li-ri iz rí-li gúd.'
    },
    {
      id: 'w4-d4-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Last month, I bought a new pair of headphones online. Before buying it, I looked for reviews and compared prices. It arrived really fast, and it was totally worth it!',
      pt: 'No mês passado, comprei um fone de ouvido novo online. Antes de comprar, procurei avaliações e comparei preços. Chegou super rápido e valeu totalmente a pena!'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_5': [
    {
      id: 'w4-d5-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'When I was younger, I used to play sports every day.',
      pt: 'Quando eu era mais novo, costumava praticar esportes todos os dias.',
      pronunciation: 'Uén ái uóz iân-guer, ái iúzd tu plêi spôrts é-vri dêi.'
    },
    {
      id: 'w4-d5-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "When I was younger, I used to have more free time. I didn't use to study English, but now I study every day.",
      pt: 'Quando eu era mais novo, costumava ter mais tempo livre. Não costumava estudar inglês, mas agora estudo todos os dias.',
      pronunciation: 'Uén ái uóz iân-guer, ái iúzd tu rév mór frí táim. Ái dí-dent iúz tu stâ-di Ín-glish, bât náu ái stâ-di é-vri dêi.'
    },
    {
      id: 'w4-d5-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Back when I was younger, my routine was completely different. I used to have a lot more free time, and I used to play sports almost every day. Now I practice English every single day.",
      pt: 'Lá atrás quando eu era mais novo, minha rotina era completamente diferente. Eu costumava ter muito mais tempo livre e costumava praticar esportes quase todos os dias. Agora pratico inglês todos os dias.'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_6': [
    {
      id: 'w4-d6-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Yesterday I had a problem with my computer, but I fixed it.',
      pt: 'Ontem tive um problema com meu computador, mas eu consertei.',
      pronunciation: 'Iés-ter-dei ái réd a pró-blem uíth mái com-piú-rer, bât ái fíkst ít.'
    },
    {
      id: 'w4-d6-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "The other day, my plan didn't work out. At first I was worried, but everything went well in the end.",
      pt: 'Outro dia, meu plano não deu certo. No começo fiquei preocupado, mas tudo correu bem no final.',
      pronunciation: 'Di â-der dêi, mái plén dí-dent uôrk áut. Ét fârst ái uóz uôr-rid, bât é-vri-fín uént uél in di énd.'
    },
    {
      id: 'w4-d6-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "The other day, I planned to finish a task early, but it didn't work out the way I planned. My computer had a problem, and it took me two hours to fix it. Everything went well in the end.",
      pt: 'Outro dia, planejei terminar uma tarefa cedo, mas não deu certo do jeito que planejei. Meu computador teve um problema e levei duas horas para consertar. Tudo correu bem no final.'
    }
  ],
  'en_b1_semana-02-passado-e-historias.html_day_7': [
    {
      id: 'w4-d7-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Yesterday I worked and studied English. Last weekend I rested at home.',
      pt: 'Ontem trabalhei e estudei inglês. No último fim de semana descansei em casa.',
      pronunciation: 'Iés-ter-dei ái uôrk-t énd stâ-did Ín-glish. Lést uík-énd ái rés-tid ét rôum.'
    },
    {
      id: 'w4-d7-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Yesterday I woke up early, worked, and studied English. Last weekend was great because I met my friends.',
      pt: 'Ontem acordei cedo, trabalhei e estudei inglês. O último fim de semana foi ótimo porque encontrei meus amigos.',
      pronunciation: 'Iés-ter-dei ái uôuk âp âr-li, uôrk-t, énd stâ-did Ín-glish. Lést uík-énd uóz grêit bi-cóz ái mét mái fréndz.'
    },
    {
      id: 'w4-d7-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Yesterday I woke up early, worked on my projects, and studied English. Last weekend was also great because I met my friends and we talked a lot. Practicing every day makes a big difference!',
      pt: 'Ontem acordei cedo, trabalhei nos meus projetos e estudei inglês. O último fim de semana também foi ótimo porque encontrei meus amigos e conversamos bastante. Praticar todos os dias faz uma grande diferença!'
    }
  ],

  // =========================================================================
  // SEMANA 05 (A2: Futuro Natural, Planos, Convites e Negociação)
  // =========================================================================
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_1': [
    {
      id: 'w5-d1-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "Tonight I'm gonna relax, and tomorrow I'm gonna study English.",
      pt: 'Hoje à noite vou relaxar e amanhã vou estudar inglês.',
      pronunciation: 'Tu-náit áim gô-na ri-léks, énd tu-mó-rou áim gô-na stâ-di Ín-glish.'
    },
    {
      id: 'w5-d1-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Tonight I'm gonna watch a movie. Tomorrow morning, I'm planning to wake up early and work.",
      pt: 'Hoje à noite vou assistir a um filme. Amanhã de manhã, planejo acordar cedo e trabalhar.',
      pronunciation: 'Tu-náit áim gô-na uótch a mú-vi. Tu-mó-rou mór-nin, áim plé-nin tu uêik âp âr-li énd uôrk.'
    },
    {
      id: 'w5-d1-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Tonight, I'm gonna relax and watch a movie. Tomorrow morning, I'm planning to wake up early and finish my tasks. This weekend, I'm meeting my friends for lunch!",
      pt: 'Hoje à noite, vou relaxar e assistir a um filme. Amanhã de manhã, estou planejando acordar cedo e terminar minhas tarefas. Neste fim de semana, vou encontrar meus amigos para almoçar!'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_2': [
    {
      id: 'w5-d2-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'My main goal for this year is to speak English well.',
      pt: 'Minha principal meta para este ano é falar inglês bem.',
      pronunciation: 'Mái mêin gôul fór dês iír iz tu spík Ín-glish uél.'
    },
    {
      id: 'w5-d2-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "My main goal this year is to speak English fluently. I'm also planning to grow in my career.",
      pt: 'Minha principal meta este ano é falar inglês fluentemente. Também estou planejando crescer na carreira.',
      pronunciation: 'Mái mêin gôul dês iír iz tu spík Ín-glish flú-ent-li. Áim ól-sou plé-nin tu grôu in mái ca-rír.'
    },
    {
      id: 'w5-d2-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "My main goal for this year is to speak English fluently. Second, I'm planning to grow in my career. Third, I'm thinking about travelling abroad next year.",
      pt: 'Minha principal meta para este ano é falar inglês fluentemente. Segundo, estou planejando crescer na carreira. Terceiro, estou pensando em viajar para o exterior no ano que vem.'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_3': [
    {
      id: 'w5-d3-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I'd love to go, but I'm busy today. How about Friday?",
      pt: 'Eu adoraria ir, mas estou ocupado hoje. Que tal sexta-feira?',
      pronunciation: 'Áid lâv tu gôu, bât áim bí-zi tu-dêi. Ráu a-báut Frái-dei?'
    },
    {
      id: 'w5-d3-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "I'm afraid I can't make it today because I have plans. How about Friday afternoon? Does three PM work for you?",
      pt: 'Receio que não consigo ir hoje porque tenho planos. Que tal sexta à tarde? Às 15h funciona para você?',
      pronunciation: 'Áim a-frêid ái ként mêik ít tu-dêi bi-cóz ái rév plénz. Ráu a-báut Frái-dei éf-ter-nún? Dâz frí pí-ém uôrk fór iú?'
    },
    {
      id: 'w5-d3-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "That sounds great, count me in! Actually, I'm afraid I can't make it today because I already have plans. How about Friday afternoon instead? Does three PM work for you?",
      pt: 'Parece ótimo, pode contar comigo! Na verdade, receio que não vou conseguir ir hoje porque já tenho planos. Que tal sexta à tarde em vez disso? Às 15h funciona para você?'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_4': [
    {
      id: 'w5-d4-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "In five years, I think I'll speak English every day.",
      pt: 'Daqui a cinco anos, acho que vou falar inglês todos os dias.',
      pronunciation: 'In fáiv iírz, ái fínk áil spík Ín-glish é-vri dêi.'
    },
    {
      id: 'w5-d4-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "In five years, I think I'll have a great job. Technology will help us work much faster.",
      pt: 'Daqui a cinco anos, acho que terei um ótimo trabalho. A tecnologia vai nos ajudar a trabalhar muito mais rápido.',
      pronunciation: 'In fáiv iírz, ái fínk áil rév a grêit djób. Tek-nó-lo-dji uíl rélp âs uôrk mâtch fés-ter.'
    },
    {
      id: 'w5-d4-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "In five years, I think I'll have a great international career and I'll speak English every day. Technology will probably change the way we work and save a lot of time.",
      pt: 'Daqui a cinco anos, acho que terei uma ótima carreira internacional e falarei inglês todos os dias. A tecnologia provavelmente vai mudar a forma como trabalhamos e economizar muito tempo.'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_5': [
    {
      id: 'w5-d5-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "Are you free tomorrow? Don't worry, I'll take care of it.",
      pt: 'Você está livre amanhã? Não se preocupe, eu cuido disso.',
      pronunciation: 'Ár iú frí tu-mó-rou? Dônt uôr-ri, áil têik kér óv ít.'
    },
    {
      id: 'w5-d5-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Hey! Are you free tomorrow morning for a quick call? Don't worry about the report, I'll take care of it.",
      pt: 'Ei! Você está livre amanhã de manhã para uma ligação rápida? Não se preocupe com o relatório, eu cuido disso.',
      pronunciation: 'Rêi! Ár iú frí tu-mó-rou mór-nin fór a kuík cól? Dônt uôr-ri a-báut da ri-pórt, áil têik kér óv ít.'
    },
    {
      id: 'w5-d5-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Hey! Are you free tomorrow morning for a quick call? We're gonna review the project and organize the next steps. Don't worry about the report, I'll take care of it!",
      pt: 'Ei! Você está livre amanhã de manhã para uma ligação rápida? Vamos revisar o projeto e organizar os próximos passos. Não se preocupe com o relatório, eu cuido disso!'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_6': [
    {
      id: 'w5-d6-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "Next year, I'm planning to travel and practice my English.",
      pt: 'No ano que vem, estou planejando viajar e praticar meu inglês.',
      pronunciation: 'Nékst iír, áim plé-nin tu tré-vel énd prék-tis mái Ín-glish.'
    },
    {
      id: 'w5-d6-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "In the future, I'm planning to travel to Europe. I'm really looking forward to trying local food.",
      pt: 'No futuro, estou planejando viajar para a Europa. Estou muito ansioso para provar a comida local.',
      pronunciation: 'In da fiú-tcher, áim plé-nin tu tré-vel tu Iú-rop. Áim rí-li lú-kin fór-uard tu trái-in lôu-cal fúd.'
    },
    {
      id: 'w5-d6-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "In the future, I'm planning to travel to the United States and Europe. I'm thinking about visiting famous places and trying local food. I'm really looking forward to it!",
      pt: 'No futuro, estou planejando viajar para os Estados Unidos e Europa. Estou pensando em visitar lugares famosos e experimentar a comida local. Estou muito ansioso por isso!'
    }
  ],
  'en_b1_semana-03-futuro-planos-e-negociacao.html_day_7': [
    {
      id: 'w5-d7-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "Yesterday I studied, today I'm practicing, and tomorrow I'll study more.",
      pt: 'Ontem eu estudei, hoje estou praticando e amanhã vou estudar mais.',
      pronunciation: 'Iés-ter-dei ái stâ-did, tu-dêi áim prék-ti-sin, énd tu-mó-rou áil stâ-di mór.'
    },
    {
      id: 'w5-d7-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Last week I studied the past. Today I'm practicing my speaking, and next week I'm gonna learn new words.",
      pt: 'Na semana passada estudei o passado. Hoje estou praticando minha fala e na semana que vem vou aprender palavras novas.',
      pronunciation: 'Lést uík ái stâ-did da pést. Tu-dêi áim prék-ti-sin mái spí-kin, énd nékst uík áim gô-na lârn niú uôrdz.'
    },
    {
      id: 'w5-d7-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Last week, I worked a lot and studied the past verbs. Today, I'm practicing my pronunciation in English. Next week, I'm gonna learn new connectors and I'll keep practicing every day!",
      pt: 'Na semana passada, trabalhei bastante e estudei os verbos no passado. Hoje, estou praticando minha pronúncia em inglês. Na semana que vem, vou aprender novos conectores e continuarei praticando todos os dias!'
    }
  ],

  // =========================================================================
  // SEMANA 06 (A2+ / B1: Conectores, Fillers, Opiniões e Comparações)
  // =========================================================================
  'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_1': [
    {
      id: 'w6-d1-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'In my opinion, a small city is quieter and cheaper.',
      pt: 'Na minha opinião, uma cidade pequena é mais tranquila e mais barata.',
      pronunciation: 'In mái o-pí-ni-on, a smól sí-ri iz kuái-e-rer énd tchí-per.'
    },
    {
      id: 'w6-d1-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Big cities have many jobs, but traffic is terrible. In my opinion, a smaller city is much quieter.',
      pt: 'Cidades grandes têm muitos empregos, mas o trânsito é terrível. Na minha opinião, uma cidade menor é muito mais tranquila.',
      pronunciation: 'Bíg sí-riz rév mé-ni djóbz, bât tré-fik iz té-ri-bôl. In mái o-pí-ni-on, a smó-ler sí-ri iz mâtch kuái-e-rer.'
    },
    {
      id: 'w6-d1-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Well, to be honest with you, living in a big city has many opportunities, but on the other hand, traffic is terrible. All in all, I prefer a peaceful place.',
      pt: 'Bom, para ser sincero com você, morar em uma cidade grande tem muitas oportunidades, mas por outro lado o trânsito é terrível. No geral, prefiro um lugar tranquilo.'
    }
  ],
  'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_2': [
    {
      id: 'w6-d2-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'To be honest, working from home is better than traffic.',
      pt: 'Para ser sincero, trabalhar de casa é melhor do que o trânsito.',
      pronunciation: 'Tu bí ó-nest, uôr-kin frôm rôum iz bé-rer dén tré-fik.'
    },
    {
      id: 'w6-d2-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'From my point of view, working from home saves a lot of time. All in all, I prefer remote work.',
      pt: 'Do meu ponto de vista, trabalhar de casa economiza muito tempo. No geral, prefiro o trabalho remoto.',
      pronunciation: 'Frôm mái póint óv viú, uôr-kin frôm rôum sêivz a lót óv táim. Ól in ól, ái pri-fâr ri-môut uôrk.'
    },
    {
      id: 'w6-d2-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'From my point of view, working from home is way better than going to the office every day. One of the biggest advantages is saving time in traffic. All in all, I prefer remote work.',
      pt: 'Do meu ponto de vista, trabalhar de casa é muito melhor do que ir ao escritório todos os dias. Uma das maiores vantagens é economizar tempo no trânsito. No geral, prefiro o trabalho remoto.'
    }
  ],
  'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_3': [
    {
      id: 'w6-d3-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'The more I practice English, the easier it gets.',
      pt: 'Quanto mais eu pratico inglês, mais fácil fica.',
      pronunciation: 'Da mór ái prék-tis Ín-glish, di í-zi-er ít guéts.'
    },
    {
      id: 'w6-d3-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Actually, I used to think English was too hard, but now I enjoy it. The more I practice, the easier it gets.',
      pt: 'Na verdade, eu costumava achar que inglês era difícil demais, mas agora eu gosto. Quanto mais pratico, mais fácil fica.',
      pronunciation: 'Ék-tchu-a-li, ái iúzd tu fínk Ín-glish uóz tú rárd, bât náu ái en-djói ít. Da mór ái prék-tis, di í-zi-er ít guéts.'
    },
    {
      id: 'w6-d3-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Actually, I used to think that learning English as an adult was too difficult, but now I realize that consistency is the secret. The more I practice speaking out loud, the easier it gets!',
      pt: 'Na verdade, eu costumava achar que aprender inglês depois de adulto era difícil demais, mas agora percebo que a consistência é o segredo. Quanto mais pratico falar em voz alta, mais fácil fica!'
    }
  ],
  'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_4': [
    {
      id: 'w6-d4-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Studying at home is more flexible and much cheaper.',
      pt: 'Estudar em casa é mais flexível e muito mais barato.',
      pronunciation: 'Stâ-din ét rôum iz mór flék-si-bôl énd mâtch tchí-per.'
    },
    {
      id: 'w6-d4-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Studying on your own is way more flexible than a traditional school. However, you need discipline every day.',
      pt: 'Estudar por conta própria é muito mais flexível do que uma escola tradicional. Porém, você precisa de disciplina todos os dias.',
      pronunciation: 'Stâ-din ón iór ôun iz uêi mór flék-si-bôl dén a tra-dí-shô-nal skúl. Ráu-é-ver, iú níd dí-si-plin é-vri dêi.'
    },
    {
      id: 'w6-d4-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'In my opinion, studying online is way better because you can practice at your own pace. The main downside is that you need strong discipline, but all in all, it works great for me.',
      pt: 'Na minha opinião, estudar online é muito melhor porque você pode praticar no seu próprio ritmo. A principal desvantagem é que você precisa de disciplina forte, mas no geral funciona muito bem para mim.'
    }
  ],
  'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_5': [
    {
      id: 'w6-d5-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "Well, that's a good question! To be honest, I love movies.",
      pt: 'Bom, essa é uma boa pergunta! Para ser sincero, eu adoro filmes.',
      pronunciation: 'Uél, déts a gúd kués-tchon! Tu bí ó-nest, ái lâv mú-viz.'
    },
    {
      id: 'w6-d5-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "That's a really good question. Let me think... Well, to be honest, I prefer watching movies at home.",
      pt: 'Essa é uma ótima pergunta. Deixa eu pensar... Bom, para ser sincero, prefiro assistir a filmes em casa.',
      pronunciation: 'Déts a rí-li gúd kués-tchon. Lét mi fínk... Uél, tu bí ó-nest, ái pri-fâr uót-chin mú-viz ét rôum.'
    },
    {
      id: 'w6-d5-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "That's a really good question. Let me think... Well, to be honest with you, it depends on the day, but most of the time I prefer watching movies at home because it's much more comfortable.",
      pt: 'Essa é uma ótima pergunta. Deixa eu pensar... Bom, para ser sincero com você, depende do dia, mas na maioria das vezes prefiro assistir a filmes em casa porque é muito mais confortável.'
    }
  ],
  'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_6': [
    {
      id: 'w6-d6-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Technology is very useful, and it helps me study English.',
      pt: 'A tecnologia é muito útil e me ajuda a estudar inglês.',
      pronunciation: 'Tek-nó-lo-dji iz vé-ri iúz-fôl, énd ít rélps mi stâ-di Ín-glish.'
    },
    {
      id: 'w6-d6-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Artificial intelligence is a great tool for work and study. On the other hand, we need to use it carefully.',
      pt: 'A inteligência artificial é uma ótima ferramenta para trabalho e estudo. Por outro lado, precisamos usá-la com cuidado.',
      pronunciation: 'Ar-ti-fí-shôl in-té-li-djens iz a grêit túl fór uôrk énd stâ-di. Ón di â-der rénd, uí níd tu iúz ít kér-fu-li.'
    },
    {
      id: 'w6-d6-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'From my point of view, artificial intelligence has many advantages because it saves time and helps us learn faster. On the other hand, people spend too much time on social media.',
      pt: 'Do meu ponto de vista, a inteligência artificial tem muitas vantagens porque economiza tempo e nos ajuda a aprender mais rápido. Por outro lado, as pessoas passam tempo demais nas redes sociais.'
    }
  ],
  'en_b1_semana-04-conectores-opinioes-e-comparacoes.html_day_7': [
    {
      id: 'w6-d7-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Compared to last month, my English is much better now.',
      pt: 'Comparado ao mês passado, meu inglês está muito melhor agora.',
      pronunciation: 'Com-pérd tu lést mânth, mái Ín-glish iz mâtch bé-rer náu.'
    },
    {
      id: 'w6-d7-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Well, to be honest, even though learning English takes time, I enjoy it. Compared to last month, I'm much more confident.",
      pt: 'Bom, para ser sincero, embora aprender inglês leve tempo, eu gosto. Comparado ao mês passado, estou muito mais confiante.',
      pronunciation: 'Uél, tu bí ó-nest, í-ven dôu lâr-nin Ín-glish têiks táim, ái en-djói ít. Com-pérd tu lést mânth, áim mâtch mór cón-fi-dent.'
    },
    {
      id: 'w6-d7-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Well, to be honest with you, even though learning a new language is challenging, I still practice every day. Compared to last month, my English is way better. The more I speak, the easier it gets!',
      pt: 'Bom, para ser sincero com você, mesmo que aprender um novo idioma seja desafiador, ainda pratico todos os dias. Comparado ao mês passado, meu inglês está muito melhor. Quanto mais eu falo, mais fácil fica!'
    }
  ],

  // =========================================================================
  // SEMANA 07 (B1 Inicial: Situações Reais, Imprevistos e Past Continuous)
  // =========================================================================
  'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_1': [
    {
      id: 'w7-d1-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'I was working at home when the internet went down.',
      pt: 'Eu estava trabalhando em casa quando a internet caiu.',
      pronunciation: 'Ái uóz uôr-kin ét rôum uén di ín-ter-nét uént dáun.'
    },
    {
      id: 'w7-d1-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Yesterday I was working on my computer when the internet went down. Luckily, it came back ten minutes later.',
      pt: 'Ontem eu estava trabalhando no computador quando a internet caiu. Por sorte, ela voltou dez minutos depois.',
      pronunciation: 'Iés-ter-dei ái uóz uôr-kin ón mái com-piú-rer uén di ín-ter-nét uént dáun. Lâ-ki-li, ít kêim bék tén mí-nits lêi-rer.'
    },
    {
      id: 'w7-d1-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Last week, I was working on my computer when, all of a sudden, the internet went down. My phone battery was about to die, so I used my mobile data. Luckily, everything worked out!',
      pt: 'Na semana passada, eu estava trabalhando no meu computador quando, de repente, a internet caiu. A bateria do meu celular estava prestes a acabar, então usei meus dados móveis. Por sorte, tudo deu certo!'
    }
  ],
  'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_2': [
    {
      id: 'w7-d2-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Excuse me, the Wi-Fi in my room is not working.',
      pt: 'Com licença, o Wi-Fi no meu quarto não está funcionando.',
      pronunciation: 'Eks-kiúz mi, da uái-fái in mái rúm iz nót uôr-kin.'
    },
    {
      id: 'w7-d2-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Excuse me, there seems to be a problem with my room. Would it be possible to change rooms, please?",
      pt: 'Com licença, parece haver um problema com meu quarto. Seria possível trocar de quarto, por favor?',
      pronunciation: 'Eks-kiúz mi, dér símz tu bí a pró-blem uíth mái rúm. Uúd ít bí pó-si-bôl tu tchêindj rúmz, plíz?'
    },
    {
      id: 'w7-d2-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Excuse me, there seems to be a problem with my room. For some reason, the air conditioner isn't working properly and the Wi-Fi is very slow. Would it be possible to move to another room, please?",
      pt: 'Com licença, parece haver um problema com meu quarto. Por algum motivo, o ar-condicionado não está funcionando direito e o Wi-Fi está muito lento. Seria possível mudar para outro quarto, por favor?'
    }
  ],
  'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_3': [
    {
      id: 'w7-d3-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Could you help me with this, please?',
      pt: 'Você poderia me ajudar com isso, por favor?',
      pronunciation: 'Cúd iú rélp mi uíth dês, plíz?'
    },
    {
      id: 'w7-d3-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Could you do me a favor? Would you mind sending me that file again, please?',
      pt: 'Você poderia me fazer um favor? Você se importaria de me enviar aquele arquivo de novo, por favor?',
      pronunciation: 'Cúd iú dú mi a fêi-vor? Uúd iú máind sén-din mi dét fáil a-guén, plíz?'
    },
    {
      id: 'w7-d3-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Could you do me a huge favor? Would you mind sending me that report again? Also, do you mind if I call you in ten minutes so we can figure this out together?',
      pt: 'Você poderia me fazer um grande favor? Se importaria de me enviar aquele relatório de novo? Além disso, se importa se eu te ligar em dez minutos para resolvermos isso juntos?'
    }
  ],
  'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_4': [
    {
      id: 'w7-d4-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'I was about to leave home when it started raining.',
      pt: 'Eu estava prestes a sair de casa quando começou a chover.',
      pronunciation: 'Ái uóz a-báut tu lív rôum uén ít stár-tid rêi-nin.'
    },
    {
      id: 'w7-d4-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Yesterday I was about to leave when my friend called me. Something came up at the last minute.',
      pt: 'Ontem eu estava prestes a sair quando meu amigo me ligou. Surgiu um imprevisto de última hora.',
      pronunciation: 'Iés-ter-dei ái uóz a-báut tu lív uén mái frénd cóld mi. Sâm-fin kêim âp ét da lést mí-nit.'
    },
    {
      id: 'w7-d4-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'The other day, I was about to leave for a meeting when something came up at the last minute. I had to reschedule my plans, but luckily everyone understood and everything worked out.',
      pt: 'Outro dia, eu estava prestes a sair para uma reunião quando surgiu um imprevisto de última hora. Tive que remarcar meus planos, mas por sorte todos entenderam e tudo deu certo.'
    }
  ],
  'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_5': [
    {
      id: 'w7-d5-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'We had a problem at work, but we found a good solution.',
      pt: 'Tivemos um problema no trabalho, mas encontramos uma boa solução.',
      pronunciation: 'Uí réd a pró-blem ét uôrk, bât uí fáund a gúd so-lú-shon.'
    },
    {
      id: 'w7-d5-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'While I was working, I noticed a small error. I double-checked the system and fixed it quickly.',
      pt: 'Enquanto eu trabalhava, notei um pequeno erro. Conferi o sistema duas vezes e consertei rápido.',
      pronunciation: 'Uáil ái uóz uôr-kin, ái nôu-tist a smól é-ror. Ái dâ-bôl tchékt da sís-tem énd fíkst ít kuí-kli.'
    },
    {
      id: 'w7-d5-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Last week, while I was working on a project, I realized that something was wrong. Instead of panicking, I double-checked all the information, talked to my team, and we fixed it together.',
      pt: 'Na semana passada, enquanto trabalhava em um projeto, percebi que algo estava errado. Em vez de entrar em pânico, conferi todas as informações, conversei com minha equipe e consertamos juntos.'
    }
  ],
  'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_6': [
    {
      id: 'w7-d6-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "Excuse me, this product isn't working. Can I replace it?",
      pt: 'Com licença, este produto não está funcionando. Posso trocá-lo?',
      pronunciation: 'Eks-kiúz mi, dês pró-dâkt í-zent uôr-kin. Kén ái ri-plêis ít?'
    },
    {
      id: 'w7-d6-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Hi, I bought this item last week, but it isn't working properly. Would it be possible to get a refund?",
      pt: 'Oi, comprei este item na semana passada, mas não está funcionando direito. Seria possível conseguir reembolso?',
      pronunciation: 'Rái, ái bót dês ái-tem lést uík, bât ít í-zent uôr-kin pró-per-li. Uúd ít bí pó-si-bôl tu guét a rí-fând?'
    },
    {
      id: 'w7-d6-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Hi! Excuse me, there seems to be a problem with my order. I bought this product online last week, but for some reason it isn't working properly. Would it be possible to exchange it or get a refund?",
      pt: 'Oi! Com licença, parece haver um problema com meu pedido. Comprei este produto online na semana passada, mas por algum motivo não está funcionando direito. Seria possível trocá-lo ou receber reembolso?'
    }
  ],
  'en_b1_semana-05-situacoes-reais-e-imprevistos.html_day_7': [
    {
      id: 'w7-d7-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'I was studying when my friend called. Thank goodness everything worked out!',
      pt: 'Eu estava estudando quando meu amigo ligou. Graças a Deus tudo deu certo!',
      pronunciation: 'Ái uóz stâ-din uén mái frénd cóld. Fénk gúd-nes é-vri-fín uôrk-t áut!'
    },
    {
      id: 'w7-d7-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'Yesterday I was working when a problem came up. I asked for help politely, and everything worked out.',
      pt: 'Ontem eu estava trabalhando quando surgiu um problema. Pedi ajuda educadamente e tudo deu certo.',
      pronunciation: 'Iés-ter-dei ái uóz uôr-kin uén a pró-blem kêim âp. Ái éskt fór rélp po-láit-li, énd é-vri-fín uôrk-t áut.'
    },
    {
      id: 'w7-d7-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'Last week, I was travelling when there was a small misunderstanding with my hotel reservation. I stayed calm and asked if it would be possible to get another room. Luckily, they helped me right away!',
      pt: 'Na semana passada, eu estava viajando quando houve um pequeno mal-entendido com minha reserva de hotel. Mantive a calma e perguntei se seria possível conseguir outro quarto. Por sorte, me ajudaram na hora!'
    }
  ],

  // =========================================================================
  // SEMANA 08 (B1: Present Perfect, Experiências, For & Since)
  // =========================================================================
  'en_b1_semana-06-experiencias-present-perfect.html_day_1': [
    {
      id: 'w8-d1-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I've visited Rio once. I went there last year.",
      pt: 'Eu já visitei o Rio uma vez. Fui lá no ano passado.',
      pronunciation: 'Áiv ví-zi-tid Rio uâns. Ái uént dér lést iír.'
    },
    {
      id: 'w8-d1-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "I've traveled to some nice places in Brazil. For example, I went to the beach two years ago and it was great.",
      pt: 'Já viajei para lugares legais no Brasil. Por exemplo, fui à praia há dois anos e foi ótimo.',
      pronunciation: 'Áiv tré-veld tu sâm náis plêi-sez in Bra-zêl. Fór eg-zém-pôl, ái uént tu da bítch tú iírz a-gôu énd ít uóz grêit.'
    },
    {
      id: 'w8-d1-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "I've traveled to some amazing places in Brazil. For example, I went to the Northeast two years ago and it was unforgettable. I've also watched many movies in English recently!",
      pt: 'Já viajei para lugares incríveis no Brasil. Por exemplo, fui ao Nordeste há dois anos e foi inesquecível. Também já assisti a muitos filmes em inglês recentemente!'
    }
  ],
  'en_b1_semana-06-experiencias-present-perfect.html_day_2': [
    {
      id: 'w8-d2-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I've never been abroad, but I'd love to go!",
      pt: 'Eu nunca estive no exterior, mas adoraria ir!',
      pronunciation: 'Áiv né-ver bín a-bród, bât áid lâv tu gôu!'
    },
    {
      id: 'w8-d2-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "I've never been to Europe, but I've always wanted to go. I'd love to visit London someday.",
      pt: 'Nunca estive na Europa, mas sempre quis ir. Adoraria visitar Londres algum dia.',
      pronunciation: 'Áiv né-ver bín tu Iú-rop, bât áiv ól-ueiz uân-tid tu gôu. Áid lâv tu ví-zit Lân-don sâm-dei.'
    },
    {
      id: 'w8-d2-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "I've never been abroad, but I've always wanted to visit Canada and the United States. I've never seen snow either, and I'd love to experience it someday!",
      pt: 'Nunca estive no exterior, mas sempre quis visitar o Canadá e os Estados Unidos. Também nunca vi neve, e adoraria viver essa experiência algum dia!'
    }
  ],
  'en_b1_semana-06-experiencias-present-perfect.html_day_3': [
    {
      id: 'w8-d3-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I've been studying English for two months.",
      pt: 'Estou estudando inglês há dois meses.',
      pronunciation: 'Áiv bín stâ-din Ín-glish fór tú mânths.'
    },
    {
      id: 'w8-d3-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "I've been living in my city for five years. Lately, I've been practicing English every day.",
      pt: 'Moro na minha cidade há cinco anos. Ultimamente, tenho praticado inglês todos os dias.',
      pronunciation: 'Áiv bín lí-vin in mái sí-ri fór fáiv iírz. Lêit-li, áiv bín prék-ti-sin Ín-glish é-vri dêi.'
    },
    {
      id: 'w8-d3-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "I've been working in my field for a few years, and I've been studying English consistently since last month. Lately, I've been feeling much more confident when I speak!",
      pt: 'Trabalho na minha área há alguns anos e venho estudando inglês com consistência desde o mês passado. Ultimamente, tenho me sentido muito mais confiante quando falo!'
    }
  ],
  'en_b1_semana-06-experiencias-present-perfect.html_day_4': [
    {
      id: 'w8-d4-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "This is the best movie I've ever seen!",
      pt: 'Este é o melhor filme que eu já vi na vida!',
      pronunciation: 'Dês iz da bést mú-vi áiv é-ver sín!'
    },
    {
      id: 'w8-d4-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "It's one of the best movies I've ever seen. Also, Brazilian barbecue is the best food I've ever tried.",
      pt: 'É um dos melhores filmes que já vi. Além disso, o churrasco brasileiro é a melhor comida que já provei.',
      pronunciation: 'Íts uân óv da bést mú-viz áiv é-ver sín. Ól-sou, Bra-zí-li-an bár-bi-kiu iz da bést fúd áiv é-ver tráid.'
    },
    {
      id: 'w8-d4-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "That's one of the best series I've ever watched! And the beach I visited with my family is the most beautiful place I've ever been to in my life.",
      pt: 'Essa é uma das melhores séries que já assisti! E a praia que visitei com minha família é o lugar mais bonito em que já estive na vida.'
    }
  ],
  'en_b1_semana-06-experiencias-present-perfect.html_day_5': [
    {
      id: 'w8-d5-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I've already had coffee today, but I haven't finished work yet.",
      pt: 'Já tomei café hoje, mas ainda não terminei o trabalho.',
      pronunciation: 'Áiv ól-ré-di réd có-fi tu-dêi, bât ái ré-vent fí-nisht uôrk iét.'
    },
    {
      id: 'w8-d5-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Today I've already studied English and answered my messages. However, I haven't gone to the gym yet.",
      pt: 'Hoje já estudei inglês e respondi minhas mensagens. Porém, ainda não fui à academia.',
      pronunciation: 'Tu-dêi áiv ól-ré-di stâ-did Ín-glish énd én-serd mái mé-sa-djez. Ráu-é-ver, ái ré-vent gón tu da djím iét.'
    },
    {
      id: 'w8-d5-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "So far today, I've already drunk my coffee, organized my tasks, and practiced my English pronunciation. I haven't finished all my work yet, but I'll finish it this afternoon.",
      pt: 'Até agora hoje, já tomei meu café, organizei minhas tarefas e pratiquei minha pronúncia em inglês. Ainda não terminei todo o meu trabalho, mas vou terminar esta tarde.'
    }
  ],
  'en_b1_semana-06-experiencias-present-perfect.html_day_6': [
    {
      id: 'w8-d6-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'My English has improved a lot over the last few weeks.',
      pt: 'Meu inglês melhorou muito nas últimas semanas.',
      pronunciation: 'Mái Ín-glish réz im-prúvd a lót ôu-ver da lést fiú uíks.'
    },
    {
      id: 'w8-d6-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Things have changed a lot in the last three years. I've learned new skills and my English has improved.",
      pt: 'As coisas mudaram muito nos últimos três anos. Aprendi novas habilidades e meu inglês melhorou.',
      pronunciation: 'Fínz rév tchêindjd a lót in da lést frí iírz. Áiv lâr-nd niú skílz énd mái Ín-glish réz im-prúvd.'
    },
    {
      id: 'w8-d6-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "My life has changed a lot over the last three years. I've learned a lot from my work experiences, and recently my English speaking skills have improved so much!",
      pt: 'Minha vida mudou muito nos últimos três anos. Aprendi muito com minhas experiências de trabalho e, recentemente, minhas habilidades de fala em inglês melhoraram demais!'
    }
  ],
  'en_b1_semana-06-experiencias-present-perfect.html_day_7': [
    {
      id: 'w8-d7-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I've been learning English for weeks, and so far it's been great!",
      pt: 'Venho aprendendo inglês há semanas e, até agora, tem sido ótimo!',
      pronunciation: 'Áiv bín lâr-nin Ín-glish fór uíks, énd sôu fár íts bín grêit!'
    },
    {
      id: 'w8-d7-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "I've been practicing English every day, and my pronunciation has improved. I've never lived abroad, but I want to travel soon.",
      pt: 'Tenho praticado inglês todos os dias e minha pronúncia melhorou. Nunca morei fora, mas quero viajar em breve.',
      pronunciation: 'Áiv bín prék-ti-sin Ín-glish é-vri dêi, énd mái pro-nân-si-êi-shon réz im-prúvd. Áiv né-ver lívd a-bród, bât ái uânt tu tré-vel sún.'
    },
    {
      id: 'w8-d7-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "I've been studying English consistently for several weeks now, and my speaking has improved a lot. Yesterday I practiced my pronunciation, and so far this journey has been super rewarding!",
      pt: 'Venho estudando inglês com consistência há várias semanas e minha fala melhorou muito. Ontem pratiquei minha pronúncia e, até agora, esta jornada tem sido super recompensadora!'
    }
  ],

  // =========================================================================
  // SEMANA 09 (B1: Conditionals, Conselhos e Paraphrasing)
  // =========================================================================
  'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_1': [
    {
      id: 'w9-d1-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "If I had more free time, I'd travel more.",
      pt: 'Se eu tivesse mais tempo livre, eu viajaria mais.',
      pronunciation: 'Íf ái réd mór frí táim, áid tré-vel mór.'
    },
    {
      id: 'w9-d1-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "If I had more free time, I'd travel around the world. I'd also learn how to play the guitar.",
      pt: 'Se eu tivesse mais tempo livre, viajaria pelo mundo. Eu também aprenderia a tocar violão.',
      pronunciation: 'Íf ái réd mór frí táim, áid tré-vel a-ráund da uôrld. Áid ól-sou lârn ráu tu plêi da gui-tár.'
    },
    {
      id: 'w9-d1-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "If I had more free time during the week, I'd travel more and learn another language. And if I could live anywhere in the world for a year, I'd choose a place where everyone speaks English.",
      pt: 'Se eu tivesse mais tempo livre durante a semana, viajaria mais e aprenderia outro idioma. E se eu pudesse morar em qualquer lugar do mundo por um ano, escolheria um lugar onde todos falam inglês.'
    }
  ],
  'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_2': [
    {
      id: 'w9-d2-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "If I were you, I'd practice speaking every day.",
      pt: 'Se eu fosse você, eu praticaria a fala todos os dias.',
      pronunciation: 'Íf ái uâr iú, áid prék-tis spí-kin é-vri dêi.'
    },
    {
      id: 'w9-d2-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "If I were you, I'd speak out loud every day. Whatever you do, don't give up!",
      pt: 'Se eu fosse você, falaria em voz alta todos os dias. Faça o que fizer, não desista!',
      pronunciation: 'Íf ái uâr iú, áid spík áut láud é-vri dêi. Uó-ré-ver iú dú, dônt guív âp!'
    },
    {
      id: 'w9-d2-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "If I were you, I'd practice speaking out loud every single day from day one. You should definitely focus on short phrases first. As long as you stay consistent, you'll get fluent!",
      pt: 'Se eu fosse você, praticaria falar em voz alta todos os dias desde o primeiro dia. Você definitivamente deveria focar em frases curtas primeiro. Contanto que mantenha a consistência, ficará fluente!'
    }
  ],
  'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_3': [
    {
      id: 'w9-d3-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "It's the thing you use when it rains.",
      pt: 'É a coisa que você usa quando chove (guarda-chuva).',
      pronunciation: 'Íts da fín iú iúz uén ít rêinz.'
    },
    {
      id: 'w9-d3-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "It's the thing you use when you want to listen to music. And this is the document you need to travel abroad.",
      pt: 'É a coisa que você usa quando quer ouvir música (fone). E este é o documento que você precisa para viajar ao exterior (passaporte).',
      pronunciation: 'Íts da fín iú iúz uén iú uânt tu lí-sen tu miú-zik. Énd dês iz da dó-kiu-ment iú níd tu tré-vel a-bród.'
    },
    {
      id: 'w9-d3-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "I forgot the exact word in English, but it's the machine you use in the kitchen to make juice. And the other one is a person whose job is to fix electricity in your house.",
      pt: 'Esqueci a palavra exata em inglês, mas é a máquina que você usa na cozinha para fazer suco. E a outra é uma pessoa cujo trabalho é consertar a eletricidade na sua casa.'
    }
  ],
  'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_4': [
    {
      id: 'w9-d4-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "It's the feeling you get when you miss someone.",
      pt: 'É a sensação que você tem quando sente falta de alguém (saudade).',
      pronunciation: 'Íts da fí-lin iú guét uén iú mís sâm-uân.'
    },
    {
      id: 'w9-d4-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "It's that feeling you get when you miss your family. And this is when you leave an important task for tomorrow.",
      pt: 'É aquela sensação que você tem quando sente falta da família. E isto é quando você deixa uma tarefa importante para amanhã.',
      pronunciation: 'Íts dét fí-lin iú guét uén iú mís iór fé-mi-li. Énd dês iz uén iú lív én im-pór-tant tésk fór tu-mó-rou.'
    },
    {
      id: 'w9-d4-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Let me put it another way: it's that feeling you get when you really miss a person or a place you love. Does that make sense?",
      pt: 'Deixa eu explicar de outra forma: é aquela sensação que você tem quando sente muita falta de uma pessoa ou lugar que ama. Isso faz sentido?'
    }
  ],
  'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_5': [
    {
      id: 'w9-d5-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "If everything goes well, I'll travel next year.",
      pt: 'Se tudo correr bem, vou viajar no ano que vem.',
      pronunciation: 'Íf é-vri-fín gôuz uél, áil tré-vel nékst iír.'
    },
    {
      id: 'w9-d5-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "If I have time today, I'll watch a movie. As long as I practice every day, I'll reach my goal.",
      pt: 'Se eu tiver tempo hoje, vou assistir a um filme. Contanto que eu pratique todos os dias, vou alcançar minha meta.',
      pronunciation: 'Íf ái rév táim tu-dêi, áil uótch a mú-vi. Éz lóng éz ái prék-tis é-vri dêi, áil rítch mái gôul.'
    },
    {
      id: 'w9-d5-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "If everything goes well this year, I'll advance in my career. As long as I keep practicing English every day, I'll be ready for international opportunities. Unless something comes up, I'll study tonight!",
      pt: 'Se tudo correr bem este ano, vou avançar na carreira. Contanto que continue praticando inglês todos os dias, estarei pronto para oportunidades internacionais. A menos que surja um imprevisto, estudarei hoje à noite!'
    }
  ],
  'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_6': [
    {
      id: 'w9-d6-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "If I could travel in time, I'd go to the future.",
      pt: 'Se eu pudesse viajar no tempo, eu iria para o futuro.',
      pronunciation: 'Íf ái cúd tré-vel in táim, áid gôu tu da fiú-tcher.'
    },
    {
      id: 'w9-d6-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "If I could travel in time, I'd go to the future because I love technology. What would you do?",
      pt: 'Se eu pudesse viajar no tempo, iria para o futuro porque adoro tecnologia. O que você faria?',
      pronunciation: 'Íf ái cúd tré-vel in táim, áid gôu tu da fiú-tcher bi-cóz ái lâv tek-nó-lo-dji. Uót uúd iú dú?'
    },
    {
      id: 'w9-d6-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "If I could have any superpower, I'd choose speaking every language in the world. That way, I'd be able to travel anywhere and talk to everyone!",
      pt: 'Se eu pudesse ter qualquer superpoder, escolheria falar todos os idiomas do mundo. Dessa forma, eu poderia viajar para qualquer lugar e conversar com todo mundo!'
    }
  ],
  'en_b1_semana-07-hipoteses-conselhos-e-paraphrasing.html_day_7': [
    {
      id: 'w9-d7-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "If I forget a word, I can explain it in another way.",
      pt: 'Se eu esquecer uma palavra, consigo explicá-la de outra forma.',
      pronunciation: 'Íf ái for-guét a uôrd, ái kén eks-plêin ít in a-nâ-der uêi.'
    },
    {
      id: 'w9-d7-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "If I could live anywhere, I'd live near the beach. And if I forget a word, I just explain what it means!",
      pt: 'Se eu pudesse morar em qualquer lugar, moraria perto da praia. E se eu esquecer uma palavra, apenas explico o que ela significa!',
      pronunciation: 'Íf ái cúd lív é-ni-uér, áid lív nír da bítch. Énd íf ái for-guét a uôrd, ái djâst eks-plêin uót ít mínz!'
    },
    {
      id: 'w9-d7-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "If I had more free time, I'd travel more often. Also, I learned that if I forget a specific word in English, I don't need to stop speaking—I can simply explain what it is used for!",
      pt: 'Se eu tivesse mais tempo livre, viajaria com mais frequência. Além disso, aprendi que se eu esquecer uma palavra específica em inglês, não preciso parar de falar — posso simplesmente explicar para que ela serve!'
    }
  ],

  // =========================================================================
  // SEMANA 10 (Consolidação B1: Phrasal Verbs, Argumentação e Simulação)
  // =========================================================================
  'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_1': [
    {
      id: 'w10-d1-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Never give up! Everything worked out in the end.',
      pt: 'Nunca desista! Tudo deu certo no final.',
      pronunciation: 'Né-ver guív âp! É-vri-fín uôrk-t áut in di énd.'
    },
    {
      id: 'w10-d1-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "I had a problem at work, but I figured it out. I'm really looking forward to the weekend!",
      pt: 'Tive um problema no trabalho, mas consegui resolver. Estou muito ansioso pelo fim de semana!',
      pronunciation: 'Ái réd a pró-blem ét uôrk, bât ái fí-guierd ít áut. Áim rí-li lú-kin fór-uard tu da uík-énd!'
    },
    {
      id: 'w10-d1-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "This week, I had to deal with a few unexpected tasks at work, but I figured out how to solve them quickly. Even when things get tough, I never give up. Everything worked out in the end!",
      pt: 'Esta semana, tive que lidar com algumas tarefas inesperadas no trabalho, mas descobri como resolvê-las rapidamente. Mesmo quando as coisas ficam difíceis, nunca desisto. Tudo deu certo no final!'
    }
  ],
  'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_2': [
    {
      id: 'w10-d2-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'First of all, learning English opens many doors.',
      pt: 'Primeiramente, aprender inglês abre muitas portas.',
      pronunciation: 'Fârst óv ól, lâr-nin Ín-glish ôu-penz mé-ni dórz.'
    },
    {
      id: 'w10-d2-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'First of all, communication is essential today. At the end of the day, speaking English helps your career.',
      pt: 'Primeiramente, a comunicação é essencial hoje. No fim das contas, falar inglês ajuda sua carreira.',
      pronunciation: 'Fârst óv ól, co-miú-ni-kêi-shon iz e-sén-shôl tu-dêi. Ét di énd óv da dêi, spí-kin Ín-glish rélps iór ca-rír.'
    },
    {
      id: 'w10-d2-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'There are two main reasons why learning English is so important. First of all, it connects you with people around the world. Another important point is that it brings great career opportunities.',
      pt: 'Existem duas razões principais pelas quais aprender inglês é tão importante. Primeiramente, conecta você com pessoas do mundo todo. Outro ponto importante é que traz ótimas oportunidades de carreira.'
    }
  ],
  'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_3': [
    {
      id: 'w10-d3-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'Long story short, it was a great experience!',
      pt: 'Resumindo a história, foi uma ótima experiência!',
      pronunciation: 'Lóng stó-ri shórt, ít uóz a grêit eks-pí-ri-ens!'
    },
    {
      id: 'w10-d3-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: 'That reminds me of a trip I took with my family. Long story short, we had a wonderful time together.',
      pt: 'Isso me lembra de uma viagem que fiz com minha família. Resumindo a história, passamos um tempo maravilhoso juntos.',
      pronunciation: 'Dét ri-máindz mi óv a tríp ái túk uíth mái fé-mi-li. Lóng stó-ri shórt, uí réd a uân-der-fôl táim tu-gué-der.'
    },
    {
      id: 'w10-d3-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: 'That reminds me of a time when I started a new challenge at work. At first I was nervous, but it turned out to be much easier than I thought. Long story short, I learned a lot!',
      pt: 'Isso me lembra de uma vez em que comecei um novo desafio no trabalho. No começo fiquei nervoso, mas acabou sendo muito mais fácil do que eu pensava. Resumindo a história, aprendi muito!'
    }
  ],
  'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_4': [
    {
      id: 'w10-d4-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'I work hard, and I get along well with my team.',
      pt: 'Eu trabalho duro e me dou bem com a minha equipe.',
      pronunciation: 'Ái uôrk rárd, énd ái guét a-lóng uél uíth mái tím.'
    },
    {
      id: 'w10-d4-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "I've been working in my area for years, and I get along well with my team. My goal is to keep growing.",
      pt: 'Trabalho na minha área há anos e me dou bem com minha equipe. Meu objetivo é continuar crescendo.',
      pronunciation: 'Áiv bín uôr-kin in mái é-ri-a fór iírz, énd ái guét a-lóng uél uíth mái tím. Mái gôul iz tu kíp grôu-in.'
    },
    {
      id: 'w10-d4-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "I've been working in my field for several years, and I love solving problems. Whenever a challenge comes up, I work with my team to come up with a good solution. Looking ahead, I want to work on international projects.",
      pt: 'Trabalho na minha área há vários anos e adoro resolver problemas. Sempre que surge um desafio, trabalho com minha equipe para criar uma boa solução. Olhando para frente, quero trabalhar em projetos internacionais.'
    }
  ],
  'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_5': [
    {
      id: 'w10-d5-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I watched a great movie last week. You should definitely watch it!",
      pt: 'Assisti a um ótimo filme na semana passada. Você com certeza deveria assistir!',
      pronunciation: 'Ái uótch-t a grêit mú-vi lést uík. Iú shúd dé-fi-nit-li uótch ít!'
    },
    {
      id: 'w10-d5-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Last week I watched a great movie about technology. If you like good stories, you should definitely watch it!",
      pt: 'Na semana passada assisti a um ótimo filme sobre tecnologia. Se você gosta de boas histórias, com certeza deveria assistir!',
      pronunciation: 'Lést uík ái uótch-t a grêit mú-vi a-báut tek-nó-lo-dji. Íf iú láik gúd stó-riz, iú shúd dé-fi-nit-li uótch ít!'
    },
    {
      id: 'w10-d5-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Recently, I watched a very interesting documentary. First of all, the story is inspiring. Another important point is that you learn a lot. If you're into technology, you should definitely check it out!",
      pt: 'Recentemente, assisti a um documentário muito interessante. Primeiramente, a história é inspiradora. Outro ponto importante é que você aprende muito. Se você curte tecnologia, com certeza deveria conferir!'
    }
  ],
  'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_6': [
    {
      id: 'w10-d6-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: "I'm really proud of my progress in English!",
      pt: 'Estou muito orgulhoso do meu progresso no inglês!',
      pronunciation: 'Áim rí-li práud óv mái pró-gres in Ín-glish!'
    },
    {
      id: 'w10-d6-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "Compared to Week One, my English has improved a lot. I'm really proud of how far I've come!",
      pt: 'Comparado à Semana 1, meu inglês melhorou muito. Estou muito orgulhoso de quão longe cheguei!',
      pronunciation: 'Com-pérd tu Uík Uân, mái Ín-glish réz im-prúvd a lót. Áim rí-li práud óv ráu fár áiv câm!'
    },
    {
      id: 'w10-d6-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "Compared to when I started, my English has improved so much. At first I was shy, but now I can speak about the past, present, and future. I'm really proud of how far I've come!",
      pt: 'Comparado a quando comecei, meu inglês melhorou demais. No começo eu tinha vergonha, mas agora consigo falar sobre o passado, presente e futuro. Estou muito orgulhoso de quão longe cheguei!'
    }
  ],
  'en_b1_semana-08-fluencia-b1-debates-e-simulacao.html_day_7': [
    {
      id: 'w10-d7-m1',
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: 'I practice every day, and now I can speak English with confidence!',
      pt: 'Eu pratico todos os dias e agora consigo falar inglês com confiança!',
      pronunciation: 'Ái prék-tis é-vri dêi, énd náu ái kén spík Ín-glish uíth cón-fi-dens!'
    },
    {
      id: 'w10-d7-m2',
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: "At the end of the day, what really matters is consistency. I'm proud of my English and I'll keep practicing!",
      pt: 'No fim das contas, o que realmente importa é a consistência. Tenho orgulho do meu inglês e vou continuar praticando!',
      pronunciation: 'Ét di énd óv da dêi, uót rí-li mé-rerz iz con-sís-ten-si. Áim práud óv mái Ín-glish énd áil kíp prék-ti-sin!'
    },
    {
      id: 'w10-d7-m3',
      label: '🏆 Completo (Desafio)',
      level: 'advanced',
      en: "At the end of the day, what really matters is consistency. Over these ten weeks, I've learned how to connect ideas, tell stories, and express my opinions in English. I'm really proud of how far I've come!",
      pt: 'No fim das contas, o que realmente importa é a consistência. Ao longo destas dez semanas, aprendi a conectar ideias, contar histórias e expressar minhas opiniões em inglês. Estou muito orgulhoso de quão longe cheguei!'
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
  const sample1 = weekChunks.slice(0, 1);
  const sample2 = weekChunks.slice(0, 2);
  const sample3 = weekChunks.slice(0, 3);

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
      label: '🌱 Iniciante (Frase Curta)',
      level: 'beginner',
      en: sample1.map((c) => cleanChunk(c.en)).join(' '),
      pt: sample1.map((c) => c.pt.replace(/\.\.\./g, '')).join(' ')
    });
  }

  if (sample2.length > 0) {
    models.push({
      id: `${storageKey}-auto-2`,
      label: '🚀 Prático (2 Frases)',
      level: 'intermediate',
      en: sample2.map((c) => cleanChunk(c.en)).join(' '),
      pt: sample2.map((c) => c.pt.replace(/\.\.\./g, '')).join(' ')
    });
  }

  if (sample3.length > 0) {
    models.push({
      id: `${storageKey}-auto-3`,
      label: `🏆 Completo (${challengeTitle.split(':')[0]})`,
      level: 'advanced',
      en: sample3.map((c) => cleanChunk(c.en)).join(' '),
      pt: sample3.map((c) => c.pt.replace(/\.\.\./g, '')).join(' ')
    });
  }

  return models;
}
