import './Hero.css';
import { ArrowRight, Vote, Users, BookOpen } from 'lucide-react';

const stats = [
  { icon: <Vote size={20} />, value: '96.8Cr+', label: 'Registered Voters' },
  { icon: <Users size={20} />, value: '543', label: 'Lok Sabha Seats' },
  { icon: <BookOpen size={20} />, value: '2 Types', label: 'Election Guides' },
];

export default function Hero({ onNavigate }) {
  return (
    <section className="hero" id="home">
      {/* Animated background elements */}
      <div className="hero-bg-orb orb-1" />
      <div className="hero-bg-orb orb-2" />
      <div className="hero-bg-orb orb-3" />

      <div className="container hero-content">
        {/* Badge */}
        <div className="hero-badge animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <span className="badge badge-gold">
            🇮🇳 India's Election Education Platform
          </span>
        </div>

        {/* Headline */}
        <h1 className="hero-title animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Understand Every Vote.<br />
          <span className="hero-title-accent">Make It Count.</span>
        </h1>

        <p className="hero-desc animate-fade-up" style={{ animationDelay: '0.3s' }}>
          ElectIQ guides you through India's electoral process — from voter registration to result certification — with interactive timelines, quizzes, and real election data.
        </p>

        {/* CTAs */}
        <div className="hero-ctas animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <button className="btn btn-gold" onClick={() => onNavigate('timeline')}>
            Explore Timeline <ArrowRight size={16} />
          </button>
          <button className="btn btn-ghost" onClick={() => onNavigate('quiz')}>
            Test Your Knowledge
          </button>
        </div>

        {/* Stats */}
        <div className="hero-stats animate-fade-up" style={{ animationDelay: '0.55s' }}>
          {stats.map((stat, i) => (
            <div key={i} className="hero-stat glass">
              <span className="stat-icon">{stat.icon}</span>
              <div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating decorative cards */}
      <div className="hero-float-card card1 glass animate-float" style={{ animationDelay: '0s' }}>
        <span>📋</span> Register to Vote
      </div>
      <div className="hero-float-card card2 glass animate-float" style={{ animationDelay: '1s' }}>
        <span>🗳️</span> Cast Your Vote
      </div>
      <div className="hero-float-card card3 glass animate-float" style={{ animationDelay: '2s' }}>
        <span>📊</span> Track Results
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">
        <div className="scroll-dot" />
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
