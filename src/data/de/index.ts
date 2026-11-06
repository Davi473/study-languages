import type { WeekData, FlashcardItem } from '../curriculum';
import type { ChallengeModel } from '../challengeModels';
import { DE_WEEKS_1_5, DE_FLASHCARDS_1_5 } from './weeks1to5';
import { DE_WEEKS_6_10, DE_FLASHCARDS_6_10 } from './weeks6to10';
import { DE_MODELS_1_5 } from './models1to5';
import { DE_MODELS_6_10 } from './models6to10';

/**
 * Plano de Alemão A0 → B1 (10 semanas).
 * Observação: nos tipos compartilhados (ChunkItem / ChallengeModel) o campo `en`
 * guarda o texto no idioma-alvo — aqui, alemão.
 */
export const DE_WEEKS_DATA: WeekData[] = [...DE_WEEKS_1_5, ...DE_WEEKS_6_10];

export const DE_FLASHCARDS: FlashcardItem[] = [...DE_FLASHCARDS_1_5, ...DE_FLASHCARDS_6_10];

export const DE_CHALLENGE_MODELS: Record<string, ChallengeModel[]> = {
  ...DE_MODELS_1_5,
  ...DE_MODELS_6_10
};

export const DE_ROUTINE_BLOCKS = [
  {
    id: 'chunks',
    block: 'Bloco 1 • Parte A',
    title: 'Aquecimento & Chunks no Flashcards Deluxe',
    minutes: 20,
    color: 'indigo',
    steps: [
      'Estudar e repetir em voz alta os 25 chunks da semana no Flashcards Deluxe (frente em português → fale em alemão) ou no Estúdio Interativo.',
      'Ouvir a pronúncia nativa (de-DE) de cada chunk e imitar os sons novos: ch, ü, ö, ä, ei/ie e o R gutural.',
      'Criar 3 frases reais sobre a sua própria vida usando os blocos novos — sempre com o verbo na 2ª posição.'
    ]
  },
  {
    id: 'shadowing',
    block: 'Bloco 1 • Parte B',
    title: 'Input Compreensível + Técnica de Shadowing',
    minutes: 40,
    color: 'indigo',
    steps: [
      '15 min: Ler e ouvir o Script de Shadowing da semana entendendo 100% do sentido e observando a posição dos verbos (Satzklammer).',
      '25 min: Fazer o Shadowing ativo (repetir em voz alta junto com o áudio, imitando ritmo, melodia e entonação do alemão).'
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
      '5 min: Gravar um áudio de 3 a 5 minutos respondendo ao desafio do dia em alemão usando o gravador integrado.',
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
      'Copiar o Prompt de Roleplay da semana e colar no ChatGPT Voice, Gemini Live ou usar com um parceiro de Tandem.',
      'Foco em velocidade de resposta: responder em menos de 2 segundos usando Füllwörter ("Also...", "Na ja...", "Moment mal...").'
    ]
  }
];

export const DE_GOLDEN_RULES = [
  {
    title: 'Proibido estudar em silêncio',
    desc: 'Se a sua boca não está se mexendo, você está treinando leitura, não fala. Sons como "ch", "ü" e "ö" não existem em português: eles só ficam naturais com repetição motora em voz alta.'
  },
  {
    title: 'Use a Regra dos 2 Segundos',
    desc: 'Quando alguém (ou a IA) fizer uma pergunta, comece a responder em até 2 segundos usando um starter ("Also, ehrlich gesagt...", "Gute Frage..."). Isso impede seu cérebro de abrir o "tradutor mental" do português.'
  },
  {
    title: 'Não pare a frase por causa de uma palavra (nem do artigo)',
    desc: 'Esqueceu se é der, die ou das? Escolha um e continue falando! Esqueceu "Mixer"? Diga "das Gerät für Saft in der Küche". Fluência vem antes da perfeição — isso é o que define um falante B1.'
  }
];
