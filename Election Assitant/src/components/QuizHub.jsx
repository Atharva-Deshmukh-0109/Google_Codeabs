import { useState, useEffect } from 'react';
import { QUIZ_LEVELS } from '../data/quizData';
import { Trophy, RotateCcw, ChevronRight, Lock, Star } from 'lucide-react';
import './QuizHub.css';

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

const STORAGE_KEY = 'electiq_quiz_progress';
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}
function saveProgress(p) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch {}
}

export default function QuizHub() {
  const [progress, setProgress] = useState(loadProgress);
  const [activeLevel, setActiveLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showDYK, setShowDYK] = useState(false);
  const [showBadges, setShowBadges] = useState(false);

  const isUnlocked = (levelId) => {
    const idx = QUIZ_LEVELS.findIndex(l => l.id === levelId);
    if (idx === 0) return true;
    return progress[QUIZ_LEVELS[idx - 1].id]?.completed;
  };

  const startLevel = (level) => {
    if (!isUnlocked(level.id)) return;
    setActiveLevel(level);
    setQuestions(shuffle(level.questions));
    setIdx(0); setSelected(null); setSubmitted(false);
    setScore(0); setFinished(false); setShowDYK(false);
  };

  const handleSubmit = () => {
    if (!selected) return;
    const correct = selected === questions[idx].answer;
    if (correct) setScore(s => s + 1);
    setSubmitted(true);
    setShowDYK(false);
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      const newProgress = {
        ...progress,
        [activeLevel.id]: { completed: true, score, total: questions.length, best: Math.max(score, progress[activeLevel.id]?.best || 0) }
      };
      setProgress(newProgress);
      saveProgress(newProgress);
      setFinished(true);
    } else {
      setIdx(i => i + 1);
      setSelected(null); setSubmitted(false); setShowDYK(false);
    }
  };

  if (showBadges) return <BadgeCollection progress={progress} onBack={() => setShowBadges(false)} />;

  if (!activeLevel) return (
    <div className="quiz-hub-page">
      <div className="container">
        <div className="qh-header animate-fade-up">
          <p className="section-label">Test Your Knowledge</p>
          <h1 className="section-title">Quiz Hub</h1>
          <p className="section-subtitle">5 levels from Novice to Champion — unlock them one by one.</p>
          <button className="btn btn-gold" onClick={() => setShowBadges(true)} style={{ marginTop: 16 }}>
            <Trophy size={16} /> My Badges
          </button>
        </div>

        <div className="level-grid animate-fade-up" style={{ animationDelay: '0.15s' }}>
          {QUIZ_LEVELS.map((level, i) => {
            const unlocked = isUnlocked(level.id);
            const done = progress[level.id]?.completed;
            return (
              <div key={level.id}
                className={`level-card card ${unlocked ? 'level-unlocked' : 'level-locked'} ${done ? 'level-done' : ''}`}
                style={{ '--lvl-color': level.color }}
                onClick={() => startLevel(level)}
              >
                {!unlocked && <div className="lock-overlay"><Lock size={28} /></div>}
                <div className="level-top">
                  <span className="level-emoji">{level.emoji}</span>
                  <span className="level-num">Level {i + 1}</span>
                </div>
                <h3 className="level-name">{level.label}</h3>
                <p className="level-desc">{level.description}</p>
                <div className="level-footer">
                  <span className="level-count">10 questions</span>
                  {done && (
                    <span className="level-best">
                      <Star size={12} fill="currentColor" /> Best: {progress[level.id].best}/10
                    </span>
                  )}
                </div>
                {!unlocked && <p className="level-unlock-hint">Complete Level {i} to unlock</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const q = questions[idx];

  if (finished) return (
    <div className="quiz-hub-page">
      <div className="container">
        <div className="quiz-result card animate-fade-up">
          <div className="qr-badge-big">{activeLevel.badge.emoji}</div>
          <h2 className="qr-title">{score >= 8 ? activeLevel.badge.name : 'Quiz Complete!'}</h2>
          <p className="qr-desc">{score >= 8 ? activeLevel.badge.desc : `You scored ${score}/10 — try again to earn the badge!`}</p>
          <div className="score-circle" style={{ '--s-color': activeLevel.color }}>
            <span className="score-big">{score}</span>
            <span className="score-denom">/10</span>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginTop: 24 }}>
            <button className="btn btn-primary" onClick={() => startLevel(activeLevel)}>
              <RotateCcw size={16} /> Retry Level
            </button>
            <button className="btn btn-gold" onClick={() => setActiveLevel(null)}>
              All Levels
            </button>
            <button className="btn btn-gold" onClick={() => setShowBadges(true)}>
              <Trophy size={16} /> View Badges
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const pct = (idx / questions.length) * 100;

  return (
    <div className="quiz-hub-page">
      <div className="container">
        {/* Back + level */}
        <div className="quiz-topbar animate-fade-up">
          <button className="btn btn-ghost" onClick={() => setActiveLevel(null)}
            style={{ background: 'rgba(26,60,110,0.08)', color: 'var(--primary)', border: 'none', fontFamily: 'Inter' }}>
            ← All Levels
          </button>
          <span className="badge" style={{ background: activeLevel.colorLight, color: activeLevel.color }}>
            {activeLevel.emoji} {activeLevel.label}
          </span>
        </div>

        <div className="quiz-play-shell card animate-fade-up" style={{ animationDelay: '0.1s', '--lvl-color': activeLevel.color }}>
          {/* Progress */}
          <div className="qz-progress">
            <span className="qz-step">Q {idx + 1} / {questions.length}</span>
            <span className="qz-score"><Star size={13} /> {score}</span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${pct}%`, background: activeLevel.color }} />
          </div>

          {/* Question */}
          <h3 className="qz-question">{q.q}</h3>

          {/* Options */}
          <div className="qz-options">
            {q.options.map((opt, i) => {
              let cls = 'qz-opt';
              if (submitted) {
                if (opt === q.answer) cls += ' qz-correct';
                else if (opt === selected) cls += ' qz-wrong';
              } else if (selected === opt) cls += ' qz-selected';
              return (
                <button key={i} className={cls} style={{ '--o-color': activeLevel.color }}
                  onClick={() => !submitted && setSelected(opt)} disabled={submitted}>
                  <span className="qz-letter">{String.fromCharCode(65 + i)}</span>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {submitted && (
            <div className={`qz-exp animate-fade-in ${selected === q.answer ? 'exp-correct' : 'exp-wrong'}`}>
              <span>{selected === q.answer ? '🎉' : '💡'}</span>
              <p>{q.explanation}</p>
            </div>
          )}

          {/* Did you know */}
          {submitted && (
            <button className="dyk-toggle" onClick={() => setShowDYK(v => !v)}>
              {showDYK ? '▲' : '▼'} Did you know?
            </button>
          )}
          {submitted && showDYK && (
            <div className="dyk-card animate-fade-in">
              <span className="dyk-icon">💡</span>
              <p>{q.didYouKnow}</p>
            </div>
          )}

          {/* Actions */}
          <div className="qz-actions">
            {!submitted
              ? <button className="btn btn-primary" onClick={handleSubmit} disabled={!selected} style={{ flex: 1, justifyContent: 'center' }}>Confirm Answer</button>
              : <button className="btn btn-primary" onClick={handleNext} style={{ flex: 1, justifyContent: 'center', background: activeLevel.color }}>
                  {idx + 1 >= questions.length ? <><Trophy size={16} /> See Result</> : <>Next <ChevronRight size={16} /></>}
                </button>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

function BadgeCollection({ progress, onBack }) {
  return (
    <div className="quiz-hub-page">
      <div className="container">
        <div className="badge-page animate-fade-up">
          <button className="btn" onClick={onBack}
            style={{ background: 'rgba(26,60,110,0.08)', color: 'var(--primary)', border: 'none', fontFamily: 'Inter', cursor: 'pointer', marginBottom: 24 }}>
            ← Back to Levels
          </button>
          <h2 className="section-title">My Badges 🏆</h2>
          <p className="section-subtitle">Earn badges by completing each quiz level with 8 or more correct answers.</p>
          <div className="badge-collection">
            {QUIZ_LEVELS.map((level) => {
              const earned = progress[level.id]?.best >= 8;
              return (
                <div key={level.id} className={`badge-item card ${earned ? 'badge-earned' : 'badge-locked'}`}
                  style={{ '--b-color': level.color }}>
                  <div className="badge-emoji">{earned ? level.badge.emoji : '🔒'}</div>
                  <div className="badge-name">{level.badge.name}</div>
                  <div className="badge-level">{level.label}</div>
                  {earned
                    ? <p className="badge-desc">{level.badge.desc}</p>
                    : <p className="badge-desc locked-desc">Score 8+ on {level.label} to unlock</p>
                  }
                  {progress[level.id] && (
                    <div className="badge-score">Best: {progress[level.id].best}/10</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
