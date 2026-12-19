import React, { useState } from 'react';
import { Check, RotateCcw, Share2 } from 'lucide-react';
import { EVAC_CATEGORIES, getActiveEvacItems } from '../data/evacuation';
import { ChoiceGuideData, EvacCategoryId, EvacDuration, MaisonHorizon } from '../types';
import { PrintChecklistModal, PrintableDocument } from './PrintChecklistModal';

interface Props {
  category: EvacCategoryId;
  duration: EvacDuration;
  horizon: MaisonHorizon;
  people: number;
  checkedIds: Record<string, boolean>;
  onToggleItem: (id: string) => void;
  onResetCategory: (ids: string[]) => void;
  onOpenGuide: (item: ChoiceGuideData) => void;
}

export const EvacChecklistView: React.FC<Props> = ({
  category,
  duration,
  horizon,
  people,
  checkedIds,
  onToggleItem,
  onResetCategory,
  onOpenGuide
}) => {
  const [printOpen, setPrintOpen] = useState(false);
  const meta = EVAC_CATEGORIES.find((c) => c.id === category) ?? EVAC_CATEGORIES[0];
  const isMaison = meta.mode === 'maison';
  const items = getActiveEvacItems(category, duration, horizon, people);
  const doneCount = items.filter((it) => checkedIds[it.id]).length;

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
            {isMaison
              ? `🏠 Maison ${horizon === '15j' ? '15 j' : '7 j'}`
              : `🎒 Sac ${duration === '48h' ? '48 h' : '24 h'}`}
          </span>
          <span className="badge badge-emerald">
            {people === 1 ? '👤 Seul' : `👥 ×${people} pers.`}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <strong className="mono" style={{ fontSize: '0.82rem', color: 'var(--accent-emerald)' }}>
            {doneCount} / {items.length}
          </strong>
          <button
            type="button"
            className="btn btn-pdf-mini"
            onClick={() => setPrintOpen(true)}
            title="Partager par message ou exporter en PDF"
            aria-label="Partager cette liste ou l’exporter en PDF"
          >
            <Share2 size={12} /> Partager
          </button>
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

      {/* Checklist (~8 items visibles par écran, flex-shrink: 0 garanti) */}
      <div className="checklist-scroll" aria-label={meta.title}>
        {items.map((item) => {
          const isDone = Boolean(checkedIds[item.id]);
          const hasHighlight = Boolean(item.badge);
          return (
            <div
              key={item.id}
              className={`check-row ${isDone ? 'done' : ''} ${hasHighlight ? 'season-item' : ''}`}
            >
              <button
                type="button"
                className="check-box"
                onClick={() => onToggleItem(item.id)}
                aria-label={isDone ? `Décocher ${item.name}` : `Cocher ${item.name}`}
              >
                {isDone && <Check size={15} strokeWidth={3} />}
              </button>
              <div
                className="check-main"
                onClick={() => onToggleItem(item.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="check-name">{item.name}</div>
                <div className="check-note">{item.note}</div>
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

      <PrintChecklistModal
        open={printOpen}
        onClose={() => setPrintOpen(false)}
        doc={
          {
            title: meta.title,
            contextLabel: `${isMaison ? `Maison ${horizon === '15j' ? '15 j' : '7 j'}` : `Sac ${duration === '48h' ? '48 h' : '24 h'}`} · ${people === 1 ? '1 pers.' : `×${people} pers.`}`,
            showExpiryReminder: true,
            sections: [
              {
                title: meta.title,
                rows: items.map((item) => ({
                  id: item.id,
                  name: item.name,
                  note: item.note,
                  meta: item.badge || undefined,
                  checked: Boolean(checkedIds[item.id])
                }))
              }
            ]
          } satisfies PrintableDocument
        }
      />
    </div>
  );
};
