import React from 'react';
import { Backpack, Check, Scale, ShieldCheck } from 'lucide-react';
import {
  computePackSummary,
  formatWeight,
  getPrepItemDisplay,
  getPrepItemWeightG,
  PACK_ZONES_META
} from '../data/preparation';
import { PrepSeason } from '../types';

interface Props {
  season: PrepSeason;
  rain: boolean;
  checkedIds: Record<string, boolean>;
  onToggleItem: (id: string) => void;
}

const PackCutawaySvg: React.FC = () => (
  <svg
    viewBox="0 0 360 190"
    style={{
      width: '100%',
      height: 'auto',
      display: 'block',
      background: 'var(--illus-bg)',
      borderRadius: 12,
      border: '1px solid var(--border-subtle)'
    }}
  >
    <rect width="360" height="190" fill="var(--illus-bg)" />
    <path d="M10 18 L10 8 L20 8 M350 18 L350 8 L340 8" fill="none" stroke="var(--illus-ink-soft)" strokeWidth="1.2" opacity="0.55" />

    {/* Silhouette dos du marcheur + bretelle/ceinture à gauche */}
    <path d="M72 28 C64 56 64 110 70 156" fill="none" stroke="var(--illus-ink-soft)" strokeWidth="2.5" strokeDasharray="4 3" />
    <text x="54" y="96" textAnchor="middle" fill="var(--illus-ink-soft)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" transform="rotate(-90 54 96)">DOS DU MARCHEUR</text>

    {/* Ceinture ventrale portante (60-70% du poids sur les hanches) */}
    <rect x="64" y="138" width="42" height="15" rx="6" fill="var(--illus-rope)" stroke="var(--illus-ink)" strokeWidth="1.5" />
    <text x="16" y="150" fill="var(--illus-rope)" fontSize="7.6" fontWeight="800" fontFamily="var(--font-mono)">HANCHES</text>
    <text x="16" y="160" fill="var(--illus-ink-soft)" fontSize="7.2" fontFamily="var(--font-mono)">65% poids</text>

    {/* Corps du sac à dos en coupe (4 zones nettes) */}
    {/* 1. Haut / Rabat */}
    <path d="M90 24 Q138 14 186 28 L186 52 L90 52 Z" fill="var(--illus-rope-2)" fillOpacity="0.24" stroke="var(--illus-ink)" strokeWidth="1.7" strokeLinejoin="round" />
    <text x="138" y="41" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.4" fontWeight="800" fontFamily="var(--font-mono)">1. HAUT / ACCÈS</text>

    {/* 2. Contre le dos (Lourd & dense) */}
    <rect x="90" y="52" width="48" height="82" fill="var(--illus-rope)" fillOpacity="0.32" stroke="var(--illus-ink)" strokeWidth="1.7" />
    <text x="114" y="88" textAnchor="middle" fill="var(--illus-ink)" fontSize="8" fontWeight="800" fontFamily="var(--font-mono)">LOURD</text>
    <text x="114" y="100" textAnchor="middle" fill="var(--illus-ink-soft)" fontSize="7.2" fontFamily="var(--font-mono)">Eau/Popote</text>

    {/* 3. Avant / Milieu (Moyen) */}
    <rect x="138" y="52" width="48" height="82" fill="var(--illus-fabric)" fillOpacity="0.36" stroke="var(--illus-ink)" strokeWidth="1.7" />
    <text x="162" y="88" textAnchor="middle" fill="var(--illus-ink)" fontSize="8" fontWeight="800" fontFamily="var(--font-mono)">MOYEN</text>
    <text x="162" y="100" textAnchor="middle" fill="var(--illus-ink-soft)" fontSize="7.2" fontFamily="var(--font-mono)">Tarp/Tapis</text>

    {/* 4. Fond du sac (Léger & volumineux) */}
    <path d="M90 134 L186 134 L182 166 Q138 174 94 166 Z" fill="var(--illus-wood)" fillOpacity="0.34" stroke="var(--illus-ink)" strokeWidth="1.7" strokeLinejoin="round" />
    <text x="138" y="154" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.3" fontWeight="800" fontFamily="var(--font-mono)">4. FOND : DUVET</text>

    {/* Légende claire à droite */}
    <g fontFamily="var(--font-sans)" fontSize="9.2">
      <circle cx="212" cy="36" r="5" fill="var(--illus-rope-2)" fillOpacity="0.55" stroke="var(--illus-ink)" strokeWidth="1.2" />
      <text x="223" y="39" fill="var(--illus-ink)" fontWeight="700">Pluie, frontale, secours, couteau</text>

      <circle cx="212" cy="76" r="5" fill="var(--illus-rope)" fillOpacity="0.6" stroke="var(--illus-ink)" strokeWidth="1.2" />
      <text x="223" y="79" fill="var(--illus-ink)" fontWeight="700">Eau, nourriture, popote (collé dos)</text>

      <circle cx="212" cy="112" r="5" fill="var(--illus-fabric)" fillOpacity="0.65" stroke="var(--illus-ink)" strokeWidth="1.2" />
      <text x="223" y="115" fill="var(--illus-ink)" fontWeight="700">Tarp, tapis, polaire (avant)</text>

      <circle cx="212" cy="150" r="5" fill="var(--illus-wood)" fillOpacity="0.65" stroke="var(--illus-ink)" strokeWidth="1.2" />
      <text x="223" y="153" fill="var(--illus-ink)" fontWeight="700">Duvet + tenue nuit (sac étanche)</text>
    </g>
  </svg>
);

export const PackGuideView: React.FC<Props> = ({
  season,
  rain,
  checkedIds,
  onToggleItem
}) => {
  const summary = computePackSummary(season, rain, checkedIds);
  const pct = Math.min(100, Math.round((summary.carriedCheckedG / summary.targetMaxG) * 100));
  const statusColor =
    summary.carriedCheckedG > summary.targetMaxG
      ? 'var(--accent-rose)'
      : summary.carriedCheckedG > summary.targetMaxG * 0.85
        ? 'var(--accent-amber)'
        : 'var(--accent-emerald)';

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
          Calcule la masse de ton sac en direct selon tes cases cochées et range chaque objet au bon endroit.
        </p>
      </div>

      {/* Jauge de poids en direct */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
          <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Scale size={17} color={statusColor} />
            Poids coché dans le sac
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

      {/* Coupe technique du sac */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Backpack size={17} color="var(--accent-amber)" />
          Où ranger chaque objet (équilibre du dos)
        </strong>
        <PackCutawaySvg />
      </div>

      {/* Répartition interactive de tes items par zone */}
      {PACK_ZONES_META.map((zone) => {
        const items = summary.byZone[zone.id];
        if (items.length === 0) return null;
        const zoneWeight = items.reduce(
          (acc, it) => acc + (checkedIds[it.id] ? getPrepItemWeightG(it, season) : 0),
          0
        );
        return (
          <div key={zone.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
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
