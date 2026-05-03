import { useState } from 'react';
import './FAQ.css';
import { FAQ_DATA } from '../data/electionData';
import { ChevronDown, Search } from 'lucide-react';

const ALL_TAGS = ['All', ...Array.from(new Set(FAQ_DATA.map(f => f.tag)))];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  const [activeTag, setActiveTag] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = FAQ_DATA.filter(f => {
    const matchTag = activeTag === 'All' || f.tag === activeTag;
    const matchQuery = !query || f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase());
    return matchTag && matchQuery;
  });

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="section-head">
          <p className="section-label">Got Questions?</p>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Everything you need to know about voting in India — explained clearly.</p>
        </div>

        {/* Search */}
        <div className="faq-search-bar card">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search questions..."
            value={query}
            onChange={e => { setQuery(e.target.value); setOpenIdx(null); }}
            className="search-input"
            id="faq-search"
          />
        </div>

        {/* Tag filters */}
        <div className="faq-tags">
          {ALL_TAGS.map(tag => (
            <button
              key={tag}
              className={`faq-tag ${activeTag === tag ? 'active' : ''}`}
              onClick={() => { setActiveTag(tag); setOpenIdx(null); }}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="faq-list">
          {filtered.length === 0 && (
            <div className="faq-empty">
              <span>🔍</span>
              <p>No questions found for "{query}". Try a different search.</p>
            </div>
          )}
          {filtered.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`faq-item card ${isOpen ? 'open' : ''}`}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
              >
                <div className="faq-q">
                  <div className="faq-q-text">
                    <span className={`badge badge-${tagColor(item.tag)}`}>{item.tag}</span>
                    <h3>{item.q}</h3>
                  </div>
                  <ChevronDown size={20} className={`faq-chevron ${isOpen ? 'rotated' : ''}`} />
                </div>
                {isOpen && (
                  <div className="faq-answer animate-fade-in">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function tagColor(tag) {
  const map = { Eligibility: 'blue', Voting: 'red', Structure: 'gold', Registration: 'green', Technology: 'blue' };
  return map[tag] || 'blue';
}
