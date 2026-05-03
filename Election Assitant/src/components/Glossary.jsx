import { useState, useMemo } from 'react';
import { GLOSSARY_TERMS } from '../data/electionData';
import { Search } from 'lucide-react';
import './Glossary.css';

const CATEGORIES = ['All', ...new Set(GLOSSARY_TERMS.map(t => t.category))];
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function Glossary() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [expanded, setExpanded] = useState(null);
  const [letter, setLetter] = useState(null);

  const filtered = useMemo(() => {
    return GLOSSARY_TERMS.filter(t => {
      const matchSearch = t.term.toLowerCase().includes(search.toLowerCase()) ||
        t.definition.toLowerCase().includes(search.toLowerCase());
      const matchCat = cat === 'All' || t.category === cat;
      const matchLetter = !letter || t.term.toUpperCase().startsWith(letter);
      return matchSearch && matchCat && matchLetter;
    });
  }, [search, cat, letter]);

  const availableLetters = new Set(GLOSSARY_TERMS.map(t => t.term[0].toUpperCase()));

  return (
    <div className="glossary-page">
      <div className="container">
        <div className="section-head animate-fade-up">
          <p className="section-label">Electoral Vocabulary</p>
          <h1 className="section-title">Glossary</h1>
          <p className="section-subtitle">{GLOSSARY_TERMS.length} essential terms to understand Indian democracy.</p>
        </div>

        {/* Search + filter */}
        <div className="glos-controls animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <div className="glos-search-wrap">
            <Search size={18} className="search-icon" />
            <input
              className="glos-search"
              placeholder="Search terms or definitions…"
              value={search}
              onChange={e => { setSearch(e.target.value); setLetter(null); }}
            />
          </div>
          <div className="cat-chips">
            {CATEGORIES.map(c => (
              <button key={c} className={`cat-chip ${cat === c ? 'cat-active' : ''}`} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* A–Z index */}
        <div className="alpha-bar animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <button className={`alpha-btn ${!letter ? 'alpha-active' : ''}`} onClick={() => setLetter(null)}>All</button>
          {ALPHABET.map(l => (
            <button key={l}
              className={`alpha-btn ${letter === l ? 'alpha-active' : ''} ${!availableLetters.has(l) ? 'alpha-disabled' : ''}`}
              onClick={() => availableLetters.has(l) && setLetter(letter === l ? null : l)}>
              {l}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="glos-count animate-fade-in">{filtered.length} term{filtered.length !== 1 ? 's' : ''} found</p>

        {/* Terms list */}
        <div className="terms-list animate-fade-up" style={{ animationDelay: '0.2s' }}>
          {filtered.length === 0 && (
            <div className="no-results card">
              <div style={{ fontSize: 40 }}>🔍</div>
              <p>No terms found for "<strong>{search}</strong>"</p>
            </div>
          )}
          {filtered.map((term, i) => (
            <div key={i} className={`term-item card ${expanded === i ? 'term-expanded' : ''}`}>
              <button className="term-header" onClick={() => setExpanded(expanded === i ? null : i)}>
                <div className="term-left">
                  <span className="term-initial" style={{ '--t-color': getCatColor(term.category) }}>
                    {term.term[0]}
                  </span>
                  <div>
                    <span className="term-name">{term.term}</span>
                    <span className="term-cat badge" style={{ background: getCatColor(term.category) + '18', color: getCatColor(term.category) }}>
                      {term.category}
                    </span>
                  </div>
                </div>
                <span className={`term-arrow ${expanded === i ? 'arrow-up' : ''}`}>▼</span>
              </button>
              <div className={`term-body ${expanded === i ? 'term-open' : ''}`}>
                <p className="term-def">{term.definition}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function getCatColor(cat) {
  const map = {
    'Constitutional': '#1A3C6E', 'Legal': '#C0392B', 'Elections': '#D4A017',
    'Administration': '#8e44ad', 'Registration': '#27ae60', 'Technology': '#2980b9',
    'Voting': '#16a085', 'Political': '#d35400', 'Parliament': '#1A3C6E',
    'Local Bodies': '#27ae60', 'Legislature': '#2c3e50', 'Analysis': '#8e44ad',
  };
  return map[cat] || '#6b8099';
}
