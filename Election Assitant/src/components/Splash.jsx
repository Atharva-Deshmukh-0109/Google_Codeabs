import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Splash.css';

export default function Splash() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2200);
    const t4 = setTimeout(() => navigate('/home'), 4000);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [navigate]);

  return (
    <div className="splash-root">
      {/* Animated orbs */}
      <div className="splash-orb orb-a" />
      <div className="splash-orb orb-b" />
      <div className="splash-orb orb-c" />

      <div className="splash-center">
        {/* Flag */}
        <div className={`splash-flag-wrap ${phase >= 1 ? 'flag-visible' : ''}`}>
          <div className="flag-pole" />
          <div className="flag-body">
            <div className="flag-saffron" />
            <div className="flag-white">
              <div className="ashoka-chakra">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className="chakra-spoke" style={{ transform: `rotate(${i * 15}deg)` }} />
                ))}
                <div className="chakra-hub" />
              </div>
            </div>
            <div className="flag-green" />
          </div>
        </div>

        {/* Ballot drop animation */}
        <div className={`ballot-box-wrap ${phase >= 2 ? 'ballot-visible' : ''}`}>
          <div className="ballot-paper">🗳️</div>
          <div className="ballot-box">
            <div className="box-slot" />
            <div className="box-body">VOTE</div>
          </div>
        </div>

        {/* Logo */}
        <div className={`splash-logo ${phase >= 2 ? 'logo-visible' : ''}`}>
          <span className="logo-elect">Elect</span><span className="logo-iq">IQ</span>
        </div>

        {/* Tagline */}
        <p className={`splash-tagline ${phase >= 3 ? 'tagline-visible' : ''}`}>
          Your Vote. Your Voice. Your India. 🇮🇳
        </p>

        {/* Progress dots */}
        <div className="splash-dots">
          {[0, 1, 2].map(i => (
            <div key={i} className={`splash-dot ${phase > i ? 'dot-active' : ''}`} />
          ))}
        </div>
      </div>

      <button className="splash-skip" onClick={() => navigate('/home')}>
        Skip →
      </button>
    </div>
  );
}
