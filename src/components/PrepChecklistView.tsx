import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowDown, BookOpen, Check, CloudRain, RotateCcw, Scale, Share2 } from 'lucide-react';
import {
  CHECKLIST_CATEGORIES,
  computePackSummary,
  formatWeight,
  getActivePrepItems,
  getPrepItemDisplay,
  getPrepItemWeightG,
  PACK_ZONES_META
} from '../data/preparation';
import { DEFAULT_CATALOG_CONFIG } from '../data/catalogConfig';
import { CatalogData, ChecklistCategoryId, ChoiceGuideData, PrepItemDef, PrepSeason } from '../types';
import { getProductsForItem } from '../utils/catalogService';
import { ChoiceProductsSection } from './ChoiceProductsSection';
import { LexText } from './LexText';
import { PrintChecklistModal, PrintableDocument } from './PrintChecklistModal';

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
  const [show5cInfo, setShow5cInfo] = useState(false);
  const [confirmRaz, setConfirmRaz] = useState(false);
  const [printOpen, setPrintOpen] = useState(false);

  useEffect(() => {
    setShow5cInfo(false);
    setConfirmRaz(false);
  }, [category]);

  useEffect(() => {
    if (!confirmRaz) return;
    const t = window.setTimeout(() => setConfirmRaz(false), 3200);
    return () => window.clearTimeout(t);
  }, [confirmRaz]);

  const meta = CHECKLIST_CATEGORIES.find((c) => c.id === category) ?? CHECKLIST_CATEGORIES[0];
  const items = getActivePrepItems(category, season, rain);
  const doneCount = items.filter((it) => checkedIds[it.id]).length;
  const packSummary = computePackSummary(season, rain, checkedIds);
  const zoneLabelMap = Object.fromEntries(PACK_ZONES_META.map((z) => [z.id, z.shortLabel]));
  const weightOver = packSummary.carriedCheckedG > packSummary.targetMaxG;
  const weightPct =
    packSummary.carriedCheckedG > 0
      ? Math.max(4, Math.min(100, Math.round((packSummary.carriedCheckedG / Math.max(1, packSummary.targetMaxG)) * 100)))
      : 0;

  const fiveCItems = items.filter((it) => Boolean(it.fiveC));
  const otherItems = items.filter((it) => !it.fiveC);
  const done5cCount = fiveCItems.filter((it) => checkedIds[it.id]).length;

  const restLabel =
    category === 'materiel'
      ? 'Reste du matériel'
      : category === 'alimentation'
        ? 'Reste de l’alimentation'
        : 'Équipements';

  const handleRazClick = () => {
    if (!confirmRaz) {
      setConfirmRaz(true);
      return;
    }
    onResetCategory(items.map((i) => i.id));
    setConfirmRaz(false);
  };

  const renderCheckRow = (item: PrepItemDef) => {
    const isDone = Boolean(checkedIds[item.id]);
    const { name, note } = getPrepItemDisplay(item, season, rain);
    const isRainItem = Boolean(item.onlyRain);
    const isFiveC = Boolean(item.fiveC);
    const isSeasonItem = Boolean(item.onlySeason === '3s' || (season === '3s' && item.name3s));
    const w = getPrepItemWeightG(item, season);
    const zLabel = item.packZone ? zoneLabelMap[item.packZone] : '';
    const hasMeta = Boolean(item.fiveC || w > 0 || zLabel);

    return (
      <div
        key={item.id}
        className={`check-row check-row-stacked ${isDone ? 'done' : ''} ${
          isFiveC ? 'five-c' : isRainItem ? 'rain-item' : isSeasonItem ? 'season-item' : ''
        }`}
      >
        {/* Étage 1 : Case + Titre/Note + Bouton Choisir */}
        <div className="check-top-row">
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
            <div className="check-name">
              {isRainItem ? '🌧️ ' : ''}
              {name}
            </div>
            <div className="check-note">{note}</div>
          </div>
          <button type="button" className="guide-pill" onClick={() => onOpenGuide(item)}>
            Choisir ›
          </button>
        </div>

        {/* Étage 2 : Badges pleine largeur (ne touche jamais le bouton Choisir) */}
        {hasMeta && (
          <div className="check-meta-row">
            {item.fiveC && (
              <span className="five-c-badge is-pulsing">★ Indispensable · 5C {item.fiveC}</span>
            )}
            {w > 0 && <span className="check-chip weight mono">~{formatWeight(w)}</span>}
            {zLabel && <span className="check-chip">{zLabel}</span>}
          </div>
        )}
      </div>
    );
  };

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
              style={{
                minHeight: 28,
                padding: '0 9px',
                fontSize: '0.73rem',
                borderColor: confirmRaz ? 'var(--accent-rose)' : undefined,
                color: confirmRaz ? 'var(--accent-rose)' : undefined
              }}
              onClick={handleRazClick}
            >
              <RotateCcw size={12} /> {confirmRaz ? 'Confirmer ?' : 'RAZ'}
            </button>
          )}
        </div>
      </div>

      {/* Barre Poids sac & Répartition aérée (1 seule ligne garantie même en 356 px) */}
      <div className="pack-bar-wrap">
        <button type="button" className="pack-bar-card" onClick={onOpenPackGuide}>
          <div className="pack-bar-left">
            <div className="pack-line">
              <Scale
                size={14}
                color={weightOver ? 'var(--accent-rose)' : 'var(--accent-emerald)'}
                style={{ flexShrink: 0, alignSelf: 'center' }}
              />
              <span>Poids sac :</span>
              <strong
                className="mono"
                style={{ color: weightOver ? 'var(--accent-rose)' : 'var(--accent-emerald)' }}
              >
                {formatWeight(packSummary.carriedCheckedG)}
              </strong>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.74rem' }}>
                / {formatWeight(packSummary.targetMaxG)}
              </span>
            </div>
            <div className="pack-gauge-track">
              <div
                className="pack-gauge-fill"
                style={{
                  width: `${weightPct}%`,
                  background: weightOver ? 'var(--accent-rose)' : 'var(--accent-emerald)'
                }}
              />
            </div>
          </div>
          <span className="pack-cta-pill">Répartition ›</span>
        </button>
      </div>

      {/* Scrollable checklist (flex-shrink: 0 garanti) */}
      <div className="checklist-scroll" aria-label={meta.title}>
        {fiveCItems.length > 0 && (
          <>
            <div className="list-section-head">
              <span className="list-section-title">
                ★ Essentiels · Règle des 5C ({done5cCount}/{fiveCItems.length})
              </span>
              <button
                type="button"
                className="fivec-help-btn"
                onClick={() => setShow5cInfo((v) => !v)}
                aria-expanded={show5cInfo}
              >
                {show5cInfo ? 'Fermer' : '? C’est quoi'}
              </button>
            </div>

            {show5cInfo && (
              <div className="fivec-explainer">
                <strong style={{ color: 'var(--text-primary)' }}>
                  La règle des 5C (base du bushcraft) :
                </strong>{' '}
                les 5 objets prioritaires difficiles à fabriquer dans la nature —{' '}
                <strong>Coupant</strong>, <strong>Combustion</strong>, <strong>Couvrant</strong>,{' '}
                <strong>Contenant</strong> (dans Alimentation) et <strong>Cordage</strong>. À
                sécuriser en premier !
              </div>
            )}

            {fiveCItems.map(renderCheckRow)}

            {otherItems.length > 0 && (
              <div className="list-section-head">
                <span className="list-section-title is-muted">{restLabel}</span>
              </div>
            )}
          </>
        )}

        {otherItems.map(renderCheckRow)}
      </div>

      <PrintChecklistModal
        open={printOpen}
        onClose={() => setPrintOpen(false)}
        doc={
          {
            title: meta.title,
            contextLabel: `${season === 'ete' ? '1 nuit estivale' : '1–2 nuits 3 saisons'}${rain ? ' · Pluie' : ''}`,
            summaryLine: `Poids sac coché : ${formatWeight(packSummary.carriedCheckedG)} / ${formatWeight(packSummary.targetMaxG)} conseillé`,
            sections: [
              ...(fiveCItems.length > 0
                ? [
                    {
                      title: 'Les 5C (priorités absolues)',
                      rows: fiveCItems.map((item) => {
                        const { name, note } = getPrepItemDisplay(item, season, rain);
                        const w = getPrepItemWeightG(item, season);
                        const z = item.packZone ? zoneLabelMap[item.packZone] : '';
                        return {
                          id: item.id,
                          name: `${item.onlyRain ? '[Pluie] ' : ''}${name}`,
                          note,
                          meta: [w > 0 ? formatWeight(w) : '', z].filter(Boolean).join(' · '),
                          checked: Boolean(checkedIds[item.id])
                        };
                      })
                    }
                  ]
                : []),
              ...(otherItems.length > 0
                ? [
                    {
                      title: fiveCItems.length > 0 ? restLabel : meta.title,
                      rows: otherItems.map((item) => {
                        const { name, note } = getPrepItemDisplay(item, season, rain);
                        const w = getPrepItemWeightG(item, season);
                        const z = item.packZone ? zoneLabelMap[item.packZone] : '';
                        return {
                          id: item.id,
                          name: `${item.onlyRain ? '[Pluie] ' : ''}${name}`,
                          note,
                          meta: [w > 0 ? formatWeight(w) : '', z].filter(Boolean).join(' · '),
                          checked: Boolean(checkedIds[item.id])
                        };
                      })
                    }
                  ]
                : [])
            ]
          } satisfies PrintableDocument
        }
      />
    </div>
  );
};

