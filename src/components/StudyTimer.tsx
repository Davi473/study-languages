import React, { useState, useEffect } from 'react';
import { Timer, Play, Pause, RotateCcw, Zap } from 'lucide-react';

const PRESETS = [
  { label: 'Chunks (20m)', seconds: 20 * 60 },
  { label: 'Shadowing (40m)', seconds: 40 * 60 },
  { label: 'Monólogo (20m)', seconds: 20 * 60 },
  { label: 'Roleplay (40m)', seconds: 40 * 60 },
  { label: 'Sprint 45s', seconds: 45 }
];

export const StudyTimer: React.FC = () => {
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [initialSeconds, setInitialSeconds] = useState(20 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [activeLabel, setActiveLabel] = useState('Chunks (20m)');

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const selectPreset = (preset: { label: string; seconds: number }) => {
    setIsRunning(false);
    setActiveLabel(preset.label);
    setInitialSeconds(preset.seconds);
    setSecondsLeft(preset.seconds);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progressPct = initialSeconds > 0 ? Math.round(((initialSeconds - secondsLeft) / initialSeconds) * 100) : 0;

  return (
    <div className="timer-card">
      <div className="timer-header">
        <div className="timer-title">
          <Timer size={16} className="text-sky" />
          <span>Timer de Treino Ativo</span>
        </div>
        <span className="timer-badge">{activeLabel}</span>
      </div>

      <div className="timer-display-row">
        <div className="timer-digits">{formatTime(secondsLeft)}</div>
        <div className="timer-controls">
          <button
            type="button"
            onClick={() => setIsRunning(!isRunning)}
            className={`timer-btn ${isRunning ? 'warning' : 'primary'}`}
            title={isRunning ? 'Pausar' : 'Iniciar'}
          >
            {isRunning ? <Pause size={15} /> : <Play size={15} />}
            <span>{isRunning ? 'Pausar' : 'Iniciar'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsRunning(false);
              setSecondsLeft(initialSeconds);
            }}
            className="timer-btn ghost"
            title="Reiniciar"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      <div className="timer-progress-track">
        <div className="timer-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <div className="timer-presets">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => selectPreset(p)}
            className={`preset-chip ${activeLabel === p.label ? 'active' : ''}`}
          >
            {p.seconds === 45 && <Zap size={11} />}
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
};
