import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Mic,
  Square,
  Trash2,
  Volume2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Edit3,
  RotateCcw,
  Lock
} from 'lucide-react';
import { ChallengeModel } from '../data/challengeModels';
import { stopSpeaking } from '../utils/speech';
import { useLang, LangCode } from '../lang/LanguageContext';

interface VoiceRecorderProps {
  dayLabel: string;
  models?: ChallengeModel[];
  speechRate?: number;
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

interface WordCheckResult {
  original: string;
  clean: string;
  status: 'correct' | 'close' | 'missed';
}

const EN_CONTRACTION_EXPANSIONS: Record<string, string[]> = {
  "i'm": ['i', 'am'],
  "you're": ['you', 'are'],
  "he's": ['he', 'is'],
  "she's": ['she', 'is'],
  "it's": ['it', 'is'],
  "we're": ['we', 'are'],
  "they're": ['they', 'are'],
  "that's": ['that', 'is'],
  "there's": ['there', 'is'],
  "what's": ['what', 'is'],
  "where's": ['where', 'is'],
  "who's": ['who', 'is'],
  "don't": ['do', 'not'],
  "doesn't": ['does', 'not'],
  "didn't": ['did', 'not'],
  "can't": ['can', 'not', 'cannot'],
  "won't": ['will', 'not'],
  "isn't": ['is', 'not'],
  "aren't": ['are', 'not'],
  "wasn't": ['was', 'not'],
  "weren't": ['were', 'not'],
  "haven't": ['have', 'not'],
  "hasn't": ['has', 'not'],
  "i've": ['i', 'have'],
  "you've": ['you', 'have'],
  "we've": ['we', 'have'],
  "they've": ['they', 'have'],
  "i'd": ['i', 'would'],
  "you'd": ['you', 'would'],
  "he'd": ['he', 'would'],
  "she'd": ['she', 'would'],
  "i'll": ['i', 'will'],
  "you'll": ['you', 'will'],
  "he'll": ['he', 'will'],
  "she'll": ['she', 'will'],
  "we'll": ['we', 'will'],
  "it'll": ['it', 'will'],
  wanna: ['want', 'to'],
  gonna: ['going', 'to'],
  gotta: ['got', 'to']
};

const EN_NUMBER_EQUIVALENTS: Record<string, string[]> = {
  one: ['1'],
  two: ['2', 'to', 'too'],
  three: ['3'],
  four: ['4', 'for'],
  five: ['5'],
  six: ['6'],
  seven: ['7'],
  eight: ['8'],
  nine: ['9'],
  ten: ['10'],
  eleven: ['11'],
  twelve: ['12'],
  twenty: ['20'],
  'twenty-five': ['25', 'twenty', 'five'],
  'twenty-eight': ['28', 'twenty', 'eight'],
  thirty: ['30'],
  forty: ['40'],
  fifty: ['50'],
  hundred: ['100']
};

// German contractions/numbers (keys already normalized by cleanToken: umlauts removed, ß → ss)
const DE_CONTRACTION_EXPANSIONS: Record<string, string[]> = {
  "geht's": ['geht', 'es'],
  "gibt's": ['gibt', 'es'],
  "wie's": ['wie', 'es'],
  "hab's": ['habe', 'es'],
  "ist's": ['ist', 'es'],
  "mach's": ['mache', 'es']
};

const DE_NUMBER_EQUIVALENTS: Record<string, string[]> = {
  eins: ['1'],
  ein: ['1'],
  zwei: ['2'],
  drei: ['3'],
  vier: ['4'],
  funf: ['5'],
  sechs: ['6'],
  sieben: ['7'],
  acht: ['8'],
  neun: ['9'],
  zehn: ['10'],
  elf: ['11'],
  zwolf: ['12'],
  zwanzig: ['20'],
  dreissig: ['30'],
  vierzig: ['40'],
  funfzig: ['50'],
  hundert: ['100'],
  einundzwanzig: ['21'],
  zweiundzwanzig: ['22'],
  dreiundzwanzig: ['23'],
  vierundzwanzig: ['24'],
  funfundzwanzig: ['25'],
  sechsundzwanzig: ['26'],
  siebenundzwanzig: ['27'],
  achtundzwanzig: ['28'],
  neunundzwanzig: ['29'],
  zweiunddreissig: ['32'],
  funfunddreissig: ['35']
};

function cleanToken(word: string): string {
  return word
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9'-]/g, '')
    .replace(/^['-]+|['-]+$/g, '');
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

function evaluateSpeechAgainstModel(
  targetText: string,
  spokenText: string,
  langCode: LangCode = 'en'
): {
  words: WordCheckResult[];
  accuracy: number;
  correctCount: number;
  totalCount: number;
} {
  const CONTRACTION_EXPANSIONS = langCode === 'de' ? DE_CONTRACTION_EXPANSIONS : EN_CONTRACTION_EXPANSIONS;
  const NUMBER_EQUIVALENTS = langCode === 'de' ? DE_NUMBER_EQUIVALENTS : EN_NUMBER_EQUIVALENTS;
  const rawTargetWords = targetText
    .trim()
    .split(/\s+/)
    .filter((w) => cleanToken(w).length > 0);

  if (rawTargetWords.length === 0) {
    return { words: [], accuracy: 0, correctCount: 0, totalCount: 0 };
  }

  const spokenTokens = spokenText
    .trim()
    .split(/\s+/)
    .map(cleanToken)
    .filter(Boolean);

  // Build an expanded set of spoken words (including contractions & numbers)
  const spokenPool = new Set<string>(spokenTokens);
  for (let i = 0; i < spokenTokens.length; i++) {
    const tok = spokenTokens[i];
    const nextTok = spokenTokens[i + 1];
    if (CONTRACTION_EXPANSIONS[tok]) {
      CONTRACTION_EXPANSIONS[tok].forEach((part) => spokenPool.add(part));
    }
    if (nextTok) {
      const pair = `${tok} ${nextTok}`;
      for (const [contraction, parts] of Object.entries(CONTRACTION_EXPANSIONS)) {
        if (parts.join(' ') === pair) {
          spokenPool.add(contraction);
        }
      }
    }
  }

  let scoreSum = 0;
  const results: WordCheckResult[] = rawTargetWords.map((orig) => {
    const clean = cleanToken(orig);
    if (!clean) {
      return { original: orig, clean, status: 'correct' };
    }

    // 1. Direct match in spokenPool
    if (spokenPool.has(clean)) {
      scoreSum += 1;
      return { original: orig, clean, status: 'correct' };
    }

    // 2. Contraction expansion match (e.g. target has "he's" and user said "he is")
    const expansion = CONTRACTION_EXPANSIONS[clean];
    if (expansion && expansion.every((part) => spokenPool.has(part))) {
      scoreSum += 1;
      return { original: orig, clean, status: 'correct' };
    }

    // 3. Number equivalent match (e.g. target has "twenty-eight" and recognizer transcribed "28")
    const numEquiv = NUMBER_EQUIVALENTS[clean];
    if (numEquiv && numEquiv.some((eq) => spokenPool.has(eq))) {
      scoreSum += 1;
      return { original: orig, clean, status: 'correct' };
    }

    // 4. Hyphenated word parts match (e.g., "twenty-five" -> "twenty" + "five")
    if (clean.includes('-')) {
      const parts = clean.split('-').filter(Boolean);
      if (parts.length > 1 && parts.every((p) => spokenPool.has(p))) {
        scoreSum += 1;
        return { original: orig, clean, status: 'correct' };
      }
    }

    // 5. Fuzzy / phonetic close match (1 character difference on words >= 4 chars)
    const isClose = spokenTokens.some((sp) => {
      if (clean.length >= 4 && sp.length >= 4) {
        return levenshtein(clean, sp) <= 1;
      }
      return false;
    });

    if (isClose) {
      scoreSum += 0.75;
      return { original: orig, clean, status: 'close' };
    }

    return { original: orig, clean, status: 'missed' };
  });

  const accuracy = Math.min(100, Math.round((scoreSum / rawTargetWords.length) * 100));
  const correctCount = results.filter((r) => r.status === 'correct' || r.status === 'close').length;

  return {
    words: results,
    accuracy,
    correctCount,
    totalCount: rawTargetWords.length
  };
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  dayLabel,
  models = [],
  speechRate = 1.0,
  isCompleted = false,
  onMarkCompleted
}) => {
  const lang = useLang();
  const [showModelStudio, setShowModelStudio] = useState(true);
  const [selectedModelIdx, setSelectedModelIdx] = useState(0);
  const [customModelText, setCustomModelText] = useState('');
  const [isEditingModel, setIsEditingModel] = useState(false);

  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recognitionRef = useRef<any>(null);
  const chunksRef = useRef<Blob[]>([]);
  const isRecordingRef = useRef(false);

  const activeModel = models[selectedModelIdx] || null;
  const targetText = customModelText.trim() || (activeModel ? activeModel.en : '');

  useEffect(() => {
    if (activeModel) {
      setCustomModelText(activeModel.en);
    }
  }, [selectedModelIdx, activeModel?.en]);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
    }
  }, []);

  useEffect(() => {
    if (!isRecording) return;
    const timer = setInterval(() => {
      setDuration((d) => d + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isRecording]);

  const fullSpokenText = useMemo(() => {
    return `${transcript} ${interimTranscript}`.trim();
  }, [transcript, interimTranscript]);

  const evaluation = useMemo(() => {
    if (!targetText || !fullSpokenText) return null;
    return evaluateSpeechAgainstModel(targetText, fullSpokenText, lang.code);
  }, [targetText, fullSpokenText, lang.code]);

  const isInsecureOrigin =
    typeof window !== 'undefined' &&
    window.location.protocol === 'http:' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1';

  const switchToHttps = () => {
    window.location.href = `https://${window.location.host}${window.location.pathname}${window.location.search}`;
  };

  const startRecording = async () => {
    setErrorMsg(null);
    stopSpeaking();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg('O navegador bloqueou o microfone porque a página não está em HTTPS.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        stream.getTracks().forEach((t) => t.stop());
      };

      // Start SpeechRecognition in parallel to verify pronunciation
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      setTranscript('');
      setInterimTranscript('');

      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.lang = lang.speechLang;
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onresult = (event: any) => {
          let finalParts = '';
          let interimParts = '';
          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) {
              finalParts += res[0].transcript + ' ';
            } else {
              interimParts += res[0].transcript;
            }
          }
          setTranscript(finalParts.trim());
          setInterimTranscript(interimParts.trim());
        };

        recognition.onerror = () => {
          // Keep recording audio even if speech recognition pauses
        };

        recognition.onend = () => {
          // Auto-restart recognition if still recording
          if (isRecordingRef.current) {
            try {
              recognition.start();
            } catch {
              // ignore
            }
          }
        };

        try {
          recognition.start();
          recognitionRef.current = recognition;
        } catch {
          // ignore
        }
      }

      mediaRecorderRef.current = recorder;
      isRecordingRef.current = true;
      recorder.start();
      setDuration(0);
      setIsRecording(true);
    } catch {
      setErrorMsg('Permissão de microfone negada ou microfone indisponível.');
    }
  };

  const stopRecording = () => {
    isRecordingRef.current = false;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const clearRecording = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setDuration(0);
    setTranscript('');
    setInterimTranscript('');
  };

  const formatSecs = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div className="recorder-studio-wrap">
      {/* Top Action Bar */}
      <div className="recorder-bar">
        {models.length > 0 && (
          <button
            type="button"
            onClick={() => setShowModelStudio((prev) => !prev)}
            className={`recorder-btn model-toggle ${showModelStudio ? 'active' : ''}`}
          >
            <Sparkles size={14} />
            <span>
              {showModelStudio ? 'Ocultar Modelo de Fala' : 'Usar Modelo & Verificar Pronúncia'}
            </span>
          </button>
        )}

        {!isRecording && !audioUrl && (
          <button
            type="button"
            onClick={() => {
              if (models.length > 0 && !showModelStudio) {
                setShowModelStudio(true);
              }
              startRecording();
            }}
            className="recorder-btn start"
            title={`Gravar e verificar pronúncia (${dayLabel})`}
          >
            <Mic size={14} />
            <span>Gravar e Verificar Pronúncia</span>
          </button>
        )}

        {isRecording && (
          <div className="recorder-active">
            <span className="rec-dot" />
            <span className="rec-time">Ouvindo seu {lang.nameLower}... {formatSecs(duration)}</span>
            <button type="button" onClick={stopRecording} className="recorder-btn stop">
              <Square size={13} />
              <span>Finalizar e Avaliar</span>
            </button>
          </div>
        )}

        {audioUrl && !isRecording && (
          <div className="recorder-playback">
            <Volume2 size={15} className="text-sky" />
            <audio controls src={audioUrl} className="audio-player" />
            <span className="rec-duration-tag">{formatSecs(duration)}</span>
            <button
              type="button"
              onClick={startRecording}
              className="recorder-btn start"
              title="Tentar novamente"
            >
              <RotateCcw size={13} />
              <span>Tentar de Novo</span>
            </button>
            <button
              type="button"
              onClick={clearRecording}
              className="recorder-btn delete"
              title="Apagar gravação"
            >
              <Trash2 size={14} />
            </button>
          </div>
        )}

        {errorMsg && (
          <div className="recorder-error-box">
            <span className="recorder-error">{errorMsg}</span>
            {isInsecureOrigin && (
              <button type="button" onClick={switchToHttps} className="https-switch-btn">
                <Lock size={13} />
                <span>Abrir em HTTPS Agora</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Interactive Model & Pronunciation Checker Panel */}
      {(showModelStudio || isRecording || Boolean(fullSpokenText)) && models.length > 0 && (
        <div className="model-practice-panel">
          <div className="model-panel-header">
            <div className="model-tabs">
              {models.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setSelectedModelIdx(idx);
                    setIsEditingModel(false);
                    setTranscript('');
                    setInterimTranscript('');
                  }}
                  className={`model-tab-chip ${selectedModelIdx === idx ? 'active' : ''}`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="model-panel-actions">
              <button
                type="button"
                onClick={() => lang.speak(targetText, speechRate)}
                className="model-action-btn listen"
                title="Ouvir a pronúncia correta do modelo"
              >
                <Volume2 size={14} />
                <span>Ouvir Modelo ({speechRate}x)</span>
              </button>
              <button
                type="button"
                onClick={() => lang.speak(targetText, 0.8)}
                className="model-action-btn slow"
                title="Ouvir devagar (0.8x)"
              >
                <Volume2 size={14} />
                <span>Devagar (0.8x)</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEditingModel((prev) => !prev)}
                className="model-action-btn edit"
                title="Personalizar com seus dados (nome, cidade, família)"
              >
                <Edit3 size={13} />
                <span>{isEditingModel ? 'Salvar Modelo' : 'Editar Nomes/Dados'}</span>
              </button>
            </div>
          </div>

          {isEditingModel ? (
            <div className="model-editor-box">
              <label className="model-editor-label">
                Personalize o modelo em {lang.nameLower} com os seus dados (nome, cidade, familiares) para o verificador avaliar:
              </label>
              <textarea
                value={customModelText}
                onChange={(e) => setCustomModelText(e.target.value)}
                rows={3}
                className="model-editor-textarea"
              />
            </div>
          ) : (
            <div className="model-target-box">
              <div className="model-target-label">
                <span>🎯 Leia ou fale seguindo este modelo (clique em qualquer palavra para ouvir a pronúncia isolada):</span>
              </div>

              {/* Word-by-word interactive display (highlights green/amber/red when spoken!) */}
              <div className="model-words-flow">
                {evaluation
                  ? evaluation.words.map((w, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => lang.speak(w.original, 0.85)}
                        className={`word-check-token ${w.status}`}
                        title={
                          w.status === 'correct'
                            ? `✓ Você pronunciou "${w.original}" corretamente! (Clique para ouvir)`
                            : w.status === 'close'
                            ? `~ Pronúncia próxima de "${w.original}". (Clique para ouvir)`
                            : `✗ Não identificamos "${w.original}". Clique para ouvir como pronunciar!`
                        }
                      >
                        {w.original}
                      </button>
                    ))
                  : targetText.split(/\s+/).map((word, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => lang.speak(word, 0.85)}
                        className="word-check-token neutral"
                        title={`Clique para ouvir a pronúncia de "${word}"`}
                      >
                        {word}
                      </button>
                    ))}
              </div>

              {activeModel?.pronunciation && (
                <div className="model-pronunciation-guide">
                  🗣️ <strong>Como falar (Pronúncia):</strong> <span>{activeModel.pronunciation}</span>
                </div>
              )}

              {activeModel?.pt && (
                <div className="model-pt-translation">
                  🇧🇷 <em>{activeModel.pt}</em>
                </div>
              )}
            </div>
          )}

          {/* Live / Final Speech Verification Feedback */}
          {(isRecording || fullSpokenText) && (
            <div className="speech-verification-card">
              <div className="speech-heard-row">
                <span className="speech-heard-label">
                  🎙️ O que o verificador entendeu da sua fala:
                </span>
                <p className="speech-heard-text">
                  {fullSpokenText ? (
                    `"${fullSpokenText}"`
                  ) : speechSupported ? (
                    <span className="speech-waiting">
                      Fale em {lang.nameLower} no microfone para ver a transcrição e a correção ao vivo...
                    </span>
                  ) : (
                    <span className="speech-waiting">
                      Seu navegador não suporta transcrição automática em tempo real (use Chrome ou Edge para verificação automática).
                    </span>
                  )}
                </p>
              </div>

              {evaluation && fullSpokenText && (
                <div className="speech-score-bar">
                  <div className="speech-score-left">
                    <span
                      className={`score-pill ${
                        evaluation.accuracy >= 80
                          ? 'excellent'
                          : evaluation.accuracy >= 55
                          ? 'good'
                          : 'try-again'
                      }`}
                    >
                      {evaluation.accuracy >= 80 ? (
                        <CheckCircle2 size={15} />
                      ) : (
                        <AlertCircle size={15} />
                      )}
                      Precisão: {evaluation.accuracy}% ({evaluation.correctCount}/{evaluation.totalCount} palavras)
                    </span>

                    <span className="score-feedback-msg">
                      {evaluation.accuracy >= 80
                        ? '🎉 Excelente! Você falou o modelo com ótima pronúncia!'
                        : evaluation.accuracy >= 55
                        ? '👍 Muito bom! Clique nas palavras em vermelho/amarelo acima para ouvir onde melhorar e tente mais uma vez.'
                        : '💪 Continue praticando! Ouça o modelo em 0.8x e repita frase por frase.'}
                    </span>
                  </div>

                  <div className="speech-score-actions">
                    {evaluation.accuracy >= 70 && selectedModelIdx < models.length - 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedModelIdx((i) => i + 1);
                          setIsEditingModel(false);
                          setTranscript('');
                          setInterimTranscript('');
                        }}
                        className="recorder-btn model-toggle"
                      >
                        <Sparkles size={13} />
                        <span>Subir Nível: {models[selectedModelIdx + 1].label} →</span>
                      </button>
                    )}

                    {evaluation.accuracy >= 70 && !isCompleted && onMarkCompleted && (
                      <button
                        type="button"
                        onClick={onMarkCompleted}
                        className="btn-mark-complete"
                      >
                        <CheckCircle2 size={14} />
                        <span>Marcar Dia como Concluído!</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
