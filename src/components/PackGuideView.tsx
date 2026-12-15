import React, { useState } from 'react';
import { Backpack, Check, Scale, ShieldCheck } from 'lucide-react';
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

interface PackPin {
  key: string;
  badge: string;
  zoneId?: PackZone;
  title: string;
  summary: string;
  px: number;
  py: number;
  tx: number;
  ty: number;
}

const PACK_PINS: PackPin[] = [
  {
    key: 'haut',
    badge: '1',
    zoneId: 'haut',
    title: 'Haut / Rabat (Accès rapide)',
    summary: 'Frontale, veste pluie, trousse secours, couteau et encas à portée de main.',
    px: 84,
    py: 17,
    tx: 60.5,
    ty: 24.5
  },
  {
    key: 'dos',
    badge: '2',
    zoneId: 'dos',
    title: 'Contre le dos (Lourd & dense)',
    summary: 'Eau, popote, réchaud et nourriture : collés à la colonne pour ne pas tirer en arrière.',
    px: 84,
    py: 36,
    tx: 57.5,
    ty: 41
  },
  {
    key: 'milieu',
    badge: '3',
    zoneId: 'milieu',
    title: 'Avant / Milieu (Poids moyen)',
    summary: 'Tarp/tente, matelas roulé et polaire : faciles à sortir dès l’arrivée au bivouac.',
    px: 84,
    py: 53,
    tx: 64.5,
    ty: 51
  },
  {
    key: 'fond',
    badge: '4',
    zoneId: 'fond',
    title: 'Fond du sac (Léger & volumineux)',
    summary: 'Sac de couchage et tenue de nuit en sac étanche, sortis uniquement le soir.',
    px: 84,
    py: 72,
    tx: 60,
    ty: 67.5
  },
  {
    key: 'hanches',
    badge: 'H',
    title: 'Ceinture ventrale — 65 % du poids',
    summary: 'Serrée sur les os des hanches (pas la taille) pour soulager tes épaules et ton dos.',
    px: 18,
    py: 70,
    tx: 41,
    ty: 70
  }
];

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

  const handleSelectPin = (pin: PackPin) => {
    setActivePinKey(pin.key);
    if (pin.zoneId) {
      const targetEl = document.getElementById(`pack-zone-${pin.zoneId}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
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
          Calcule le poids de ton sac en direct selon tes cases cochées et range chaque objet au bon endroit.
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
            + Vêtements portés sur soi (hors sac) : <strong className="mono">{formatWeight(summary.wornCheckedG)}</strong>
          </div>
        )}
      </div>

      {/* Gravure technique du sac porté en coupe + repères interactifs */}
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
              alt="Plan en coupe d’un sac à dos porté avec les 4 zones de répartition et la ceinture ventrale"
            />
            <svg className="callout-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {PACK_PINS.map((pin) => {
                const isActive = pin.key === activePin.key;
                return (
                  <g key={pin.key}>
                    <line
                      x1={pin.px}
                      y1={pin.py}
                      x2={pin.tx}
                      y2={pin.ty}
                      stroke="var(--accent-amber)"
                      strokeWidth={isActive ? 2.2 : 1.35}
                      strokeDasharray="2.5 2"
                      vectorEffect="non-scaling-stroke"
                      opacity={isActive ? 1 : 0.78}
                    />
                    <circle
                      cx={pin.tx}
                      cy={pin.ty}
                      r={isActive ? '1.4' : '1.1'}
                      fill="var(--accent-amber)"
                    />
                  </g>
                );
              })}
            </svg>

            {PACK_PINS.map((pin) => (
              <button
                key={pin.key}
                type="button"
                className={`callout-pin ${pin.key === activePin.key ? 'active' : ''}`}
                style={{ left: `${pin.px}%`, top: `${pin.py}%` }}
                onClick={() => handleSelectPin(pin)}
                aria-label={pin.title}
                title={pin.title}
              >
                {pin.badge}
              </button>
            ))}
          </div>
        </div>

        {/* Encart explicatif du repère sélectionné */}
        <div
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-strong)',
            borderRadius: 11,
            padding: '8px 11px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 9
          }}
        >
          <span className="knot-num" style={{ flexShrink: 0, marginTop: 1 }}>
            {activePin.badge}
          </span>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {activePin.title}
              {activePin.zoneId && (
                <span className="mono" style={{ marginLeft: 7, fontSize: '0.74rem', color: 'var(--accent-emerald)' }}>
                  ({formatWeight(zoneWeights[activePin.zoneId])})
                </span>
              )}
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.38, marginTop: 2 }}>
              {activePin.summary}
            </div>
          </div>
        </div>

        {/* Légende rapide interactive 2x2 des 4 compartiments */}
        <div className="knot-shortcuts">
          {PACK_PINS.filter((p) => p.zoneId).map((pin) => {
            const isActive = pin.key === activePin.key;
            const zoneMeta = PACK_ZONES_META.find((z) => z.id === pin.zoneId);
            return (
              <button
                key={pin.key}
                type="button"
                className={`knot-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleSelectPin(pin)}
              >
                <span className="knot-num" style={{ flexShrink: 0 }}>
                  {pin.badge}
                </span>
                <span style={{ minWidth: 0, flex: 1 }}>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {zoneMeta?.shortLabel ?? pin.title}
                  </span>
                  <span className="mono" style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {pin.zoneId ? formatWeight(zoneWeights[pin.zoneId]) : ''}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Répartition interactive de tes items par zone */}
      {PACK_ZONES_META.map((zone) => {
        const items = summary.byZone[zone.id];
        if (items.length === 0) return null;
        const zoneWeight = zoneWeights[zone.id];
        const isHighlighted = activePin.zoneId === zone.id;
        return (
          <div
            key={zone.id}
            id={`pack-zone-${zone.id}`}
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              borderColor: isHighlighted ? 'var(--accent-amber)' : undefined
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <strong style={{ fontSize: '0.92rem' }}>{zone.title}</strong>
              <span className="badge badge-emerald mono">{formatWeight(zoneWeight)}</span>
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
                    onClick={() => onToggleItem(item.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '7px 10px',
                      borderRadius: 10,
                      border: isDone ? '1px solid var(--accent-emerald)' : '1px solid var(--border-subtle)',
                      background: isDone ? 'var(--accent-emerald-soft)' : 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
                      <span
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 5,
                          border: '1.5px solid var(--border-strong)',
                          background: isDone ? 'var(--accent-emerald)' : 'transparent',
                          color: 'var(--accent-ink)',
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
