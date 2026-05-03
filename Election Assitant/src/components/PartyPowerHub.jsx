import { useState, useEffect, useRef } from 'react';
import { RULING_PARTY, ELECTION_RESULTS, HOUSE_COMPOSITION, STATE_ASSEMBLIES } from '../data/partyData';
import './PartyPowerHub.css';

function AnimatedCounter({ target, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    ref.current = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(ref.current); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(ref.current);
  }, [target, duration]);
  return <span>{count}</span>;
}

function HorizontalBar({ party, max, color, seats }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth((seats / max) * 100), 100); return () => clearTimeout(t); }, [seats, max]);
  return (
    <div className="hbar-row">
      <span className="hbar-party">{party}</span>
      <div className="hbar-track">
        <div className="hbar-fill" style={{ width: `${width}%`, background: color }} />
      </div>
      <span className="hbar-seats">{seats}</span>
    </div>
  );
}

function SeatBlocks({ parties, total }) {
  return (
    <div className="seat-blocks">
      {parties.map((p, i) => (
        <div key={i} className="seat-block-seg"
          style={{ width: `${(p.seats / total) * 100}%`, background: p.color }}
          title={`${p.party}: ${p.seats}`} />
      ))}
    </div>
  );
}

export default function PartyPowerHub() {
  const [tab, setTab] = useState(0);
  const [houseTab, setHouseTab] = useState('loksabha');
  const [selState, setSelState] = useState('Maharashtra');

  const r = ELECTION_RESULTS[tab];
  const house = HOUSE_COMPOSITION[houseTab];
  const selAssembly = STATE_ASSEMBLIES.find(s => s.state === selState);

  return (
    <div className="pph-page">
      <div className="container">
        
        <div className="pph-header animate-fade-up">
          <p className="section-label">Political Landscape</p>
          <h1 className="section-title">Party & Power Hub</h1>
          <p className="section-subtitle">Real-time stats of existing power, majority requirements, and historical election performance across India.</p>
        </div>

        {/* ── PANEL A: Current Central Power ── */}
        <div className="pph-panel-a animate-fade-up">
          <div className="power-hero card">
            <div className="ph-left">
              <span className="ph-badge">🏛️ Ruling Alliance</span>
              <h2 className="ph-alliance">{RULING_PARTY.name}</h2>
              <p className="ph-lead">Lead Party: {RULING_PARTY.leadParty}</p>
              
              <div className="ph-pm">
                <span className="ph-pm-icon">👨‍💼</span>
                <div>
                  <div className="ph-pm-name">{RULING_PARTY.pm}</div>
                  <div className="ph-pm-since">PM since {RULING_PARTY.pmSince}</div>
                </div>
              </div>
            </div>

            <div className="ph-right">
              <div className="seat-counter-wrap">
                <div className="seat-counter-label">Total Seats (NDA 2024)</div>
                <div className="seat-counter-num">
                  <AnimatedCounter target={RULING_PARTY.seatsWon} />
                </div>
                <div className="seat-counter-of">of {RULING_PARTY.totalSeats}</div>
              </div>

              <div className="majority-meter-wrap">
                <div className="mm-track">
                  <div className="mm-fill" style={{ width: `${(RULING_PARTY.seatsWon / RULING_PARTY.totalSeats) * 100}%` }} />
                  <div className="mm-mark" style={{ left: `${(RULING_PARTY.majorityMark / RULING_PARTY.totalSeats) * 100}%` }}>
                    <span className="mm-mark-label">Majority (272)</span>
                  </div>
                </div>
                <div className="mm-status">
                  <span style={{ fontSize: '12px', fontWeight: '700', color: '#16a34a' }}>✅ Current Majority Held</span>
                </div>
              </div>
            </div>
          </div>

          <div className="sidebar-story card">
            <div className="sc-header"><span className="sc-title">🚀 Journey to Power</span></div>
            <div className="ps-timeline">
              {RULING_PARTY.howCameToPower.map((m, i) => (
                <div key={i} className="ps-step">
                  <div className="ps-icon-wrap">
                    <span className="ps-icon">{m.icon}</span>
                    {i < RULING_PARTY.howCameToPower.length - 1 && <div className="ps-line" />}
                  </div>
                  <div className="ps-content">
                    <div className="ps-year">{m.year}</div>
                    <div className="ps-event">{m.title}</div>
                    <p className="ps-desc">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── PANEL B: Historical Performance ── */}
        <div className="pph-panel-b card animate-fade-up">
          <h2 className="pph-section-title">Historical Lok Sabha Results</h2>
          <div className="year-tabs">
            {ELECTION_RESULTS.map((res, i) => (
              <button key={i} className={`year-tab ${tab === i ? 'yt-active' : ''}`} onClick={() => setTab(i)}>
                {res.year}
              </button>
            ))}
          </div>

          <div className="result-body">
            <div className="result-left">
              <div className="bar-chart">
                {r.results.map((p, i) => (
                  <HorizontalBar 
                    key={i} 
                    party={p.party} 
                    max={Math.max(...r.results.map(x => x.seats))} 
                    color={p.color} 
                    seats={p.seats} 
                  />
                ))}
              </div>
            </div>
            <div className="result-right card" style={{ padding: '20px', background: '#f8fafc' }}>
              <h3 style={{ fontSize: '14px', marginBottom: '12px' }}>💡 Quick Fact</h3>
              <p style={{ fontSize: '13px', lineHeight: '1.6' }}>{r.didYouKnow}</p>
              <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '12px', fontWeight: '600' }}>Voter Turnout</span>
                  <span style={{ fontSize: '12px', fontWeight: '800' }}>{r.turnout}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── PANEL C: State Assembly Tracker ── */}
        <div className="pph-panel-c card animate-fade-up">
          <div className="calc-tabs">
            <h2 className="pph-section-title" style={{ marginBottom: 0, marginRight: 'auto' }}>State Assemblies Tracker</h2>
            <select className="filter-select" value={selState} onChange={e => setSelState(e.target.value)}>
              {STATE_ASSEMBLIES.map(s => <option key={s.state} value={s.state}>{s.state}</option>)}
            </select>
          </div>

          {selAssembly && (
            <div className="calc-body animate-fade-in" key={selAssembly.state}>
              <div className="calc-header">
                <div>
                  <h3 className="calc-house-name">{selAssembly.state} Vidhan Sabha</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Current Power: <strong>{selAssembly.power}</strong></p>
                </div>
                <div className="calc-stats">
                  <div className="cst">
                    <div className="cst-val">{selAssembly.seats}</div>
                    <div className="cst-lbl">Total Seats</div>
                  </div>
                  <div className="cst">
                    <div className="cst-val" style={{ color: 'var(--accent-red)' }}>{selAssembly.majority}</div>
                    <div className="cst-lbl">Majority Req.</div>
                  </div>
                </div>
              </div>

              <div className="state-detail-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginTop: '24px' }}>
                <div className="card" style={{ padding: '24px', background: '#f0f9ff', borderColor: '#bae6fd' }}>
                  <h4 style={{ fontSize: '15px', marginBottom: '8px', color: '#0369a1' }}>👤 Leadership</h4>
                  <p style={{ fontSize: '18px', fontWeight: '800' }}>{selAssembly.lead}</p>
                  <p style={{ fontSize: '13px', marginTop: '12px', color: '#0c4a6e' }}>{selAssembly.story}</p>
                </div>
                
                {selAssembly.prev && (
                  <div className="card" style={{ padding: '24px' }}>
                    <h4 style={{ fontSize: '15px', marginBottom: '12px' }}>📊 Previous Elections</h4>
                    {selAssembly.prev.map((p, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', paddingBottom: '8px', borderBottom: i === 0 ? '1px solid #f1f5f9' : 'none' }}>
                        <span style={{ fontWeight: '700' }}>{p.year}</span>
                        <span style={{ fontWeight: '800', color: 'var(--primary)' }}>{p.seats} Seats Won</span>
                      </div>
                    ))}
                    <p style={{ fontSize: '11px', color: 'var(--text-light)', marginTop: '8px' }}>
                      *Seats required to regain power: {selAssembly.majority}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
