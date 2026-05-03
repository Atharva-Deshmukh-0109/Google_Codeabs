import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

// Pin positions as % of image dimensions (left%, top%)
// Based on the 3D India map image layout
const ELECTION_PINS = [
  { id: 1, name: 'Lok Sabha 2024', type: 'General', status: 'completed', year: 2024, left: 40, top: 42, color: '#FF6B00', winner: 'NDA (BJP+)', winnerSeats: 293, seats: 543 },
  { id: 2, name: 'Maharashtra Vidhan Sabha', type: 'State', status: 'completed', year: 2024, left: 30, top: 62, color: '#FF6B00', winner: 'Mahayuti (BJP+)', winnerSeats: 230, seats: 288 },
  { id: 3, name: 'Jharkhand Vidhan Sabha', type: 'State', status: 'completed', year: 2024, left: 60, top: 48, color: '#1A75CF', winner: 'INDIA Alliance', winnerSeats: 56, seats: 81 },
  { id: 4, name: 'Delhi Vidhan Sabha', type: 'State', status: 'completed', year: 2025, left: 37, top: 33, color: '#FF6B00', winner: 'BJP', winnerSeats: 48, seats: 70 },
  { id: 5, name: 'Bihar Vidhan Sabha', type: 'State', status: 'upcoming', year: 2025, left: 55, top: 38, color: '#D4A017', winner: 'TBD', winnerSeats: null, seats: 243 },
  { id: 6, name: 'West Bengal Local Body', type: 'Local', status: 'upcoming', year: 2025, left: 67, top: 46, color: '#D4A017', winner: 'TBD', winnerSeats: null, seats: null },
  { id: 7, name: 'Karnataka Municipal', type: 'Municipal', status: 'upcoming', year: 2025, left: 35, top: 75, color: '#D4A017', winner: 'TBD', winnerSeats: null, seats: null },
  { id: 8, name: 'UP Panchayat', type: 'Panchayat', status: 'upcoming', year: 2025, left: 44, top: 37, color: '#D4A017', winner: 'TBD', winnerSeats: null, seats: null },
];

const CITIES = [
  { name: 'New Delhi', left: 37, top: 32, capital: true },
  { name: 'Mumbai', left: 25, top: 62, capital: false },
  { name: 'Kolkata', left: 67, top: 46, capital: false },
  { name: 'Chennai', left: 47, top: 76, capital: false },
  { name: 'Bengaluru', left: 38, top: 76, capital: false },
  { name: 'Hyderabad', left: 42, top: 65, capital: false },
  { name: 'Jaipur', left: 28, top: 38, capital: false },
  { name: 'Ahmedabad', left: 20, top: 50, capital: false },
  { name: 'Lucknow', left: 44, top: 36, capital: false },
  { name: 'Srinagar', left: 26, top: 16, capital: false },
  { name: 'Patna', left: 55, top: 38, capital: false },
  { name: 'Bhopal', left: 34, top: 52, capital: false },
];

