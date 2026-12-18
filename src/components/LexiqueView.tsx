import React, { useEffect, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { LEXIQUE_ENTRIES } from '../data/lexique';
import { LexiqueEntry } from '../types';

interface Props {
  highlightTermId?: string | null;
}

const CATEGORIES: Array<'Tous' | LexiqueEntry['category']> = [
  'Tous',
  'Abri & Cordes',
  'Nœuds',
  'Feu',
  'Outils & Coupe',
  'Couchage & Camp',
  'Eau & Sécurité'
];

export const LexiqueView: React.FC<Props> = ({ highlightTermId }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Tous' | LexiqueEntry['category']>('Tous');

  useEffect(() => {
    if (!highlightTermId) return;
    setQuery('');
    setCategory('Tous');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`lex-entry-${highlightTermId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [highlightTermId]);

  const filtered = LEXIQUE_ENTRIES.filter((entry) => {
    if (category !== 'Tous' && entry.category !== category) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      entry.term.toLowerCase().includes(q) ||
      entry.definition.toLowerCase().includes(q) ||
      (entry.example?.toLowerCase().includes(q) ?? false)
    );
  });

  return (
    <div className="page-scroll">
      <div className="page-header">
        <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <BookOpen size={21} color="var(--accent-amber)" /> Lexique Bushcraft
        </h1>
        <p className="page-desc">
          Les termes de terrain expliqués simplement pour les débutants ({LEXIQUE_ENTRIES.length} notions clés, 100 % hors ligne).
        </p>
      </div>

      {/* Search */}
      <div className="search-box">
        <Search size={17} color="var(--text-muted)" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Chercher un mot (ex: ridgeline, hauban, ganse, R-Value…)"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Category pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className="btn"
            style={{
              minHeight: 32,
              padding: '0 10px',
              fontSize: '0.76rem',
              background: category === cat ? 'var(--accent-amber)' : 'var(--bg-surface)',
              color: category === cat ? 'var(--accent-ink)' : 'var(--text-secondary)',
              borderColor: category === cat ? 'var(--accent-amber)' : 'var(--border-subtle)'
            }}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Terms list */}
      <div className="flex-list" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {filtered.map((entry) => {
          const isHighlighted = highlightTermId === entry.id;
          return (
            <div
              key={entry.id}
              id={`lex-entry-${entry.id}`}
              className="card"
              style={{
                padding: '11px 13px',
                borderColor: isHighlighted ? 'var(--accent-amber)' : undefined,
                boxShadow: isHighlighted ? '0 0 0 2px var(--accent-amber-soft)' : undefined
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <strong className="display-font" style={{ fontSize: '0.98rem' }}>
                  {entry.term}
                </strong>
                <span className="badge badge-amber">{entry.category}</span>
              </div>
              <p style={{ margin: '5px 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {entry.definition}
              </p>
              {entry.example && (
                <div
                  style={{
                    marginTop: 7,
                    padding: '6px 9px',
                    borderRadius: 9,
                    background: 'var(--bg-base)',
                    fontSize: '0.79rem',
                    color: 'var(--text-primary)'
                  }}
                >
                  <strong>Sur le terrain :</strong> {entry.example}
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Aucun terme trouvé pour « {query} ».
          </div>
        )}
      </div>
    </div>
  );
};
