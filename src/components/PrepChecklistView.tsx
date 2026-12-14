import React from 'react';
import { AlertTriangle, BookOpen, Check, CloudRain, RotateCcw, Scale } from 'lucide-react';
import {
  CHECKLIST_CATEGORIES,
  computePackSummary,
  formatWeight,
  getActivePrepItems,
  getPrepItemDisplay,
  getPrepItemWeightG,
  PACK_ZONES_META
} from '../data/preparation';
import { ChecklistCategoryId, ChoiceGuideData, PrepItemDef, PrepSeason } from '../types';
import { LexText } from './LexText';

interface ChecklistProps {
  category: ChecklistCategoryId;
  season: PrepSeason;
  rain: boolean;
  checkedIds: Record<string, boolean>;
  onToggleItem: (id: string) => void;
  onResetCategory: (ids: string[]) => void;
  onOpenGuide: (item: PrepItemDef) => void;
  onOpenPackGuide: () => void;
}

export const PrepChecklistView: React.FC<ChecklistProps> = ({
  category,
  season,
  rain,
  checkedIds,
  onToggleItem,
  onResetCategory,
  onOpenGuide,
  onOpenPackGuide
}) => {
  const meta = CHECKLIST_CATEGORIES.find((c) => c.id === category) ?? CHECKLIST_CATEGORIES[0];
  const items = getActivePrepItems(category, season, rain);
  const doneCount = items.filter((it) => checkedIds[it.id]).length;
  const packSummary = computePackSummary(season, rain, checkedIds);
  const zoneLabelMap = Object.fromEntries(PACK_ZONES_META.map((z) => [z.id, z.shortLabel]));
  const weightOver = packSummary.carriedCheckedG > packSummary.targetMaxG;

  return (
    <div style={{ flex: '1 1 0%', minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      {/* Context summary strip */}
      <div
        style={{
          flexShrink: 0,
          padding: '8px 13px',
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span className="badge badge-amber">
            {season === 'ete' ? '☀️ 1 nuit estivale' : '🍂 1–2 nuits 3 saisons'}
          </span>
          {rain && (
            <span className="rain-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <CloudRain size={11} /> Pluie activée
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <strong className="mono" style={{ fontSize: '0.82rem', color: 'var(--accent-emerald)' }}>
            {doneCount} / {items.length}
          </strong>
          {doneCount > 0 && (
            <button
              type="button"
              className="btn"
              style={{ minHeight: 28, padding: '0 9px', fontSize: '0.73rem' }}
              onClick={() => onResetCategory(items.map((i) => i.id))}
            >
              <RotateCcw size={12} /> RAZ
            </button>
          )}
        </div>
      </div>

      {/* Barre compacte Poids & Répartition du sac (ouvre la page dédiée) */}
      <button
        type="button"
        onClick={onOpenPackGuide}
        style={{
          flexShrink: 0,
          width: '100%',
          padding: '6px 13px',
          background: 'var(--bg-elevated)',
          border: 'none',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          cursor: 'pointer',
          textAlign: 'left'
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          <Scale size={14} color={weightOver ? 'var(--accent-rose)' : 'var(--accent-emerald)'} />
          Sac coché :{' '}
          <strong className="mono" style={{ color: weightOver ? 'var(--accent-rose)' : 'var(--accent-emerald)' }}>
            {formatWeight(packSummary.carriedCheckedG)}
          </strong>
          <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
            / {formatWeight(packSummary.targetMaxG)} max
          </span>
        </span>
        <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--accent-amber)', whiteSpace: 'nowrap' }}>
          Répartition &amp; sac ›
        </span>
      </button>

      {/* Compact scrollable checklist (8 items visibles, flex-shrink: 0 garanti) */}
      <div className="checklist-scroll" aria-label={meta.title}>
        {items.map((item) => {
          const isDone = Boolean(checkedIds[item.id]);
          const { name, note } = getPrepItemDisplay(item, season, rain);
          const isRainItem = Boolean(item.onlyRain);
          const isFiveC = Boolean(item.fiveC);
          const isSeasonItem = Boolean(item.onlySeason === '3s' || (season === '3s' && item.name3s));
          const w = getPrepItemWeightG(item, season);
          const zLabel = item.packZone ? zoneLabelMap[item.packZone] : '';
          return (
            <div
              key={item.id}
              className={`check-row ${isDone ? 'done' : ''} ${
                isFiveC ? 'five-c' : isRainItem ? 'rain-item' : isSeasonItem ? 'season-item' : ''
              }`}
            >
              <button
                type="button"
                className="check-box"
                onClick={() => onToggleItem(item.id)}
                aria-label={isDone ? `Décocher ${name}` : `Cocher ${name}`}
              >
                {isDone && <Check size={15} strokeWidth={3} />}
              </button>
              <div
                className="check-main"
                onClick={() => onToggleItem(item.id)}
                style={{ cursor: 'pointer' }}
              >
                {/* Ligne 1 : Titre complet (jamais poussé par un badge) */}
                <div className="check-name">
                  {isRainItem ? '🌧️ ' : ''}
                  {name}
                </div>
                {/* Ligne 2 : Détail complet de l'item */}
                <div className="check-note">{note}</div>
                {/* Ligne 3 : Pilules 5C, masse & zone de rangement */}
                <div className="check-meta-row">
                  {item.fiveC && <span className="five-c-badge">5C • {item.fiveC}</span>}
                  {w > 0 && <span className="check-chip weight mono">~{formatWeight(w)}</span>}
                  {zLabel && <span className="check-chip">{zLabel}</span>}
                </div>
              </div>
              <button
                type="button"
                className="guide-pill"
                onClick={() => onOpenGuide(item)}
              >
                Choisir ›
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface GuideProps {
  item: ChoiceGuideData;
  onOpenTerm: (termId: string) => void;
  onOpenLexique: () => void;
}

/**
 * Vraie page dédiée plein écran « Bien choisir » (jamais un petit popup !)
 */
export const ChoiceGuideView: React.FC<GuideProps> = ({ item, onOpenTerm, onOpenLexique }) => {
  return (
    <div className="page-scroll">
      <div className="page-header">
        <span className="badge badge-amber" style={{ marginBottom: 6 }}>
          Guide d’aide au choix
        </span>
        <h1 className="page-title">{item.guideTitle}</h1>
        <p className="page-desc">
          <LexText text={item.guideSummary} onOpenTerm={onOpenTerm} />
        </p>
      </div>

      {item.guideSections.map((sec) => (
        <div key={sec.heading} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>{sec.heading}</h2>
          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 7,
              fontSize: '0.88rem',
              lineHeight: 1.5,
              color: 'var(--text-secondary)'
            }}
          >
            {sec.points.map((pt) => (
              <li key={pt}>
                <LexText text={pt} onOpenTerm={onOpenTerm} />
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="warn-box" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <AlertTriangle size={18} color="var(--accent-rose)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Erreur classique à éviter :</strong>{' '}
          <LexText text={item.guideMistake} onOpenTerm={onOpenTerm} />
        </div>
      </div>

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
          Un mot technique souligné en pointillés ? Clique dessus pour voir sa définition instantanée.
        </div>
        <button type="button" className="btn" style={{ flexShrink: 0, minHeight: 34 }} onClick={onOpenLexique}>
          <BookOpen size={14} /> Lexique
        </button>
      </div>
    </div>
  );
};
