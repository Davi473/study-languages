export type ActivityType =
  | 'word-order'
  | 'cloze'
  | 'contractions'
  | 'sentence-builder'
  | 'true-false'
  | 'speaking-drill';

export interface BaseActivity {
  id: string;
  title: string;
  instruction: string;
  type: ActivityType;
  tip?: string;
}

export interface WordOrderItem {
  id: string;
  shuffledWords: string[];
  correctSentence: string;
  pt: string;
  example?: boolean;
}

export interface WordOrderActivity extends BaseActivity {
  type: 'word-order';
  items: WordOrderItem[];
}

export interface ClozeItem {
  id: string;
  prefix: string;
  gapAnswer: string;
  options?: string[]; // Opções de múltipla escolha ou sugestões
  suffix: string;
  pt: string;
  hint?: string;
}

export interface ClozeActivity extends BaseActivity {
  type: 'cloze';
  items: ClozeItem[];
}

export interface ContractionItem {
  id: string;
  fullForm: string;
  contractedAnswers: string[]; // Pode aceitar mais de uma forma válida (ex: "She's not" ou "She isn't")
  pt: string;
  placeholder?: string;
}

export interface ContractionActivity extends BaseActivity {
  type: 'contractions';
  items: ContractionItem[];
}

export interface SentenceBuilderColumn {
  title?: string;
  options: string[];
}

export interface SentenceBuilderActivity extends BaseActivity {
  type: 'sentence-builder';
  columns: SentenceBuilderColumn[];
  sampleSentence: string;
  samplePt: string;
  possibleCombinationsCount: number;
}

