import React from 'react';

interface Props {
  knotId: string;
  stepIndex: number; // 0..3
}

type RopeColor = 'orange' | 'green' | 'blue' | 'gold';

const PALETTE: Record<RopeColor, { edge: string; main: string; braid: string; tip: string }> = {
  orange: { edge: '#9a3412', main: '#fb923c', braid: '#ffedd5', tip: '#7c2d12' },
  green: { edge: '#065f46', main: '#34d399', braid: '#d1fae5', tip: '#064e3b' },
  blue: { edge: '#075985', main: '#38bdf8', braid: '#e0f2fe', tip: '#0c4a6e' },
  gold: { edge: '#92400e', main: '#fbbf24', braid: '#fef3c7', tip: '#78350f' }
};

const BG_COLOR = '#09120c';

/**
 * Segment de corde en relief avec effet paracorde tressée + halo de découpe sombre
 * permettant de distinguer IMMÉDIATEMENT quel brin passe DESSUS et quel brin passe DESSOUS.
 */
const Rope: React.FC<{
  d: string;
  color: RopeColor;
  w?: number;
  halo?: boolean;
  dim?: boolean;
  dashed?: boolean;
}> = ({ d, color, w = 10.5, halo = true, dim = false, dashed = false }) => {
  const pal = PALETTE[color];
  return (
    <g opacity={dim ? 0.42 : 1}>
      {halo && !dim && (
        <path
          d={d}
          fill="none"
          stroke={BG_COLOR}
          strokeWidth={w + 7}
          strokeLinecap="butt"
          strokeLinejoin="round"
        />
      )}
      <path
        d={d}
        fill="none"
        stroke={pal.edge}
        strokeWidth={w + 2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '5 5' : undefined}
      />
      <path
        d={d}
        fill="none"
        stroke={pal.main}
        strokeWidth={w - 1}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '5 5' : undefined}
      />
      {!dashed && (
        <path
          d={d}
          fill="none"
          stroke={pal.braid}
          strokeWidth={Math.max(2.2, w * 0.36)}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1.8 6.8"
          strokeOpacity={0.62}
        />
      )}
    </g>
  );
};

/** Embout thermique / surliure pour repérer d'un coup d'œil l'extrémité du brin libre */
const RopeTip: React.FC<{ x: number; y: number; color: RopeColor }> = ({ x, y, color }) => (
  <g>
    <circle cx={x} cy={y} r="6.2" fill={PALETTE[color].tip} stroke="#fde68a" strokeWidth="1.6" />
    <circle cx={x} cy={y} r="2.2" fill="#fef3c7" />
  </g>
);

/** Flèche de mouvement claire avec pointe triangulaire */
const FlowArrow: React.FC<{ d: string; color?: string }> = ({ d, color = '#fde047' }) => {
  const markerId =
    color === '#fb7185'
      ? 'arr-rose'
      : color === '#6ee7b7'
        ? 'arr-green'
        : color === '#7dd3fc'
          ? 'arr-sky'
          : 'arr-amber';
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      markerEnd={`url(#${markerId})`}
    />
  );
};

/** Tronc d'arbre texturé (dégradé cylindrique + lignes d'écorce) */
const TreeTrunk: React.FC<{ x: number; y?: number; w?: number; h?: number; label?: string }> = ({
  x,
  y = 14,
  w = 38,
  h = 166,
  label
}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill="url(#barkGrad)" stroke="#3b2314" strokeWidth="2" />
    {/* Bark texture lines */}
    <path
      d={`M${x + 8} ${y + 12} Q${x + 11} ${y + h * 0.4} ${x + 7} ${y + h - 14}
          M${x + w * 0.48} ${y + 8} Q${x + w * 0.42} ${y + h * 0.55} ${x + w * 0.52} ${y + h - 10}
          M${x + w - 9} ${y + 18} Q${x + w - 12} ${y + h * 0.6} ${x + w - 8} ${y + h - 16}`}
      fill="none"
      stroke="#361f12"
      strokeWidth="1.6"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />
    {/* Subtle specular highlight on left edge */}
    <line
      x1={x + 4}
      y1={y + 10}
      x2={x + 4}
      y2={y + h - 10}
      stroke="#b07d56"
      strokeWidth="1.5"
      strokeOpacity="0.35"
      strokeLinecap="round"
    />
    {label && (
      <g>
        <rect x={x - 6} y={y + h + 4} width={w + 12} height={16} rx={8} fill="#142318" stroke="#36533e" strokeWidth="1" />
        <text x={x + w / 2} y={y + h + 15} textAnchor="middle" fill="#b7cab9" fontSize="8.5" fontWeight="700">
          {label}
        </text>
      </g>
    )}
  </g>
);

/** Piquet de tente réaliste planté en biais */
const TentStake: React.FC<{ x?: number; y?: number }> = ({ x = 318, y = 40 }) => (
  <g transform={`translate(${x}, ${y}) rotate(14)`}>
    <path
      d="M-7 0 L7 0 L6 106 L0 124 L-6 106 Z"
      fill="url(#stakeGrad)"
      stroke="#713f12"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Notch for cord */}
    <path d="M-7 34 L-2 40 L-7 46" fill="#09120c" stroke="#713f12" strokeWidth="1.4" />
    {/* Ground patch */}
    <ellipse cx="0" cy="112" rx="22" ry="5" fill="#183020" opacity="0.85" />
  </g>
);

/** Perche en bois cylindrique */
const WoodPole: React.FC<{ x: number; y: number; w: number; h: number; horizontal?: boolean }> = ({
  x,
  y,
  w,
  h,
  horizontal = false
}) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={horizontal ? h / 2 : w / 2}
      fill={horizontal ? 'url(#poleHGrad)' : 'url(#barkGrad)'}
      stroke="#3b2314"
      strokeWidth="2"
    />
    {horizontal ? (
      <path
        d={`M${x + 16} ${y + h * 0.34} Q${x + w * 0.5} ${y + h * 0.25} ${x + w - 16} ${y + h * 0.38}
            M${x + 24} ${y + h * 0.7} Q${x + w * 0.55} ${y + h * 0.78} ${x + w - 22} ${y + h * 0.66}`}
        fill="none"
        stroke="#3b2314"
        strokeWidth="1.4"
        strokeOpacity="0.55"
      />
    ) : (
      <path
        d={`M${x + w * 0.3} ${y + 14} Q${x + w * 0.24} ${y + h * 0.5} ${x + w * 0.34} ${y + h - 14}
            M${x + w * 0.68} ${y + 20} Q${x + w * 0.74} ${y + h * 0.55} ${x + w * 0.65} ${y + h - 16}`}
        fill="none"
        stroke="#3b2314"
        strokeWidth="1.4"
        strokeOpacity="0.55"
      />
    )}
  </g>
);

/** Pastille de légende discrète en bas du schéma */
const StepCaption: React.FC<{ text: string; tone?: 'amber' | 'green' | 'rose' | 'sky' }> = ({
  text,
  tone = 'amber'
}) => {
  const colors = {
    amber: { border: '#f59e0b', fill: '#fde68a' },
    green: { border: '#34d399', fill: '#a7f3d0' },
    rose: { border: '#fb7185', fill: '#fecdd3' },
    sky: { border: '#38bdf8', fill: '#bae6fd' }
  }[tone];
  return (
    <g>
      <rect
        x="26"
        y="191"
        width="328"
        height="22"
        rx="11"
        fill="#0d1a12"
        stroke={colors.border}
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <text x="190" y="205.5" textAnchor="middle" fill={colors.fill} fontSize="10.2" fontWeight="700">
        {text}
      </text>
    </g>
  );
};

