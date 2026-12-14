import React from 'react';
import {
  Backpack,
  BatteryCharging,
  CloudRain,
  Compass,
  Droplets,
  FileHeart,
  Flame,
  HeartPulse,
  MapPin,
  PackageCheck,
  ShieldCheck,
  ShieldPlus,
  Shirt,
  Tent,
  Utensils
} from 'lucide-react';
import { CHECKLIST_CATEGORIES, getActivePrepItems } from '../data/preparation';
import { EVAC_CATEGORIES, getActiveEvacItems, getEvacCategorySubtitle } from '../data/evacuation';
import {
  BivouacEnv,
  ChecklistCategoryId,
  EvacCategoryId,
  EvacDuration,
  EvacMode,
  MaisonHorizon,
  PageId,
  PrepSeason,
  SituationId
} from '../types';

interface Props {
  situation: SituationId;
  onChangeSituation: (s: SituationId) => void;
  season: PrepSeason;
  onChangeSeason: (s: PrepSeason) => void;
  rain: boolean;
  onToggleRain: () => void;
  bivEnv: BivouacEnv;
  onChangeBivEnv: (e: BivouacEnv) => void;
  evacMode: EvacMode;
  onChangeEvacMode: (m: EvacMode) => void;
  evacDuration: EvacDuration;
  onChangeEvacDuration: (d: EvacDuration) => void;
  maisonHorizon: MaisonHorizon;
  onChangeMaisonHorizon: (h: MaisonHorizon) => void;
  evacPeople: number;
  onChangeEvacPeople: (p: number) => void;
  checkedIds: Record<string, boolean>;
  onNavigate: (page: PageId) => void;
}

const CAT_ICON: Record<ChecklistCategoryId, { icon: React.ReactNode; bg: string; color: string; border: string }> = {
  materiel: {
    icon: <Backpack size={19} />,
    bg: 'var(--accent-amber-soft)',
    color: 'var(--accent-amber)',
    border: 'var(--accent-amber)'
  },
  vetements: {
    icon: <Shirt size={19} />,
    bg: 'var(--accent-emerald-soft)',
    color: 'var(--accent-emerald)',
    border: 'var(--accent-emerald)'
  },
  alimentation: {
    icon: <Utensils size={19} />,
    bg: 'var(--accent-sky-soft)',
    color: 'var(--accent-sky)',
    border: 'var(--accent-sky)'
  }
};

