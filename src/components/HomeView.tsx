import React from 'react';
import { Backpack, CloudRain, Compass, Droplets, Flame, MapPin, Shirt, Tent, Utensils } from 'lucide-react';
import { CHECKLIST_CATEGORIES, getActivePrepItems } from '../data/preparation';
import { BivouacEnv, ChecklistCategoryId, PageId, PrepSeason, SituationId } from '../types';

interface Props {
  situation: SituationId;
  onChangeSituation: (s: SituationId) => void;
  season: PrepSeason;
  onChangeSeason: (s: PrepSeason) => void;
  rain: boolean;
  onToggleRain: () => void;
  bivEnv: BivouacEnv;
  onChangeBivEnv: (e: BivouacEnv) => void;
  checkedIds: Record<string, boolean>;
  onNavigate: (page: PageId) => void;
}

const CAT_ICON: Record<ChecklistCategoryId, { icon: React.ReactNode; bg: string; color: string }> = {
  materiel: {
    icon: <Backpack size={21} />,
    bg: 'var(--accent-amber-soft)',
    color: 'var(--accent-amber)'
  },
  vetements: {
    icon: <Shirt size={21} />,
    bg: 'var(--accent-emerald-soft)',
    color: 'var(--accent-emerald)'
  },
  alimentation: {
    icon: <Utensils size={21} />,
    bg: 'var(--accent-sky-soft)',
    color: 'var(--accent-sky)'
  }
};

