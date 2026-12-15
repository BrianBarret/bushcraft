import React, { useState } from 'react';
import { ArrowDown, Backpack, Check, Scale, ShieldCheck, Shirt } from 'lucide-react';
import {
  computePackSummary,
  formatWeight,
  getPrepItemDisplay,
  getPrepItemWeightG,
  PACK_ZONES_META
} from '../data/preparation';
import { PackZone, PrepSeason } from '../types';

interface Props {
  season: PrepSeason;
  rain: boolean;
  checkedIds: Record<string, boolean>;
  onToggleItem: (id: string) => void;
}

type PinColorKey = 'z1' | 'z2' | 'z3' | 'z4' | 'zh';

interface PackPin {
  key: string;
  badge: string;
  colorKey: PinColorKey;
  zoneId?: PackZone;
  title: string;
  summary: string;
  px: number;
  py: number;
  /** Points intermédiaires éventuels (polyline coudée pour ne jamais traverser une autre zone) */
  elbow?: [number, number][];
  tx: number;
  ty: number;
  /** Zone translucide colorée sur le compartiment correspondant du dessin */
  box?: { x: number; y: number; w: number; h: number };
}

const ZONE_COLOR_MAP: Record<PackZone, { badge: string; colorKey: PinColorKey | 'porte' }> = {
  haut: { badge: '1', colorKey: 'z1' },
  dos: { badge: '2', colorKey: 'z2' },
  milieu: { badge: '3', colorKey: 'z3' },
  fond: { badge: '4', colorKey: 'z4' },
  porte: { badge: 'P', colorKey: 'porte' }
};

const PACK_PINS: PackPin[] = [
  {
    key: 'haut',
    badge: '1',
    colorKey: 'z1',
    zoneId: 'haut',
    title: 'Haut / Rabat (Accès rapide)',
    summary: 'Frontale, pluie, secours, couteau, batterie et boussole à portée de main.',
    px: 84,
    py: 21,
    tx: 60.5,
    ty: 25,
    box: { x: 53.5, y: 19, w: 11.8, h: 12 }
  },
  {
    key: 'dos',
    badge: '2',
    colorKey: 'z2',
    zoneId: 'dos',
    title: 'Contre le dos (Lourd & dense)',
    summary: 'Eau, popote, réchaud et nourriture : collés à la colonne pour ne pas tirer en arrière.',
    px: 84,
    py: 35,
    elbow: [
      [68.5, 32],
      [57.4, 32]
    ],
    tx: 57.4,
    ty: 44,
    box: { x: 53.6, y: 32, w: 7.4, h: 28 }
  },
  {
    key: 'milieu',
    badge: '3',
    colorKey: 'z3',
    zoneId: 'milieu',
    title: 'Avant / Milieu (Poids moyen)',
    summary: 'Tarp/tente, matelas isolant et polaire : faciles à sortir dès l’arrivée au bivouac.',
    px: 84,
    py: 52,
    tx: 64.3,
    ty: 48,
    box: { x: 61.5, y: 32.5, w: 5.7, h: 27 }
  },
  {
    key: 'fond',
    badge: '4',
    colorKey: 'z4',
    zoneId: 'fond',
    title: 'Fond du sac (Léger & volumineux)',
    summary: 'Sac de couchage, dry-bags et tenue de nuit : sortis uniquement au camp le soir.',
    px: 84,
    py: 70,
    tx: 60.2,
    ty: 67.5,
    box: { x: 54, y: 61, w: 12, h: 13.5 }
  },
  {
    key: 'hanches',
    badge: 'H',
    colorKey: 'zh',
    title: 'Ceinture ventrale — 65 % du poids',
    summary: 'Serrée sur les os des hanches (pas la taille) pour soulager tes épaules et ton dos.',
    px: 18,
    py: 70.5,
    tx: 41.5,
    ty: 70.5
  }
];

function getZoneVars(colorKey: PinColorKey | 'porte') {
  if (colorKey === 'porte') {
    return {
      color: 'var(--text-secondary)',
      soft: 'var(--bg-elevated)',
      border: 'var(--border-strong)'
    };
  }
  return {
    color: `var(--pack-${colorKey})`,
    soft: `var(--pack-${colorKey}-soft)`,
    border: `var(--pack-${colorKey}-border)`
  };
}

