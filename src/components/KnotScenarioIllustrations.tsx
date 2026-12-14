import React from 'react';
import { ScenarioId } from '../types';

interface Props {
  scenarioId: ScenarioId;
  className?: string;
}

/**
 * Planche technique façon manuel de terrain (adaptative Savane / Sombre / Nuit via var(--illus-*))
 */
const PlateFrame: React.FC<{ uid: string; groundY?: number; children: React.ReactNode }> = ({
  uid,
  groundY,
  children
}) => (
  <>
    <defs>
      <pattern id={`${uid}-hatch`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <line x1="0" y1="0" x2="0" y2="9" stroke="var(--illus-grid)" strokeWidth="1.2" />
      </pattern>
      <marker id={`${uid}-arr`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--illus-rope)" />
      </marker>
      <marker id={`${uid}-arr2`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--illus-rope-2)" />
      </marker>
    </defs>

    <rect width="320" height="200" fill="var(--illus-bg)" />
    {/* Courbes topographiques discrètes */}
    <path d="M-10 42 Q85 24 168 44 T330 34" fill="none" stroke="var(--illus-grid)" strokeWidth="1.1" />
    <path d="M-10 86 Q100 68 195 88 T330 78" fill="none" stroke="var(--illus-grid)" strokeWidth="1" strokeDasharray="4 4" />
    {/* Repères d'angle planche */}
    <path d="M9 19 L9 9 L19 9 M311 19 L311 9 L301 9" fill="none" stroke="var(--illus-ink-soft)" strokeWidth="1.1" opacity="0.6" />

    {typeof groundY === 'number' && (
      <>
        <path d={`M0 ${groundY} Q160 ${groundY - 6} 320 ${groundY} L320 200 L0 200 Z`} fill="var(--illus-ground)" />
        <path d={`M0 ${groundY} Q160 ${groundY - 6} 320 ${groundY} L320 200 L0 200 Z`} fill={`url(#${uid}-hatch)`} />
        <path d={`M0 ${groundY} Q160 ${groundY - 6} 320 ${groundY}`} fill="none" stroke="var(--illus-ink)" strokeWidth="1.6" />
      </>
    )}
    {children}
  </>
);

/** Corde technique gainée : contour encre + âme colorée + trame discrète */
const TechRope: React.FC<{
  d: string;
  stroke?: string;
  w?: number;
}> = ({ d, stroke = 'var(--illus-rope)', w = 5.4 }) => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d={d} stroke="var(--illus-ink)" strokeWidth={w + 2.6} />
    <path d={d} stroke={stroke} strokeWidth={w - 0.6} />
    <path d={d} stroke="var(--illus-badge-bg)" strokeWidth={1.3} strokeDasharray="2 5" opacity="0.65" />
  </g>
);

