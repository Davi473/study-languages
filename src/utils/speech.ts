export type SpeechLang = 'en-US' | 'de-DE';

const PREFERRED_VOICE_NAMES: Record<SpeechLang, string[]> = {
  'en-US': ['Natural', 'Google', 'Samantha'],
  'de-DE': ['Natural', 'Google', 'Anna', 'Markus', 'Katja']
};

/**
 * Speaks a text using the browser's speech synthesis in the given language.
 */
export function speak(text: string, lang: SpeechLang, rate = 1.0, onEnd?: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  window.speechSynthesis.cancel();

  // Remove bracketed pronunciation hints or placeholders like [profissão] or [...]
  const cleanText = text
    .replace(/\[.*?\]/g, '')
    .replace(/\.\.\./g, '')
    .trim();

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = lang;
  utterance.rate = rate;

  const prefix = lang.split('-')[0];
  const voices = window.speechSynthesis.getVoices();
  const preferredVoice =
    voices.find((v) => v.lang === lang && PREFERRED_VOICE_NAMES[lang].some((n) => v.name.includes(n))) ||
    voices.find((v) => v.lang.startsWith(lang)) ||
    voices.find((v) => v.lang.startsWith(prefix));

  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  utterance.onend = () => {
    if (onEnd) onEnd();
  };
  utterance.onerror = () => {
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);
}

export function speakEnglish(text: string, rate = 1.0, onEnd?: () => void) {
  speak(text, 'en-US', rate, onEnd);
}

export function speakGerman(text: string, rate = 0.95, onEnd?: () => void) {
  speak(text, 'de-DE', rate, onEnd);
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
