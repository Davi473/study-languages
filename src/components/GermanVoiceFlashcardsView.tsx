import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Mic,
  Square,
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
  Flame,
  Award,
  RefreshCw,
  Lightbulb,
  CheckCheck,
  VolumeX,
  Languages
} from 'lucide-react';
import { GERMAN_CARDS, GermanCard } from '../data/germanCurriculum';
import { speakGerman, stopSpeaking } from '../utils/speech';

declare global {
  interface Window {
    SpeechRecognition?: any;
    webkitSpeechRecognition?: any;
  }
}

interface WordCheckResult {
  original: string;
  clean: string;
  status: 'correct' | 'close' | 'missed';
}

function normalizeGerman(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove acentos exceto tremas decompostas
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanToken(word: string): string {
  return word
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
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

function evaluateGermanSpeech(targetText: string, spokenText: string): {
  words: WordCheckResult[];
  accuracy: number;
  correctCount: number;
  totalCount: number;
  isPassed: boolean;
} {
  const rawTargetWords = targetText
    .trim()
    .split(/\s+/)
    .filter((w) => cleanToken(w).length > 0);

  if (rawTargetWords.length === 0) {
    return { words: [], accuracy: 0, correctCount: 0, totalCount: 0, isPassed: false };
  }

  const spokenTokens = spokenText
    .trim()
    .split(/\s+/)
    .map(cleanToken)
    .filter(Boolean);

  const spokenSet = new Set(spokenTokens);
  let correctCount = 0;

  const words: WordCheckResult[] = rawTargetWords.map((orig) => {
    const c = cleanToken(orig);
    if (!c) {
      return { original: orig, clean: c, status: 'correct' };
    }

    if (spokenSet.has(c)) {
      correctCount++;
      return { original: orig, clean: c, status: 'correct' };
    }

    let isClose = false;
    for (const tok of spokenTokens) {
      const dist = levenshtein(c, tok);
      const maxLen = Math.max(c.length, tok.length);
      if (maxLen > 3 && dist <= 2) {
        isClose = true;
        break;
      }
    }

    if (isClose) {
      correctCount += 0.75;
      return { original: orig, clean: c, status: 'close' };
    }

    return { original: orig, clean: c, status: 'missed' };
  });

  const accuracy = Math.min(100, Math.round((correctCount / rawTargetWords.length) * 100));
  const normalizedTarget = normalizeGerman(targetText);
  const normalizedSpoken = normalizeGerman(spokenText);
  const isDirectMatch = normalizedTarget === normalizedSpoken || normalizedSpoken.includes(normalizedTarget);
  const isPassed = isDirectMatch || accuracy >= 70;

  return {
    words,
    accuracy,
    correctCount: Math.round(correctCount),
    totalCount: rawTargetWords.length,
    isPassed
  };
}

export const GermanVoiceFlashcardsView: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'A1' | 'A2' | 'B1'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledIds, setShuffledIds] = useState<number[] | null>(null);
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [showImportGuide, setShowImportGuide] = useState(false);
  const [copiedTsv, setCopiedTsv] = useState(false);

  // Speech Recognition State
  const [isListening, setIsListening] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [lastEvaluation, setLastEvaluation] = useState<ReturnType<typeof evaluateGermanSpeech> | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<any>(null);

  const [masteredIds, setMasteredIds] = useState<Record<number, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem('de_b1_mastered_cards') || '{}');
    } catch {
      return {};
    }
  });

  const categories = useMemo(() => {
    const set = new Set<string>();
    GERMAN_CARDS.forEach((c) => set.add(c.category));
    return Array.from(set);
  }, []);

  const filteredCards = useMemo(() => {
    let list = GERMAN_CARDS.filter((c) => {
      const matchLevel = selectedLevel === 'all' || c.level === selectedLevel;
      const matchCat = selectedCategory === 'all' || c.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        c.portuguese.toLowerCase().includes(q) ||
        c.german.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchLevel && matchCat && matchSearch;
    });

    if (shuffledIds) {
      const orderMap = new Map(shuffledIds.map((id, idx) => [id, idx]));
      list = [...list].sort((a, b) => (orderMap.get(a.id) ?? 0) - (orderMap.get(b.id) ?? 0));
    }
    return list;
  }, [selectedLevel, selectedCategory, search, shuffledIds]);

  const activeCard: GermanCard | undefined = filteredCards[currentIndex] || filteredCards[0];

  // Reset speech state when changing card
  useEffect(() => {
    stopListening();
    setSpokenTranscript('');
    setInterimTranscript('');
    setSpeechError(null);
    setLastEvaluation(null);
    setShowCelebration(false);
    setIsFlipped(false);
  }, [currentIndex, activeCard?.id]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(filteredCards.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key.toLowerCase() === 'm' || e.key.toLowerCase() === 'v') {
        e.preventDefault();
        toggleListening();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredCards.length, isListening]);

  const toggleMastered = (id: number) => {
    const next = { ...masteredIds, [id]: !masteredIds[id] };
    setMasteredIds(next);
    localStorage.setItem('de_b1_mastered_cards', JSON.stringify(next));
  };

  const handleShuffle = () => {
    const ids = GERMAN_CARDS.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledIds(ids);
    setCurrentIndex(0);
  };

  // Speech Recognition Controller
  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
  };

  const startListening = () => {
    if (!activeCard) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError('Seu navegador não suporta reconhecimento de voz Web Speech. Recomendamos o Google Chrome, Edge ou Safari.');
      return;
    }

    stopSpeaking();
    stopListening();
    setSpeechError(null);
    setSpokenTranscript('');
    setInterimTranscript('');
    setLastEvaluation(null);

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'de-DE'; // German Speech Recognition
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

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

        if (interim) {
          setInterimTranscript(interim);
        }

        if (final) {
          const fullText = final.trim();
          setSpokenTranscript(fullText);
          setInterimTranscript('');
          processSpokenResult(fullText);
        }
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setSpeechError('Permissão de microfone negada. Clique no cadeado na barra de endereços para permitir.');
        } else if (event.error !== 'no-speech') {
          setSpeechError(`Erro no reconhecimento: ${event.error}`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      setIsListening(false);
      setSpeechError(`Não foi possível iniciar o microfone: ${err.message || err}`);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const processSpokenResult = (spoken: string) => {
    if (!activeCard) return;
    const evalResult = evaluateGermanSpeech(activeCard.german, spoken);
    setLastEvaluation(evalResult);

    if (evalResult.isPassed) {
      setShowCelebration(true);
      // Mark as mastered
      if (!masteredIds[activeCard.id]) {
        toggleMastered(activeCard.id);
      }
      // Audio confirmation: read authentic German
      speakGerman(activeCard.german, speechRate);

      if (autoAdvance) {
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          if (currentIndex < filteredCards.length - 1) {
            setCurrentIndex((prev) => prev + 1);
          }
        }, 1800);
      }
    }
  };

  // Flashcards Deluxe Export text generator
  const generateDeluxeTsv = () => {
    const header = [
      '*\tname\tGerman Mastery A1 -> B1 (Sprech-Trainer)',
      '*\tvoice-1\tpt-BR',
      '*\tvoice-2\tde-DE',
      'Text 1\tText 2\tCategory 1\tCategory 2'
    ];
    const rows = filteredCards.map(
      (c) => `${c.portuguese}\t${c.german} [${c.pronunciation}]\tNível ${c.level}\t${c.category}`
    );
    return [...header, ...rows].join('\n');
  };

  const handleCopyFlashcardsDeluxeText = () => {
    navigator.clipboard.writeText(generateDeluxeTsv());
    setCopiedTsv(true);
    setTimeout(() => setCopiedTsv(false), 2500);
  };

  const handleDownloadTxt = () => {
    const text = generateDeluxeTsv();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'deutsch-flashcards-deluxe-a1-b1.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalCards = GERMAN_CARDS.length;
  const masteredCount = Object.keys(masteredIds).filter((k) => masteredIds[Number(k)]).length;
  const masteredPct = Math.round((masteredCount / totalCards) * 100);

  return (
    <div className="view-container">
      {/* Top Banner */}
      <header className="hero-banner compact" style={{ borderLeft: '4px solid #f59e0b' }}>
        <div className="hero-badge-row">
          <span className="pill-badge amber" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#d97706', border: '1px solid rgba(245, 158, 11, 0.3)' }}>
            🇩🇪 Deutsch Sprech-Trainer • {totalCards} Frases Essenciais (A1 → B1)
          </span>
          <span className="pill-badge emerald">
            <CheckCircle2 size={14} /> {masteredCount}/{totalCards} Dominados ({masteredPct}%)
          </span>
          <span className="pill-badge indigo">
            <Mic size={14} /> Fale em Alemão para Validar
          </span>
        </div>

        <h1>Treinador de Voz em Alemão (Deutsch) & Flashcards Deluxe</h1>
        <p className="hero-subtitle">
          Veja a frase em <strong>Português</strong>, toque no microfone e <strong>fale a frase em Alemão</strong>. O motor de reconhecimento de voz avalia a sua pronúncia, audita palavra por palavra e marca o cartão como <strong>certo automaticamente</strong>!
        </p>

        {/* Action Export Bar */}
        <div className="deluxe-export-bar">
          <button type="button" onClick={handleDownloadTxt} className="btn-primary" style={{ background: '#d97706', borderColor: '#b45309' }}>
            <Download size={16} />
            <span>Baixar Deck Alemão Flashcards Deluxe (.txt)</span>
          </button>
          <button
            type="button"
            onClick={handleCopyFlashcardsDeluxeText}
            className="btn-secondary"
          >
            {copiedTsv ? <Check size={16} /> : <Copy size={16} />}
            <span>{copiedTsv ? 'Texto Tabulado Copiado! ✓' : 'Copiar para Flashcards Deluxe'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowImportGuide(!showImportGuide)}
            className="btn-ghost"
          >
            <HelpCircle size={15} />
            <span>Como Configurar no Celular?</span>
          </button>
        </div>

        {/* Tutorial Accordion */}
        {showImportGuide && (
          <div className="deluxe-import-guide animate-fade-in" style={{ marginTop: '1.25rem' }}>
            <div className="guide-header">
              <Smartphone size={18} />
              <strong>Como fazer o Flashcards Deluxe marcar certo quando você falar em Alemão:</strong>
            </div>
            <ol className="guide-steps">
              <li>
                <strong>Importe o Baralho:</strong> Copie o texto tabulado acima ou baixe o <code>.txt</code> e envie para o seu Google Drive, Dropbox ou Flashcards Deluxe Cloud.
              </li>
              <li>
                <strong>Frente em Português / Verso em Alemão:</strong> O baralho já vem formatado com <em>Side 1 = Português</em> e <em>Side 2 = Alemão</em>.
              </li>
              <li>
                <strong>Ative o Modo Digitação (Spelling):</strong> No app Flashcards Deluxe, toque na engrenagem ⚙️ (Deck Options) ➔ <strong>Spelling</strong> ➔ marque <strong>ON</strong>.
              </li>
              <li>
                <strong>Lado da Resposta:</strong> Em <strong>Side to Spell</strong>, selecione <strong>Side 2</strong> (Alemão).
              </li>
              <li>
                <strong>Ignorar Pontuação e Maiúsculas:</strong> Ative <strong>Ignore Case: ON</strong> e <strong>Ignore Punctuation: ON</strong> (assim o ditado não falha por causa de ponto ou vírgula).
              </li>
              <li>
                <strong>Pratique Falando:</strong> No teclado do seu celular (iOS/Android), toque no microfone 🎙️ configurado para <strong>Alemão (Deutsch)</strong> e fale a frase! O app transcreve e valida o cartão como certo na hora.
              </li>
            </ol>
          </div>
        )}
      </header>

      {/* Filter and Control Bar */}
      <section className="controls-card">
        <div className="controls-row">
          <div className="filter-group">
            <span className="control-label">Nível CEFR:</span>
            <div className="btn-group-segmented">
              <button
                type="button"
                className={`btn-segment ${selectedLevel === 'all' ? 'active' : ''}`}
                onClick={() => {
                  setSelectedLevel('all');
                  setCurrentIndex(0);
                }}
              >
                Todos ({totalCards})
              </button>
              <button
                type="button"
                className={`btn-segment ${selectedLevel === 'A1' ? 'active' : ''}`}
                onClick={() => {
                  setSelectedLevel('A1');
                  setCurrentIndex(0);
                }}
              >
                A1 (Iniciante)
              </button>
              <button
                type="button"
                className={`btn-segment ${selectedLevel === 'A2' ? 'active' : ''}`}
                onClick={() => {
                  setSelectedLevel('A2');
                  setCurrentIndex(0);
                }}
              >
                A2 (Básico)
              </button>
              <button
                type="button"
                className={`btn-segment ${selectedLevel === 'B1' ? 'active' : ''}`}
                onClick={() => {
                  setSelectedLevel('B1');
                  setCurrentIndex(0);
                }}
              >
                B1 (Autonomia)
              </button>
            </div>
          </div>

          <div className="filter-group">
            <span className="control-label">Categoria:</span>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentIndex(0);
              }}
              className="select-input"
            >
              <option value="all">Todas as Categorias</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Buscar em português ou alemão..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentIndex(0);
              }}
              className="search-input"
            />
          </div>

          <div className="view-mode-toggle">
            <button
              type="button"
              className={`view-btn ${viewMode === 'card' ? 'active' : ''}`}
              onClick={() => setViewMode('card')}
              title="Modo Treinador com Microfone"
            >
              <LayoutGrid size={16} />
              <span>Treinador de Voz</span>
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Tabela de Frases & Chunks"
            >
              <Table size={16} />
              <span>Lista de Chunks</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Study Arena */}
      {viewMode === 'card' && activeCard && (
        <section className="flashcard-stage-container">
          {/* Card Top Info */}
          <div className="stage-top-bar">
            <div className="card-counter">
              Cartão <strong>{currentIndex + 1}</strong> de <strong>{filteredCards.length}</strong>
              <span className="card-level-badge" style={{ marginLeft: '0.6rem', padding: '0.15rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700, background: 'var(--primary-soft)', color: 'var(--primary)' }}>
                {activeCard.level} • {activeCard.category}
              </span>
            </div>

            <div className="stage-actions">
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--text-muted)', cursor: 'pointer', marginRight: '0.5rem' }}>
                <input
                  type="checkbox"
                  checked={autoAdvance}
                  onChange={(e) => setAutoAdvance(e.target.checked)}
                />
                Avançar ao acertar
              </label>

              <button
                type="button"
                onClick={handleShuffle}
                className="btn-icon"
                title="Embaralhar frases"
              >
                <Shuffle size={16} />
              </button>

              <button
                type="button"
                onClick={() => toggleMastered(activeCard.id)}
                className={`btn-mastered-toggle ${masteredIds[activeCard.id] ? 'active' : ''}`}
                title={masteredIds[activeCard.id] ? 'Marcado como dominado' : 'Marcar como dominado'}
              >
                <CheckCircle2 size={16} />
                <span>{masteredIds[activeCard.id] ? 'Dominado ✓' : 'Marcar como Certo'}</span>
              </button>
            </div>
          </div>

          {/* Flashcard Body */}
          <div
            className={`flashcard-big ${isFlipped ? 'flipped' : ''} ${showCelebration ? 'success-glow' : ''}`}
            onClick={() => setIsFlipped(!isFlipped)}
            style={{ minHeight: '260px', cursor: 'pointer', position: 'relative' }}
          >
            <div className="card-side-label">
              {!isFlipped ? '🇵🇹 Frente (Em Português - Fale em Alemão)' : '🇩🇪 Verso (Resposta em Alemão)'}
            </div>

            <div className="card-content-area" style={{ textAlign: 'center', padding: '1rem 0' }}>
              {!isFlipped ? (
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
                    {activeCard.portuguese}
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    🎙️ Toque no microfone abaixo e fale esta frase em <strong>Alemão</strong> para validar.
                  </p>
                </div>
              ) : (
                <div>
                  <h2 style={{ fontSize: '1.55rem', fontWeight: 700, color: '#d97706', marginBottom: '0.5rem' }}>
                    {activeCard.german}
                  </h2>
                  <div style={{ color: 'var(--primary)', fontStyle: 'italic', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                    [{activeCard.pronunciation}]
                  </div>
                  {activeCard.grammarTip && (
                    <div style={{ marginTop: '0.75rem', padding: '0.5rem 0.8rem', background: 'var(--bg-elevated)', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      💡 {activeCard.grammarTip}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="card-flip-prompt">
              <RotateCw size={14} />
              <span>Toque no cartão ou aperte <code>Espaço</code> para {isFlipped ? 'ver o português' : 'espiar a resposta'}</span>
            </div>
          </div>

          {/* Dedicated Voice Recognition Section */}
          <div className="voice-interactive-box" style={{ marginTop: '1.25rem', padding: '1.25rem', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  Treino de Pronúncia & Validação:
                </span>
                <span className="pill-badge teal" style={{ fontSize: '0.75rem' }}>
                  de-DE (Alemão Padrão)
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => speakGerman(activeCard.german, speechRate)}
                  className="btn-ghost"
                  title="Ouvir pronúncia nativa em alemão"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <Volume2 size={16} />
                  <span>Ouvir Alemão</span>
                </button>

                <select
                  value={speechRate}
                  onChange={(e) => setSpeechRate(Number(e.target.value))}
                  className="select-input"
                  style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                >
                  <option value={0.75}>0.75x (Lento)</option>
                  <option value={0.95}>1.0x (Normal)</option>
                </select>
              </div>
            </div>

            {/* Main Mic Button */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1rem 0' }}>
              <button
                type="button"
                onClick={toggleListening}
                className={`mic-record-btn ${isListening ? 'listening-pulse' : ''}`}
                style={{
                  width: '74px',
                  height: '74px',
                  borderRadius: '50%',
                  border: 'none',
                  background: isListening ? '#dc2626' : '#d97706',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: isListening ? '0 0 20px rgba(220, 38, 38, 0.5)' : '0 4px 14px rgba(217, 119, 6, 0.35)',
                  transition: 'all 0.2s ease'
                }}
                title={isListening ? 'Parar gravação' : 'Falar em alemão (Atalho: V)'}
              >
                {isListening ? <Square size={28} /> : <Mic size={32} />}
              </button>

              <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: isListening ? '#dc2626' : 'var(--text-muted)', fontWeight: isListening ? 600 : 400 }}>
                {isListening ? 'Ouvindo você falar em alemão... Fale agora!' : 'Toque no microfone e fale a frase em alemão'}
              </div>
            </div>

            {/* Error Message */}
            {speechError && (
              <div style={{ padding: '0.75rem', background: 'rgba(220, 38, 38, 0.1)', border: '1px solid rgba(220, 38, 38, 0.25)', borderRadius: '8px', color: '#dc2626', fontSize: '0.85rem', marginTop: '0.5rem', textAlign: 'center' }}>
                ⚠️ {speechError}
              </div>
            )}

            {/* Live Interim Transcript */}
            {interimTranscript && (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.95rem', margin: '0.5rem 0' }}>
                "...{interimTranscript}"
              </div>
            )}

            {/* Final Speech Result & Evaluation */}
            {lastEvaluation && (
              <div className="evaluation-card animate-fade-in" style={{ marginTop: '1rem', padding: '1rem', background: lastEvaluation.isPassed ? 'rgba(5, 150, 105, 0.08)' : 'rgba(217, 119, 6, 0.08)', borderRadius: '10px', border: `1px solid ${lastEvaluation.isPassed ? 'rgba(5, 150, 105, 0.3)' : 'rgba(217, 119, 6, 0.3)'}` }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: lastEvaluation.isPassed ? '#059669' : '#d97706' }}>
                    {lastEvaluation.isPassed ? (
                      <>
                        <CheckCheck size={18} />
                        <span>Excelente! Frase Correta ({lastEvaluation.accuracy}% de precisão)</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={18} />
                        <span>Quase lá! Precisão: {lastEvaluation.accuracy}%</span>
                      </>
                    )}
                  </div>
                  {lastEvaluation.isPassed && (
                    <span className="pill-badge emerald" style={{ fontSize: '0.75rem' }}>
                      Marcado como Certo ✓
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  <strong>O que você falou:</strong> "{spokenTranscript}"
                </div>

                {/* Word by word breakdown */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.6rem' }}>
                  {lastEvaluation.words.map((w, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: '0.2rem 0.45rem',
                        borderRadius: '4px',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        background:
                          w.status === 'correct'
                            ? 'rgba(5, 150, 105, 0.18)'
                            : w.status === 'close'
                            ? 'rgba(217, 119, 6, 0.18)'
                            : 'rgba(220, 38, 38, 0.18)',
                        color:
                          w.status === 'correct'
                            ? '#059669'
                            : w.status === 'close'
                            ? '#d97706'
                            : '#dc2626'
                      }}
                      title={
                        w.status === 'correct'
                          ? 'Pronunciado corretamente'
                          : w.status === 'close'
                          ? 'Pronúncia aproximada'
                          : 'Palavra não detectada'
                      }
                    >
                      {w.original}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Stage Navigation */}
          <div className="stage-nav-bar" style={{ marginTop: '1.25rem' }}>
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="btn-nav"
            >
              <ChevronLeft size={18} />
              <span>Anterior</span>
            </button>

            <div className="stage-nav-dots">
              {filteredCards.slice(0, 15).map((c, i) => (
                <span
                  key={c.id}
                  onClick={() => setCurrentIndex(i)}
                  className={`nav-dot ${i === currentIndex ? 'active' : ''} ${masteredIds[c.id] ? 'mastered' : ''}`}
                  title={`Card ${i + 1}`}
                />
              ))}
              {filteredCards.length > 15 && <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>+{filteredCards.length - 15}</span>}
            </div>

            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.min(filteredCards.length - 1, i + 1))}
              disabled={currentIndex === filteredCards.length - 1}
              className="btn-nav"
            >
              <span>Próximo</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </section>
      )}

      {/* Table Mode */}
      {viewMode === 'table' && (
        <section className="chunks-table-card">
          <div className="table-header-row">
            <div>
              <h3>Tabela Geral de Chunks em Alemão ({filteredCards.length})</h3>
              <p className="table-sub">
                Clique no alto-falante para ouvir o alemão ou no botão para marcar como dominado.
              </p>
            </div>
          </div>

          <div className="table-responsive">
            <table className="chunks-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>#</th>
                  <th style={{ width: '80px' }}>Nível</th>
                  <th>Português (Frente)</th>
                  <th>Alemão (Verso) & Pronúncia</th>
                  <th>Categoria</th>
                  <th style={{ width: '130px', textAlign: 'center' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredCards.map((card, idx) => (
                  <tr key={card.id} className={masteredIds[card.id] ? 'row-mastered' : ''}>
                    <td className="cell-num">{idx + 1}</td>
                    <td>
                      <span className="pill-badge indigo" style={{ fontSize: '0.75rem' }}>
                        {card.level}
                      </span>
                    </td>
                    <td className="cell-front">
                      <strong>{card.portuguese}</strong>
                    </td>
                    <td className="cell-back">
                      <div style={{ color: '#d97706', fontWeight: 600 }}>{card.german}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        [{card.pronunciation}]
                      </div>
                      {card.grammarTip && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                          💡 {card.grammarTip}
                        </div>
                      )}
                    </td>
                    <td>
                      <span className="pill-badge subtle" style={{ fontSize: '0.75rem' }}>
                        {card.category}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <div style={{ display: 'inline-flex', gap: '0.35rem' }}>
                        <button
                          type="button"
                          onClick={() => speakGerman(card.german, speechRate)}
                          className="btn-icon-table"
                          title="Ouvir em Alemão"
                        >
                          <Volume2 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleMastered(card.id)}
                          className={`btn-icon-table ${masteredIds[card.id] ? 'active' : ''}`}
                          title={masteredIds[card.id] ? 'Desmarcar' : 'Marcar Certo'}
                        >
                          <CheckCircle2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
