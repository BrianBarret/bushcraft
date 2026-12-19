import React from 'react';
import {
  Backpack,
  BatteryCharging,
  CloudRain,
  Droplets,
  FileHeart,
  HeartPulse,
  PackageCheck,
  ShieldCheck,
  ShieldPlus,
  Tent
} from 'lucide-react';
import { CHECKLIST_CATEGORIES, getActivePrepItems } from '../data/preparation';
import { BEFORE_LEAVING_CHECKS } from '../data/beforeLeaving';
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
      return season === 'ete'
        ? rain
          ? 'Sac, tarp, pluie'
          : 'Sac, couteau, tarp'
        : rain
          ? 'Sac 50 L, duvet, pluie'
          : 'Sac 50 L, duvet, tapis';
    }
    if (catId === 'vetements') {
      return season === 'ete'
        ? rain
          ? '0 coton, pluie'
          : '0 coton, polaire'
        : rain
          ? 'Mérinos, pluie'
          : 'Mérinos, doudoune';
    }
    return season === 'ete'
      ? rain
        ? 'Eau, filtre, chaud'
        : 'Eau, filtre, popote'
      : rain
        ? 'Rations, chaud'
        : 'Rations, réchaud';
  };

  const beforeDone = BEFORE_LEAVING_CHECKS.filter((c) => Boolean(checkedIds[c.id])).length;
  const beforePct = Math.round((beforeDone / BEFORE_LEAVING_CHECKS.length) * 100);

  const prepCategoryStats = CHECKLIST_CATEGORIES.map((cat) => {
    const items = getActivePrepItems(cat.id, season, rain);
    const done = items.filter((it) => checkedIds[it.id]).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    const isAllDone = items.length > 0 && done === items.length;
    return { cat, total: items.length, done, pct, isAllDone };
  });
  const prepGlobalDone =
    prepCategoryStats.reduce((sum, s) => sum + s.done, 0) + beforeDone;
  const prepGlobalTotal =
    prepCategoryStats.reduce((sum, s) => sum + s.total, 0) + BEFORE_LEAVING_CHECKS.length;
  const prepGlobalPct = prepGlobalTotal ? Math.round((prepGlobalDone / prepGlobalTotal) * 100) : 0;
  const prepAllDone = prepGlobalTotal > 0 && prepGlobalDone === prepGlobalTotal;

  const activeEvacCategories = EVAC_CATEGORIES.filter((c) => c.mode === evacMode);

  const activePolygon =
    situation === 'prep'
      ? '1,1 39.5,1 27.5,99 1,99'
      : situation === 'bivouac'
        ? '39.5,1 72.5,1 60.5,99 27.5,99'
        : '72.5,1 99,1 99,99 60.5,99';

  return (
    <div className="home-body">
      {/* 1) MENU PRINCIPAL EN BIAIS — GRAVURE TOPO (hauteurs strictement fixes) */}
      <div className="slash-deck-wrap">
        <div className="section-head">1. Ma situation</div>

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
              className={`rain-simple-check ${rain ? 'on' : ''}`}
              role="checkbox"
              aria-checked={rain}
              tabIndex={0}
              onClick={onToggleRain}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onToggleRain();
                }
              }}
            >
              <span className="rain-checkbox-box" aria-hidden="true">
                {rain ? '✓' : ''}
              </span>
              <CloudRain size={15} />
              <span>Pluie possible</span>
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
            <div className="biv-micro-note">
              {isForet
                ? '🌲 Abri 2 arbres, foyer classique & sources'
                : '🏜️ Abri bas sur bâton, foyer tranchée & eau'}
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

      {/* 3) MOITIÉ INFÉRIEURE : GRILLE 2×2 + CARTE GPS (PRÉP & BIVOUAC) OU CHECKLISTS ÉVAC */}
      {situation === 'prep' && (
        <div className="proposals-zone prep-home-zone">
          <div className="section-head prep-section-head">
            <span>2. Préparation &amp; départ</span>
            <span className={`prep-global-meter ${prepAllDone ? 'done' : ''}`}>
              <span>{prepAllDone ? '✓ Tout prêt' : `${prepGlobalDone}/${prepGlobalTotal} prêts`}</span>
              <span className="prep-global-track" aria-hidden="true">
                <span style={{ width: `${prepGlobalPct}%` }} />
              </span>
            </span>
          </div>

          <div className="prep-home-layout">
            <div className="prep-shape-grid">
              {prepCategoryStats.map(({ cat, total, done, pct, isAllDone }) => (
                <button
                  key={cat.id}
                  type="button"
                  className="prep-shape-btn"
                  data-prep={cat.id}
                  onClick={() => onNavigate(cat.pageId)}
                >
                  <span className="prep-shape-box">
                    {cat.id === 'materiel' && (
                      <svg className="prep-shape-svg" viewBox="0 0 175 132" aria-hidden="true">
                        <ellipse cx="87.5" cy="124" rx="62" ry="5" fill="var(--pr-shadow)" opacity="0.52" />
                        <path d="M72 22 Q87.5 5 103 22" fill="none" stroke="var(--pr-mat-stroke)" strokeWidth="4.8" strokeLinecap="round" />
                        <rect x="11" y="64" width="21" height="44" rx="8.5" fill="var(--pr-mat-strap)" stroke="var(--pr-mat-stroke)" strokeWidth="2.4" />
                        <rect x="143" y="64" width="21" height="44" rx="8.5" fill="var(--pr-mat-strap)" stroke="var(--pr-mat-stroke)" strokeWidth="2.4" />
                        <rect x="24" y="25" width="127" height="94" rx="22" fill="var(--pr-mat-fill)" stroke="var(--pr-mat-stroke)" strokeWidth="2.8" />
                        <path d="M25.5 44 Q25.5 26.5 46 26.5 L129 26.5 Q149.5 26.5 149.5 44 L149.5 48 Q87.5 60 25.5 48 Z" fill="var(--pr-mat-flap)" />
                        <path d="M25 48 Q87.5 60 150 48" fill="none" stroke="var(--pr-mat-stroke)" strokeWidth="2.2" opacity="0.7" />
                        <rect x="52" y="45" width="8" height="12" rx="3" fill="var(--pr-mat-fill)" stroke="var(--pr-mat-stroke)" strokeWidth="1.8" />
                        <rect x="115" y="45" width="8" height="12" rx="3" fill="var(--pr-mat-fill)" stroke="var(--pr-mat-stroke)" strokeWidth="1.8" />
                        <line x1="48" y1="111" x2="127" y2="111" stroke="var(--pr-mat-stroke)" strokeWidth="1.4" opacity="0.18" strokeLinecap="round" />
                      </svg>
                    )}

                    {cat.id === 'vetements' && (
                      <svg className="prep-shape-svg" viewBox="0 0 175 132" aria-hidden="true">
                        <ellipse cx="87.5" cy="124" rx="58" ry="5" fill="var(--pr-shadow)" opacity="0.52" />
                        <path
                          d="M58 18 L117 18 L134 26 L163 54 L151 74 L140 66 L140 112 Q140 120 131 120 L44 120 Q35 120 35 112 L35 66 L24 74 L12 54 L41 26 Z"
                          fill="var(--pr-vet-fill)"
                          stroke="var(--pr-vet-stroke)"
                          strokeWidth="2.8"
                          strokeLinejoin="round"
                        />
                        <path d="M62 18 Q87.5 36 113 18" fill="var(--pr-vet-shade)" stroke="var(--pr-vet-stroke)" strokeWidth="2.2" strokeLinejoin="round" />
                        <path d="M40 30 Q38 48 35 66" fill="none" stroke="var(--pr-vet-stroke)" strokeWidth="1.6" opacity="0.28" />
                        <path d="M135 30 Q137 48 140 66" fill="none" stroke="var(--pr-vet-stroke)" strokeWidth="1.6" opacity="0.28" />
                        <line x1="87.5" y1="28" x2="87.5" y2="48" stroke="var(--pr-vet-stroke)" strokeWidth="2.2" strokeDasharray="3 2.5" opacity="0.6" />
                        <circle cx="87.5" cy="48" r="2.2" fill="var(--pr-vet-stroke)" opacity="0.65" />
                        <line x1="42" y1="112" x2="133" y2="112" stroke="var(--pr-vet-stroke)" strokeWidth="1.5" opacity="0.22" strokeLinecap="round" />
                      </svg>
                    )}

                    {cat.id === 'alimentation' && (
                      <svg className="prep-shape-svg" viewBox="0 0 175 132" aria-hidden="true">
                        <ellipse cx="84" cy="124" rx="58" ry="5" fill="var(--pr-shadow)" opacity="0.52" />
                        <path d="M145 58 L156 58 Q164 58 164 67 L164 85 Q164 94 155 94 L144 94" fill="none" stroke="var(--pr-ali-stroke)" strokeWidth="4.2" strokeLinecap="round" />
                        <rect x="71" y="13" width="26" height="9.5" rx="4.75" fill="var(--pr-ali-lid)" stroke="var(--pr-ali-stroke)" strokeWidth="2.2" />
                        <path d="M16 44 Q16 24 48 24 L120 24 Q152 24 152 44 Z" fill="var(--pr-ali-lid)" stroke="var(--pr-ali-stroke)" strokeWidth="2.6" strokeLinejoin="round" />
                        <path d="M36 33 Q62 28 88 29" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.32" />
                        <path d="M20 44 L148 44 L143 103 Q141 120 124 120 L44 120 Q27 120 25 103 Z" fill="var(--pr-ali-fill)" stroke="var(--pr-ali-stroke)" strokeWidth="2.8" strokeLinejoin="round" />
                        <line x1="21" y1="48" x2="147" y2="48" stroke="var(--pr-ali-stroke)" strokeWidth="1.6" opacity="0.22" />
                        <path d="M40 111 Q62 106 84 111 T128 111" fill="none" stroke="var(--pr-ali-stroke)" strokeWidth="1.6" opacity="0.26" strokeLinecap="round" />
                      </svg>
                    )}

                    {rain && (
                      <span className="prep-rain-pill" title="Option pluie active" aria-hidden="true">
                        <CloudRain size={11} />
                      </span>
                    )}
                    <span className={`prep-count-pill ${isAllDone ? 'ok' : ''}`}>
                      {isAllDone ? `✓ ${done}/${total}` : `${done}/${total}`}
                    </span>

                    <span className={`prep-shape-overlay prep-shape-overlay--${cat.id}`}>
                      <span className={`prep-svg-title prep-svg-title--${cat.id}`}>{cat.shortTitle}</span>
                      <span className={`prep-svg-sub prep-svg-sub--${cat.id}`}>{getCategorySubtitle(cat.id)}</span>
                      <span className="prep-svg-bar" aria-hidden="true">
                        <span
                          style={{
                            width: `${pct}%`,
                            background: isAllDone ? 'var(--accent-emerald)' : `var(--pr-${cat.id === 'materiel' ? 'mat' : cat.id === 'vetements' ? 'vet' : 'ali'}-accent)`
                          }}
                        />
                      </span>
                    </span>
                  </span>
                </button>
              ))}

              {/* 4. AVANT DE PARTIR — Ardoise à cocher / Clipboard */}
              <button
                type="button"
                className="prep-shape-btn"
                data-prep="avant-de-partir"
                onClick={() => onNavigate('before-leaving')}
              >
                <span className="prep-shape-box">
                  <svg className="prep-shape-svg" viewBox="0 0 175 132" aria-hidden="true">
                    <ellipse cx="87.5" cy="125" rx="62" ry="4.6" fill="var(--pr-shadow)" opacity="0.55" />
                    <rect x="19" y="24" width="137" height="98" rx="14" fill="var(--pr-avp-board-edge)" stroke="var(--pr-avp-stroke)" strokeWidth="2.4" />
                    <rect x="19" y="19" width="137" height="99" rx="14" fill="var(--pr-avp-board)" stroke="var(--pr-avp-stroke)" strokeWidth="2.6" />
                    <path d="M30 30 L145 30 L145 98 L131 112 L30 112 Z" fill="var(--pr-avp-sheet)" stroke="var(--pr-avp-stroke)" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M131 112 L131 98 L145 98 Z" fill="var(--pr-avp-fold)" stroke="var(--pr-avp-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
                    <rect x="57" y="23" width="61" height="10" rx="4" fill="#000000" opacity="0.1" />
                    <path d="M77 14 A10.5 9.5 0 0 1 98 14" fill="none" stroke="var(--pr-avp-stroke)" strokeWidth="3.2" strokeLinecap="round" />
                    <rect x="58" y="11" width="59" height="19" rx="6" fill="var(--pr-avp-clip)" stroke="var(--pr-avp-stroke)" strokeWidth="2.2" />
                    <rect x="64" y="13.5" width="47" height="4.5" rx="2" fill="var(--pr-avp-clip-hi)" opacity="0.72" />
                    <circle cx="66" cy="21" r="2.2" fill="var(--pr-avp-sheet)" stroke="var(--pr-avp-stroke)" strokeWidth="1.2" />
                    <circle cx="109" cy="21" r="2.2" fill="var(--pr-avp-sheet)" stroke="var(--pr-avp-stroke)" strokeWidth="1.2" />
                    <g>
                      <rect x="44" y="38" width="10" height="10" rx="2.5" fill="var(--pr-avp-accent)" opacity="0.92" />
                      <path d="M46.5 43 l2 2 l3.4 -4" fill="none" stroke="var(--pr-avp-sheet)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      <line x1="60" y1="43" x2="128" y2="43" stroke="var(--pr-avp-line)" strokeWidth="2.6" strokeLinecap="round" />
                      <rect x="44" y="52" width="10" height="10" rx="2.5" fill="var(--pr-avp-accent)" opacity="0.92" />
                      <path d="M46.5 57 l2 2 l3.4 -4" fill="none" stroke="var(--pr-avp-sheet)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      <line x1="60" y1="57" x2="112" y2="57" stroke="var(--pr-avp-line)" strokeWidth="2.6" strokeLinecap="round" />
                    </g>
                  </svg>

                  <span className={`prep-count-pill ${beforeDone === BEFORE_LEAVING_CHECKS.length ? 'ok' : ''}`}>
                    {beforeDone === BEFORE_LEAVING_CHECKS.length
                      ? `✓ ${beforeDone}/${BEFORE_LEAVING_CHECKS.length}`
                      : `${beforeDone}/${BEFORE_LEAVING_CHECKS.length}`}
                  </span>

                  <span className="prep-shape-overlay prep-shape-overlay--avp">
                    <span className="prep-svg-title prep-svg-title--avp">Avant de partir</span>
                    <span className="prep-svg-sub prep-svg-sub--avp">Proche, vérifs, lois</span>
                    <span className="prep-svg-bar" aria-hidden="true">
                      <span
                        style={{
                          width: `${beforePct}%`,
                          background: beforeDone === BEFORE_LEAVING_CHECKS.length ? 'var(--accent-emerald)' : 'var(--pr-avp-accent)'
                        }}
                      />
                    </span>
                  </span>
                </span>
              </button>
            </div>

            {/* 5. GPS — CARTE DÉPLIÉE (version statique calme, cohérente avec Lieu de Bivouac) */}
            <button
              type="button"
              className="terrain-gps-btn"
              data-module="gps-prep"
              onClick={() => onNavigate('map')}
            >
              <span className="terrain-gps-box">
                <svg className="terrain-shape-svg" viewBox="0 0 360 76" aria-hidden="true">
                  <ellipse cx="180" cy="71" rx="164" ry="4" fill="var(--tr-shadow)" opacity="0.55" />
                  <path
                    d="M 10 12 L 92 7 L 298 12 L 348 8 Q 354 8 354 15 L 354 61 Q 354 67 348 67 L 298 70 L 92 65 L 10 69 Q 6 69 6 63 L 6 17 Q 6 12 10 12 Z"
                    fill="var(--tr-gps-fill)"
                    stroke="var(--tr-gps-stroke)"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                  <line x1="92" y1="8" x2="92" y2="65" stroke="var(--tr-gps-fold)" strokeWidth="1.8" />
                  <line x1="298" y1="12" x2="298" y2="70" stroke="var(--tr-gps-fold)" strokeWidth="1.8" />
                  <path d="M 11 58 Q 30 41 50 49 T 88 33" fill="none" stroke="var(--tr-gps-contour)" strokeWidth="2" />
                  <path d="M 11 45 Q 34 25 56 35 T 88 19" fill="none" stroke="var(--tr-gps-contour)" strokeWidth="2" />
                  <path d="M 19 55 C 33 52, 39 35, 52 35 C 64 35, 70 47, 82 42" fill="none" stroke="var(--tr-gps-route)" strokeWidth="2.4" strokeDasharray="4 3.5" strokeLinecap="round" />
                  <circle cx="19" cy="55" r="3.8" fill="var(--tr-gps-start)" stroke="var(--tr-gps-fill)" strokeWidth="1.5" />
                  <circle cx="82" cy="42" r="3.8" fill="var(--tr-gps-route)" stroke="var(--tr-gps-fill)" strokeWidth="1.5" />
                  <path
                    d="M 50 13 C 42.5 13, 38 18.5, 38 25 C 38 33.5, 50 43, 50 43 C 50 43, 62 33.5, 62 25 C 62 18.5, 57.5 13, 50 13 Z"
                    fill="var(--tr-gps-pin-fill)"
                    stroke="var(--tr-gps-stroke)"
                    strokeWidth="2.2"
                  />
                  <circle cx="50" cy="24.5" r="4.2" fill="var(--tr-gps-stroke)" />
                </svg>
                <span className="terrain-gps-content">
                  <span className="terrain-gps-text">
                    <span className="terrain-gps-title">GPS — Carte Topo &amp; Repères</span>
                    <span className="terrain-gps-sub">Carte hors ligne • Poser &amp; partager un repère</span>
                  </span>
                  <span className="prep-gps-chevron" aria-hidden="true">›</span>
                </span>
              </span>
            </button>
          </div>
        </div>
      )}

      {situation === 'bivouac' && (
        <div className="proposals-zone terrain-biv-zone">
          <div className="section-head">2. Modules terrain</div>

          <div className="terrain-biv-layout">
            <div className="terrain-grid">
              <span className="terrain-compass-center" aria-hidden="true" />
              <span className="terrain-cardinal terrain-cardinal--n" aria-hidden="true">N</span>
              <span className="terrain-cardinal terrain-cardinal--s" aria-hidden="true">S</span>
              <span className="terrain-cardinal terrain-cardinal--o" aria-hidden="true">O</span>
              <span className="terrain-cardinal terrain-cardinal--e" aria-hidden="true">E</span>

              {/* 1. TENTE / TARP */}
              <button
                type="button"
                className="terrain-shape-btn"
                data-module="abri"
                onClick={() => onNavigate('tarp')}
              >
                <span className="terrain-shape-box">
                  <svg className="terrain-shape-svg" viewBox="0 0 175 126" aria-hidden="true">
                    <defs>
                      <clipPath id="tr-tent-opening-clip">
                        <path d="M87.5 22 L144 108 L31 108 Z" />
                      </clipPath>
                      <radialGradient id="tr-tent-lantern-grad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="var(--tr-lantern-core)" stopOpacity="var(--tr-lantern-core-op, 0.85)" />
                        <stop offset="42%" stopColor="var(--tr-lantern-glow)" stopOpacity="var(--tr-lantern-mid-op, 0.34)" />
                        <stop offset="100%" stopColor="var(--tr-lantern-glow)" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <ellipse cx="87.5" cy="116" rx="68" ry="6" fill="var(--tr-shadow)" opacity="0.55" />
                    <line x1="20" y1="110" x2="10" y2="115" stroke="var(--tr-tente-peg)" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="155" y1="110" x2="165" y2="115" stroke="var(--tr-tente-peg)" strokeWidth="2.5" strokeLinecap="round" />
                    <g className="tr-anim-tent-body">
                      <path
                        d="M87.5 10 L158 108 Q160 113 152 113 L23 113 Q15 113 17 108 Z"
                        fill="var(--tr-tente-fill)"
                        stroke="var(--tr-tente-stroke)"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      <path d="M87.5 22 L144 108 L31 108 Z" fill="var(--tr-tente-inner)" />
                      <g clipPath="url(#tr-tent-opening-clip)">
                        <ellipse
                          className="tr-anim-tent-glow"
                          cx="87.5"
                          cy="48"
                          rx="52"
                          ry="40"
                          fill="url(#tr-tent-lantern-grad)"
                        />
                        <g className="tr-anim-tent-lantern">
                          <line x1="87.5" y1="22" x2="87.5" y2="39" stroke="var(--tr-tente-stroke)" strokeWidth="1.5" opacity="0.7" />
                          <circle cx="87.5" cy="43" r="4.2" fill="var(--tr-lantern-core)" stroke="var(--tr-tente-stroke)" strokeWidth="1.3" />
                        </g>
                      </g>
                      <path d="M87.5 5 L87.5 16" stroke="var(--tr-tente-stroke)" strokeWidth="3" strokeLinecap="round" />
                    </g>
                  </svg>
                  <span className="terrain-shape-content terrain-shape-content--tente">
                    <span className="terrain-title terrain-title--tente">Tente / Tarp</span>
                  </span>
                </span>
              </button>

              {/* 2. FEU */}
              <button
                type="button"
                className="terrain-shape-btn"
                data-module="feu"
                onClick={() => onNavigate('fire')}
              >
                <span className="terrain-shape-box">
                  <svg className="terrain-shape-svg" viewBox="0 0 175 126" aria-hidden="true">
                    <defs>
                      <radialGradient id="tr-fire-glow-grad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="var(--tr-lantern-glow)" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="var(--tr-lantern-glow)" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <ellipse
                      className="tr-anim-fire-glow"
                      cx="88"
                      cy="82"
                      rx="64"
                      ry="36"
                      fill="url(#tr-fire-glow-grad)"
                    />
                    <rect
                      x="34"
                      y="104"
                      width="107"
                      height="11"
                      rx="5.5"
                      transform="rotate(-7 87 109)"
                      fill="var(--tr-log-dark)"
                      stroke="var(--tr-log-stroke)"
                      strokeWidth="2"
                    />
                    <rect
                      x="34"
                      y="104"
                      width="107"
                      height="11"
                      rx="5.5"
                      transform="rotate(7 87 109)"
                      fill="var(--tr-log-light)"
                      stroke="var(--tr-log-stroke)"
                      strokeWidth="2"
                    />
                    <path
                      className="tr-anim-flame-outer"
                      d="M88 8 C108 26, 138 46, 138 78 C138 100, 117 110, 88 110 C59 110, 38 100, 38 78 C38 52, 56 38, 63 26 C67 36, 74 39, 77 32 C80 22, 83 14, 88 8 Z"
                      fill="var(--tr-feu-fill)"
                      stroke="var(--tr-feu-stroke)"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path
                      className="tr-anim-flame-inner"
                      d="M88 30 C104 45, 122 58, 122 79 C122 96, 108 104, 88 104 C68 104, 54 96, 54 79 C54 61, 68 48, 76 38 C79 44, 84 42, 88 30 Z"
                      fill="var(--tr-feu-inner)"
                    />
                    <circle className="tr-ember tr-ember--1" cx="44" cy="48" r="2.7" fill="var(--tr-ember)" />
                    <circle className="tr-ember tr-ember--2" cx="132" cy="44" r="2.5" fill="var(--tr-ember)" />
                    <circle className="tr-ember tr-ember--3" cx="58" cy="24" r="2.1" fill="var(--tr-ember-hi)" />
                    <circle className="tr-ember tr-ember--4" cx="118" cy="26" r="2.2" fill="var(--tr-ember-hi)" />
                  </svg>
                  <span className="terrain-shape-content terrain-shape-content--feu">
                    <span className="terrain-title terrain-title--feu">Feu</span>
                  </span>
                </span>
              </button>

              {/* 3. EAU */}
              <button
                type="button"
                className="terrain-shape-btn"
                data-module="eau"
                onClick={() => onNavigate('water')}
              >
                <span className="terrain-shape-box">
                  <svg className="terrain-shape-svg" viewBox="0 0 175 126" aria-hidden="true">
                    <defs>
                      <clipPath id="tr-eau-drop-clip">
                        <path d="M87.5 8 C110 34, 142 57, 142 82 C142 103, 118 115, 87.5 115 C57 115, 33 103, 33 82 C33 57, 65 34, 87.5 8 Z" />
                      </clipPath>
                    </defs>
                    <ellipse
                      className="tr-anim-eau-shadow"
                      cx="87.5"
                      cy="117"
                      rx="46"
                      ry="5.5"
                      fill="var(--tr-eau-shadow)"
                      opacity="0.7"
                    />
                    <g className="tr-anim-eau-drop">
                      <path
                        d="M87.5 8 C110 34, 142 57, 142 82 C142 103, 118 115, 87.5 115 C57 115, 33 103, 33 82 C33 57, 65 34, 87.5 8 Z"
                        fill="var(--tr-eau-fill)"
                      />
                      <g clipPath="url(#tr-eau-drop-clip)">
                        <path
                          className="tr-anim-eau-wave-back"
                          d="M-64 87 Q-40 77 -16 87 T32 87 T80 87 T128 87 T176 87 T224 87 T272 87 T320 87 L320 120 L-64 120 Z"
                          fill="var(--tr-eau-wave-back, var(--tr-eau-wave))"
                          opacity="0.62"
                        />
                        <path
                          className="tr-anim-eau-wave"
                          d="M-64 91 Q-40 80 -16 91 T32 91 T80 91 T128 91 T176 91 T224 91 T272 91 T320 91 L320 120 L-64 120 Z"
                          fill="var(--tr-eau-wave)"
                          opacity="0.9"
                        />
                      </g>
                      <path
                        d="M87.5 8 C110 34, 142 57, 142 82 C142 103, 118 115, 87.5 115 C57 115, 33 103, 33 82 C33 57, 65 34, 87.5 8 Z"
                        fill="none"
                        stroke="var(--tr-eau-stroke)"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      <path
                        className="tr-anim-eau-glint"
                        d="M52 72 C52 57, 64 42, 74 30"
                        fill="none"
                        stroke="var(--tr-eau-glint)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        opacity="0.85"
                      />
                    </g>
                  </svg>
                  <span className="terrain-shape-content terrain-shape-content--eau">
                    <span className="terrain-title terrain-title--eau">Eau</span>
                  </span>
                </span>
              </button>

              {/* 4. NŒUDS (Double 8 en haut + corps parchemin) */}
              <button
                type="button"
                className="terrain-shape-btn"
                data-module="noeuds"
                onClick={() => onNavigate('knots')}
              >
                <span className="terrain-shape-box">
                  <svg className="terrain-shape-svg" viewBox="0 0 175 126" aria-hidden="true">
                    <ellipse cx="87.5" cy="117" rx="64" ry="5" fill="var(--tr-shadow)" opacity="0.5" />
                    <rect
                      x="14"
                      y="34"
                      width="147"
                      height="80"
                      rx="22"
                      fill="var(--tr-noeuds-fill)"
                      stroke="var(--tr-noeuds-stroke)"
                      strokeWidth="2.6"
                    />

                    <g transform="translate(17, 4)">
                      {/* Départs gauche (2 brins parallèles) */}
                      <path d="M -11 30 Q 14 29 46 26" fill="none" stroke="var(--tr-rope-outline)" strokeWidth="8.6" strokeLinecap="round" />
                      <path d="M -11 30 Q 14 29 46 26" fill="none" stroke="var(--tr-rope-base)" strokeWidth="6" strokeLinecap="round" />
                      <path d="M -11 30 Q 14 29 46 26" fill="none" stroke="var(--tr-rope-strand)" strokeWidth="4.6" strokeDasharray="1.8 2.8" opacity="0.85" />
                      <path className="tr-anim-rope-hi" d="M -11 30 Q 14 29 46 26" fill="none" stroke="var(--tr-rope-hi)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 3.5" opacity="0.65" />

                      <path d="M -11 38 Q 14 37 48 34" fill="none" stroke="var(--tr-rope-outline)" strokeWidth="8.6" strokeLinecap="round" />
                      <path d="M -11 38 Q 14 37 48 34" fill="none" stroke="var(--tr-rope-base)" strokeWidth="6" strokeLinecap="round" />
                      <path d="M -11 38 Q 14 37 48 34" fill="none" stroke="var(--tr-rope-strand)" strokeWidth="4.6" strokeDasharray="1.8 2.8" opacity="0.85" />
                      <path className="tr-anim-rope-hi" d="M -11 38 Q 14 37 48 34" fill="none" stroke="var(--tr-rope-hi)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 3.5" opacity="0.65" />

                      {/* Départs droite (2 brins + embout surlié) */}
                      <path d="M 94 26 Q 124 22 152 27" fill="none" stroke="var(--tr-rope-outline)" strokeWidth="8.6" strokeLinecap="round" />
                      <path d="M 94 26 Q 124 22 152 27" fill="none" stroke="var(--tr-rope-base)" strokeWidth="6" strokeLinecap="round" />
                      <path d="M 94 26 Q 124 22 152 27" fill="none" stroke="var(--tr-rope-strand)" strokeWidth="4.6" strokeDasharray="1.8 2.8" opacity="0.85" />
                      <path className="tr-anim-rope-hi" d="M 94 26 Q 124 22 152 27" fill="none" stroke="var(--tr-rope-hi)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 3.5" opacity="0.65" />

                      <g className="tr-anim-knot-tip">
                        <path d="M 92 34 Q 112 35 128 43" fill="none" stroke="var(--tr-rope-outline)" strokeWidth="8.6" strokeLinecap="round" />
                        <path d="M 92 34 Q 112 35 128 43" fill="none" stroke="var(--tr-rope-base)" strokeWidth="6" strokeLinecap="round" />
                        <path d="M 92 34 Q 112 35 128 43" fill="none" stroke="var(--tr-rope-strand)" strokeWidth="4.6" strokeDasharray="1.8 2.8" opacity="0.85" />
                        <path className="tr-anim-rope-hi" d="M 92 34 Q 112 35 128 43" fill="none" stroke="var(--tr-rope-hi)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 3.5" opacity="0.65" />

                        <path d="M 121 40 L 130 44" stroke="var(--tr-rope-whip)" strokeWidth="6.5" strokeLinecap="round" />
                        <path d="M 121 40 L 130 44" stroke="var(--tr-rope-whip-sh)" strokeWidth="8.5" strokeLinecap="round" opacity="0.22" />
                        <line x1="124.5" y1="39" x2="122.5" y2="44.5" stroke="var(--tr-rope-whip-ln)" strokeWidth="1.2" />
                      </g>

                      <g className="tr-anim-knot-loop">
                        {/* Boucle gauche du double 8 */}
                        <path d="M 58 12 C 37 12, 34 46, 58 46 C 67 46, 72 40, 76 33" fill="none" stroke="var(--tr-rope-outline)" strokeWidth="8.6" strokeLinecap="round" />
                        <path d="M 58 12 C 37 12, 34 46, 58 46 C 67 46, 72 40, 76 33" fill="none" stroke="var(--tr-rope-base)" strokeWidth="6" strokeLinecap="round" />
                        <path d="M 58 12 C 37 12, 34 46, 58 46 C 67 46, 72 40, 76 33" fill="none" stroke="var(--tr-rope-strand)" strokeWidth="4.6" strokeDasharray="1.8 2.8" opacity="0.85" />
                        <path className="tr-anim-rope-hi" d="M 58 12 C 37 12, 34 46, 58 46 C 67 46, 72 40, 76 33" fill="none" stroke="var(--tr-rope-hi)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 3.5" opacity="0.65" />

                        <path d="M 60 19 C 45 19, 43 40, 58 40 C 65 40, 69 36, 72 31" fill="none" stroke="var(--tr-rope-outline)" strokeWidth="8.4" strokeLinecap="round" />
                        <path d="M 60 19 C 45 19, 43 40, 58 40 C 65 40, 69 36, 72 31" fill="none" stroke="var(--tr-rope-base)" strokeWidth="5.8" strokeLinecap="round" />
                        <path d="M 60 19 C 45 19, 43 40, 58 40 C 65 40, 69 36, 72 31" fill="none" stroke="var(--tr-rope-strand)" strokeWidth="4.4" strokeDasharray="1.8 2.8" opacity="0.85" />
                        <path className="tr-anim-rope-hi" d="M 60 19 C 45 19, 43 40, 58 40 C 65 40, 69 36, 72 31" fill="none" stroke="var(--tr-rope-hi)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 3.5" opacity="0.65" />

                        {/* Boucle droite inférieure du double 8 */}
                        <path d="M 68 36 C 74 47, 94 49, 100 35 C 104 25, 94 15, 80 16" fill="none" stroke="var(--tr-rope-outline)" strokeWidth="8.6" strokeLinecap="round" />
                        <path d="M 68 36 C 74 47, 94 49, 100 35 C 104 25, 94 15, 80 16" fill="none" stroke="var(--tr-rope-base)" strokeWidth="6" strokeLinecap="round" />
                        <path d="M 68 36 C 74 47, 94 49, 100 35 C 104 25, 94 15, 80 16" fill="none" stroke="var(--tr-rope-strand)" strokeWidth="4.6" strokeDasharray="1.8 2.8" opacity="0.85" />
                        <path className="tr-anim-rope-hi" d="M 68 36 C 74 47, 94 49, 100 35 C 104 25, 94 15, 80 16" fill="none" stroke="var(--tr-rope-hi)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 3.5" opacity="0.65" />

                        <path d="M 73 33 C 78 41, 90 42, 94 33 C 97 26, 88 20, 78 21" fill="none" stroke="var(--tr-rope-outline)" strokeWidth="8.4" strokeLinecap="round" />
                        <path d="M 73 33 C 78 41, 90 42, 94 33 C 97 26, 88 20, 78 21" fill="none" stroke="var(--tr-rope-base)" strokeWidth="5.8" strokeLinecap="round" />
                        <path d="M 73 33 C 78 41, 90 42, 94 33 C 97 26, 88 20, 78 21" fill="none" stroke="var(--tr-rope-strand)" strokeWidth="4.4" strokeDasharray="1.8 2.8" opacity="0.85" />
                        <path className="tr-anim-rope-hi" d="M 73 33 C 78 41, 90 42, 94 33 C 97 26, 88 20, 78 21" fill="none" stroke="var(--tr-rope-hi)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 3.5" opacity="0.65" />

                        {/* Col diagonal central (dessus) */}
                        <path d="M 54 14 C 68 11, 80 21, 92 32" fill="none" stroke="var(--tr-rope-outline)" strokeWidth="8.6" strokeLinecap="round" />
                        <path d="M 54 14 C 68 11, 80 21, 92 32" fill="none" stroke="var(--tr-rope-base)" strokeWidth="6" strokeLinecap="round" />
                        <path d="M 54 14 C 68 11, 80 21, 92 32" fill="none" stroke="var(--tr-rope-strand)" strokeWidth="4.6" strokeDasharray="1.8 2.8" opacity="0.85" />
                        <path className="tr-anim-rope-hi" d="M 54 14 C 68 11, 80 21, 92 32" fill="none" stroke="var(--tr-rope-hi)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 3.5" opacity="0.65" />

                        <path d="M 51 20 C 64 17, 76 26, 87 36" fill="none" stroke="var(--tr-rope-outline)" strokeWidth="8.4" strokeLinecap="round" />
                        <path d="M 51 20 C 64 17, 76 26, 87 36" fill="none" stroke="var(--tr-rope-base)" strokeWidth="5.8" strokeLinecap="round" />
                        <path d="M 51 20 C 64 17, 76 26, 87 36" fill="none" stroke="var(--tr-rope-strand)" strokeWidth="4.4" strokeDasharray="1.8 2.8" opacity="0.85" />
                        <path className="tr-anim-rope-hi" d="M 51 20 C 64 17, 76 26, 87 36" fill="none" stroke="var(--tr-rope-hi)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2.5 3.5" opacity="0.65" />
                      </g>
                    </g>
                  </svg>
                  <span className="terrain-shape-content terrain-shape-content--noeuds">
                    <span className="terrain-title terrain-title--noeuds">Nœuds</span>
                  </span>
                </span>
              </button>
            </div>

            {/* 5. GPS — CARTE DÉPLIÉE (pleine largeur sous la grille 2x2) */}
            <button
              type="button"
              className="terrain-gps-btn"
              data-module="gps"
              onClick={() => onNavigate('map')}
            >
              <span className="terrain-gps-box">
                <svg className="terrain-shape-svg" viewBox="0 0 360 76" aria-hidden="true">
                  <ellipse cx="180" cy="71" rx="164" ry="4" fill="var(--tr-shadow)" opacity="0.55" />
                  <path
                    d="M 10 12 L 92 7 L 298 12 L 348 8 Q 354 8 354 15 L 354 61 Q 354 67 348 67 L 298 70 L 92 65 L 10 69 Q 6 69 6 63 L 6 17 Q 6 12 10 12 Z"
                    fill="var(--tr-gps-fill)"
                    stroke="var(--tr-gps-stroke)"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                  <line x1="92" y1="8" x2="92" y2="65" stroke="var(--tr-gps-fold)" strokeWidth="1.8" />
                  <line x1="298" y1="12" x2="298" y2="70" stroke="var(--tr-gps-fold)" strokeWidth="1.8" />

                  {/* Volet gauche illustré */}
                  <path d="M 11 58 Q 30 41 50 49 T 88 33" fill="none" stroke="var(--tr-gps-contour)" strokeWidth="2" />
                  <path d="M 11 45 Q 34 25 56 35 T 88 19" fill="none" stroke="var(--tr-gps-contour)" strokeWidth="2" />
                  <path
                    className="tr-anim-gps-route"
                    d="M 19 55 C 33 52, 39 35, 52 35 C 64 35, 70 47, 82 42"
                    fill="none"
                    stroke="var(--tr-gps-route)"
                    strokeWidth="2.4"
                    strokeDasharray="4 3.5"
                    strokeLinecap="round"
                  />
                  <circle className="tr-anim-gps-pulse" cx="82" cy="42" r="4.5" fill="none" stroke="var(--tr-gps-route)" strokeWidth="1.8" />
                  <circle cx="19" cy="55" r="3.8" fill="var(--tr-gps-start)" stroke="var(--tr-gps-fill)" strokeWidth="1.5" />
                  <circle cx="82" cy="42" r="3.8" fill="var(--tr-gps-route)" stroke="var(--tr-gps-fill)" strokeWidth="1.5" />
                  <ellipse className="tr-anim-gps-pin-shadow" cx="50" cy="43.5" rx="6.5" ry="2.1" fill="var(--tr-shadow)" opacity="0.7" />
                  <g className="tr-anim-gps-pin">
                    <path
                      d="M 50 13 C 42.5 13, 38 18.5, 38 25 C 38 33.5, 50 43, 50 43 C 50 43, 62 33.5, 62 25 C 62 18.5, 57.5 13, 50 13 Z"
                      fill="var(--tr-gps-pin-fill)"
                      stroke="var(--tr-gps-stroke)"
                      strokeWidth="2.2"
                    />
                    <circle cx="50" cy="24.5" r="4.2" fill="var(--tr-gps-stroke)" />
                  </g>
                </svg>
                <span className="terrain-gps-content">
                  <span className="terrain-gps-text">
                    <span className="terrain-gps-title">GPS — Carte Topo &amp; Repères</span>
                    <span className="terrain-gps-sub">Camp / voiture / eau • Hors ligne</span>
                  </span>
                  <span className="terrain-gps-sos">SOS</span>
                </span>
              </span>
            </button>
          </div>
        </div>
      )}

      {situation === 'evac' && (
        <div className="proposals-zone">
          <div className="section-head">
            {evacMode === 'sac' ? '2. Checklists sac d’évacuation' : '2. Checklists réserves maison'}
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
        </div>
      )}
    </div>
  );
};
