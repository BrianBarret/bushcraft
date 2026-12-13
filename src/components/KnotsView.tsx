import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  Play,
  Pause,
  Search,
  Star,
  Zap,
  AlertTriangle,
  Lightbulb,
  X,
  List
} from 'lucide-react';
import { KNOTS, KNOT_SCENARIOS } from '../data/knots';
import { KnotItem, ScenarioId } from '../types';
import { KnotScenarioIllustration } from './KnotScenarioIllustrations';
import { KnotStepDiagram } from './KnotStepDiagram';

interface Props {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  initialScenario?: ScenarioId | null;
  initialKnotId?: string | null;
  onClearInitial?: () => void;
}

export const KnotsView: React.FC<Props> = ({
  favorites,
  onToggleFavorite,
  initialScenario,
  initialKnotId,
  onClearInitial
}) => {
  const [mode, setMode] = useState<'scenarios' | 'all'>('scenarios');
  const [selectedScenarioId, setSelectedScenarioId] = useState<ScenarioId | null>(
    initialScenario ?? null
  );
  const [activeKnot, setActiveKnot] = useState<KnotItem | null>(() =>
    initialKnotId ? KNOTS.find((k) => k.id === initialKnotId) ?? null : null
  );
  const [search, setSearch] = useState('');
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (initialScenario) {
      setMode('scenarios');
      setSelectedScenarioId(initialScenario);
      onClearInitial?.();
    }
  }, [initialScenario, onClearInitial]);

  useEffect(() => {
    if (initialKnotId) {
      const found = KNOTS.find((k) => k.id === initialKnotId);
      if (found) {
        setActiveKnot(found);
        setStepIndex(0);
      }
      onClearInitial?.();
    }
  }, [initialKnotId, onClearInitial]);

  // Auto-play timer for step-by-step animation
  useEffect(() => {
    if (!isPlaying || !activeKnot) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % activeKnot.steps.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeKnot]);

  const openKnot = (knot: KnotItem) => {
    setActiveKnot(knot);
    setStepIndex(0);
    setIsPlaying(false);
  };

  const selectedScenario = selectedScenarioId
    ? KNOT_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null
    : null;

  const filteredKnots = KNOTS.filter((k) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      k.name.toLowerCase().includes(q) ||
      k.englishName.toLowerCase().includes(q) ||
      k.category.toLowerCase().includes(q) ||
      k.summary.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Nœuds de terrain</h1>
        <p className="page-desc">
          Choisis l’image qui ressemble à ta situation actuelle pour trouver immédiatement le bon nœud.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="segmented" role="tablist">
        <button
          className={`seg-btn ${mode === 'scenarios' ? 'active' : ''}`}
          onClick={() => {
            setMode('scenarios');
            setSelectedScenarioId(null);
          }}
        >
          <Compass size={16} />
          Par situation (visuel)
        </button>
        <button
          className={`seg-btn ${mode === 'all' ? 'active' : ''}`}
          onClick={() => setMode('all')}
        >
          <List size={16} />
          Tous les nœuds ({KNOTS.length})
        </button>
      </div>

      {/* MODE 1 : VISUAL SCENARIO SELECTOR */}
      {mode === 'scenarios' && !selectedScenario && (
        <div className="scenario-grid">
          {KNOT_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              className="scenario-card"
              onClick={() => setSelectedScenarioId(sc.id)}
            >
              <div className="scenario-visual">
                <KnotScenarioIllustration scenarioId={sc.id} />
              </div>
              <div className="scenario-body">
                <h2 className="scenario-title">{sc.title}</h2>
                <p className="scenario-sub">{sc.subtitle}</p>
                <div className="scenario-footer">
                  <span>{sc.recommendedKnotIds.length} nœuds conseillés</span>
                  <ChevronRight size={16} />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* MODE 1B : SELECTED SCENARIO RESULT */}
      {mode === 'scenarios' && selectedScenario && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <button
            className="btn"
            style={{ alignSelf: 'flex-start' }}
            onClick={() => setSelectedScenarioId(null)}
          >
            <ArrowLeft size={16} />
            Toutes les situations
          </button>

          <div
            className="card"
            style={{ padding: 0, overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}
          >
            <div style={{ background: '#0b140e', minHeight: 180 }}>
              <KnotScenarioIllustration scenarioId={selectedScenario.id} />
            </div>
            <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10, justifyContent: 'center' }}>
              <span className="badge badge-amber" style={{ alignSelf: 'flex-start' }}>
                Situation sélectionnée
              </span>
              <h2 style={{ margin: 0, fontSize: '1.22rem' }}>{selectedScenario.title}</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.45 }}>
                {selectedScenario.question}
              </p>
              <div className="tip-box">
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <Lightbulb size={15} /> Combo terrain :
                </strong>{' '}
                {selectedScenario.quickTip}
              </div>
            </div>
          </div>

          <h3 style={{ margin: '6px 0 2px', fontSize: '1rem', color: 'var(--text-secondary)' }}>
            Nœuds recommandés pour ce cas :
          </h3>

          <div className="grid-2">
            {selectedScenario.recommendedKnotIds.map((kid, idx) => {
              const knot = KNOTS.find((k) => k.id === kid);
              if (!knot) return null;
              const isFav = favorites.includes(knot.id);
              return (
                <div
                  key={knot.id}
                  className="card card-interactive"
                  onClick={() => openKnot(knot)}
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 8,
                          background: 'var(--accent-amber-soft)',
                          color: 'var(--accent-amber)',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          display: 'grid',
                          placeItems: 'center'
                        }}
                      >
                        {idx + 1}
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '1rem' }}>{knot.name}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                          {knot.category} • {knot.englishName}
                        </div>
                      </div>
                    </div>
                    <button
                      aria-label="Favori"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(knot.id);
                      }}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        color: isFav ? 'var(--accent-amber)' : 'var(--text-muted)',
                        padding: 4
                      }}
                    >
                      <Star size={18} fill={isFav ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {knot.summary}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
                    <span className="badge badge-emerald">{knot.difficulty}</span>
                    {knot.quickRelease && (
                      <span className="badge badge-amber">
                        <Zap size={12} /> Largage rapide
                      </span>
                    )}
                    <span style={{ marginLeft: 'auto', fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-amber)', display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                      Voir les étapes <ChevronRight size={15} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 2 : ALL KNOTS SEARCHABLE CATALOG */}
      {mode === 'all' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="search-box">
            <Search size={18} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Rechercher un nœud (ex: chaise, prusik, tendeur, camionneur…)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="grid-2">
            {filteredKnots.map((knot) => {
              const isFav = favorites.includes(knot.id);
              return (
                <div
                  key={knot.id}
                  className="card card-interactive"
                  onClick={() => openKnot(knot)}
                  style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1rem' }}>{knot.name}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        {knot.category} — {knot.englishName}
                      </div>
                    </div>
                    <button
                      aria-label="Favori"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(knot.id);
                      }}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        color: isFav ? 'var(--accent-amber)' : 'var(--text-muted)',
                        padding: 4
                      }}
                    >
                      <Star size={18} fill={isFav ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {knot.summary}
                  </p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 4 }}>
                    <span className="badge badge-emerald">{knot.difficulty}</span>
                    {knot.quickRelease && (
                      <span className="badge badge-amber">
                        <Zap size={12} /> Largage 1 sec
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* KNOT DETAIL INTERACTIVE MODAL */}
      {activeKnot && (
        <div
          className="modal-backdrop"
          onClick={() => {
            setIsPlaying(false);
            setActiveKnot(null);
          }}
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <h2 style={{ margin: 0, fontSize: '1.3rem' }}>{activeKnot.name}</h2>
                  {activeKnot.quickRelease && (
                    <span className="badge badge-amber">
                      <Zap size={12} /> Largage rapide
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  {activeKnot.englishName} • {activeKnot.category} • Tenue : {activeKnot.holdsUnderLoad}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  className="btn"
                  style={{ minHeight: 38, padding: '0 10px' }}
                  onClick={() => onToggleFavorite(activeKnot.id)}
                  aria-label="Ajouter aux favoris"
                >
                  <Star
                    size={17}
                    color={favorites.includes(activeKnot.id) ? 'var(--accent-amber)' : 'currentColor'}
                    fill={favorites.includes(activeKnot.id) ? 'var(--accent-amber)' : 'none'}
                  />
                </button>
                <button
                  className="btn"
                  style={{ minHeight: 38, padding: '0 10px' }}
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveKnot(null);
                  }}
                  aria-label="Fermer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Interactive Step Visualizer */}
            <KnotStepDiagram
              knotId={activeKnot.id}
              stepIndex={stepIndex}
              onSelectStep={(idx) => {
                setIsPlaying(false);
                setStepIndex(idx);
              }}
            />

            {/* Step Controls */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                marginTop: 12
              }}
            >
              <button
                className="btn"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex((i) => Math.max(0, i - 1));
                }}
                disabled={stepIndex === 0}
                style={{ opacity: stepIndex === 0 ? 0.45 : 1 }}
              >
                <ChevronLeft size={18} /> Préc.
              </button>

              <button
                className={`btn ${isPlaying ? 'btn-primary' : ''}`}
                onClick={() => setIsPlaying((p) => !p)}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                {isPlaying ? 'Pause' : 'Animer'}
              </button>

              <button
                className="btn btn-primary"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex((i) => (i + 1) % activeKnot.steps.length);
                }}
              >
                {stepIndex === activeKnot.steps.length - 1 ? 'Recommencer' : 'Suivant'}
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Step Pills + Current Instruction */}
            <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
              {activeKnot.steps.map((s, idx) => (
                <button
                  key={s.title}
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIndex(idx);
                  }}
                  style={{
                    flex: 1,
                    height: 6,
                    borderRadius: 99,
                    border: 'none',
                    cursor: 'pointer',
                    background: idx === stepIndex ? 'var(--accent-amber)' : 'var(--bg-elevated)'
                  }}
                  aria-label={`Étape ${idx + 1}`}
                />
              ))}
            </div>

            <div className="card" style={{ marginTop: 12, background: 'var(--bg-elevated)' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent-amber)', textTransform: 'uppercase' }}>
                Étape {stepIndex + 1} / {activeKnot.steps.length} — {activeKnot.steps[stepIndex].title}
              </div>
              <p style={{ margin: '6px 0 0', fontSize: '0.94rem', lineHeight: 1.5 }}>
                {activeKnot.steps[stepIndex].instruction}
              </p>
            </div>

            {/* Metadata: When to use, Tip, Avoid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
              <div className="card">
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 6 }}>Quand l’utiliser ?</div>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.55 }}>
                  {activeKnot.whenToUse.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="tip-box">
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Lightbulb size={15} /> Astuce terrain :
                </strong>{' '}
                {activeKnot.fieldTip}
              </div>

              <div className="warn-box">
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <AlertTriangle size={15} /> À éviter :
                </strong>{' '}
                {activeKnot.avoidWhen}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
