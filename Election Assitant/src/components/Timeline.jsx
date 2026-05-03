import { useState } from 'react';
import './Timeline.css';
import { ELECTION_TYPES } from '../data/electionData';
import StepDetail from './StepDetail';
import { ChevronRight, Clock, AlertCircle, Info, CheckCircle } from 'lucide-react';

const urgencyConfig = {
  critical: { label: 'Critical', color: '#C0392B', icon: <AlertCircle size={13} /> },
  high: { label: 'High', color: '#e67e22', icon: <ChevronRight size={13} /> },
  medium: { label: 'Medium', color: '#D4A017', icon: <Info size={13} /> },
  low: { label: 'Done', color: '#27ae60', icon: <CheckCircle size={13} /> },
};

export default function Timeline() {
  const [activeType, setActiveType] = useState('parliamentary');
  const [selectedStep, setSelectedStep] = useState(null);

  const election = ELECTION_TYPES[activeType];
  const steps = election.timeline;

  return (
    <section className="timeline-section" id="timeline">
      <div className="container">
        {/* Header */}
        <div className="section-head">
          <p className="section-label">Interactive Guide</p>
          <h2 className="section-title">Election Timelines</h2>
          <p className="section-subtitle">
            Select an election type and click any phase to explore detailed steps, tips, and quizzes.
          </p>
        </div>

        {/* Type selector */}
        <div className="election-type-selector">
          {Object.values(ELECTION_TYPES).map(type => (
            <button
              key={type.id}
              className={`type-btn ${activeType === type.id ? 'active' : ''}`}
              onClick={() => { setActiveType(type.id); setSelectedStep(null); }}
              style={{ '--btn-color': type.color }}
            >
              <span className="type-icon">{type.icon}</span>
              <span>{type.name}</span>
            </button>
          ))}
        </div>

        {/* Election info card */}
        <div className="election-info-card card animate-fade-up">
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Authority</span>
              <span className="info-value">{election.authority}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Frequency</span>
              <span className="info-value">{election.frequency}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Last Held</span>
              <span className="info-value">{election.lastHeld}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Next Expected</span>
              <span className="info-value accent-red">{election.nextExpected}</span>
            </div>
          </div>
          <p className="info-desc">{election.description}</p>
        </div>

        {/* Main timeline layout */}
        <div className={`timeline-layout ${selectedStep ? 'has-detail' : ''}`}>
          {/* Timeline rail */}
          <div className="timeline-rail">
            <div className="rail-line" />
            {steps.map((step, idx) => {
              const urgency = urgencyConfig[step.urgency] || urgencyConfig.medium;
              const isActive = selectedStep?.id === step.id;
              return (
                <div
                  key={step.id}
                  className={`timeline-item ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedStep(isActive ? null : step)}
                  style={{ '--step-color': step.color, animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="rail-dot">
                    <span className="dot-inner">{step.icon}</span>
                  </div>
                  <div className="timeline-card card">
                    <div className="tc-header">
                      <div>
                        <div className="tc-phase badge badge-blue">{step.phase}</div>
                        <h3 className="tc-title">{step.title}</h3>
                      </div>
                      <span
                        className="badge urgency-badge"
                        style={{ background: `${urgency.color}18`, color: urgency.color }}
                      >
                        {urgency.icon} {urgency.label}
                      </span>
                    </div>

                    <p className="tc-summary">{step.summary}</p>

                    <div className="tc-footer">
                      <span className="tc-time">
                        <Clock size={13} /> {step.duration}
                      </span>
                      <span className="tc-expand">
                        {isActive ? 'Click to close' : 'Click to expand'} <ChevronRight size={14} />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Step detail panel */}
          {selectedStep && (
            <div className="detail-panel animate-fade-up">
              <StepDetail step={selectedStep} onClose={() => setSelectedStep(null)} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
