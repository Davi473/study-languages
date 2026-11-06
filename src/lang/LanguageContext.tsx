import React, { createContext, useContext } from 'react';
import {
  WEEKS_DATA,
  ROUTINE_BLOCKS,
  GOLDEN_RULES,
  INITIAL_FLASHCARDS,
  WeekData,
  FlashcardItem
} from '../data/curriculum';
import { CHALLENGE_MODELS, ChallengeModel } from '../data/challengeModels';
import {
  DE_WEEKS_DATA,
  DE_ROUTINE_BLOCKS,
  DE_GOLDEN_RULES,
  DE_FLASHCARDS,
  DE_CHALLENGE_MODELS
} from '../data/de';
import { speak, SpeechLang } from '../utils/speech';

export type LangCode = 'en' | 'de';

export interface LanguageConfig {
  code: LangCode;
  /** Caminho base da URL (ex: /ingles) */
  basePath: string;
  speechLang: SpeechLang;
  /** Nome do idioma em português (ex: "Inglês") */
  name: string;
  /** Nome do idioma em minúsculas para frases (ex: "inglês") */
  nameLower: string;
  flag: string;
  brandTitle: string;
  documentTitle: string;
  weeks: WeekData[];
  routineBlocks: typeof ROUTINE_BLOCKS;
  goldenRules: typeof GOLDEN_RULES;
  flashcards: FlashcardItem[];
  challengeModels: Record<string, ChallengeModel[]>;
  /** Chave do localStorage para cartões dominados */
  masteredStorageKey: string;
  /** Prefixo das chaves de progresso (desafios diários) */
  progressPrefix: string;
  /** URL de download do deck no servidor (se houver). Sem URL, o deck é gerado no navegador. */
  deckDownloadUrl?: string;
  deckCsvUrl?: string;
  deckName: string;
  deckFileName: string;
  /** Texto usado no fallback de modelos quando o chunk tem [placeholder] */
  placeholderFallback: string;
  speak: (text: string, rate?: number, onEnd?: () => void) => void;
}

export const LANGUAGES: Record<LangCode, LanguageConfig> = {
  en: {
    code: 'en',
    basePath: '/ingles',
    speechLang: 'en-US',
    name: 'Inglês',
    nameLower: 'inglês',
    flag: '🇺🇸',
    brandTitle: 'English Mastery',
    documentTitle: 'English Mastery A0 → B1 | Plataforma Intensiva de 10 Semanas',
    weeks: WEEKS_DATA,
    routineBlocks: ROUTINE_BLOCKS,
    goldenRules: GOLDEN_RULES,
    flashcards: INITIAL_FLASHCARDS,
    challengeModels: CHALLENGE_MODELS,
    masteredStorageKey: 'en_b1_mastered_cards',
    progressPrefix: 'en_',
    deckDownloadUrl: '/flashcards-deluxe-a1-b1.txt',
    deckCsvUrl: '/flashcards-deluxe-a1-b1.csv',
    deckName: 'English Mastery A0 -> B1',
    deckFileName: 'flashcards-deluxe-a1-b1.txt',
    placeholderFallback: 'something nice',
    speak: (text, rate = 1.0, onEnd) => speak(text, 'en-US', rate, onEnd)
  },
  de: {
    code: 'de',
    basePath: '/alemao',
    speechLang: 'de-DE',
    name: 'Alemão',
    nameLower: 'alemão',
    flag: '🇩🇪',
    brandTitle: 'Deutsch Mastery',
    documentTitle: 'Deutsch Mastery A0 → B1 | Plataforma Intensiva de Alemão em 10 Semanas',
    weeks: DE_WEEKS_DATA,
    routineBlocks: DE_ROUTINE_BLOCKS,
    goldenRules: DE_GOLDEN_RULES,
    flashcards: DE_FLASHCARDS,
    challengeModels: DE_CHALLENGE_MODELS,
    masteredStorageKey: 'de_b1_mastered_cards',
    progressPrefix: 'de_',
    deckName: 'Deutsch Mastery A0 -> B1',
    deckFileName: 'deutsch-flashcards-deluxe-a0-b1.txt',
    placeholderFallback: 'etwas',
    speak: (text, rate = 0.95, onEnd) => speak(text, 'de-DE', rate, onEnd)
  }
};

export function getLanguageFromPath(pathname: string): LangCode | null {
  const first = pathname.split('/').filter(Boolean)[0]?.toLowerCase();
  if (first === 'ingles' || first === 'english' || first === 'en') return 'en';
  if (first === 'alemao' || first === 'deutsch' || first === 'de') return 'de';
  return null;
}

const LanguageContext = createContext<LanguageConfig>(LANGUAGES.en);

export const LanguageProvider: React.FC<{ lang: LangCode; children: React.ReactNode }> = ({
  lang,
  children
}) => <LanguageContext.Provider value={LANGUAGES[lang]}>{children}</LanguageContext.Provider>;

export function useLang(): LanguageConfig {
  return useContext(LanguageContext);
}