export const KnotScenarioIllustration: React.FC<Props> = ({ scenarioId, className = '' }) => {
  const uid = `ks-${scenarioId}`;

  switch (scenarioId) {
    case 'ridgeline-trees':
      return (
        <svg viewBox="0 0 320 200" className={className} width="100%" height="100%" aria-label="Deux troncs reliés par une ligne de faîte tendue">
          <PlateFrame uid={uid} groundY={154}>
            {/* Passage arrière derrière chaque tronc */}
            <path d="M40 94 Q54 88 68 94 M252 94 Q266 88 280 94" fill="none" stroke="var(--illus-rope)" strokeWidth="4" opacity="0.5" />

            {/* Troncs techniques avec ombre portée */}
            <g stroke="var(--illus-ink)" strokeWidth="1.6">
              <rect x="44" y="22" width="20" height="134" rx="2" fill="var(--illus-wood)" />
              <rect x="56" y="22" width="8" height="134" fill="var(--illus-wood-shade)" stroke="none" />
              <rect x="44" y="22" width="20" height="134" rx="2" fill="none" />
              <path d="M50 34 L50 144 M59 44 L59 138" stroke="var(--illus-ink-soft)" strokeWidth="0.9" opacity="0.55" />

              <rect x="256" y="22" width="20" height="134" rx="2" fill="var(--illus-wood)" />
              <rect x="268" y="22" width="8" height="134" fill="var(--illus-wood-shade)" stroke="none" />
              <rect x="256" y="22" width="20" height="134" rx="2" fill="none" />
              <path d="M262 34 L262 144 M271 44 L271 138" stroke="var(--illus-ink-soft)" strokeWidth="0.9" opacity="0.55" />
            </g>

            {/* Ligne de faîte tendue */}
            <TechRope d="M44 94 Q54 99 64 95 L256 95 Q266 99 276 94" stroke="var(--illus-rope)" w={5.2} />

            {/* Vecteurs tension */}
            <path d="M142 82 L114 82" stroke="var(--illus-rope)" strokeWidth="1.8" markerEnd={`url(#${uid}-arr)`} />
            <path d="M178 82 L206 82" stroke="var(--illus-rope)" strokeWidth="1.8" markerEnd={`url(#${uid}-arr)`} />
            <text x="160" y="75" textAnchor="middle" fill="var(--illus-ink-soft)" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">TENSION</text>

            {/* Repères de nœuds */}
            <circle cx="64" cy="95" r="10" fill="none" stroke="var(--illus-rope-2)" strokeWidth="1.6" strokeDasharray="3 2" />
            <circle cx="256" cy="95" r="10" fill="none" stroke="var(--illus-rope-2)" strokeWidth="1.6" strokeDasharray="3 2" />

            <rect x="22" y="170" width="102" height="20" rx="10" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
            <text x="73" y="183" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">1. SIBÉRIEN</text>

            <rect x="188" y="170" width="110" height="20" rx="10" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
            <text x="243" y="183" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">2. CAMIONNEUR</text>
          </PlateFrame>
        </svg>
      );

    case 'tarp-slide':
      return (
        <svg viewBox="0 0 320 200" className={className} width="100%" height="100%" aria-label="Tarp suspendu et coulissant sur une ligne de faîte">
          <PlateFrame uid={uid}>
            {/* Amorces troncs latéraux */}
            <rect x="0" y="0" width="16" height="200" fill="var(--illus-wood-shade)" stroke="var(--illus-ink)" strokeWidth="1.4" />
            <rect x="304" y="0" width="16" height="200" fill="var(--illus-wood-shade)" stroke="var(--illus-ink)" strokeWidth="1.4" />

            {/* Tarp suspendu (coupe technique bicolore) */}
            <polygon points="82,88 238,88 264,162 56,162" fill="var(--illus-fabric)" stroke="var(--illus-ink)" strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="82,88 160,88 160,162 56,162" fill="var(--illus-fabric-shade)" opacity="0.35" />
            {/* Passants sangle du tarp */}
            <path d="M90 88 C90 76 102 76 102 88 M218 88 C218 76 230 76 230 88" fill="none" stroke="var(--illus-ink)" strokeWidth="2.4" strokeLinecap="round" />

            {/* Ridgeline */}
            <TechRope d="M16 56 L304 56" stroke="var(--illus-rope)" w={5.6} />

            {/* 2 nœuds Prusik + bâtonnets */}
            {[96, 224].map((cx) => (
              <g key={cx}>
                {[-5, 0, 5].map((dx) => (
                  <line key={dx} x1={cx + dx} y1="48" x2={cx + dx} y2="64" stroke="var(--illus-ink)" strokeWidth="5.4" strokeLinecap="round" />
                ))}
                {[-5, 0, 5].map((dx) => (
                  <line key={`in-${dx}`} x1={cx + dx} y1="49" x2={cx + dx} y2="63" stroke="var(--illus-rope-2)" strokeWidth="3.2" strokeLinecap="round" />
                ))}
                <line x1={cx} y1="63" x2={cx} y2="79" stroke="var(--illus-ink)" strokeWidth="3.6" />
                <line x1={cx} y1="63" x2={cx} y2="79" stroke="var(--illus-rope-2)" strokeWidth="2" />
                {/* Bâtonnet (toggle) */}
                <line x1={cx - 10} y1="78" x2={cx + 10} y2="78" stroke="var(--illus-ink)" strokeWidth="5.6" strokeLinecap="round" />
                <line x1={cx - 9} y1="78" x2={cx + 9} y2="78" stroke="var(--illus-wood)" strokeWidth="3.2" strokeLinecap="round" />
                <circle cx={cx} cy="56" r="14" fill="none" stroke="var(--illus-rope-2)" strokeWidth="1.3" strokeDasharray="3 2" />
              </g>
            ))}

            {/* Flèches coulissement */}
            <path d="M70 38 L46 38" stroke="var(--illus-rope-2)" strokeWidth="1.8" markerEnd={`url(#${uid}-arr2)`} />
            <path d="M250 38 L274 38" stroke="var(--illus-rope-2)" strokeWidth="1.8" markerEnd={`url(#${uid}-arr2)`} />

            <rect x="78" y="170" width="164" height="20" rx="10" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
            <text x="160" y="183" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">PRUSIK + BÂTONNET</text>
          </PlateFrame>
        </svg>
      );

    case 'tarp-guyline':
      return (
        <svg viewBox="0 0 320 200" className={className} width="100%" height="100%" aria-label="Coin de tarp tendu vers un piquet réglable">
          <PlateFrame uid={uid} groundY={154}>
            {/* Coin de tarp renforcé + œillet */}
            <polygon points="0,10 132,38 78,108 0,90" fill="var(--illus-fabric)" stroke="var(--illus-ink)" strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="100,31 132,38 114,60 88,51" fill="var(--illus-fabric-shade)" stroke="var(--illus-ink)" strokeWidth="1.2" />
            <circle cx="115" cy="44" r="5.5" fill="var(--illus-badge-bg)" stroke="var(--illus-ink)" strokeWidth="2" />

            {/* Piquet incliné à 45° */}
            <g transform="translate(256, 134) rotate(26)">
              <path d="M-4 -6 L4 -6 L3.5 42 L0 50 L-3.5 42 Z" fill="var(--illus-wood)" stroke="var(--illus-ink)" strokeWidth="1.6" />
            </g>

            {/* Hauban réglable */}
            <TechRope d="M119 47 L251 144 C259 150 249 157 240 150 L186 110" stroke="var(--illus-rope-2)" w={4.8} />

            {/* Nœud coulissant */}
            <circle cx="186" cy="99" r="15" fill="none" stroke="var(--illus-rope)" strokeWidth="1.5" strokeDasharray="3 2" />
            <g stroke="var(--illus-ink)" strokeWidth="4.2" strokeLinecap="round">
              <line x1="177" y1="92" x2="189" y2="102" />
              <line x1="183" y1="88" x2="195" y2="98" />
            </g>
            <g stroke="var(--illus-rope)" strokeWidth="2.2" strokeLinecap="round">
              <line x1="177" y1="92" x2="189" y2="102" />
              <line x1="183" y1="88" x2="195" y2="98" />
            </g>

            {/* Flèche coulissement */}
            <path d="M168 68 L151 56" stroke="var(--illus-rope)" strokeWidth="1.8" markerEnd={`url(#${uid}-arr)`} />
            <path d="M206 96 L223 108" stroke="var(--illus-rope)" strokeWidth="1.8" markerEnd={`url(#${uid}-arr)`} />

            <rect x="82" y="170" width="156" height="20" rx="10" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
            <text x="160" y="183" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">HAUBAN RÉGLABLE</text>
          </PlateFrame>
        </svg>
      );

    case 'fixed-loop':
      return (
        <svg viewBox="0 0 320 200" className={className} width="100%" height="100%" aria-label="Boucle fixe ne se serrant jamais sous tension">
          <PlateFrame uid={uid}>
            {/* Branche bois sectionnée (dessin technique) */}
            <path d="M14 44 L94 44 C104 44 104 72 94 72 L14 72 Z" fill="var(--illus-wood)" stroke="var(--illus-ink)" strokeWidth="1.7" />
            <ellipse cx="94" cy="58" rx="6.5" ry="14" fill="var(--illus-ground)" stroke="var(--illus-ink)" strokeWidth="1.7" />
            <circle cx="94" cy="58" r="2.2" fill="var(--illus-ink-soft)" />

            {/* Mousqueton */}
            <rect x="64" y="66" width="24" height="44" rx="12" fill="none" stroke="var(--illus-ink)" strokeWidth="5.4" />
            <rect x="64" y="66" width="24" height="44" rx="12" fill="none" stroke="var(--illus-badge-bg)" strokeWidth="2.4" />
            <line x1="88" y1="80" x2="88" y2="96" stroke="var(--illus-ink)" strokeWidth="3.5" strokeLinecap="round" />

            {/* Boucle fixe + dormant */}
            <TechRope d="M84 96 C98 76 174 74 196 102 C206 116 192 144 154 142 C118 140 84 126 84 96" stroke="var(--illus-rope)" w={5.6} />
            <TechRope d="M198 110 L304 110" stroke="var(--illus-rope-2)" w={5.6} />

            {/* Collet du nœud de chaise */}
            <circle cx="196" cy="110" r="18" fill="none" stroke="var(--illus-ink-soft)" strokeWidth="1.4" strokeDasharray="3 2" />
            <TechRope d="M188 99 C200 94 211 124 196 122 C184 120 192 103 206 110" stroke="var(--illus-rope)" w={4.8} />

            {/* Vecteur traction */}
            <path d="M238 86 L288 86" stroke="var(--illus-rope-2)" strokeWidth="2" markerEnd={`url(#${uid}-arr2)`} />
            <text x="263" y="77" textAnchor="middle" fill="var(--illus-ink-soft)" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)">TRACTION</text>

            <rect x="68" y="168" width="184" height="20" rx="10" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
            <text x="160" y="181" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">BOUCLE FIXE • DÉFAIT À LA MAIN</text>
          </PlateFrame>
        </svg>
      );

    case 'join-ropes':
      return (
        <svg viewBox="0 0 320 200" className={className} width="100%" height="100%" aria-label="Raccordement bout à bout de deux cordes">
          <PlateFrame uid={uid}>
            {/* Corde A & Corde B */}
            <TechRope d="M14 96 L142 96" stroke="var(--illus-rope)" w={6} />
            <TechRope d="M178 96 L306 96" stroke="var(--illus-rope-2)" w={6} />

            {/* Jonction double X */}
            <circle cx="160" cy="96" r="30" fill="none" stroke="var(--illus-ink-soft)" strokeWidth="1.4" strokeDasharray="4 3" />
            <TechRope d="M138 81 L138 111 M150 81 L150 111" stroke="var(--illus-rope)" w={5.4} />
            <TechRope d="M136 85 L152 107" stroke="var(--illus-rope)" w={5.4} />
            <TechRope d="M170 81 L170 111 M182 81 L182 111" stroke="var(--illus-rope-2)" w={5.4} />
            <TechRope d="M184 85 L168 107" stroke="var(--illus-rope-2)" w={5.4} />

            {/* Vecteurs traction opposés */}
            <path d="M74 72 L36 72" stroke="var(--illus-rope)" strokeWidth="1.9" markerEnd={`url(#${uid}-arr)`} />
            <path d="M246 72 L284 72" stroke="var(--illus-rope-2)" strokeWidth="1.9" markerEnd={`url(#${uid}-arr2)`} />

            <text x="56" y="122" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">CORDE A</text>
            <text x="264" y="122" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">CORDE B</text>

            <rect x="74" y="168" width="172" height="20" rx="10" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
            <text x="160" y="181" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">RACCORD BOUT À BOUT</text>
          </PlateFrame>
        </svg>
      );

    case 'lashing-poles':
      return (
        <svg viewBox="0 0 320 200" className={className} width="100%" height="100%" aria-label="Perches assemblées par brêlage">
          <PlateFrame uid={uid} groundY={158}>
            {/* Pied arrière */}
            <line x1="160" y1="28" x2="176" y2="162" stroke="var(--illus-ink)" strokeWidth="10" strokeLinecap="round" />
            <line x1="160" y1="28" x2="176" y2="162" stroke="var(--illus-wood-shade)" strokeWidth="6.6" strokeLinecap="round" />

            {/* Pied gauche */}
            <line x1="170" y1="22" x2="92" y2="164" stroke="var(--illus-ink)" strokeWidth="12" strokeLinecap="round" />
            <line x1="170" y1="22" x2="92" y2="164" stroke="var(--illus-wood)" strokeWidth="8.2" strokeLinecap="round" />

            {/* Pied droit */}
            <line x1="150" y1="22" x2="228" y2="164" stroke="var(--illus-ink)" strokeWidth="12" strokeLinecap="round" />
            <line x1="150" y1="22" x2="228" y2="164" stroke="var(--illus-wood)" strokeWidth="8.2" strokeLinecap="round" />

            {/* Popote suspendue + petit foyer */}
            <line x1="160" y1="64" x2="160" y2="112" stroke="var(--illus-ink)" strokeWidth="1.8" strokeDasharray="3 2" />
            <path d="M146 116 L174 116 L171 136 C171 139 149 139 149 136 Z" fill="var(--illus-badge-bg)" stroke="var(--illus-ink)" strokeWidth="1.6" />
            <path d="M148 116 C148 107 172 107 172 116" fill="none" stroke="var(--illus-ink)" strokeWidth="1.5" />
            <path d="M160 144 C165 150 166 155 163 158 C161 160 159 160 157 158 C154 155 155 150 160 144 Z" fill="var(--illus-flame)" stroke="var(--illus-ink)" strokeWidth="1.1" />

            {/* Ligature + tours de frappe */}
            <circle cx="160" cy="50" r="24" fill="none" stroke="var(--illus-rope-2)" strokeWidth="1.5" strokeDasharray="3 2" />
            <TechRope d="M143 42 L177 46 M142 50 L178 54 M144 58 L176 62" stroke="var(--illus-rope)" w={4.4} />
            <TechRope d="M160 35 L160 65" stroke="var(--illus-rope-2)" w={4} />

            <rect x="78" y="170" width="164" height="20" rx="10" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
            <text x="160" y="183" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">BRÊLAGE &amp; TRÉPIED</text>
          </PlateFrame>
        </svg>
      );
  }
};
