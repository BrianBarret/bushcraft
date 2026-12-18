import React, { useState } from 'react';
import { AlertTriangle, BookOpen, Wrench } from 'lucide-react';
import {
  GRIND_TYPES,
  GrindType,
  KNIFE_GUIDE_TABS,
  KnifeGuideTab,
  STEEL_FAMILIES,
  TANG_TYPES,
  TangType
} from '../data/knifeGuide';

interface Props {
  onOpenLexique: () => void;
}

const renderStars = (stars: 1 | 2 | 3) => '★'.repeat(stars) + '☆'.repeat(3 - stars);

const TangDiagram: React.FC<{ id: TangType['id'] }> = ({ id }) => {
  if (id === 'partial') {
    return (
      <svg viewBox="0 0 280 56" className="knife-tang-svg" aria-hidden="true">
        <rect x="8" y="14" width="110" height="28" rx="9" fill="var(--kg-handle)" stroke="var(--kg-handle-dk)" strokeWidth="2" />
        <rect
          x="64"
          y="23"
          width="54"
          height="10"
          rx="2"
          fill="var(--kg-steel-hi)"
          stroke="var(--text-primary)"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          opacity="0.88"
        />
        <path
          d="M118 16 L248 16 Q268 18 272 28 Q262 39 240 40 L118 40 Z"
          fill="var(--kg-steel-hi)"
          stroke="var(--text-primary)"
          strokeWidth="1.8"
        />
        <line x1="118" y1="34" x2="255" y2="34" stroke="var(--kg-steel)" strokeWidth="1.2" />
        <text x="34" y="31" fontSize="9" fontWeight="700" fill="#fffaf0" opacity="0.85">
          vide
        </text>
      </svg>
    );
  }

  if (id === 'through') {
    return (
      <svg viewBox="0 0 280 56" className="knife-tang-svg" aria-hidden="true">
        <rect x="8" y="14" width="110" height="28" rx="9" fill="var(--kg-handle)" stroke="var(--kg-handle-dk)" strokeWidth="2" />
        <rect
          x="6"
          y="24"
          width="112"
          height="8"
          rx="2"
          fill="var(--kg-steel-hi)"
          stroke="var(--text-primary)"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          opacity="0.92"
        />
        <rect x="3" y="21" width="6" height="14" rx="2" fill="var(--kg-steel)" stroke="var(--text-primary)" strokeWidth="1.2" />
        <path
          d="M118 16 L248 16 Q268 18 272 28 Q262 39 240 40 L118 40 Z"
          fill="var(--kg-steel-hi)"
          stroke="var(--text-primary)"
          strokeWidth="1.8"
        />
        <line x1="118" y1="34" x2="255" y2="34" stroke="var(--kg-steel)" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 56" className="knife-tang-svg" aria-hidden="true">
      <path
        d="M4 17 Q4 14 10 14 L248 16 Q268 18 272 28 Q262 39 240 40 L10 42 Q4 42 4 38 Z"
        fill="var(--kg-steel-hi)"
        stroke="var(--text-primary)"
        strokeWidth="1.8"
      />
      <rect x="14" y="16.5" width="100" height="23" rx="7" fill="var(--kg-handle)" stroke="var(--kg-handle-dk)" strokeWidth="1.6" />
      <circle cx="34" cy="28" r="3.4" fill="var(--kg-steel-hi)" stroke="var(--text-primary)" strokeWidth="1.1" />
      <circle cx="64" cy="28" r="3.4" fill="var(--kg-steel-hi)" stroke="var(--text-primary)" strokeWidth="1.1" />
      <circle cx="94" cy="28" r="3.4" fill="var(--kg-steel-hi)" stroke="var(--text-primary)" strokeWidth="1.1" />
      <line x1="118" y1="34" x2="255" y2="34" stroke="var(--kg-steel)" strokeWidth="1.2" />
    </svg>
  );
};

const GrindDiagram: React.FC<{ id: GrindType['id'] }> = ({ id }) => {
  if (id === 'scandi') {
    return (
      <svg viewBox="0 0 64 78" className="knife-grind-svg" aria-hidden="true">
        <path
          d="M21 8 L43 8 L43 44 L32 70 L21 44 Z"
          fill="var(--kg-steel-hi)"
          stroke="var(--text-primary)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="21" y1="44" x2="43" y2="44" stroke="var(--accent-amber)" strokeWidth="1.6" strokeDasharray="2.5 2" />
      </svg>
    );
  }
  if (id === 'flat') {
    return (
      <svg viewBox="0 0 64 78" className="knife-grind-svg" aria-hidden="true">
        <path
          d="M21 8 L43 8 L32 70 Z"
          fill="var(--kg-steel-hi)"
          stroke="var(--text-primary)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'convex') {
    return (
      <svg viewBox="0 0 64 78" className="knife-grind-svg" aria-hidden="true">
        <path
          d="M21 8 L43 8 Q47 45 32 70 Q17 45 21 8 Z"
          fill="var(--kg-steel-hi)"
          stroke="var(--text-primary)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 78" className="knife-grind-svg" aria-hidden="true">
      <path
        d="M21 8 L43 8 L43 18 Q33 44 32 70 Q31 44 21 18 Z"
        fill="var(--kg-steel-hi)"
        stroke="var(--text-primary)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const KnifeGuideView: React.FC<Props> = ({ onOpenLexique }) => {
  const [tab, setTab] = useState<KnifeGuideTab>('aciers');

  return (
    <div className="page-scroll knife-guide-page">
      <div className="page-header">
        <span className="badge badge-amber">Mémo rapide</span>
        <h1 className="page-title">Lames, Aciers &amp; Affûtage</h1>
        <p className="page-desc">
          L’essentiel pour choisir et entretenir sa lame en bivouac — sans jargon inutile.
        </p>
      </div>

      {/* Navigation 4 onglets compacts */}
      <div className="knife-tabs" role="tablist" aria-label="Sections du guide des lames">
        {KNIFE_GUIDE_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`knife-tab-btn ${tab === t.id ? 'is-active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ONGLET 1 : ACIERS */}
      {tab === 'aciers' && (
        <div className="knife-panel">
          {STEEL_FAMILIES.map((steel) => {
            const dotColor =
              steel.badgeVariant === 'emerald'
                ? 'var(--accent-emerald)'
                : steel.badgeVariant === 'sky'
                  ? 'var(--accent-sky)'
                  : 'var(--accent-amber)';
            const badgeStyle =
              steel.badgeVariant === 'emerald'
                ? {
                    background: 'var(--accent-emerald-soft)',
                    color: 'var(--accent-emerald)',
                    borderColor: 'var(--accent-emerald)'
                  }
                : steel.badgeVariant === 'sky'
                  ? {
                      background: 'var(--accent-sky-soft)',
                      color: 'var(--accent-sky)',
                      borderColor: 'var(--accent-sky-border)'
                    }
                  : {
                      background: 'var(--accent-amber-soft)',
                      color: 'var(--accent-amber)',
                      borderColor: 'var(--accent-amber)'
                    };

            return (
              <article key={steel.id} className="card knife-card">
                <div className="knife-card-head">
                  <span className="knife-tier-pill" style={badgeStyle}>
                    {steel.badge}
                  </span>
                  <span className="knife-tagline">{steel.tagline}</span>
                </div>

                <div className="knife-examples mono">{steel.examples}</div>

                <div className="knife-stats">
                  {steel.stats.map((st) => (
                    <div key={st.label} className="knife-stat-row">
                      <span className="knife-stat-label">{st.label}</span>
                      <div className="knife-stat-dots" aria-hidden="true">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <span
                            key={n}
                            className={`knife-stat-dot ${n <= st.score ? 'is-on' : ''}`}
                            style={n <= st.score ? { background: dotColor, borderColor: dotColor } : undefined}
                          />
                        ))}
                      </div>
                      <span className="knife-stat-val">{st.valueLabel}</span>
                    </div>
                  ))}
                </div>

                <p className="knife-card-desc">{steel.summary}</p>
              </article>
            );
          })}

          <div className="warn-box knife-warn">
            <AlertTriangle size={17} color="var(--accent-rose)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Levier &amp; pointe :</strong> un acier très dur tient le fil longtemps mais peut{' '}
              <strong>ébrécher ou casser</strong> en torsion. Pour résister à l’effort, ce sont surtout{' '}
              <strong>l’épaisseur (≥ 3 mm), la ténacité</strong> et une <strong>pleine soie</strong> qui comptent —
              et un couteau ne remplace jamais un levier en bois ou un pied-de-biche.
            </div>
          </div>
        </div>
      )}

      {/* ONGLET 2 : SOIE */}
      {tab === 'soie' && (
        <div className="knife-panel">
          {TANG_TYPES.map((tang) => (
            <article key={tang.id} className="card knife-card">
              <div className="knife-card-head">
                <strong className="knife-card-title">{tang.title}</strong>
                <span className="knife-tag-chip">{tang.tag}</span>
              </div>
              <div className="knife-svg-box">
                <TangDiagram id={tang.id} />
              </div>
              <p className="knife-card-desc">{tang.description}</p>
            </article>
          ))}
        </div>
      )}

      {/* ONGLET 3 : ÉMOUTURES (notation 100 % homogène ★☆☆ à ★★★) */}
      {tab === 'emoutures' && (
        <div className="knife-panel">
          <div className="knife-legend">★☆☆ délicat · ★★☆ correct · ★★★ top</div>
          {GRIND_TYPES.map((grind) => (
            <article key={grind.id} className="card knife-card">
              <div className="knife-grind-row">
                <div className="knife-svg-box knife-grind-box">
                  <GrindDiagram id={grind.id} />
                </div>
                <div className="knife-grind-info">
                  <div className="knife-card-head">
                    <strong className="knife-card-title">{grind.name}</strong>
                    <span className="knife-best">{grind.bestFor}</span>
                  </div>
                  <div className="knife-mini-grid">
                    {grind.criteria.map((c) => (
                      <div key={c.label} className="knife-mini-kv">
                        <strong>{c.label}</strong>
                        <span className="knife-stars" aria-label={`${c.stars} sur 3`}>
                          {renderStars(c.stars)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="knife-card-desc">{grind.description}</p>
            </article>
          ))}
        </div>
      )}

      {/* ONGLET 4 : AFFÛTAGE */}
      {tab === 'affutage' && (
        <div className="knife-panel">
          <div className="card knife-tip-banner">
            <Wrench size={17} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Dans ta checklist 3 saisons :</strong> l’item <em>Mini aiguiseur de poche</em> est désormais
              disponible dans <strong>Matériel</strong> (poids ~65 g, inutile si ton étui intègre déjà une plaque diamant).
            </div>
          </div>

          <article className="card knife-card">
            <h2 className="knife-card-title">1. Sur le terrain (~35–65 g)</h2>
            <ul className="knife-list">
              <li>
                <strong>Pierre poche diamant + céramique</strong> (ex. Fällkniven DC4, Work Sharp Field) : passe sur
                tous les aciers, même les plus durs (D2, Elmax).
              </li>
              <li>
                <strong>Entretien régulier</strong> : 4–5 passes légères suffisent plutôt que d’attendre une lame émoussée.
              </li>
              <li>
                <strong>Dépannage sans matériel</strong> : rebord non émaillé d’une tasse/assiette en céramique
                (refuge/maison) ou galet très plat et fin au bord de l’eau.
              </li>
            </ul>
          </article>

          <article className="card knife-card">
            <h2 className="knife-card-title">2. À la maison (entretien)</h2>
            <ul className="knife-list">
              <li>
                <strong>Pierre à eau</strong> (grain 1000 puis 3000) pour reprendre un fil propre et durable.
              </li>
              <li>
                <strong>Cuir d’affûtage (strop)</strong> : redresse le fil en 15 secondes sans enlever de métal.
              </li>
              <li>
                <strong>Acier carbone</strong> : sécher immédiatement et déposer 1 goutte d’huile minérale ou alimentaire
                après la sortie.
              </li>
            </ul>
          </article>
        </div>
      )}

      {/* Lien discret vers le lexique */}
      <div
        className="card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          borderStyle: 'dashed'
        }}
      >
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Besoin de revoir <em>pleine soie</em>, <em>émouture scandi</em> ou <em>bâtonnage</em> ?
        </div>
        <button type="button" className="btn" style={{ flexShrink: 0, minHeight: 34 }} onClick={onOpenLexique}>
          <BookOpen size={14} /> Lexique
        </button>
      </div>
    </div>
  );
};
