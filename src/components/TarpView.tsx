import React, { useEffect, useState } from 'react';
import { Wind, CloudRain, Trees, CheckCircle2, AlertTriangle, Link2 } from 'lucide-react';
import { BivouacEnv } from '../types';

interface TarpConfig {
  id: 'a-frame' | 'lean-to' | 'diamond' | 'plow-point';
  name: string;
  tagline: string;
  weather: string;
  treesNeeded: string;
  stakesNeeded: string;
  ridgelineHeight: string;
  knotsUsed: { id: string; label: string }[];
  steps: string[];
  proTip: string;
}

const TARP_CONFIGS: TarpConfig[] = [
  {
    id: 'a-frame',
    name: 'A-Frame (Toit classique)',
    tagline: 'Le montage le plus polyvalent entre 2 arbres',
    weather: 'Pluie forte & vent modéré',
    treesNeeded: '2 arbres (espacés de 3,5 à 5 m)',
    stakesNeeded: '4 à 6 piquets',
    ridgelineHeight: 'Hauteur de taille / poitrine (1 m – 1,3 m)',
    knotsUsed: [
      { id: 'siberian-hitch', label: 'Sibérien (arbre 1)' },
      { id: 'truckers-hitch', label: 'Camionneur (arbre 2)' },
      { id: 'prusik', label: 'Prusik (tarp)' },
      { id: 'tautline-hitch', label: 'Tendeur (piquets)' }
    ],
    steps: [
      'Choisis 2 arbres sains distants de 3,5 à 5 m. Vérifie qu’aucune branche morte (widowmaker) ne surplombe le camp.',
      'Tends la ligne de faîte entre les 2 arbres : Nœud Sibérien sur le 1er, Nœud de Camionneur sur le 2e.',
      'Passe le tarp par-dessus la ligne (ou dessous grâce à 2 Prusik + bâtonnets pour éviter que l’eau ne coule le long de la corde).',
      'Tire les 4 coins vers le sol à 45° et fixe-les aux piquets avec un nœud de tendeur réglable.'
    ],
    proTip: 'Si le vent souffle fort, abaisse la ligne de faîte jusqu’à 70–80 cm du sol et plante les coins directement au ras du sol.'
  },
  {
    id: 'lean-to',
    name: 'Appentis (Lean-to)',
    tagline: 'Ouvert sur le feu de camp, rapide à monter',
    weather: 'Temps sec à pluie légère + feu devant',
    treesNeeded: '2 arbres',
    stakesNeeded: '3 à 5 piquets',
    ridgelineHeight: 'Hauteur d’épaule (1,4 m – 1,6 m)',
    knotsUsed: [
      { id: 'siberian-hitch', label: 'Sibérien' },
      { id: 'truckers-hitch', label: 'Camionneur' },
      { id: 'tautline-hitch', label: 'Tendeur' }
    ],
    steps: [
      'Oriente impérativement le DOS du tarp face au vent dominant.',
      'Fixe un bord complet du tarp sur la ligne de faîte haute entre les deux arbres.',
      'Plante le bord opposé directement au sol (ou à 15 cm) pour former un grand mur incliné.',
      'Si tu fais un feu devant (à ~2 m), la pente du tarp réfléchit la chaleur vers ton couchage !'
    ],
    proTip: 'Ajoute deux bâtons en oblique sous la toile pour gagner en volume intérieur et éviter que la pluie ne fasse poche.'
  },
  {
    id: 'diamond',
    name: 'Pointe de Diamant (Diagonale)',
    tagline: 'Ultra-rapide, idéal au-dessus d’un hamac',
    weather: 'Pluie fine & bivouac léger',
    treesNeeded: '2 arbres',
    stakesNeeded: '2 piquets seulement',
    ridgelineHeight: 'Hauteur d’épaule / tête',
    knotsUsed: [
      { id: 'siberian-hitch', label: 'Sibérien' },
      { id: 'prusik', label: 'Prusik' },
      { id: 'tautline-hitch', label: 'Tendeur' }
    ],
    steps: [
      'Tends ta ligne de faîte entre les 2 arbres.',
      'Accroche deux coins OPPOSÉS (en diagonale) du tarp carré (3×3 m) le long de la ligne avec 2 Prusik.',
      'Tends les 2 autres coins latéraux vers le sol avec seulement 2 haubans et 2 piquets.',
      'La diagonale offre une longueur maximale (4,2 m pour un tarp 3×3 m) : parfait pour couvrir un hamac !'
    ],
    proTip: 'Fais une boucle goutte-d’eau (petit bout de ficelle noué sur la corde avant le tarp) pour empêcher la pluie de glisser jusqu’à ton hamac.'
  },
  {
    id: 'plow-point',
    name: 'Pyramide / Pointe de Charrue',
    tagline: 'Protection 3 côtés pour vent fort, 1 seul arbre',
    weather: 'Vent fort, pluie battante, froid',
    treesNeeded: '1 seul arbre (ou 1 bâton de marche)',
    stakesNeeded: '5 piquets',
    ridgelineHeight: '1,2 m – 1,5 m sur un seul tronc',
    knotsUsed: [
      { id: 'bowline', label: 'Nœud de chaise' },
      { id: 'tautline-hitch', label: 'Tendeur' }
    ],
    steps: [
      'Fixe 1 seul coin du tarp en hauteur contre un tronc d’arbre (ou au sommet d’un bâton haubané), dos au vent.',
      'Plante le coin opposé directement au sol, bien tendu dans l’axe.',
      'Plante les 2 coins latéraux au sol pour former une pyramide triangulaire très aérodynamique.',
      'Rabat légèrement les bords ou ajoute un hauban au centre du dos pour augmenter l’espace intérieur.'
    ],
    proTip: 'Montage ultra-rapide sous une averse soudaine : 3 piquets au sol + 1 corde à l’arbre et tu es au sec en 2 minutes.'
  }
];

