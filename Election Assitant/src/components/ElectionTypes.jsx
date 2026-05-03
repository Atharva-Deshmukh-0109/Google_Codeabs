import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ELECTION_TYPES } from '../data/electionData';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import './ElectionTypes.css';

const EXTRA_TYPES = [
  {
    id: 'rajyasabha',
    name: 'Rajya Sabha',
    icon: '🏛️',
    color: '#8e44ad',
    description: 'The Council of States — upper house of Parliament. Members are elected by State Legislative Assemblies, not directly by citizens.',
    authority: 'Election Commission of India',
    frequency: 'Biennial (1/3rd retire every 2 years)',
    seats: 245,
    tag: 'Indirect',
  },
  {
    id: 'vidhansabha',
    name: 'Vidhan Sabha',
    icon: '🏢',
    color: '#16a085',
    description: 'State Legislative Assemblies — directly elected by voters of each state. Forms the state government.',
    authority: 'Election Commission of India',
    frequency: 'Every 5 years (per state)',
    seats: '60–403 (varies by state)',
    tag: 'State',
  },
  {
    id: 'vidhansabha',
    name: 'Vidhan Parishad',
    icon: '🏤',
    color: '#2c3e50',
    description: 'State Legislative Councils — upper house in 6 states. Members elected by MLAs, local body members, graduates, and nominated by Governor.',
    authority: 'Election Commission of India',
    frequency: 'Biennial',
    seats: '6 states only',
    tag: 'Upper House',
  },
  {
    id: 'municipal',
    name: 'Municipal Corporation',
    icon: '🏙️',
    color: '#d35400',
    description: 'Urban local body governing major cities. Councillors elected ward-wise; Mayor elected by councillors in most states.',
    authority: 'State Election Commission',
    frequency: 'Every 5 years',
    seats: 'Varies by city',
    tag: 'Urban',
  },
  {
    id: 'panchayat',
    name: 'Gram Panchayat',
    icon: '🌾',
    color: '#27ae60',
    description: 'Grassroots self-governance in rural India under the 73rd Amendment. Directly elected Sarpanch and Panch from every village ward.',
    authority: 'State Election Commission',
    frequency: 'Every 5 years',
    seats: 'Varies by village',
    tag: 'Rural',
  },
];

const ALL_TYPES = [
  { ...Object.values(ELECTION_TYPES)[0], tag: 'National', seats: 543 },
  { ...Object.values(ELECTION_TYPES)[1], tag: 'Local' },
  ...EXTRA_TYPES,
];

export default function ElectionTypes() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <div className="et-page">
      <div className="container">
        <div className="section-head animate-fade-up">
          <p className="section-label">India's Electoral System</p>
          <h1 className="section-title">Election Types</h1>
          <p className="section-subtitle">
            From national Parliament to village Panchayat — explore every tier of India's democratic system.
          </p>
        </div>

        {/* Carousel */}
        <div className="carousel-wrap animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <button className="carousel-btn left" onClick={() => scroll(-1)} aria-label="Scroll left">
            <ChevronLeft size={20} />
          </button>
          <div className="carousel-track" ref={scrollRef}>
            {ALL_TYPES.map((t, i) => (
              <div
                key={i}
                className={`et-card card ${active === i ? 'et-card-active' : ''}`}
                onClick={() => setActive(i)}
                style={{ '--card-color': t.color }}
              >
                <div className="et-card-top" style={{ background: t.color + '18' }}>
                  <span className="et-icon">{t.icon}</span>
                  <span className="badge" style={{ background: t.color + '22', color: t.color }}>{t.tag}</span>
                </div>
                <h3 className="et-name">{t.name}</h3>
                <p className="et-desc">{t.description}</p>
                <div className="et-meta">
                  <div className="et-meta-row">
                    <span className="et-meta-label">Authority</span>
                    <span className="et-meta-val">{t.authority}</span>
                  </div>
                  <div className="et-meta-row">
                    <span className="et-meta-label">Frequency</span>
                    <span className="et-meta-val">{t.frequency}</span>
                  </div>
                  {t.seats && (
                    <div className="et-meta-row">
                      <span className="et-meta-label">Seats</span>
                      <span className="et-meta-val">{t.seats}</span>
                    </div>
                  )}
                </div>
                {(t.id === 'parliamentary' || t.id === 'local') && (
                  <button className="btn btn-primary btn-sm et-cta"
                    onClick={e => { e.stopPropagation(); navigate('/timeline'); }}>
                    View Timeline <ArrowRight size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button className="carousel-btn right" onClick={() => scroll(1)} aria-label="Scroll right">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="carousel-dots">
          {ALL_TYPES.map((_, i) => (
            <button key={i} className={`carousel-dot ${active === i ? 'dot-on' : ''}`} onClick={() => setActive(i)} />
          ))}
        </div>

        {/* Detail panel */}
        <div className="et-detail-panel card animate-fade-up" style={{ animationDelay: '0.25s' }}>
          <div className="etd-icon-wrap" style={{ background: ALL_TYPES[active].color + '18' }}>
            <span style={{ fontSize: 48 }}>{ALL_TYPES[active].icon}</span>
          </div>
          <div className="etd-content">
            <h2 className="etd-title" style={{ color: ALL_TYPES[active].color }}>{ALL_TYPES[active].name}</h2>
            <p className="etd-desc">{ALL_TYPES[active].description}</p>
            <div className="etd-chips">
              <span className="badge badge-blue">🏛 {ALL_TYPES[active].authority}</span>
              <span className="badge badge-gold">🔄 {ALL_TYPES[active].frequency}</span>
              {ALL_TYPES[active].seats && <span className="badge badge-green">💺 {ALL_TYPES[active].seats} seats</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
