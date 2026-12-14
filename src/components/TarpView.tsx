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

const TarpDiagram: React.FC<{ id: TarpConfig['id']; bivEnv: BivouacEnv }> = ({ id, bivEnv }) => {
  const uid = `tarp-${id}-${bivEnv}`;
  const isOuvert = bivEnv === 'ouvert';
  return (
    <svg
      viewBox="0 0 380 205"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        background: 'var(--illus-bg)',
        borderRadius: 14,
        border: '1px solid var(--border-subtle)'
      }}
    >
      <defs>
        <pattern id={`${uid}-hatch`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="var(--illus-grid)" strokeWidth="1.2" />
        </pattern>
        <marker id={`${uid}-arrow`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--illus-rope-2)" />
        </marker>
        <marker id={`${uid}-arrow-warm`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--illus-flame)" />
        </marker>
      </defs>

      {/* Fond papier/plan topo + courbes discrètes + repères d'angles */}
      <rect width="380" height="205" fill="var(--illus-bg)" />
      <path d="M-10 46 Q95 28 190 48 T395 36" fill="none" stroke="var(--illus-grid)" strokeWidth="1.1" />
      <path d="M-10 92 Q110 74 215 96 T395 82" fill="none" stroke="var(--illus-grid)" strokeWidth="1.1" strokeDasharray="5 4" />
      <path d="M10 22 L10 10 L22 10 M370 22 L370 10 L358 10" fill="none" stroke="var(--illus-ink-soft)" strokeWidth="1.2" opacity="0.6" />

      {/* Sol technique hachuré */}
      <path d="M0 162 Q190 156 380 162 L380 205 L0 205 Z" fill="var(--illus-ground)" />
      <path d="M0 162 Q190 156 380 162 L380 205 L0 205 Z" fill={`url(#${uid}-hatch)`} />
      <path d="M0 162 Q190 156 380 162" fill="none" stroke="var(--illus-ink)" strokeWidth="1.7" />

      {id === 'a-frame' && (
        <>
          {/* Arbre gauche & Arbre droit (dessin technique bicolore) */}
          <g stroke="var(--illus-ink)" strokeWidth="1.6" strokeLinejoin="round">
            <rect x="34" y="20" width="20" height="144" rx="2" fill="var(--illus-wood)" />
            <rect x="46" y="20" width="8" height="144" fill="var(--illus-wood-shade)" stroke="none" />
            <rect x="34" y="20" width="20" height="144" rx="2" fill="none" />
            <path d="M40 36 L40 152 M49 48 L49 144" stroke="var(--illus-ink-soft)" strokeWidth="1" opacity="0.5" />

            <rect x="326" y="20" width="20" height="144" rx="2" fill="var(--illus-wood)" />
            <rect x="338" y="20" width="8" height="144" fill="var(--illus-wood-shade)" stroke="none" />
            <rect x="326" y="20" width="20" height="144" rx="2" fill="none" />
            <path d="M332 36 L332 152 M341 48 L341 144" stroke="var(--illus-ink-soft)" strokeWidth="1" opacity="0.5" />
          </g>

          {/* Ligne de faîte + boucles sur troncs */}
          <path d="M33 66 Q44 71 55 66 L325 66 Q336 71 347 66" fill="none" stroke="var(--illus-ink)" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M33 66 Q44 71 55 66 L325 66 Q336 71 347 66" fill="none" stroke="var(--illus-rope)" strokeWidth="2.4" strokeLinecap="round" />

          {/* Pan arrière ombré + pan avant */}
          <polygon points="94,66 286,66 308,142 72,142" fill="var(--illus-fabric-shade)" stroke="var(--illus-ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="94,66 286,66 266,152 114,152" fill="var(--illus-fabric)" stroke="var(--illus-ink)" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Coutures & axe */}
          <line x1="190" y1="66" x2="190" y2="152" stroke="var(--illus-ink)" strokeWidth="1.1" strokeDasharray="4 3" opacity="0.55" />
          {/* Prusik points */}
          <circle cx="98" cy="66" r="4" fill="var(--illus-rope)" stroke="var(--illus-ink)" strokeWidth="1.4" />
          <circle cx="282" cy="66" r="4" fill="var(--illus-rope)" stroke="var(--illus-ink)" strokeWidth="1.4" />

          {/* Haubans 45° + piquets */}
          <line x1="114" y1="152" x2="78" y2="169" stroke="var(--illus-rope-2)" strokeWidth="2" strokeDasharray="4 2" />
          <line x1="266" y1="152" x2="302" y2="169" stroke="var(--illus-rope-2)" strokeWidth="2" strokeDasharray="4 2" />
          <line x1="74" y1="157" x2="81" y2="177" stroke="var(--illus-ink)" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="306" y1="157" x2="299" y2="177" stroke="var(--illus-ink)" strokeWidth="3.2" strokeLinecap="round" />

          {/* Cote hauteur indicative */}
          <path d="M22 66 L22 162 M18 66 L26 66 M18 162 L26 162" stroke="var(--illus-ink-soft)" strokeWidth="1.1" />
          <text x="16" y="116" textAnchor="middle" fill="var(--illus-ink-soft)" fontSize="8" fontFamily="var(--font-mono)" transform="rotate(-90 16 116)">1,1 m</text>

          {/* Pluie vectorielle discrète */}
          <g stroke="var(--illus-rope-2)" strokeWidth="1.5" strokeLinecap="round" opacity="0.7">
            <line x1="138" y1="22" x2="131" y2="37" />
            <line x1="190" y1="18" x2="183" y2="33" />
            <line x1="242" y1="22" x2="235" y2="37" />
          </g>

          <rect x="64" y="179" width="252" height="19" rx="9.5" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
          <text x="190" y="191.5" textAnchor="middle" fill="var(--illus-ink)" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)">A-FRAME • TOIT SYMÉTRIQUE SOUS FAÎTAGE</text>
        </>
      )}

      {id === 'lean-to' && (
        <>
          <g stroke="var(--illus-ink)" strokeWidth="1.6">
            <rect x="48" y="20" width="20" height="144" rx="2" fill="var(--illus-wood)" />
            <rect x="60" y="20" width="8" height="144" fill="var(--illus-wood-shade)" stroke="none" />
            <rect x="48" y="20" width="20" height="144" rx="2" fill="none" />

            <rect x="236" y="20" width="20" height="144" rx="2" fill="var(--illus-wood)" />
            <rect x="248" y="20" width="8" height="144" fill="var(--illus-wood-shade)" stroke="none" />
            <rect x="236" y="20" width="20" height="144" rx="2" fill="none" />
          </g>

          {/* Ligne de faîte */}
          <line x1="58" y1="54" x2="246" y2="54" stroke="var(--illus-ink)" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="58" y1="54" x2="246" y2="54" stroke="var(--illus-rope)" strokeWidth="2.4" strokeLinecap="round" />

          {/* Pan incliné vers le vent + ombre interne */}
          <polygon points="74,54 230,54 192,161 36,161" fill="var(--illus-fabric)" stroke="var(--illus-ink)" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="74,54 152,54 114,161 36,161" fill="var(--illus-fabric-shade)" opacity="0.35" />
          <line x1="48" y1="154" x2="40" y2="174" stroke="var(--illus-ink)" strokeWidth="3" strokeLinecap="round" />
          <line x1="196" y1="154" x2="188" y2="174" stroke="var(--illus-ink)" strokeWidth="3" strokeLinecap="round" />

          {/* Vecteurs vent sur le dos */}
          <g stroke="var(--illus-rope-2)" strokeWidth="2" fill="none" markerEnd={`url(#${uid}-arrow)`}>
            <path d="M8 94 L42 94" />
            <path d="M8 116 L36 116" />
          </g>
          <text x="10" y="83" fill="var(--illus-rope-2)" fontSize="8.8" fontWeight="800" fontFamily="var(--font-mono)">VENT</text>

          {/* Foyer devant à 2-3 m + réflexion thermique */}
          <line x1="308" y1="162" x2="340" y2="162" stroke="var(--illus-wood-shade)" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M324 126 C334 138 337 149 331 158 C327 162 321 162 317 158 C311 149 314 138 324 126 Z" fill="var(--illus-flame)" stroke="var(--illus-ink)" strokeWidth="1.4" />
          <path d="M324 140 C329 147 330 153 327 157 C325 159 323 159 321 157 C318 153 319 147 324 140 Z" fill="var(--illus-flame-core)" />
          <path d="M298 134 Q256 104 202 114" fill="none" stroke="var(--illus-flame)" strokeWidth="2" strokeDasharray="4 3" markerEnd={`url(#${uid}-arrow-warm)`} />
          <text x="275" y="152" textAnchor="middle" fill="var(--illus-ink-soft)" fontSize="8.2" fontFamily="var(--font-mono)">2–3 m</text>

          <rect x="64" y="179" width="252" height="19" rx="9.5" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
          <text x="190" y="191.5" textAnchor="middle" fill="var(--illus-ink)" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)">APPENTIS • DOS AU VENT + RÉFLEXION FEU</text>
        </>
      )}

      {id === 'diamond' && (
        <>
          <g stroke="var(--illus-ink)" strokeWidth="1.6">
            <rect x="26" y="18" width="20" height="146" rx="2" fill="var(--illus-wood)" />
            <rect x="38" y="18" width="8" height="146" fill="var(--illus-wood-shade)" stroke="none" />
            <rect x="26" y="18" width="20" height="146" rx="2" fill="none" />

            <rect x="334" y="18" width="20" height="146" rx="2" fill="var(--illus-wood)" />
            <rect x="346" y="18" width="8" height="146" fill="var(--illus-wood-shade)" stroke="none" />
            <rect x="334" y="18" width="20" height="146" rx="2" fill="none" />
          </g>

          {/* Ligne de faîte */}
          <line x1="36" y1="52" x2="344" y2="52" stroke="var(--illus-ink)" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="36" y1="52" x2="344" y2="52" stroke="var(--illus-rope)" strokeWidth="2.4" strokeLinecap="round" />

          {/* Hamac suspendu dessous */}
          <path d="M46 84 Q190 144 334 84" fill="none" stroke="var(--illus-ink-soft)" strokeWidth="2.4" />
          <path d="M100 104 Q190 140 280 104 Q190 124 100 104 Z" fill="var(--illus-ground)" stroke="var(--illus-ink)" strokeWidth="1.6" />

          {/* Tarp en pointe de diamant (diagonale) */}
          <polygon points="62,52 190,114 318,52 190,32" fill="var(--illus-fabric)" fillOpacity="0.92" stroke="var(--illus-ink)" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="62,52 190,114 318,52" fill="var(--illus-fabric-shade)" opacity="0.28" />
          <line x1="62" y1="52" x2="318" y2="52" stroke="var(--illus-ink)" strokeWidth="1.2" strokeDasharray="4 3" />

          {/* Hauban latéral + piquet */}
          <line x1="190" y1="114" x2="190" y2="167" stroke="var(--illus-rope-2)" strokeWidth="2.2" strokeDasharray="4 2" />
          <line x1="186" y1="158" x2="194" y2="176" stroke="var(--illus-ink)" strokeWidth="3.2" strokeLinecap="round" />

          <rect x="64" y="179" width="252" height="19" rx="9.5" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
          <text x="190" y="191.5" textAnchor="middle" fill="var(--illus-ink)" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)">DIAGONALE 4,2 m • 2 PIQUETS SEULEMENT</text>
        </>
      )}

      {id === 'plow-point' && (
        <>
          {isOuvert ? (
            /* Milieu ouvert / Désert : Bâton de marche planté + rocher d'ancrage */
            <g>
              <line x1="252" y1="54" x2="294" y2="162" stroke="var(--illus-ink)" strokeWidth="6" strokeLinecap="round" />
              <line x1="252" y1="54" x2="294" y2="162" stroke="var(--illus-wood)" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="252" y1="54" x2="328" y2="158" stroke="var(--illus-rope)" strokeWidth="2.2" />
              <ellipse cx="330" cy="158" rx="14" ry="8" fill="var(--illus-wood-shade)" stroke="var(--illus-ink)" strokeWidth="1.5" />
            </g>
          ) : (
            /* Milieu arboré : 1 seul tronc */
            <g stroke="var(--illus-ink)" strokeWidth="1.6">
              <rect x="292" y="18" width="22" height="146" rx="2" fill="var(--illus-wood)" />
              <rect x="305" y="18" width="9" height="146" fill="var(--illus-wood-shade)" stroke="none" />
              <rect x="292" y="18" width="22" height="146" rx="2" fill="none" />
              <line x1="246" y1="56" x2="303" y2="46" stroke="var(--illus-ink)" strokeWidth="4.4" strokeLinecap="round" />
              <line x1="246" y1="56" x2="303" y2="46" stroke="var(--illus-rope)" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          )}

          {/* Pyramide aérodynamique */}
          <polygon points="246,56 54,159 224,169" fill="var(--illus-fabric)" stroke="var(--illus-ink)" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="246,56 224,169 278,148" fill="var(--illus-fabric-shade)" stroke="var(--illus-ink)" strokeWidth="1.6" strokeLinejoin="round" />

          {/* Vecteurs vent fort */}
          <g stroke="var(--illus-rope-2)" strokeWidth="2" fill="none" markerEnd={`url(#${uid}-arrow)`}>
            <path d="M12 94 L82 94" />
            <path d="M12 116 L66 116" />
          </g>
          <text x="14" y="83" fill="var(--illus-rope-2)" fontSize="8.8" fontWeight="800" fontFamily="var(--font-mono)">VENT FORT</text>

          {/* Points d'ancrage au sol */}
          <circle cx="54" cy="159" r="4.2" fill="var(--illus-rope)" stroke="var(--illus-ink)" strokeWidth="1.5" />
          <circle cx="224" cy="169" r="4.2" fill="var(--illus-rope)" stroke="var(--illus-ink)" strokeWidth="1.5" />
          <circle cx="278" cy="148" r="4.2" fill="var(--illus-rope)" stroke="var(--illus-ink)" strokeWidth="1.5" />

          <rect x="52" y="179" width="276" height="19" rx="9.5" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
          <text x="190" y="191.5" textAnchor="middle" fill="var(--illus-ink)" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)">
            {isOuvert ? 'BÂTON + PIERRES • 3 CÔTÉS COUPE-VENT' : '1 SEUL ARBRE • ABRI TEMPÊTE 3 CÔTÉS'}
          </text>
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

        <TarpDiagram id={active.id} bivEnv={bivEnv} />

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