export const PackGuideView: React.FC<Props> = ({
  season,
  rain,
  checkedIds,
  onToggleItem
}) => {
  const [activePinKey, setActivePinKey] = useState<string>('dos');
  const baseUrl = import.meta.env.BASE_URL || '/';
  const summary = computePackSummary(season, rain, checkedIds);
  const pct = Math.min(100, Math.round((summary.carriedCheckedG / summary.targetMaxG) * 100));
  const statusColor =
    summary.carriedCheckedG > summary.targetMaxG
      ? 'var(--accent-rose)'
      : summary.carriedCheckedG > summary.targetMaxG * 0.85
        ? 'var(--accent-amber)'
        : 'var(--accent-emerald)';

  const activePin = PACK_PINS.find((p) => p.key === activePinKey) ?? PACK_PINS[1];
  const activeVars = getZoneVars(activePin.colorKey);

  const zoneWeights: Record<PackZone, number> = {
    haut: 0,
    dos: 0,
    milieu: 0,
    fond: 0,
    porte: 0
  };
  PACK_ZONES_META.forEach((z) => {
    zoneWeights[z.id] = summary.byZone[z.id].reduce(
      (acc, it) => acc + (checkedIds[it.id] ? getPrepItemWeightG(it, season) : 0),
      0
    );
  });

  const scrollToZone = (zoneId: PackZone) => {
    const targetEl = document.getElementById(`pack-zone-${zoneId}`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPin = (pin: PackPin, shouldScroll = true) => {
    setActivePinKey(pin.key);
    if (shouldScroll && pin.zoneId) {
      scrollToZone(pin.zoneId);
    }
  };

  return (
    <div className="page-scroll">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <h1 className="page-title">Sac : Poids &amp; Répartition</h1>
          <span className="badge badge-amber">
            {season === 'ete' ? '☀️ 30–40 L conseillé' : '🍂 45–55 L conseillé'}
          </span>
        </div>
        <p className="page-desc">
          Chaque numéro correspond à sa couleur et à sa liste ci-dessous. Touche un repère pour aller directement à la bonne zone.
        </p>
      </div>

      {/* Jauge de poids en direct */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
          <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Scale size={17} color={statusColor} />
            Poids du sac
          </strong>
          <span className="mono" style={{ fontSize: '1.15rem', fontWeight: 800, color: statusColor }}>
            {formatWeight(summary.carriedCheckedG)}
          </span>
        </div>

        <div style={{ height: 10, borderRadius: 99, background: 'var(--bg-elevated)', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${pct}%`,
              background: statusColor,
              borderRadius: 99,
              transition: 'width 0.2s ease'
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-secondary)', flexWrap: 'wrap', gap: 6 }}>
          <span>
            Si tout coché : <strong className="mono">{formatWeight(summary.carriedTotalG)}</strong> (eau incluse)
          </span>
          <span>
            Plafond conseillé : <strong className="mono">{formatWeight(summary.targetMaxG)}</strong>
          </span>
        </div>

        {summary.wornCheckedG > 0 && (
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            + Porté sur soi (hors sac) : <strong className="mono">{formatWeight(summary.wornCheckedG)}</strong>
          </div>
        )}
      </div>

      {/* Gravure technique du sac porté en coupe + repères colorés sans croisement */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Backpack size={17} color="var(--accent-amber)" />
            Plan du sac porté (4 zones)
          </strong>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Touche 1–4 ou H
          </span>
        </div>

        <div className="sketch-plate">
          <div className="sketch-stage">
            <img
              src={`${baseUrl}illustrations/pack-cutaway.jpg`}
              alt="Plan en coupe d’un sac à dos porté avec les 4 zones de répartition colorées et la ceinture ventrale"
            />
            <svg className="callout-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {/* Voiles colorés translucides sur les 4 compartiments */}
              {PACK_PINS.map((pin) => {
                if (!pin.box) return null;
                const isActive = pin.key === activePin.key;
                const v = getZoneVars(pin.colorKey);
                return (
                  <rect
                    key={`box-${pin.key}`}
                    x={pin.box.x}
                    y={pin.box.y}
                    width={pin.box.w}
                    height={pin.box.h}
                    rx={1.8}
                    fill={v.color}
                    fillOpacity={isActive ? 0.28 : 0.13}
                    stroke={v.color}
                    strokeWidth={isActive ? 1.8 : 0.9}
                    strokeOpacity={isActive ? 0.95 : 0.45}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}

              {/* Traits de pointage colorés sans croisement */}
              {PACK_PINS.map((pin) => {
                const isActive = pin.key === activePin.key;
                const v = getZoneVars(pin.colorKey);
                const pts = [
                  [pin.px, pin.py],
                  ...(pin.elbow ?? []),
                  [pin.tx, pin.ty]
                ]
                  .map(([x, y]) => `${x},${y}`)
                  .join(' ');
                return (
                  <g key={`line-${pin.key}`}>
                    <polyline
                      points={pts}
                      fill="none"
                      stroke={v.color}
                      strokeWidth={isActive ? 2.4 : 1.5}
                      strokeDasharray={isActive ? undefined : '2.6 2'}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      opacity={isActive ? 1 : 0.85}
                    />
                    <circle
                      cx={pin.tx}
                      cy={pin.ty}
                      r={isActive ? '1.6' : '1.15'}
                      fill={v.color}
                    />
                  </g>
                );
              })}
            </svg>

            {PACK_PINS.map((pin) => {
              const isActive = pin.key === activePin.key;
              const v = getZoneVars(pin.colorKey);
              return (
                <button
                  key={pin.key}
                  type="button"
                  className={`callout-pin pack-color-pin ${isActive ? 'active' : ''}`}
                  style={{
                    left: `${pin.px}%`,
                    top: `${pin.py}%`,
                    borderColor: v.color,
                    background: isActive ? v.color : 'var(--bg-surface)',
                    color: isActive ? 'var(--pack-pin-ink)' : v.color,
                    boxShadow: isActive ? `0 0 0 3px ${v.soft}` : undefined
                  }}
                  onClick={() => handleSelectPin(pin, false)}
                  aria-label={pin.title}
                  title={pin.title}
                >
                  {pin.badge}
                </button>
              );
            })}
          </div>
        </div>

        {/* Encart explicatif coloré du repère sélectionné + saut direct vers sa liste */}
        <div
          className="pack-active-callout"
          style={{
            background: activeVars.soft,
            borderColor: activeVars.border
          }}
        >
          <span
            className="pack-zone-badge"
            style={{ background: activeVars.color, color: 'var(--pack-pin-ink)' }}
          >
            {activePin.badge}
          </span>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {activePin.title}
              {activePin.zoneId && (
                <span className="mono" style={{ marginLeft: 7, fontSize: '0.74rem', color: activeVars.color }}>
                  ({formatWeight(zoneWeights[activePin.zoneId])})
                </span>
              )}
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.38, marginTop: 2 }}>
              {activePin.summary}
            </div>
            {activePin.zoneId && (
              <button
                type="button"
                className="pack-jump-link"
                style={{ color: activeVars.color }}
                onClick={() => scrollToZone(activePin.zoneId!)}
              >
                Aller à la liste {activePin.badge} <ArrowDown size={12} />
              </button>
            )}
          </div>
        </div>

        {/* Légende rapide interactive 2x2 des 4 compartiments (clique = sélection + scroll vers la bonne liste) */}
        <div className="knot-shortcuts">
          {PACK_PINS.filter((p) => p.zoneId).map((pin) => {
            const isActive = pin.key === activePin.key;
            const zoneMeta = PACK_ZONES_META.find((z) => z.id === pin.zoneId);
            const v = getZoneVars(pin.colorKey);
            return (
              <button
                key={pin.key}
                type="button"
                className={`knot-btn pack-legend-btn ${isActive ? 'active' : ''}`}
                style={{
                  background: isActive ? v.soft : 'var(--bg-surface)',
                  borderColor: isActive ? v.color : v.border
                }}
                onClick={() => handleSelectPin(pin, true)}
              >
                <span
                  className="pack-zone-badge is-sm"
                  style={{ background: v.color, color: 'var(--pack-pin-ink)' }}
                >
                  {pin.badge}
                </span>
                <span style={{ minWidth: 0, flex: 1 }}>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {zoneMeta?.shortLabel ?? pin.title}
                  </span>
                  <span className="mono" style={{ display: 'block', fontSize: '0.7rem', color: v.color, fontWeight: 700 }}>
                    {pin.zoneId ? formatWeight(zoneWeights[pin.zoneId]) : ''}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Répartition interactive de tes items par zone (numéro + couleur de fond identiques au schéma !) */}
      {PACK_ZONES_META.map((zone) => {
        const items = summary.byZone[zone.id];
        if (items.length === 0) return null;
        const zoneWeight = zoneWeights[zone.id];
        const isHighlighted = activePin.zoneId === zone.id;
        const meta = ZONE_COLOR_MAP[zone.id];
        const v = getZoneVars(meta.colorKey);
        const isPorte = zone.id === 'porte';

        return (
          <div
            key={zone.id}
            id={`pack-zone-${zone.id}`}
            className={`card pack-zone-card ${isHighlighted ? 'is-highlighted' : ''}`}
            style={{
              background: v.soft,
              borderColor: isHighlighted ? v.color : v.border,
              borderLeftColor: v.color,
              boxShadow: isHighlighted ? `0 0 0 2px ${v.soft}, var(--shadow-card)` : undefined
            }}
            onClick={() => {
              if (!isPorte) setActivePinKey(zone.id);
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                <span
                  className="pack-zone-badge"
                  style={
                    isPorte
                      ? { background: 'var(--bg-surface)', color: 'var(--text-secondary)', border: '1px solid var(--border-strong)' }
                      : { background: v.color, color: 'var(--pack-pin-ink)' }
                  }
                >
                  {isPorte ? <Shirt size={13} /> : meta.badge}
                </span>
                <strong style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>{zone.title}</strong>
              </div>
              <span
                className="pack-zone-weight mono"
                style={{
                  color: v.color,
                  borderColor: v.border,
                  background: 'var(--bg-surface)'
                }}
              >
                {formatWeight(zoneWeight)}
              </span>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              {zone.rule}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 2 }}>
              {items.map((item) => {
                const isDone = Boolean(checkedIds[item.id]);
                const { name } = getPrepItemDisplay(item, season, rain);
                const w = getPrepItemWeightG(item, season);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isPorte) setActivePinKey(zone.id);
                      onToggleItem(item.id);
                    }}
                    className={`pack-item-row ${isDone ? 'is-done' : ''}`}
                    style={{
                      borderColor: isDone ? v.color : 'var(--border-subtle)'
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
                      <span
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 5,
                          border: `1.5px solid ${isDone ? v.color : 'var(--border-strong)'}`,
                          background: isDone ? v.color : 'transparent',
                          color: 'var(--pack-pin-ink)',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0
                        }}
                      >
                        {isDone && <Check size={12} strokeWidth={3} />}
                      </span>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {name}
                      </span>
                    </span>
                    <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                      ~{formatWeight(w)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Caractéristiques & Capacité conseillées */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <strong style={{ fontSize: '0.94rem', display: 'flex', alignItems: 'center', gap: 6 }}>
          <ShieldCheck size={17} color="var(--accent-amber)" />
          Capacité &amp; caractéristiques du bon sac
        </strong>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5, display: 'flex', flexDirection: 'column', gap: 5 }}>
          <li>
            <strong>Capacité :</strong> 30–40 L en été (1 nuit), 45–55 L en 3 saisons (1–2 nuits). Plus grand = on remplit inutilement.
          </li>
          <li>
            <strong>Poids à vide :</strong> vise 1,0 à 1,6 kg max (évite les sacs « tactiques » très épais de 2,5–3 kg vides).
          </li>
          <li>
            <strong>Ceinture ventrale portante :</strong> large et rembourrée, elle reporte 60–70 % du poids sur les hanches.
          </li>
          <li>
            <strong>Indispensables pratiques :</strong> dos ventilé + rappels de charge, sangles de compression, poches latérales pour gourdes et doublure étanche interne.
          </li>
        </ul>
      </div>
    </div>
  );
};