/** Micro badge DESSUS / DESSOUS sur un croisement clé */
const MicroTag: React.FC<{ x: number; y: number; text: string; color?: string }> = ({
  x,
  y,
  text,
  color = '#fde68a'
}) => (
  <g>
    <rect x={x - 24} y={y - 8} width="48" height="15" rx="7.5" fill="#09120c" fillOpacity="0.92" stroke={color} strokeWidth="1" />
    <text x={x} y={y + 2.8} textAnchor="middle" fill={color} fontSize="7.4" fontWeight="800" letterSpacing="0.04em">
      {text}
    </text>
  </g>
);

export const KnotStepDiagram: React.FC<Props> = ({ knotId, stepIndex }) => {
  const isTwoRopeKnot = knotId === 'double-fisherman' || knotId === 'sheet-bend';

  const renderArt = () => {
    switch (knotId) {
      /* =====================================================================
         1. NŒUD SIBÉRIEN (EVENK HITCH) — Vrais passages DESSUS / DESSOUS
         ===================================================================== */
      case 'siberian-hitch':
        return (
          <>
            {/* Arrière de l'arbre (occulté par le tronc) */}
            <Rope d="M 38 72 C 18 82 18 118 38 130" color="green" w={10} halo={false} dim dashed />
            <TreeTrunk x={34} y={14} w={38} h={154} label="ARBRE 1" />

            {stepIndex === 0 && (
              <>
                <Rope d="M 72 72 L 356 72" color="green" />
                <Rope d="M 72 130 L 234 130" color="orange" />
                <RopeTip x={234} y={130} color="orange" />
                <FlowArrow d="M 122 148 L 210 148" />
                <text x="166" y="164" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">
                  Brin libre (~40 cm)
                </text>
                <text x="298" y="59" textAnchor="middle" fill="#6ee7b7" fontSize="9.2" fontWeight="700">
                  Dormant → Arbre 2
                </text>
                <StepCaption text="1. Contourne le tronc et garde ~40 cm de brin libre en bas" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* DESSOUS le dormant vert : le brin orange plonge derrière y=72 à x=212 */}
                <Rope d="M 212 52 C 224 72 214 108 184 114 C 160 118 144 106 144 92" color="orange" halo={false} />
                {/* DORMANT VERT : coupe nettement AU-DESSUS du passage descendant à x=214 ! */}
                <Rope d="M 72 72 L 356 72" color="green" />
                {/* DESSUS le dormant vert : le brin orange monte de 72,130 et passe DEVANT le vert à x=150 ! */}
                <Rope d="M 72 130 C 118 130 132 76 156 50 C 176 28 202 32 212 52" color="orange" />
                {/* Retour du brin libre qui ressort devant vers le bas-droite */}
                <Rope d="M 144 92 C 144 76 168 84 206 112 L 266 142" color="orange" />
                <RopeTip x={266} y={142} color="orange" />

                {/* Micro-repères sans ambiguïté */}
                <MicroTag x={132} y={48} text="DESSUS" color="#fdba74" />
                <MicroTag x={242} y={54} text="DESSOUS" color="#6ee7b7" />
                <FlowArrow d="M 186 24 C 216 24 232 42 232 62" />
                <StepCaption text="2. Passe DESSUS le dormant, puis plonge DESSOUS pour former le 8" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* Arrière de la boucle derrière le dormant vert */}
                <Rope d="M 196 54 C 206 74 198 106 172 110" color="orange" halo={false} />
                {/* Dormant vert (passe au-dessus du brin arrière) */}
                <Rope d="M 72 72 L 356 72" color="green" />
                {/* Ganse (boucle doublée) qui s'enfile PAR-DESSOUS le col supérieur de la boucle */}
                <Rope d="M 172 110 C 198 110 218 140 248 138 C 272 136 270 112 246 112 C 216 112 192 94 164 82" color="gold" w={10} />
                {/* Avant de la boucle qui passe AU-DESSUS du dormant et de la ganse */}
                <Rope d="M 72 130 C 112 130 124 80 146 52 C 164 32 188 36 196 54" color="orange" />
                {/* Bout libre pendant depuis la ganse */}
                <Rope d="M 248 138 L 308 158" color="orange" w={9.5} />
                <RopeTip x={308} y={158} color="orange" />

                <FlowArrow d="M 232 94 L 194 84" />
                <MicroTag x={252} y={96} text="GANSE" color="#fde047" />
                <StepCaption text="3. Plie le brin libre en ganse et glisse-la dans la boucle" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                {/* Dormant vert tendu */}
                <Rope d="M 72 86 L 356 86" color="green" />
                {/* Nœud serré contre le tronc (tours derrière puis devant) */}
                <Rope d="M 72 116 C 84 116 92 66 108 66 C 122 66 122 108 104 108" color="orange" />
                <Rope d="M 90 66 C 90 108 108 108 118 86" color="orange" />
                {/* Boucle de largage rapide (ganse) */}
                <Rope d="M 118 86 C 148 86 164 128 138 132 C 118 134 114 108 128 100" color="gold" w={10} />
                {/* Queue de largage */}
                <Rope d="M 138 132 L 222 152" color="orange" />
                <RopeTip x={222} y={152} color="orange" />

                <FlowArrow d="M 272 68 L 336 68" color="#6ee7b7" />
                <text x="304" y="58" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="700">
                  Serrer
                </text>
                <FlowArrow d="M 184 162 L 246 174" color="#fb7185" />
                <StepCaption text="4. Serré contre l'arbre • Tire sur le bout libre = largage en 1 sec !" tone="rose" />
              </>
            )}
          </>
        );

      /* =====================================================================
         2. NŒUD DE CAMIONNEUR (TRUCKER'S HITCH)
         ===================================================================== */
      case 'truckers-hitch':
        return (
          <>
            {/* Partie arrière de la corde derrière l'arbre 2 */}
            {stepIndex >= 1 && (
              <Rope d="M 336 74 C 356 82 356 116 336 124" color="orange" w={9.5} halo={false} dim dashed />
            )}
            <TreeTrunk x={302} y={14} w={38} h={154} label="ARBRE 2" />

            {stepIndex === 0 && (
              <>
                {/* Dormant + boucle-poulie avec vrai croisement dessus/dessous */}
                <Rope d="M 16 86 L 128 86 C 144 86 154 66 138 60 C 122 54 112 72 118 96" color="green" />
                {/* Boucle qui sort du col */}
                <Rope d="M 118 96 C 126 122 174 116 174 88 C 174 66 146 68 134 86" color="green" />
                {/* Brin libre qui repart vers la droite */}
                <Rope d="M 134 86 L 266 86" color="orange" />
                <RopeTip x={266} y={86} color="orange" />

                <circle cx="148" cy="88" r="32" fill="none" stroke="#fde047" strokeWidth="1.8" strokeDasharray="4 3" />
                <text x="148" y="45" textAnchor="middle" fill="#6ee7b7" fontSize="9.8" fontWeight="700">
                  Boucle-poulie (~60 cm)
                </text>
                <StepCaption text="1. Crée une boucle-poulie sur le dormant à ~60 cm du 2e arbre" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                <Rope d="M 16 82 L 130 82" color="green" />
                <Rope d="M 124 82 C 124 110 166 110 166 82 C 166 56 124 56 124 82" color="green" />
                <Rope d="M 166 82 L 302 82" color="orange" />
                {/* Retour après contournement derrière l'arbre 2 */}
                <Rope d="M 302 124 L 198 124" color="orange" />
                <RopeTip x={198} y={124} color="orange" />

                <FlowArrow d="M 278 142 L 208 142" />
                <StepCaption text="2. Contourne le 2e arbre et ramène le brin libre vers la poulie" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* Dormant et arrière de la boucle-poulie */}
                <Rope d="M 16 80 L 128 80" color="green" />
                <Rope d="M 128 80 C 128 56 168 56 168 80" color="green" halo={false} />
                {/* Brin orange qui entre PAR-DESSOUS la boucle-poulie puis remonte */}
                <Rope d="M 168 80 L 302 80" color="orange" />
                <Rope d="M 302 122 L 160 100 C 146 96 142 84 150 76" color="orange" />
                {/* Avant de la boucle-poulie qui coupe AU-DESSUS du brin orange qui passe dedans */}
                <Rope d="M 128 80 C 128 106 168 106 168 80" color="green" />
                {/* Brin orange qui ressort AU-DESSUS pour tirer très fort vers la droite ! */}
                <Rope d="M 150 76 C 158 72 178 108 264 154" color="orange" />
                <RopeTip x={264} y={154} color="orange" />

                <FlowArrow d="M 188 134 L 254 166" />
                <MicroTag x={148} y={44} text="PALAN 3:1" color="#fde047" />
                <StepCaption text="3. Enfile dans la poulie et tire fort vers l'arbre (effet palan 3:1 !)" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                {/* Ligne tendue double */}
                <Rope d="M 16 80 L 126 80" color="green" />
                <Rope d="M 126 80 C 126 60 160 60 160 80 C 160 100 126 100 126 80" color="green" />
                <Rope d="M 160 76 L 302 76" color="orange" w={9} />
                <Rope d="M 302 106 L 160 92" color="orange" w={9} />

                {/* 2 demi-clés gansées (passages dessous puis dessus les deux brins) */}
                <Rope d="M 180 62 C 180 112 196 112 196 66" color="gold" w={9} halo={false} />
                <Rope d="M 176 96 C 176 62 188 62 188 108" color="gold" w={9.5} />
                <Rope d="M 194 98 C 194 64 208 64 208 108" color="gold" w={9.5} />
                {/* Ganse de largage rapide */}
                <Rope d="M 208 108 C 228 118 228 148 206 146 C 188 144 192 122 204 114" color="gold" w={9} />
                <Rope d="M 218 144 L 266 164" color="orange" w={9} />
                <RopeTip x={266} y={164} color="orange" />

                <FlowArrow d="M 234 168 L 274 176" color="#fb7185" />
                <StepCaption text="4. Verrouille par 2 demi-clés gansées (largage rapide)" tone="green" />
              </>
            )}
          </>
        );

      /* =====================================================================
         3. NŒUD DE PRUSIK (PRUSIK HITCH)
         ===================================================================== */
      case 'prusik':
        return (
          <>
            {stepIndex === 0 && (
              <>
                {/* Arrière de l'anneau orange derrière la ridgeline verte */}
                <Rope d="M 156 54 C 156 26 224 26 224 54 L 224 146" color="orange" w={9} halo={false} />
                {/* Ridgeline verte qui coupe DEVANT le brin arrière */}
                <Rope d="M 18 76 L 362 76" color="green" w={12} />
                {/* Devant de l'anneau orange qui passe DEVANT la ridgeline */}
                <Rope d="M 156 54 L 156 146 C 156 172 224 172 224 146" color="orange" w={9} />

                <text x="312" y="60" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">
                  Ridgeline
                </text>
                <FlowArrow d="M 190 156 L 190 100" />
                <StepCaption text="1. Pose un anneau fermé à cheval sur la ligne de faîte" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* Arrière des 2 spires derrière la ridgeline */}
                <Rope d="M 166 54 C 166 42 214 42 214 54" color="orange" w={9} halo={false} />
                <Rope d="M 168 54 L 168 92 M 212 54 L 212 92" color="orange" w={9} halo={false} />
                {/* Ridgeline verte */}
                <Rope d="M 18 76 L 362 76" color="green" w={12} />
                {/* Spires avant qui croisent DEVANT la ridgeline */}
                <Rope d="M 164 58 L 164 96" color="orange" w={9.5} />
                <Rope d="M 216 58 L 216 96" color="orange" w={9.5} />
                {/* Boucle qui passe DANS le col */}
                <Rope d="M 176 92 C 176 162 204 162 204 92" color="orange" w={9.5} />
                {/* Pont horizontal devant la boucle (tête d'alouette) */}
                <Rope d="M 160 94 L 220 94" color="gold" w={9.5} />

                <FlowArrow d="M 190 120 L 190 154" />
                <StepCaption text="2. 1er passage à travers la boucle (tête d'alouette)" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* Arrière des 3 tours derrière la ridgeline */}
                {[142, 156, 170, 210, 224, 238].map((x) => (
                  <Rope key={`b-${x}`} d={`M ${x} 54 L ${x} 96`} color="orange" w={8.5} halo={false} />
                ))}
                {/* Ridgeline verte */}
                <Rope d="M 18 76 L 362 76" color="green" w={12} />
                {/* 3 spires gauches + 3 spires droites DEVANT la ridgeline */}
                {[142, 156, 170, 210, 224, 238].map((x) => (
                  <Rope key={`f-${x}`} d={`M ${x} 58 L ${x} 92`} color="orange" w={8.5} />
                ))}
                {/* Boucle pendante passant derrière le pont */}
                <Rope d="M 178 90 C 178 164 202 164 202 90" color="orange" w={9.5} />
                {/* Pont central horizontal qui verrouille les 3 tours */}
                <Rope d="M 136 93 L 244 93" color="gold" w={9.5} />

                <MicroTag x={190} y={42} text="3 TOURS" color="#fde047" />
                <StepCaption text="3. Refais 2 tours intérieurs (3 tours complets bien rangés)" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                <Rope d="M 18 76 L 362 76" color="green" w={12} />
                {[146, 158, 170, 210, 222, 234].map((x) => (
                  <Rope key={`d-${x}`} d={`M ${x} 59 L ${x} 91`} color="orange" w={8.5} />
                ))}
                <Rope d="M 180 90 C 180 152 200 152 200 90" color="orange" w={9.5} />
                <Rope d="M 140 92 L 240 92" color="gold" w={9.5} />

                {/* Flèches coulisser / bloquer */}
                <FlowArrow d="M 122 52 L 82 52" color="#6ee7b7" />
                <FlowArrow d="M 258 52 L 298 52" color="#6ee7b7" />
                <text x="102" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="700">
                  Coulisse
                </text>
                <text x="278" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="700">
                  Coulisse
                </text>
                <FlowArrow d="M 190 150 L 190 180" color="#fb7185" />
                <text x="234" y="169" fill="#fda4af" fontSize="9.2" fontWeight="700">
                  Bloque net !
                </text>
                <StepCaption text="4. Pousse le nœud = coulisse • Tire la boucle = bloque !" tone="green" />
              </>
            )}
          </>
        );

      /* =====================================================================
         4. NŒUD DE TENDEUR (TAUT-LINE HITCH)
         ===================================================================== */
      case 'tautline-hitch':
        return (
          <>
            {/* Arrière autour du piquet */}
            <Rope d="M 316 84 C 340 86 340 124 310 126" color="orange" w={9.5} halo={false} dim dashed />
            <TentStake x={316} y={36} />

            {stepIndex === 0 && (
              <>
                <Rope d="M 18 84 L 314 84" color="green" />
                <Rope d="M 310 126 L 154 126" color="orange" />
                <RopeTip x={154} y={126} color="orange" />
                <FlowArrow d="M 254 146 L 176 146" />
                <text x="64" y="68" fill="#6ee7b7" fontSize="9.5" fontWeight="700">
                  ← Vers le tarp
                </text>
                <StepCaption text="1. Contourne le piquet et ramène le brin libre sous le dormant" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* Parties arrière des 2 tours derrière le dormant vert */}
                <Rope d="M 212 66 L 212 106 M 190 66 L 190 106" color="orange" w={9.5} halo={false} />
                {/* Dormant vert (coupe DEVANT les parties arrière) */}
                <Rope d="M 18 84 L 314 84" color="green" />
                {/* Retour du piquet + 2 spires DEVANT le dormant (à l'intérieur de la boucle) */}
                <Rope d="M 310 126 L 222 126 C 206 126 206 64 218 64" color="orange" w={9.5} />
                <Rope d="M 210 104 C 194 114 184 64 196 64" color="orange" w={9.5} />
                <Rope d="M 188 104 L 152 126" color="orange" w={9.5} />
                <RopeTip x={152} y={126} color="orange" />

                <MicroTag x={202} y={46} text="2 TOURS DEDANS" color="#fde047" />
                <StepCaption text="2. Enroule 2 tours complets à l'INTÉRIEUR de la boucle" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* Parties arrière derrière le dormant */}
                <Rope d="M 220 68 L 220 102 M 202 68 L 202 102 M 148 68 L 148 102" color="orange" w={9.5} halo={false} />
                {/* Dormant vert */}
                <Rope d="M 18 84 L 314 84" color="green" />
                {/* Retour + 2 tours intérieurs devant */}
                <Rope d="M 310 126 L 228 126 C 216 126 216 66 224 66" color="orange" w={9.5} />
                <Rope d="M 216 102 C 202 108 198 66 206 66" color="orange" w={9.5} />
                {/* Queue qui passe SOUS son propre pont (à gauche) */}
                <Rope d="M 148 102 C 148 122 128 134 102 134" color="gold" w={9.5} halo={false} />
                {/* Pont extérieur qui passe PAR-DESSUS les 2 tours puis DEVANT le dormant */}
                <Rope d="M 196 104 C 174 118 158 64 146 66 C 138 68 138 106 154 110" color="gold" w={9.5} />
                <RopeTip x={102} y={134} color="gold" />

                <MicroTag x={148} y={44} text="1 TOUR DEHORS" color="#fde047" />
                <StepCaption text="3. Ajoute 1 demi-clé à l'EXTÉRIEUR (côté tarp) dans le même sens" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                <Rope d="M 18 84 L 314 84" color="green" />
                <Rope d="M 310 122 L 226 122 C 214 122 214 68 220 68" color="orange" w={9.5} />
                {[216, 202, 174].map((x) => (
                  <Rope key={x} d={`M ${x} 67 L ${x} 102`} color="orange" w={9.5} />
                ))}
                <Rope d="M 174 102 L 138 122" color="gold" w={9} />
                <RopeTip x={138} y={122} color="gold" />

                <FlowArrow d="M 152 46 L 106 46" color="#7dd3fc" />
                <FlowArrow d="M 234 46 L 278 46" color="#7dd3fc" />
                <text x="195" y="40" textAnchor="middle" fill="#bae6fd" fontSize="9.2" fontWeight="700">
                  Coulisse &amp; retend
                </text>
                <StepCaption text="4. Serre les spires et fais coulisser pour régler la tension" tone="sky" />
              </>
            )}
          </>
        );

      /* =====================================================================
         5. NŒUD DE MIDSHIPMAN (MIDSHIPMAN'S HITCH — VERROU EN TENTE)
         ===================================================================== */
      case 'midshipman-hitch':
        return (
          <>
            <Rope d="M 316 84 C 340 86 340 124 310 126" color="orange" w={9.5} halo={false} dim dashed />
            <TentStake x={316} y={36} />

            {stepIndex === 0 && (
              <>
                <Rope d="M 18 84 L 314 84" color="green" />
                <Rope d="M 310 126 L 154 126" color="orange" />
                <RopeTip x={154} y={126} color="orange" />
                <FlowArrow d="M 254 146 L 176 146" />
                <StepCaption text="1. Contourne le piquet et ramène le brin libre sous le dormant" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* 1er tour derrière le dormant */}
                <Rope d="M 218 66 L 218 106" color="orange" w={9.5} halo={false} />
                <Rope d="M 18 84 L 314 84" color="green" />
                {/* 1er tour devant le dormant */}
                <Rope d="M 310 126 L 228 126 C 212 126 210 66 222 66" color="orange" w={9.5} />
                <Rope d="M 214 104 L 166 132" color="orange" w={9.5} />
                <RopeTip x={166} y={132} color="orange" />

                <MicroTag x={218} y={46} text="1ER TOUR" color="#fdba74" />
                <StepCaption text="2. Fais un 1er tour complet autour du dormant dans la boucle" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* Parties derrière le dormant */}
                <Rope d="M 222 66 L 222 104 M 196 66 L 196 106" color="orange" w={9.5} halo={false} />
                <Rope d="M 18 84 L 314 84" color="green" />
                {/* 1er tour devant */}
                <Rope d="M 310 126 L 230 126 C 218 126 218 66 226 66" color="orange" w={9.5} />
                {/* 2e tour QUI CROISE PAR-DESSUS le 1er tour (verrou autobloquant !) */}
                <Rope d="M 218 104 C 198 112 188 64 202 64 C 216 64 232 94 210 116 L 164 134" color="gold" w={10} />
                <RopeTip x={164} y={134} color="gold" />

                <circle cx="214" cy="92" r="24" fill="none" stroke="#fde047" strokeWidth="1.8" strokeDasharray="3 2" />
                <MicroTag x={208} y={44} text="PINCE LE 1ER" color="#fde047" />
                <StepCaption text="3. Le 2e tour passe PAR-DESSUS le 1er pour le verrouiller !" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                <Rope d="M 18 84 L 314 84" color="green" />
                <Rope d="M 310 122 L 228 122 C 216 122 216 68 222 68" color="orange" w={9.5} />
                <Rope d="M 220 68 L 220 100" color="orange" w={9.5} />
                {/* Verrou croisé + demi-clé extérieure */}
                <Rope d="M 198 68 C 210 74 224 94 206 104" color="gold" w={9.5} />
                <Rope d="M 172 68 L 172 102 L 136 122" color="orange" w={9.5} />
                <RopeTip x={136} y={122} color="orange" />

                <FlowArrow d="M 148 46 L 104 46" color="#7dd3fc" />
                <FlowArrow d="M 238 46 L 282 46" color="#7dd3fc" />
                <StepCaption text="4. Demi-clé extérieure : ne glisse pas même sur paracorde humide" tone="green" />
              </>
            )}
          </>
        );

      /* =====================================================================
         6. NŒUD DE CHAISE (BOWLINE) — « Le serpent, le puits et l'arbre »
         ===================================================================== */
      case 'bowline':
        return (
          <>
            {stepIndex === 0 && (
              <>
                {/* Arbre (dormant vertical) — passe DESSOUS le croisement du puits */}
                <Rope d="M 142 16 L 142 116" color="green" />
                {/* Petite boucle (le puits) : le brin inférieur passe DESSUS le dormant ! */}
                <Rope d="M 142 116 C 142 168 242 168 242 126" color="orange" />
                <Rope d="M 142 64 C 192 64 192 104 142 104 C 122 104 126 84 142 84" color="green" />
                <RopeTip x={242} y={126} color="orange" />

                <text x="100" y="34" textAnchor="middle" fill="#6ee7b7" fontSize="9.2" fontWeight="700">
                  L’arbre
                </text>
                <text x="218" y="86" textAnchor="middle" fill="#6ee7b7" fontSize="9.2" fontWeight="700">
                  « Le puits »
                </text>
                <MicroTag x={110} y={96} text="DESSUS" color="#6ee7b7" />
                <StepCaption text="1. Forme le « puits » en croisant le brin du bas DESSUS le dormant" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* Dormant vertical */}
                <Rope d="M 142 16 L 142 116" color="green" />
                {/* Arrière haut du puits */}
                <Rope d="M 142 64 C 194 64 194 84 194 84" color="green" halo={false} />
                {/* Serpent (brin orange) qui arrive par DESSOUS le bord inférieur du puits ! */}
                <Rope d="M 142 116 C 142 168 244 166 244 128 C 244 102 174 114 168 88" color="orange" />
                {/* Bord avant/bas du puits : coupe AU-DESSUS du serpent qui entre par dessous ! */}
                <Rope d="M 194 84 C 194 104 142 104 134 94" color="green" />
                {/* Le serpent sort par le haut du puits ! */}
                <Rope d="M 168 88 L 168 48" color="orange" />
                <RopeTip x={168} y={48} color="orange" />

                <FlowArrow d="M 168 40 L 168 20" />
                <MicroTag x={228} y={84} text="PAR DESSOUS" color="#fde047" />
                <StepCaption text="2. Le serpent sort du puits en passant PAR-DESSOUS la boucle" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* Serpent qui passe DERRIÈRE l'arbre (dessiné AVANT le dormant vert !) */}
                <Rope d="M 168 56 C 168 38 112 38 112 52 C 112 62 124 64 142 64" color="orange" halo={false} />
                {/* Dormant vertical : coupe NETTEMENT AU-DESSUS du serpent qui passe derrière ! */}
                <Rope d="M 142 16 L 142 116" color="green" />
                {/* Partie haute du puits */}
                <Rope d="M 142 66 C 196 66 196 86 196 86" color="green" halo={false} />
                {/* Montée du serpent par dessous */}
                <Rope d="M 142 116 C 142 168 244 166 244 128 C 244 102 174 114 168 88" color="orange" />
                {/* Bord bas du puits au-dessus */}
                <Rope d="M 196 86 C 196 106 142 106 134 94" color="green" />
                {/* Sortie du serpent + contournement devant-gauche de l'arbre */}
                <Rope d="M 168 88 L 168 56" color="orange" />
                <Rope d="M 112 52 C 112 68 158 62 176 74" color="orange" />
                <RopeTip x={176} y={74} color="orange" />

                <MicroTag x={86} y={44} text="DERRIÈRE" color="#6ee7b7" />
                <FlowArrow d="M 122 30 C 102 32 94 48 106 62" />
                <StepCaption text="3. Fais le tour de l'arbre (dormant) en passant PAR DERRIÈRE" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                {/* Serpent derrière l'arbre */}
                <Rope d="M 164 56 C 164 38 114 38 114 52" color="orange" halo={false} />
                {/* Dormant vertical (coupe devant le passage arrière) */}
                <Rope d="M 142 16 L 142 116" color="green" />
                {/* Haut du puits */}
                <Rope d="M 142 66 C 198 66 198 86 198 86" color="green" halo={false} />
                {/* Boucle principale + montée du serpent */}
                <Rope d="M 142 116 C 142 168 244 166 244 128 C 244 102 174 112 164 88" color="orange" />
                {/* Descente finale du serpent dans le puits (PAR-DESSOUS le bord inférieur) */}
                <Rope d="M 178 78 L 178 130" color="orange" halo={false} />
                {/* Bord inférieur du puits : coupe AU-DESSUS des 2 brins parallèles dans le puits ! */}
                <Rope d="M 198 86 C 198 106 142 106 134 94" color="green" />
                {/* Sortie du serpent + retour devant l'arbre et plongée dans le puits */}
                <Rope d="M 164 88 L 164 56" color="orange" />
                <Rope d="M 114 52 C 114 68 178 58 178 78" color="orange" />
                <RopeTip x={178} y={130} color="orange" />

                <FlowArrow d="M 194 108 L 194 134" color="#6ee7b7" />
                <StepCaption text="4. Replonge dans le puits et serre : boucle solide qui ne coince jamais !" tone="green" />
              </>
            )}
          </>
        );

      /* =====================================================================
         7. NŒUD EN HUIT SUR GANSE (FIGURE-EIGHT ON A BIGHT)
         ===================================================================== */
      case 'figure-eight-loop':
        return (
          <>
            {stepIndex === 0 && (
              <>
                <Rope d="M 40 78 L 284 78 C 314 78 314 110 284 110 L 40 110" color="orange" w={10} />
                <FlowArrow d="M 244 58 L 306 58" />
                <text x="166" y="64" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">
                  Corde doublée en ganse (~30 cm)
                </text>
                <StepCaption text="1. Plie la corde en deux pour travailler en double (ganse)" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* Brins dormants doublés (horizontaux en bas) */}
                <Rope d="M 32 126 L 236 126" color="green" w={12} />
                {/* Demi-boucle qui passe AU-DESSUS des brins dormants */}
                <Rope d="M 236 126 C 288 126 288 52 224 52 C 176 52 172 104 162 152" color="orange" w={12} />
                <RopeTip x={162} y={152} color="orange" />

                <MicroTag x={136} y={102} text="DESSUS" color="#fdba74" />
                <FlowArrow d="M 188 156 C 154 162 124 148 118 126" />
                <StepCaption text="2. Croise la ganse AU-DESSUS des deux brins dormants" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* Passage DERRIÈRE les brins dormants (dessiné AVANT le vert !) */}
                <Rope d="M 164 152 C 138 156 120 132 128 96" color="orange" w={12} halo={false} />
                {/* Brins dormants : coupent AU-DESSUS du passage arrière ! */}
                <Rope d="M 32 126 L 236 126" color="green" w={12} />
                {/* Demi-boucle qui passe DESSUS puis descend */}
                <Rope d="M 236 126 C 288 126 288 50 226 50 C 178 50 174 114 164 152" color="orange" w={12} />
                {/* Tête du 8 qui ressort en haut à gauche */}
                <Rope d="M 128 96 C 132 62 162 56 196 74" color="orange" w={12} />
                <RopeTip x={196} y={74} color="orange" />

                <MicroTag x={94} y={102} text="DERRIÈRE" color="#6ee7b7" />
                <FlowArrow d="M 154 44 L 204 66" />
                <StepCaption text="3. Passe DERRIÈRE les brins dormants pour dessiner le « 8 »" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                {/* Passage arrière derrière le dormant */}
                <Rope d="M 176 144 C 146 152 132 128 140 94" color="orange" w={11.5} halo={false} />
                {/* Dormant qui entre dans le 8 */}
                <Rope d="M 32 118 L 222 118" color="green" w={12} />
                {/* Col du 8 (arceau supérieur derrière la sortie de boucle) */}
                <Rope d="M 222 118 C 258 118 264 56 218 56 C 180 56 184 116 176 144" color="orange" w={11.5} />
                {/* Ganse finale qui plonge dans l'œil supérieur et ressort à droite en boucle fixe ! */}
                <Rope d="M 140 94 C 146 60 184 74 220 84 C 254 94 282 62 318 68 C 344 72 344 106 314 106 C 284 106 254 94 228 86" color="gold" w={11} />
                {/* Dessus du col qui verrouille la boucle */}
                <Rope d="M 232 60 C 210 54 190 70 186 98" color="orange" w={11.5} />

                <FlowArrow d="M 324 46 L 352 46" color="#6ee7b7" />
                <StepCaption text="4. Enfile la ganse dans l'œil du 8 et serre les brins parallèles" tone="green" />
              </>
            )}
          </>
        );

      /* =====================================================================
         8. NŒUD DE PÊCHEUR DOUBLE (DOUBLE FISHERMAN'S KNOT)
         ===================================================================== */
      case 'double-fisherman':
        return (
          <>
            {stepIndex === 0 && (
              <>
                <Rope d="M 24 76 L 266 76" color="orange" w={10.5} />
                <RopeTip x={266} y={76} color="orange" />
                <Rope d="M 114 114 L 356 114" color="blue" w={10.5} />
                <RopeTip x={114} y={114} color="blue" />
                <text x="64" y="60" fill="#fdba74" fontSize="9.5" fontWeight="700">
                  Corde A
                </text>
                <text x="302" y="138" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
                  Corde B
                </text>
                <StepCaption text="1. Chevauche les deux cordes tête-bêche sur ~25 cm" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* Arrière des 2 tours orange DERRIÈRE la corde bleue */}
                <Rope d="M 164 82 L 164 128 M 192 82 L 192 128" color="orange" w={9.5} halo={false} />
                {/* Corde bleue droite */}
                <Rope d="M 90 104 L 356 104" color="blue" w={10.5} />
                <RopeTip x={90} y={104} color="blue" />
                {/* Passage de la pointe orange SOUS les 2 spires (dessiné AVANT le X !) */}
                <Rope d="M 206 104 L 138 104" color="orange" w={9} halo={false} />
                {/* Entrée orange + 2 spires DEVANT la corde bleue formant le X ! */}
                <Rope d="M 24 104 L 146 104 C 158 104 156 80 168 80" color="orange" w={9.5} />
                <Rope d="M 164 126 C 176 126 180 80 194 80" color="orange" w={9.5} />
                {/* Diagonale du X devant */}
                <Rope d="M 192 126 C 180 126 156 86 164 80" color="orange" w={9.5} />
                <RopeTip x={138} y={104} color="orange" />

                <MicroTag x={178} y={60} text="2 TOURS EN X" color="#fdba74" />
                <StepCaption text="2. Enroule 2 tours en X avec la corde A autour de B, puis glisse dessous" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* Ligne continue au centre */}
                <Rope d="M 24 98 L 190 98" color="orange" w={9.5} />
                <Rope d="M 190 98 L 356 98" color="blue" w={9.5} />

                {/* Barillet orange gauche (2 tours en X) */}
                <Rope d="M 118 78 L 118 118 M 136 78 L 136 118" color="orange" w={9} />
                <Rope d="M 114 82 L 142 114" color="orange" w={9} />

                {/* Barillet bleu droit (2 tours en X symétriques) */}
                <Rope d="M 244 78 L 244 118 M 262 78 L 262 118" color="blue" w={9} />
                <Rope d="M 266 82 L 238 114" color="blue" w={9} />

                <FlowArrow d="M 154 136 L 178 136" color="#fdba74" />
                <FlowArrow d="M 226 136 L 202 136" color="#7dd3fc" />
                <StepCaption text="3. Fais exactement le même double nœud avec la corde B autour de A" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                <Rope d="M 24 98 L 154 98" color="orange" w={10.5} />
                <Rope d="M 226 98 L 356 98" color="blue" w={10.5} />
                {/* 2 barillets collés en butée au centre */}
                <Rope d="M 158 78 L 158 118 M 176 78 L 176 118" color="orange" w={9.5} />
                <Rope d="M 154 82 L 180 114" color="orange" w={9.5} />
                <Rope d="M 204 78 L 204 118 M 222 78 L 222 118" color="blue" w={9.5} />
                <Rope d="M 226 82 L 200 114" color="blue" w={9.5} />

                <FlowArrow d="M 110 66 L 56 66" color="#fdba74" />
                <FlowArrow d="M 270 66 L 324 66" color="#7dd3fc" />
                <StepCaption text="4. Tire des deux côtés : les 2 nœuds se bloquent en butée !" tone="green" />
              </>
            )}
          </>
        );

      /* =====================================================================
         9. NŒUD D'ÉCOUTE (SHEET BEND — 2 DIAMÈTRES DIFFÉRENTS)
         ===================================================================== */
      case 'sheet-bend':
        return (
          <>
            {stepIndex === 0 && (
              <>
                {/* Grosse corde bleue pliée en U */}
                <Rope d="M 36 74 L 194 74 C 240 74 240 122 194 122 L 36 122" color="blue" w={13.5} />
                <RopeTip x={36} y={122} color="blue" />
                {/* Fine corde orange en attente à droite */}
                <Rope d="M 262 152 L 350 152" color="orange" w={8.5} />
                <RopeTip x={262} y={152} color="orange" />

                <text x="116" y="54" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
                  Grosse corde en U
                </text>
                <text x="306" y="138" textAnchor="middle" fill="#fdba74" fontSize="9.5" fontWeight="700">
                  Fine corde
                </text>
                <StepCaption text="1. Plie la plus grosse corde (bleue) en simple U sans la nouer" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* Brin orange qui passe PAR-DESSOUS la branche inférieure bleue ! */}
                <Rope d="M 346 154 L 226 154 C 194 154 188 124 188 98" color="orange" w={8.5} halo={false} />
                {/* Grosse corde bleue : coupe AU-DESSUS du brin orange qui entre par dessous ! */}
                <Rope d="M 36 74 L 194 74 C 242 74 242 122 194 122 L 36 122" color="blue" w={13.5} />
                <RopeTip x={36} y={122} color="blue" />
                {/* Sortie du brin orange au milieu du U */}
                <Rope d="M 188 98 L 188 54" color="orange" w={8.5} />
                <RopeTip x={188} y={54} color="orange" />

                <FlowArrow d="M 188 46 L 188 22" />
                <MicroTag x={236} y={138} text="DESSOUS" color="#7dd3fc" />
                <StepCaption text="2. Entre dans le U par-DESSOUS avec la corde fine (orange)" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* Passage orange DERRIÈRE LES 2 BRANCHES BLEUES ! */}
                <Rope d="M 150 56 L 150 144" color="orange" w={8.5} halo={false} />
                {/* Entrée orange par dessous la branche basse */}
                <Rope d="M 346 154 L 226 154 C 196 154 190 124 190 98" color="orange" w={8.5} halo={false} />
                {/* Grosse corde bleue : coupe AU-DESSUS du passage arrière à x=150 ! */}
                <Rope d="M 36 74 L 194 74 C 242 74 242 122 194 122 L 36 122" color="blue" w={13.5} />
                <RopeTip x={36} y={122} color="blue" />
                {/* Passage orange AU-DESSUS de la branche haute puis plongée derrière */}
                <Rope d="M 190 98 C 190 54 150 44 150 56" color="orange" w={8.5} />
                {/* Sortie en bas après contournement arrière */}
                <Rope d="M 150 144 C 150 162 184 162 204 148" color="orange" w={8.5} />
                <RopeTip x={204} y={148} color="orange" />

                <MicroTag x={112} y={98} text="DERRIÈRE LES 2" color="#7dd3fc" />
                <FlowArrow d="M 172 38 C 150 34 134 46 134 64" />
                <StepCaption text="3. Passe DESSUS le haut du U puis DERRIÈRE les deux branches bleues" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                {/* Passage orange derrière les 2 branches bleues */}
                <Rope d="M 152 56 L 152 142" color="orange" w={8.5} halo={false} />
                {/* Entrée orange dessous la branche basse */}
                <Rope d="M 346 150 L 226 150 C 196 150 190 124 190 98" color="orange" w={8.5} halo={false} />
                {/* Grosse corde bleue */}
                <Rope d="M 36 74 L 194 74 C 242 74 242 122 194 122 L 36 122" color="blue" w={13.5} />
                <RopeTip x={36} y={122} color="blue" />
                {/* Queue orange qui passe DEVANT la branche basse mais SOUS sa propre entrée ! */}
                <Rope d="M 152 142 C 152 158 176 158 190 144 C 204 130 226 112 248 112" color="orange" w={8.5} />
                {/* Propre brin d'entrée orange qui coupe AU-DESSUS de la queue glissée ! */}
                <Rope d="M 218 148 C 198 146 190 128 190 112" color="orange" w={8.5} />
                {/* Haut du tour orange au-dessus */}
                <Rope d="M 190 98 C 190 54 152 44 152 56" color="orange" w={8.5} />
                <RopeTip x={248} y={112} color="orange" />

                <MicroTag x={264} y={96} text="SOUS LUI-MÊME" color="#fde047" />
                <StepCaption text="4. Glisse sous son propre brin (les 2 bouts sortent du même côté)" tone="green" />
              </>
            )}
          </>
        );

      /* =====================================================================
         10. NŒUD DE CABESTAN (CLOVE HITCH)
         ===================================================================== */
      case 'clove-hitch':
        return (
          <>
            {/* Arrière des tours derrière la perche */}
            {stepIndex >= 1 && <Rope d="M 158 70 L 222 86" color="orange" w={10} halo={false} dim dashed />}
            {stepIndex >= 2 && <Rope d="M 158 102 L 222 118" color="orange" w={10} halo={false} dim dashed />}
            <WoodPole x={162} y={16} w={56} h={164} />

            {stepIndex === 0 && (
              <>
                <Rope d="M 38 82 L 220 82" color="green" w={10.5} />
                <Rope d="M 218 82 C 232 82 232 94 218 96" color="orange" w={10.5} halo={false} dim />
                <FlowArrow d="M 232 70 C 254 78 254 102 232 108" />
                <StepCaption text="1. Fais un premier tour complet autour de la perche en bois" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* 1er tour (dormant) qui passe DESSOUS la diagonale */}
                <Rope d="M 38 112 L 164 112 L 218 88" color="green" w={10.5} />
                {/* Diagonale du X qui croise AU-DESSUS du 1er tour ! */}
                <Rope d="M 162 72 L 222 114 L 284 114" color="orange" w={10.5} />
                <RopeTip x={284} y={114} color="orange" />

                <MicroTag x={190} y={50} text="CROISE EN X" color="#fde047" />
                <StepCaption text="2. Ramène le brin libre en diagonale PAR-DESSUS pour former un X" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* 1er tour */}
                <Rope d="M 38 114 L 164 114 L 218 90" color="green" w={10.5} />
                {/* Queue qui passe SOUS la diagonale du X ! */}
                <Rope d="M 162 104 L 218 104 L 286 76" color="gold" w={10} halo={false} />
                {/* Diagonale du X : coupe NETTEMENT AU-DESSUS du brin glissé ! */}
                <Rope d="M 162 72 L 222 114" color="orange" w={10.5} />
                <RopeTip x={286} y={76} color="gold" />

                <FlowArrow d="M 238 96 L 280 62" />
                <MicroTag x={264} y={118} text="SOUS LE X" color="#fde047" />
                <StepCaption text="3. Refais le tour derrière et glisse le brin SOUS la diagonale du X" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                <Rope d="M 40 112 L 164 112 L 218 90" color="green" w={10.5} />
                <Rope d="M 162 102 L 218 102 L 320 102" color="orange" w={10} halo={false} />
                <Rope d="M 162 74 L 220 112" color="orange" w={10.5} />
                <RopeTip x={320} y={102} color="orange" />

                <FlowArrow d="M 104 92 L 56 92" color="#6ee7b7" />
                <FlowArrow d="M 264 82 L 316 82" color="#fdba74" />
                <StepCaption text="4. Tire des deux côtés : les spires mordent solidement l'écorce" tone="green" />
              </>
            )}
          </>
        );

      /* =====================================================================
         11. BRÊLAGE CARRÉ (SQUARE LASHING)
         ===================================================================== */
      case 'square-lashing':
        return (
          <>
            {/* Perche verticale (DERRIÈRE) */}
            {stepIndex >= 1 && (
              <>
                {/* Tours d'assemblage qui passent DERRIÈRE la perche verticale */}
                <Rope d="M 152 62 L 228 62 M 152 132 L 228 132" color="orange" w={8} halo={false} dim dashed />
              </>
            )}
            <WoodPole x={168} y={12} w={44} h={172} />
            {/* Perche horizontale (DEVANT la verticale) */}
            <WoodPole x={48} y={76} w={284} h={40} horizontal />

            {stepIndex === 0 && (
              <>
                {/* Cabestan d'ancrage sur la perche verticale sous le croisement */}
                <Rope d="M 166 130 L 214 142" color="green" w={9} />
                <Rope d="M 166 146 L 214 132" color="orange" w={9} />
                <Rope d="M 214 132 L 266 146" color="orange" w={8.5} />
                <RopeTip x={266} y={146} color="orange" />

                <circle cx="190" cy="138" r="24" fill="none" stroke="#fde047" strokeWidth="1.8" strokeDasharray="3 2" />
                <StepCaption text="1. Ancre la corde par un cabestan sur la perche verticale en dessous" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* 3 tours carrés qui passent DEVANT la perche horizontale (à gauche & à droite) */}
                {[146, 155, 164].map((x) => (
                  <Rope key={`l-${x}`} d={`M ${x} 72 L ${x} 120`} color="orange" w={7.5} />
                ))}
                {[216, 225, 234].map((x) => (
                  <Rope key={`r-${x}`} d={`M ${x} 72 L ${x} 120`} color="orange" w={7.5} />
                ))}
                <FlowArrow d="M 252 62 C 266 84 266 112 252 130" />
                <StepCaption text="2. Enroule 3–4 tours : DEVANT l'horizontale, DERRIÈRE la verticale" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* 3 tours carrés */}
                {[146, 155, 164, 216, 225, 234].map((x) => (
                  <Rope key={`w-${x}`} d={`M ${x} 72 L ${x} 120`} color="orange" w={7.5} />
                ))}
                {/* 2 tours de FRAPPE (frapping) qui étranglent les spires ENTRE les 2 perches */}
                <Rope d="M 142 66 L 238 66" color="gold" w={8.5} />
                <Rope d="M 142 126 L 238 126" color="gold" w={8.5} />
                <FlowArrow d="M 190 42 L 190 58" color="#fde047" />
                <FlowArrow d="M 190 150 L 190 134" color="#fde047" />
                <MicroTag x={286} y={66} text="FRAPPE !" color="#fde047" />
                <StepCaption text="3. Serre TRÈS FORT par 2 tours de frappe ENTRE les deux perches" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                {[148, 156, 164, 216, 224, 232].map((x) => (
                  <Rope key={`f-${x}`} d={`M ${x} 72 L ${x} 120`} color="orange" w={7.5} />
                ))}
                <Rope d="M 144 66 L 236 66" color="gold" w={8.5} />
                <Rope d="M 144 126 L 236 126" color="gold" w={8.5} />
                {/* Cabestan final de verrouillage sur la perche horizontale à droite */}
                <Rope d="M 264 74 L 278 118" color="green" w={8} />
                <Rope d="M 284 74 L 266 118" color="gold" w={8} />
                <circle cx="274" cy="96" r="24" fill="none" stroke="#34d399" strokeWidth="1.8" strokeDasharray="3 2" />
                <StepCaption text="4. Termine par un cabestan sur la perche horizontale : rigide à 90° !" tone="green" />
              </>
            )}
          </>
        );

      /* =====================================================================
         12. NŒUD DE BÂTONNET (MARLINESPIKE HITCH)
         ===================================================================== */
      default:
        return (
          <>
            {stepIndex === 0 && (
              <>
                {/* Dormant horizontal (dessous le croisement) */}
                <Rope d="M 24 114 L 180 114 C 234 114 234 44 186 44 C 142 44 142 96 178 114" color="green" />
                {/* Brin inférieur qui croise DESSUS le dormant */}
                <Rope d="M 164 106 C 178 114 210 114 356 114" color="orange" />
                <MicroTag x={188} y={136} text="DESSUS" color="#fdba74" />
                <StepCaption text="1. Forme une boucle simple en passant le brin droit PAR-DESSUS" />
              </>
            )}

            {stepIndex === 1 && (
              <>
                {/* Dormant horizontal central qui passe DERRIÈRE le rabat */}
                <Rope d="M 24 96 L 356 96" color="green" />
                {/* Boucle rabattue PAR-DESSUS le dormant (forme bretzel) */}
                <Rope d="M 134 96 C 134 52 246 52 246 96 C 246 146 134 146 134 96" color="orange" halo={false} />
                {/* Segment central du dormant AU-DESSUS du bas de la boucle rabattue */}
                <Rope d="M 134 96 L 246 96" color="green" />
                <FlowArrow d="M 190 36 L 190 76" />
                <StepCaption text="2. Rabats la boucle sur le dormant (en forme de bretzel)" />
              </>
            )}

            {stepIndex === 2 && (
              <>
                {/* Boucle rabattue */}
                <Rope d="M 24 96 L 146 96" color="green" />
                <Rope d="M 234 96 L 356 96" color="green" />
                <Rope d="M 140 96 C 140 48 240 48 240 96 C 240 148 140 148 140 96" color="orange" />

                {/* Bâtonnet en bois (toggle) : passe DESSUS les côtés orange, DESSOUS le dormant central ! */}
                <g transform="translate(190, 96) rotate(-14)">
                  <rect x="-12" y="-68" width="24" height="136" rx="10" fill="url(#barkGrad)" stroke="#3b2314" strokeWidth="2" />
                  <line x1="-4" y1="-54" x2="-4" y2="54" stroke="#361f12" strokeWidth="1.5" opacity="0.55" />
                </g>

                {/* Dormant central vert qui passe AU-DESSUS du bâtonnet ! */}
                <Rope d="M 144 96 L 236 96" color="green" w={11} />
                <MicroTag x={190} y={166} text="BÂTONNET" color="#fde047" />
                <FlowArrow d="M 164 26 L 178 46" />
                <StepCaption text="3. Glisse un bâtonnet solide DESSUS les côtés et SOUS le brin central" />
              </>
            )}

            {stepIndex === 3 && (
              <>
                <Rope d="M 24 96 L 154 96" color="green" />
                <Rope d="M 226 96 L 356 96" color="green" />
                {/* Spires serrées autour du bâtonnet */}
                <Rope d="M 156 76 C 156 124 224 124 224 76" color="orange" />
                <g transform="translate(190, 96) rotate(-10)">
                  <rect x="-12" y="-66" width="24" height="132" rx="10" fill="url(#barkGrad)" stroke="#3b2314" strokeWidth="2" />
                </g>
                <Rope d="M 152 96 L 228 96" color="green" w={11} />

                <FlowArrow d="M 102 76 L 48 76" color="#6ee7b7" />
                <FlowArrow d="M 278 76 L 332 76" color="#6ee7b7" />
                <FlowArrow d="M 218 46 L 244 22" color="#fb7185" />
                <text x="294" y="34" textAnchor="middle" fill="#fda4af" fontSize="8.8" fontWeight="700">
                  Retirer = libre !
                </text>
                <StepCaption text="4. Bloqué sous charge • Retire le bâtonnet = libération instantanée !" tone="rose" />
              </>
            )}
          </>
        );
    }
  };

  return (
    <div
      style={{
        background: BG_COLOR,
        border: '1px solid var(--border-subtle)',
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)'
      }}
    >
      <svg
        viewBox="0 0 380 220"
        className="night-tint"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        aria-label={`Schéma étape ${stepIndex + 1}`}
      >
        <defs>
          {/* Fond discret atelier terrain */}
          <radialGradient id="diagBg" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#122117" />
            <stop offset="100%" stopColor={BG_COLOR} />
          </radialGradient>

          {/* Bois cylindrique vertical */}
          <linearGradient id="barkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7a5134" />
            <stop offset="35%" stopColor="#634028" />
            <stop offset="78%" stopColor="#492d1b" />
            <stop offset="100%" stopColor="#382214" />
          </linearGradient>

          {/* Bois cylindrique horizontal */}
          <linearGradient id="poleHGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5e3c" />
            <stop offset="40%" stopColor="#6c462b" />
            <stop offset="100%" stopColor="#422918" />
          </linearGradient>

          {/* Piquet métal/alu doré */}
          <linearGradient id="stakeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#a16207" />
          </linearGradient>

          {/* Pointes de flèches */}
          {[
            { id: 'arr-amber', color: '#fde047' },
            { id: 'arr-rose', color: '#fb7185' },
            { id: 'arr-green', color: '#6ee7b7' },
            { id: 'arr-sky', color: '#7dd3fc' }
          ].map((m) => (
            <marker
              key={m.id}
              id={m.id}
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={m.color} />
            </marker>
          ))}
        </defs>

        {/* Background */}
        <rect width="380" height="220" fill="url(#diagBg)" />
        {/* Subtle measurement grid */}
        <g stroke="#2a4733" strokeOpacity="0.14" strokeWidth="1">
          {[40, 80, 120, 160].map((y) => (
            <line key={`hy-${y}`} x1="0" y1={y} x2="380" y2={y} />
          ))}
          {[76, 152, 228, 304].map((x) => (
            <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="188" />
          ))}
        </g>

        {renderArt()}
      </svg>

      {/* Légende dynamique claire */}
      <div
        style={{
          display: 'flex',
          gap: 16,
          flexWrap: 'wrap',
          justifyContent: 'center',
          padding: '7px 12px',
          background: 'rgba(0,0,0,0.42)',
          borderTop: '1px solid rgba(163,198,171,0.08)',
          fontSize: '0.73rem',
          color: 'var(--text-secondary)'
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              width: 14,
              height: 5,
              borderRadius: 3,
              background: '#fb923c',
              border: '1px solid #9a3412'
            }}
          />
          {isTwoRopeKnot ? 'Corde A (active)' : 'Brin libre (actif)'}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              width: 14,
              height: 5,
              borderRadius: 3,
              background: isTwoRopeKnot ? '#38bdf8' : '#34d399',
              border: `1px solid ${isTwoRopeKnot ? '#075985' : '#065f46'}`
            }}
          />
          {isTwoRopeKnot ? 'Corde B' : 'Dormant (fixe)'}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)' }}>
          Coupure noire = passe DESSUS
        </span>
      </div>
    </div>
  );
};