const STATS = [
  { label: 'Registered Voters', value: '96.8 Cr+', icon: '🗳️', color: '#4fc3f7' },
  { label: 'Lok Sabha Seats', value: '543', icon: '🏛️', color: '#ffb74d' },
  { label: 'Polling Stations', value: '10.5 Lakh', icon: '📍', color: '#ef5350' },
  { label: 'Elections Tracked', value: '8', icon: '📡', color: '#66bb6a' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [tooltip, setTooltip] = useState(null);

  return (
    <div className="dash-page">

      {/* ── Hero header ── */}
      <div className="dash-hero">
        <div className="container">
          <div className="dash-hero-inner animate-fade-up">
            <div className="dash-hero-text">
              <span className="dash-live-badge">🔴 LIVE TRACKING</span>
              <h1 className="dash-hero-title">
                India's Election <span className="hero-accent">Command Centre</span>
              </h1>
              <p className="dash-hero-sub">
                Real-time tracking of elections across 28 states and 8 UTs — 96.8 crore voters.
              </p>
            </div>
            <div className="dash-stats-row">
              {STATS.map((s, i) => (
                <div key={i} className="ds-stat-pill" style={{ '--sc': s.color }}>
                  <span className="ds-stat-icon">{s.icon}</span>
                  <div>
                    <div className="ds-stat-val">{s.value}</div>
                    <div className="ds-stat-lbl">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="container dash-body">

        {/* MAP CARD */}
        <div className="map-card animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <div className="map-card-header">
            <div>
              <h2 className="map-card-title">🗺️ India Election Map</h2>
              <p className="map-card-sub">Click a glowing pin to see election details</p>
            </div>
            <div className="map-legend-row">
              <span className="leg-item"><span className="leg-dot completed-dot" />Completed</span>
              <span className="leg-item"><span className="leg-dot upcoming-dot" />Upcoming</span>
              <span className="leg-item"><span className="leg-dot city-dot" />City</span>
            </div>
          </div>

          {/* Map image with overlaid pins */}
          <div className="map-image-wrap">
            <img
              src="/india_map_3d.png"
              alt="3D India Election Map"
              className="map-3d-img"
            />

            {/* City labels */}
            {CITIES.map((c, i) => (
              <div key={i} className="city-marker"
                style={{ left: `${c.left}%`, top: `${c.top}%` }}>
                <div className={`city-dot ${c.capital ? 'capital-dot' : ''}`} />
                <span className={`city-label ${c.capital ? 'capital-label' : ''}`}>
                  {c.name}
                </span>
              </div>
            ))}

            {/* Election pins */}
            {ELECTION_PINS.map(e => (
              <div key={e.id}
                className={`election-pin ${e.status}`}
                style={{ left: `${e.left}%`, top: `${e.top}%`, '--ec': e.color }}
                onMouseEnter={() => setTooltip(e)}
                onMouseLeave={() => setTooltip(null)}
                onClick={() => setTooltip(tooltip?.id === e.id ? null : e)}
              >
                <div className="pin-ripple" />
                <div className="pin-ripple pin-ripple-2" />
                <div className="pin-core" />
              </div>
            ))}

            {/* Tooltip */}
            {tooltip && (
              <div className="pin-tooltip animate-fade-in"
                style={{
                  left: `${Math.min(tooltip.left + 3, 60)}%`,
                  top: `${tooltip.top > 60 ? tooltip.top - 35 : tooltip.top + 8}%`,
                  '--tc': tooltip.color,
                }}>
                <div className="pt-head">
                  <span className="pt-type">{tooltip.type}</span>
                  <span className={`pt-status ${tooltip.status}`}>
                    {tooltip.status === 'completed' ? '✅ Done' : '⏳ Soon'}
                  </span>
                </div>
                <div className="pt-name">{tooltip.name}</div>
                <div className="pt-meta">
                  <span>📅 {tooltip.year}</span>
                  {tooltip.seats && <span>💺 {tooltip.seats} seats</span>}
                </div>
                {tooltip.winner !== 'TBD' && (
                  <div className="pt-result">🏆 {tooltip.winner} · {tooltip.winnerSeats} seats</div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="dash-sidebar animate-fade-up" style={{ animationDelay: '0.25s' }}>

          {/* Election feed */}
          <div className="sidebar-card">
            <div className="sc-header">
              <span className="sc-title">📡 Election Feed</span>
            </div>
            <div className="election-feed">
              {ELECTION_PINS.map(e => (
                <div key={e.id} className={`feed-item ${e.status}`} style={{ '--fc': e.color }}>
                  <div className="feed-dot" style={{ background: e.color }} />
                  <div className="feed-info">
                    <div className="feed-name">{e.name}</div>
                    <div className="feed-meta">{e.year} · {e.type}</div>
                    {e.status === 'completed' && e.winner !== 'TBD' && (
                      <div className="feed-result">🏆 {e.winner}</div>
                    )}
                    {e.status === 'upcoming' && (
                      <div className="feed-upcoming">⏳ Upcoming {e.year}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick navigate */}
          <div className="sidebar-card">
            <div className="sc-header"><span className="sc-title">⚡ Navigate</span></div>
            <div className="quick-nav-grid">
              {[
                { label: 'Election Types', icon: '🗂️', path: '/election-types' },
                { label: 'Timeline', icon: '📅', path: '/timeline' },
                { label: 'Quiz Hub', icon: '🎓', path: '/quiz' },
                { label: 'Party Power', icon: '⚡', path: '/party-power' },
                { label: 'Glossary', icon: '📖', path: '/glossary' },
              ].map((l, i) => (
                <button key={i} className="qn-btn" onClick={() => navigate(l.path)}>
                  <span className="qn-icon">{l.icon}</span>
                  <span>{l.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* News ticker */}
          <div className="sidebar-ticker">
            <span className="ticker-badge">📢</span>
            <div className="ticker-track">
              <span className="ticker-text">
                Bihar Vidhan Sabha 2025 scheduled &nbsp;•&nbsp;
                UP Panchayat elections upcoming &nbsp;•&nbsp;
                Karnataka municipal polls announced &nbsp;•&nbsp;
                2024 General Election: NDA wins 293 seats &nbsp;•&nbsp;
                Delhi 2025: BJP sweeps 48 of 70 seats &nbsp;•&nbsp;
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
