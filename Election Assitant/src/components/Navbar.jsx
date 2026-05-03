import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_ITEMS = [
  { path: '/home',           label: 'Dashboard',     icon: '🗺️' },
  { path: '/election-types', label: 'Election Types', icon: '🗂️' },
  { path: '/timeline',       label: 'Timeline',       icon: '📅' },
  { path: '/locator',        label: 'Locator',        icon: '📍' },
  { path: '/quiz',           label: 'Quiz Hub',       icon: '🎓' },

  { path: '/party-power',    label: 'Party Power',    icon: '⚡' },
  { path: '/glossary',       label: 'Glossary',       icon: '📖' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="nav-inner container">
        {/* Logo */}
        <button className="nav-logo" onClick={() => navigate('/home')}>
          <span className="logo-elect">Elect</span><span className="logo-iq">IQ</span>
          <span className="logo-flag">🇮🇳</span>
        </button>

        {/* Desktop nav */}
        <div className="nav-links">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button className="nav-hamburger" onClick={() => setOpen(o => !o)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="nav-drawer">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `drawer-link ${isActive ? 'drawer-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              <span>{item.icon}</span> {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
