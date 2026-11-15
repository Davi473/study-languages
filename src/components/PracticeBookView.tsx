import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Volume2,
  RotateCcw,
  Sparkles,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  Play,
  Flame,
  Award,
  Layers,
  FileText,
  ListFilter
} from 'lucide-react';
import {
  PRACTICE_A0_UNITS,
  PracticeUnit,
  PracticeActivity,
  WordOrderActivity,
  ClozeActivity,
  ContractionActivity,
  SentenceBuilderActivity,
  TrueFalseActivity,
  SpeakingDrillActivity,
  ActivityType
} from '../data/practiceA0Data';
import { useLang } from '../lang/LanguageContext';
import { VoiceRecorder } from './VoiceRecorder';

interface PracticeBookViewProps {
  checks: Record<string, boolean>;
  onToggleCheck: (key: string, completed: boolean) => void;
  onNavigateDashboard: () => void;
}

export const PracticeBookView: React.FC<PracticeBookViewProps> = ({
  checks,
  onToggleCheck,
  onNavigateDashboard
}) => {
  const lang = useLang();
  const [selectedUnitIdx, setSelectedUnitIdx] = useState(0);
  const [filterType, setFilterType] = useState<string>('all');
  const [speechRate, setSpeechRate] = useState<number>(1.0);

  const unit = PRACTICE_A0_UNITS[selectedUnitIdx];

  // Global completed count
  const totalActivitiesCount = PRACTICE_A0_UNITS.reduce(
    (acc, u) => acc + u.activities.length,
    0
  );
  const completedActivitiesCount = PRACTICE_A0_UNITS.reduce(
    (acc, u) =>
      acc + u.activities.filter((act) => checks[`practice_${act.id}`]).length,
    0
  );
  const overallPercentage = Math.round(
    (completedActivitiesCount / Math.max(1, totalActivitiesCount)) * 100
  );

  const unitCompletedCount = unit.activities.filter(
    (act) => checks[`practice_${act.id}`]
  ).length;
  const unitPercentage = Math.round(
    (unitCompletedCount / Math.max(1, unit.activities.length)) * 100
  );

  const filteredActivities = unit.activities.filter((act) => {
    if (filterType === 'all') return true;
    return act.type === filterType;
  });

  return (
    <div className="view-container practice-book-container">
      {/* Hero Banner */}
      <header className="hero-banner compact practice-hero">
        <div className="hero-badge-row">
          <span className="pill-badge indigo">
            <BookOpen size={14} /> English for Everyone: Practice Book (A0 → A1)
          </span>
          <span className="pill-badge emerald">
            <CheckCircle2 size={14} /> {completedActivitiesCount}/{totalActivitiesCount} Atividades ({overallPercentage}%)
          </span>
        </div>

        <h1>Prática Interativa A0 → A1 (Level 1: Beginner)</h1>
        <p className="hero-subtitle">
          Exercícios práticos estruturados com base no caderno oficial <strong>English for Everyone: Level 1 Beginner Practice Book</strong>.
          Ordene palavras, reescreva contrações, preencha lacunas e treine sua fala com áudio nativo!
        </p>

        {/* Units Carousel / Selector */}
        <div className="practice-units-nav">
          {PRACTICE_A0_UNITS.map((u, idx) => {
            const isSelected = idx === selectedUnitIdx;
            const done = u.activities.filter((a) => checks[`practice_${a.id}`]).length;
            const isUnitComplete = done === u.activities.length;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => setSelectedUnitIdx(idx)}
                className={`practice-unit-pill ${isSelected ? 'active' : ''} ${isUnitComplete ? 'completed' : ''}`}
              >
                <span className="unit-pill-num">U{String(u.unitNumber).padStart(2, '0')}</span>
                <span className="unit-pill-title">{u.title}</span>
                {isUnitComplete && <CheckCircle2 size={14} className="pill-check-icon" />}
              </button>
            );
          })}
        </div>
      </header>

      {/* Unit Overview Header */}
      <section className="practice-unit-header-card">
        <div className="unit-header-meta">
          <div className="badge-and-title">
            <span className="pill-badge teal">{unit.badge}</span>
            <h2>
              Unidade {String(unit.unitNumber).padStart(2, '0')}: {unit.title}
            </h2>
            <p className="unit-sub">{unit.subtitle}</p>
          </div>

          <div className="unit-stat-box">
            <div className="stat-circle">
              <strong>{unitPercentage}%</strong>
            </div>
            <div className="stat-desc">
              <span>{unitCompletedCount}/{unit.activities.length} Atividades</span>
              <small>{unitCompletedCount === unit.activities.length ? 'Unidade Dominada! 🎉' : 'Em andamento'}</small>
            </div>
          </div>
        </div>

        <div className="unit-skills-grid">
          <div className="skill-item">
            <strong>🎯 Nova Estrutura:</strong>
            <span>{unit.newLanguage}</span>
          </div>
          <div className="skill-item">
            <strong>📚 Vocabulário:</strong>
            <span>{unit.vocabulary}</span>
          </div>
          <div className="skill-item">
            <strong>✨ Habilidade Prática:</strong>
            <span>{unit.newSkill}</span>
          </div>
        </div>

        {/* Activity Filter Tabs & Speech Speed */}
        <div className="practice-filter-bar">
          <div className="filter-tabs">
            <button
              type="button"
              className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => setFilterType('all')}
            >
              Todas ({unit.activities.length})
            </button>
            <button
              type="button"
              className={`filter-btn ${filterType === 'word-order' ? 'active' : ''}`}
              onClick={() => setFilterType('word-order')}
            >
              Reordenar Palavras
            </button>
            <button
              type="button"
              className={`filter-btn ${filterType === 'cloze' ? 'active' : ''}`}
              onClick={() => setFilterType('cloze')}
            >
              Preencher Lacunas
            </button>
            <button
              type="button"
              className={`filter-btn ${filterType === 'contractions' ? 'active' : ''}`}
              onClick={() => setFilterType('contractions')}
            >
              Contrações
            </button>
            <button
              type="button"
              className={`filter-btn ${filterType === 'sentence-builder' ? 'active' : ''}`}
              onClick={() => setFilterType('sentence-builder')}
            >
              Quadro Interativo
            </button>
            <button
              type="button"
              className={`filter-btn ${filterType === 'true-false' ? 'active' : ''}`}
              onClick={() => setFilterType('true-false')}
            >
              Leitura & V/F
            </button>
          </div>

          <div className="speech-speed-selector">
            <Volume2 size={16} />
            <span>Voz:</span>
            {[0.85, 1.0].map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => setSpeechRate(rate)}
                className={`speed-pill ${speechRate === rate ? 'active' : ''}`}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Activities List */}
      <div className="practice-activities-list">
        {filteredActivities.map((act) => {
          const actKey = `practice_${act.id}`;
          const isDone = Boolean(checks[actKey]);

          return (
            <article key={act.id} className={`practice-card ${isDone ? 'card-completed' : ''}`}>
              <div className="practice-card-header">
                <div className="card-title-group">
                  <span className="activity-type-pill">
                    {act.type === 'word-order' && '🔤 Reordenar Frase'}
                    {act.type === 'cloze' && '✏️ Preencher Lacuna'}
                    {act.type === 'contractions' && '⚡ Forma Contraída'}
                    {act.type === 'sentence-builder' && '🧩 Quadro de Substituição'}
                    {act.type === 'true-false' && '📖 Leitura & Interpretação'}
                    {act.type === 'speaking-drill' && '🎙️ Prática Oral'}
                  </span>
                  <h3>{act.title}</h3>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleCheck(actKey, !isDone)}
                  className={`btn-check-toggle ${isDone ? 'checked' : ''}`}
                  title={isDone ? 'Marcar como não concluído' : 'Marcar atividade como concluída'}
                >
                  <CheckCircle2 size={18} />
                  <span>{isDone ? 'Concluído' : 'Concluir'}</span>
                </button>
              </div>

              <p className="card-instruction">{act.instruction}</p>
              {act.tip && (
                <div className="practice-tip-box">
                  <Sparkles size={16} />
                  <span>{act.tip}</span>
                </div>
              )}

              {/* Render Activity Type */}
              <div className="practice-card-body">
                {act.type === 'word-order' && (
                  <WordOrderExercise
                    activity={act}
                    onComplete={() => onToggleCheck(actKey, true)}
                    speechRate={speechRate}
                  />
                )}
                {act.type === 'cloze' && (
                  <ClozeExercise
                    activity={act}
                    onComplete={() => onToggleCheck(actKey, true)}
                    speechRate={speechRate}
                  />
                )}
                {act.type === 'contractions' && (
                  <ContractionExercise
                    activity={act}
                    onComplete={() => onToggleCheck(actKey, true)}
                    speechRate={speechRate}
                  />
                )}
                {act.type === 'sentence-builder' && (
                  <SentenceBuilderExercise
                    activity={act}
                    onComplete={() => onToggleCheck(actKey, true)}
                    speechRate={speechRate}
                  />
                )}
                {act.type === 'true-false' && (
                  <TrueFalseExercise
                    activity={act}
                    onComplete={() => onToggleCheck(actKey, true)}
                  />
                )}
                {act.type === 'speaking-drill' && (
                  <SpeakingDrillExercise
                    activity={act}
                    speechRate={speechRate}
                  />
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Unit Footer Navigation */}
      <footer className="practice-unit-footer-nav">
        <button
          type="button"
          onClick={() => setSelectedUnitIdx((prev) => Math.max(0, prev - 1))}
          disabled={selectedUnitIdx === 0}
          className="btn-secondary"
        >
          <ArrowLeft size={16} />
          <span>Unidade Anterior</span>
        </button>

        <span className="unit-indicator-text">
          Unidade {selectedUnitIdx + 1} de {PRACTICE_A0_UNITS.length}
        </span>

        <button
          type="button"
          onClick={() =>
            setSelectedUnitIdx((prev) =>
              Math.min(PRACTICE_A0_UNITS.length - 1, prev + 1)
            )
          }
          disabled={selectedUnitIdx === PRACTICE_A0_UNITS.length - 1}
          className="btn-primary"
        >
          <span>Próxima Unidade</span>
          <ArrowRight size={16} />
        </button>
      </footer>
    </div>
  );
};

/* =========================================================================
   1. EXERCÍCIO: REORDENAR PALAVRAS (WORD ORDER)
   ========================================================================= */
interface WordOrderExerciseProps {
  activity: WordOrderActivity;
  onComplete: () => void;
  speechRate: number;
}

const WordOrderExercise: React.FC<WordOrderExerciseProps> = ({
  activity,
  onComplete,
  speechRate
}) => {
  const lang = useLang();
  // State per item: chosen word indices in order
  const [trayStates, setTrayStates] = useState<Record<string, number[]>>({});
  const [checkedStates, setCheckedStates] = useState<Record<string, boolean | null>>({});

  const handleSelectWord = (itemId: string, wordIdx: number) => {
    setTrayStates((prev) => {
      const current = prev[itemId] || [];
      if (current.includes(wordIdx)) return prev;
      return { ...prev, [itemId]: [...current, wordIdx] };
    });
    setCheckedStates((prev) => ({ ...prev, [itemId]: null }));
  };

  const handleRemoveWord = (itemId: string, wordIdx: number) => {
    setTrayStates((prev) => {
      const current = prev[itemId] || [];
      return { ...prev, [itemId]: current.filter((i) => i !== wordIdx) };
    });
    setCheckedStates((prev) => ({ ...prev, [itemId]: null }));
  };

  const handleReset = (itemId: string) => {
    setTrayStates((prev) => ({ ...prev, [itemId]: [] }));
    setCheckedStates((prev) => ({ ...prev, [itemId]: null }));
  };

  const handleCheck = (item: WordOrderActivity['items'][0]) => {
    const chosenIndices = trayStates[item.id] || [];
    const constructed = chosenIndices.map((i) => item.shuffledWords[i]).join(' ');
    // Normalize punctuation & whitespace
    const cleanConstructed = constructed.replace(/\s+/g, ' ').trim().toLowerCase();
    const cleanCorrect = item.correctSentence.replace(/\s+/g, ' ').trim().toLowerCase();
    const isCorrect = cleanConstructed === cleanCorrect;

    setCheckedStates((prev) => ({ ...prev, [item.id]: isCorrect }));

    if (isCorrect) {
      lang.speak(item.correctSentence, speechRate);
      // If all items in this activity are correct, auto-complete activity
      const allDone = activity.items.every(
        (it) => it.id === item.id || checkedStates[it.id] === true
      );
      if (allDone) onComplete();
    }
  };

  return (
    <div className="word-order-container">
      {activity.items.map((item, idx) => {
        const chosenIndices = trayStates[item.id] || [];
        const isChecked = checkedStates[item.id];
        const isCorrect = isChecked === true;
        const isWrong = isChecked === false;

        return (
          <div key={item.id} className={`word-order-row ${isCorrect ? 'row-correct' : ''}`}>
            <div className="row-meta">
              <span className="item-number-badge">{idx + 1}</span>
              <span className="row-pt">{item.pt}</span>
            </div>

            {/* Answer Construction Area */}
            <div className={`answer-slots-area ${isCorrect ? 'valid' : ''} ${isWrong ? 'invalid' : ''}`}>
              {chosenIndices.length === 0 ? (
                <span className="placeholder-text">Clique nas palavras abaixo para montar a frase...</span>
              ) : (
                chosenIndices.map((wordIdx) => (
                  <button
                    key={wordIdx}
                    type="button"
                    onClick={() => handleRemoveWord(item.id, wordIdx)}
                    className="word-chip in-slot"
                    title="Clique para remover"
                  >
                    {item.shuffledWords[wordIdx]}
                  </button>
                ))
              )}
            </div>

            {/* Words Tray */}
            <div className="words-tray">
              {item.shuffledWords.map((word, wordIdx) => {
                const isSelected = chosenIndices.includes(wordIdx);
                return (
                  <button
                    key={wordIdx}
                    type="button"
                    disabled={isSelected || isCorrect}
                    onClick={() => handleSelectWord(item.id, wordIdx)}
                    className={`word-chip in-tray ${isSelected ? 'used' : ''}`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            {/* Controls */}
            <div className="row-actions">
              <button
                type="button"
                onClick={() => handleCheck(item)}
                disabled={chosenIndices.length === 0 || isCorrect}
                className="btn-action check"
              >
                <Check size={16} />
                <span>Verificar</span>
              </button>

              <button
                type="button"
                onClick={() => handleReset(item.id)}
                disabled={chosenIndices.length === 0 || isCorrect}
                className="btn-action reset"
                title="Reiniciar palavras"
              >
                <RotateCcw size={16} />
              </button>

              <button
                type="button"
                onClick={() => lang.speak(item.correctSentence, speechRate)}
                className="btn-action sound"
                title="Ouvir frase correta"
              >
                <Volume2 size={16} />
              </button>

              {isCorrect && (
                <span className="feedback-badge success">
                  <CheckCircle2 size={16} /> Correto!
                </span>
              )}
              {isWrong && (
                <span className="feedback-badge error">
                  <X size={16} /> Tente novamente!
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* =========================================================================
   2. EXERCÍCIO: PREENCHER LACUNAS (CLOZE)
   ========================================================================= */
interface ClozeExerciseProps {
  activity: ClozeActivity;
  onComplete: () => void;
  speechRate: number;
}

const ClozeExercise: React.FC<ClozeExerciseProps> = ({
  activity,
  onComplete,
  speechRate
}) => {
  const lang = useLang();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedStates, setCheckedStates] = useState<Record<string, boolean | null>>({});

  const handleSelectOption = (itemId: string, option: string) => {
    setAnswers((prev) => ({ ...prev, [itemId]: option }));
    setCheckedStates((prev) => ({ ...prev, [itemId]: null }));
  };

  const handleCheck = (item: ClozeActivity['items'][0]) => {
    const userAns = (answers[item.id] || '').trim().toLowerCase();
    const isCorrect = userAns === item.gapAnswer.trim().toLowerCase();
    setCheckedStates((prev) => ({ ...prev, [item.id]: isCorrect }));

    if (isCorrect) {
      const fullSentence = `${item.prefix} ${item.gapAnswer} ${item.suffix}`.trim();
      lang.speak(fullSentence, speechRate);
      const allDone = activity.items.every(
        (it) => it.id === item.id || checkedStates[it.id] === true
      );
      if (allDone) onComplete();
    }
  };

  return (
    <div className="cloze-container">
      {activity.items.map((item, idx) => {
        const userChoice = answers[item.id] || '';
        const isChecked = checkedStates[item.id];
        const isCorrect = isChecked === true;
        const isWrong = isChecked === false;
        const fullSentence = `${item.prefix} ${item.gapAnswer} ${item.suffix}`.trim();

        return (
          <div key={item.id} className={`cloze-row ${isCorrect ? 'row-correct' : ''}`}>
            <div className="cloze-sentence-box">
              <span className="item-number-badge">{idx + 1}</span>
              <div className="sentence-text">
                {item.prefix && <span>{item.prefix} </span>}
                <span className={`gap-slot ${isCorrect ? 'slot-correct' : ''} ${isWrong ? 'slot-wrong' : ''}`}>
                  {userChoice || '_____'}
                </span>
                {item.suffix && <span> {item.suffix}</span>}
              </div>
            </div>

            <p className="cloze-translation">{item.pt}</p>

            {/* Options Pills */}
            <div className="cloze-options-row">
              {item.options?.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelectOption(item.id, opt)}
                  className={`cloze-pill ${userChoice === opt ? 'selected' : ''}`}
                  disabled={isCorrect}
                >
                  {opt}
                </button>
              ))}

              <button
                type="button"
                onClick={() => handleCheck(item)}
                disabled={!userChoice || isCorrect}
                className="btn-action check"
              >
                <Check size={16} />
                <span>Verificar</span>
              </button>

              <button
                type="button"
                onClick={() => lang.speak(fullSentence, speechRate)}
                className="btn-action sound"
                title="Ouvir frase completa"
              >
                <Volume2 size={16} />
              </button>

              {isCorrect && (
                <span className="feedback-badge success">
                  <CheckCircle2 size={16} /> Correto!
                </span>
              )}
              {isWrong && (
                <span className="feedback-badge error">
                  <X size={16} /> Incorreto. Tente outra opção!
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* =========================================================================
   3. EXERCÍCIO: CONTRAÇÕES (CONTRACTIONS)
   ========================================================================= */
interface ContractionExerciseProps {
  activity: ContractionActivity;
  onComplete: () => void;
  speechRate: number;
}

const ContractionExercise: React.FC<ContractionExerciseProps> = ({
  activity,
  onComplete,
  speechRate
}) => {
  const lang = useLang();
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [checkedStates, setCheckedStates] = useState<Record<string, boolean | null>>({});
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});

  const clean = (s: string) =>
    s
      .replace(/[’´`]/g, "'") // normaliza apóstrofo
      .replace(/[.,]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();

  const handleCheck = (item: ContractionActivity['items'][0]) => {
    const userVal = clean(inputs[item.id] || '');
    const isCorrect = item.contractedAnswers.some((ans) => clean(ans) === userVal);

    setCheckedStates((prev) => ({ ...prev, [item.id]: isCorrect }));

    if (isCorrect) {
      lang.speak(item.contractedAnswers[0], speechRate);
      const allDone = activity.items.every(
        (it) => it.id === item.id || checkedStates[it.id] === true
      );
      if (allDone) onComplete();
    }
  };

  return (
    <div className="contractions-container">
      {activity.items.map((item, idx) => {
        const isChecked = checkedStates[item.id];
        const isCorrect = isChecked === true;
        const isWrong = isChecked === false;

        return (
          <div key={item.id} className={`contraction-row ${isCorrect ? 'row-correct' : ''}`}>
            <div className="row-meta">
              <span className="item-number-badge">{idx + 1}</span>
              <div className="full-form-display">
                <span className="label-caption">Forma Completa:</span>
                <strong>{item.fullForm}</strong>
                <span className="translation-tag">({item.pt})</span>
              </div>
            </div>

            <div className="contraction-input-area">
              <input
                type="text"
                value={inputs[item.id] || ''}
                onChange={(e) => {
                  setInputs((prev) => ({ ...prev, [item.id]: e.target.value }));
                  setCheckedStates((prev) => ({ ...prev, [item.id]: null }));
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCheck(item);
                }}
                placeholder={item.placeholder || 'Digite a forma contraída...'}
                className={`contraction-input ${isCorrect ? 'input-correct' : ''} ${isWrong ? 'input-wrong' : ''}`}
                disabled={isCorrect}
              />

              <button
                type="button"
                onClick={() => handleCheck(item)}
                disabled={!inputs[item.id]?.trim() || isCorrect}
                className="btn-action check"
              >
                <Check size={16} />
                <span>Verificar</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setShowSolution((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                className="btn-action hint"
                title="Ver solução"
              >
                <HelpCircle size={16} />
              </button>

              <button
                type="button"
                onClick={() => lang.speak(item.contractedAnswers[0], speechRate)}
                className="btn-action sound"
                title="Ouvir áudio"
              >
                <Volume2 size={16} />
              </button>
            </div>

            {showSolution[item.id] && (
              <div className="solution-callout">
                <span>💡 Resposta esperada:</span> <strong>{item.contractedAnswers[0]}</strong>
              </div>
            )}

            {isCorrect && (
              <span className="feedback-badge success">
                <CheckCircle2 size={16} /> Perfeito!
              </span>
            )}
            {isWrong && (
              <span className="feedback-badge error">
                <X size={16} /> Não bateu exatamente. Verifique o apóstrofo e tente novamente!
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* =========================================================================
   4. EXERCÍCIO: QUADRO DE SUBSTITUIÇÃO (SENTENCE BUILDER)
   ========================================================================= */
interface SentenceBuilderExerciseProps {
  activity: SentenceBuilderActivity;
  onComplete: () => void;
  speechRate: number;
}

const SentenceBuilderExercise: React.FC<SentenceBuilderExerciseProps> = ({
  activity,
  onComplete,
  speechRate
}) => {
  const lang = useLang();
  // Selected index for each column
  const [selectedChoices, setSelectedChoices] = useState<number[]>(() =>
    activity.columns.map(() => 0)
  );
  const [hasTested, setHasTested] = useState(false);

  const currentConstructedSentence = activity.columns
    .map((col, cIdx) => col.options[selectedChoices[cIdx]] || '')
    .join(' ')
    .replace(/\s+([.!?])/g, '$1');

  const handleSelect = (colIdx: number, optIdx: number) => {
    setSelectedChoices((prev) => {
      const next = [...prev];
      next[colIdx] = optIdx;
      return next;
    });
    setHasTested(true);
    onComplete();
  };

  const handleSpeakCurrent = () => {
    lang.speak(currentConstructedSentence, speechRate);
    onComplete();
  };

  return (
    <div className="sentence-builder-container">
      <div className="builder-header-info">
        <Sparkles size={18} className="sparkle-icon" />
        <div>
          <strong>Crie até {activity.possibleCombinationsCount} Frases Gramaticalmente Perfeitas!</strong>
          <p>Clique em uma opção de cada coluna para montar e escutar a frase em inglês.</p>
        </div>
      </div>

      {/* Result bubble */}
      <div className="builder-result-bubble">
        <div className="bubble-content">
          <span className="bubble-label">Frase Montada:</span>
          <h4 className="sentence-display">{currentConstructedSentence}</h4>
        </div>
        <button
          type="button"
          onClick={handleSpeakCurrent}
          className="btn-play-sentence"
          title="Ouvir pronúncia"
        >
          <Volume2 size={22} />
          <span>Ouvir Frase</span>
        </button>
      </div>

      {/* Columns Grid */}
      <div
        className="builder-columns-grid"
        style={{ gridTemplateColumns: `repeat(${activity.columns.length}, minmax(130px, 1fr))` }}
      >
        {activity.columns.map((col, colIdx) => (
          <div key={colIdx} className="builder-column">
            {col.title && <h5 className="column-title">{col.title}</h5>}
            <div className="column-options">
              {col.options.map((opt, optIdx) => {
                const isSelected = selectedChoices[colIdx] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelect(colIdx, optIdx)}
                    className={`builder-option-pill ${isSelected ? 'selected' : ''}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================================================================
   5. EXERCÍCIO: LEITURA E VERDADEIRO / FALSO (TRUE / FALSE)
   ========================================================================= */
interface TrueFalseExerciseProps {
  activity: TrueFalseActivity;
  onComplete: () => void;
}

const TrueFalseExercise: React.FC<TrueFalseExerciseProps> = ({
  activity,
  onComplete
}) => {
  const lang = useLang();
  const [answers, setAnswers] = useState<Record<string, boolean | null>>({});

  const handleChoose = (statementId: string, choice: boolean) => {
    setAnswers((prev) => ({ ...prev, [statementId]: choice }));
    // Check if all are answered correctly
    const nextAnswers = { ...answers, [statementId]: choice };
    const allCorrect = activity.statements.every(
      (st) => nextAnswers[st.id] === st.isTrue
    );
    if (allCorrect) onComplete();
  };

  return (
    <div className="true-false-container">
      {/* Visual Blog / Reading Card */}
      <div className="reading-card-mockup">
        <div className="mockup-header">
          <div className="browser-dots">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <span className="mockup-title">{activity.textTitle}</span>
          {activity.authorBadge && (
            <span className="author-tag">{activity.authorBadge}</span>
          )}
        </div>

        <div className="mockup-body">
          {activity.textSubtitle && (
            <p className="post-date">{activity.textSubtitle}</p>
          )}
          <p className="passage-content">{activity.readingPassage}</p>
          <button
            type="button"
            onClick={() => lang.speak(activity.readingPassage, 0.95)}
            className="btn-audio-passage"
          >
            <Volume2 size={16} />
            <span>Ouvir Texto Nativo Completo</span>
          </button>
        </div>
      </div>

      {/* Questions List */}
      <div className="tf-statements-list">
        <h4>Afirmações sobre o texto:</h4>
        {activity.statements.map((st, idx) => {
          const userChoice = answers[st.id];
          const hasAnswered = userChoice !== undefined && userChoice !== null;
          const isCorrect = hasAnswered && userChoice === st.isTrue;
          const isWrong = hasAnswered && userChoice !== st.isTrue;

          return (
            <div key={st.id} className={`tf-row ${isCorrect ? 'row-correct' : ''} ${isWrong ? 'row-wrong' : ''}`}>
              <div className="tf-statement-meta">
                <span className="item-number-badge">{idx + 1}</span>
                <span className="statement-text">{st.statement}</span>
              </div>

              <div className="tf-buttons">
                <button
                  type="button"
                  onClick={() => handleChoose(st.id, true)}
                  className={`tf-btn true-btn ${userChoice === true ? 'active' : ''}`}
                >
                  True (V)
                </button>
                <button
                  type="button"
                  onClick={() => handleChoose(st.id, false)}
                  className={`tf-btn false-btn ${userChoice === false ? 'active' : ''}`}
                >
                  False (F)
                </button>

                {isCorrect && (
                  <span className="feedback-badge success">
                    <CheckCircle2 size={16} /> Correto!
                  </span>
                )}
                {isWrong && (
                  <span className="feedback-badge error">
                    <X size={16} /> Incorreto!
                  </span>
                )}
              </div>

              {hasAnswered && (
                <div className="tf-explanation">
                  <span>💡 {st.explanation}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================================
   6. EXERCÍCIO: PRÁTICA ORAL (SPEAKING DRILL)
   ========================================================================= */
interface SpeakingDrillExerciseProps {
  activity: SpeakingDrillActivity;
  speechRate: number;
}

const SpeakingDrillExercise: React.FC<SpeakingDrillExerciseProps> = ({
  activity,
  speechRate
}) => {
  const lang = useLang();

  return (
    <div className="speaking-drill-container">
      {activity.items.map((item, idx) => (
        <div key={item.id} className="speaking-item-card">
          <div className="speaking-header">
            <span className="speaker-label">{item.speaker || `Frase ${idx + 1}`}</span>
            <button
              type="button"
              onClick={() => lang.speak(item.en, speechRate)}
              className="btn-action sound lg"
              title="Ouvir pronúncia nativa"
            >
              <Volume2 size={18} />
              <span>Ouvir Áudio</span>
            </button>
          </div>

          <p className="phrase-en">{item.en}</p>
          <p className="phrase-pt">{item.pt}</p>
          {item.phoneticTip && (
            <p className="phrase-phonetic">
              <strong>Pronúncia Guiada:</strong> {item.phoneticTip}
            </p>
          )}

          <div className="recorder-wrapper">
            <VoiceRecorder
              dayLabel={`Prática Oral: ${item.speaker || item.en}`}
              models={[
                {
                  id: item.id,
                  label: item.speaker || 'Frase Nativa',
                  en: item.en,
                  pt: item.pt,
                  pronunciation: item.phoneticTip
                }
              ]}
              speechRate={speechRate}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
