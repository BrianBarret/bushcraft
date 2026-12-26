import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Cloud,
  Compass,
  RotateCcw,
  Tent
} from 'lucide-react';
import {
  CLOUD_CARDS,
  CloudCardItem,
  FIELD_BAROMETER_TIPS,
  FieldCraftTab,
  ORIENTATION_METHODS,
  OrientationMethod,
  SPOT_CHECK_ITEMS
} from '../data/fieldCraft';

const SPOT_STORAGE_KEY = 'sylva_spot_checks_v1';

interface Props {
  tabRequest?: { tab: FieldCraftTab; seq: number } | null;
  onConsumeTabRequest?: () => void;
}

const OrientationDiagram: React.FC<{ id: OrientationMethod['id'] }> = ({ id }) => {
  if (id === 'watch') {
    return (
      <svg className="fc-svg" viewBox="0 0 320 144" role="img" aria-label="Schéma méthode montre et soleil : petite aiguille pointée exactement vers le soleil, bissectrice exacte à mi-chemin de 12 heures indiquant le Sud">
        <rect x="0" y="0" width="320" height="144" rx="10" fill="var(--illus-bg)" />

        {/* Soleil exactement aligné sur l'axe horizontal de la petite aiguille (y = 82) */}
        <circle cx="48" cy="82" r="13" fill="var(--illus-flame-core)" stroke="var(--illus-flame)" strokeWidth="2.2" />
        <g stroke="var(--illus-flame)" strokeWidth="2" strokeLinecap="round">
          <line x1="48" y1="60" x2="48" y2="65" />
          <line x1="48" y1="99" x2="48" y2="104" />
          <line x1="26" y1="82" x2="31" y2="82" />
          <line x1="65" y1="82" x2="70" y2="82" />
          <line x1="33" y1="67" x2="37" y2="71" />
          <line x1="59" y1="93" x2="63" y2="97" />
          <line x1="63" y1="67" x2="59" y2="71" />
          <line x1="37" y1="93" x2="33" y2="97" />
        </g>
        <text x="48" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--illus-ink-soft)">Soleil</text>

        {/* Axe de visée colinéaire entre le soleil et la petite aiguille (y = 82 exact) */}
        <line x1="74" y1="82" x2="146" y2="82" stroke="var(--illus-flame)" strokeWidth="1.9" strokeDasharray="4 3" />
        <text x="109" y="96" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--illus-flame)">Visée directe</text>

        {/* Cadran montre centré en (190, 82), R = 42 */}
        <circle cx="190" cy="82" r="42" fill="var(--illus-badge-bg)" stroke="var(--illus-ink)" strokeWidth="2.4" />
        <text x="190" y="53" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--illus-ink)">12</text>
        <text x="222" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--illus-ink-soft)">3</text>
        <text x="190" y="119" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--illus-ink-soft)">6</text>
        <text x="156" y="85.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--illus-ink-soft)">9</text>

        {/* Axe 12h vertical exact (angle -90°) */}
        <line x1="190" y1="82" x2="190" y2="57" stroke="var(--illus-ink-soft)" strokeWidth="1.8" strokeDasharray="3 3" />

        {/* Arc d'angle 90° (entre 9h et 12h) + deux marques d'égalité prouvant la bissectrice exacte (45° / 45°) */}
        <path d="M168 82 A22 22 0 0 1 190 60" fill="none" stroke="var(--illus-rope)" strokeWidth="1.8" opacity="0.85" />
        <line x1="172.4" y1="74.7" x2="166.9" y2="72.4" stroke="var(--illus-rope)" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="182.7" y1="64.4" x2="180.4" y2="58.9" stroke="var(--illus-rope)" strokeWidth="1.8" strokeLinecap="round" />

        {/* Petite aiguille (heures, ex. 9h solaire) pointée EXACTEMENT vers le soleil (angle -180°) */}
        <line x1="190" y1="82" x2="168" y2="82" stroke="var(--illus-ink)" strokeWidth="4" strokeLinecap="round" />
        <polygon points="163,82 170,78 170,86" fill="var(--illus-ink)" />

        {/* Flèche SUD : bissectrice EXACTE à 45° (-135°) entre la petite aiguille (-180°) et 12h (-90°) */}
        <line x1="190" y1="82" x2="144" y2="36" stroke="var(--illus-rope)" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="139,31 147.7,33.7 141.7,39.7" fill="var(--illus-rope)" />
        <text x="132" y="23" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--illus-rope)">SUD</text>

        {/* Pivot central */}
        <circle cx="190" cy="82" r="3.6" fill="var(--illus-ink)" />

        {/* Légende droite sans chevauchement */}
        <text x="242" y="48" fontSize="10" fontWeight="800" fill="var(--illus-rope)">Bissectrice</text>
        <text x="242" y="61" fontSize="9.2" fill="var(--illus-ink-soft)">Moitié exacte</text>
        <text x="242" y="73" fontSize="9.2" fill="var(--illus-ink-soft)">aiguille ↔ 12h</text>
        <text x="242" y="96" fontSize="9.5" fontWeight="700" fill="var(--illus-ink)">Heure solaire :</text>
        <text x="242" y="109" fontSize="9.2" fill="var(--illus-ink-soft)">Été −2h · Hiv. −1h</text>
      </svg>
    );
  }

  if (id === 'stick') {
    return (
      <svg className="fc-svg" viewBox="0 0 320 130" role="img" aria-label="Schéma méthode du bâton d’ombre">
        <rect x="0" y="0" width="320" height="130" rx="10" fill="var(--illus-bg)" />
        {/* Sol */}
        <ellipse cx="160" cy="94" rx="134" ry="24" fill="var(--illus-ground)" opacity="0.72" />
        {/* Soleil */}
        <circle cx="54" cy="28" r="10" fill="var(--illus-flame-core)" stroke="var(--illus-flame)" strokeWidth="2" />
        {/* Bâton vertical */}
        <line x1="115" y1="98" x2="115" y2="30" stroke="var(--illus-wood-shade)" strokeWidth="5" strokeLinecap="round" />
        <line x1="115" y1="98" x2="115" y2="32" stroke="var(--illus-wood)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Ombre 1 (t0) */}
        <line x1="115" y1="98" x2="178" y2="92" stroke="var(--illus-ink-soft)" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        {/* Ombre 2 (t + 20 min) */}
        <line x1="115" y1="98" x2="232" y2="104" stroke="var(--illus-ink)" strokeWidth="3.2" strokeLinecap="round" opacity="0.75" />

        {/* Cailloux O et E */}
        <circle cx="178" cy="92" r="6" fill="var(--illus-rope)" stroke="var(--illus-badge-bg)" strokeWidth="1.5" />
        <text x="178" y="81" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--illus-rope)">1 · Ouest</text>

        <circle cx="232" cy="104" r="6" fill="var(--illus-rope-2)" stroke="var(--illus-badge-bg)" strokeWidth="1.5" />
        <text x="256" y="107" fontSize="10.5" fontWeight="800" fill="var(--illus-rope-2)">2 · Est</text>

        {/* Axe O -> E */}
        <line x1="178" y1="92" x2="232" y2="104" stroke="var(--illus-ink)" strokeWidth="2" strokeDasharray="4 3" />

        {/* Flèche NORD perpendiculaire */}
        <line x1="205" y1="98" x2="218" y2="34" stroke="var(--illus-rope)" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="220,25 212,37 223,39" fill="var(--illus-rope)" />
        <text x="228" y="34" fontSize="11.5" fontWeight="800" fill="var(--illus-rope)">NORD</text>
        <text x="228" y="48" fontSize="9.5" fill="var(--illus-ink-soft)">Perpendiculaire</text>
        <text x="228" y="60" fontSize="9.5" fill="var(--illus-ink-soft)">(15–20 min)</text>
      </svg>
    );
  }

  if (id === 'polaris') {
    return (
      <svg className="fc-svg" viewBox="0 0 320 130" role="img" aria-label="Schéma Grande Ourse vers Étoile Polaire">
        <rect x="0" y="0" width="320" height="130" rx="10" fill="var(--illus-bg)" />
        {/* Grande Ourse (casserole) */}
        <polyline
          points="32,95 62,88 86,86 105,94 114,114 148,108 144,86 105,94"
          fill="none"
          stroke="var(--illus-ink-soft)"
          strokeWidth="1.6"
          opacity="0.7"
        />
        {[
          [32, 95],
          [62, 88],
          [86, 86],
          [105, 94],
          [114, 114],
          [148, 108],
          [144, 86]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={idx >= 5 ? 3.8 : 2.8} fill="var(--illus-ink)" />
        ))}
        <text x="84" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--illus-ink-soft)">Grande Ourse</text>

        {/* Prolongement 5x vers Polaris */}
        <line x1="148" y1="108" x2="144" y2="86" stroke="var(--illus-rope)" strokeWidth="2.4" />
        <line x1="144" y1="86" x2="132" y2="28" stroke="var(--illus-rope)" strokeWidth="2" strokeDasharray="4 4" />
        <text x="150" y="61" fontSize="10" fontWeight="800" fill="var(--illus-rope)">× 5</text>

        {/* Étoile Polaire */}
        <circle cx="131" cy="24" r="6" fill="var(--illus-flame-core)" stroke="var(--illus-rope)" strokeWidth="2" />
        <text x="144" y="22" fontSize="11" fontWeight="800" fill="var(--illus-rope)">★ POLARIS (NORD)</text>

        {/* Cassiopée en W en face */}
        <polyline
          points="232,26 248,42 266,30 282,46 298,32"
          fill="none"
          stroke="var(--illus-rope-2)"
          strokeWidth="1.6"
          opacity="0.8"
        />
        {[
          [232, 26],
          [248, 42],
          [266, 30],
          [282, 46],
          [298, 32]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.7" fill="var(--illus-rope-2)" />
        ))}
        <text x="266" y="62" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--illus-rope-2)">Cassiopée (W)</text>
        <text x="266" y="75" textAnchor="middle" fontSize="8.8" fill="var(--illus-ink-soft)">Toujours en face</text>
      </svg>
    );
  }

  return (
    <svg className="fc-svg" viewBox="0 0 320 138" role="img" aria-label="Schéma indices naturels : versant Nord ubac à l’ombre avec neige plus longue, versant Sud adret ensoleillé et plus sec">
      <rect x="0" y="0" width="320" height="138" rx="10" fill="var(--illus-bg)" />

      {/* Soleil dans le ciel côté Sud (droite) */}
      <circle cx="266" cy="28" r="10.5" fill="var(--illus-flame-core)" stroke="var(--illus-flame)" strokeWidth="2" />
      <g stroke="var(--illus-flame)" strokeWidth="1.7" strokeLinecap="round">
        <line x1="266" y1="11" x2="266" y2="14.5" />
        <line x1="266" y1="41.5" x2="266" y2="45" />
        <line x1="249" y1="28" x2="252.5" y2="28" />
        <line x1="279.5" y1="28" x2="283" y2="28" />
        <line x1="254" y1="16" x2="256.5" y2="18.5" />
        <line x1="275.5" y1="37.5" x2="278" y2="40" />
        <line x1="278" y1="16" x2="275.5" y2="18.5" />
        <line x1="256.5" y1="37.5" x2="254" y2="40" />
      </g>

      {/* Montagne centrée au-dessus de la ligne de sol (y = 92) */}
      {/* Versant gauche (Nord / Ubac, ombragé) */}
      <polygon points="48,92 160,24 160,92" fill="var(--illus-ground)" />
      {/* Versant droit (Sud / Adret, plus clair) */}
      <polygon points="160,24 272,92 160,92" fill="var(--illus-ground)" opacity="0.58" />
      {/* Neige persistante bas sur le versant Nord */}
      <polygon
        points="160,24 88,68 106,71 122,62 138,67 160,52"
        fill="var(--illus-badge-bg)"
        stroke="var(--illus-rope-2)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Neige fondue haut sur le versant Sud */}
      <polygon
        points="160,24 186,40 175,43 160,37"
        fill="var(--illus-badge-bg)"
        opacity="0.9"
      />
      {/* Contour montagne + ligne de sol */}
      <polygon
        points="48,92 160,24 272,92"
        fill="none"
        stroke="var(--illus-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="24" y1="92" x2="296" y2="92" stroke="var(--illus-ink-soft)" strokeWidth="1.4" opacity="0.6" />

      {/* Petit sapin sur le versant ensoleillé */}
      <polygon points="222,74 215,87 229,87" fill="var(--illus-fabric)" stroke="var(--illus-fabric-shade)" strokeWidth="1.2" />
      <line x1="222" y1="87" x2="222" y2="92" stroke="var(--illus-wood-shade)" strokeWidth="2" />

      {/* Bande dédiée aux légendes SOUS la montagne (0 chevauchement) */}
      <text x="86" y="111" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--illus-rope-2)">NORD (Ubac)</text>
      <text x="86" y="125" textAnchor="middle" fontSize="9" fill="var(--illus-ink-soft)">Ombre · neige plus longue</text>

      <line x1="160" y1="100" x2="160" y2="128" stroke="var(--illus-grid)" strokeWidth="1.4" />

      <text x="234" y="111" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--illus-rope)">SUD (Adret)</text>
      <text x="234" y="125" textAnchor="middle" fontSize="9" fill="var(--illus-ink-soft)">Soleil · sol plus sec</text>
    </svg>
  );
};