const CAMP_CHECKLIST = [
  { title: '1. Lever les yeux (Widowmakers)', desc: 'Aucune branche morte suspendue, ni arbre pourri ou penché au-dessus du tarp.' },
  { title: '2. Sens du vent', desc: 'Toujours présenter le dos ou la pointe la plus basse face au vent dominant.' },
  { title: '3. Écoulement de l’eau', desc: 'Évite les cuvettes, fonds de vallons secs et racines où l’eau ruisselle en cas d’orage.' },
  { title: '4. Isolation du sol', desc: 'Le sol refroidit 3× plus vite que l’air : tapis de sol, litière de feuilles sèches ou fougères obligatoires.' },
  { title: '5. Distance du feu', desc: 'Garde au moins 2 à 3 m entre le feu et un tarp synthétique pour éviter les trous d’escarbilles.' }
];

const TarpDiagram: React.FC<{ id: TarpConfig['id'] }> = ({ id }) => {
  return (
    <svg viewBox="0 0 380 205" className="night-tint" style={{ width: '100%', height: 'auto', display: 'block', background: '#0a140e', borderRadius: 14, border: '1px solid rgba(163,198,171,0.12)' }}>
      <defs>
        <linearGradient id="tarp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12241a" />
          <stop offset="100%" stopColor="#09120c" />
        </linearGradient>
        <linearGradient id="tarp-bark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7a5134" />
          <stop offset="55%" stopColor="#583722" />
          <stop offset="100%" stopColor="#3b2314" />
        </linearGradient>
        <linearGradient id="tarp-cloth-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#397a56" />
          <stop offset="100%" stopColor="#214c35" />
        </linearGradient>
        <linearGradient id="tarp-cloth-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1f4631" />
          <stop offset="100%" stopColor="#122b1e" />
        </linearGradient>
        <radialGradient id="fire-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="380" height="205" fill="url(#tarp-sky)" />
      {/* Background forest */}
      <path d="M115 162 L134 102 L153 162 Z M225 162 L248 96 L271 162 Z" fill="#122419" />
      {/* Ground */}
      <path d="M0 162 Q190 152 380 162 L380 205 L0 205 Z" fill="#15271b" />
      <path d="M0 162 Q190 152 380 162" fill="none" stroke="#2f563c" strokeWidth="2" />

      {id === 'a-frame' && (
        <>
          {/* Two textured trees */}
          <rect x="34" y="18" width="22" height="150" rx="5" fill="url(#tarp-bark)" stroke="#331d10" strokeWidth="1.5" />
          <rect x="324" y="18" width="22" height="150" rx="5" fill="url(#tarp-bark)" stroke="#331d10" strokeWidth="1.5" />
          {/* Ridgeline */}
          <line x1="45" y1="68" x2="335" y2="68" stroke="#9a3412" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="45" y1="68" x2="335" y2="68" stroke="#fbbf24" strokeWidth="3.8" strokeLinecap="round" />
          {/* Shelter interior shadow */}
          <polygon points="94,148 286,148 268,162 112,162" fill="#08100a" opacity="0.65" />
          {/* Back & Front slopes */}
          <polygon points="92,68 288,68 312,142 68,142" fill="url(#tarp-cloth-back)" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.5" />
          <polygon points="92,68 288,68 268,150 112,150" fill="url(#tarp-cloth-front)" stroke="#6ee7b7" strokeWidth="2" />
          {/* Center seam */}
          <line x1="190" y1="68" x2="190" y2="150" stroke="#6ee7b7" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="4 3" />
          {/* Guylines to stakes */}
          <line x1="112" y1="150" x2="74" y2="170" stroke="#38bdf8" strokeWidth="2.6" strokeDasharray="4 2" />
          <line x1="268" y1="150" x2="306" y2="170" stroke="#38bdf8" strokeWidth="2.6" strokeDasharray="4 2" />
          {/* Stakes */}
          <line x1="72" y1="162" x2="78" y2="178" stroke="#eab308" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="308" y1="162" x2="302" y2="178" stroke="#eab308" strokeWidth="4.2" strokeLinecap="round" />
          {/* Rain */}
          <g stroke="#7dd3fc" strokeWidth="1.8" strokeLinecap="round" opacity="0.65">
            <line x1="132" y1="22" x2="124" y2="38" />
            <line x1="190" y1="16" x2="182" y2="32" />
            <line x1="248" y1="22" x2="240" y2="38" />
          </g>
          <rect x="64" y="180" width="252" height="19" rx="9.5" fill="#0b150f" stroke="#34d399" strokeOpacity="0.5" strokeWidth="1" />
          <text x="190" y="193" textAnchor="middle" fill="#a7f3d0" fontSize="9.8" fontWeight="700">Toit symétrique protégé sous la ligne de faîte</text>
        </>
      )}

      {id === 'lean-to' && (
        <>
          <rect x="48" y="18" width="22" height="150" rx="5" fill="url(#tarp-bark)" stroke="#331d10" strokeWidth="1.5" />
          <rect x="244" y="18" width="22" height="150" rx="5" fill="url(#tarp-bark)" stroke="#331d10" strokeWidth="1.5" />
          {/* Ridgeline */}
          <line x1="58" y1="54" x2="255" y2="54" stroke="#9a3412" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="58" y1="54" x2="255" y2="54" stroke="#fbbf24" strokeWidth="3.8" strokeLinecap="round" />
          {/* Sloped roof back */}
          <polygon points="72,54 242,54 202,162 32,162" fill="url(#tarp-cloth-front)" stroke="#6ee7b7" strokeWidth="2" />
          {/* Wind arrows on back */}
          <g stroke="#38bdf8" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 98 L46 98 M40 93 L46 98 L40 103" />
            <path d="M8 118 L40 118 M34 113 L40 118 L34 123" />
          </g>
          <text x="26" y="86" fill="#7dd3fc" fontSize="9.2" fontWeight="800">VENT</text>
          {/* Campfire with glow */}
          <circle cx="326" cy="146" r="38" fill="url(#fire-glow)" />
          <path d="M312 162 L340 162" stroke="#7c4f2b" strokeWidth="5" strokeLinecap="round" />
          <path d="M326 122 C338 136 342 148 335 158 C330 164 322 164 317 158 C310 148 314 136 326 122 Z" fill="#f59e0b" />
          <path d="M326 136 C332 144 333 152 330 156 C327 159 325 159 322 156 C319 152 320 144 326 136 Z" fill="#fef08a" />
          {/* Heat reflection wave */}
          <path d="M300 132 Q256 96 202 110" fill="none" stroke="#fb923c" strokeWidth="2.2" strokeDasharray="4 3" />
          <rect x="84" y="180" width="212" height="19" rx="9.5" fill="#0b150f" stroke="#f59e0b" strokeOpacity="0.55" strokeWidth="1" />
          <text x="190" y="193" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700">Dos au vent • Chaleur du feu réfléchie (2–3 m)</text>
        </>
      )}

      {id === 'diamond' && (
        <>
          <rect x="26" y="16" width="22" height="152" rx="5" fill="url(#tarp-bark)" stroke="#331d10" strokeWidth="1.5" />
          <rect x="332" y="16" width="22" height="152" rx="5" fill="url(#tarp-bark)" stroke="#331d10" strokeWidth="1.5" />
          {/* Ridgeline */}
          <line x1="37" y1="54" x2="343" y2="54" stroke="#9a3412" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="37" y1="54" x2="343" y2="54" stroke="#fbbf24" strokeWidth="3.8" strokeLinecap="round" />
          {/* Hammock silhouette under tarp */}
          <path d="M48 88 Q190 148 332 88" fill="none" stroke="#94a3b8" strokeWidth="3" />
          <path d="M102 108 Q190 146 278 108 Q190 128 102 108 Z" fill="#334155" stroke="#64748b" strokeWidth="1.6" />
          {/* Diamond Tarp */}
          <polygon points="62,54 190,114 318,54 190,32" fill="url(#tarp-cloth-front)" fillOpacity="0.92" stroke="#6ee7b7" strokeWidth="2" />
          <line x1="62" y1="54" x2="318" y2="54" stroke="#a7f3d0" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Side guyline & stake */}
          <line x1="190" y1="114" x2="190" y2="168" stroke="#38bdf8" strokeWidth="2.6" strokeDasharray="4 2" />
          <line x1="186" y1="162" x2="194" y2="176" stroke="#eab308" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="78" y="180" width="224" height="19" rx="9.5" fill="#0b150f" stroke="#34d399" strokeOpacity="0.5" strokeWidth="1" />
          <text x="190" y="193" textAnchor="middle" fill="#a7f3d0" fontSize="9.8" fontWeight="700">Diagonale longue (4,2 m) • 2 piquets seulement</text>
        </>
      )}

      {id === 'plow-point' && (
        <>
          <rect x="290" y="16" width="24" height="152" rx="5" fill="url(#tarp-bark)" stroke="#331d10" strokeWidth="1.5" />
          {/* Cord to single tree */}
          <line x1="244" y1="56" x2="294" y2="48" stroke="#9a3412" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="244" y1="56" x2="294" y2="48" stroke="#fbbf24" strokeWidth="3.8" strokeLinecap="round" />
          {/* Plow point pyramid */}
          <polygon points="244,56 54,160 226,170" fill="url(#tarp-cloth-front)" stroke="#6ee7b7" strokeWidth="2" />
          <polygon points="244,56 226,170 282,148" fill="url(#tarp-cloth-back)" stroke="#34d399" strokeWidth="1.6" />
          {/* Strong wind arrows */}
          <g stroke="#38bdf8" strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 96 L82 96 M75 91 L82 96 L75 101" />
            <path d="M14 120 L66 120 M59 115 L66 120 L59 125" />
          </g>
          <text x="48" y="84" textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontWeight="800">VENT FORT</text>
          {/* Stakes */}
          <circle cx="54" cy="160" r="4.5" fill="#eab308" stroke="#713f12" strokeWidth="1.4" />
          <circle cx="226" cy="170" r="4.5" fill="#eab308" stroke="#713f12" strokeWidth="1.4" />
          <circle cx="282" cy="148" r="4.5" fill="#eab308" stroke="#713f12" strokeWidth="1.4" />
          <rect x="78" y="180" width="224" height="19" rx="9.5" fill="#0b150f" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1" />
          <text x="190" y="193" textAnchor="middle" fill="#bae6fd" fontSize="9.8" fontWeight="700">1 seul arbre • 3 côtés fermés contre la tempête</text>
        </>
      )}
    </svg>
  );
};