export const HomeView: React.FC<Props> = ({
  situation,
  onChangeSituation,
  season,
  onChangeSeason,
  rain,
  onToggleRain,
  bivEnv,
  onChangeBivEnv,
  checkedIds,
  onNavigate
}) => {
  const isForet = bivEnv === 'foret';

  const getCategorySubtitle = (catId: ChecklistCategoryId) => {
    if (catId === 'materiel') {
      return (
        (season === 'ete'
          ? 'Sac 35 L, couteau, paracorde, tarp, duvet été'
          : 'Sac 50 L, couteau, tapis R≥3,5, duvet 0–5 °C') +
        (rain ? ' + étanchéité pluie' : '')
      );
    }
    if (catId === 'vetements') {
      return (
        (season === 'ete'
          ? 'Textile technique (0 coton), polaire légère, chaussures'
          : 'Mérinos, polaire, doudoune, bonnet, gants, tenue nuit') +
        (rain ? ' + veste imperméable' : '')
      );
    }
    return (
      (season === 'ete'
        ? 'Gourde 2 L, filtre/pastilles, popote, repas 1 soir'
        : 'Rations 2 jours, réchaud, gourde inox + réserve') +
      (rain ? ' + boisson chaude' : '')
    );
  };

  return (
    <div className="home-body">
      {/* MOITIÉ SUPÉRIEURE : 2 Situations (gauche sélectionnée par défaut) + Contexte */}
      <div className="situation-zone">
        <div className="sit-grid">
          <button
            type="button"
            className={`sit-card ${situation === 'prep' ? 'active' : ''}`}
            onClick={() => onChangeSituation('prep')}
          >
            <span className="sit-badge">À la maison</span>
            <span className="sit-title">Je prépare ma sortie</span>
            <span className="sit-hint">Checklists &amp; guides choix</span>
            <span className="sit-arrow" />
          </button>

          <button
            type="button"
            className={`sit-card ${situation === 'bivouac' ? 'active' : ''}`}
            onClick={() => onChangeSituation('bivouac')}
          >
            <span className="sit-badge">Sur le terrain</span>
            <span className="sit-title">Sur mon lieu de Bivouac</span>
            <span className="sit-hint">Abri, feu, eau, nœuds, GPS</span>
            <span className="sit-arrow" />
          </button>
        </div>

        {situation === 'prep' ? (
          <div className="context-panel">
            <div className="context-label">Durée / Saison</div>
            <div className="segmented-2">
              <button
                type="button"
                className={`seg-choice ${season === 'ete' ? 'selected' : ''}`}
                onClick={() => onChangeSeason('ete')}
              >
                ☀️ 1 nuit estivale
              </button>
              <button
                type="button"
                className={`seg-choice ${season === '3s' ? 'selected' : ''}`}
                onClick={() => onChangeSeason('3s')}
              >
                🍂 1–2 nuits 3 saisons
              </button>
            </div>

            {/* Option cumulative BLEU FROID — 1 ligne fixe (zéro scroll) */}
            <div
              className={`rain-toggle-row ${rain ? 'on' : ''}`}
              role="switch"
              aria-checked={rain}
              tabIndex={0}
              onClick={onToggleRain}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggleRain()}
            >
              <span className="rain-title">
                <CloudRain size={15} /> Pluie possible
              </span>
              <span className="rain-status">{rain ? 'Activé' : 'Option'}</span>
              <div className="switch-track">
                <div className="switch-thumb" />
              </div>
            </div>
          </div>
        ) : (
          <div className="context-panel">
            <div className="context-label">Mon milieu (adapte les montages d’abri &amp; le feu)</div>
            <div className="segmented-2">
              <button
                type="button"
                className={`seg-choice ${isForet ? 'selected' : ''}`}
                onClick={() => onChangeBivEnv('foret')}
              >
                🌲 Milieu arboré
              </button>
              <button
                type="button"
                className={`seg-choice ${!isForet ? 'selected' : ''}`}
                onClick={() => onChangeBivEnv('ouvert')}
              >
                🏜️ Désert / Ouvert
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MOITIÉ INFÉRIEURE : Propositions liées à la situation */}
      {situation === 'prep' ? (
        <div className="proposals-zone">
          <div className="section-head">
            <span>Mes 3 checklists dédiées</span>
            <span>
              {season === 'ete' ? 'Été' : '3 saisons'}
              {rain ? ' + Pluie' : ''}
            </span>
          </div>

          <div className="prep-list">
            {CHECKLIST_CATEGORIES.map((cat) => {
              const items = getActivePrepItems(cat.id, season, rain);
              const done = items.filter((it) => checkedIds[it.id]).length;
              const pct = items.length ? Math.round((done / items.length) * 100) : 0;
              const visual = CAT_ICON[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  className="prep-card"
                  onClick={() => onNavigate(cat.pageId)}
                >
                  <div className="card-ico" style={{ background: visual.bg, color: visual.color }}>
                    {visual.icon}
                  </div>
                  <div className="prep-info">
                    <div className="prep-title">
                      <span>{cat.title}</span>
                      {rain && <span className="rain-badge">{cat.rainBadge}</span>}
                    </div>
                    <div className="prep-sub">{getCategorySubtitle(cat.id)}</div>
                    <div className="prep-meta">
                      <span>
                        {done} / {items.length} prêts
                      </span>
                      <span className="mini-bar">
                        <span style={{ width: `${pct}%` }} />
                      </span>
                    </div>
                  </div>
                  <span style={{ color: 'var(--accent-amber)', fontWeight: 800, fontSize: '1.1rem' }}>›</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="proposals-zone">
          <div className="section-head">
            <span>Modules terrain (5 accès)</span>
            <span>{isForet ? 'Arboré' : 'Désert / Ouvert'}</span>
          </div>

          <div className="biv-grid">
            <button type="button" className="biv-card" onClick={() => onNavigate('tarp')}>
              <div className="biv-top">
                <Tent size={21} color="var(--accent-emerald)" />
                <span className="biv-tag">{isForet ? '2 arbres' : 'Sans arbre'}</span>
              </div>
              <div>
                <div className="biv-title">Tente / Tarp</div>
                <div className="biv-desc">
                  {isForet
                    ? 'A-Frame, Appentis, Diamant entre arbres'
                    : 'Tente autoportante ou Tarp bas sur bâtons'}
                </div>
              </div>
            </button>

            <button type="button" className="biv-card" onClick={() => onNavigate('fire')}>
              <div className="biv-top">
                <Flame size={21} color="var(--accent-amber)" />
                <span className="biv-tag">3 méthodes</span>
              </div>
              <div>
                <div className="biv-title">Feu</div>
                <div className="biv-desc">
                  {isForet
                    ? 'Trouver combustible, démarrer et entretenir'
                    : 'Foyer tranchée / Dakota coupe-vent, bois sec'}
                </div>
              </div>
            </button>

            <button type="button" className="biv-card" onClick={() => onNavigate('water')}>
              <div className="biv-top">
                <Droplets size={21} color="var(--accent-sky)" />
                <span className="biv-tag ok">Vital</span>
              </div>
              <div>
                <div className="biv-title">Eau</div>
                <div className="biv-desc">
                  {isForet
                    ? 'Sources, filtration, ébullition, pastilles'
                    : 'Réserves, oueds, rosée & purification'}
                </div>
              </div>
            </button>

            <button type="button" className="biv-card" onClick={() => onNavigate('knots')}>
              <div className="biv-top">
                <Compass size={21} color="var(--accent-amber)" />
                <span className="biv-tag">Les 12</span>
              </div>
              <div>
                <div className="biv-title">Nœuds</div>
                <div className="biv-desc">Choisir par cas + 12 vidéos hors ligne</div>
              </div>
            </button>

            <button type="button" className="biv-card full" onClick={() => onNavigate('map')}>
              <div
                className="card-ico"
                style={{
                  background: 'var(--accent-sky-soft)',
                  color: 'var(--accent-sky)',
                  width: 40,
                  height: 40
                }}
              >
                <MapPin size={20} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="biv-title">GPS — Carte Topo &amp; Repères</div>
                <div className="biv-desc">Marquer des points (camp, voiture, eau) + géolocalisation + SOS</div>
              </div>
              <span style={{ color: 'var(--accent-amber)', fontWeight: 800, fontSize: '1.1rem' }}>›</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
