import { useState } from 'react';
import './Quiz.css';
import { ELECTION_TYPES, QUIZ_ACHIEVEMENTS } from '../data/electionData';
import { Trophy, RotateCcw, ChevronRight, Star } from 'lucide-react';

// Gather all quiz questions from all timelines
function getAllQuestions() {
  const questions = [];
  Object.values(ELECTION_TYPES).forEach(type => {
    type.timeline.forEach(step => {
      if (step.quiz) {
        questions.push({
          ...step.quiz,
          category: type.name,
          phase: step.phase,
          stepIcon: step.icon,
        });
      }
    });
  });
  return questions;
}

const ALL_QUESTIONS = getAllQuestions();

export default function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState([]);

  const q = ALL_QUESTIONS[currentIdx];
  const progress = ((currentIdx) / ALL_QUESTIONS.length) * 100;

  const handleSubmit = () => {
    if (!selected) return;
    const correct = selected === q.answer;
    if (correct) setScore(s => s + 1);
    setAnswers(prev => [...prev, { question: q.question, selected, correct, answer: q.answer }]);
    setSubmitted(true);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= ALL_QUESTIONS.length) {
      setFinished(true);
    } else {
      setCurrentIdx(i => i + 1);
      setSelected(null);
      setSubmitted(false);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
    setFinished(false);
    setAnswers([]);
  };

  const finalScore = score;
  const achievement = [...QUIZ_ACHIEVEMENTS].reverse().find(a => finalScore >= a.score) || QUIZ_ACHIEVEMENTS[0];

  if (finished) {
    return (
      <section className="quiz-section" id="quiz">
        <div className="container">
          <div className="quiz-finished card animate-fade-up">
            <div className="quiz-finished-header">
              <div className="finished-badge">{achievement.badge}</div>
              <h2 className="finished-title">{achievement.title}</h2>
              <p className="finished-desc">{achievement.desc}</p>
            </div>

            <div className="score-display">
              <div className="score-circle">
                <span className="score-num">{finalScore}</span>
                <span className="score-denom">/{ALL_QUESTIONS.length}</span>
              </div>
              <div className="score-label">Correct Answers</div>
              <div className="progress-bar-track" style={{ width: '200px', margin: '0 auto' }}>
                <div className="progress-bar-fill" style={{ width: `${(finalScore / ALL_QUESTIONS.length) * 100}%` }} />
              </div>
            </div>

            {/* Answer review */}
            <div className="answer-review">
              <h4 className="review-title">Answer Review</h4>
              {answers.map((a, i) => (
                <div key={i} className={`review-item ${a.correct ? 'correct' : 'wrong'}`}>
                  <span className="review-icon">{a.correct ? '✅' : '❌'}</span>
                  <div>
                    <div className="review-q">{a.question}</div>
                    {!a.correct && <div className="review-correct">✓ {a.answer}</div>}
                  </div>
                </div>
              ))}
            </div>

            <button className="btn btn-primary" onClick={handleReset} style={{ marginTop: 8, justifyContent: 'center', width: '100%' }}>
              <RotateCcw size={16} /> Retake Quiz
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="quiz-section" id="quiz">
      <div className="container">
        <div className="section-head">
          <p className="section-label">Test Your Knowledge</p>
          <h2 className="section-title">ElectIQ Quiz</h2>
          <p className="section-subtitle">
            {ALL_QUESTIONS.length} questions covering Parliamentary and Local election processes.
          </p>
        </div>

        <div className="quiz-shell card animate-fade-up">
          {/* Progress */}
          <div className="quiz-progress">
            <div className="qp-meta">
              <span className="qp-step">Question {currentIdx + 1} of {ALL_QUESTIONS.length}</span>
              <span className="qp-score">
                <Star size={14} /> Score: {score}
              </span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Category tag */}
          <div className="quiz-meta">
            <span className="badge badge-blue">{q.stepIcon} {q.category}</span>
            <span className="badge badge-gold">{q.phase}</span>
          </div>

          {/* Question */}
          <h3 className="quiz-q-text">{q.question}</h3>

          {/* Options */}
          <div className="quiz-options-grid">
            {q.options.map((opt, i) => {
              let cls = 'qz-option';
              if (submitted) {
                if (opt === q.answer)       cls += ' correct';
                else if (opt === selected)  cls += ' wrong';
              } else if (selected === opt) cls += ' selected';
              return (
                <button
                  key={i}
                  className={cls}
                  onClick={() => !submitted && setSelected(opt)}
                  disabled={submitted}
                >
                  <span className="qz-letter">{String.fromCharCode(65 + i)}</span>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {submitted && (
            <div className={`qz-explanation ${selected === q.answer ? 'exp-correct' : 'exp-wrong'} animate-fade-in`}>
              <span>{selected === q.answer ? '🎉' : '💡'}</span>
              <p>{q.explanation}</p>
            </div>
          )}

          {/* Action */}
          <div className="quiz-actions">
            {!submitted ? (
              <button
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={!selected}
                style={{ justifyContent: 'center', flex: 1 }}
              >
                Confirm Answer
              </button>
            ) : (
              <button
                className="btn btn-primary"
                onClick={handleNext}
                style={{ justifyContent: 'center', flex: 1 }}
              >
                {currentIdx + 1 >= ALL_QUESTIONS.length ? (
                  <><Trophy size={16} /> See Results</>
                ) : (
                  <>Next Question <ChevronRight size={16} /></>
                )}
              </button>
            )}
            <button className="btn" style={{ background: 'rgba(26,60,110,0.08)', color: 'var(--primary)', fontFamily: 'Inter', cursor: 'pointer' }} onClick={handleReset}>
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