interface Props {
  bivEnv: BivouacEnv;
  onOpenKnot: (knotId: string) => void;
}

export const TarpView: React.FC<Props> = ({ bivEnv, onOpenKnot }) => {
  const [selectedId, setSelectedId] = useState<TarpConfig['id']>(
    bivEnv === 'ouvert' ? 'plow-point' : 'a-frame'
  );

  useEffect(() => {
    setSelectedId(bivEnv === 'ouvert' ? 'plow-point' : 'a-frame');
  }, [bivEnv]);

  const active = TARP_CONFIGS.find((c) => c.id === selectedId) ?? TARP_CONFIGS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="page-header" style={{ marginBottom: 2 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <h1 className="page-title">Montage de Tarp &amp; Abri</h1>
          <span className="badge badge-emerald">
            {bivEnv === 'foret' ? '🌲 Milieu arboré' : '🏜️ Désert / Milieu ouvert'}
          </span>
        </div>
        <p className="page-desc">
          {bivEnv === 'foret'
            ? '4 montages entre arbres selon la météo, reliés directement aux bons nœuds.'
            : 'Sans arbres : privilégie la Pyramide basse sur 1 bâton de marche (ou une tente autoportante) orientée dos au vent.'}
        </p>
      </div>

      {bivEnv === 'ouvert' && (
        <div className="tip-box">
          <strong>Adaptation Milieu ouvert / Désert :</strong> sans troncs pour tendre une ridgeline, plante un bâton de marche (ou une branche morte) incliné pour soutenir la pointe de la <strong>Pyramide</strong>, ancre les 3 coins au ras du sol avec des pierres lourdes si le sol est sableux/rocheux, et oriente toujours le dos face au vent dominant.
        </div>
      )}

      {/* Config Selector */}
      <div className="segmented" style={{ marginBottom: 0 }}>
        {TARP_CONFIGS.map((cfg) => (
          <button
            key={cfg.id}
            className={`seg-btn ${cfg.id === selectedId ? 'active' : ''}`}
            onClick={() => setSelectedId(cfg.id)}
          >
            {cfg.name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Active Config Card */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{active.name}</h2>
            <p style={{ margin: '2px 0 0', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>{active.tagline}</p>
          </div>
          <span className="badge badge-sky">
            <CloudRain size={13} /> {active.weather}
          </span>
        </div>

        <TarpDiagram id={active.id} />

        {/* Quick Specs */}
        <div className="grid-3">
          <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Trees size={13} /> Arbres
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>{active.treesNeeded}</div>
          </div>
          <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Wind size={13} /> Hauteur ligne
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>{active.ridgelineHeight}</div>
          </div>
          <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Piquets requis</div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>{active.stakesNeeded}</div>
          </div>
        </div>

        {/* Linked Knots */}
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>
            Nœuds utilisés (clique pour ouvrir la fiche) :
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {active.knotsUsed.map((k) => (
              <button
                key={k.id + k.label}
                className="btn"
                style={{ minHeight: 36, padding: '0 12px', fontSize: '0.82rem' }}
                onClick={() => onOpenKnot(k.id)}
              >
                <Link2 size={14} color="var(--accent-amber)" />
                {k.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step-by-step */}
        <div>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>Étapes de montage :</div>
          <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
            {active.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>

        <div className="tip-box">
          <strong>Astuce terrain :</strong> {active.proTip}
        </div>
      </div>

      {/* Site Selection Checklist */}
      <div className="card">
        <h3 style={{ margin: '0 0 10px', fontSize: '1.02rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={18} color="var(--accent-amber)" />
          Les 5 règles avant de planter le premier piquet
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {CAMP_CHECKLIST.map((c) => (
            <div key={c.title} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '8px 10px', borderRadius: 10, background: 'var(--bg-elevated)' }}>
              <CheckCircle2 size={17} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{c.title}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 2 }}>{c.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
