import { useState } from 'react';
import './VotingLocator.css';

const STATES = [
  { name: 'Maharashtra', capital: 'Mumbai', districts: 36, booths: '1,00,186', left: 25, top: 62, color: '#d35400' },
  { name: 'Uttar Pradesh', capital: 'Lucknow', districts: 75, booths: '1,74,351', left: 44, top: 36, color: '#8e44ad' },
  { name: 'Tamil Nadu', capital: 'Chennai', districts: 38, booths: '88,937', left: 47, top: 76, color: '#16a085' },
  { name: 'Karnataka', capital: 'Bengaluru', districts: 31, booths: '58,549', left: 38, top: 76, color: '#27ae60' },
  { name: 'West Bengal', capital: 'Kolkata', districts: 23, booths: '78,746', left: 67, top: 46, color: '#1A75CF' },
  { name: 'Gujarat', capital: 'Gandhinagar', districts: 33, booths: '51,782', left: 20, top: 50, color: '#FF6B00' },
  { name: 'Rajasthan', capital: 'Jaipur', districts: 50, booths: '51,756', left: 28, top: 38, color: '#C0392B' },
  { name: 'Bihar', capital: 'Patna', districts: 38, booths: '72,716', left: 55, top: 38, color: '#27ae60' },
  { name: 'Madhya Pradesh', capital: 'Bhopal', districts: 55, booths: '65,367', left: 34, top: 52, color: '#2980b9' },
  { name: 'Andhra Pradesh', capital: 'Amaravati', districts: 26, booths: '46,000', left: 42, top: 65, color: '#e74c3c' },
  { name: 'Delhi', capital: 'New Delhi', districts: 11, booths: '13,638', left: 37, top: 32, color: '#1A3C6E' },
  { name: 'Kerala', capital: 'Thiruvananthapuram', districts: 14, booths: '21,498', left: 40, top: 80, color: '#16a085' },
];

export default function VotingLocator() {
  const [selected, setSelected] = useState(STATES[10]); // Default Delhi

  return (
    <div className="locator-page">
      <div className="container">
        <div className="locator-header animate-fade-up">
          <p className="section-label">Find Your Polling Station</p>
          <h1 className="section-title">Voting Locator</h1>
          <p className="section-subtitle">Select your state on the 3D map to see polling station details and find your booth on the official portal.</p>
        </div>

        <div className="locator-body animate-fade-up" style={{ animationDelay: '0.15s' }}>
          {/* State selector (Sidebar) */}
          <div className="state-selector card">
            <h3 className="state-sel-title">States & UTs</h3>
            <div className="state-list">
              {STATES.map((s, i) => (
                <button
                  key={i}
                  className={`state-btn ${selected?.name === s.name ? 'state-active' : ''}`}
                  onClick={() => setSelected(s)}
                >
                  <span className="state-dot" style={{ background: s.color }} />
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* 3D Map Area */}
          <div className="locator-map-wrap card">
            <img
              src="/india_map_3d.png"
              alt="India 3D Map"
              className="locator-3d-map"
            />
            {STATES.map((s, i) => (
              <div
                key={i}
                className={`loc-pin ${selected?.name === s.name ? 'active' : ''}`}
                style={{
                  left: `${s.left}%`,
                  top: `${s.top}%`,
                  '--pc': s.color
                }}
                onClick={() => setSelected(s)}
              >
                <div className="loc-pin-core" style={{ background: s.color }} />
                <span className="loc-pin-label">{s.name}</span>
              </div>
            ))}
          </div>

          {/* Info panel */}
          <div className="locator-info">
            <div className="info-card card animate-fade-up" key={selected.name}>
              <div className="info-header" style={{ background: selected.color + '10' }}>
                <div className="info-pin" style={{ background: selected.color }}>📍</div>
                <div>
                  <h3 className="info-state">{selected.name}</h3>
                  <p className="info-cap">Capital: {selected.capital}</p>
                </div>
              </div>

              <div className="info-stats">
                <div className="info-stat">
                  <div className="ist-value" style={{ color: selected.color }}>{selected.districts}</div>
                  <div className="ist-label">Districts</div>
                </div>
                <div className="info-stat">
                  <div className="ist-value" style={{ color: selected.color }}>{selected.booths}</div>
                  <div className="ist-label">Polling Booths</div>
                </div>
              </div>

              <div className="info-steps">
                <h4>Step-by-Step Guide</h4>
                {[
                  'Visit voters.eci.gov.in',
                  'Search via EPIC or Mobile Number',
                  'Note down Part Number & Serial Number',
                  'Locate address on Google Maps'
                ].map((step, i) => (
                  <div key={i} className="info-step">
                    <span className="step-num" style={{ background: selected.color }}>{i + 1}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div style={{ padding: '0 20px 20px' }}>
                <a
                  href="https://voters.eci.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  🔍 Search in Electoral Roll
                </a>
              </div>
            </div>

            {/* Tips */}
            <div className="locator-tips card">
              <h4>🗳️ Polling Day Tips</h4>
              {[
                'Bring Voter ID or Aadhar Card',
                'Verify your name in the list beforehand',
                'Queue early to beat the heat',
                'Maintain silence near the booth'
              ].map((tip, i) => (
                <div key={i} className="tip-item">✓ {tip}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
