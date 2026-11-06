import type { WeekData, FlashcardItem } from '../curriculum';

export const DE_WEEKS_1_5: WeekData[] = [
  {
    week: 1,
    module: 'A0-A1',
    slug: 'de-semana-01',
    badge: 'Semana 01 de 10 • A0 → A1 (Base 1)',
    level: 'A0 (Do Zero)',
    shortTitle: 'Fundação A0 & Sobrevivência',
    title: 'Semana 01: Fundação A0 — Sons do Alemão, "Sein", Apresentação, Família, du vs. Sie e Kit de Sobrevivência',
    description: 'Sons essenciais do alemão (ch, ü/ö/ä, ei/ie, w=v, z=ts, s=z), verbo sein, cumprimentos, família, du vs. Sie e kit de sobrevivência.',
    goal: 'Sair do zero absoluto (A0) perdendo o medo de falar alemão: dominar os sons-chave da fonética alemã, apresentar-se com clareza usando "sein" e "kommen/wohnen", diferenciar "du" (informal) de "Sie" (formal) e usar frases de sobrevivência desde o primeiro dia.',
    specialTip: {
      title: 'Dica de Ouro Fonética A0: Os 4 Segredos de Pronúncia que Destravam o Alemão',
      items: [
        '1. Vogais duplas "EI" vs. "IE": Em alemão, você lê a segunda letra! "ei" tem som de "AI" (mein → "main", eins → "ains", heißen → "ráissen"), enquanto "ie" tem som de "III" longo (Sie → "zii", vier → "fiir", lieben → "liiben").',
        '2. Consoantes enganadoras (W, V, Z, S): O "W" tem som de "V" (Wasser → "vásser", wo → "vô"). O "V" geralmente soa como "F" (Vater → "fáter", vier → "fiir"). O "Z" tem som forte de "TS" (zehn → "tsên", Zimmer → "tsímer"). O "S" antes de vogal tem som de "Z" (sein → "zain", Sie → "zii").',
        '3. O famoso "CH" tem dois sons: Depois de E/I/ä/ö/ü é suave, como um sopro no céu da boca (ich → "ích", sprechen → "xpréchen"). Depois de A/O/U é mais gutural, lá na garganta (Buch → "burr", machen → "márrên", Nacht → "nárrt").',
        '4. As vogais com trema (Umlaute — ä, ö, ü): "ä" soa como "é" aberto (Mädchen → "méd-chen"). Para o "ö", faça bico de "O" mas diga "E" (schön → "xêun"). Para o "ü", faça bico de "U" (assobio) mas diga "I" (für → "fiuur", München → "múinchen").'
      ]
    },
    chunkCategories: [
      {
        title: 'Cumprimentos, Identidade, "Sein" e "du" vs. "Sie"',
        items: [
          { id: 1, en: 'Hallo! Guten Tag! Ich heiße [Name].', pt: 'Olá! Bom dia / Boa tarde! Eu me chamo [nome].', note: 'Pronúncia: "Ralô! Gúten Ták! Ích ráisse..." (ß = ss).' },
          { id: 2, en: 'Freut mich! Ich bin [Name].', pt: 'Prazer em conhecer! Eu sou o(a) [nome].', note: 'Pronúncia: "Fróit mích! Ích bin..." ("eu" e "äu" têm som de "ÓI").' },
          { id: 3, en: 'Ich komme aus Brasilien.', pt: 'Eu venho do Brasil / Sou do Brasil.', note: 'Pronúncia: "Ích kôme áus Bra-zí-li-en."' },
          { id: 4, en: 'Ich wohne in [Stadt] mit meiner Familie.', pt: 'Eu moro em [cidade] com a minha família.', note: 'Pronúncia: "Ích vône in ... mit máiner Fa-mí-li-e."' },
          { id: 5, en: 'Ich bin [Alter] Jahre alt.', pt: 'Eu tenho [idade] anos de idade.', note: 'Assim como no inglês, usa-se o verbo ser ("Ich bin"): "Ích bin dráissig Iáre ált" (Tenho 30 anos).' },
          { id: 6, en: 'Wie geht es dir? / Wie geht es Ihnen?', pt: 'Como vai você (informal)? / Como vai o(a) senhor(a) (formal)?', note: 'Pronúncia: "Vii guêt es dír? / Vii guêt es Ínen?" (dir = du, Ihnen = Sie).' },
          { id: 7, en: 'Mir geht es sehr gut, danke! Und dir?', pt: 'Eu estou muito bem, obrigado(a)! E você?', note: 'Pronúncia: "Mír guêt es zêr gút, dánke! Únt dír?"' }
        ]
      },
      {
        title: 'Primeiras Frases de Ação, Gostos e Rotina Básica (A0)',
        items: [
          { id: 8, en: 'Ich mag Kaffee, Musik und Sport sehr gern.', pt: 'Eu gosto muito de café, música e esporte.', note: 'Pronúncia: "Ích mák Káfe, Muzík únt Xpórt zêr guérn" (sp/st no início soam como "xp/xt").' },
          { id: 9, en: 'Ich trinke gern Kaffee am Morgen.', pt: 'Eu gosto de tomar café de manhã.', note: 'Dica: em alemão, coloque "gern" depois do verbo para dizer que gosta de fazer algo!' },
          { id: 10, en: 'Ich habe eine Arbeit, ein Auto und einen Hund.', pt: 'Eu tenho um trabalho, um carro e um cachorro.', note: 'Pronúncia: "Ích rábe áine Árbait, áin Áuto únt áinen Rúnt."' },
          { id: 11, en: 'Ich arbeite von zu Hause aus / im Büro.', pt: 'Eu trabalho de casa / no escritório.', note: 'Pronúncia: "Ích árbai-te fón tsu Ráuze áus / im Biu-rô."' },
          { id: 12, en: 'Ich lerne jeden Tag Deutsch.', pt: 'Eu estudo/aprendo alemão todos os dias.', note: 'Pronúncia: "Ích lérne iêden Ták Dóitch" (J tem som de I!).' },
          { id: 13, en: 'Ich spreche Portugiesisch und ein bisschen Deutsch.', pt: 'Eu falo português e um pouquinho de alemão.', note: 'Pronúncia: "Ích xpréche Por-tu-guí-zix únt áin bís-chen Dóitch."' }
        ]
      },
      {
        title: 'Família, Pessoas e Apontando Objetos (Das ist / Er ist / Sie ist)',
        items: [
          { id: 14, en: 'Er ist mein Bruder und sie ist meine Schwester.', pt: 'Ele é meu irmão e ela é minha irmã.', note: 'Pronúncia: "Êr íst máin Brúder únt zii íst máine Xvéster."' },
          { id: 15, en: 'Das ist meine Mutter und das ist mein Vater.', pt: 'Esta é minha mãe e este é meu pai.', note: 'Pronúncia: "Dás íst máine Múter únt dás íst máin Fáter."' },
          { id: 16, en: 'Wie heißt das auf Deutsch?', pt: 'Como se chama isto em alemão?', note: 'Pronúncia: "Vii ráisst dás áuf Dóitch?" — essencial para aprender vocabulário apontando!' },
          { id: 17, en: 'Das ist mein Handy und das ist mein Computer.', pt: 'Este é o meu celular e este é o meu computador.', note: 'Em alemão, telefone celular é "das Handy" (pronúncia: "Réndi").' },
          { id: 18, en: 'Entschuldigung, wo ist die Toilette, bitte?', pt: 'Com licença, onde fica o banheiro, por favor?', note: 'Pronúncia: "Ent-xúl-di-gung, vô íst di Toa-lé-te, bíte?"' },
          { id: 19, en: 'Das ist sehr gut und sehr einfach!', pt: 'Isso é muito bom e muito fácil!', note: 'Pronúncia: "Dás íst zêr gút únt zêr áin-farr!"' }
        ]
      },
      {
        title: 'Kit de Sobrevivência A0 (Para Não Voltar ao Português!)',
        items: [
          { id: 20, en: 'Entschuldigung, können Sie mir bitte helfen?', pt: 'Com licença, o(a) senhor(a) pode me ajudar, por favor?', note: 'Pronúncia: "Ent-xúl-di-gung, kêu-nen Zii mír bíte rélfen?"' },
          { id: 21, en: 'Tut mir leid, ich bin Anfänger im Deutschen.', pt: 'Sinto muito / Desculpe, eu sou iniciante no alemão.', note: 'Pronúncia: "Tút mír láit, ích bin Án-fén-guer im Dóitchen."' },
          { id: 22, en: 'Können Sie bitte etwas langsamer sprechen?', pt: 'O(A) senhor(a) pode falar um pouco mais devagar, por favor?', note: 'Pronúncia: "Kêu-nen Zii bíte étvas láng-zamer xpréchen?"' },
          { id: 23, en: 'Können Sie das bitte wiederholen?', pt: 'O(A) senhor(a) pode repetir isso, por favor?', note: 'Pronúncia: "Kêu-nen Zii dás bíte vii-der-rôlen?"' },
          { id: 24, en: 'Was bedeutet dieses Wort?', pt: 'O que significa esta palavra?', note: 'Pronúncia: "Vás be-dói-tet dii-zes Vórt?"' },
          { id: 25, en: 'Vielen Dank! / Bitte schön! Bis später!', pt: 'Muito obrigado(a)! / De nada! Até mais tarde!', note: 'Pronúncia: "Fíilen Dánk! / Bíte xêun! Bís xpêter!"' }
        ]
      }
    ],
    scripts: [
      {
        id: 'de-w1-a',
        title: 'Script A: Minha Primeira Apresentação em Alemão (Nível A0)',
        subtitle: 'Dias 1 a 3 • Ouça na velocidade 0.85x primeiro e depois em 1.0x',
        lines: [
          {
            text: 'Hallo! Guten Tag! Ich heiße Lucas und es freut mich sehr. Ich komme aus Brasilien und ich wohne mit meiner Familie in einer schönen Stadt. Ich spreche Portugiesisch und ich bin Anfänger im Deutschen. Ich lerne jeden Tag Deutsch, weil ich die Sprache sehr interessant finde. Ich arbeite von Montag bis Freitag, und in meiner Freizeit mag ich Musik, Filme und Kaffee sehr gern. Vielen Dank fürs Zuhören und bis später!'
          }
        ]
      },
      {
        id: 'de-w1-b',
        title: 'Script B: Primeiro Diálogo de Sobrevivência (Conhecendo Alguém)',
        subtitle: 'Dias 4 a 7 • Treine fazer a pergunta (A) e dar a resposta (B)',
        lines: [
          { speaker: 'A', text: 'Hallo! Guten Tag! Wie geht es dir heute?' },
          { speaker: 'B', text: 'Mir geht es sehr gut, danke! Und dir?' },
          { speaker: 'A', text: 'Auch sehr gut, danke! Ich bin Anna. Wie heißt du und woher kommst du?' },
          { speaker: 'B', text: 'Freut mich, Anna! Ich heiße Pedro und ich komme aus Brasilien. Tut mir leid, ich bin Anfänger und spreche noch ein bisschen langsam.' },
          { speaker: 'A', text: 'Kein Problem! Dein Deutsch ist schon super!' },
          { speaker: 'B', text: 'Vielen Dank! Das ist sehr nett!' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'de_semana-01_day_1', title: 'Dia 1: Destravando a Identidade ("Ich heiße / Ich bin")', description: 'Grave seu primeiro áudio dizendo "Hallo! Guten Tag!", seu nome ("Ich heiße..."), de onde você vem ("Ich komme aus Brasilien"), onde mora ("Ich wohne in...") e sua idade ("Ich bin X Jahre alt"). Repita 3 vezes prestando atenção aos sons de "ei" (ai) e "w" (v)!' },
      { day: 2, storageKey: 'de_semana-01_day_2', title: 'Dia 2: O Que Eu Gosto de Fazer ("Ich mag / gern")', description: 'Fale 5 coisas de que você gosta muito ("Ich mag ... sehr gern") e 3 coisas que você gosta de fazer no dia a dia usando o segredo do "gern" ("Ich trinke gern Kaffee", "Ich höre gern Musik").' },
      { day: 3, storageKey: 'de_semana-01_day_3', title: 'Dia 3: O Que Eu Tenho e Objetos ao Redor ("Ich habe / Das ist")', description: 'Olhe ao seu redor no quarto ou escritório e aponte 6 objetos em voz alta usando "Das ist mein Handy / mein Computer / mein Tisch" e "Ich habe...".' },
      { day: 4, storageKey: 'de_semana-01_day_4', title: 'Dia 4: Apresentando 3 Pessoas da Família ("Er ist / Sie ist")', description: 'Apresente 3 pessoas importantes para você dizendo o nome delas, quem são ("Er ist mein Bruder / Sie ist meine Mutter / Sie ist meine Frau") e onde moram.' },
      { day: 5, storageKey: 'de_semana-01_day_5', title: 'Dia 5: Kit de Sobrevivência em Ação (Formal com "Sie")', description: 'Grave um áudio treinando de cor todas as frases de sobrevivência: pedindo ajuda ("Entschuldigung, können Sie mir bitte helfen?"), pedindo para falar devagar, pedindo para repetir e perguntando o significado de uma palavra.' },
      { day: 6, storageKey: 'de_semana-01_day_6', title: 'Dia 6: Minha Rotina Básica em 8 Frases Curtas', description: 'Junte os blocos que aprendeu para falar onde você trabalha/estuda, que línguas você fala ("Ich spreche Portugiesisch und ein bisschen Deutsch") e o que faz todos os dias.' },
      { day: 7, storageKey: 'de_semana-01_day_7', title: 'Dia 7: Checkpoint A0 (Primeira Vitória no Alemão!)', description: 'Grave 2 a 3 minutos seguidos se apresentando por completo em alemão, falando da sua família, do que gosta e usando as frases da Semana 01 sem ler o papel!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay A0 (Tutor Bilíngue Paciente — 40 min/dia)',
    roleplayPrompt: `Act as an extremely patient, warm, and encouraging German teacher helping an absolute beginner (Level A0 moving to A1) who speaks Brazilian Portuguese.
Rules for our voice session:
1. Speak slowly in German and use very simple, short sentences (A0/A1 vocabulary only).
2. Ask me ONE basic question at a time in German: my name ("Wie heißt du?"), where I'm from ("Woher kommst du?"), where I live ("Wo wohnst du?"), my age, my family, and things I like ("Was magst du?").
3. Explain the difference between informal "du" and formal "Sie" gently when greeting me.
4. If I get stuck or ask in Portuguese, give me the exact German chunk to repeat out loud, explain the pronunciation simply in Portuguese (e.g., ei=ai, ie=ii, w=v, ch), and ask me to say the full sentence again.
Let's start now: greet me slowly in German and ask my name!`
  },
  {
    week: 2,
    module: 'A0-A1',
    slug: 'de-semana-02',
    badge: 'Semana 02 de 10 • A0 → A1 (Base 2)',
    level: 'A0 → A1',
    shortTitle: 'Verbos Modais, Satzklammer & Pedidos',
    title: 'Semana 02: Verbos Multiplicadores (Möchten, Müssen, Können, Wollen), Satzklammer, Horas, Números e W-Fragen',
    description: 'Verbos modais com verbo no final (Satzklammer), horas, números, dias da semana, preços e perguntas W-Fragen.',
    goal: 'Multiplicar por 10 sua capacidade de criar frases em alemão dominando a regra de ouro do "Satzklammer" (verbo modal na posição 2 + verbo principal no infinitivo lá no final da frase), além de fazer pedidos em cafés, lidar com números, horas e perguntas W-Fragen.',
    specialTip: {
      title: 'Dica de Ouro A0 → A1: A Regra do "Satzklammer" (O Abraço da Frase Alemã)',
      items: [
        '1. O Segredo do Verbo no Final: Quando você usa "ich möchte" (eu gostaria), "ich muss" (eu preciso), "ich kann" (eu posso/consigo) ou "ich will" (eu quero), o segundo verbo vai SEMPRE para o final da frase sem conjugar! Ex.: "Ich möchte heute Deutsch lernen" (Eu gostaria hoje alemão aprender).',
        '2. Nunca traduza palavra por palavra do português: Pense na estrutura alemã como um arco — o verbo modal abre o arco na 2ª posição ("Ich muss...") e a ação fecha o arco no ponto final ("...jetzt arbeiten").',
        '3. Números de 21 a 99 se dizem "de trás para frente" (unidade + und + dezena): 21 = einundzwanzig ("um e vinte"), 35 = fünfunddreißig ("cinco e trinta"). Treine falar preços e idades como um único bloco sonoro!',
        '4. Todas as perguntas principais começam com "W" (som de "V"): Was (O quê), Wo (Onde), Woher (De onde), Wohin (Para onde), Wann (Quando), Warum (Por quê), Wie (Como) e Wie viel (Quanto).'
      ]
    },
    chunkCategories: [
      {
        title: 'Os 4 Verbos Multiplicadores + Verbo no Final (Satzklammer)',
        items: [
          { id: 1, en: 'Ich möchte schnell und gut Deutsch lernen.', pt: 'Eu gostaria de aprender alemão rápido e bem.', note: 'Observe o verbo "lernen" lá no final! Pronúncia: "Ích mêuchte xnél únt gút Dóitch lérnen."' },
          { id: 2, en: 'Ich will dieses Jahr nach Deutschland reisen.', pt: 'Eu quero viajar para a Alemanha este ano.', note: 'Pronúncia: "Ích víl dii-zes Iár nárr Dóitch-lant ráizen."' },
          { id: 3, en: 'Heute muss ich viel arbeiten und lernen.', pt: 'Hoje eu preciso trabalhar e estudar muito.', note: 'Pronúncia: "Rói-te mús ích fíil árbai-ten únt lérnen."' },
          { id: 4, en: 'Ich muss jetzt leider gehen. Bis morgen!', pt: 'Infelizmente eu preciso ir agora. Até amanhã!', note: 'Pronúncia: "Ích mús iétst lái-der guê-en. Bís mórguen!"' },
          { id: 5, en: 'Was möchtest du heute Abend machen?', pt: 'O que você gostaria de fazer hoje à noite?', note: 'Pronúncia: "Vás mêuch-test du rói-te Ábent márren?"' },
          { id: 6, en: 'Ich kann schon viel verstehen, aber ich will besser sprechen.', pt: 'Eu já consigo entender muito, mas quero falar melhor.', note: 'Pronúncia: "Ích kán xôn fíil fer-xtê-en, áber ích víl bésser xpréchen."' },
          { id: 7, en: 'Tut mir leid, ich kann jetzt nicht telefonieren.', pt: 'Desculpe, eu não posso falar ao telefone agora.', note: 'Pronúncia: "Tút mír láit, ích kán iétst nícht te-le-fo-níi-ren."' }
        ]
      },
      {
        title: 'Pedidos em Cafés, Restaurantes e Compras (A1)',
        items: [
          { id: 8, en: 'Ich möchte bitte einen Kaffee mit Milch bestellen.', pt: 'Eu gostaria de pedir um café com leite, por favor.', note: 'Pronúncia: "Ích mêuchte bíte áinen Káfe mít Mílch be-xtélen."' },
          { id: 9, en: 'Kann ich bitte die Speisekarte haben?', pt: 'Posso ver o cardápio, por favor?', note: 'Pronúncia: "Kán ích bíte di Xpai-ze-kárte ráben?"' },
          { id: 10, en: 'Für mich bitte ein Wasser ohne Kohlensäure.', pt: 'Para mim, uma água sem gás, por favor.', note: 'Na Alemanha, água padrão vem com gás! Peça "ohne Kohlensäure" ou "stilles Wasser".' },
          { id: 11, en: 'Entschuldigung, wir möchten bitte bezahlen!', pt: 'Com licença, nós gostaríamos de pagar (pedir a conta), por favor!', note: 'Pronúncia: "Ent-xúl-di-gung, víir mêuchten bíte be-tsá-len!"' },
          { id: 12, en: 'Wie viel kostet das? / Was macht das zusammen?', pt: 'Quanto custa isto? / Quanto dá tudo junto?', note: 'Pronúncia: "Vii fíil kóstet dás? / Vás márrt dás tsu-zámen?"' },
          { id: 13, en: 'Kann ich mit Karte bezahlen oder nur bar?', pt: 'Posso pagar com cartão ou apenas em dinheiro vivo?', note: 'Pronúncia: "Kán ích mít Kárte be-tsá-len ôder núr bár?"' }
        ]
      },
      {
        title: 'Horas, Dias da Semana e Números na Rotina',
        items: [
          { id: 14, en: 'Entschuldigung, wie spät ist es jetzt?', pt: 'Com licença, que horas são agora?', note: 'Literalmente: "Quão tarde é agora?". Pronúncia: "Vii xpêt íst es iétst?"' },
          { id: 15, en: 'Es ist acht Uhr morgens. / Es ist halb neun.', pt: 'São oito horas da manhã. / São oito e meia.', note: 'Atenção máxima! "halb neun" (meio para as nove) = 8h30! Sempre meia hora ANTES do número dito!' },
          { id: 16, en: 'Von Montag bis Freitag arbeite ich um neun Uhr.', pt: 'De segunda a sexta eu trabalho às nove horas.', note: 'Para horas exatas use "um" (um neun Uhr); para dias da semana use "am" (am Montag).' },
          { id: 17, en: 'Am Wochenende möchte ich mich ausruhen.', pt: 'No fim de semana eu gostaria de descansar.', note: 'Pronúncia: "Ám Vó-chen-énde mêuchte ích mích áus-ru-en."' },
          { id: 18, en: 'Das kostet fünfundzwanzig Euro.', pt: 'Isto custa vinte e cinco euros.', note: 'Pronúncia de Euro em alemão: "Ói-ro" ("fünf-únt-tsván-tsig Ói-ro").' },
          { id: 19, en: 'Mein Zug fährt um vierzehn Uhr dreißig.', pt: 'Meu trem parte às 14h30.', note: 'Horário oficial de 24h é muito usado em estações e aeroportos na Alemanha.' }
        ]
      },
      {
        title: 'Fazendo Perguntas Essenciais (As W-Fragen)',
        items: [
          { id: 20, en: 'Was machst du beruflich?', pt: 'O que você faz profissionalmente / Qual é a sua profissão?', note: 'Pronúncia: "Vás márrst du be-rúf-lich?"' },
          { id: 21, en: 'Wo wohnst du und mit wem wohnst du zusammen?', pt: 'Onde você mora e com quem você mora junto?', note: 'Pronúncia: "Vô vônst du únt mít vêm vônst du tsu-zámen?"' },
          { id: 22, en: 'Wann hast du diese Woche Zeit?', pt: 'Quando você tem tempo nesta semana?', note: 'Pronúncia: "Ván rást du dii-ze Vó-che Tsáit?"' },
          { id: 23, en: 'Wohin gehst du nach der Arbeit?', pt: 'Para onde você vai depois do trabalho?', note: 'Wo = onde (parado) | Wohin = para onde (movimento) | Woher = de onde (origem).' },
          { id: 24, en: 'Warum lernst du Deutsch?', pt: 'Por que você está aprendendo alemão?', note: 'Pronúncia: "Va-rúm lérnst du Dóitch?"' },
          { id: 25, en: 'Darum! Weil ich in Deutschland arbeiten möchte.', pt: 'Por isso! Porque eu gostaria de trabalhar na Alemanha.', note: 'Com "weil" (porque), o verbo conjugado também vai para o final!' }
        ]
      }
    ],
    scripts: [
      {
        id: 'de-w2-a',
        title: 'Script A: Meus Planos, Obrigações e Horários da Semana (Satzklammer)',
        subtitle: 'Dias 1 a 3 • Repare nos verbos indo para o final da frase!',
        lines: [
          {
            text: 'Von Montag bis Freitag muss ich früh aufstehen. Um acht Uhr morgens möchte ich immer einen guten Kaffee trinken. Danach muss ich bis siebzehn Uhr arbeiten. Am Abend will ich eine Stunde Deutsch lernen, denn ich möchte bald fließend sprechen können. Am Wochenende muss ich nicht arbeiten! Am Samstag möchte ich meine Freunde treffen und in einem Restaurant zu Abend essen.'
          }
        ]
      },
      {
        id: 'de-w2-b',
        title: 'Script B: Pedindo em um Café em Berlim (Nível A1)',
        subtitle: 'Dias 4 a 7 • Treine o papel de cliente (B) e garçom (A)',
        lines: [
          { speaker: 'A', text: 'Guten Morgen! Was möchten Sie bitte bestellen?' },
          { speaker: 'B', text: 'Guten Morgen! Ich möchte bitte einen Cappuccino und ein Croissant haben.' },
          { speaker: 'A', text: 'Sehr gern! Möchten Sie sonst noch etwas trinken?' },
          { speaker: 'B', text: 'Ja, ein kleines Wasser ohne Kohlensäure, bitte. Wie viel kostet das zusammen?' },
          { speaker: 'A', text: 'Das macht zusammen acht Euro fünfzig, bitte.' },
          { speaker: 'B', text: 'Kann ich mit Karte bezahlen?' },
          { speaker: 'A', text: 'Ja, natürlich! Bitte schön und einen schönen Tag noch!' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'de_semana-02_day_1', title: 'Dia 1: Desejos e Planos ("Ich möchte / Ich will + Verbo no Final")', description: 'Grave 6 frases sobre coisas que você gostaria ou quer fazer hoje, nesta semana e neste ano, colocando o verbo principal rigorosamente no final da frase ("Ich möchte heute...").' },
      { day: 2, storageKey: 'de_semana-02_day_2', title: 'Dia 2: Obrigações da Semana ("Ich muss + Verbo no Final")', description: 'Explique em áudio o que você precisa fazer de segunda a sexta ("Von Montag bis Freitag muss ich...") e o que você não precisa fazer no fim de semana ("Am Wochenende muss ich nicht...").' },
      { day: 3, storageKey: 'de_semana-02_day_3', title: 'Dia 3: Habilidades e Possibilidades ("Ich kann / Ich kann nicht")', description: 'Conte 4 coisas que você já consegue fazer (em alemão, no trabalho ou na vida) e 2 coisas que ainda não consegue fazer, mas quer aprender.' },
      { day: 4, storageKey: 'de_semana-02_day_4', title: 'Dia 4: Horas, Dias e Números na Ponta da Língua', description: 'Diga que horas são agora, a que horas você começa e termina de trabalhar, mencione o cuidado com "halb" (ex: halb neun = 8h30) e diga 4 números acima de 20 em voz alta.' },
      { day: 5, storageKey: 'de_semana-02_day_5', title: 'Dia 5: Simulação de Pedido em Café/Restaurante Alemão', description: 'Finja que está em um café em Munique: cumprimente, peça a bebida e a comida usando "Ich möchte bitte...", pergunte quanto custa tudo junto ("Was macht das zusammen?") e se pode pagar com cartão.' },
      { day: 6, storageKey: 'de_semana-02_day_6', title: 'Dia 6: Fazendo e Respondendo 5 Perguntas W-Fragen', description: 'Grave um áudio fazendo 5 perguntas com Was, Wo, Wann, Wohin e Warum, e responda a cada uma delas com informações reais sobre você.' },
      { day: 7, storageKey: 'de_semana-02_day_7', title: 'Dia 7: Checkpoint A0 → A1 (Dominando o Satzklammer!)', description: 'Grave de 2 a 3 minutos seguidos apresentando sua semana, seus horários, o que você precisa, quer e consegue fazer, e simulando um pedido rápido em alemão sem ler!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay A0 → A1 (Garçom em Berlim + Amigo Curioso — 40 min/dia)',
    roleplayPrompt: `Act as a friendly German tutor running a two-part roleplay for a beginner transitioning from A0 to A1.
Part 1 (First 15 minutes — Café in Berlin):
You are a polite waiter in a Berlin café. Greet me, ask what I want to order ("Was möchten Sie bestellen?"), tell me the price in Euros (using numbers between 5 and 35), and answer my questions about paying by card.
Part 2 (Next 25 minutes — Daily Plans & Modal Verbs):
Switch roles to a friendly German colleague. Ask me simple W-Fragen (Was, Wann, Wo, Wohin, Warum) that require me to answer using modal verbs (möchten, müssen, können, wollen) with the infinitive verb at the very end of the sentence (Satzklammer).
If I forget to put the second verb at the end, gently remind me in Portuguese and ask me to repeat the sentence correctly.
Start Part 1 now as the waiter in Berlin!`
  },
  {
    week: 3,
    module: 'A1-B1',
    slug: 'de-semana-03',
    badge: 'Semana 03 de 10 • A1 → A2',
    level: 'A1 → A2',
    shortTitle: 'Rotina Real, Verbos Separáveis & V2',
    title: 'Semana 03: Rotina Real no Präsens, Verbos Separáveis (Trennbare Verben), Regra V2 e Conectores',
    description: 'Rotina completa no presente, verbos separáveis (aufstehen, anfangen, einkaufen), verbo na 2ª posição (V2) e conectores (und, aber, oder, denn, dann).',
    goal: 'Falar sobre sua rotina diária, trabalho e hobbies com ritmo natural de nível A2: dominar a mecânica dos verbos separáveis (prefixo vai para o final!) e a regra sagrada do Verbo na 2ª Posição (Inversão V2) quando a frase começa com tempo ou lugar.',
    specialTip: {
      title: 'Dica de Ouro A1 → A2: Verbo na 2ª Posição (V2) + Verbos Separáveis',
      items: [
        '1. A Regra de Ferro V2 (Verbo sempre na Posição 2!): Em alemão, o verbo conjugado é o rei da posição 2. Se você colocar o tempo na posição 1 ("Am Morgen", "Um sieben Uhr", "Dann"), o sujeito "ich" passa para DEPOIS do verbo! Ex.: "Am Morgen trinke ich Kaffee" (NUNCA diga "Am Morgen ich trinke Kaffee"!).',
        '2. Verbos Separáveis (Trennbare Verben): Verbos como "aufstehen" (levantar-se), "anfangen" (começar), "einkaufen" (fazer compras) e "fernsehen" (assistir TV) se dividem no presente: o verbo fica na posição 2 e o prefixo vai lá para o final! Ex.: "Ich stehe jeden Tag um sieben Uhr auf."',
        '3. Conectores Posição Zero (und, aber, oder, denn): Esses 4 conectores NÃO alteram a ordem da frase seguinte! Ex.: "Ich arbeite viel, aber ich habe Spaß" / "Ich lerne Deutsch, denn ich mag die Sprache."',
        '4. O conector "dann" (depois/então) ocupa a Posição 1 e puxa o verbo logo em seguida: "Zuerst dusche ich, dann frühstücke ich, und danach gehe ich zur Arbeit."'
      ]
    },
    chunkCategories: [
      {
        title: 'Manhã, Rotina Diária e Verbos Separáveis (Trennbare Verben)',
        items: [
          { id: 1, en: 'Unter der Woche stehe ich normalerweise um sieben Uhr auf.', pt: 'Durante a semana, eu geralmente me levanto às sete horas.', note: 'Verbo "aufstehen" separado + Inversão V2 ("stehe ich ... auf").' },
          { id: 2, en: 'Zuerst mache ich mir einen starken Kaffee.', pt: 'Primeiro, eu faço um café forte para mim.', note: 'Inversão V2 após "Zuerst": "Zuerst mache ich...".' },
          { id: 3, en: 'Danach dusche ich schnell und frühstücke in Ruhe.', pt: 'Depois disso, eu tomo um banho rápido e tomo café da manhã com calma.', note: 'Em alemão, "tomar café da manhã" é um verbo só: "frühstücken"!' },
          { id: 4, en: 'Meine Arbeit fängt jeden Morgen um neun Uhr an.', pt: 'Meu trabalho começa todas as manhãs às nove horas.', note: 'Verbo separável "anfangen" (começar) → "fängt ... an".' },
          { id: 5, en: 'Ich bereite mich auf meine Meetings vor.', pt: 'Eu me preparo para as minhas reuniões.', note: 'Verbo separável reflexivo "sich vorbereiten auf" → "bereite mich ... vor".' },
          { id: 6, en: 'Am Nachmittag rufe ich oft Kunden oder Kollegen an.', pt: 'À tarde, eu frequentemente ligo para clientes ou colegas.', note: 'Verbo separável "anrufen" (telefonar para alguém) → "rufe ... an".' },
          { id: 7, en: 'Gegen achtzehn Uhr höre ich mit der Arbeit auf.', pt: 'Por volta das 18 horas, eu paro de trabalhar / encerro o trabalho.', note: 'Verbo separável "aufhören" (parar/encerrar) → "höre ... auf".' }
        ]
      },
      {
        title: 'Noite, Compras, Lazer e Mais Verbos Separáveis',
        items: [
          { id: 8, en: 'Nach der Arbeit kaufe ich im Supermarkt ein.', pt: 'Depois do trabalho, eu faço compras no supermercado.', note: 'Verbo separável "einkaufen" → "kaufe ... ein".' },
          { id: 9, en: 'Am Abend räume ich meine Wohnung ein bisschen auf.', pt: 'À noite, eu arrumo um pouquinho o meu apartamento.', note: 'Verbo separável "aufräumen" (arrumar/organizar) → "räume ... auf".' },
          { id: 10, en: 'Manchmal sehe ich auf dem Sofa fern.', pt: 'Às vezes, eu assisto televisão no sofá.', note: 'Verbo separável "fernsehen" (assistir TV) → "sehe ... fern".' },
          { id: 11, en: 'Am Freitagabend gehe ich gern mit Freunden aus.', pt: 'Na sexta à noite, eu gosto de sair com amigos.', note: 'Verbo separável "ausgehen" (sair para se divertir) → "gehe ... aus".' },
          { id: 12, en: 'Kommst du heute Abend auch mit?', pt: 'Você vem junto hoje à noite também?', note: 'Verbo separável "mitkommen" (ir/vir junto) → "Kommst du ... mit?".' },
          { id: 13, en: 'Vor dem Schlafen lese ich noch ein paar Seiten.', pt: 'Antes de dormir, eu ainda leio algumas páginas.', note: 'Inversão V2 perfeita: "Vor dem Schlafen" (Posição 1) + "lese" (Posição 2) + "ich".' }
        ]
      },
      {
        title: 'Trabalho, Estudos, Hobbies e Frequência (A1 → A2)',
        items: [
          { id: 14, en: 'Ich arbeite als [Beruf] bei einer guten Firma.', pt: 'Eu trabalho como [profissão] em uma boa empresa.', note: 'Use "als" + profissão sem artigo: "Ich arbeite als Ingenieur / Entwickler / Lehrer".' },
          { id: 15, en: 'In meiner Freizeit interessiere ich mich sehr für...', pt: 'No meu tempo livre, eu me interesso muito por...', note: 'Pronúncia: "In mái-ner Frái-tsait in-te-re-síi-re ích mích zêr fiuur..."' },
          { id: 16, en: 'Ich treibe dreimal pro Woche Sport.', pt: 'Eu pratico esporte três vezes por semana.', note: 'Collocation nativa: "Sport treiben" ou "Sport machen".' },
          { id: 17, en: 'Es kommt auf den Tag an, aber meistens...', pt: 'Depende do dia, mas na maioria das vezes...', note: 'Verbo separável de ouro: "ankommen auf" (depender de) → "Es kommt auf ... an".' },
          { id: 18, en: 'Momentan konzentriere ich mich voll auf mein Deutsch.', pt: 'No momento, estou me concentrando totalmente no meu alemão.', note: 'Em alemão não existe gerúndio ("estou fazendo"): usa-se o Präsens com "momentan" ou "gerade"!' },
          { id: 19, en: 'Zurzeit versuche ich, jeden Tag laut zu sprechen.', pt: 'Atualmente / Ultimamente, estou tentando falar em voz alta todos os dias.', note: 'Pronúncia de Zurzeit: "Tsúr-tsait" (atualmente/nesses dias).' }
        ]
      },
      {
        title: 'Conectando Ideias com Fluidez (und, aber, oder, denn, dann)',
        items: [
          { id: 20, en: 'Ich arbeite viel, aber mein Job macht mir Spaß.', pt: 'Eu trabalho bastante, mas meu trabalho me diverte / eu gosto dele.', note: 'Expressão essencial: "Das macht mir Spaß!" (Isso é divertido para mim!).' },
          { id: 21, en: 'Ich lerne jeden Tag, denn ich habe ein klares Ziel.', pt: 'Eu estudo todos os dias, pois/porque tenho um objetivo claro.', note: 'Vantagem do "denn": ao contrário do "weil", ele NÃO joga o verbo para o final!' },
          { id: 22, en: 'Zuerst erledige ich meine Aufgaben, dann mache ich eine Pause.', pt: 'Primeiro eu resolvo minhas tarefas, depois faço uma pausa.', note: 'Repare na inversão após "dann": "dann mache ich...".' },
          { id: 23, en: 'Wie läuft dein Tag bis jetzt?', pt: 'Como está indo o seu dia até agora?', note: 'Pergunta super natural de conversa no trabalho ou entre amigos!' },
          { id: 24, en: 'Eigentlich bin ich kein großer Fan von...', pt: 'Na verdade, eu não sou um grande fã de...', note: 'Pronúncia de Eigentlich: "Ái-guent-lich" (excelente conector para dar opinião!).' },
          { id: 25, en: 'Moment mal, wie meinst du das genau?', pt: 'Espera um instante, como assim exatamente / o que você quer dizer com isso?', note: 'Pronúncia: "Mo-mént mál, vii máinst du dás gue-náu?"' }
        ]
      }
    ],
    scripts: [
      {
        id: 'de-w3-a',
        title: 'Script A: Meu Dia a Dia Real com Verbos Separáveis e Inversão V2',
        subtitle: 'Dias 1 a 3 • Preste atenção nos prefixos no final e no verbo sempre na 2ª posição!',
        lines: [
          {
            text: 'Unter der Woche stehe ich normalerweise um halb sieben auf. Zuerst trinke ich ein großes Glas Wasser, und dann mache ich mir einen starken Kaffee. Meine Arbeit fängt um halb neun an. Ich arbeite im Homeoffice, aber ich rufe jeden Tag meine Kollegen an. Gegen siebzehn Uhr dreißig höre ich mit der Arbeit auf. Danach kaufe ich manchmal im Supermarkt ein oder ich treibe ein bisschen Sport. Am Abend sehe ich gern eine Serie auf Deutsch fern. Mein Alltag ist ziemlich voll, denn ich lerne viel, aber das macht mir großen Spaß!'
          }
        ]
      },
      {
        id: 'de-w3-b',
        title: 'Script B: Conversando sobre Rotina e Trabalho no Café da Empresa',
        subtitle: 'Dias 4 a 7 • Treine ritmo de conversa A2 com conectores',
        lines: [
          { speaker: 'A', text: 'Hallo! Wie läuft dein Tag bis jetzt?' },
          { speaker: 'B', text: 'Ganz gut, danke! Ich habe heute viel zu tun, aber die Arbeit macht Spaß. Wann fängst du morgens normalerweise an?' },
          { speaker: 'A', text: 'Meistens fange ich schon um acht Uhr an, denn am Morgen kann ich mich am besten konzentrieren. Und du?' },
          { speaker: 'B', text: 'Es kommt auf den Tag an, aber normalerweise stehe ich um sieben Uhr auf und fange um neun Uhr an.' },
          { speaker: 'A', text: 'Und was machst du heute Abend nach der Arbeit? Kommst du mit ins Fitnessstudio?' },
          { speaker: 'B', text: 'Heute leider nicht! Zuerst muss ich im Supermarkt einkaufen, und dann räume ich meine Wohnung auf.' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'de_semana-03_day_1', title: 'Dia 1: Minha Manhã com Inversão V2 ("Zuerst... / Dann... / Danach...")', description: 'Conte sua rotina matinal usando pelo menos 4 expressões de tempo no começo da frase ("Unter der Woche...", "Um sieben Uhr...", "Zuerst...", "Danach...") garantindo que o verbo venha ANTES do "ich"!' },
      { day: 2, storageKey: 'de_semana-03_day_2', title: 'Dia 2: Dominando os Verbos Separáveis ("aufstehen, anfangen, aufhören")', description: 'Grave um áudio usando 6 verbos separáveis diferentes no presente, jogando os prefixos (auf, an, ein, fern, mit) com firmeza lá no final de cada frase.' },
      { day: 3, storageKey: 'de_semana-03_day_3', title: 'Dia 3: Meu Trabalho ou Estudos ("Ich arbeite als... / Momentan...")', description: 'Explique o que você faz da vida, como é um dia típico de trabalho/estudo e no que você está se concentrando atualmente ("Momentan konzentriere ich mich auf...").' },
      { day: 4, storageKey: 'de_semana-03_day_4', title: 'Dia 4: Tempo Livre, Esporte e Interesses ("In meiner Freizeit...")', description: 'Fale por 2 minutos sobre o que você gosta de fazer quando termina o trabalho e nos fins de semana, usando "interessiere ich mich für", "macht mir Spaß" e "Es kommt auf den Tag an".' },
      { day: 5, storageKey: 'de_semana-03_day_5', title: 'Dia 5: Conectando Frases Longas ("und, aber, oder, denn, dann")', description: 'Crie uma explicação fluida sobre a sua rotina conectando todas as ideias com "aber" (contraste), "denn" (motivo sem mudar a ordem do verbo) e "dann" (sequência com inversão V2).' },
      { day: 6, storageKey: 'de_semana-03_day_6', title: 'Dia 6: Comparando um Dia de Semana com o Fim de Semana', description: 'Compare como é a sua quarta-feira versus o seu sábado usando os verbos separáveis e conectores da semana sem ler anotações.' },
      { day: 7, storageKey: 'de_semana-03_day_7', title: 'Dia 7: Checkpoint A1 → A2 (Rotina Completa de 3 Minutos!)', description: 'Grave um monólogo completo de 3 minutos contando desde a hora em que você acorda até a hora de dormir, incluindo trabalho, lazer, verbos separáveis e regra V2!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay A1 → A2 (Colega de Trabalho Alemão — 40 min/dia)',
    roleplayPrompt: `Act as a friendly German coworker having a coffee break conversation with me (Level A1 moving to A2).
Rules for our voice session:
1. Ask me natural questions in German about my daily routine, work habits, morning schedule, evening plans, and hobbies.
2. Pay close attention to two grammar points in my spoken German:
   - Verb-Second (V2) word order when I start a sentence with a time expression ("Am Morgen trinke ich...", "Dann gehe ich...").
   - Separable verbs (Trennbare Verben: aufstehen, anfangen, aufhören, einkaufen, anrufen, fernsehen) with the prefix at the end.
3. Keep the conversation natural and lively, and give me a quick correction in Portuguese whenever I miss V2 inversion or forget to separate a verb.
Start now by asking me how my day is going so far ("Wie läuft dein Tag bis jetzt?") and when I usually wake up!`
  },
  {
    week: 4,
    module: 'A1-B1',
    slug: 'de-semana-04',
    badge: 'Semana 04 de 10 • A2 (Passado)',
    level: 'A2',
    shortTitle: 'Passado Falado (Perfekt) & Histórias',
    title: 'Semana 04: O Passado Falado na Vida Real — Perfekt (haben vs. sein + Partizip II), war/hatte e Storytelling',
    description: 'Como os alemães realmente falam no passado (Perfekt com haben e sein + Partizip II no final), Präteritum de war/hatte e contação de histórias.',
    goal: 'Contar como foi o seu dia ontem, seu último fim de semana e suas últimas férias exatamente como um nativo fala: usando "war" (foi/estava) e "hatte" (teve/tinha) para estados, e o "Perfekt" (habe/bin + ge-...-t/en no final) para todas as outras ações!',
    specialTip: {
      title: 'Dica de Ouro A2: Como Funciona o Passado Falado (Perfekt + war/hatte)',
      items: [
        '1. Na conversa real, o alemão usa o PERFEKT para 90% dos verbos: Auxiliar "haben" ou "sein" na Posição 2 + Partizip II (com "ge-") lá no FINAL da frase! Ex.: "Ich habe gestern viel gearbeitet" (Eu trabalhei muito ontem).',
        '2. Quando usar "haben" vs. "sein"? Use "SEIN" (Ich bin...) para verbos de DESLOCAMENTO (ir, viajar, dirigir, voar: gegangen, gefahren, geflogen) ou MUDANÇA DE ESTADO (acordar, acontecer, ficar: aufgewacht, passiert, geblieben). Para todos os outros verbos (trabalhar, comer, beber, comprar, ver), use "HABEN" (Ich habe...)!',
        '3. Para "ser/estar" e "ter", os nativos preferem o Präteritum curto: em vez de dizer "Ich bin gewesen", diga sempre "Ich WAR" (eu fui/estava: "Es war super!"). Em vez de "Ich habe gehabt", diga sempre "Ich HATTE" (eu tive/tinha: "Ich hatte viel Arbeit!").',
        '4. Verbos separáveis no passado colocam o "-ge-" NO MEIO (entre o prefixo e o verbo): aufstehen → aufgestanden ("Ich bin früh aufgestanden"), einkaufen → eingekauft ("Ich habe im Supermarkt eingekauft").'
      ]
    },
    chunkCategories: [
      {
        title: 'O Passado Mais Rápido do Alemão: "war" (foi/estava) e "hatte" (teve/tinha)',
        items: [
          { id: 1, en: 'Gestern war ein sehr guter, aber langer Tag.', pt: 'Ontem foi um dia muito bom, mas longo.', note: 'Pronúncia: "Guéstern vár áin zêr gúter, áber lánguer Ták."' },
          { id: 2, en: 'Letztes Wochenende war ich mit meiner Familie zu Hause.', pt: 'No último fim de semana, eu estive em casa com a minha família.', note: 'Inversão V2 no passado: "Letztes Wochenende war ich...".' },
          { id: 3, en: 'Das Wetter war wunderbar und das Essen war sehr lecker!', pt: 'O tempo estava maravilhoso e a comida estava muito gostosa!', note: 'Palavra essencial na Alemanha: "lecker" (delicioso/gostoso).' },
          { id: 4, en: 'Ich hatte gestern leider keine Zeit.', pt: 'Infelizmente eu não tive tempo ontem.', note: 'Muito mais natural e rápido dizer "Ich hatte" do que usar o Perfekt.' },
          { id: 5, en: 'Wir hatten am Wochenende sehr viel Spaß zusammen!', pt: 'Nós nos divertimos muito juntos no fim de semana!', note: 'Plural de hatte: "wir hatten" (nós tivemos).' },
          { id: 6, en: 'Am Anfang war ich ein bisschen nervös, aber dann war alles gut.', pt: 'No começo eu estava um pouco nervoso(a), mas depois ficou tudo bem.', note: 'Ótimo bloco para contar experiências pessoais!' }
        ]
      },
      {
        title: 'Perfekt com "HABEN" (Ações do Dia a Dia + Partizip II no Final)',
        items: [
          { id: 7, en: 'Gestern habe ich bis neunzehn Uhr gearbeitet.', pt: 'Ontem eu trabalhei até as 19 horas.', note: 'arbeiten → gearbeitet (no final da frase!).' },
          { id: 8, en: 'Am Morgen habe ich zwei Tassen Kaffee getrunken.', pt: 'De manhã eu tomei duas xícaras de café.', note: 'trinken → getrunken.' },
          { id: 9, en: 'Was hast du am Wochenende gemacht?', pt: 'O que você fez no fim de semana?', note: 'A pergunta número 1 de toda segunda-feira na Alemanha! (machen → gemacht).' },
          { id: 10, en: 'Ich habe ein sehr gutes Buch gelesen und Musik gehört.', pt: 'Eu li um livro muito bom e ouvi música.', note: 'lesen → gelesen | hören → gehört.' },
          { id: 11, en: 'Wir haben zusammen zu Abend gegessen und viel geredet.', pt: 'Nós jantamos juntos e conversamos bastante.', note: 'essen → gegessen | reden → geredet.' },
          { id: 12, en: 'Ich habe im Supermarkt für die ganze Woche eingekauft.', pt: 'Eu fiz compras no supermercado para a semana inteira.', note: 'Verbo separável com -ge- no meio: einkaufen → eingekauft.' },
          { id: 13, en: 'Hast du gestern den neuen Film gesehen?', pt: 'Você viu/assistiu ao filme novo ontem?', note: 'sehen → gesehen.' }
        ]
      },
      {
        title: 'Perfekt com "SEIN" (Movimento, Viagens e Mudança de Estado)',
        items: [
          { id: 14, en: 'Heute Morgen bin ich schon um sechs Uhr aufgestanden.', pt: 'Hoje de manhã eu já me levantei às seis horas.', note: 'Mudança de estado usa SEIN: "Ich bin ... aufgestanden"!' },
          { id: 15, en: 'Gestern Abend bin ich nach der Arbeit ins Kino gegangen.', pt: 'Ontem à noite eu fui ao cinema depois do trabalho.', note: 'gehen → bin gegangen (deslocamento a pé).' },
          { id: 16, en: 'Letztes Jahr sind wir nach Europa gereist.', pt: 'No ano passado nós viajamos para a Europa.', note: 'reisen → sind gereist | fliegen → sind geflogen.' },
          { id: 17, en: 'Ich bin mit dem Zug nach München gefahren.', pt: 'Eu fui de trem para Munique.', note: 'Em alemão, ir de carro/trem/ônibus/bicicleta é sempre "fahren" → "bin gefahren"!' },
          { id: 18, en: 'Am Sonntag bin ich den ganzen Tag zu Hause geblieben.', pt: 'No domingo eu fiquei o dia inteiro em casa.', note: 'Exceção clássica que usa SEIN: bleiben (ficar) → "bin geblieben"!' },
          { id: 19, en: 'Ich bin gestern spät nach Hause gekommen.', pt: 'Eu cheguei tarde em casa ontem.', note: 'kommen → bin gekommen ("nach Hause" = para casa; "zu Hause" = em casa).' }
        ]
      },
      {
        title: 'Contando Histórias e Reagindo na Conversa (Storytelling A2)',
        items: [
          { id: 20, en: 'Ich habe gedacht, dass es schwierig ist, aber es war einfach.', pt: 'Eu pensei que fosse difícil, mas foi fácil.', note: 'denken → gedacht.' },
          { id: 21, en: 'Plötzlich ist etwas Lustiges passiert!', pt: 'De repente, aconteceu algo engraçado!', note: 'Verbo terminado em -ieren NÃO leva "ge-": passieren → ist passiert!' },
          { id: 22, en: 'Es hat ungefähr eine Stunde gedauert.', pt: 'Durou / Levou cerca de uma hora.', note: 'dauern (durar/levar tempo) → hat gedauert.' },
          { id: 23, en: 'Leider hat es nicht so geklappt wie geplant.', pt: 'Infelizmente não deu certo como planejado.', note: 'Verbo super nativo: "klappen" (dar certo / funcionar) → hat geklappt!' },
          { id: 24, en: 'Am Ende hat es sich total gelohnt!', pt: 'No final, valeu totalmente a pena!', note: 'Expressão de ouro: "Es hat sich gelohnt!" (Valeu a pena!).' },
          { id: 25, en: 'Echt? Das klingt ja super! Erzähl mir mehr!', pt: 'Sério? Isso soa ótimo! Me conta mais!', note: 'Reação perfeita para manter uma conversa viva em alemão.' }
        ]
      }
    ],
    scripts: [
      {
        id: 'de-w4-a',
        title: 'Script A: Como Foi o Meu Último Fim de Semana (Perfekt + war/hatte)',
        subtitle: 'Dias 1 a 3 • Observe a diferença entre "ich habe", "ich bin" e "ich war/hatte"',
        lines: [
          {
            text: 'Letztes Wochenende war wirklich toll! Am Samstagmorgen bin ich erst um neun Uhr aufgestanden, denn ich war ein bisschen müde von der Woche. Zuerst habe ich in Ruhe gefrühstückt und einen guten Kaffee getrunken. Am Nachmittag bin ich mit dem Auto in die Stadt gefahren und habe meine Freunde getroffen. Das Wetter war super, also sind wir im Park spazieren gegangen. Am Abend haben wir in einem italienischen Restaurant Pizza gegessen und viel gelacht. Am Sonntag bin ich zu Hause geblieben und habe einen Film auf Deutsch gesehen. Es hat sich total gelohnt!'
          }
        ]
      },
      {
        id: 'de-w4-b',
        title: 'Script B: Segunda-Feira de Manhã — Contando o Fim de Semana',
        subtitle: 'Dias 4 a 7 • Treine fazer perguntas no passado e reagir com naturalidade',
        lines: [
          { speaker: 'A', text: 'Guten Morgen! Wie war dein Wochenende? Was hast du gemacht?' },
          { speaker: 'B', text: 'Guten Morgen! Mein Wochenende war sehr schön, danke! Am Samstag bin ich mit meiner Familie ans Meer gefahren.' },
          { speaker: 'A', text: 'Echt? Das klingt ja super! Wie lange hat die Fahrt gedauert?' },
          { speaker: 'B', text: 'Es hat ungefähr zwei Stunden gedauert, aber wir hatten keinen Stau. Und was hast du am Wochenende gemacht?' },
          { speaker: 'A', text: 'Ich bin zu Hause geblieben. Ich habe meine Wohnung aufgeräumt, für die Woche eingekauft und abends gut gekocht.' },
          { speaker: 'B', text: 'Oh, ein ruhiges Wochenende ist auch sehr gut!' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'de_semana-04_day_1', title: 'Dia 1: Como Foi o Dia de Ontem ("war / hatte + Perfekt com haben")', description: 'Conte em áudio como foi o seu dia ontem usando "Gestern war...", "Ich hatte..." e pelo menos 5 ações com "Ich habe ... gemacht / gearbeitet / gegessen / getrunken / gelernt".' },
      { day: 2, storageKey: 'de_semana-04_day_2', title: 'Dia 2: Onde Eu Fui ("Perfekt com SEIN: bin gegangen / gefahren / geblieben")', description: 'Grave um áudio contando seus deslocamentos recentes usando o auxiliar SEIN: a que horas você acordou ("bin aufgestanden"), para onde foi ("bin gegangen / gefahren"), quando chegou em casa ("bin nach Hause gekommen") e onde ficou ("bin geblieben").' },
      { day: 3, storageKey: 'de_semana-04_day_3', title: 'Dia 3: Meu Último Fim de Semana Completo', description: 'Responda à pergunta clássica "Was hast du letztes Wochenende gemacht?" narrando seu sábado e seu domingo do início ao fim com conectores (Zuerst, Danach, Am Abend, Am Ende).' },
      { day: 4, storageKey: 'de_semana-04_day_4', title: 'Dia 4: Uma Viagem ou Passeio Inesquecível', description: 'Conte sobre uma viagem ou passeio especial que você fez no passado: para onde foi, com quem estava, como estava o tempo ("Das Wetter war..."), o que comeu e por que valeu a pena ("Es hat sich total gelohnt!").' },
      { day: 5, storageKey: 'de_semana-04_day_5', title: 'Dia 5: Algo que Não Saiu Como Planejado ("Es hat nicht geklappt")', description: 'Conte uma pequena história real de algo que deu errado ou mudou de última hora usando "Ich habe gedacht...", "Plötzlich ist ... passiert", "Leider hat es nicht geklappt", mas como tudo terminou bem.' },
      { day: 6, storageKey: 'de_semana-04_day_6', title: 'Dia 6: Minha Jornada com o Alemão Até Agora', description: 'Conte quando você começou a estudar alemão, o que já aprendeu nas últimas semanas e o que fez nesta semana para destravar sua fala.' },
      { day: 7, storageKey: 'de_semana-04_day_7', title: 'Dia 7: Checkpoint A2 (Storytelling no Passado Sem Travar!)', description: 'Grave de 2 a 3 minutos contando duas histórias completas no passado (seu último fim de semana + uma viagem ou evento marcante) misturando perfeitamente "war/hatte", "habe + Partizip II" e "bin + Partizip II"!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay A2 (Papo de Segunda-Feira & Histórias — 40 min/dia)',
    roleplayPrompt: `Act as an enthusiastic German friend catching up with me on a Monday morning (Level A2).
Rules for our voice session:
1. Ask me about yesterday, my last weekend ("Wie war dein Wochenende? Was hast du gemacht?"), and my last vacation or trip.
2. React naturally in German ("Echt? Das klingt super!", "Und was ist dann passiert?") and ask follow-up questions.
3. Monitor my use of the German past tense:
   - Make sure I use "war" and "hatte" for states.
   - Check if I choose the right auxiliary ("haben" vs. "sein" for movement/change of state) and put the Partizip II at the end of the sentence.
4. Give me brief, encouraging corrections in Portuguese if I mix up "haben/sein" or forget the Partizip II at the end, then have me repeat the corrected sentence.
Start now by greeting me and asking how my weekend was!`
  },
  {
    week: 5,
    module: 'A1-B1',
    slug: 'de-semana-05',
    badge: 'Semana 05 de 10 • A2 (Futuro & Termine)',
    level: 'A2',
    shortTitle: 'Futuro, Planos, Termine & Cortesia',
    title: 'Semana 05: Futuro Natural, Planos (Vorhaben), Compromissos (Termine) e Negociação com Cortesia (Konjunktiv II)',
    description: 'Como falar do futuro em alemão (Präsens + tempo vs. werden), planos (vorhaben), convites, agendamento de compromissos (Termine) e cortesia (würde, hätte gern, könnten).',
    goal: 'Dominar a cultura alemã dos "Termine" (compromissos e agendamentos): falar sobre planos futuros com naturalidade, convidar pessoas, aceitar ou recusar educadamente, remarcar horários e fazer pedidos super polidos usando o Konjunktiv II (ich würde, ich hätte gern, könnten Sie).',
    specialTip: {
      title: 'Dica de Ouro A2: O Segredo do Futuro em Alemão e a Cultura dos "Termine"',
      items: [
        '1. O Futuro Mais Natural do Alemão é o PRÄSENS + Palavra de Tempo! Na fala cotidiana, os alemães raramente usam "werden" para planos pessoais. Em vez de dizer "Amanhã eu vou trabalhar", eles dizem simplesmente: "Morgen arbeite ich" ou usam o verbo separável "vorhaben" (ter planejado): "Was hast du morgen vor?" (O que você planeja fazer amanhã?).',
        '2. Quando usar "werden + infinitivo no final"? Use "Ich werde..." para promessas firmes, previsões ou metas de longo prazo: "Ich werde dieses Jahr fließend Deutsch sprechen!" (Eu vou falar alemão fluentemente este ano!).',
        '3. O Trio da Cortesia Máxima (Konjunktiv II): Para soar extremamente educado na Alemanha, troque "Ich will/möchte" por "Ich hätte gern..." (Eu gostaria de ter...), "Ich würde gern..." (Eu gostaria de fazer...) e "Könnten Sie bitte...?" (O senhor poderia, por favor...?).',
        '4. Agendando e Remarcando um "Termin": Na Alemanha, tudo gira em torno de "einen Termin vereinbaren" (marcar um horário) ou "einen Termin verschieben" (adiar/remarcar um horário). A pergunta-chave é: "Passt es dir/Ihnen am Freitag um zehn Uhr?" (Funciona/serve para você na sexta às 10h?).'
      ]
    },
    chunkCategories: [
      {
        title: 'Futuro Natural, Planos e Intenções (Präsens + Tempo / vorhaben / werden)',
        items: [
          { id: 1, en: 'Was hast du dieses Wochenende vor?', pt: 'O que você tem planejado para este fim de semana?', note: 'O verbo separável "vorhaben" é a forma mais nativa de perguntar sobre planos!' },
          { id: 2, en: 'Morgen Abend treffe ich mich mit ein paar Freunden.', pt: 'Amanhã à noite eu vou me encontrar com alguns amigos.', note: 'Präsens + "Morgen Abend" = futuro imediato 100% natural!' },
          { id: 3, en: 'Nächsten Monat habe ich vor, eine kleine Reise zu machen.', pt: 'No mês que vem, eu pretendo / tenho planos de fazer uma pequena viagem.', note: 'Estrutura: "Ich habe vor, ... zu + verbo no infinitivo".' },
          { id: 4, en: 'Ich überlege mir, einen neuen Kurs anzufangen.', pt: 'Estou pensando/considerando começar um curso novo.', note: 'Em verbos separáveis, o "zu" entra no meio: anfangen → anzufangen!' },
          { id: 5, en: 'Ich werde mein Bestes geben, um mein Ziel zu erreichen.', pt: 'Eu vou dar o meu melhor para alcançar o meu objetivo.', note: 'Futuro com "werden" para promessa/determinação + "um ... zu" (para).' },
          { id: 6, en: 'Ich freue mich schon sehr auf das Wochenende!', pt: 'Eu já estou muito ansioso(a) / animado(a) pelo fim de semana!', note: 'Expressão indispensável: "sich freuen auf" (esperar ansiosamente por algo futuro).' }
        ]
      },
      {
        title: 'Promessas Rápidas, Decisões na Hora e Apoio',
        items: [
          { id: 7, en: 'Keine Sorge, ich kümmere mich darum!', pt: 'Não se preocupe, eu cuido disso!', note: 'Pronúncia: "Kái-ne Zór-gue, ích kíu-me-re mích da-rúm!"' },
          { id: 8, en: 'Ich gebe dir so schnell wie möglich Bescheid.', pt: 'Eu te aviso o mais rápido possível.', note: 'Chunk nativo de ouro: "Bescheid geben / Bescheid sagen" = avisar/dar retorno!' },
          { id: 9, en: 'Ich schicke dir gleich eine Nachricht per WhatsApp.', pt: 'Já te mando uma mensagem pelo WhatsApp.', note: 'Na Alemanha, "gleich" significa "já/daqui a pouquinho"!' },
          { id: 10, en: 'Versprochen! Ich rufe dich morgen früh zurück.', pt: 'Prometido! Eu te ligo de volta amanhã cedo.', note: 'Verbo separável "zurückrufen" (ligar de volta) → "rufe ... zurück".' },
          { id: 11, en: 'Wir werden eine gute Lösung dafür finden.', pt: 'Nós vamos encontrar uma boa solução para isso.', note: 'Futuro com "werden" + "finden" no final.' },
          { id: 12, en: 'Lass uns in Kontakt bleiben!', pt: 'Vamos manter contato!', note: 'Estrutura super útil: "Lass uns + verbo no final" (Vamos...!).' }
        ]
      },
      {
        title: 'Convites, Compromissos (Termine) e Negociação de Horários',
        items: [
          { id: 13, en: 'Hast du am Freitagabend schon etwas vor?', pt: 'Você já tem algum plano para sexta-feira à noite?', note: 'Forma perfeita de abrir um convite sem pressionar.' },
          { id: 14, en: 'Hast du Lust, morgen zusammen einen Kaffee zu trinken?', pt: 'Você está a fim de / tem vontade de tomar um café juntos amanhã?', note: 'Estrutura clássica: "Hast du Lust, ... zu + infinitivo?".' },
          { id: 15, en: 'Ich möchte gern einen Termin vereinbaren.', pt: 'Eu gostaria de marcar/agendar um horário (compromisso).', note: 'Frase essencial para médicos, órgãos públicos (Bürgeramt) e trabalho.' },
          { id: 16, en: 'Passt es dir am Dienstag um vierzehn Uhr?', pt: 'Funciona / Serve para você na terça-feira às 14 horas?', note: 'Versão formal com Sie: "Passt es Ihnen am Dienstag um vierzehn Uhr?".' },
          { id: 17, en: 'Ja, das passt mir perfekt! Wir sehen uns dann.', pt: 'Sim, isso funciona perfeitamente para mim! Nos vemos lá então.', note: 'Resposta rápida e natural para confirmar qualquer compromisso.' },
          { id: 18, en: 'Leider klappt es bei mir heute nicht. Können wir den Termin verschieben?', pt: 'Infelizmente hoje não dá certo para mim. Podemos adiar/remarcar o compromisso?', note: 'Verbo chave: "verschieben" (adiar/transferir para outro horário).' },
          { id: 19, en: 'Wie wäre es stattdessen mit Mittwochvormittag?', pt: 'Que tal quarta-feira de manhã em vez disso?', note: 'Pronúncia: "Vii vê-re es xtát-déssen mít Mít-vorr-fór-mi-ták?"' }
        ]
      },
      {
        title: 'Cortesia Nível Nativo (Konjunktiv II: würde, hätte gern, könnten)',
        items: [
          { id: 20, en: 'Ich würde sehr gern mitkommen, aber ich habe schon einen Termin.', pt: 'Eu adoraria ir junto, mas já tenho um compromisso.', note: '"Ich würde gern..." soa muito mais educado e elegante que "Ich will".' },
          { id: 21, en: 'Ich hätte gern eine Information, bitte.', pt: 'Eu gostaria de uma informação, por favor.', note: '"Ich hätte gern..." (literalmente: eu teria com prazer) é o pedido mais educado do alemão!' },
          { id: 22, en: 'Könnten Sie mir bitte kurz helfen?', pt: 'O(A) senhor(a) poderia me ajudar rapidinho, por favor?', note: '"Könnten Sie..." (poderia) é mais polido que "Können Sie..." (pode).' },
          { id: 23, en: 'Könnten wir uns vielleicht eine halbe Stunde später treffen?', pt: 'Nós poderíamos talvez nos encontrar meia hora mais tarde?', note: 'Perfeito para negociar pequenos atrasos com educação.' },
          { id: 24, en: 'Wäre es möglich, das Meeting auf morgen zu verschieben?', pt: 'Seria possível remarcar a reunião para amanhã?', note: 'Chunk profissional de altíssimo nível: "Wäre es möglich, ... zu + infinitivo?".' },
          { id: 25, en: 'Vielen Dank für Ihr Verständnis! Bis morgen!', pt: 'Muito obrigado(a) pela sua compreensão! Até amanhã!', note: 'Excelente fechamento formal e profissional.' }
        ]
      }
    ],
    scripts: [
      {
        id: 'de-w5-a',
        title: 'Script A: Meus Planos para o Fim de Semana e para o Futuro',
        subtitle: 'Dias 1 a 3 • Repare no uso de "vorhaben", "sich freuen auf" e "würde gern"',
        lines: [
          {
            text: 'Ich freue mich schon sehr auf dieses Wochenende, denn ich habe viel Schönes vor! Am Freitagabend treffe ich mich mit meinen besten Freunden in einem Restaurant. Am Samstagvormittag muss ich noch ein bisschen einkaufen, aber am Nachmittag habe ich vor, im Park Sport zu treiben. Außerdem überlege ich mir, nächsten Monat eine kleine Reise zu machen. Ich würde sehr gern ein paar Tage in den Bergen verbringen. Und für dieses Jahr habe ich ein großes Ziel: Ich werde jeden Tag weiter üben, um bald fließend Deutsch zu sprechen!'
          }
        ]
      },
      {
        id: 'de-w5-b',
        title: 'Script B: Marcando e Remarcando um Compromisso (Termin vereinbaren)',
        subtitle: 'Dias 4 a 7 • Treine convidar, recusar com educação e propor novo horário',
        lines: [
          { speaker: 'A', text: 'Hallo! Hast du diese Woche Zeit? Hast du Lust, zusammen einen Kaffee zu trinken?' },
          { speaker: 'B', text: 'Hallo! Ja, ich würde sehr gern mit dir einen Kaffee trinken! Wann passt es dir denn?' },
          { speaker: 'A', text: 'Passt es dir am Donnerstag um sechzehn Uhr?' },
          { speaker: 'B', text: 'Oh, am Donnerstag um sechzehn Uhr klappt es bei mir leider nicht, denn ich habe schon einen Zahnarzttermin. Wie wäre es stattdessen mit Freitag um siebzehn Uhr?' },
          { speaker: 'A', text: 'Freitag um siebzehn Uhr passt mir perfekt! Ich gebe dir am Freitagmorgen noch einmal kurz Bescheid.' },
          { speaker: 'B', text: 'Super, abgemacht! Ich freue mich schon darauf. Bis Freitag!' }
        ]
      }
    ],
    challenges: [
      { day: 1, storageKey: 'de_semana-05_day_1', title: 'Dia 1: Meus Planos para Amanhã e Fim de Semana ("vorhaben + Präsens")', description: 'Conte em áudio o que você vai fazer amanhã e neste fim de semana usando o presente com marcador de tempo ("Morgen...", "Am Samstag...") e a estrutura "Ich habe vor, ... zu ...".' },
      { day: 2, storageKey: 'de_semana-05_day_2', title: 'Dia 2: Metas para o Ano e Promessas ("werden + Bescheid geben")', description: 'Fale sobre 3 metas que você tem para os próximos meses usando "Ich werde...", "Ich überlege mir..." e treine as frases de promessa rápida ("Ich kümmere mich darum", "Ich gebe dir Bescheid").' },
      { day: 3, storageKey: 'de_semana-05_day_3', title: 'Dia 3: Fazendo um Convite para um Amigo ("Hast du Lust...?")', description: 'Grave uma mensagem de voz para um amigo alemão perguntando se ele tem planos para sexta ("Hast du am Freitag schon etwas vor?"), convidando-o para tomar café ou jantar e perguntando que horário funciona para ele.' },
      { day: 4, storageKey: 'de_semana-05_day_4', title: 'Dia 4: Recusando com Educação e Remarcando ("Leider klappt es nicht...")', description: 'Responda a um convite dizendo que adoraria ir ("Ich würde sehr gern..."), explique que já tem um compromisso e proponha outro dia e horário usando "Wie wäre es stattdessen mit...?".' },
      { day: 5, storageKey: 'de_semana-05_day_5', title: 'Dia 5: Agendando um Compromisso Formal ("Einen Termin vereinbaren")', description: 'Simule uma ligação para um consultório ou escritório na Alemanha usando "Ich möchte gern einen Termin vereinbaren", "Passt es Ihnen am...?" e "Wäre es möglich, den Termin zu verschieben?".' },
      { day: 6, storageKey: 'de_semana-05_day_6', title: 'Dia 6: O Trio da Cortesia ("Ich würde / Ich hätte gern / Könnten Sie")', description: 'Grave 6 pedidos e sugestões super educados usando o Konjunktiv II em situações de restaurante, trabalho e viagem.' },
      { day: 7, storageKey: 'de_semana-05_day_7', title: 'Dia 7: Checkpoint A2 (Passado, Presente e Futuro Conectados!)', description: 'Grave um áudio de 3 minutos contando: 1) O que você fez nos últimos dias (Perfekt), 2) Como está sua rotina hoje (Präsens + V2) e 3) Quais são seus planos e compromissos para a próxima semana (Futuro + Konjunktiv II)!', isCheckpoint: true }
    ],
    roleplayTitle: 'Prompt de Roleplay A2 (Agendando e Negociando Termine — 40 min/dia)',
    roleplayPrompt: `Act as a German friend (and later a receptionist at a German clinic) practicing scheduling, invitations, and polite negotiation (Level A2).
Part 1 (First 20 minutes — Inviting & Rescheduling with a Friend):
Invite me out for coffee or dinner this week. Whatever first day/time you suggest, tell me that if I'm busy, we can find another time so I have to practice declining politely ("Ich würde sehr gern, aber leider klappt es bei mir nicht...") and proposing an alternative ("Wie wäre es stattdessen mit...?").
Part 2 (Next 20 minutes — Formal Appointment / Termin):
Act as a receptionist in Munich. I need to schedule or reschedule an appointment ("einen Termin vereinbaren / verschieben") using polite Konjunktiv II chunks ("Ich hätte gern...", "Könnten Sie...", "Wäre es möglich...").
Correct any word order mistakes gently in Portuguese and ask me to repeat the sentence. Start Part 1 now!`
  }
];

export const DE_FLASHCARDS_1_5: FlashcardItem[] = [
  // Semana 01 (A0 - Fundação, Sein, Família e Sobrevivência)
  { id: 1, week: 1, module: 'A0-A1', front: 'Hallo! Guten Tag! Ich heiße Lucas und es freut mich.', back: 'Olá! Bom dia/Boa tarde! Eu me chamo Lucas e é um prazer. [Pronúncia: Ralô! Gúten Ták! Ích ráisse Lucas únt es fróit mích]' },
  { id: 2, week: 1, module: 'A0-A1', front: 'Ich komme aus Brasilien und ich wohne in São Paulo.', back: 'Eu venho do Brasil e moro em São Paulo. [Pronúncia: Ích kôme áus Bra-zí-li-en únt ích vône in...]' },
  { id: 3, week: 1, module: 'A0-A1', front: 'Ich bin dreißig Jahre alt.', back: 'Eu tenho 30 anos de idade. (Em alemão usa-se "Ich bin") [Pronúncia: Ích bin drái-ssig Iáre ált]' },
  { id: 4, week: 1, module: 'A0-A1', front: 'Wie geht es dir? / Wie geht es Ihnen?', back: 'Como vai você (informal)? / Como vai o(a) senhor(a) (formal)? [Pronúncia: Vii guêt es dír? / Vii guêt es Ínen?]' },
  { id: 5, week: 1, module: 'A0-A1', front: 'Mir geht es sehr gut, danke! Und dir?', back: 'Eu estou muito bem, obrigado(a)! E você? [Pronúncia: Mír guêt es zêr gút, dánke! Únt dír?]' },
  { id: 6, week: 1, module: 'A0-A1', front: 'Ich mag Kaffee, Musik und Sport sehr gern.', back: 'Eu gosto muito de café, música e esporte. [Pronúncia: Ích mák Káfe, Muzík únt Xpórt zêr guérn]' },
  { id: 7, week: 1, module: 'A0-A1', front: 'Ich spreche Portugiesisch und ein bisschen Deutsch.', back: 'Eu falo português e um pouquinho de alemão. [Pronúncia: Ích xpréche Por-tu-guí-zix únt áin bís-chen Dóitch]' },
  { id: 8, week: 1, module: 'A0-A1', front: 'Wie heißt das auf Deutsch?', back: 'Como se chama isto em alemão? [Pronúncia: Vii ráisst dás áuf Dóitch?]' },
  { id: 9, week: 1, module: 'A0-A1', front: 'Entschuldigung, können Sie mir bitte helfen?', back: 'Com licença, o(a) senhor(a) pode me ajudar, por favor? [Pronúncia: Ent-xúl-di-gung, kêu-nen Zii mír bíte rélfen?]' },
  { id: 10, week: 1, module: 'A0-A1', front: 'Können Sie bitte etwas langsamer sprechen?', back: 'O(A) senhor(a) pode falar um pouco mais devagar, por favor? [Pronúncia: Kêu-nen Zii bíte étvas láng-zamer xpréchen?]' },

  // Semana 02 (A0 -> A1 - Verbos Modais, Satzklammer, Horas e W-Fragen)
  { id: 11, week: 2, module: 'A0-A1', front: 'Ich möchte schnell und gut Deutsch lernen.', back: 'Eu gostaria de aprender alemão rápido e bem. (Verbo "lernen" no final!) [Pronúncia: Ích mêuchte xnél únt gút Dóitch lérnen]' },
  { id: 12, week: 2, module: 'A0-A1', front: 'Heute muss ich viel arbeiten und lernen.', back: 'Hoje eu preciso trabalhar e estudar muito. [Pronúncia: Rói-te mús ích fíil árbai-ten únt lérnen]' },
  { id: 13, week: 2, module: 'A0-A1', front: 'Ich muss jetzt leider gehen. Bis morgen!', back: 'Infelizmente eu preciso ir agora. Até amanhã! [Pronúncia: Ích mús iétst lái-der guê-en. Bís mórguen!]' },
  { id: 14, week: 2, module: 'A0-A1', front: 'Was möchtest du heute Abend machen?', back: 'O que você gostaria de fazer hoje à noite? [Pronúncia: Vás mêuch-test du rói-te Ábent márren?]' },
  { id: 15, week: 2, module: 'A0-A1', front: 'Ich kann schon viel verstehen, aber ich will besser sprechen.', back: 'Eu já consigo entender muito, mas quero falar melhor. [Pronúncia: Ích kán xôn fíil fer-xtê-en, áber ích víl bésser xpréchen]' },
  { id: 16, week: 2, module: 'A0-A1', front: 'Ich möchte bitte einen Kaffee mit Milch bestellen.', back: 'Eu gostaria de pedir um café com leite, por favor. [Pronúncia: Ích mêuchte bíte áinen Káfe mít Mílch be-xtélen]' },
  { id: 17, week: 2, module: 'A0-A1', front: 'Wie viel kostet das? Kann ich mit Karte bezahlen?', back: 'Quanto custa isto? Posso pagar com cartão? [Pronúncia: Vii fíil kóstet dás? Kán ích mít Kárte be-tsá-len?]' },
  { id: 18, week: 2, module: 'A0-A1', front: 'Es ist acht Uhr. / Es ist halb neun.', back: 'São oito horas. / São oito e meia (halb neun = meia hora para as 9!). [Pronúncia: Es íst árrt Úr / Es íst rálp nóin]' },
  { id: 19, week: 2, module: 'A0-A1', front: 'Warum lernst du Deutsch? Weil ich in Deutschland arbeiten möchte.', back: 'Por que você aprende alemão? Porque eu gostaria de trabalhar na Alemanha. [Pronúncia: Va-rúm lérnst du Dóitch? Váil ích in Dóitch-lant árbai-ten mêuchte]' },

  // Semana 03 (A1 -> A2 - Rotina, Verbos Separáveis, Regra V2 e Conectores)
  { id: 20, week: 3, module: 'A1-B1', front: 'Unter der Woche stehe ich normalerweise um sieben Uhr auf.', back: 'Durante a semana, eu geralmente me levanto às sete horas. (aufstehen + V2) [Pronúncia: Únter der Vó-che xtê-e ích nor-má-ler-vaize úm zíiben Úr áuf]' },
  { id: 21, week: 3, module: 'A1-B1', front: 'Zuerst mache ich mir einen starken Kaffee.', back: 'Primeiro, eu faço um café forte para mim. (Inversão V2: mache ich) [Pronúncia: Tsu-êrst márre ích mír áinen xtárken Káfe]' },
  { id: 22, week: 3, module: 'A1-B1', front: 'Meine Arbeit fängt jeden Morgen um neun Uhr an.', back: 'Meu trabalho começa todas as manhãs às nove horas. (anfangen) [Pronúncia: Máine Árbait fénkt iêden Mórguen úm nóin Úr án]' },
  { id: 23, week: 3, module: 'A1-B1', front: 'Gegen achtzehn Uhr höre ich mit der Arbeit auf.', back: 'Por volta das 18h, eu paro de trabalhar / encerro o trabalho. (aufhören) [Pronúncia: Guê-guen árrt-tsên Úr rêu-re ích mít der Árbait áuf]' },
  { id: 24, week: 3, module: 'A1-B1', front: 'Nach der Arbeit kaufe ich im Supermarkt ein.', back: 'Depois do trabalho, eu faço compras no supermercado. (einkaufen) [Pronúncia: Nárr der Árbait káu-fe ích im Zú-per-márkt áin]' },
  { id: 25, week: 3, module: 'A1-B1', front: 'In meiner Freizeit interessiere ich mich sehr für Musik.', back: 'No meu tempo livre, eu me interesso muito por música. [Pronúncia: In mái-ner Frái-tsait in-te-re-síi-re ích mích zêr fiuur Muzík]' },
  { id: 26, week: 3, module: 'A1-B1', front: 'Es kommt auf den Tag an, aber meistens arbeite ich von zu Hause.', back: 'Depende do dia, mas na maioria das vezes trabalho de casa. [Pronúncia: Es kómt áuf dên Ták án, áber máis-tens...]' },
  { id: 27, week: 3, module: 'A1-B1', front: 'Ich arbeite viel, aber mein Job macht mir großen Spaß.', back: 'Eu trabalho bastante, mas meu emprego me diverte muito. [Pronúncia: Ích árbai-te fíil, áber máin Djóp márrt mír grôssen Xpáss]' },

  // Semana 04 (A2 - Passado Falado: Perfekt + war/hatte)
  { id: 28, week: 4, module: 'A1-B1', front: 'Letztes Wochenende war sehr schön und wir hatten viel Spaß.', back: 'O último fim de semana foi muito bonito e nós nos divertimos muito. [Pronúncia: Léts-tes Vó-chen-énde vár zêr xêun únt víir ráten fíil Xpáss]' },
  { id: 29, week: 4, module: 'A1-B1', front: 'Was hast du am Wochenende gemacht?', back: 'O que você fez no fim de semana? [Pronúncia: Vás rást du ám Vó-chen-énde gue-márrt?]' },
  { id: 30, week: 4, module: 'A1-B1', front: 'Gestern habe ich bis spät gearbeitet und danach gekocht.', back: 'Ontem eu trabalhei até tarde e depois cozinhei. [Pronúncia: Guéstern rábe ích bís xpêt gue-árbai-tet únt da-nárr gue-kórrt]' },
  { id: 31, week: 4, module: 'A1-B1', front: 'Heute Morgen bin ich schon um sechs Uhr aufgestanden.', back: 'Hoje de manhã eu já me levantei às seis horas. (Auxiliar SEIN!) [Pronúncia: Rói-te Mórguen bin ích xôn úm zéks Úr áuf-gue-xtánden]' },
  { id: 32, week: 4, module: 'A1-B1', front: 'Ich bin mit dem Zug nach München gefahren.', back: 'Eu fui de trem para Munique. (Deslocamento = bin gefahren) [Pronúncia: Ích bin mít dêm Tsúk nárr Múin-chen gue-fá-ren]' },
  { id: 33, week: 4, module: 'A1-B1', front: 'Am Sonntag bin ich den ganzen Tag zu Hause geblieben.', back: 'No domingo eu fiquei o dia inteiro em casa. (bleiben usa SEIN!) [Pronúncia: Ám Zón-ták bin ích dên gántsen Ták tsu Ráuze gue-blíi-ben]' },
  { id: 34, week: 4, module: 'A1-B1', front: 'Leider hat es nicht so geklappt wie geplant.', back: 'Infelizmente não deu certo como planejado. [Pronúncia: Lái-der rát es nícht zô gue-klápt vii gue-plánt]' },
  { id: 35, week: 4, module: 'A1-B1', front: 'Am Ende hat es sich total gelohnt!', back: 'No final, valeu totalmente a pena! [Pronúncia: Ám Énde rát es zích to-tál gue-lônt!]' },

  // Semana 05 (A2 - Futuro, Planos, Termine e Cortesia Konjunktiv II)
  { id: 36, week: 5, module: 'A1-B1', front: 'Was hast du dieses Wochenende vor?', back: 'O que você tem planejado para este fim de semana? (vorhaben) [Pronúncia: Vás rást du dii-zes Vó-chen-énde fór?]' },
  { id: 37, week: 5, module: 'A1-B1', front: 'Nächsten Monat habe ich vor, eine Reise zu machen.', back: 'No mês que vem, pretendo fazer uma viagem. [Pronúncia: Néch-sten Mô-nat rábe ích fór, áine Ráize tsu márren]' },
  { id: 38, week: 5, module: 'A1-B1', front: 'Ich freue mich schon sehr auf das Wochenende!', back: 'Eu já estou muito ansioso(a)/animado(a) pelo fim de semana! [Pronúncia: Ích frói-e mích xôn zêr áuf dás Vó-chen-énde!]' },
  { id: 39, week: 5, module: 'A1-B1', front: 'Keine Sorge, ich kümmere mich darum und gebe dir Bescheid.', back: 'Não se preocupe, eu cuido disso e te aviso. [Pronúncia: Kái-ne Zór-gue, ích kíu-me-re mích da-rúm únt guê-be dír Be-xáit]' },
  { id: 40, week: 5, module: 'A1-B1', front: 'Passt es dir am Freitag um vierzehn Uhr?', back: 'Funciona / Serve para você na sexta às 14 horas? [Pronúncia: Pást es dír ám Frái-ták úm fír-tsên Úr?]' },
  { id: 41, week: 5, module: 'A1-B1', front: 'Ich würde sehr gern mitkommen, aber leider klappt es heute nicht.', back: 'Eu adoraria ir junto, mas infelizmente hoje não dá certo. [Pronúncia: Ích víur-de zêr guérn mít-kômen, áber lái-der klápt es rói-te nícht]' },
  { id: 42, week: 5, module: 'A1-B1', front: 'Wäre es möglich, den Termin auf morgen zu verschieben?', back: 'Seria possível remarcar/adiar o compromisso para amanhã? [Pronúncia: Vê-re es mêu-glich, dên Ter-mín áuf mórguen tsu fer-xíi-ben?]' }
];