const EVAC_ICON: Record<EvacCategoryId, { icon: React.ReactNode; bg: string; color: string; border: string }> = {
  'evac-eau': {
    icon: <Droplets size={19} />,
    bg: 'var(--accent-sky-soft)',
    color: 'var(--accent-sky)',
    border: 'var(--accent-sky)'
  },
  'evac-abri': {
    icon: <ShieldPlus size={19} />,
    bg: 'var(--accent-amber-soft)',
    color: 'var(--accent-amber)',
    border: 'var(--accent-amber)'
  },
  'evac-sante': {
    icon: <FileHeart size={19} />,
    bg: 'var(--accent-emerald-soft)',
    color: 'var(--accent-emerald)',
    border: 'var(--accent-emerald)'
  },
  'maison-stock': {
    icon: <PackageCheck size={19} />,
    bg: 'var(--accent-amber-soft)',
    color: 'var(--accent-amber)',
    border: 'var(--accent-amber)'
  },
  'maison-energie': {
    icon: <BatteryCharging size={19} />,
    bg: 'var(--accent-sky-soft)',
    color: 'var(--accent-sky)',
    border: 'var(--accent-sky)'
  },
  'maison-sante': {
    icon: <HeartPulse size={19} />,
    bg: 'var(--accent-emerald-soft)',
    color: 'var(--accent-emerald)',
    border: 'var(--accent-emerald)'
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
  evacMode,
  onChangeEvacMode,
  evacDuration,
  onChangeEvacDuration,
  maisonHorizon,
  onChangeMaisonHorizon,
  evacPeople,
  onChangeEvacPeople,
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

  const activeEvacCategories = EVAC_CATEGORIES.filter((c) => c.mode === evacMode);

  const activePolygon =
    situation === 'prep'
      ? '1,1 39.5,1 27.5,99 1,99'
      : situation === 'bivouac'
        ? '39.5,1 72.5,1 60.5,99 27.5,99'
        : '72.5,1 99,1 99,99 60.5,99';

  const evacWaterTotal =
    evacMode === 'sac'
      ? 2 * (evacDuration === '48h' ? 2 : 1) * evacPeople
      : 3 * (maisonHorizon === '15j' ? 15 : 7) * evacPeople;

  return (
    <div className="home-body">
      {/* 1) MENU PRINCIPAL EN BIAIS — GRAVURE TOPO (hauteurs strictement fixes) */}
      <div className="slash-deck-wrap">
        <div className="section-head">
          <span>1. Ma situation principale</span>
          <span>
            {situation === 'prep' ? 'Préparation' : situation === 'bivouac' ? 'Terrain' : 'Autonomie'}
          </span>
        </div>

        <div className="slash-deck" role="tablist" aria-label="Situation principale">
          {/* Tranche 1 : Préparer ma sortie */}
          <button
            type="button"
            role="tab"
            aria-selected={situation === 'prep'}
            className={`slash-slice slash-1 ${situation === 'prep' ? 'active' : ''}`}
            onClick={() => onChangeSituation('prep')}
          >
            <div className="slice-content sc-1">
              <div className="blk-ico">
                <div className="slice-ico">
                  <Backpack size={18} />
                </div>
              </div>
              <div className="blk-txt">
                <div className="slice-title">
                  Préparer
                  <br />
                  ma sortie
                </div>
                <span className="slice-dot" />
              </div>
              <div className="blk-bot">
                <div className="slice-kicker">À la maison</div>
              </div>
            </div>
          </button>

          {/* Tranche 2 : Lieu de Bivouac */}
          <button
            type="button"
            role="tab"
            aria-selected={situation === 'bivouac'}
            className={`slash-slice slash-2 ${situation === 'bivouac' ? 'active' : ''}`}
            onClick={() => onChangeSituation('bivouac')}
          >
            <div className="slice-content sc-2">
              <div className="blk-ico">
                <div className="slice-ico">
                  <Tent size={18} />
                </div>
              </div>
              <div className="blk-txt">
                <div className="slice-title">
                  Lieu de
                  <br />
                  Bivouac
                </div>
                <span className="slice-dot" />
              </div>
              <div className="blk-bot">
                <div className="slice-kicker">Terrain</div>
              </div>
            </div>
          </button>

          {/* Tranche 3 : Évacuation & Réserves */}
          <button
            type="button"
            role="tab"
            aria-selected={situation === 'evac'}
            className={`slash-slice slash-3 ${situation === 'evac' ? 'active' : ''}`}
            onClick={() => onChangeSituation('evac')}
          >
            <div className="slice-content sc-3">
              <div className="blk-ico">
                <div className="slice-ico">
                  <ShieldCheck size={18} />
                </div>
              </div>
              <div className="blk-txt">
                <div className="slice-title">
                  Évacuation
                  <br />
                  &amp; Réserves
                </div>
                <span className="slice-dot" />
              </div>
              <div className="blk-bot">
                <div className="slice-kicker">Autonomie</div>
              </div>
            </div>
          </button>

          {/* Bordures en opacité dégradée : cadre global + 2 coupes obliques + tranche active */}
          <svg className="slash-lines-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="slashFrameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(var(--slice-frame-rgb))" stopOpacity="0.55" />
                <stop offset="50%" stopColor="rgb(var(--slice-frame-rgb))" stopOpacity="0.16" />
                <stop offset="100%" stopColor="rgb(var(--slice-frame-rgb))" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="slashDivGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgb(var(--slice-frame-rgb))" stopOpacity="0.14" />
                <stop offset="50%" stopColor="rgb(var(--slice-frame-rgb))" stopOpacity="0.58" />
                <stop offset="100%" stopColor="rgb(var(--slice-frame-rgb))" stopOpacity="0.14" />
              </linearGradient>
              <linearGradient id="slashActiveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(var(--slice-border-rgb))" stopOpacity="0.88" />
                <stop offset="50%" stopColor="rgb(var(--slice-border-rgb))" stopOpacity="0.32" />
                <stop offset="100%" stopColor="rgb(var(--slice-border-rgb))" stopOpacity="0.88" />
              </linearGradient>
            </defs>

            <rect
              x="0.6"
              y="0.6"
              width="98.8"
              height="98.8"
              rx="4.2"
              ry="7.2"
              fill="none"
              stroke="url(#slashFrameGrad)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="39.5"
              y1="1"
              x2="27.5"
              y2="99"
              stroke="url(#slashDivGrad)"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="72.5"
              y1="1"
              x2="60.5"
              y2="99"
              stroke="url(#slashDivGrad)"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
            <polygon
              points={activePolygon}
              fill="none"
              stroke="url(#slashActiveGrad)"
              strokeWidth="2.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </div>

      {/* 2) PANNEAU DE CONTEXTE — HAUTEUR STRICTEMENT FIXE (ZÉRO SAUT) */}
      {situation === 'prep' && (
        <div className="context-panel">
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

          <div className="ctx-row-2">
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
              <span className="rain-status">{rain ? 'Activée' : 'Option'}</span>
              <div className="switch-track">
                <div className="switch-thumb" />
              </div>
            </div>
          </div>
        </div>
      )}

      {situation === 'bivouac' && (
        <div className="context-panel">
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

          <div className="ctx-row-2">
            <div className="biv-info-bar">
              <span>
                {isForet
                  ? '🌲 Abri 2 arbres, foyer classique & sources'
                  : '🏜️ Abri bas sur bâton, foyer tranchée & eau'}
              </span>
              <span style={{ color: 'var(--accent-emerald)', flexShrink: 0 }}>Adapté</span>
            </div>
          </div>
        </div>
      )}

      {situation === 'evac' && (
        <div className="context-panel">
          <div className="segmented-2">
            <button
              type="button"
              className={`seg-choice ${evacMode === 'sac' ? 'selected' : ''}`}
              onClick={() => onChangeEvacMode('sac')}
            >
              🎒 Sac d’évacuation
            </button>
            <button
              type="button"
              className={`seg-choice ${evacMode === 'maison' ? 'selected' : ''}`}
              onClick={() => onChangeEvacMode('maison')}
            >
              🏠 Réserves maison
            </button>
          </div>

          <div className="ctx-row-2">
            {evacMode === 'sac' ? (
              <div className="evac-dur-group" role="group" aria-label="Durée du sac d’évacuation">
                <button
                  type="button"
                  className={`evac-dur-btn ${evacDuration === '24h' ? 'selected' : ''}`}
                  onClick={() => onChangeEvacDuration('24h')}
                >
                  24 h
                </button>
                <button
                  type="button"
                  className={`evac-dur-btn ${evacDuration === '48h' ? 'selected' : ''}`}
                  onClick={() => onChangeEvacDuration('48h')}
                >
                  48 h
                </button>
              </div>
            ) : (
              <div className="evac-dur-group" role="group" aria-label="Durée des réserves maison">
                <button
                  type="button"
                  className={`evac-dur-btn ${maisonHorizon === '7j' ? 'selected' : ''}`}
                  onClick={() => onChangeMaisonHorizon('7j')}
                >
                  7 jours
                </button>
                <button
                  type="button"
                  className={`evac-dur-btn ${maisonHorizon === '15j' ? 'selected' : ''}`}
                  onClick={() => onChangeMaisonHorizon('15j')}
                >
                  15 jours
                </button>
              </div>
            )}

            <div className="people-stepper" aria-label="Nombre de personnes">
              <button
                type="button"
                className="stepper-btn"
                disabled={evacPeople <= 1}
                onClick={() => onChangeEvacPeople(Math.max(1, evacPeople - 1))}
                aria-label="Retirer une personne"
              >
                −
              </button>
              <span className="stepper-val">
                {evacPeople === 1 ? '👤 Seul' : `👥 ×${evacPeople} pers.`}
              </span>
              <button
                type="button"
                className="stepper-btn"
                disabled={evacPeople >= 8}
                onClick={() => onChangeEvacPeople(Math.min(8, evacPeople + 1))}
                aria-label="Ajouter une personne"
              >
                +
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3) MOITIÉ INFÉRIEURE : CHECKLISTS COMPACTES OU MODULES TERRAIN CENTRÉS & AGRANDIS */}
      {situation === 'prep' && (
        <div className="proposals-zone">
          <div className="section-head">
            <span>2. Mes 3 checklists dédiées</span>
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
                  style={{ borderLeftColor: visual.border }}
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

          <div className="sub-summary-strip">
            <span>
              📌 {season === 'ete' ? '1 nuit estivale' : '1–2 nuits 3 saisons'}
              {rain ? ' • Pluie activée' : ''}
            </span>
            <strong style={{ color: 'var(--accent-amber)', whiteSpace: 'nowrap' }}>Hors ligne ✓</strong>
          </div>
        </div>
      )}

      {situation === 'bivouac' && (
        <div className="proposals-zone">
          <div className="section-head">
            <span>2. Modules terrain (choix rapide)</span>
            <span>{isForet ? 'Arboré' : 'Désert / Ouvert'}</span>
          </div>

          <div className="biv-grid">
            <button type="button" className="biv-card" onClick={() => onNavigate('tarp')}>
              <span className="biv-tag">{isForet ? '2 arbres' : 'Sans arbre'}</span>
              <div className="biv-ico-lg" style={{ background: 'var(--accent-emerald-soft)', color: 'var(--accent-emerald)' }}>
                <Tent size={26} />
              </div>
              <div className="biv-title">Tente / Tarp</div>
              <div className="biv-desc">
                {isForet ? 'A-Frame, Appentis, Diamant, Tente' : 'Pyramide sans arbre & Tente'}
              </div>
            </button>

            <button type="button" className="biv-card" onClick={() => onNavigate('fire')}>
              <span className="biv-tag">Feu &amp; foyers</span>
              <div className="biv-ico-lg" style={{ background: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}>
                <Flame size={26} />
              </div>
              <div className="biv-title">Feu</div>
              <div className="biv-desc">
                {isForet ? 'Firesteel, briquet & foyers' : 'Foyer Dakota coupe-vent'}
              </div>
            </button>

            <button type="button" className="biv-card" onClick={() => onNavigate('water')}>
              <span className="biv-tag ok">Vital</span>
              <div className="biv-ico-lg" style={{ background: 'var(--accent-sky-soft)', color: 'var(--accent-sky)' }}>
                <Droplets size={26} />
              </div>
              <div className="biv-title">Eau</div>
              <div className="biv-desc">
                {isForet ? 'Sources, filtre & ébullition' : 'Réserves, rosée & purification'}
              </div>
            </button>

            <button type="button" className="biv-card" onClick={() => onNavigate('knots')}>
              <span className="biv-tag">Les 12</span>
              <div className="biv-ico-lg" style={{ background: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}>
                <Compass size={26} />
              </div>
              <div className="biv-title">Nœuds</div>
              <div className="biv-desc">Par situation + 12 vidéos</div>
            </button>

            <button type="button" className="biv-card full" onClick={() => onNavigate('map')}>
              <div className="biv-ico-lg" style={{ background: 'var(--accent-sky-soft)', color: 'var(--accent-sky)' }}>
                <MapPin size={25} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="biv-title">GPS — Carte Topo &amp; Repères</div>
                <div className="biv-desc">Marquer camp/voiture/eau • Carte hors ligne + SOS</div>
              </div>
              <span style={{ color: 'var(--accent-amber)', fontWeight: 800, fontSize: '1.25rem' }}>›</span>
            </button>
          </div>
        </div>
      )}

      {situation === 'evac' && (
        <div className="proposals-zone">
          <div className="section-head">
            <span>{evacMode === 'sac' ? '2. Checklists sac d’évacuation' : '2. Checklists réserves maison'}</span>
            <span>
              {evacMode === 'sac' ? (evacDuration === '48h' ? '48 h' : '24 h') : horizonLabel(maisonHorizon)}
              {' • '}
              {evacPeople === 1 ? 'Seul' : `×${evacPeople}`}
            </span>
          </div>

          <div className="prep-list">
            {activeEvacCategories.map((cat) => {
              const items = getActiveEvacItems(cat.id, evacDuration, maisonHorizon, evacPeople);
              const done = items.filter((it) => checkedIds[it.id]).length;
              const pct = items.length ? Math.round((done / items.length) * 100) : 0;
              const visual = EVAC_ICON[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  className="prep-card"
                  style={{ borderLeftColor: visual.border }}
                  onClick={() => onNavigate(cat.pageId)}
                >
                  <div className="card-ico" style={{ background: visual.bg, color: visual.color }}>
                    {visual.icon}
                  </div>
                  <div className="prep-info">
                    <div className="prep-title">
                      <span>{cat.title}</span>
                    </div>
                    <div className="prep-sub">
                      {getEvacCategorySubtitle(cat.id, evacDuration, maisonHorizon, evacPeople)}
                    </div>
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

          <div className="sub-summary-strip">
            <span>
              📌 {evacMode === 'sac' ? `Sac ${evacDuration}` : `Maison ${horizonLabel(maisonHorizon)}`} •{' '}
              <strong>{evacWaterTotal} L</strong> d’eau ({evacPeople === 1 ? '1 pers.' : `${evacPeople} pers.`})
            </span>
            <strong style={{ color: 'var(--accent-amber)', whiteSpace: 'nowrap' }}>Hors ligne ✓</strong>
          </div>
        </div>
      )}
    </div>
  );
};

function horizonLabel(h: MaisonHorizon): string {
  return h === '15j' ? '15 jours' : '7 jours';
}
