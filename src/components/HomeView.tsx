import React from 'react';
import {
  Backpack,
  CloudRain,
  RotateCcw,
  ShieldCheck,
  Tent
} from 'lucide-react';
import { CHECKLIST_CATEGORIES, getActivePrepItems } from '../data/preparation';
import { BEFORE_LEAVING_CHECKS } from '../data/beforeLeaving';
import { EVAC_CATEGORIES, getActiveEvacItems } from '../data/evacuation';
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

const EVAC_SVG_ICON: Record<EvacCategoryId, React.ReactNode> = {
  'evac-eau': (
    <svg viewBox="0 0 88 80" aria-hidden="true">
      <ellipse cx="44" cy="73" rx="30" ry="3.6" fill="var(--ev-shadow)" opacity="0.5" />
      <rect x="28" y="10" width="22" height="9" rx="4" fill="var(--ev-eau-shade)" stroke="var(--ev-eau-stroke)" strokeWidth="2.4" />
      <rect x="20" y="13" width="9" height="8" rx="2" fill="var(--ev-eau-stroke)" />
      <rect x="14" y="18" width="44" height="51" rx="9" fill="var(--ev-eau-fill)" stroke="var(--ev-eau-stroke)" strokeWidth="2.6" />
      <line x1="23" y1="30" x2="49" y2="30" stroke="var(--ev-eau-stroke)" strokeWidth="1.8" opacity="0.28" strokeLinecap="round" />
      <path d="M16 51 Q26 46 36 51 T56 51 L56 60 Q56 67 49 67 L23 67 Q16 67 16 60 Z" fill="var(--ev-eau-shade)" opacity="0.88" />
      <rect x="49" y="40" width="25" height="29" rx="5.5" fill="var(--ev-abr-fill)" stroke="var(--ev-eau-stroke)" strokeWidth="2.3" />
      <line x1="53" y1="50" x2="70" y2="50" stroke="var(--ev-eau-stroke)" strokeWidth="1.8" opacity="0.45" />
      <line x1="55" y1="57" x2="67" y2="57" stroke="var(--ev-eau-stroke)" strokeWidth="1.6" opacity="0.32" />
    </svg>
  ),
  'evac-abri': (
    <svg viewBox="0 0 88 80" aria-hidden="true">
      <ellipse cx="44" cy="73" rx="33" ry="3.6" fill="var(--ev-shadow)" opacity="0.5" />
      <path d="M62 29 L85 17 L85 45 L62 35 Z" fill="var(--ev-abr-beam)" opacity="0.34" />
      <line x1="9" y1="67" x2="4" y2="70" stroke="var(--ev-abr-stroke)" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="51" y1="67" x2="56" y2="70" stroke="var(--ev-abr-stroke)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M30 16 L54 67 Q55 70 51 70 L9 70 Q5 70 6 67 Z" fill="var(--ev-abr-fill)" stroke="var(--ev-abr-stroke)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M30 28 L44 67 L16 67 Z" fill="var(--ev-abr-shade)" opacity="0.7" />
      <line x1="30" y1="11" x2="30" y2="18" stroke="var(--ev-abr-stroke)" strokeWidth="2.5" strokeLinecap="round" />
      <g transform="rotate(-14 55 46)">
        <rect x="46" y="42" width="12" height="27" rx="4" fill="var(--ev-abr-fill)" stroke="var(--ev-abr-stroke)" strokeWidth="2.4" />
        <path d="M43 32 L61 32 L58 43 L46 43 Z" fill="var(--ev-abr-shade)" stroke="var(--ev-abr-stroke)" strokeWidth="2.4" strokeLinejoin="round" />
        <ellipse cx="52" cy="32" rx="9" ry="2.6" fill="var(--ev-abr-beam)" stroke="var(--ev-abr-stroke)" strokeWidth="1.8" />
        <circle cx="52" cy="51" r="2.2" fill="var(--ev-abr-stroke)" />
      </g>
    </svg>
  ),
  'evac-sante': (
    <svg viewBox="0 0 84 80" aria-hidden="true">
      <ellipse cx="42" cy="73" rx="29" ry="3.5" fill="var(--ev-shadow)" opacity="0.5" />
      <rect x="12" y="17" width="44" height="51" rx="7" fill="var(--ev-san-fill)" stroke="var(--ev-san-stroke)" strokeWidth="2.5" />
      <line x1="13" y1="25" x2="55" y2="25" stroke="var(--ev-san-stroke)" strokeWidth="2.2" strokeDasharray="3 2.5" opacity="0.6" />
      <line x1="20" y1="36" x2="41" y2="36" stroke="var(--ev-san-stroke)" strokeWidth="2.2" opacity="0.35" strokeLinecap="round" />
      <line x1="20" y1="45" x2="37" y2="45" stroke="var(--ev-san-stroke)" strokeWidth="2.2" opacity="0.35" strokeLinecap="round" />
      <rect x="38" y="34" width="33" height="34" rx="8" fill="var(--ev-chip-bg)" stroke="var(--ev-san-stroke)" strokeWidth="2.6" />
      <path d="M54.5 43 v16 M46.5 51 h16" stroke="var(--ev-san-accent)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  ),
  'maison-stock': (
    <svg viewBox="0 0 88 80" aria-hidden="true">
      <ellipse cx="44" cy="73" rx="33" ry="3.6" fill="var(--ev-shadow)" opacity="0.5" />
      <rect x="21" y="9" width="12" height="6" rx="2.5" fill="var(--ev-eau-stroke)" />
      <path
        d="M22 15 L32 15 L32 21 L40 29 Q42 32 42 37 L42 63 Q42 69 36 69 L18 69 Q12 69 12 63 L12 37 Q12 32 14 29 L22 21 Z"
        fill="var(--ev-eau-fill)"
        stroke="var(--ev-eau-stroke)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M13 43 Q20 39 27 43 T41 43 L41 63 Q41 68 36 68 L18 68 Q13 68 13 63 Z" fill="var(--ev-eau-shade)" opacity="0.82" />
      <rect x="14" y="45" width="26" height="11" rx="2" fill="var(--ev-chip-bg)" opacity="0.85" />
      <path d="M19 37 L19 30" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
      <rect x="44" y="47" width="33" height="22" rx="4" fill="var(--ev-abr-fill)" stroke="var(--ev-eau-stroke)" strokeWidth="2.3" />
      <ellipse cx="60.5" cy="47" rx="16.5" ry="4" fill="var(--ev-eau-shade)" stroke="var(--ev-eau-stroke)" strokeWidth="2" />
      <line x1="48" y1="57" x2="73" y2="57" stroke="var(--ev-eau-stroke)" strokeWidth="2" opacity="0.4" strokeLinecap="round" />
      <rect x="48" y="29" width="30" height="20" rx="4" fill="var(--ev-chip-bg)" stroke="var(--ev-eau-stroke)" strokeWidth="2.3" />
      <ellipse cx="63" cy="29" rx="15" ry="3.8" fill="var(--ev-eau-shade)" stroke="var(--ev-eau-stroke)" strokeWidth="2" />
      <line x1="53" y1="38" x2="73" y2="38" stroke="var(--ev-eau-accent)" strokeWidth="2.2" opacity="0.7" strokeLinecap="round" />
      <line x1="53" y1="43" x2="67" y2="43" stroke="var(--ev-eau-stroke)" strokeWidth="1.6" opacity="0.35" strokeLinecap="round" />
    </svg>
  ),
  'maison-energie': (
    <svg viewBox="0 0 88 80" aria-hidden="true">
      <ellipse cx="44" cy="73" rx="31" ry="3.5" fill="var(--ev-shadow)" opacity="0.5" />
      <line x1="22" y1="26" x2="54" y2="10" stroke="var(--ev-abr-stroke)" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="13" y="26" width="62" height="43" rx="9" fill="var(--ev-abr-fill)" stroke="var(--ev-abr-stroke)" strokeWidth="2.6" />
      <g stroke="var(--ev-abr-stroke)" strokeWidth="2" strokeLinecap="round" opacity="0.45">
        <line x1="22" y1="38" x2="40" y2="38" />
        <line x1="22" y1="45" x2="40" y2="45" />
        <line x1="22" y1="52" x2="40" y2="52" />
        <line x1="22" y1="59" x2="40" y2="59" />
      </g>
      <rect x="48" y="36" width="18" height="12" rx="3" fill="var(--ev-chip-bg)" stroke="var(--ev-abr-stroke)" strokeWidth="1.8" />
      <path d="M58 51 l-5 8 h4 l-1 6 l5 -8 h-4 z" fill="var(--ev-abr-accent)" />
    </svg>
  ),
  'maison-sante': (
    <svg viewBox="0 0 84 80" aria-hidden="true">
      <ellipse cx="42" cy="73" rx="29" ry="3.5" fill="var(--ev-shadow)" opacity="0.5" />
      <path d="M31 22 Q31 12 42 12 Q53 12 53 22" fill="none" stroke="var(--ev-san-stroke)" strokeWidth="3.6" strokeLinecap="round" />
      <rect x="14" y="22" width="56" height="47" rx="10" fill="var(--ev-san-fill)" stroke="var(--ev-san-stroke)" strokeWidth="2.6" />
      <rect x="29" y="32" width="26" height="26" rx="7" fill="var(--ev-chip-bg)" stroke="var(--ev-san-stroke)" strokeWidth="1.6" />
      <path d="M42 38 v14 M35 45 h14" stroke="var(--ev-san-accent)" strokeWidth="4.8" strokeLinecap="round" />
      <rect x="22" y="22" width="6" height="7" rx="2" fill="var(--ev-san-shade)" stroke="var(--ev-san-stroke)" strokeWidth="1.6" />
      <rect x="56" y="22" width="6" height="7" rx="2" fill="var(--ev-san-shade)" stroke="var(--ev-san-stroke)" strokeWidth="1.6" />
    </svg>
  )
};

function getEvacStatusLabel(done: number, total: number): string {
  if (done <= 0) return 'À démarrer';
  if (total > 0 && done >= total) return 'Prêt ✓';
  return 'En cours';
}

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

  const gpsBanner = (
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

          {/* Volet gauche illustré et animé */}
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
  );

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
                        <ellipse cx="87.5" cy="124" rx="64" ry="4.5" fill="var(--pr-shadow)" opacity="0.58" />
                        <path
                          fillRule="evenodd"
                          d="M66 25 L70 11 L105 11 L109 25 Z M74 23 H101 L99 16 H76 Z"
                          fill="var(--pr-mat-strap)"
                          stroke="var(--pr-mat-stroke)"
                          strokeWidth="2.4"
                          strokeLinejoin="round"
                        />
                        <line x1="72" y1="13.5" x2="103" y2="13.5" stroke="#ffffff" strokeWidth="1.4" opacity="0.34" strokeLinecap="round" />
                        <rect x="9" y="57" width="20" height="53" rx="4" fill="var(--pr-mat-strap)" stroke="var(--pr-mat-stroke)" strokeWidth="2.6" />
                        <path d="M9 62 L13 56 L29 56 L29 66 L9 66 Z" fill="var(--pr-mat-flap)" stroke="var(--pr-mat-stroke)" strokeWidth="2.2" strokeLinejoin="round" />
                        <line x1="12" y1="59" x2="26" y2="59" stroke="#ffffff" strokeWidth="1.2" opacity="0.38" strokeLinecap="round" />
                        <rect x="146" y="57" width="20" height="53" rx="4" fill="var(--pr-mat-strap)" stroke="var(--pr-mat-stroke)" strokeWidth="2.6" />
                        <path d="M146 56 L162 56 L166 62 L166 66 L146 66 Z" fill="var(--pr-mat-flap)" stroke="var(--pr-mat-stroke)" strokeWidth="2.2" strokeLinejoin="round" />
                        <line x1="149" y1="59" x2="163" y2="59" stroke="#ffffff" strokeWidth="1.2" opacity="0.38" strokeLinecap="round" />
                        <rect x="25" y="23" width="125" height="96" rx="7" fill="var(--pr-mat-fill)" stroke="var(--pr-mat-stroke)" strokeWidth="3" />
                        <path d="M26.5 48 L37 56 L138 56 L148.5 48 L148.5 53 L138 61 L37 61 L26.5 53 Z" fill="var(--pr-mat-stroke)" opacity="0.09" />
                        <path d="M26.5 29 L33 24.5 L33 117.5 L26.5 113 Z" fill="var(--pr-mat-flap)" opacity="0.38" />
                        <path d="M148.5 29 L142 24.5 L142 117.5 L148.5 113 Z" fill="var(--pr-mat-flap)" opacity="0.38" />
                        <path d="M26.5 24.5 L148.5 24.5 L148.5 48 L138 56 L37 56 L26.5 48 Z" fill="var(--pr-mat-flap)" stroke="var(--pr-mat-stroke)" strokeWidth="2.4" strokeLinejoin="round" />
                        <line x1="31" y1="27.5" x2="144" y2="27.5" stroke="#ffffff" strokeWidth="1.8" opacity="0.42" strokeLinecap="round" />
                        <rect x="52" y="45" width="9" height="15" rx="2" fill="var(--pr-mat-fill)" stroke="var(--pr-mat-stroke)" strokeWidth="2.2" />
                        <rect x="54.8" y="48.5" width="3.4" height="8" rx="0.8" fill="var(--pr-mat-flap)" opacity="0.65" />
                        <rect x="114" y="45" width="9" height="15" rx="2" fill="var(--pr-mat-fill)" stroke="var(--pr-mat-stroke)" strokeWidth="2.2" />
                        <rect x="116.8" y="48.5" width="3.4" height="8" rx="0.8" fill="var(--pr-mat-flap)" opacity="0.65" />
                        <line x1="44" y1="112" x2="131" y2="112" stroke="var(--pr-mat-stroke)" strokeWidth="1.8" opacity="0.2" strokeLinecap="round" />
                      </svg>
                    )}

                    {cat.id === 'vetements' && (
                      <svg className="prep-shape-svg" viewBox="0 0 175 132" aria-hidden="true">
                        <ellipse cx="87.5" cy="124" rx="56" ry="4.4" fill="var(--pr-shadow)" opacity="0.55" />
                        <path
                          d="M62 17 L113 17 L133 25 L164 52 L149 71 L137 61 L137 119 L38 119 L38 61 L26 71 L11 52 L42 25 Z"
                          fill="var(--pr-vet-fill)"
                          stroke="var(--pr-vet-stroke)"
                          strokeWidth="3"
                          strokeLinejoin="round"
                        />
                        <path d="M39.5 112 L135.5 112 L135.5 117.5 L39.5 117.5 Z" fill="var(--pr-vet-shade)" opacity="0.55" />
                        <path d="M22.5 66 L14 55 L18 50 L27 61 Z" fill="var(--pr-vet-shade)" opacity="0.5" />
                        <path d="M152.5 66 L161 55 L157 50 L148 61 Z" fill="var(--pr-vet-shade)" opacity="0.5" />
                        <path d="M42 25 L38 61" fill="none" stroke="var(--pr-vet-stroke)" strokeWidth="1.8" opacity="0.28" strokeLinecap="round" />
                        <path d="M133 25 L137 61" fill="none" stroke="var(--pr-vet-stroke)" strokeWidth="1.8" opacity="0.28" strokeLinecap="round" />
                        <path d="M43 26.5 L61 19" fill="none" stroke="#ffffff" strokeWidth="1.8" opacity="0.4" strokeLinecap="round" />
                        <path d="M132 26.5 L114 19" fill="none" stroke="#ffffff" strokeWidth="1.8" opacity="0.4" strokeLinecap="round" />
                        <path d="M62 17 Q87.5 36 113 17 L107 17 Q87.5 29 68 17 Z" fill="var(--pr-vet-shade)" stroke="var(--pr-vet-stroke)" strokeWidth="2.4" strokeLinejoin="round" />
                        <rect x="82.5" y="25" width="10" height="26" rx="1" fill="var(--pr-vet-fill)" stroke="var(--pr-vet-stroke)" strokeWidth="1.5" opacity="0.72" />
                        <circle cx="87.5" cy="31.5" r="1.8" fill="var(--pr-vet-stroke)" opacity="0.72" />
                        <circle cx="87.5" cy="38.5" r="1.8" fill="var(--pr-vet-stroke)" opacity="0.72" />
                        <circle cx="87.5" cy="45.5" r="1.8" fill="var(--pr-vet-stroke)" opacity="0.72" />
                        <line x1="40" y1="112" x2="135" y2="112" stroke="var(--pr-vet-stroke)" strokeWidth="1.6" opacity="0.26" strokeLinecap="round" />
                      </svg>
                    )}

                    {cat.id === 'alimentation' && (
                      <svg className="prep-shape-svg" viewBox="0 0 175 132" aria-hidden="true">
                        <ellipse cx="82" cy="124" rx="60" ry="4.5" fill="var(--pr-shadow)" opacity="0.58" />
                        <path
                          d="M142 57 H161 Q166 57 166 62 V90 Q166 95 161 95 H142 V87 H156 Q158 87 158 85 V67 Q158 65 156 65 H142 Z"
                          fill="var(--pr-ali-lid)"
                          stroke="var(--pr-ali-stroke)"
                          strokeWidth="2.8"
                          strokeLinejoin="round"
                        />
                        <rect x="73" y="20" width="18" height="7" fill="var(--pr-ali-lid)" stroke="var(--pr-ali-stroke)" strokeWidth="2.2" />
                        <rect x="65" y="10" width="34" height="11" rx="3" fill="var(--pr-ali-lid)" stroke="var(--pr-ali-stroke)" strokeWidth="2.6" />
                        <line x1="69" y1="13" x2="95" y2="13" stroke="#ffffff" strokeWidth="1.6" opacity="0.48" strokeLinecap="round" />
                        <path d="M16 42 L26 26 L138 26 L148 42 Z" fill="var(--pr-ali-lid)" stroke="var(--pr-ali-stroke)" strokeWidth="2.8" strokeLinejoin="round" />
                        <line x1="29" y1="29.5" x2="135" y2="29.5" stroke="#ffffff" strokeWidth="2" opacity="0.45" strokeLinecap="round" />
                        <path d="M19 48 L145 48 L142 110 Q141.5 119 132 119 L32 119 Q22.5 119 22 110 Z" fill="var(--pr-ali-fill)" stroke="var(--pr-ali-stroke)" strokeWidth="3" strokeLinejoin="round" />
                        <rect x="20.5" y="49.5" width="123" height="5.5" fill="var(--pr-ali-lid)" opacity="0.58" />
                        <path d="M26 55 L32 55 L34 116 L28 116 Z" fill="#ffffff" opacity="0.28" />
                        <path d="M132 55 L138 55 L136 116 L130 116 Z" fill="var(--pr-ali-lid)" opacity="0.42" />
                        <rect x="13" y="40" width="138" height="8" rx="3" fill="var(--pr-ali-lid)" stroke="var(--pr-ali-stroke)" strokeWidth="2.6" />
                        <line x1="17" y1="42.5" x2="147" y2="42.5" stroke="#ffffff" strokeWidth="1.4" opacity="0.42" strokeLinecap="round" />
                        <path d="M36 111 Q59 107 82 111 T128 111" fill="none" stroke="var(--pr-ali-stroke)" strokeWidth="1.8" opacity="0.26" strokeLinecap="round" />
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
                    <ellipse cx="87.5" cy="125" rx="64" ry="4.5" fill="var(--pr-shadow)" opacity="0.58" />
                    <rect x="18" y="23" width="139" height="99" rx="7" fill="var(--pr-avp-board-edge)" stroke="var(--pr-avp-stroke)" strokeWidth="2.6" />
                    <rect x="18" y="18" width="139" height="99" rx="7" fill="var(--pr-avp-board)" stroke="var(--pr-avp-stroke)" strokeWidth="2.8" />
                    <line x1="24" y1="21" x2="151" y2="21" stroke="#ffffff" strokeWidth="1.5" opacity="0.26" strokeLinecap="round" />
                    <path d="M29 29 L146 29 L146 98 L131 113 L29 113 Z" fill="var(--pr-avp-sheet)" stroke="var(--pr-avp-stroke)" strokeWidth="2.2" strokeLinejoin="round" />
                    <path d="M131 113 L131 98 L146 98 Z" fill="var(--pr-avp-fold)" stroke="var(--pr-avp-stroke)" strokeWidth="1.9" strokeLinejoin="round" />
                    <rect x="57" y="24" width="61" height="10" rx="2" fill="#000000" opacity="0.14" />
                    <path d="M76 15 L76 11 Q76 7 80 7 L95 7 Q99 7 99 11 L99 15" fill="none" stroke="var(--pr-avp-stroke)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="57" y="12" width="61" height="20" rx="3.5" fill="var(--pr-avp-clip)" stroke="var(--pr-avp-stroke)" strokeWidth="2.6" />
                    <rect x="61" y="14.5" width="53" height="4.5" rx="1" fill="var(--pr-avp-clip-hi)" opacity="0.82" />
                    <circle cx="65" cy="22.5" r="2.4" fill="var(--pr-avp-sheet)" stroke="var(--pr-avp-stroke)" strokeWidth="1.5" />
                    <circle cx="110" cy="22.5" r="2.4" fill="var(--pr-avp-sheet)" stroke="var(--pr-avp-stroke)" strokeWidth="1.5" />
                    <g>
                      <rect x="44" y="38" width="10" height="10" rx="1.8" fill="var(--pr-avp-accent)" opacity="0.94" />
                      <path d="M46.5 43 l2 2 l3.4 -4" fill="none" stroke="var(--pr-avp-sheet)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      <line x1="60" y1="43" x2="128" y2="43" stroke="var(--pr-avp-line)" strokeWidth="2.6" strokeLinecap="round" />
                      <rect x="44" y="52" width="10" height="10" rx="1.8" fill="var(--pr-avp-accent)" opacity="0.94" />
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

            {/* 5. GPS — CARTE DÉPLIÉE (identique et animée entre Préparation et Lieu de Bivouac) */}
            {gpsBanner}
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

              {/* 3. EAU & SECOURS (Goutte animée + petite trousse de secours) */}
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
                        <path d="M68 8 C89 34, 118 57, 118 82 C118 103, 96 115, 68 115 C40 115, 18 103, 18 82 C18 57, 47 34, 68 8 Z" />
                      </clipPath>
                    </defs>
                    {/* Ombre sol goutte + trousse */}
                    <ellipse
                      className="tr-anim-eau-shadow"
                      cx="68"
                      cy="117"
                      rx="42"
                      ry="5"
                      fill="var(--tr-eau-shadow)"
                      opacity="0.7"
                    />
                    <ellipse
                      cx="134"
                      cy="116"
                      rx="26"
                      ry="4.2"
                      fill="var(--tr-shadow)"
                      opacity="0.55"
                    />

                    {/* Goutte d'eau animée */}
                    <g className="tr-anim-eau-drop">
                      <path
                        d="M68 8 C89 34, 118 57, 118 82 C118 103, 96 115, 68 115 C40 115, 18 103, 18 82 C18 57, 47 34, 68 8 Z"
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
                        d="M68 8 C89 34, 118 57, 118 82 C118 103, 96 115, 68 115 C40 115, 18 103, 18 82 C18 57, 47 34, 68 8 Z"
                        fill="none"
                        stroke="var(--tr-eau-stroke)"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      <path
                        className="tr-anim-eau-glint"
                        d="M36 72 C36 57, 47 42, 56 30"
                        fill="none"
                        stroke="var(--tr-eau-glint)"
                        strokeWidth="3.8"
                        strokeLinecap="round"
                        opacity="0.85"
                      />
                    </g>

                    {/* Petite trousse de premiers secours accolée en bas à droite */}
                    <g className="tr-anim-kit">
                      {/* Poignée de la trousse */}
                      <path
                        d="M123 64 L123 58 Q123 53 128 53 L140 53 Q145 53 145 58 L145 64"
                        fill="none"
                        stroke="var(--tr-kit-handle)"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      {/* Corps de la trousse */}
                      <rect
                        x="106"
                        y="63"
                        width="56"
                        height="50"
                        rx="11"
                        fill="var(--tr-kit-fill)"
                        stroke="var(--tr-kit-stroke)"
                        strokeWidth="2.8"
                      />
                      {/* Fermoir discret en haut */}
                      <line
                        x1="115"
                        y1="72"
                        x2="153"
                        y2="72"
                        stroke="var(--tr-kit-stroke)"
                        strokeWidth="1.4"
                        opacity="0.28"
                        strokeLinecap="round"
                      />
                      {/* Croix médicale */}
                      <g className="tr-anim-kit-cross">
                        <rect x="130" y="78" width="8" height="24" rx="2.4" fill="var(--tr-kit-cross)" />
                        <rect x="122" y="86" width="24" height="8" rx="2.4" fill="var(--tr-kit-cross)" />
                      </g>
                    </g>
                  </svg>
                  <span className="terrain-shape-content terrain-shape-content--eau">
                    <span className="terrain-title terrain-title--eau">Eau</span>
                    <span className="terrain-sub--eau">&amp; Secours</span>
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
            {gpsBanner}
          </div>
        </div>
      )}

      {situation === 'evac' && (() => {
        const daysSac = evacDuration === '48h' ? 2 : 1;
        const daysMaison = maisonHorizon === '15j' ? 15 : 7;
        const sacLiters = 2 * daysSac * evacPeople;
        const sacRations = daysSac * 3 * evacPeople;
        const maisonLiters = 3 * daysMaison * evacPeople;
        const maisonPacks = Math.ceil(maisonLiters / 9);
        const maisonRepas = daysMaison * 2 * evacPeople;

        const stats = activeEvacCategories.map((cat) => {
          const items = getActiveEvacItems(cat.id, evacDuration, maisonHorizon, evacPeople);
          const done = items.filter((it) => checkedIds[it.id]).length;
          const total = items.length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          const isAllDone = total > 0 && done === total;

          let metric = '';
          let sub = '';
          let tone: 'eau' | 'abr' | 'san' = 'eau';
          let prio = '';

          switch (cat.id) {
            case 'evac-eau':
              metric = `${sacLiters} L`;
              sub = `Filtre + ${sacRations} rations`;
              tone = 'eau';
              break;
            case 'evac-abri':
              metric = 'Sec & chaud';
              sub = 'Poncho, lampe, couteau';
              tone = 'abr';
              break;
            case 'evac-sante':
              sub = 'Copies, espèces, trousse, radio';
              tone = 'san';
              prio = 'À attraper en 1er';
              break;
            case 'maison-stock':
              metric = `${maisonLiters} L`;
              sub = `~${maisonPacks} packs · ${maisonRepas} repas`;
              tone = 'eau';
              break;
            case 'maison-energie':
              metric = 'Hors réseau';
              sub = 'Radio, frontales, réchaud';
              tone = 'abr';
              break;
            case 'maison-sante':
              sub = 'Traitements, trousse, hygiène sans eau';
              tone = 'san';
              prio = 'Sérénité foyer';
              break;
          }

          return { cat, done, total, pct, isAllDone, metric, sub, tone, prio };
        });

        const gDone = stats.reduce((s, st) => s + st.done, 0);
        const gTotal = stats.reduce((s, st) => s + st.total, 0);
        const gPct = gTotal ? Math.round((gDone / gTotal) * 100) : 0;
        const gAllDone = gTotal > 0 && gDone === gTotal;
        const [topLeft, topRight, wideBottom] = stats;

        return (
          <div className="proposals-zone evac-home-zone">
            <div className="section-head prep-section-head">
              <span>{evacMode === 'sac' ? '2. Kit d’évacuation rapide' : '2. Réserves à la maison'}</span>
              <span className={`prep-global-meter ${gAllDone ? 'done' : ''}`}>
                <span>{gAllDone ? '✓ Tout prêt' : `${gDone}/${gTotal} prêts`}</span>
                <span className="prep-global-track" aria-hidden="true">
                  <span style={{ width: `${gPct}%` }} />
                </span>
              </span>
            </div>

            <div className="evac-home-layout">
              <div className="evac-dossier-grid">
                {[topLeft, topRight].filter(Boolean).map((st) => (
                  <button
                    key={st.cat.id}
                    type="button"
                    className={`evac-dossier-card evac-tone--${st.tone}`}
                    onClick={() => onNavigate(st.cat.pageId)}
                  >
                    <span className="evac-dossier-top">
                      <span className={`evac-dossier-status ${st.isAllDone ? 'ok' : ''}`}>
                        {getEvacStatusLabel(st.done, st.total)}
                      </span>
                      <span className={`evac-dossier-count ${st.isAllDone ? 'ok' : ''}`}>
                        {st.isAllDone ? `✓ ${st.done}/${st.total}` : `${st.done}/${st.total}`}
                      </span>
                    </span>

                    <span className="evac-dossier-svg">{EVAC_SVG_ICON[st.cat.id]}</span>

                    <span className="evac-dossier-meta">
                      <span className="evac-dossier-metric">{st.metric}</span>
                      <span className="evac-dossier-title">{st.cat.shortTitle}</span>
                      <span className="evac-dossier-sub">{st.sub}</span>
                      <span className="evac-dossier-bar" aria-hidden="true">
                        <span style={{ width: `${st.pct}%` }} className={st.isAllDone ? 'ok' : ''} />
                      </span>
                    </span>
                  </button>
                ))}

                {wideBottom && (
                  <button
                    type="button"
                    className={`evac-dossier-card evac-dossier-card--wide evac-tone--${wideBottom.tone}`}
                    onClick={() => onNavigate(wideBottom.cat.pageId)}
                  >
                    <span className="evac-dossier-svg evac-dossier-svg--wide">
                      {EVAC_SVG_ICON[wideBottom.cat.id]}
                    </span>
                    <span className="evac-dossier-wide-body">
                      <span className="evac-dossier-tags">
                        <span className="evac-prio-tag">{wideBottom.prio}</span>
                        <span className="evac-expiry-tag">↻ Dates</span>
                      </span>
                      <span className="evac-dossier-top">
                        <span className="evac-dossier-title">{wideBottom.cat.shortTitle}</span>
                        <span className={`evac-dossier-count ${wideBottom.isAllDone ? 'ok' : ''}`}>
                          {wideBottom.isAllDone
                            ? `✓ ${wideBottom.done}/${wideBottom.total}`
                            : `${wideBottom.done}/${wideBottom.total}`}
                        </span>
                      </span>
                      <span className="evac-dossier-sub evac-dossier-sub--wide">{wideBottom.sub}</span>
                      <span className="evac-wide-progress">
                        <span className="evac-dossier-bar evac-dossier-bar--wide" aria-hidden="true">
                          <span style={{ width: `${wideBottom.pct}%` }} className={wideBottom.isAllDone ? 'ok' : ''} />
                        </span>
                        <span className={`evac-dossier-status ${wideBottom.isAllDone ? 'ok' : ''}`}>
                          {getEvacStatusLabel(wideBottom.done, wideBottom.total)}
                        </span>
                      </span>
                    </span>
                  </button>
                )}
              </div>

              <div className="evac-expiry-banner" role="note">
                <span className="evac-expiry-icon" aria-hidden="true">
                  <RotateCcw size={15} />
                </span>
                <span className="evac-expiry-text">
                  <span className="evac-expiry-title">
                    {evacMode === 'sac'
                      ? 'Contrôle des dates · tous les 6 mois'
                      : 'Rotation des dates · tous les 6 mois'}
                  </span>
                  <span className="evac-expiry-sub">
                    {evacMode === 'sac'
                      ? 'Astuce : à chaque changement d’heure (eau, rations, piles, médocs).'
                      : 'Changement d’heure : consommer l’ancien, remplacer le neuf.'}
                  </span>
                </span>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