interface GuideProps {
  item: ChoiceGuideData;
  catalog: CatalogData | null;
  isOnline: boolean;
  onOpenTerm: (termId: string) => void;
  onOpenLexique: () => void;
  onOpenKnifeGuide?: () => void;
}

/**
 * Vraie page dédiée plein écran « Bien choisir » (jamais un petit popup !)
 */
export const ChoiceGuideView: React.FC<GuideProps> = ({
  item,
  catalog,
  isOnline,
  onOpenTerm,
  onOpenLexique,
  onOpenKnifeGuide
}) => {
  const selectionRef = useRef<HTMLDivElement | null>(null);
  const products = getProductsForItem(catalog, item.id);
  const catalogConfig = catalog?.config ?? DEFAULT_CATALOG_CONFIG;
  const showKnifeGuideLink = Boolean(
    onOpenKnifeGuide && (item.id === 'mat-couteau' || item.id === 'mat-aiguiseur')
  );

  const scrollToSelection = () => {
    selectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="page-scroll">
      <div className="page-header">
        <div className="choice-header-row">
          <span className="badge badge-amber">Guide d’aide au choix</span>
          {products.length > 0 && (
            <button type="button" className="choice-jump-pill" onClick={scrollToSelection}>
              Sélection ({products.length}) <ArrowDown size={14} strokeWidth={2.6} />
            </button>
          )}
        </div>
        <h1 className="page-title">{item.guideTitle}</h1>
        <p className="page-desc">
          <LexText text={item.guideSummary} onOpenTerm={onOpenTerm} />
        </p>
      </div>

      {item.guideSections.map((sec, secIdx) => (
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

          {secIdx === 0 && showKnifeGuideLink && onOpenKnifeGuide && (
            <button type="button" className="knife-guide-cta" onClick={onOpenKnifeGuide}>
              <span className="knife-guide-cta-body">
                <strong>Comprendre les lames et l’affûtage</strong>
                <small>Aciers · pleine soie · émoutures · affûtage</small>
              </span>
              <span className="knife-guide-cta-arrow" aria-hidden="true">›</span>
            </button>
          )}
        </div>
      ))}

      <div className="warn-box" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <AlertTriangle size={18} color="var(--accent-rose)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Erreur classique à éviter :</strong>{' '}
          <LexText text={item.guideMistake} onOpenTerm={onOpenTerm} />
        </div>
      </div>

      <ChoiceProductsSection
        products={products}
        config={catalogConfig}
        isOnline={isOnline}
        sectionRef={selectionRef}
      />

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
