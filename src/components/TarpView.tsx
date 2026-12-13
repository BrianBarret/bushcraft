import React, { useState } from 'react';
import { Wind, CloudRain, Trees, CheckCircle2, AlertTriangle, Link2 } from 'lucide-react';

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
    <svg viewBox="0 0 360 190" className="night-tint" style={{ width: '100%', height: 'auto', display: 'block', background: '#0c1610', borderRadius: 12 }}>
      {/* Ground */}
      <path d="M0 154 Q180 146 360 154 L360 190 L0 190 Z" fill="#16271b" />
      <path d="M0 154 Q180 146 360 154" fill="none" stroke="#2f523a" strokeWidth="2" />

      {id === 'a-frame' && (
        <>
          {/* Two trees */}
          <rect x="34" y="20" width="20" height="140" rx="4" fill="#5c3d28" />
          <rect x="306" y="20" width="20" height="140" rx="4" fill="#5c3d28" />
          {/* Ridgeline */}
          <line x1="44" y1="68" x2="316" y2="68" stroke="#f59e0b" strokeWidth="4" />
          {/* Tarp Back & Front slopes */}
          <polygon points="88,68 272,68 296,136 64,136" fill="#1e4430" stroke="#34d399" strokeWidth="1.5" opacity="0.7" />
          <polygon points="88,68 272,68 256,144 104,144" fill="#2d6447" stroke="#6ee7b7" strokeWidth="2" />
          {/* Guylines to stakes */}
          <line x1="104" y1="144" x2="72" y2="162" stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="4 2" />
          <line x1="256" y1="144" x2="288" y2="162" stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="4 2" />
          {/* Stakes */}
          <line x1="70" y1="156" x2="76" y2="170" stroke="#eab308" strokeWidth="4" strokeLinecap="round" />
          <line x1="290" y1="156" x2="284" y2="170" stroke="#eab308" strokeWidth="4" strokeLinecap="round" />
          {/* Rain drops */}
          <g stroke="#7dd3fc" strokeWidth="1.8" strokeLinecap="round" opacity="0.65">
            <line x1="130" y1="24" x2="124" y2="38" />
            <line x1="180" y1="18" x2="174" y2="32" />
            <line x1="230" y1="24" x2="224" y2="38" />
          </g>
          <text x="180" y="176" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="700">Espace abrité centré sous la ligne de faîte</text>
        </>
      )}

      {id === 'lean-to' && (
        <>
          <rect x="44" y="20" width="20" height="140" rx="4" fill="#5c3d28" />
          <rect x="242" y="20" width="20" height="140" rx="4" fill="#5c3d28" />
          {/* Ridgeline */}
          <line x1="54" y1="54" x2="252" y2="54" stroke="#f59e0b" strokeWidth="4" />
          {/* Sloped roof back */}
          <polygon points="68,54 238,54 198,154 28,154" fill="#2d6447" stroke="#6ee7b7" strokeWidth="2" />
          {/* Wind arrows on back */}
          <g stroke="#38bdf8" strokeWidth="2.2" fill="none" strokeLinecap="round">
            <path d="M12 96 L46 96 M40 91 L46 96 L40 101" />
            <path d="M10 116 L40 116 M34 111 L40 116 L34 121" />
          </g>
          <text x="26" y="84" fill="#7dd3fc" fontSize="9.5" fontWeight="700">VENT</text>
          {/* Campfire in front */}
          <path d="M312 126 C322 138 326 148 320 156 C315 162 304 162 300 156 C294 148 302 138 312 126 Z" fill="#f59e0b" />
          <path d="M312 138 C317 146 318 152 315 156 C312 158 308 158 306 156 C303 152 307 146 312 138 Z" fill="#fef08a" />
          {/* Heat reflection wave */}
          <path d="M290 132 Q252 104 202 110" fill="none" stroke="#fb923c" strokeWidth="2" strokeDasharray="4 3" />
          <text x="312" y="176" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">Feu (2–3 m)</text>
        </>
      )}

      {id === 'diamond' && (
        <>
          <rect x="26" y="16" width="20" height="146" rx="4" fill="#5c3d28" />
          <rect x="314" y="16" width="20" height="146" rx="4" fill="#5c3d28" />
          {/* Ridgeline */}
          <line x1="36" y1="54" x2="324" y2="54" stroke="#f59e0b" strokeWidth="4" />
          {/* Hammock silhouette under tarp */}
          <path d="M46 86 Q180 144 314 86" fill="none" stroke="#94a3b8" strokeWidth="3.5" />
          <path d="M98 106 Q180 142 262 106 Q180 124 98 106 Z" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
          {/* Diamond Tarp */}
          <polygon points="62,54 180,108 298,54 180,34" fill="#2d6447" fillOpacity="0.88" stroke="#6ee7b7" strokeWidth="2" />
          {/* Side guylines */}
          <line x1="180" y1="108" x2="180" y2="162" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="4 2" />
          <line x1="176" y1="158" x2="184" y2="170" stroke="#eab308" strokeWidth="4" strokeLinecap="round" />
          <text x="180" y="182" textAnchor="middle" fill="#a7f3d0" fontSize="9.8" fontWeight="700">Diagonale longue (4,2 m) + 2 piquets</text>
        </>
      )}

      {id === 'plow-point' && (
        <>
          {/* Single tree on right */}
          <rect x="276" y="18" width="22" height="144" rx="4" fill="#5c3d28" />
          {/* Cord to tree */}
          <line x1="234" y1="56" x2="280" y2="48" stroke="#f59e0b" strokeWidth="4" />
          {/* Plow point pyramid */}
          <polygon points="234,56 54,154 218,162" fill="#235139" stroke="#6ee7b7" strokeWidth="2" />
          <polygon points="234,56 218,162 268,142" fill="#183827" stroke="#34d399" strokeWidth="1.5" />
          {/* Wind hitting low sloped back */}
          <g stroke="#38bdf8" strokeWidth="2.2" fill="none" strokeLinecap="round">
            <path d="M16 92 L78 92 M72 87 L78 92 L72 97" />
            <path d="M16 116 L64 116 M58 111 L64 116 L58 121" />
          </g>
          <text x="42" y="80" fill="#7dd3fc" fontSize="9.5" fontWeight="700">VENT FORT</text>
          {/* Stakes */}
          <circle cx="54" cy="154" r="4" fill="#eab308" />
          <circle cx="218" cy="162" r="4" fill="#eab308" />
          <circle cx="268" cy="142" r="4" fill="#eab308" />
          <text x="166" y="182" textAnchor="middle" fill="#a7f3d0" fontSize="9.8" fontWeight="700">1 seul arbre • 3 côtés fermés au vent</text>
        </>
      )}
    </svg>
  );
};

interface Props {
  onOpenKnot: (knotId: string) => void;
}

export const TarpView: React.FC<Props> = ({ onOpenKnot }) => {
  const [selectedId, setSelectedId] = useState<TarpConfig['id']>('a-frame');
  const active = TARP_CONFIGS.find((c) => c.id === selectedId) ?? TARP_CONFIGS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header" style={{ marginBottom: 4 }}>
        <h1 className="page-title">Montage de Tarp &amp; Abri</h1>
        <p className="page-desc">
          4 montages essentiels selon la météo et les arbres disponibles, reliés directement aux bons nœuds.
        </p>
      </div>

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
