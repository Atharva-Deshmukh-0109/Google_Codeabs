import { useState, useEffect, useRef } from 'react';
import './EligibilityChecker.css';

const QUESTIONS = [
  { id: 'citizen', text: 'Are you an Indian citizen?', options: ['Yes', 'No'], key: 'citizen' },
  { id: 'age', text: 'How old are you?', options: ['Under 18', '18 or above'], key: 'age' },
  { id: 'registered', text: 'Is your name on the electoral roll (voter list)?', options: ['Yes', 'No', 'Not sure'], key: 'registered' },
  { id: 'state', text: 'Which state are you voting in?', options: ['Maharashtra', 'Uttar Pradesh', 'Tamil Nadu', 'Karnataka', 'West Bengal', 'Other'], key: 'state' },
];

function getResult(answers) {
  if (answers.citizen === 'No') return {
    eligible: false, title: 'Not Eligible',
    icon: '❌', color: '#C0392B',
    message: 'Only Indian citizens can vote in Indian elections.',
    action: null,
  };
  if (answers.age === 'Under 18') return {
    eligible: false, title: 'Not Yet Eligible',
    icon: '⏳', color: '#D4A017',
    message: 'You must be 18 years or older (as of January 1 of the qualifying year) to vote.',
    action: { label: 'Register when you turn 18', url: 'https://voters.eci.gov.in' },
  };
  if (answers.registered === 'Yes') return {
    eligible: true, title: 'You Are Eligible to Vote! 🎉',
    icon: '✅', color: '#27ae60',
    message: `Great news! You are registered and eligible to vote in ${answers.state || 'your state'}. Make sure to carry valid photo ID on polling day.`,
    action: { label: 'Find your polling booth', url: 'https://voters.eci.gov.in' },
  };
  if (answers.registered === 'No') return {
    eligible: 'partial', title: 'Register First!',
    icon: '📋', color: '#2980b9',
    message: 'You are eligible but need to register. Fill Form 6 online at voters.eci.gov.in before the electoral roll deadline.',
    action: { label: 'Register Now (Form 6)', url: 'https://voters.eci.gov.in' },
  };
  return {
    eligible: 'partial', title: 'Check Your Registration',
    icon: '🔍', color: '#8e44ad',
    message: 'You may already be registered. Search your name on the ECI Voter Portal using your name, date of birth, or Voter ID.',
    action: { label: 'Check voter registration', url: 'https://electoralsearch.eci.gov.in' },
  };
}

export default function EligibilityChecker() {
  const [messages, setMessages] = useState([]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    // Initial greeting
    setTyping(true);
    setTimeout(() => {
      setMessages([{ type: 'bot', text: "Hello! I'm ElectIQ's eligibility assistant 🤖 Let me check if you can vote in Indian elections. This will take just 4 quick questions!" }]);
      setTyping(false);
      setTimeout(() => askQuestion(0), 600);
    }, 1000);
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing]);

  const askQuestion = (idx) => {
    if (idx >= QUESTIONS.length) return;
    setTyping(true);
    setTimeout(() => {
      setMessages(m => [...m, { type: 'bot', text: QUESTIONS[idx].text, options: QUESTIONS[idx].options, qIdx: idx }]);
      setTyping(false);
    }, 800);
  };

  const handleAnswer = (qIdx, option) => {
    const q = QUESTIONS[qIdx];
    const newAnswers = { ...answers, [q.key]: option };
    setAnswers(newAnswers);
    setMessages(m => [...m, { type: 'user', text: option }]);

    const nextStep = qIdx + 1;
    setStep(nextStep);

    // Check early exit conditions
    if (q.key === 'citizen' && option === 'No') {
      setTimeout(() => {
        setResult(getResult({ ...newAnswers }));
      }, 800);
      return;
    }
    if (q.key === 'age' && option === 'Under 18') {
      setTimeout(() => {
        setResult(getResult({ ...newAnswers }));
      }, 800);
      return;
    }

    if (nextStep < QUESTIONS.length) {
      askQuestion(nextStep);
    } else {
      setTimeout(() => {
        setResult(getResult(newAnswers));
      }, 800);
    }
  };

  const reset = () => {
    setMessages([]);
    setAnswers({});
    setStep(0);
    setResult(null);
    setTyping(true);
    setTimeout(() => {
      setMessages([{ type: 'bot', text: "Let's check your eligibility again! 🗳️" }]);
      setTyping(false);
      setTimeout(() => askQuestion(0), 600);
    }, 800);
  };

  return (
    <div className="elig-page">
      <div className="container">
        <div className="elig-header animate-fade-up">
          <p className="section-label">Powered by ElectIQ Rules Engine</p>
          <h1 className="section-title">Eligibility Checker</h1>
          <p className="section-subtitle">Answer a few questions to find out if you can vote in Indian elections.</p>
        </div>

        <div className="elig-shell animate-fade-up" style={{ animationDelay: '0.15s' }}>
          {/* Chat area */}
          <div className="chat-area">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-bubble-wrap ${msg.type}`}>
                {msg.type === 'bot' && <div className="bot-avatar">🤖</div>}
                <div className={`chat-bubble ${msg.type}`}>
                  <p>{msg.text}</p>
                  {msg.options && step === msg.qIdx && !result && (
                    <div className="chat-options">
                      {msg.options.map((opt, j) => (
                        <button key={j} className="chat-option-btn" onClick={() => handleAnswer(msg.qIdx, opt)}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="chat-bubble-wrap bot">
                <div className="bot-avatar">🤖</div>
                <div className="chat-bubble bot typing-bubble">
                  <span /><span /><span />
                </div>
              </div>
            )}

            {/* Result card */}
            {result && (
              <div className="result-card animate-fade-up" style={{ '--result-color': result.color }}>
                <div className="result-icon">{result.icon}</div>
                <h3 className="result-title" style={{ color: result.color }}>{result.title}</h3>
                <p className="result-message">{result.message}</p>
                {result.action && (
                  <a href={result.action.url} target="_blank" rel="noreferrer"
                    className="btn btn-primary" style={{ justifyContent: 'center', marginTop: 8 }}>
                    {result.action.label} →
                  </a>
                )}
                <button className="btn" onClick={reset}
                  style={{ background: 'rgba(26,60,110,0.08)', color: 'var(--primary)', fontFamily: 'Inter', cursor: 'pointer', justifyContent: 'center', marginTop: 8 }}>
                  Check Again
                </button>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Info sidebar */}
          <div className="elig-sidebar">
            <h4 className="sidebar-title">Key Eligibility Rules</h4>
            {[
              { icon: '🇮🇳', rule: 'Must be an Indian citizen' },
              { icon: '🎂', rule: 'Must be 18+ years old (as of Jan 1)' },
              { icon: '📋', rule: 'Must be registered in an electoral roll' },
              { icon: '📍', rule: 'Can only vote in your registered constituency' },
              { icon: '🪖', rule: 'Armed forces can use postal ballot' },
            ].map((item, i) => (
              <div key={i} className="sidebar-rule">
                <span className="sidebar-rule-icon">{item.icon}</span>
                <span>{item.rule}</span>
              </div>
            ))}
            <div className="sidebar-divider" />
            <h4 className="sidebar-title">Valid IDs on Polling Day</h4>
            <div className="id-grid">
              {['Voter ID (EPIC)', 'Aadhaar Card', 'Passport', 'PAN Card', 'Driving License', 'MNREGA Card'].map((id, i) => (
                <span key={i} className="id-chip">{id}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
