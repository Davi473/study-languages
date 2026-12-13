import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  CheckCircle2,
  Menu,
  X,
  GraduationCap,
  Sparkles,
  Smartphone,
  Sun,
  Moon
} from 'lucide-react';
import { formatWeekNum } from './data/curriculum';
import { DashboardView } from './components/DashboardView';
import { WeekView } from './components/WeekView';
import { FlashcardsView } from './components/FlashcardsView';
import { PracticeBookView } from './components/PracticeBookView';
import { StudyTimer } from './components/StudyTimer';
import {
  LanguageProvider,
  LangCode,
  LANGUAGES,
  getLanguageFromPath
} from './lang/LanguageContext';

type ActiveRoute =
  | { type: 'dashboard' }
  | { type: 'flashcards' }
  | { type: 'practice' }
  | { type: 'week'; weekNum: number };

function detectInitialLang(): LangCode {
  if (typeof window === 'undefined') return 'en';
  return getLanguageFromPath(window.location.pathname) || 'en';
}

function parseRouteFromUrl(): ActiveRoute {
  if (typeof window === 'undefined') return { type: 'dashboard' };
  const searchParams = new URLSearchParams(window.location.search);
  const weekParam = searchParams.get('semana') || searchParams.get('week');
  if (weekParam) {
    const num = parseInt(weekParam, 10);
    if (!isNaN(num) && num >= 1 && num <= 10) {
      return { type: 'week', weekNum: num };
    }
  }
  const path = window.location.pathname.toLowerCase();
  if (path.includes('/flashcards')) {
    return { type: 'flashcards' };
  }
  if (path.includes('/practice') || path.includes('/pratica') || path.includes('/a0')) {
    return { type: 'practice' };
  }
  return { type: 'dashboard' };
}

