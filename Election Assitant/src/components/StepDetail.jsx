import { useState } from 'react';
import './StepDetail.css';
import { X, ExternalLink, CheckCircle2, ChevronRight, Lightbulb } from 'lucide-react';

export default function StepDetail({ step, onClose }) {
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleQuizSubmit = () => {
    if (quizAnswer) setQuizSubmitted(true);
  };

  const resetQuiz = () => {
    setQuizAnswer(null);
    setQuizSubmitted(false);
  };

  return (
    <div className="step-detail card" style={{ '--step-color': step.color }}>
      {/* Header */}
      <div className="sd-header" style={{ background: step.color }}>
        <div className="sd-header-content">
          <span className="sd-icon">{step.icon}</span>
          <div>
            <div className="badge sd-phase-badge">{step.phase}</div>
            <h3 className="sd-title">{step.title}</h3>
            <p className="sd-duration">⏱ {step.duration}</p>
          </div>
        </div>
        <button className="sd-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
      </div>

      {/* Steps */}
      <div className="sd-body">
        <div className="sd-section">
          <h4 className="sd-section-title">
            <CheckCircle2 size={16} style={{ color: step.color }} />
            Step-by-Step Guide
          </h4>
          <div className="sd-steps">
            {step.details.map((d, i) => (
              <div key={i} className="sd-step" style={{ '--step-color': step.color }}>
                <div className="sd-step-num">{d.step}</div>
                <div className="sd-step-content">
                  <div className="sd-step-title">{d.title}</div>
                  <div className="sd-step-desc">{d.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        {step.resources && step.resources.length > 0 && (
          <div className="sd-section">
            <h4 className="sd-section-title">
              <ExternalLink size={16} style={{ color: step.color }} />
              Official Resources
            </h4>
            <div className="sd-resources">
              {step.resources.map((r, i) => (
                <a
                  key={i}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sd-resource-link"
                >
                  {r.label} <ChevronRight size={13} />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Quiz */}
        {step.quiz && (
          <div className="sd-section">
            <h4 className="sd-section-title">
              <Lightbulb size={16} style={{ color: step.color }} />
              Quick Quiz
            </h4>
            <div className="sd-quiz">
              <p className="quiz-question">{step.quiz.question}</p>
              <div className="quiz-options">
                {step.quiz.options.map((opt, i) => {
                  let optClass = 'quiz-option';
                  if (quizSubmitted) {
                    if (opt === step.quiz.answer) optClass += ' correct';
                    else if (opt === quizAnswer) optClass += ' wrong';
                  } else if (quizAnswer === opt) {
                    optClass += ' selected';
                  }
                  return (
                    <button
                      key={i}
                      className={optClass}
                      onClick={() => !quizSubmitted && setQuizAnswer(opt)}
                      disabled={quizSubmitted}
                    >
                      <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {!quizSubmitted ? (
                <button
                  className="btn btn-primary btn-sm quiz-submit"
                  onClick={handleQuizSubmit}
                  disabled={!quizAnswer}
                >
                  Submit Answer
                </button>
              ) : (
                <div className={`quiz-result ${quizAnswer === step.quiz.answer ? 'result-correct' : 'result-wrong'}`}>
                  <div className="result-icon">
                    {quizAnswer === step.quiz.answer ? '🎉' : '💡'}
                  </div>
                  <div>
                    <div className="result-status">
                      {quizAnswer === step.quiz.answer ? 'Correct!' : `The answer is: ${step.quiz.answer}`}
                    </div>
                    <div className="result-explanation">{step.quiz.explanation}</div>
                  </div>
                  <button className="btn btn-ghost btn-sm" style={{ background: 'rgba(0,0,0,0.1)', color: 'inherit' }} onClick={resetQuiz}>
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