export interface TrueFalseStatement {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface TrueFalseActivity extends BaseActivity {
  type: 'true-false';
  textTitle: string;
  textSubtitle?: string;
  authorBadge?: string;
  readingPassage: string;
  statements: TrueFalseStatement[];
}

export interface SpeakingDrillItem {
  id: string;
  speaker?: string;
  en: string;
  pt: string;
  phoneticTip?: string;
}

export interface SpeakingDrillActivity extends BaseActivity {
  type: 'speaking-drill';
  items: SpeakingDrillItem[];
}

export type PracticeActivity =
  | WordOrderActivity
  | ClozeActivity
  | ContractionActivity
  | SentenceBuilderActivity
  | TrueFalseActivity
  | SpeakingDrillActivity;

export interface PracticeUnit {
  id: string;
  unitNumber: number;
  title: string;
  subtitle: string;
  topic: string;
  badge: string;
  newLanguage: string;
  vocabulary: string;
  newSkill: string;
  description: string;
  activities: PracticeActivity[];
}

export const PRACTICE_A0_UNITS: PracticeUnit[] = [
  // =========================================================================
  // UNIDADE 01: INTRODUCING YOURSELF
  // =========================================================================
  {
    id: 'unit_01',
    unitNumber: 1,
    title: 'Introducing Yourself',
    subtitle: 'Apresentando-se, Cumprimentos e Verbo "To Be"',
    topic: 'Identidade e Cumprimentos',
    badge: 'Unidade 01 • DK Practice Book',
    newLanguage: 'Usando "to be" com nomes e saudações',
    vocabulary: 'Nomes, saudações (Hello, Hi) e letras do alfabeto',
    newSkill: 'Dizer seu nome, soletrar e cumprimentar com naturalidade',
    description:
      'Você pode cumprimentar pessoas dizendo "Hello!" ou "Hi!" e se apresentar usando "I am" ou sua contração "I\'m". Aprenda também a usar "My name is" e "My name\'s".',
    activities: [
      {
        id: 'u1_act_1',
        title: '1.1 Reescreva Cada Frase na Forma Contraída',
        instruction: 'Substitua "I am" por "I\'m" e "My name is" por "My name\'s".',
        type: 'contractions',
        tip: 'No inglês falado do dia a dia, 90% das apresentações usam as formas contraídas I\'m e My name\'s!',
        items: [
          {
            id: 'u1_c1',
            fullForm: 'I am Natalie.',
            contractedAnswers: ["I'm Natalie.", "I'm Natalie"],
            pt: 'Eu sou a Natalie.'
          },
          {
            id: 'u1_c2',
            fullForm: 'My name is Sue.',
            contractedAnswers: ["My name's Sue.", "My name's Sue"],
            pt: 'Meu nome é Sue.'
          },
          {
            id: 'u1_c3',
            fullForm: 'I am Ryan.',
            contractedAnswers: ["I'm Ryan.", "I'm Ryan"],
            pt: 'Eu sou o Ryan.'
          },
          {
            id: 'u1_c4',
            fullForm: 'My name is Mia.',
            contractedAnswers: ["My name's Mia.", "My name's Mia"],
            pt: 'Meu nome é Mia.'
          },
          {
            id: 'u1_c5',
            fullForm: 'My name is Amelia.',
            contractedAnswers: ["My name's Amelia.", "My name's Amelia"],
            pt: 'Meu nome é Amelia.'
          }
        ]
      },
      {
        id: 'u1_act_2',
        title: '1.2 Quadro Interativo de Construção de Frases (12 Saudações)',
        instruction: 'Clique nas opções de cada coluna para montar e escutar até 12 cumprimentos completos!',
        type: 'sentence-builder',
        tip: 'Combine a saudação inicial, o pronome, o verbo correto e o nome final.',
        columns: [
          { title: 'Cumprimento', options: ['Hi!', 'Hello!'] },
          { title: 'Sujeito', options: ['I', 'My name'] },
          { title: 'Verbo', options: ['am', 'is'] },
          { title: 'Nome', options: ['Charlotte.', 'Carla.', 'Fatima.'] }
        ],
        sampleSentence: 'Hi! I am Charlotte.',
        samplePt: 'Oi! Eu sou a Charlotte.',
        possibleCombinationsCount: 12
      },
      {
        id: 'u1_act_3',
        title: '1.3 Prática Oral de Pronúncia e Escuta',
        instruction: 'Ouça o áudio nativo e repita gravando sua voz para comparar a fluência.',
        type: 'speaking-drill',
        items: [
          {
            id: 'u1_s1',
            speaker: 'Peter',
            en: "Hi! Nice to meet you. I'm Peter.",
            pt: 'Oi! Prazer em conhecer você. Eu sou o Peter.',
            phoneticTip: 'Nais tu mit iu. Aim Pi-ter.'
          },
          {
            id: 'u1_s2',
            speaker: 'Rachel',
            en: "Hello! My name's Rachel, and I'm from Brazil.",
            pt: 'Olá! Meu nome é Rachel e sou do Brasil.',
            phoneticTip: 'Re-lou! Mai neimz Rei-tchel, end aim from Bra-zêl.'
          },
          {
            id: 'u1_s3',
            speaker: 'Simone',
            en: "Good morning! I am Simone. How are you today?",
            pt: 'Bom dia! Eu sou a Simone. Como você está hoje?',
            phoneticTip: 'Gud mor-nin! Ai em Si-mo-ni. Rau ar iu tu-dei?'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIDADE 02: TALKING ABOUT YOURSELF
  // =========================================================================
  {
    id: 'unit_02',
    unitNumber: 2,
    title: 'Talking About Yourself',
    subtitle: 'Idades, Números, Países e Nacionalidades com "To Be"',
    topic: 'Idade e Origem',
    badge: 'Unidade 02 • DK Practice Book',
    newLanguage: '"To be" com idades e nacionalidades',
    vocabulary: 'Números por extenso (20 a 90) e nomes de países/nacionalidades',
    newSkill: 'Dizer a sua idade correta e de onde você e outras pessoas vêm',
    description:
      'Em inglês usamos SEMPRE o verbo "to be" para dizer a idade ("I am 30 years old"), e NUNCA "I have". Pratique também nacionalidades e países.',
    activities: [
      {
        id: 'u2_act_1',
        title: '2.1 Preencha as Lacunas com a Forma Correta de "To Be"',
        instruction: 'Complete cada frase com "am", "is" ou "are".',
        type: 'cloze',
        tip: 'Lembre-se: I am, He/She/It is, We/You/They are.',
        items: [
          {
            id: 'u2_c1',
            prefix: 'Abe',
            gapAnswer: 'is',
            options: ['am', 'is', 'are'],
            suffix: '72 years old. She is Japanese.',
            pt: 'Abe tem 72 anos de idade. Ela é japonesa.'
          },
          {
            id: 'u2_c2',
            prefix: 'Mia and Leo',
            gapAnswer: 'are',
            options: ['am', 'is', 'are'],
            suffix: '12 years old. They are from Italy.',
            pt: 'Mia e Leo têm 12 anos. Eles são da Itália.'
          },
          {
            id: 'u2_c3',
            prefix: 'Chantal',
            gapAnswer: 'is',
            options: ['am', 'is', 'are'],
            suffix: '66 years old. She is French.',
            pt: 'Chantal tem 66 anos de idade. Ela é francesa.'
          },
          {
            id: 'u2_c4',
            prefix: 'Amir and Aamna',
            gapAnswer: 'are',
            options: ['am', 'is', 'are'],
            suffix: '90 years old. They are from Pakistan.',
            pt: 'Amir e Aamna têm 90 anos. Eles são do Paquistão.'
          },
          {
            id: 'u2_c5',
            prefix: 'I',
            gapAnswer: 'am',
            options: ['am', 'is', 'are'],
            suffix: '24 years old. I am Irish.',
            pt: 'Eu tenho 24 anos de idade. Eu sou irlandês(a).'
          },
          {
            id: 'u2_c6',
            prefix: 'Max',
            gapAnswer: 'is',
            options: ['am', 'is', 'are'],
            suffix: '47 years old. He is German.',
            pt: 'Max tem 47 anos de idade. Ele é alemão.'
          },
          {
            id: 'u2_c7',
            prefix: 'We',
            gapAnswer: 'are',
            options: ['am', 'is', 'are'],
            suffix: '38 years old. We are from New Zealand.',
            pt: 'Nós temos 38 anos de idade. Nós somos da Nova Zelândia.'
          }
        ]
      },
      {
        id: 'u2_act_2',
        title: '2.2 Escreva os Números por Extenso',
        instruction: 'Escreva a frase substituindo os algarismos pelo número por extenso em inglês.',
        type: 'contractions',
        tip: 'Exemplo: "Pamela is 42 years old." -> "Pamela is forty-two years old."',
        items: [
          {
            id: 'u2_n1',
            fullForm: 'Chloe is 31 years old.',
            contractedAnswers: ['Chloe is thirty-one years old.', 'Chloe is thirty-one years old'],
            pt: 'Chloe tem 31 anos de idade.',
            placeholder: 'Chloe is thirty-one years old.'
          },
          {
            id: 'u2_n2',
            fullForm: 'Heidi is 52 years old.',
            contractedAnswers: ['Heidi is fifty-two years old.', 'Heidi is fifty-two years old'],
            pt: 'Heidi tem 52 anos de idade.',
            placeholder: 'Heidi is fifty-two years old.'
          },
          {
            id: 'u2_n3',
            fullForm: 'Zach is 16 years old.',
            contractedAnswers: ['Zach is sixteen years old.', 'Zach is sixteen years old'],
            pt: 'Zach tem 16 anos de idade.',
            placeholder: 'Zach is sixteen years old.'
          },
          {
            id: 'u2_n4',
            fullForm: 'Claire is 21 years old.',
            contractedAnswers: ['Claire is twenty-one years old.', 'Claire is twenty-one years old'],
            pt: 'Claire tem 21 anos de idade.',
            placeholder: 'Claire is twenty-one years old.'
          }
        ]
      },
      {
        id: 'u2_act_3',
        title: '2.3 Quadro Interativo de Idades (9 Combinações)',
        instruction: 'Construa frases corretas de idade no quadro e ouça a pronúncia em voz alta.',
        type: 'sentence-builder',
        columns: [
          { title: 'Sujeito', options: ['I', 'Dan', 'You'] },
          { title: 'Verbo', options: ['am', 'is', 'are'] },
          { title: 'Idade', options: ['twenty-three', 'thirty-two', 'sixty-eight'] },
          { title: 'Complemento', options: ['years old.'] }
        ],
        sampleSentence: 'I am twenty-three years old.',
        samplePt: 'Eu tenho vinte e três anos de idade.',
        possibleCombinationsCount: 9
      }
    ]
  },

  // =========================================================================
  // UNIDADE 03: THINGS YOU HAVE & FAMILY
  // =========================================================================
  {
    id: 'unit_03',
    unitNumber: 3,
    title: 'Things You Have & Family',
    subtitle: 'Adjetivos Possessivos, Animais e "This" vs "That"',
    topic: 'Posse e Objetos Específicos',
    badge: 'Unidade 03 • DK Practice Book',
    newLanguage: 'Possessive adjectives (my, your, his, her, its, our, their); "this" e "that"',
    vocabulary: 'Animais domésticos (dog, cat, rabbit, parrot) e membros da família',
    newSkill: 'Indicar a quem pertencem objetos e animais de estimação',
    description:
      'Use "this" para algo perto de você e "that" para algo afastado. Use adjetivos possessivos (my, your, his, her, our, their) para indicar o dono.',
    activities: [
      {
        id: 'u3_act_1',
        title: '3.1 Reordene as Palavras na Ordem Correta',
        instruction: 'Clique nas palavras para organizar e formar a frase em inglês.',
        type: 'word-order',
        tip: 'Estrutura: [This/That] + [is] + [possessivo] + [substantivo] + [complemento].',
        items: [
          {
            id: 'u3_w1',
            shuffledWords: ['is', 'monkey.', 'This', 'his'],
            correctSentence: 'This is his monkey.',
            pt: 'Este é o macaco dele.'
          },
          {
            id: 'u3_w2',
            shuffledWords: ['called', 'fish', 'is', 'Their', 'Bob.'],
            correctSentence: 'Their fish is called Bob.',
            pt: 'O peixe deles se chama Bob.'
          },
          {
            id: 'u3_w3',
            shuffledWords: ['their', 'is', 'This', 'cow.'],
            correctSentence: 'This is their cow.',
            pt: 'Esta é a vaca deles.'
          },
          {
            id: 'u3_w4',
            shuffledWords: ['is', 'His', 'called', 'Harold.', 'snake'],
            correctSentence: 'His snake is called Harold.',
            pt: 'A cobra dele se chama Harold.'
          },
          {
            id: 'u3_w5',
            shuffledWords: ['years', 'cat', 'old.', '12', 'is', 'Her'],
            correctSentence: 'Her cat is 12 years old.',
            pt: 'O gato dela tem 12 anos.'
          }
        ]
      },
      {
        id: 'u3_act_2',
        title: '3.2 Complete com "This" ou "That"',
        instruction: 'Selecione "This" (este/esta aqui perto) ou "That" (aquele/aquela lá longe).',
        type: 'cloze',
        items: [
          {
            id: 'u3_t1',
            prefix: '',
            gapAnswer: 'That',
            options: ['This', 'That'],
            suffix: 'is your parrot (longe).',
            pt: 'Aquele é o seu papagaio.'
          },
          {
            id: 'u3_t2',
            prefix: '',
            gapAnswer: 'This',
            options: ['This', 'That'],
            suffix: 'is her rabbit (perto).',
            pt: 'Este é o coelho dela.'
          },
          {
            id: 'u3_t3',
            prefix: '',
            gapAnswer: 'This',
            options: ['This', 'That'],
            suffix: 'is its ball (perto do cãozinho).',
            pt: 'Esta é a bola dele (do cão).'
          },
          {
            id: 'u3_t4',
            prefix: '',
            gapAnswer: 'That',
            options: ['This', 'That'],
            suffix: 'is our dog (no outro lado do quintal).',
            pt: 'Aquele é o nosso cachorro.'
          },
          {
            id: 'u3_t5',
            prefix: '',
            gapAnswer: 'This',
            options: ['This', 'That'],
            suffix: 'is his snake (aqui na mão).',
            pt: 'Esta é a cobra dele.'
          }
        ]
      },
      {
        id: 'u3_act_3',
        title: '3.3 Quadro de Combinações de Pertences',
        instruction: 'Construa 12 frases de posse combinando os determiners, possessivos e animais.',
        type: 'sentence-builder',
        columns: [
          { title: 'Apontamento', options: ['This', 'That'] },
          { title: 'Verbo', options: ['is'] },
          { title: 'Dono', options: ['her', 'their', 'my'] },
          { title: 'Animal', options: ['cat.', 'parrot.'] }
        ],
        sampleSentence: 'This is her cat.',
        samplePt: 'Este é o gato dela.',
        possibleCombinationsCount: 12
      }
    ]
  },

  // =========================================================================
  // UNIDADE 04: USING APOSTROPHES & BELONGING
  // =========================================================================
  {
    id: 'unit_04',
    unitNumber: 4,
    title: 'Using Apostrophes & Belonging',
    subtitle: 'Apóstrofo Possessivo (\'s), Objetos do Dia a Dia e "These/Those"',
    topic: 'Posse com Apóstrofo e Plurais',
    badge: 'Unidade 04 • DK Practice Book',
    newLanguage: 'Apóstrofo possessivo (\'s); "these" e "those"',
    vocabulary: 'Objetos cotidianos (bag, keys, phone, watch, car, book)',
    newSkill: 'Indicar posse com o nome da pessoa ("David\'s car") e usar plurais demonstrativos',
    description:
      'Em inglês usamos o apóstrofo + s (\'s) após o nome do dono para mostrar que algo pertence a ele. Para o plural de this/that usamos these/those.',
    activities: [
      {
        id: 'u4_act_1',
        title: '4.1 Reescreva Usando o Apóstrofo Possessivo (\'s)',
        instruction: 'Transforme frases do tipo "The X of Y" para o formato natural com \'s.',
        type: 'contractions',
        tip: 'Exemplo: "The bag belonging to Sarah" -> "Sarah\'s bag"',
        items: [
          {
            id: 'u4_a1',
            fullForm: 'The bag belonging to Sarah',
            contractedAnswers: ["Sarah's bag.", "Sarah's bag"],
            pt: 'A bolsa da Sarah.',
            placeholder: "Sarah's bag"
          },
          {
            id: 'u4_a2',
            fullForm: 'The cat belonging to David',
            contractedAnswers: ["David's cat.", "David's cat"],
            pt: 'O gato do David.',
            placeholder: "David's cat"
          },
          {
            id: 'u4_a3',
            fullForm: 'The car belonging to my brother',
            contractedAnswers: ["My brother's car.", "My brother's car"],
            pt: 'O carro do meu irmão.',
            placeholder: "My brother's car"
          },
          {
            id: 'u4_a4',
            fullForm: 'The house belonging to Emma',
            contractedAnswers: ["Emma's house.", "Emma's house"],
            pt: 'A casa da Emma.',
            placeholder: "Emma's house"
          }
        ]
      },
      {
        id: 'u4_act_2',
        title: '4.2 Escolha "These" (estes/estas) ou "Those" (aqueles/aquelas)',
        instruction: 'Complete a frase no plural de acordo com a distância.',
        type: 'cloze',
        items: [
          {
            id: 'u4_d1',
            prefix: '',
            gapAnswer: 'These',
            options: ['These', 'Those'],
            suffix: 'are my keys here in my pocket.',
            pt: 'Estas são as minhas chaves aqui no bolso.'
          },
          {
            id: 'u4_d2',
            prefix: '',
            gapAnswer: 'Those',
            options: ['These', 'Those'],
            suffix: 'are his books over there on the shelf.',
            pt: 'Aqueles são os livros dele lá na estante.'
          },
          {
            id: 'u4_d3',
            prefix: '',
            gapAnswer: 'These',
            options: ['These', 'Those'],
            suffix: 'are our passports on the table.',
            pt: 'Estes são os nossos passaportes na mesa.'
          },
          {
            id: 'u4_d4',
            prefix: '',
            gapAnswer: 'Those',
            options: ['These', 'Those'],
            suffix: 'are their cars parked across the street.',
            pt: 'Aqueles são os carros deles estacionados do outro lado da rua.'
          }
        ]
      },
      {
        id: 'u4_act_3',
        title: '4.3 Quadro Demonstrativo no Plural (These / Those)',
        instruction: 'Crie frases no plural apontando objetos do dia a dia.',
        type: 'sentence-builder',
        columns: [
          { title: 'Demonstrativo', options: ['These', 'Those'] },
          { title: 'Verbo', options: ['are'] },
          { title: 'Possessivo', options: ['my', 'your', 'our'] },
          { title: 'Objetos Plurais', options: ['sunglasses.', 'headphones.', 'books.'] }
        ],
        sampleSentence: 'These are my headphones.',
        samplePt: 'Estes são os meus fones de ouvido.',
        possibleCombinationsCount: 12
      }
    ]
  },

  // =========================================================================
  // UNIDADE 05: JOBS & WORKPLACES
  // =========================================================================
  {
    id: 'unit_05',
    unitNumber: 5,
    title: 'Talking About Your Job',
    subtitle: 'Profissões, Artigos "A" / "An" e Locais de Trabalho',
    topic: 'Carreira e Trabalho',
    badge: 'Unidade 05 • DK Practice Book',
    newLanguage: 'Usar "I am a/an" para profissões e preposições de local de trabalho',
    vocabulary: 'Profissões (teacher, doctor, engineer, chef, nurse, artist) e locais',
    newSkill: 'Dizer a sua profissão e descrever onde você trabalha',
    description:
      'Em inglês, NUNCA dizemos "I am doctor". O artigo "a" (antes de som de consoante) ou "an" (antes de som de vogal) é OBRIGATÓRIO: "I am a doctor", "He is an engineer".',
    activities: [
      {
        id: 'u5_act_1',
        title: '5.1 Complete com o Artigo Indefinido Correto ("a" ou "an")',
        instruction: 'Use "a" antes de som de consoante e "an" antes de som de vogal.',
        type: 'cloze',
        tip: 'Dica: an engineer, an architect, an artist; a doctor, a teacher, a nurse, a chef.',
        items: [
          {
            id: 'u5_j1',
            prefix: 'She is',
            gapAnswer: 'a',
            options: ['a', 'an'],
            suffix: 'nurse at the city hospital.',
            pt: 'Ela é enfermeira no hospital da cidade.'
          },
          {
            id: 'u5_j2',
            prefix: 'He is',
            gapAnswer: 'an',
            options: ['a', 'an'],
            suffix: 'architect. He designs modern houses.',
            pt: 'Ele é arquiteto. Ele projeta casas modernas.'
          },
          {
            id: 'u5_j3',
            prefix: 'I am',
            gapAnswer: 'a',
            options: ['a', 'an'],
            suffix: 'teacher in a public school.',
            pt: 'Eu sou professor(a) em uma escola pública.'
          },
          {
            id: 'u5_j4',
            prefix: 'Lucas is',
            gapAnswer: 'an',
            options: ['a', 'an'],
            suffix: 'engineer at a tech company.',
            pt: 'Lucas é engenheiro em uma empresa de tecnologia.'
          },
          {
            id: 'u5_j5',
            prefix: 'Maria is',
            gapAnswer: 'a',
            options: ['a', 'an'],
            suffix: 'chef in an Italian restaurant.',
            pt: 'Maria é chef em um restaurante italiano.'
          }
        ]
      },
      {
        id: 'u5_act_2',
        title: '5.2 Reordene as Palavras sobre Profissão e Local',
        instruction: 'Coloque as palavras na ordem correta para descrever onde as pessoas trabalham.',
        type: 'word-order',
        items: [
          {
            id: 'u5_w1',
            shuffledWords: ['works', 'hospital.', 'She', 'a', 'in'],
            correctSentence: 'She works in a hospital.',
            pt: 'Ela trabalha em um hospital.'
          },
          {
            id: 'u5_w2',
            shuffledWords: ['chef', 'He', 'is', 'a', 'restaurant.', 'at', 'a'],
            correctSentence: 'He is a chef at a restaurant.',
            pt: 'Ele é chef em um restaurante.'
          },
          {
            id: 'u5_w3',
            shuffledWords: ['an', 'I', 'office.', 'in', 'am', 'accountant', 'an'],
            correctSentence: 'I am an accountant in an office.',
            pt: 'Eu sou contador em um escritório.'
          }
        ]
      },
      {
        id: 'u5_act_3',
        title: '5.3 Treino de Fala e Apresentação Profissional',
        instruction: 'Fale em voz alta e grave sua resposta para a clássica pergunta de entrevista.',
        type: 'speaking-drill',
        items: [
          {
            id: 'u5_s1',
            speaker: 'Pergunta',
            en: 'What do you do for a living?',
            pt: 'O que você faz da vida? (Qual a sua profissão?)'
          },
          {
            id: 'u5_s2',
            speaker: 'Resposta A',
            en: 'I am a software developer, and I work from home.',
            pt: 'Eu sou desenvolvedor de software e trabalho de casa.'
          },
          {
            id: 'u5_s3',
            speaker: 'Resposta B',
            en: 'I work in sales, and I really enjoy meeting new clients.',
            pt: 'Eu trabalho com vendas e gosto muito de conhecer novos clientes.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIDADE 06: TELLING THE TIME & ROUTINES
  // =========================================================================
  {
    id: 'unit_06',
    unitNumber: 6,
    title: 'Telling the Time & Routines',
    subtitle: 'Horas, Períodos do Dia e Rotina Básica (Present Simple)',
    topic: 'Horários e Hábitos Diários',
    badge: 'Unidade 06 • DK Practice Book',
    newLanguage: 'Dizer as horas (o\'clock, half past, quarter past/to) e rotinas no Present Simple',
    vocabulary: 'Horas, partes do dia (morning, afternoon, night) e verbos de rotina',
    newSkill: 'Dizer que horas são e contar a que horas suas atividades acontecem',
    description:
      'Aprenda a falar as horas com naturalidade e a usar verbos no presente simples (I wake up, He wakes up). Note a regra do -s para He/She/It!',
    activities: [
      {
        id: 'u6_act_1',
        title: '6.1 Complete as Frases com o Verbo na Forma Correta',
        instruction: 'Preste atenção se o sujeito é singular (He/She) ou plural/primeira pessoa (I/They).',
        type: 'cloze',
        tip: 'I wake up, but He wakes up! We finish, but She finishes!',
        items: [
          {
            id: 'u6_r1',
            prefix: 'I',
            gapAnswer: 'wake up',
            options: ['wake up', 'wakes up'],
            suffix: 'at 7:00 AM every single morning.',
            pt: 'Eu acordo às 7h da manhã todas as manhãs.'
          },
          {
            id: 'u6_r2',
            prefix: 'My brother',
            gapAnswer: 'wakes up',
            options: ['wake up', 'wakes up'],
            suffix: 'at 8:30 AM on weekdays.',
            pt: 'Meu irmão acorda às 8h30 nos dias de semana.'
          },
          {
            id: 'u6_r3',
            prefix: 'We',
            gapAnswer: 'eat',
            options: ['eat', 'eats'],
            suffix: 'lunch together at 1:00 PM.',
            pt: 'Nós almoçamos juntos às 13h.'
          },
          {
            id: 'u6_r4',
            prefix: 'She',
            gapAnswer: 'finishes',
            options: ['finish', 'finishes'],
            suffix: 'work at 6:00 PM.',
            pt: 'Ela termina o trabalho às 18h.'
          }
        ]
      },
      {
        id: 'u6_act_2',
        title: '6.2 Reordene as Palavras sobre Horários',
        instruction: 'Organize as palavras para dizer as horas e horários de compromissos.',
        type: 'word-order',
        items: [
          {
            id: 'u6_w1',
            shuffledWords: ["o'clock.", 'is', 'It', 'eight'],
            correctSentence: "It is eight o'clock.",
            pt: 'São oito horas em ponto.'
          },
          {
            id: 'u6_w2',
            shuffledWords: ['half', 'It', 'seven.', 'past', 'is'],
            correctSentence: 'It is half past seven.',
            pt: 'São sete e meia (7:30).'
          },
          {
            id: 'u6_w3',
            shuffledWords: ['starts', 'meeting', 'nine.', 'The', 'at'],
            correctSentence: 'The meeting starts at nine.',
            pt: 'A reunião começa às nove.'
          }
        ]
      },
      {
        id: 'u6_act_3',
        title: '6.3 Quadro de Rotina Diária',
        instruction: 'Combine os sujeitos, verbos de rotina e horários para montar sua frase.',
        type: 'sentence-builder',
        columns: [
          { title: 'Pessoa', options: ['I', 'She', 'They'] },
          { title: 'Ação', options: ['start', 'starts'] },
          { title: 'Atividade', options: ['work at', 'school at'] },
          { title: 'Horário', options: ['8:00 AM.', '9:00 AM.'] }
        ],
        sampleSentence: 'I start work at 8:00 AM.',
        samplePt: 'Eu começo a trabalhar às 8h da manhã.',
        possibleCombinationsCount: 8
      }
    ]
  },

  // =========================================================================
  // UNIDADE 07: NEGATIVES WITH "TO BE"
  // =========================================================================
  {
    id: 'unit_07',
    unitNumber: 7,
    title: 'Negatives with "To Be"',
    subtitle: 'Negações com Not, Isn\'t, Aren\'t e Leitura do Blog da Mia',
    topic: 'Frases Negativas com To Be',
    badge: 'Unidade 07 • DK Practice Book (Pág. 46-47)',
    newLanguage: 'Negativas com "to be" (not, -n\'t)',
    vocabulary: 'Advérbio "not" e profissões / objetos em negação',
    newSkill: 'Dizer com segurança o que as coisas e pessoas NÃO são',
    description:
      'Para fazer frases negativas com "to be", basta adicionar "not" logo após o verbo: "She is not" -> "She\'s not" ou "She isn\'t". Veja exemplos idênticos aos das páginas 46 e 47 do Practice Book!',
    activities: [
      {
        id: 'u7_act_1',
        title: '7.1 Reordene as Frases Negativas (Exercício Original DK Pág. 46)',
        instruction: 'Clique nas palavras para ordenar cada frase negativa exatamente como no livro.',
        type: 'word-order',
        tip: 'Exemplo do livro: o\'clock / 5 / not / is / It -> "It is not 5 o\'clock."',
        items: [
          {
            id: 'u7_w1',
            shuffledWords: ["o'clock.", '5', 'not', 'is', 'It'],
            correctSentence: "It is not 5 o'clock.",
            pt: 'Não são 5 horas.'
          },
          {
            id: 'u7_w2',
            shuffledWords: ['teacher.', 'Paula', 'not', 'is', 'a'],
            correctSentence: 'Paula is not a teacher.',
            pt: 'A Paula não é professora.'
          },
          {
            id: 'u7_w3',
            shuffledWords: ['are', 'not', 'England.', 'We', 'from'],
            correctSentence: 'We are not from England.',
            pt: 'Nós não somos da Inglaterra.'
          },
          {
            id: 'u7_w4',
            shuffledWords: ['my', 'This', 'phone.', 'not', 'is'],
            correctSentence: 'This is not my phone.',
            pt: 'Este não é o meu celular.'
          },
          {
            id: 'u7_w5',
            shuffledWords: ['years', 'Kirsty', 'not', 'old.', '18', 'is'],
            correctSentence: 'Kirsty is not 18 years old.',
            pt: 'Kirsty não tem 18 anos.'
          },
          {
            id: 'u7_w6',
            shuffledWords: ['is', 'not', 'Frank', 'my', 'father.'],
            correctSentence: 'Frank is not my father.',
            pt: 'O Frank não é o meu pai.'
          },
          {
            id: 'u7_w7',
            shuffledWords: ['not', 'They', 'are', 'engineers.'],
            correctSentence: 'They are not engineers.',
            pt: 'Eles não são engenheiros.'
          }
        ]
      },
      {
        id: 'u7_act_2',
        title: '7.2 As 3 Formas de Negar: Completa e Duas Contrações',
        instruction: 'Escreva a contração correspondente com \'s not ou isn\'t.',
        type: 'contractions',
        tip: 'She is not a nurse -> Forma 1: She\'s not a nurse. Forma 2: She isn\'t a nurse.',
        items: [
          {
            id: 'u7_c1',
            fullForm: 'Fredo is not a chef.',
            contractedAnswers: ["Fredo's not a chef.", "Fredo isn't a chef.", "Fredo's not a chef", "Fredo isn't a chef"],
            pt: 'Fredo não é chef de cozinha.',
            placeholder: "Fredo's not a chef."
          },
          {
            id: 'u7_c2',
            fullForm: 'Susie is not my cat.',
            contractedAnswers: ["Susie's not my cat.", "Susie isn't my cat.", "Susie's not my cat", "Susie isn't my cat"],
            pt: 'A Susie não é a minha gata.',
            placeholder: "Susie's not my cat."
          },
          {
            id: 'u7_c3',
            fullForm: 'They are not at the theater.',
            contractedAnswers: ["They're not at the theater.", "They aren't at the theater.", "They're not at the theater", "They aren't at the theater"],
            pt: 'Eles não estão no teatro.',
            placeholder: "They're not at the theater."
          }
        ]
      },
      {
        id: 'u7_act_3',
        title: '7.3 Leitura & Interpretação: "Mia\'s Blog" (DK Pág. 47)',
        instruction: 'Leia a postagem do blog da Mia e marque Verdadeiro (True) ou Falso (False).',
        type: 'true-false',
        textTitle: "Mia's Blog • My Life",
        textSubtitle: 'Postado em Segunda-feira, 20 de Abril',
        authorBadge: 'DK Level 1 Reading Exercise',
        readingPassage:
          "Hi! I'm Mia and I'm 47 years old. I live in Los Angeles, California, and I'm a chef. I work in a Mexican restaurant. A lot of people think I'm from Mexico, but I'm not. I'm from Colombia. I'm married to Franco. He's a carpenter. We have a son, Sam. He studies at a local college.",
        statements: [
          {
            id: 'u7_s1',
            statement: 'Mia is 45 years old.',
            isTrue: false,
            explanation: 'Falso! O texto diz: "I\'m 47 years old."'
          },
          {
            id: 'u7_s2',
            statement: 'She lives in California.',
            isTrue: true,
            explanation: 'Verdadeiro! O texto diz: "I live in Los Angeles, California".'
          },
          {
            id: 'u7_s3',
            statement: "She's a waitress in a restaurant.",
            isTrue: false,
            explanation: 'Falso! Ela é chef de cozinha: "I\'m a chef. I work in a Mexican restaurant."'
          },
          {
            id: 'u7_s4',
            statement: "She isn't Mexican.",
            isTrue: true,
            explanation: 'Verdadeiro! Ela afirma: "...a lot of people think I\'m from Mexico, but I\'m not. I\'m from Colombia."'
          },
          {
            id: 'u7_s5',
            statement: "Franco isn't an engineer.",
            isTrue: true,
            explanation: 'Verdadeiro! Franco é carpinteiro: "He\'s a carpenter", logo ele NÃO é engenheiro.'
          },
          {
            id: 'u7_s6',
            statement: 'They have a daughter in college.',
            isTrue: false,
            explanation: 'Falso! Eles têm um filho (son), não uma filha (daughter): "We have a son, Sam."'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIDADE 08: PRESENT SIMPLE NEGATIVES & QUESTIONS
  // =========================================================================
  {
    id: 'unit_08',
    unitNumber: 8,
    title: 'Present Simple: Negatives & Questions',
    subtitle: 'Negações com Don\'t / Doesn\'t e Perguntas com Do / Does',
    topic: 'Negações e Perguntas',
    badge: 'Unidade 08 • DK Practice Book',
    newLanguage: 'Don\'t / Doesn\'t e perguntas com Do / Does e Question Words',
    vocabulary: 'Verbos comuns de ação e palavras interrogativas (What, Where, When, Why, How)',
    newSkill: 'Fazer perguntas simples, responder com respostas curtas e negar ações',
    description:
      'Para negar verbos que não sejam "to be", usamos "don\'t" (I, you, we, they) ou "doesn\'t" (he, she, it). Para perguntar, colocamos "Do" ou "Does" no início da frase.',
    activities: [
      {
        id: 'u8_act_1',
        title: '8.1 Complete com "don\'t" ou "doesn\'t"',
        instruction: 'Lembre-se: He/She/It leva "doesn\'t". I/You/We/They leva "don\'t".',
        type: 'cloze',
        items: [
          {
            id: 'u8_n1',
            prefix: 'I',
            gapAnswer: "don't",
            options: ["don't", "doesn't"],
            suffix: 'drink coffee at night.',
            pt: 'Eu não bebo café à noite.'
          },
          {
            id: 'u8_n2',
            prefix: 'He',
            gapAnswer: "doesn't",
            options: ["don't", "doesn't"],
            suffix: 'drive to work; he takes the train.',
            pt: 'Ele não vai de carro para o trabalho; ele pega o trem.'
          },
          {
            id: 'u8_n3',
            prefix: 'We',
            gapAnswer: "don't",
            options: ["don't", "doesn't"],
            suffix: 'live in London anymore.',
            pt: 'Nós não moramos mais em Londres.'
          },
          {
            id: 'u8_n4',
            prefix: 'Sarah',
            gapAnswer: "doesn't",
            options: ["don't", "doesn't"],
            suffix: 'like cold weather.',
            pt: 'A Sarah não gosta de clima frio.'
          }
        ]
      },
      {
        id: 'u8_act_2',
        title: '8.2 Complete com a Palavra Interrogativa Correta',
        instruction: 'Selecione What, Where, When ou Why de acordo com a resposta.',
        type: 'cloze',
        items: [
          {
            id: 'u8_q1',
            prefix: '',
            gapAnswer: 'Where',
            options: ['Where', 'What', 'When', 'Why'],
            suffix: 'do you live? — In São Paulo, Brazil.',
            pt: 'Onde você mora? — Em São Paulo, Brasil.'
          },
          {
            id: 'u8_q2',
            prefix: '',
            gapAnswer: 'What',
            options: ['Where', 'What', 'When', 'Why'],
            suffix: 'do you do? — I am a designer.',
            pt: 'O que você faz? — Sou designer.'
          },
          {
            id: 'u8_q3',
            prefix: '',
            gapAnswer: 'When',
            options: ['Where', 'What', 'When', 'Why'],
            suffix: 'do you wake up? — At 7:00 AM.',
            pt: 'Quando / A que horas você acorda? — Às 7h da manhã.'
          },
          {
            id: 'u8_q4',
            prefix: '',
            gapAnswer: 'Why',
            options: ['Where', 'What', 'When', 'Why'],
            suffix: 'are you learning English? — Because I want to travel.',
            pt: 'Por que você está aprendendo inglês? — Porque quero viajar.'
          }
        ]
      },
      {
        id: 'u8_act_3',
        title: '8.3 Reordene a Pergunta Completa',
        instruction: 'Coloque as palavras na ordem correta para formular perguntas em inglês.',
        type: 'word-order',
        items: [
          {
            id: 'u8_w1',
            shuffledWords: ['you', 'Do', 'English?', 'speak'],
            correctSentence: 'Do you speak English?',
            pt: 'Você fala inglês?'
          },
          {
            id: 'u8_w2',
            shuffledWords: ['work', 'he', 'Does', 'Saturdays?', 'on'],
            correctSentence: 'Does he work on Saturdays?',
            pt: 'Ele trabalha aos sábados?'
          },
          {
            id: 'u8_w3',
            shuffledWords: ['they', 'study', 'together?', 'Do'],
            correctSentence: 'Do they study together?',
            pt: 'Eles estudam juntos?'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // UNIDADE 09: AROUND TOWN & "THERE IS / THERE ARE"
  // =========================================================================
  {
    id: 'unit_09',
    unitNumber: 9,
    title: 'Talking About Your Town',
    subtitle: 'Existência com "There is" e "There are", Lugares na Cidade',
    topic: 'Cidade e Lugares',
    badge: 'Unidade 09 • DK Practice Book (Pág. 66-67)',
    newLanguage: '"There is" (singular) e "There are" (plural); negativas "There isn\'t / aren\'t any"',
    vocabulary: 'Lugares na cidade (park, supermarket, museum, cinema, hotel, hospital)',
    newSkill: 'Descrever o seu bairro e dizer o que existe ou não na sua cidade',
    description:
      'Use "There is" para dizer que existe uma coisa (singular) e "There are" para mais de uma (plural). Na negação: "There isn\'t a..." e "There aren\'t any...".',
    activities: [
      {
        id: 'u9_act_1',
        title: '9.1 Escolha "There is" ou "There are"',
        instruction: 'Analise se o elemento da frase é singular ou plural.',
        type: 'cloze',
        items: [
          {
            id: 'u9_c1',
            prefix: '',
            gapAnswer: 'There is',
            options: ['There is', 'There are'],
            suffix: 'a modern supermarket near my house.',
            pt: 'Há um supermercado moderno perto da minha casa.'
          },
          {
            id: 'u9_c2',
            prefix: '',
            gapAnswer: 'There are',
            options: ['There is', 'There are'],
            suffix: 'three beautiful parks in this neighborhood.',
            pt: 'Há três parques bonitos neste bairro.'
          },
          {
            id: 'u9_c3',
            prefix: '',
            gapAnswer: 'There is',
            options: ['There is', 'There are'],
            suffix: 'a train station downtown.',
            pt: 'Há uma estação de trem no centro da cidade.'
          },
          {
            id: 'u9_c4',
            prefix: '',
            gapAnswer: 'There are',
            options: ['There is', 'There are'],
            suffix: 'many great restaurants on this avenue.',
            pt: 'Há muitos restaurantes excelentes nesta avenida.'
          }
        ]
      },
      {
        id: 'u9_act_2',
        title: '9.2 Negações na Cidade ("There isn\'t" ou "There aren\'t any")',
        instruction: 'Complete as frases dizendo o que não existe no local.',
        type: 'cloze',
        items: [
          {
            id: 'u9_n1',
            prefix: '',
            gapAnswer: "There isn't",
            options: ["There isn't", "There aren't any"],
            suffix: 'a cinema on this small street.',
            pt: 'Não há um cinema nesta rua pequena.'
          },
          {
            id: 'u9_n2',
            prefix: '',
            gapAnswer: "There aren't any",
            options: ["There isn't", "There aren't any"],
            suffix: 'hospitals in this rural area.',
            pt: 'Não há hospitais nesta área rural.'
          },
          {
            id: 'u9_n3',
            prefix: '',
            gapAnswer: "There isn't",
            options: ["There isn't", "There aren't any"],
            suffix: 'a gym near the hotel.',
            pt: 'Não há academia perto do hotel.'
          }
        ]
      },
      {
        id: 'u9_act_3',
        title: '9.3 Quadro de Descrição do Bairro (Cidade)',
        instruction: 'Monte frases completas descrevendo os pontos do seu bairro.',
        type: 'sentence-builder',
        columns: [
          { title: 'Existência', options: ['There is a', 'There are'] },
          { title: 'Lugar', options: ['nice park', 'great restaurants', 'modern library'] },
          { title: 'Localização', options: ['in my neighborhood.', 'in the city center.'] }
        ],
        sampleSentence: 'There is a nice park in my neighborhood.',
        samplePt: 'Há um parque agradável no meu bairro.',
        possibleCombinationsCount: 12
      }
    ]
  },

  // =========================================================================
  // UNIDADE 10: ABILITIES, LIKES & WISHES
  // =========================================================================
  {
    id: 'unit_10',
    unitNumber: 10,
    title: 'Abilities, Likes & Wishes',
    subtitle: 'Habilidades (Can/Can\'t), Preferências e Desejos (Would Like)',
    topic: 'Capacidades e Vontades',
    badge: 'Unidade 10 • DK Practice Book',
    newLanguage: 'Can / can\'t; like / love / hate; would like to / want to',
    vocabulary: 'Verbos de habilidade (swim, drive, cook, speak) e passatempos',
    newSkill: 'Expressar o que você consegue fazer, o que adora e o que gostaria no futuro',
    description:
      'Can expressa capacidade ou permissão sem precisar de "to". Para gostos usamos like, love e hate. Para pedidos educados e sonhos usamos "I would like to" ("I\'d like to").',
    activities: [
      {
        id: 'u10_act_1',
        title: '10.1 Complete com "can" ou "can\'t"',
        instruction: 'Indique se a pessoa tem ou não a habilidade descrita.',
        type: 'cloze',
        items: [
          {
            id: 'u10_c1',
            prefix: 'I',
            gapAnswer: 'can',
            options: ['can', "can't"],
            suffix: 'speak Portuguese fluently, but I cannot speak Russian.',
            pt: 'Eu sei falar português fluentemente, mas não sei falar russo.'
          },
          {
            id: 'u10_c2',
            prefix: 'She is an experienced swimmer. She',
            gapAnswer: 'can',
            options: ['can', "can't"],
            suffix: 'swim 2 kilometers easily.',
            pt: 'Ela é nadadora experiente. Ela consegue nadar 2 quilômetros facilmente.'
          },
          {
            id: 'u10_c3',
            prefix: 'Sorry, I',
            gapAnswer: "can't",
            options: ['can', "can't"],
            suffix: 'hear you well. Can you speak up, please?',
            pt: 'Desculpe, não consigo te ouvir bem. Você pode falar mais alto, por favor?'
          }
        ]
      },
      {
        id: 'u10_act_2',
        title: '10.2 Reordene Frases de Desejos e Preferências',
        instruction: 'Ordene as palavras com "would like to" e "want to".',
        type: 'word-order',
        items: [
          {
            id: 'u10_w1',
            shuffledWords: ['to', 'would', 'I', 'like', 'fluent.', 'become'],
            correctSentence: 'I would like to become fluent.',
            pt: 'Eu gostaria de me tornar fluente.'
          },
          {
            id: 'u10_w2',
            shuffledWords: ['travel', 'want', 'I', 'to', 'year.', 'abroad', 'this'],
            correctSentence: 'I want to travel abroad this year.',
            pt: 'Eu quero viajar para o exterior este ano.'
          },
          {
            id: 'u10_w3',
            shuffledWords: ['loves', 'She', 'learning', 'new', 'languages.'],
            correctSentence: 'She loves learning new languages.',
            pt: 'Ela adora aprender novos idiomas.'
          }
        ]
      },
      {
        id: 'u10_act_3',
        title: '10.3 Quadro de Objetivos Pessoais em Inglês',
        instruction: 'Monte sua declaração de metas combinando as opções.',
        type: 'sentence-builder',
        columns: [
          { title: 'Desejo / Capacidade', options: ['I would like to', 'I want to', 'I can'] },
          { title: 'Meta', options: ['speak fluent English', 'travel the world', 'read books in English'] },
          { title: 'Prazo', options: ['this year!', 'in the future!'] }
        ],
        sampleSentence: 'I want to speak fluent English this year!',
        samplePt: 'Eu quero falar inglês fluente este ano!',
        possibleCombinationsCount: 18
      }
    ]
  }
];
