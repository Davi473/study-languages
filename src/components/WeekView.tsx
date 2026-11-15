import React, { useState } from 'react';
import {
  Volume2,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  Mic,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Search,
  CheckCircle2,
  Lightbulb,
  Square,
  Table,
  LayoutGrid
} from 'lucide-react';
import { WeekData, formatWeekNum } from '../data/curriculum';
import { getModelsForChallenge } from '../data/challengeModels';
import { stopSpeaking } from '../utils/speech';
import { useLang } from '../lang/LanguageContext';
import { VoiceRecorder } from './VoiceRecorder';

interface WeekViewProps {
  weekData: WeekData;
  checks: Record<string, boolean>;
  onToggleCheck: (key: string, completed: boolean) => void;
  onNavigateWeek: (weekNum: number | null) => void;
  onOpenPractice?: () => void;
}

type SectionTab = 'all' | 'chunks' | 'shadowing' | 'challenges' | 'roleplay';

export const WeekView: React.FC<WeekViewProps> = ({
  weekData,
  checks,
  onToggleCheck,
  onNavigateWeek,
  onOpenPractice
}) => {
  const lang = useLang();
  const [activeTab, setActiveTab] = useState<SectionTab>('all');
  const [chunkSearch, setChunkSearch] = useState('');
  const [chunkDisplay, setChunkDisplay] = useState<'table' | 'cards'>('table');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [playingScriptId, setPlayingScriptId] = useState<string | null>(null);

  const completedInWeek = weekData.challenges.filter((c) => checks[c.storageKey]).length;
  const weekPct = Math.round((completedInWeek / 7) * 100);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const playFullScript = (scriptId: string, lines: { speaker?: string; text: string }[]) => {
    if (playingScriptId === scriptId) {
      stopSpeaking();
      setPlayingScriptId(null);
      return;
    }
    const fullText = lines.map((l) => l.text).join(' ');
    setPlayingScriptId(scriptId);
    lang.speak(fullText, speechRate, () => setPlayingScriptId(null));
  };

  return (
    <div className="view-container">
      {/* Week Header */}
      <header className="hero-banner compact">
        <div className="hero-badge-row">
          <span className="pill-badge indigo">{weekData.badge}</span>
          <span className="pill-badge emerald">
            <CheckCircle2 size={14} /> {completedInWeek}/7 Dias Concluídos ({weekPct}%)
          </span>
        </div>

        <h1>{weekData.title}</h1>

        <div className="goal-callout">
          <div className="goal-icon">
            <Sparkles size={18} />
          </div>
          <div>
            <strong>Meta da Semana:</strong> {weekData.goal}
          </div>
        </div>

        {weekData.module === 'A0-A1' && onOpenPractice && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 16px',
              background: 'var(--amber-soft)',
              border: '1px solid var(--amber-border)',
              borderRadius: 'var(--radius-md)',
              margin: '12px 0',
              flexWrap: 'wrap'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <BookOpen size={20} style={{ color: 'var(--amber)', flexShrink: 0 }} />
              <div>
                <strong style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>
                  Exercícios Práticos do Caderno A0 → A1 Disponíveis!
                </strong>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Treine ordenação de palavras, contrações e lacunas do método visual Practice Book.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenPractice}
              className="btn-primary"
              style={{ fontSize: '0.85rem', padding: '6px 14px' }}
            >
              <span>Abrir Practice Book</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}

        {/* Navigation Tabs & Audio Speed */}
        <div className="week-tabs-bar">
          <div className="week-tabs">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            >
              Caderno Completo
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('chunks')}
              className={`tab-btn ${activeTab === 'chunks' ? 'active' : ''}`}
            >
              <BookOpen size={15} /> 25 Chunks
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('shadowing')}
              className={`tab-btn ${activeTab === 'shadowing' ? 'active' : ''}`}
            >
              <Volume2 size={15} /> Shadowing
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('challenges')}
              className={`tab-btn ${activeTab === 'challenges' ? 'active' : ''}`}
            >
              <Mic size={15} /> Desafios ({completedInWeek}/7)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('roleplay')}
              className={`tab-btn ${activeTab === 'roleplay' ? 'active' : ''}`}
            >
              <MessageSquare size={15} /> Roleplay IA
            </button>
          </div>

          <div className="speed-selector">
            <span>Velocidade da Voz:</span>
            {[0.85, 1.0, 1.15].map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => setSpeechRate(rate)}
                className={`speed-chip ${speechRate === rate ? 'active' : ''}`}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Special Tip Box */}
      {weekData.specialTip && (activeTab === 'all' || activeTab === 'chunks') && (
        <section className="special-tip-card">
          <div className="special-tip-header">
            <Lightbulb size={20} className="text-amber" />
            <h2>{weekData.specialTip.title}</h2>
          </div>
          <ul className="special-tip-list">
            {weekData.specialTip.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* 1. 25 Essential Chunks */}
      {(activeTab === 'all' || activeTab === 'chunks') && (
        <section className="section-card">
          <div className="section-header-flex">
            <div>
              <h2>1. Os 25 Chunks Essenciais da Semana {weekData.week} (Repita em Voz Alta)</h2>
              <p className="text-muted">
                Ouça a pronúncia nativa e pratique no seu <strong>Flashcards Deluxe</strong> todos os dias.
              </p>
            </div>
            <div className="chunks-controls-right">
              <div className="search-input-wrap sm">
                <Search size={15} className="search-icon" />
                <input
                  type="text"
                  value={chunkSearch}
                  onChange={(e) => setChunkSearch(e.target.value)}
                  placeholder="Filtrar chunks..."
                  className="search-input"
                />
              </div>
              <div className="view-toggle-group">
                <button
                  type="button"
                  onClick={() => setChunkDisplay('table')}
                  className={`view-toggle-btn ${chunkDisplay === 'table' ? 'active' : ''}`}
                >
                  <Table size={14} />
                  <span>Tabela</span>
                </button>
                <button
                  type="button"
                  onClick={() => setChunkDisplay('cards')}
                  className={`view-toggle-btn ${chunkDisplay === 'cards' ? 'active' : ''}`}
                >
                  <LayoutGrid size={14} />
                  <span>Cartões</span>
                </button>
              </div>
            </div>
          </div>

          {weekData.chunkCategories.map((cat, idx) => {
            const filteredItems = cat.items.filter((item) => {
              const q = chunkSearch.trim().toLowerCase();
              if (!q) return true;
              return (
                item.en.toLowerCase().includes(q) ||
                item.pt.toLowerCase().includes(q) ||
                (item.note && item.note.toLowerCase().includes(q))
              );
            });

            if (filteredItems.length === 0) return null;

            return (
              <div key={idx} className="chunk-category-block">
                <h3 className="category-title">{cat.title}</h3>

                {chunkDisplay === 'table' ? (
                  <div className="data-table-wrapper">
                    <table className="deluxe-table">
                      <thead>
                        <tr>
                          <th style={{ width: '56px' }}>#</th>
                          <th>Chunk em {lang.name} (Text 1)</th>
                          <th>Equivalência & Contexto em Português (Text 2)</th>
                          <th style={{ width: '100px', textAlign: 'right' }}>Áudio / Copiar</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredItems.map((item) => {
                          const copyKey = `chunk-${weekData.week}-${item.id}`;
                          return (
                            <tr key={item.id}>
                              <td className="td-id">{item.id}</td>
                              <td className="td-en">
                                "{item.en}"
                                {item.note && <div className="table-sub-note">💡 {item.note}</div>}
                              </td>
                              <td className="td-pt">{item.pt}</td>
                              <td className="td-actions">
                                <button
                                  type="button"
                                  onClick={() => lang.speak(item.en, speechRate)}
                                  className="icon-btn indigo"
                                  title={`Ouvir em ${lang.nameLower}`}
                                >
                                  <Volume2 size={15} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => copyText(item.en, copyKey)}
                                  className="icon-btn ghost"
                                  title="Copiar chunk"
                                >
                                  {copiedId === copyKey ? <Check size={14} /> : <Copy size={14} />}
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
                    {filteredItems.map((item) => {
                      const copyKey = `chunk-${weekData.week}-${item.id}`;
                      return (
                        <div key={item.id} className="chunk-item-card">
                          <div className="chunk-item-top">
                            <span className="chunk-num">Chunk #{item.id}</span>
                            <div className="chunk-actions">
                              <button
                                type="button"
                                onClick={() => lang.speak(item.en, speechRate)}
                                className="icon-btn indigo"
                                title={`Ouvir em ${lang.nameLower}`}
                              >
                                <Volume2 size={15} />
                              </button>
                              <button
                                type="button"
                                onClick={() => copyText(item.en, copyKey)}
                                className="icon-btn ghost"
                                title="Copiar chunk"
                              >
                                {copiedId === copyKey ? <Check size={14} /> : <Copy size={14} />}
                              </button>
                            </div>
                          </div>
                          <div className="chunk-en">"{item.en}"</div>
                          <div className="chunk-pt">{item.pt}</div>
                          {item.note && <div className="chunk-note">💡 {item.note}</div>}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* 2. Shadowing Scripts */}
      {(activeTab === 'all' || activeTab === 'shadowing') && (
        <section className="section-card">
          <div className="section-header">
            <h2>2. Scripts de Shadowing da Semana {weekData.week} (40 min/dia)</h2>
            <p className="text-muted">
              <strong>💡 Como treinar:</strong> Ouça o áudio acompanhando o texto na 1ª vez. Depois, faça o Shadowing ativo falando junto em voz alta até conseguir ler o texto inteiro em <strong>menos de 45 segundos</strong> com ritmo natural.
            </p>
          </div>

          <div className="scripts-stack">
            {weekData.scripts.map((script) => {
              const isPlaying = playingScriptId === script.id;
              return (
                <div key={script.id} className="script-studio-card">
                  <div className="script-studio-header">
                    <div>
                      <h3>{script.title}</h3>
                      <span className="script-sub">{script.subtitle}</span>
                    </div>
                    <div className="script-studio-actions">
                      <button
                        type="button"
                        onClick={() => playFullScript(script.id, script.lines)}
                        className={`btn-primary ${isPlaying ? 'playing' : ''}`}
                      >
                        {isPlaying ? <Square size={15} /> : <Volume2 size={15} />}
                        <span>{isPlaying ? 'Parar Áudio' : `Ouvir Script (${speechRate}x)`}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            script.lines.map((l) => (l.speaker ? `${l.speaker}: ${l.text}` : l.text)).join('\n'),
                            script.id
                          )
                        }
                        className="btn-secondary"
                      >
                        {copiedId === script.id ? <Check size={15} /> : <Copy size={15} />}
                        <span>{copiedId === script.id ? 'Copiado!' : 'Copiar'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="script-lines">
                    {script.lines.map((line, lIdx) => (
                      <div
                        key={lIdx}
                        className="script-line"
                        onClick={() => lang.speak(line.text, speechRate)}
                        title="Clique no parágrafo para ouvir apenas este trecho"
                      >
                        {line.speaker && <span className="speaker-badge">{line.speaker}:</span>}
                        <p className="script-text">"{line.text}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Daily Recording Challenges */}
      {(activeTab === 'all' || activeTab === 'challenges') && (
        <section className="section-card">
          <div className="section-header">
            <h2>3. Desafios Diários de Fala (3 Níveis: 🌱 Iniciante → 🚀 Prático → 🏆 Completo)</h2>
            <p className="text-muted">
              Comece falando a <strong>🌱 Frase Curta Iniciante</strong> (com pronúncia guiada!) para destravar sem medo. Quando acertar, suba para o nível <strong>🚀 Prático</strong> ou <strong>🏆 Completo</strong> no seu próprio ritmo:
            </p>
          </div>

          <div className="challenges-stack">
            {weekData.challenges.map((ch) => {
              const isDone = Boolean(checks[ch.storageKey]);
              const allWeekChunks = weekData.chunkCategories.flatMap((c) => c.items);
              const dayModels = getModelsForChallenge(ch.storageKey, ch.title, allWeekChunks, lang.challengeModels, lang.placeholderFallback);
              return (
                <div
                  key={ch.day}
                  className={`challenge-card ${isDone ? 'completed' : ''} ${ch.isCheckpoint ? 'checkpoint' : ''}`}
                >
                  <label className="challenge-main-row">
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={(e) => onToggleCheck(ch.storageKey, e.target.checked)}
                      className="challenge-checkbox"
                    />
                    <div className="challenge-text-content">
                      <div className="challenge-title-row">
                        <span className="challenge-day-title">{ch.title}</span>
                        {ch.isCheckpoint && (
                          <span className="checkpoint-badge">🏆 Checkpoint Oficial</span>
                        )}
                        {isDone && <span className="done-tag">✓ Concluído</span>}
                      </div>
                      <p className="challenge-desc">{ch.description}</p>
                    </div>
                  </label>

                  <VoiceRecorder
                    dayLabel={`Semana ${weekData.week} - Dia ${ch.day}`}
                    models={dayModels}
                    speechRate={speechRate}
                    isCompleted={isDone}
                    onMarkCompleted={() => onToggleCheck(ch.storageKey, true)}
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. AI Voice Roleplay Prompt */}
      {(activeTab === 'all' || activeTab === 'roleplay') && (
        <section className="section-card">
          <div className="section-header-flex">
            <div>
              <h2>4. {weekData.roleplayTitle}</h2>
              <p className="text-muted">
                Copie e cole este comando no seu app de IA por voz (ChatGPT Voice, Gemini Live, Claude) ou use com um parceiro de estudos:
              </p>
            </div>
            <button
              type="button"
              onClick={() => copyText(weekData.roleplayPrompt, `prompt-${weekData.week}`)}
              className="btn-primary"
            >
              {copiedId === `prompt-${weekData.week}` ? <Check size={16} /> : <Copy size={16} />}
              <span>
                {copiedId === `prompt-${weekData.week}` ? 'Prompt Copiado! ✓' : 'Copiar Prompt de Roleplay'}
              </span>
            </button>
          </div>

          <div className="prompt-terminal">
            <div className="terminal-dots">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="terminal-title">roleplay-week-{formatWeekNum(weekData.week)}.prompt</span>
            </div>
            <pre>{weekData.roleplayPrompt}</pre>
          </div>
        </section>
      )}

      {/* Bottom Prev/Next Navigation */}
      <div className="bottom-nav-grid">
        <button
          type="button"
          onClick={() => onNavigateWeek(weekData.week > 1 ? weekData.week - 1 : null)}
          className="bottom-nav-card prev"
        >
          <span className="nav-dir">
            <ChevronLeft size={15} /> Anterior
          </span>
          <span className="nav-target">
            {weekData.week > 1 ? `Semana ${formatWeekNum(weekData.week - 1)}` : 'Painel Geral (Início)'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigateWeek(weekData.week < lang.weeks.length ? weekData.week + 1 : null)}
          className="bottom-nav-card next"
        >
          <span className="nav-dir">
            Próximo <ChevronRight size={15} />
          </span>
          <span className="nav-target">
            {weekData.week < lang.weeks.length
              ? `Semana ${formatWeekNum(weekData.week + 1)}`
              : 'Voltar ao Painel Geral'}
          </span>
        </button>
      </div>
    </div>
  );
};
