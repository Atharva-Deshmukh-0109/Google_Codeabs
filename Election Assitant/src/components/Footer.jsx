import './Footer.css';
import { BarChart3, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <BarChart3 size={16} />
          </div>
          <span className="footer-name">Elect<span style={{ color: 'var(--gold)' }}>IQ</span></span>
        </div>

        <p className="footer-tagline">Empowering every Indian citizen with electoral knowledge.</p>

        <div className="footer-links">
          <a href="https://eci.gov.in" target="_blank" rel="noopener noreferrer" className="footer-link">
            ECI <ExternalLink size={12} />
          </a>
          <a href="https://voters.eci.gov.in" target="_blank" rel="noopener noreferrer" className="footer-link">
            Voter Portal <ExternalLink size={12} />
          </a>
          <a href="https://results.eci.gov.in" target="_blank" rel="noopener noreferrer" className="footer-link">
            Results <ExternalLink size={12} />
          </a>
        </div>

        <p className="footer-disclaimer">
          ElectIQ is an educational platform. All election data is sourced from the Election Commission of India (ECI) and public government records.
          This is not an official government website.
        </p>

        <p className="footer-copy">© 2025 ElectIQ. Made with 🇮🇳 for Indian Democracy.</p>
      </div>
    </footer>
  );
}