const CloudSvg: React.FC<{ id: CloudCardItem['id'] }> = ({ id }) => {
  if (id === 'cumulus') {
    return (
      <svg className="fc-cloud-svg" viewBox="0 0 112 64" aria-hidden="true">
        <rect x="0" y="0" width="112" height="64" rx="9" fill="var(--illus-bg)" />
        <path
          d="M22 47 H88 Q94 47 94 41 Q94 35 86 34 Q86 24 75 23 Q69 13 55 15 Q44 16 40 26 Q28 25 25 35 Q16 36 16 42 Q16 47 22 47 Z"
          fill="var(--illus-badge-bg)"
          stroke="var(--accent-emerald)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="20" y1="47" x2="90" y2="47" stroke="var(--accent-emerald)" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'cirrus') {
    return (
      <svg className="fc-cloud-svg" viewBox="0 0 112 64" aria-hidden="true">
        <rect x="0" y="0" width="112" height="64" rx="9" fill="var(--illus-bg)" />
        <g fill="none" stroke="var(--accent-sky)" strokeWidth="2.4" strokeLinecap="round">
          <path d="M16 26 Q42 15 68 20 Q82 22 94 14" />
          <path d="M22 36 Q50 28 76 31 Q88 32 98 25" opacity="0.8" />
          <path d="M14 46 Q40 41 66 44 Q78 45 86 40" opacity="0.55" />
        </g>
      </svg>
    );
  }
  if (id === 'altocumulus') {
    return (
      <svg className="fc-cloud-svg" viewBox="0 0 112 64" aria-hidden="true">
        <rect x="0" y="0" width="112" height="64" rx="9" fill="var(--illus-bg)" />
        {[
          [26, 25, 11],
          [48, 22, 12],
          [72, 24, 11],
          [90, 27, 9],
          [22, 42, 10],
          [44, 41, 12],
          [68, 42, 11],
          [88, 43, 9]
        ].map(([cx, cy, r], i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={r}
            ry={r * 0.56}
            fill="var(--illus-badge-bg)"
            stroke="var(--accent-amber)"
            strokeWidth="1.9"
          />
        ))}
      </svg>
    );
  }
  if (id === 'nimbostratus') {
    return (
      <svg className="fc-cloud-svg" viewBox="0 0 112 64" aria-hidden="true">
        <rect x="0" y="0" width="112" height="64" rx="9" fill="var(--illus-bg)" />
        <rect x="10" y="13" width="92" height="22" rx="9" fill="var(--illus-ground)" stroke="var(--illus-ink-soft)" strokeWidth="2.1" />
        <g stroke="var(--accent-sky)" strokeWidth="2" strokeLinecap="round" opacity="0.9">
          <line x1="26" y1="41" x2="21" y2="54" />
          <line x1="44" y1="41" x2="39" y2="54" />
          <line x1="62" y1="41" x2="57" y2="54" />
          <line x1="80" y1="41" x2="75" y2="54" />
          <line x1="94" y1="41" x2="89" y2="54" />
        </g>
      </svg>
    );
  }
  return (
    <svg className="fc-cloud-svg" viewBox="0 0 112 64" aria-hidden="true">
      <rect x="0" y="0" width="112" height="64" rx="9" fill="var(--illus-bg)" />
      {/* Enclume cumulonimbus */}
      <path
        d="M18 14 H94 Q100 14 98 20 Q92 24 76 24 L80 42 H30 L34 24 Q18 24 14 19 Q13 14 18 14 Z"
        fill="var(--illus-ground)"
        stroke="var(--accent-rose)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Éclair */}
      <polygon points="58,42 50,53 56,53 52,61 65,49 58,49" fill="var(--accent-rose)" />
      <line x1="36" y1="46" x2="32" y2="56" stroke="var(--accent-sky)" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="74" y1="46" x2="70" y2="56" stroke="var(--accent-sky)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

export const FieldCraftView: React.FC<Props> = ({ tabRequest, onConsumeTabRequest }) => {
  const [tab, setTab] = useState<FieldCraftTab>(() => tabRequest?.tab ?? 'spot');
  const [spotChecks, setSpotChecks] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(SPOT_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (!tabRequest) return;
    setTab(tabRequest.tab);
    onConsumeTabRequest?.();
  }, [tabRequest, onConsumeTabRequest]);

  const toggleSpot = (id: string) => {
    setSpotChecks((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(SPOT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetSpot = () => {
    setSpotChecks({});
    try {
      localStorage.setItem(SPOT_STORAGE_KEY, JSON.stringify({}));
    } catch {
      // ignore
    }
  };

  const spotDone = SPOT_CHECK_ITEMS.filter((it) => Boolean(spotChecks[it.id])).length;
  const spotAllDone = spotDone === SPOT_CHECK_ITEMS.length;

  return (
    <div className="page-scroll">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <h1 className="page-title">Savoir-faire Terrain</h1>
          <span className="badge badge-emerald">100 % hors ligne</span>
        </div>
        <p className="page-desc">
          Choisir un emplacement sûr avant de planter le tarp, s’orienter sans boussole et lire la météo dans les nuages.
        </p>
      </div>

      <div className="fc-tabs" role="tablist" aria-label="Sections Savoir-faire Terrain">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'spot'}
          className={`fc-tab-btn ${tab === 'spot' ? 'active' : ''}`}
          onClick={() => setTab('spot')}
        >
          <Tent size={14} />
          <span>Spot bivouac</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'orientation'}
          className={`fc-tab-btn ${tab === 'orientation' ? 'active' : ''}`}
          onClick={() => setTab('orientation')}
        >
          <Compass size={14} />
          <span>Orientation</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'clouds'}
          className={`fc-tab-btn ${tab === 'clouds' ? 'active' : ''}`}
          onClick={() => setTab('clouds')}
        >
          <Cloud size={14} />
          <span>Nuages</span>
        </button>
      </div>

      {tab === 'spot' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className={`fc-spot-banner ${spotAllDone ? 'is-ok' : ''}`}>
            <div style={{ minWidth: 0 }}>
              <strong style={{ fontSize: '0.88rem', display: 'block' }}>
                {spotAllDone
                  ? '✓ Spot vérifié — Tu peux installer ton abri !'
                  : `Checklist mentale avant montage (${spotDone}/${SPOT_CHECK_ITEMS.length})`}
              </strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                Touche chaque critère au fur et à mesure de ton inspection sur place.
              </span>
            </div>
            {spotDone > 0 && (
              <button type="button" className="btn btn-pdf-mini" onClick={resetSpot}>
                <RotateCcw size={12} /> RAZ
              </button>
            )}
          </div>

          {SPOT_CHECK_ITEMS.map((item) => {
            const checked = Boolean(spotChecks[item.id]);
            return (
              <div
                key={item.id}
                className={`card fc-spot-card ${checked ? 'is-checked' : ''}`}
                onClick={() => toggleSpot(item.id)}
                role="checkbox"
                aria-checked={checked}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleSpot(item.id);
                  }
                }}
              >
                <div className="fc-spot-head">
                  <span className={`fc-check-box ${checked ? 'is-checked' : ''}`} aria-hidden="true">
                    {checked && <Check size={13} strokeWidth={3} />}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
                      <strong className="fc-spot-title">{item.title}</strong>
                      <span className={`badge badge-${item.tone}`}>{item.tag}</span>
                    </div>
                    <p className="fc-spot-why">{item.why}</p>
                  </div>
                </div>

                <ul className="fc-bullet-list">
                  {item.checks.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'orientation' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="tip-box">
            <strong>Règle d’or :</strong> une méthode sans boussole donne un cap fiable pour ne pas tourner en rond, mais croise toujours avec le relief (vallée, rivière, ligne de crête) et ta carte topo.
          </div>

          {ORIENTATION_METHODS.map((m) => (
            <div key={m.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.96rem' }}>{m.title}</strong>
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                  <span className="badge badge-amber">{m.badge}</span>
                  <span className="badge badge-sky">{m.reliability}</span>
                </div>
              </div>

              <OrientationDiagram id={m.id} />

              <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.45, color: 'var(--text-secondary)' }}>
                {m.summary}
              </p>

              <ol className="aid-steps" style={{ marginTop: 0 }}>
                {m.steps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ol>

              <div className="aid-avoid-box">
                <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>{m.caution}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'clouds' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          <div className="tip-box">
            <strong>Lire le ciel hors réseau :</strong> observe l’évolution sur 1 à 2 heures. Plus les nuages descendent, s’épaississent et s’assombrissent, plus la pluie approche.
          </div>

          {CLOUD_CARDS.map((c) => (
            <div key={c.id} className={`card fc-cloud-card is-${c.tone}`}>
              <div className="fc-cloud-top">
                <CloudSvg id={c.id} />
                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <strong style={{ fontSize: '0.94rem', lineHeight: 1.2 }}>{c.name}</strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                    <span className={`badge badge-${c.tone}`}>{c.forecast}</span>
                    <span className="fc-alt-pill">{c.altitude}</span>
                  </div>
                </div>
              </div>

              <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.44, color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Aspect :</strong> {c.look}
              </p>
              <div className={`fc-cloud-action is-${c.tone}`}>
                <strong>Réflexe terrain :</strong> {c.action}
              </div>
            </div>
          ))}

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            <strong style={{ fontSize: '0.92rem' }}>🌬️ Baromètre naturel (signes rapides)</strong>
            <ul className="fc-bullet-list" style={{ paddingLeft: 18 }}>
              {FIELD_BAROMETER_TIPS.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
