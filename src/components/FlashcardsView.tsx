import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Volume2,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Search,
  Download,
  CheckCircle2,
  Sparkles,
  Copy,
  Check,
  Table,
  LayoutGrid,
  HelpCircle,
  Smartphone,
  Mic,
  Square,
  CheckCheck
} from 'lucide-react';
import { FlashcardItem, CourseModule, formatWeekNum } from '../data/curriculum';
import { stopSpeaking } from '../utils/speech';
import { useLang } from '../lang/LanguageContext';

interface WordEval {
  original: string;
  status: 'correct' | 'close' | 'missed';
}

function cleanWord(w: string): string {
  return w
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

function extractCleanPortuguese(backText: string): string {
  return backText
    .replace(/\[.*?\]/g, '')
    .replace(/\(.*?\)/g, '')
    .trim();
}

function extractCleanTarget(frontText: string): string {
  return frontText
    .replace(/\[.*?\]/g, '')
    .replace(/\.\.\./g, '')
    .trim();
}

function evaluateSpokenCard(targetSentence: string, spokenSentence: string) {
  const cleanTarget = extractCleanTarget(targetSentence);
  const rawWords = cleanTarget.split(/\s+/).filter((w) => cleanWord(w).length > 0);
  if (rawWords.length === 0) {
    return { words: [] as WordEval[], accuracy: 0, isPassed: false };
  }

  const spokenTokens = spokenSentence
    .split(/\s+/)
    .map(cleanWord)
    .filter(Boolean);
  const spokenSet = new Set(spokenTokens);

  let score = 0;
  const words: WordEval[] = rawWords.map((orig) => {
    const c = cleanWord(orig);
    if (!c || spokenSet.has(c)) {
      score += 1;
      return { original: orig, status: 'correct' };
    }
    const isClose = spokenTokens.some((sp) => {
      const maxLen = Math.max(c.length, sp.length);
      return maxLen > 3 && levenshtein(c, sp) <= (maxLen >= 6 ? 2 : 1);
    });
    if (isClose) {
      score += 0.75;
      return { original: orig, status: 'close' };
    }
    return { original: orig, status: 'missed' };
  });

  const accuracy = Math.min(100, Math.round((score / rawWords.length) * 100));
  return {
    words,
    accuracy,
    isPassed: accuracy >= 70
  };
}

export const FlashcardsView: React.FC = () => {
  const lang = useLang();
  const [selectedModule, setSelectedModule] = useState<'all' | CourseModule>('all');
  const [selectedWeek, setSelectedWeek] = useState<number | 'all'>('all');
  const [search, setSearch] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledIds, setShuffledIds] = useState<number[] | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [showImportGuide, setShowImportGuide] = useState(false);
  const [copiedTsv, setCopiedTsv] = useState(false);
  const [copiedVoiceTsv, setCopiedVoiceTsv] = useState(false);

  // Voice validation mode ("Português na frente -> Falar idioma alvo para marcar certo")
  const [voiceMode, setVoiceMode] = useState<boolean>(true);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [spokenText, setSpokenText] = useState<string>('');
  const [interimText, setInterimText] = useState<string>('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [evalResult, setEvalResult] = useState<ReturnType<typeof evaluateSpokenCard> | null>(null);

  const recognitionRef = useRef<any>(null);
  const advanceTimerRef = useRef<any>(null);

  const [masteredIds, setMasteredIds] = useState<Record<number, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem(lang.masteredStorageKey) || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      setMasteredIds(JSON.parse(localStorage.getItem(lang.masteredStorageKey) || '{}'));
    } catch {
      setMasteredIds({});
    }
    setCurrentIndex(0);
    setIsFlipped(false);
    setShuffledIds(null);
  }, [lang.masteredStorageKey]);

  const filteredCards = useMemo(() => {
    let list = lang.flashcards.filter((c) => {
      const matchModule = selectedModule === 'all' || c.module === selectedModule;
      const matchWeek = selectedWeek === 'all' || c.week === selectedWeek;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q || c.front.toLowerCase().includes(q) || c.back.toLowerCase().includes(q);
      return matchModule && matchWeek && matchSearch;
    });

    if (shuffledIds) {
      const orderMap = new Map(shuffledIds.map((id, idx) => [id, idx]));
      list = [...list].sort((a, b) => (orderMap.get(a.id) ?? 0) - (orderMap.get(b.id) ?? 0));
    }
    return list;
  }, [lang.flashcards, selectedModule, selectedWeek, search, shuffledIds]);

  const activeCard: FlashcardItem | undefined =
    filteredCards[currentIndex] || filteredCards[0];

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
  };

  useEffect(() => {
    stopListening();
    setSpokenText('');
    setInterimText('');
    setSpeechError(null);
    setEvalResult(null);
    setIsFlipped(false);
    return () => clearTimeout(advanceTimerRef.current);
  }, [currentIndex, activeCard?.id, lang.code]);

  const markCardMastered = (id: number) => {
    setMasteredIds((prev) => {
      const next = { ...prev, [id]: true };
      localStorage.setItem(lang.masteredStorageKey, JSON.stringify(next));
      return next;
    });
  };

  const toggleMastered = (id: number) => {
    const next = { ...masteredIds, [id]: !masteredIds[id] };
    setMasteredIds(next);
    localStorage.setItem(lang.masteredStorageKey, JSON.stringify(next));
  };

  const startListening = () => {
    if (!activeCard) return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError(
        'Seu navegador não suporta reconhecimento de voz Web Speech. Use Google Chrome, Edge ou Safari.'
      );
      return;
    }

    stopSpeaking();
    stopListening();
    setSpeechError(null);
    setSpokenText('');
    setInterimText('');
    setEvalResult(null);

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = lang.speechLang;
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onstart = () => setIsListening(true);

      recognition.onresult = (event: any) => {
        let interim = '';
        let final = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const res = event.results[i];
          if (res.isFinal) {
            final += res[0].transcript;
          } else {
            interim += res[0].transcript;
          }
        }
        if (interim) setInterimText(interim);
        if (final) {
          const full = final.trim();
          setSpokenText(full);
          setInterimText('');
          const resEval = evaluateSpokenCard(activeCard.front, full);
          setEvalResult(resEval);
          if (resEval.isPassed) {
            markCardMastered(activeCard.id);
            lang.speak(activeCard.front, 1.0);
            if (autoAdvance) {
              clearTimeout(advanceTimerRef.current);
              advanceTimerRef.current = setTimeout(() => {
                setCurrentIndex((i) => Math.min(filteredCards.length - 1, i + 1));
              }, 1800);
            }
          }
        }
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setSpeechError('Permissão de microfone negada. Libere o microfone na barra de endereço.');
        } else if (event.error !== 'no-speech') {
          setSpeechError(`Erro no microfone: ${event.error}`);
        }
      };

      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      setIsListening(false);
      setSpeechError(`Não foi possível iniciar o microfone: ${err.message || err}`);
    }
  };

  const toggleListening = () => {
    if (isListening) stopListening();
    else startListening();
  };

  // Keyboard shortcuts for study stage
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === ' ') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(filteredCards.length - 1, i + 1));
        setIsFlipped(false);
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
        setIsFlipped(false);
      } else if (e.key.toLowerCase() === 'v' || e.key.toLowerCase() === 'm') {
        e.preventDefault();
        toggleListening();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredCards.length, isListening, activeCard]);

  const handleShuffle = () => {
    const ids = lang.flashcards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledIds(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const generateStandardTsv = () => {
    const header = [
      `*\tname\t${lang.deckName}`,
      `*\tvoice-1\t${lang.speechLang}`,
      '*\tvoice-2\tpt-BR',
      'Text 1\tText 2\tCategory 1\tCategory 2'
    ];
    const rows = filteredCards.map(
      (c) => `${c.front}\t${c.back}\tSemana ${formatWeekNum(c.week)}\t${c.module}`
    );
    return [...header, ...rows].join('\n');
  };

  const generateVoiceSpellingTsv = () => {
    const header = [
      `*\tname\t${lang.deckName} (PT -> Falar em ${lang.name})`,
      '*\tvoice-1\tpt-BR',
      `*\tvoice-2\t${lang.speechLang}`,
      'Text 1\tText 2\tText 3\tCategory 1\tCategory 2'
    ];
    const rows = filteredCards.map(
      (c) =>
        `${extractCleanPortuguese(c.back)}\t${extractCleanTarget(c.front)}\t${c.back}\tSemana ${formatWeekNum(c.week)}\t${c.module}`
    );
    return [...header, ...rows].join('\n');
  };

  const handleCopyFlashcardsDeluxeText = () => {
    navigator.clipboard.writeText(generateStandardTsv());
    setCopiedTsv(true);
    setTimeout(() => setCopiedTsv(false), 2500);
  };

  const handleCopyVoiceSpellingText = () => {
    navigator.clipboard.writeText(generateVoiceSpellingTsv());
    setCopiedVoiceTsv(true);
    setTimeout(() => setCopiedVoiceTsv(false), 2500);
  };

  const handleDownloadTxt = (voiceSpelling = false) => {
    const content = voiceSpelling ? generateVoiceSpellingTsv() : generateStandardTsv();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = voiceSpelling ? `voz-pt-${lang.deckFileName}` : lang.deckFileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalCards = lang.flashcards.length;
  const masteredCount = Object.values(masteredIds).filter(Boolean).length;
  const baseCount = lang.flashcards.filter((c) => c.module === 'A0-A1').length;
  const fluencyCount = lang.flashcards.filter((c) => c.module === 'A1-B1').length;

  return (
    <div className="view-container">
      <header className="hero-banner compact">
        <div className="hero-badge-row">
          <span className="pill-badge indigo">
            <Smartphone size={14} /> {lang.flag} Flashcards Deluxe • {totalCards} Chunks de {lang.name} (A0 → B1)
          </span>
          <span className="pill-badge emerald">
            <CheckCircle2 size={14} /> {masteredCount}/{totalCards} Dominados (
            {totalCards > 0 ? Math.round((masteredCount / totalCards) * 100) : 0}%)
          </span>
          <span className="pill-badge teal">
            <Mic size={14} /> Fale em {lang.name} p/ Validar
          </span>
        </div>
        <h1>
          {lang.flag} Flashcards Deluxe Studio & Treinador por Voz ({lang.name} A0 → B1)
        </h1>
        <p className="hero-subtitle">
          Veja a frase em <strong>Português</strong> e <strong>fale em {lang.name}</strong> no microfone para marcar o cartão como certo automaticamente, ou alterne para o modo clássico de repetição espaçada (<code>Espaço</code> para virar, <code>V</code> para falar e <code>←</code> <code>→</code> para avançar).
        </p>

        <div className="deluxe-export-bar">
          <button
            type="button"
            onClick={() => handleDownloadTxt(true)}
            className="btn-primary"
          >
            <Download size={16} />
            <span>Baixar Deck PT ➔ Falar {lang.name} (.txt)</span>
          </button>
          <button
            type="button"
            onClick={handleCopyVoiceSpellingText}
            className="btn-secondary"
          >
            {copiedVoiceTsv ? <Check size={16} /> : <Copy size={16} />}
            <span>
              {copiedVoiceTsv
                ? 'Deck PT ➔ Voz Copiado! ✓'
                : `Copiar Deck (PT ➔ Falar ${lang.name})`}
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleDownloadTxt(false)}
            className="btn-ghost"
          >
            <Download size={15} />
            <span>Deck Clássico ({lang.name} ➔ PT)</span>
          </button>
          <button
            type="button"
            onClick={handleCopyFlashcardsDeluxeText}
            className="btn-ghost"
          >
            {copiedTsv ? <Check size={15} /> : <Copy size={15} />}
            <span>{copiedTsv ? 'Copiado! ✓' : 'Copiar Clássico'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowImportGuide(!showImportGuide)}
            className="btn-ghost"
          >
            <HelpCircle size={15} />
            <span>Como Falar no App do Celular?</span>
          </button>
        </div>

        {showImportGuide && (
          <div className="deluxe-guide-box">
            <h3>
              📲 Como configurar o Flashcards Deluxe para mostrar Português e marcar certo ao falar em {lang.name}:
            </h3>
            <ol>
              <li>
                <strong>1. Importe o Deck "PT ➔ Falar {lang.name}":</strong> Clique em{' '}
                <em>"Baixar Deck PT ➔ Falar {lang.name} (.txt)"</em> ou{' '}
                <em>"Copiar Deck (PT ➔ Falar {lang.name})"</em> acima. Nele, o{' '}
                <code>Text 1</code> já é a frase limpa em Português e o <code>Text 2</code> é a frase exata em {lang.name}.
              </li>
              <li>
                <strong>2. Ative o Modo Spelling (Digitação):</strong> No app{' '}
                <strong>Flashcards Deluxe</strong>, abra o baralho e toque na engrenagem ⚙️ (
                <em>Deck Options</em>) → <code>Spelling</code> → mude para <strong>ON</strong>.
              </li>
              <li>
                <strong>3. Configure a Validação Inteligente:</strong> Em{' '}
                <code>Side to Spell</code> escolha <strong>Side 2 ({lang.name})</strong> e ative{' '}
                <strong>Ignore Case: ON</strong> e <strong>Ignore Punctuation: ON</strong>.
              </li>
              <li>
                <strong>4. Responda Falando pelo Microfone:</strong> Quando aparecer a frase em português, toque no <strong>microfone 🎙️ do teclado</strong> do seu celular (com o teclado no idioma <strong>{lang.name} / {lang.speechLang}</strong>) e fale a frase!
              </li>
            </ol>
          </div>
        )}
      </header>

      {/* Study Mode Switcher Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '1rem',
          padding: '0.85rem 1.15rem',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Modo de Estudo do Cartão:</span>
          <button
            type="button"
            onClick={() => {
              setVoiceMode(true);
              setIsFlipped(false);
            }}
            className={`filter-chip ${voiceMode ? 'active' : ''}`}
          >
            🎙️ Falar em {lang.name} p/ Marcar Certo (Frente em Português)
          </button>
          <button
            type="button"
            onClick={() => {
              setVoiceMode(false);
              setIsFlipped(false);
            }}
            className={`filter-chip ${!voiceMode ? 'active' : ''}`}
          >
            🔄 Clássico ({lang.name} na Frente ➔ Tradução no Verso)
          </button>
        </div>

        {voiceMode && (
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              cursor: 'pointer'
            }}
          >
            <input
              type="checkbox"
              checked={autoAdvance}
              onChange={(e) => setAutoAdvance(e.target.checked)}
            />
            Avançar automaticamente ao acertar
          </label>
        )}
      </div>

      {/* Interactive 3D Flashcard Stage */}
      {activeCard ? (
        <div className="flashcard-stage">
          <div
            className={`flashcard-3d ${isFlipped ? 'flipped' : ''} ${
              evalResult?.isPassed ? 'success-glow' : ''
            }`}
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <div className="flashcard-face front">
              <div className="flashcard-top-bar">
                <span className="card-week-tag">
                  Semana {formatWeekNum(activeCard.week)} ({activeCard.module}) •{' '}
                  {voiceMode
                    ? `🇵🇹 Português (Fale em ${lang.name})`
                    : `${lang.flag} Text 1 (${lang.name})`}{' '}
                  • #{activeCard.id}
                </span>
                <div className="card-top-actions" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => lang.speak(activeCard.front, 1.0)}
                    className="icon-btn indigo"
                    title={`Ouvir pronúncia em ${lang.nameLower} (1.0x)`}
                  >
                    <Volume2 size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => lang.speak(activeCard.front, 0.8)}
                    className="icon-btn ghost"
                    title="Ouvir devagar (0.8x)"
                  >
                    0.8x
                  </button>
                </div>
              </div>

              <div className="flashcard-main-text">
                {voiceMode ? (
                  <>
                    <p className="en-phrase">"{extractCleanPortuguese(activeCard.back)}"</p>
                    <p
                      style={{
                        marginTop: '0.6rem',
                        fontSize: '0.92rem',
                        color: 'var(--text-muted)'
                      }}
                    >
                      🎙️ Clique no microfone abaixo (ou aperte <code>V</code>) e fale esta frase em{' '}
                      <strong>{lang.name}</strong>!
                    </p>
                  </>
                ) : (
                  <p className="en-phrase">"{activeCard.front}"</p>
                )}
              </div>

              <div className="flashcard-footer-hint">
                <RotateCw size={14} />
                <span>
                  Clique no cartão (ou aperte Espaço) para{' '}
                  {voiceMode
                    ? `espiar a resposta em ${lang.name} e a pronúncia`
                    : 'ver Text 2 (Tradução e Pronúncia)'}
                </span>
              </div>
            </div>

            <div className="flashcard-face back">
              <div className="flashcard-top-bar">
                <span className="card-week-tag teal">
                  {lang.flag} Resposta em {lang.name} & Dica de Pronúncia
                </span>
                <div className="card-top-actions" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => lang.speak(activeCard.front, 1.0)}
                    className="icon-btn indigo"
                  >
                    <Volume2 size={18} />
                  </button>
                </div>
              </div>

              <div className="flashcard-main-text">
                <p className="en-phrase-sub">"{activeCard.front}"</p>
                <p className="pt-phrase">{activeCard.back}</p>
              </div>

              <div className="flashcard-footer-hint">
                <Sparkles size={14} />
                <span>Repita em voz alta 3 vezes antes de avançar!</span>
              </div>
            </div>
          </div>

          {/* Voice Recognition Bar when in Voice Mode */}
          {voiceMode && (
            <div
              style={{
                marginTop: '1rem',
                padding: '1.15rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '14px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.75rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button
                  type="button"
                  onClick={toggleListening}
                  className={isListening ? 'listening-pulse' : ''}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.8rem 1.5rem',
                    borderRadius: '999px',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    background: isListening ? '#dc2626' : 'var(--primary)',
                    color: '#fff',
                    boxShadow: isListening
                      ? '0 0 20px rgba(220, 38, 38, 0.45)'
                      : '0 6px 18px rgba(79, 70, 229, 0.28)'
                  }}
                >
                  {isListening ? <Square size={18} /> : <Mic size={18} />}
                  <span>
                    {isListening
                      ? `Ouvindo em ${lang.name}... (Clique p/ parar)`
                      : `🎙️ Falar em ${lang.name} para Validar (Tecla V)`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => lang.speak(activeCard.front, 0.9)}
                  className="btn-secondary"
                >
                  <Volume2 size={16} />
                  <span>Ouvir Resposta ({lang.speechLang})</span>
                </button>
              </div>

              {speechError && (
                <div style={{ color: 'var(--danger)', fontSize: '0.86rem' }}>⚠️ {speechError}</div>
              )}

              {interimText && (
                <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.92rem' }}>
                  Ouvindo: "{interimText}..."
                </div>
              )}

              {evalResult && (
                <div
                  style={{
                    width: '100%',
                    padding: '0.9rem 1rem',
                    borderRadius: '10px',
                    background: evalResult.isPassed
                      ? 'rgba(5, 150, 105, 0.1)'
                      : 'rgba(217, 119, 6, 0.1)',
                    border: `1px solid ${
                      evalResult.isPassed ? 'rgba(5, 150, 105, 0.35)' : 'rgba(217, 119, 6, 0.35)'
                    }`
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      marginBottom: '0.45rem'
                    }}
                  >
                    <strong
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: evalResult.isPassed ? 'var(--emerald)' : 'var(--amber)'
                      }}
                    >
                      <CheckCheck size={18} />
                      {evalResult.isPassed
                        ? `Perfeito! Pronúncia Validada (${evalResult.accuracy}%) — Cartão Marcado como Certo! ✓`
                        : `Quase lá! Precisão: ${evalResult.accuracy}% — Tente falar mais uma vez`}
                    </strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Você disse: <em>"{spokenText}"</em>
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {evalResult.words.map((w, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => lang.speak(w.original, 0.85)}
                        className={`word-check-token ${w.status}`}
                        title="Clique para ouvir esta palavra"
                      >
                        {w.original}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flashcard-controls">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => {
                setCurrentIndex((i) => Math.max(0, i - 1));
                setIsFlipped(false);
              }}
              className="btn-secondary"
            >
              <ChevronLeft size={18} />
              <span>Anterior</span>
            </button>

            <div className="flashcard-counter">
              <span className="counter-label">
                Cartão <strong>{currentIndex + 1}</strong> de <strong>{filteredCards.length}</strong>
              </span>
              <div className="counter-actions">
                <button
                  type="button"
                  onClick={() => toggleMastered(activeCard.id)}
                  className={`mastered-toggle ${masteredIds[activeCard.id] ? 'active' : ''}`}
                >
                  <CheckCircle2 size={15} />
                  <span>{masteredIds[activeCard.id] ? 'Dominado!' : 'Marcar Dominado'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="mastered-toggle"
                  title="Embaralhar ordem dos cartões"
                >
                  <Shuffle size={14} />
                  <span>Embaralhar</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              disabled={currentIndex >= filteredCards.length - 1}
              onClick={() => {
                setCurrentIndex((i) => Math.min(filteredCards.length - 1, i + 1));
                setIsFlipped(false);
              }}
              className="btn-secondary"
            >
              <span>Próximo</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      ) : null}

      {/* Filter & Table/Grid Explorer */}
      <section className="section-card">
        <div className="section-header-flex">
          <div>
            <h2>Tabela Oficial Flashcards Deluxe ({filteredCards.length} cartões)</h2>
            <p className="text-muted">
              Estrutura compatível com o padrão <code>Text 1</code> ({lang.name}),{' '}
              <code>Text 2</code> (Tradução + Pronúncia) e <code>Category 1</code> (Semana).
            </p>
          </div>

          <div className="view-toggle-group">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            >
              <Table size={15} />
              <span>Tabela</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            >
              <LayoutGrid size={15} />
              <span>Cartões</span>
            </button>
          </div>
        </div>

        {/* Search & Week Filter Bar */}
        <div className="flashcards-toolbar">
          <div className="search-input-wrap">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              placeholder={`Pesquisar expressão em ${lang.nameLower} ou português...`}
              className="search-input"
            />
          </div>

          <div className="week-filter-chips">
            <button
              type="button"
              onClick={() => {
                setSelectedModule('all');
                setSelectedWeek('all');
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`filter-chip ${selectedModule === 'all' && selectedWeek === 'all' ? 'active' : ''}`}
            >
              Todos A0 → B1 ({totalCards})
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedModule('A0-A1');
                setSelectedWeek('all');
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`filter-chip ${selectedModule === 'A0-A1' && selectedWeek === 'all' ? 'active' : ''}`}
            >
              Base A0 → A1 ({baseCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedModule('A1-B1');
                setSelectedWeek('all');
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`filter-chip ${selectedModule === 'A1-B1' && selectedWeek === 'all' ? 'active' : ''}`}
            >
              Fluência A1 → B1 ({fluencyCount})
            </button>
            {lang.weeks.map((w) => (
              <button
                key={w.week}
                type="button"
                onClick={() => {
                  setSelectedModule('all');
                  setSelectedWeek(w.week);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`filter-chip ${selectedWeek === w.week ? 'active' : ''}`}
              >
                Semana {formatWeekNum(w.week)}
              </button>
            ))}
          </div>
        </div>

        {viewMode === 'table' ? (
          <div className="data-table-wrapper">
            <table className="deluxe-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>#</th>
                  <th style={{ width: '145px' }}>Category 1</th>
                  <th>Text 1 ({lang.name} • Voz Nativa)</th>
                  <th>Text 2 (Tradução & Dica de Pronúncia)</th>
                  <th style={{ width: '110px', textAlign: 'right' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredCards.map((card) => {
                  const isMastered = Boolean(masteredIds[card.id]);
                  return (
                    <tr key={card.id} className={isMastered ? 'row-mastered' : ''}>
                      <td className="td-id">{card.id}</td>
                      <td>
                        <span className="table-week-pill">
                          Semana {formatWeekNum(card.week)} • {card.module}
                        </span>
                      </td>
                      <td className="td-en">"{card.front}"</td>
                      <td className="td-pt">{card.back}</td>
                      <td className="td-actions">
                        <button
                          type="button"
                          onClick={() => lang.speak(card.front, 1.0)}
                          className="icon-btn indigo"
                          title="Ouvir pronúncia"
                        >
                          <Volume2 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleMastered(card.id)}
                          className={`icon-btn ${isMastered ? 'success' : 'ghost'}`}
                          title={isMastered ? 'Dominado' : 'Marcar como dominado'}
                        >
                          <CheckCircle2 size={15} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="chunks-grid">
            {filteredCards.map((card) => (
              <div
                key={card.id}
                className={`chunk-item-card ${masteredIds[card.id] ? 'mastered' : ''}`}
              >
                <div className="chunk-item-top">
                  <span className="chunk-num">
                    Semana {formatWeekNum(card.week)} ({card.module}) • #{card.id}
                  </span>
                  <div className="chunk-actions">
                    <button
                      type="button"
                      onClick={() => lang.speak(card.front, 1.0)}
                      className="icon-btn indigo"
                      title="Ouvir pronúncia"
                    >
                      <Volume2 size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleMastered(card.id)}
                      className={`icon-btn ${masteredIds[card.id] ? 'success' : 'ghost'}`}
                      title="Marcar como dominado"
                    >
                      <CheckCircle2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="chunk-en">"{card.front}"</div>
                <div className="chunk-pt">{card.back}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