export const App: React.FC = () => {
  const [langCode, setLangCode] = useState<LangCode>(detectInitialLang);
  const [route, setRoute] = useState<ActiveRoute>(parseRouteFromUrl);
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('study_platform_theme') || localStorage.getItem('en_b1_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const lang = LANGUAGES[langCode];

  // Document title and URL normalization
  useEffect(() => {
    document.title = lang.documentTitle;
  }, [lang.documentTitle]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('study_platform_theme', theme);
  }, [theme]);

  // Lock body scroll and handle Escape when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  // Handle browser Back / Forward (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const nextLang = getLanguageFromPath(window.location.pathname) || 'en';
      setLangCode(nextLang);
      setRoute(parseRouteFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Normalize root URL to /ingles if at root
  useEffect(() => {
    const p = window.location.pathname;
    if (p === '/' || p === '') {
      window.history.replaceState(null, '', '/ingles');
    }
  }, []);

  // Load progress from localStorage and server
  useEffect(() => {
    const localChecks: Record<string, boolean> = {};
    for (const lKey of ['en', 'de'] as LangCode[]) {
      const cfg = LANGUAGES[lKey];
      for (const w of cfg.weeks) {
        for (const ch of w.challenges) {
          if (localStorage.getItem(ch.storageKey) === 'true') {
            localChecks[ch.storageKey] = true;
          }
        }
      }
    }
    setChecks(localChecks);

    fetch('/api/progress')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.checks) {
          setChecks((prev) => ({ ...prev, ...data.checks }));
        }
      })
      .catch(() => {
        // Offline fallback
      });
  }, []);

  const handleToggleCheck = async (key: string, completed: boolean) => {
    localStorage.setItem(key, String(completed));
    setChecks((prev) => ({ ...prev, [key]: completed }));

    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, completed })
      });
      if (res.ok) {
        const updated = await res.json();
        if (updated.checks) {
          setChecks((prev) => ({ ...prev, ...updated.checks }));
        }
      }
    } catch {
      // Saved in localStorage
    }
  };

  const handleResetProgress = async () => {
    const confirmMsg = `Tem certeza que deseja zerar o seu progresso de 10 semanas em ${lang.name}?`;
    if (!window.confirm(confirmMsg)) return;

    for (const w of lang.weeks) {
      for (const ch of w.challenges) {
        localStorage.removeItem(ch.storageKey);
      }
    }
    setChecks((prev) => {
      const next = { ...prev };
      for (const w of lang.weeks) {
        for (const ch of w.challenges) {
          delete next[ch.storageKey];
        }
      }
      return next;
    });

    try {
      await fetch('/api/progress', { method: 'DELETE' });
    } catch {
      // Ignore
    }
  };

  const switchLanguage = (target: LangCode) => {
    if (target === langCode) return;
    setLangCode(target);
    const targetPath = target === 'de' ? '/alemao' : '/ingles';
    window.history.pushState(null, '', targetPath);
    setRoute({ type: 'dashboard' });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (nextRoute: ActiveRoute) => {
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const basePath = langCode === 'de' ? '/alemao' : '/ingles';
    if (nextRoute.type === 'dashboard') {
      window.history.pushState(null, '', basePath);
    } else if (nextRoute.type === 'flashcards') {
      window.history.pushState(null, '', `${basePath}/flashcards`);
    } else if (nextRoute.type === 'practice') {
      window.history.pushState(null, '', `${basePath}/practice`);
    } else if (nextRoute.type === 'week') {
      window.history.pushState(null, '', `${basePath}?semana=${nextRoute.weekNum}`);
    }
  };

  const totalDays = lang.weeks.length * 7;
  const completedTotal = lang.weeks.reduce(
    (acc, w) => acc + w.challenges.filter((c) => checks[c.storageKey]).length,
    0
  );
  const overallPct = Math.round((completedTotal / totalDays) * 100);

  const selectedWeekData =
    route.type === 'week'
      ? lang.weeks.find((w) => w.week === route.weekNum) || lang.weeks[0]
      : null;

  const a0Weeks = lang.weeks.filter((w) => w.module === 'A0-A1');
  const a1b1Weeks = lang.weeks.filter((w) => w.module === 'A1-B1');

  return (
    <LanguageProvider lang={langCode}>
      <div className="app-shell">
        {/* Mobile Top Bar */}
        <header className="mobile-topbar">
          <div className="brand-logo" onClick={() => navigate({ type: 'dashboard' })}>
            <div className="brand-icon">
              <GraduationCap size={20} />
            </div>
            <div>
              <span className="brand-title">
                {lang.flag} {lang.brandTitle}
              </span>
              <span className="brand-sub">A0 → B1 • Flashcards Deluxe</span>
            </div>
          </div>
          <div className="mobile-topbar-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              title="Alternar tema Claro / Escuro"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </header>

        {/* Mobile / Tablet Drawer Backdrop */}
        {mobileMenuOpen && (
          <div
            className="sidebar-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Sidebar Navigation */}
        <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="sidebar-top-row">
            <div className="sidebar-brand" onClick={() => navigate({ type: 'dashboard' })}>
              <div className="brand-icon">
                <GraduationCap size={21} />
              </div>
              <div>
                <div className="brand-title">
                  {lang.flag} {lang.brandTitle}
                </div>
                <div className="brand-sub">Plano Intensivo A0 → B1</div>
              </div>
            </div>
            <div className="sidebar-top-actions">
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                title={theme === 'light' ? 'Ativar Modo Escuro Suave' : 'Ativar Modo Claro Amigável'}
              >
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              </button>
              <button
                type="button"
                className="sidebar-close-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar menu"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Language Switcher */}
          <div className="lang-switcher-row">
            <button
              type="button"
              onClick={() => switchLanguage('en')}
              className={`lang-switch-btn ${langCode === 'en' ? 'active' : ''}`}
            >
              <span>🇺🇸 Inglês</span>
            </button>
            <button
              type="button"
              onClick={() => switchLanguage('de')}
              className={`lang-switch-btn ${langCode === 'de' ? 'active' : ''}`}
            >
              <span>🇩🇪 Alemão</span>
            </button>
          </div>

          {/* Overall Progress Widget */}
          <div className="sidebar-progress-box">
            <div className="sidebar-progress-top">
              <span className="progress-title">
                <Sparkles size={13} /> Progresso ({lang.name})
              </span>
              <span className="progress-pct">{overallPct}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${overallPct}%` }} />
            </div>
            <div className="sidebar-progress-sub">
              {completedTotal} de {totalDays} desafios concluídos
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="sidebar-nav">
            <div className="nav-group-label">Visão Geral & Repetição</div>
            <button
              type="button"
              onClick={() => navigate({ type: 'dashboard' })}
              className={`nav-item ${route.type === 'dashboard' ? 'active' : ''}`}
            >
              <LayoutDashboard size={17} />
              <span>Painel & Rotina Diária</span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ type: 'flashcards' })}
              className={`nav-item ${route.type === 'flashcards' ? 'active' : ''}`}
            >
              <Smartphone size={17} />
              <span>Flashcards Deluxe ({lang.flashcards.length})</span>
            </button>

            <div className="nav-group-label">Módulo 1 • Fundação A0 → A1 (Do Zero)</div>
            {langCode === 'en' && (
              <button
                type="button"
                onClick={() => navigate({ type: 'practice' })}
                className={`nav-item ${route.type === 'practice' ? 'active' : ''}`}
                style={{
                  background: route.type === 'practice' ? 'var(--primary)' : 'var(--amber-soft)',
                  border: '1px solid var(--amber-border)',
                  color: route.type === 'practice' ? '#ffffff' : 'var(--amber)',
                  marginBottom: '8px'
                }}
              >
                <Sparkles size={17} />
                <span style={{ fontWeight: 700 }}>Prática A0 → A1 (Practice Book)</span>
              </button>
            )}
            <div className="weeks-nav-list">
              {a0Weeks.map((w) => {
                const doneInWeek = w.challenges.filter((c) => checks[c.storageKey]).length;
                const isWeekDone = doneInWeek === 7;
                const isActive = route.type === 'week' && route.weekNum === w.week;

                return (
                  <button
                    key={w.week}
                    type="button"
                    onClick={() => navigate({ type: 'week', weekNum: w.week })}
                    className={`nav-item week-nav-item ${isActive ? 'active' : ''}`}
                  >
                    <div className="week-nav-left">
                      <BookOpen size={15} className="week-nav-icon" />
                      <div>
                        <div className="week-nav-title">
                          Semana {formatWeekNum(w.week)} • {w.level}
                        </div>
                        <div className="week-nav-sub">{w.shortTitle}</div>
                      </div>
                    </div>
                    <span className={`week-nav-badge ${isWeekDone ? 'done' : ''}`}>
                      {isWeekDone ? <CheckCircle2 size={13} /> : `${doneInWeek}/7`}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="nav-group-label">Módulo 2 • Fluência A1 → B1</div>
            <div className="weeks-nav-list">
              {a1b1Weeks.map((w) => {
                const doneInWeek = w.challenges.filter((c) => checks[c.storageKey]).length;
                const isWeekDone = doneInWeek === 7;
                const isActive = route.type === 'week' && route.weekNum === w.week;

                return (
                  <button
                    key={w.week}
                    type="button"
                    onClick={() => navigate({ type: 'week', weekNum: w.week })}
                    className={`nav-item week-nav-item ${isActive ? 'active' : ''}`}
                  >
                    <div className="week-nav-left">
                      <BookOpen size={15} className="week-nav-icon" />
                      <div>
                        <div className="week-nav-title">Semana {formatWeekNum(w.week)}</div>
                        <div className="week-nav-sub">{w.shortTitle}</div>
                      </div>
                    </div>
                    <span className={`week-nav-badge ${isWeekDone ? 'done' : ''}`}>
                      {isWeekDone ? <CheckCircle2 size={13} /> : `${doneInWeek}/7`}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Interactive Study Timer in Sidebar */}
          <div className="sidebar-footer">
            <StudyTimer />
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="main-content">
          {route.type === 'dashboard' && (
            <DashboardView
              checks={checks}
              onSelectWeek={(weekNum) => navigate({ type: 'week', weekNum })}
              onOpenFlashcards={() => navigate({ type: 'flashcards' })}
              onOpenPractice={() => navigate({ type: 'practice' })}
              onResetProgress={handleResetProgress}
            />
          )}

          {route.type === 'flashcards' && <FlashcardsView />}

          {route.type === 'practice' && (
            <PracticeBookView
              checks={checks}
              onToggleCheck={handleToggleCheck}
              onNavigateDashboard={() => navigate({ type: 'dashboard' })}
            />
          )}

          {route.type === 'week' && selectedWeekData && (
            <WeekView
              weekData={selectedWeekData}
              checks={checks}
              onToggleCheck={handleToggleCheck}
              onOpenPractice={() => navigate({ type: 'practice' })}
              onNavigateWeek={(w) =>
                w === null ? navigate({ type: 'dashboard' }) : navigate({ type: 'week', weekNum: w })
              }
            />
          )}
        </main>
      </div>
    </LanguageProvider>
  );
};
