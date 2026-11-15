import React, { useState } from 'react';
import {
  Flame,
  Clock,
  Target,
  Award,
  ArrowRight,
  CheckCircle2,
  Download,
  Sparkles,
  ShieldAlert,
  Smartphone,
  Layers
} from 'lucide-react';
import { CourseModule, formatWeekNum } from '../data/curriculum';
import { useLang } from '../lang/LanguageContext';

interface DashboardProps {
  checks: Record<string, boolean>;
  onSelectWeek: (weekNum: number) => void;
  onOpenFlashcards: () => void;
  onOpenPractice?: () => void;
  onResetProgress: () => void;
}

export const DashboardView: React.FC<DashboardProps> = ({
  checks,
  onSelectWeek,
  onOpenFlashcards,
  onOpenPractice,
  onResetProgress
}) => {
  const lang = useLang();
  const [moduleFilter, setModuleFilter] = useState<'all' | CourseModule>('all');

  const completedTotal = lang.weeks.reduce(
    (acc, w) => acc + w.challenges.filter((c) => checks[c.storageKey]).length,
    0
  );
  const totalDays = lang.weeks.length * 7;
  const overallPct = Math.round((completedTotal / totalDays) * 100);
  const completedHours = Math.round(completedTotal * 2 * 10) / 10;

  let nextWeekToStudy = 1;
  for (const w of lang.weeks) {
    const doneInWeek = w.challenges.filter((c) => checks[c.storageKey]).length;
    if (doneInWeek < 7) {
      nextWeekToStudy = w.week;
      break;
    }
  }

  const filteredWeeks = lang.weeks.filter(
    (w) => moduleFilter === 'all' || w.module === moduleFilter
  );

  const handleDownloadDeck = () => {
    if (lang.deckDownloadUrl) {
      window.location.href = lang.deckDownloadUrl;
      return;
    }
    const header = [
      `*\tname\t${lang.deckName}`,
      `*\tvoice-1\t${lang.speechLang}`,
      '*\tvoice-2\tpt-BR',
      'Text 1\tText 2\tCategory 1\tCategory 2'
    ];
    const rows = lang.flashcards.map(
      (c) => `${c.front}\t${c.back}\tSemana ${formatWeekNum(c.week)}\t${c.module}`
    );
    const blob = new Blob([[...header, ...rows].join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = lang.deckFileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="view-container">
      {/* Hero Banner */}
      <header className="hero-banner">
        <div className="hero-content">
          <div className="hero-badge-row">
            <span className="pill-badge indigo">
              <Sparkles size={14} /> {lang.flag} Plano Oficial de {lang.name} • 10 Semanas (A0 → A1 → B1)
            </span>
            <span className="pill-badge teal">
              <Clock size={14} /> 2 Horas/Dia • +140h de Prática Ativa
            </span>
          </div>
          <h1>
            {lang.flag} Plano Intensivo de {lang.name} A0 → B1
          </h1>
          <p className="hero-subtitle">
            Com o <strong>Módulo de Fundação A0 → A1 (Semanas 01 e 02)</strong> para construir a base desde o absoluto zero, integrado ao <strong>Módulo de Destravamento A1 → B1 (Semanas 03 a 10)</strong>. Com <strong>120 minutos diários</strong> e repetição ativa no <strong>Flashcards Deluxe</strong>, você sai do zero até a independência na fala em {lang.nameLower} (B1).
          </p>

          <div className="hero-cta-row">
            <button
              type="button"
              onClick={() => onSelectWeek(nextWeekToStudy)}
              className="btn-primary lg"
            >
              <span>Continuar: Semana {formatWeekNum(nextWeekToStudy)}</span>
              <ArrowRight size={18} />
            </button>
            <button
              type="button"
              onClick={() => onSelectWeek(1)}
              className="btn-secondary lg"
            >
              <Layers size={18} />
              <span>Base A0 → A1 (Semana 01)</span>
            </button>
            {onOpenPractice && (
              <button
                type="button"
                onClick={onOpenPractice}
                className="btn-secondary lg"
                style={{ borderColor: 'var(--amber)', color: 'var(--amber)' }}
              >
                <Sparkles size={18} />
                <span>📘 Prática A0 → A1 (Practice Book)</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenFlashcards}
              className="btn-secondary lg"
            >
              <Smartphone size={18} />
              <span>Flashcards Deluxe ({lang.flashcards.length})</span>
            </button>
            <button type="button" onClick={handleDownloadDeck} className="btn-ghost lg">
              <Download size={17} />
              <span>Exportar p/ Flashcards Deluxe (.txt)</span>
            </button>
          </div>
        </div>

        {/* KPI Summary Cards */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-icon indigo">
              <Target size={20} />
            </div>
            <div>
              <div className="kpi-value">{overallPct}%</div>
              <div className="kpi-label">Progresso Geral (A0 → B1)</div>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon emerald">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div className="kpi-value">
                {completedTotal} <span className="kpi-sub">/ {totalDays} dias</span>
              </div>
              <div className="kpi-label">Desafios Gravados</div>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon amber">
              <Flame size={20} />
            </div>
            <div>
              <div className="kpi-value">
                {completedHours}h <span className="kpi-sub">/ 140h</span>
              </div>
              <div className="kpi-label">Horas de Fala Ativa</div>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon teal">
              <Award size={20} />
            </div>
            <div>
              <div className="kpi-value">250</div>
              <div className="kpi-label">Chunks A0 → B1</div>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Practice Book Card */}
      {onOpenPractice && (
        <section
          className="section-card"
          style={{
            background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--primary-soft) 100%)',
            border: '1px solid var(--primary-border)'
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap'
            }}
          >
            <div style={{ maxWidth: '680px' }}>
              <span className="pill-badge indigo" style={{ marginBottom: '8px' }}>
                <Sparkles size={13} /> English for Everyone: Level 1 Beginner Practice Book
              </span>
              <h3 style={{ margin: '6px 0', fontSize: '1.25rem', color: 'var(--text-main)' }}>
                Caderno Interativo de Atividades A0 → A1 (10 Unidades Práticas)
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5
                }}
              >
                Pratique ordenação de palavras, contrações (I am → I'm), preenchimento de lacunas com To Be, quadro interativo de construção de frases e interpretação de texto, com áudio nativo integrado!
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenPractice}
              className="btn-primary lg"
              style={{ whiteSpace: 'nowrap' }}
            >
              <span>Abrir Exercícios A0 → A1</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </section>
      )}

      {/* 10-Week Interactive Roadmap */}
      <section className="section-card">
        <div className="section-header-flex">
          <div>
            <h2>1. Cronograma Completo de 10 Semanas de {lang.name} (A0 → A1 → B1)</h2>
            <p className="text-muted">
              Filtre por módulo abaixo ou escolha qualquer semana para abrir os 25 chunks com voz nativa ({lang.speechLang}), estúdio de Shadowing, gravador de voz e roleplay de IA.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div className="week-filter-chips">
              <button
                type="button"
                onClick={() => setModuleFilter('all')}
                className={`filter-chip ${moduleFilter === 'all' ? 'active' : ''}`}
              >
                Trilha Completa A0 → B1 (10 Semanas)
              </button>
              <button
                type="button"
                onClick={() => setModuleFilter('A0-A1')}
                className={`filter-chip ${moduleFilter === 'A0-A1' ? 'active' : ''}`}
              >
                Módulo 1: Base A0 → A1 (Semanas 01–02)
              </button>
              <button
                type="button"
                onClick={() => setModuleFilter('A1-B1')}
                className={`filter-chip ${moduleFilter === 'A1-B1' ? 'active' : ''}`}
              >
                Módulo 2: Fluência A1 → B1 (Semanas 03–10)
              </button>
            </div>
            {completedTotal > 0 && (
              <button type="button" onClick={onResetProgress} className="btn-danger-outline">
                Resetar Progresso
              </button>
            )}
          </div>
        </div>

        <div className="roadmap-grid">
          {filteredWeeks.map((w) => {
            const doneCount = w.challenges.filter((c) => checks[c.storageKey]).length;
            const pct = Math.round((doneCount / 7) * 100);
            const isCompleted = doneCount === 7;
            const isCurrent = w.week === nextWeekToStudy;

            return (
              <div
                key={w.week}
                onClick={() => onSelectWeek(w.week)}
                className={`roadmap-card ${isCurrent ? 'current' : ''} ${isCompleted ? 'completed' : ''}`}
              >
                <div className="roadmap-card-top">
                  <span className="week-num-badge">
                    Semana {formatWeekNum(w.week)} • {w.module === 'A0-A1' ? 'Base A0-A1' : 'A1-B1'}
                  </span>
                  <span className="week-level-tag">{w.level}</span>
                </div>

                <h3 className="roadmap-card-title">{w.shortTitle}</h3>
                <p className="roadmap-card-desc">{w.description}</p>

                <div className="roadmap-progress-wrap">
                  <div className="roadmap-progress-labels">
                    <span>{doneCount}/7 dias concluídos</span>
                    <span className="pct">{pct}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${isCompleted ? 'emerald' : ''}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="roadmap-card-footer">
                  <span>Abrir Caderno da Semana {formatWeekNum(w.week)}</span>
                  <ArrowRight size={15} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 120-Minute Daily Routine Breakdown */}
      <section className="section-card">
        <div className="section-header">
          <h2>2. Como Dividir Suas 2 Horas Diárias (120 Minutos)</h2>
          <p className="text-muted">
            Você pode fazer as 2 horas seguidas (com 5 min de pausa no meio) ou dividir em <strong>1h de manhã/almoço + 1h à noite</strong>.
          </p>
        </div>

        <div className="routine-grid">
          {lang.routineBlocks.map((item) => (
            <div key={item.id} className={`routine-card ${item.color}`}>
              <div className="routine-card-header">
                <span className="routine-tag">{item.block}</span>
                <span className="routine-time">
                  <Clock size={14} /> {item.minutes} min
                </span>
              </div>
              <h3>{item.title}</h3>
              <ul className="routine-steps">
                {item.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Golden Rules */}
      <section className="section-card">
        <div className="section-header">
          <h2>3. Regras de Ouro para Sair do Zero (A0) e Chegar ao B1 em 10 Semanas</h2>
          <p className="text-muted">
            Estes 3 princípios garantem que seu estudo diário gere memória muscular real na fala em {lang.nameLower}.
          </p>
        </div>

        <div className="rules-grid">
          {lang.goldenRules.map((rule, idx) => (
            <div key={idx} className="rule-card">
              <div className="rule-num">
                <ShieldAlert size={17} />
                <span>Regra de Ouro #{idx + 1}</span>
              </div>
              <h3>{rule.title}</h3>
              <p>{rule.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
