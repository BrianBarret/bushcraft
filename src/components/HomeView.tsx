import React, { useMemo, useState } from 'react';
import {
  ChevronRight,
  Flame,
  HeartPulse,
  Map as MapIcon,
  Search,
  Star,
  Sunset,
  Tent,
  Compass
} from 'lucide-react';
import { KNOTS, KNOT_SCENARIOS } from '../data/knots';
import { ScenarioId, TabId } from '../types';
import { calculateSolarInfo, formatTime } from '../utils/solar';
import { KnotScenarioIllustration } from './KnotScenarioIllustrations';

interface Props {
  position: { lat: number; lng: number };
  favorites: string[];
  onNavigate: (tab: TabId) => void;
  onOpenScenario: (id: ScenarioId) => void;
  onOpenKnot: (id: string) => void;
}

export const HomeView: React.FC<Props> = ({
  position,
  favorites,
  onNavigate,
  onOpenScenario,
  onOpenKnot
}) => {
  const [query, setQuery] = useState('');

  const solar = useMemo(
    () => calculateSolarInfo(position.lat, position.lng, new Date()),
    [position.lat, position.lng]
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return KNOTS.filter(
      (k) =>
        k.name.toLowerCase().includes(q) ||
        k.category.toLowerCase().includes(q) ||
        k.summary.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  const favKnots = KNOTS.filter((k) => favorites.includes(k.id));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Hero Field Bar: Sunset Countdown + Quick Search */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(145deg, var(--bg-elevated), var(--bg-surface))',
          display: 'flex',
          flexDirection: 'column',
          gap: 14
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
              Pense-bête Bushcraft
            </h1>
            <p style={{ margin: '2px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              100 % hors ligne • Accès direct aux gestes de terrain
            </p>
          </div>
          <button
            className="icon-pill-btn"
            style={{ background: 'var(--accent-amber-soft)', borderColor: 'var(--accent-amber)', color: 'var(--accent-amber)' }}
            onClick={() => onNavigate('map')}
          >
            <Sunset size={15} />
            Coucher {formatTime(solar.sunset)}
          </button>
        </div>

        <div className="search-box">
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Recherche rapide (ex: chaise, tarp, prusik, tendeur…)"
          />
        </div>

        {searchResults.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {searchResults.map((k) => (
              <button
                key={k.id}
                onClick={() => onOpenKnot(k.id)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-base)',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{k.name}</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>{k.category}</div>
                </div>
                <ChevronRight size={16} color="var(--accent-amber)" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Visual Scenario Preview: "Quelle est ta situation ?" */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7 }}>
            <Compass size={18} color="var(--accent-amber)" /> Quel nœud pour ma situation ?
          </h2>
          <button
            onClick={() => onNavigate('knots')}
            style={{ border: 'none', background: 'transparent', color: 'var(--accent-amber)', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
          >
            Voir les 6 cas →
          </button>
        </div>

        <div className="scenario-grid">
          {KNOT_SCENARIOS.slice(0, 3).map((sc) => (
            <button key={sc.id} className="scenario-card" onClick={() => onOpenScenario(sc.id)}>
              <div className="scenario-visual">
                <KnotScenarioIllustration scenarioId={sc.id} />
              </div>
              <div className="scenario-body">
                <h3 className="scenario-title">{sc.title}</h3>
                <p className="scenario-sub">{sc.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Module Shortcuts */}
      <div className="grid-2">
        <div className="card card-interactive" onClick={() => onNavigate('tarp')} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <Tent size={22} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>Montage de Tarp</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>A-Frame, Appentis, Diamant, Vent fort</div>
          </div>
          <ChevronRight size={18} color="var(--text-muted)" />
        </div>

        <div className="card card-interactive" onClick={() => onNavigate('fire')} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--accent-amber-soft)', color: 'var(--accent-amber)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <Flame size={22} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>Faire un feu (3 méthodes)</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Firesteel, temps humide, arc à feu</div>
          </div>
          <ChevronRight size={18} color="var(--text-muted)" />
        </div>

        <div className="card card-interactive" onClick={() => onNavigate('survival')} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--accent-rose-soft)', color: 'var(--accent-rose)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <HeartPulse size={22} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>Eau, Secours &amp; Sac</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Purification, urgences, bois, checklists</div>
          </div>
          <ChevronRight size={18} color="var(--text-muted)" />
        </div>

        <div className="card card-interactive" onClick={() => onNavigate('map')} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--accent-sky-soft)', color: 'var(--accent-sky)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <MapIcon size={22} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>Carte Vectorielle &amp; SOS</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>MapLibre, PMTiles, waypoints, GPS</div>
          </div>
          <ChevronRight size={18} color="var(--text-muted)" />
        </div>
      </div>

      {/* Pinned Favorite Knots */}
      {favKnots.length > 0 && (
        <div className="card">
          <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Star size={16} color="var(--accent-amber)" fill="var(--accent-amber)" /> Mes nœuds favoris
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {favKnots.map((k) => (
              <button key={k.id} className="btn" onClick={() => onOpenKnot(k.id)}>
                {k.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
