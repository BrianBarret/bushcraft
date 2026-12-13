import React from 'react';

interface Props {
  knotId: string;
  stepIndex: number; // 0..3
}

// Schéma vectoriel clair à 2 couleurs :
// - Vert émeraude (#34d399) = dormant / corde fixe / arbre
// - Orange ambre (#fb923c) = brin libre actif (celui que tu manipules)
// - Bleu (#38bdf8) = seconde corde (raccordements) ou élément auxiliaire

export const KnotStepDiagram: React.FC<Props> = ({ knotId, stepIndex }) => {
  const renderArt = () => {
    switch (knotId) {
      case 'siberian-hitch':
        return (
          <>
            {/* Tree trunk on left */}
            <rect x="22" y="20" width="32" height="140" rx="8" fill="#5c3d28" stroke="#855a3b" strokeWidth="2" />
            <text x="38" y="95" textAnchor="middle" fill="#e7d3c2" fontSize="9" fontWeight="700" transform="rotate(-90 38 95)">ARBRE</text>
            {/* Standing part (green) going right */}
            <path d="M54 66 L296 66" fill="none" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
            <path d="M22 66 C14 78 14 102 22 114 L54 114" fill="none" stroke="#34d399" strokeWidth="5" strokeDasharray="4 3" opacity="0.6" />

            {stepIndex === 0 && (
              <>
                <path d="M54 114 L185 114" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <circle cx="185" cy="114" r="5" fill="#fde68a" />
                <path d="M135 130 L175 130 M168 125 L175 130 L168 135" fill="none" stroke="#fbbf24" strokeWidth="2" />
                <text x="145" y="148" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Brin libre (40 cm)</text>
              </>
            )}
            {stepIndex === 1 && (
              <>
                <path d="M54 114 C96 114 110 42 146 42 C176 42 178 96 144 96 C122 96 124 66 150 66" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <path d="M148 96 L210 124" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <circle cx="146" cy="58" r="14" fill="none" stroke="#fde68a" strokeWidth="1.8" strokeDasharray="3 2" />
                <text x="148" y="152" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Boucle en « 8 » autour du dormant</text>
              </>
            )}
            {stepIndex === 2 && (
              <>
                <path d="M54 114 C94 114 106 44 140 44 C168 44 168 92 140 92" fill="none" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                {/* Bight passing through */}
                <path d="M140 92 C164 92 174 134 198 134 C216 134 216 116 196 116 C172 116 164 78 138 78" fill="none" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
                <path d="M196 116 L248 144" fill="none" stroke="#fb923c" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M150 108 L188 122 M182 115 L188 122 L179 124" fill="none" stroke="#fef08a" strokeWidth="2.2" />
                <text x="208" y="160" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Passer la ganse doublée</text>
              </>
            )}
            {stepIndex === 3 && (
              <>
                {/* Compact tightened knot against tree */}
                <path d="M54 90 C68 62 94 62 96 90 C98 112 72 112 72 90" fill="none" stroke="#fb923c" strokeWidth="6" />
                {/* Quick release bight + tail */}
                <path d="M88 94 C112 94 122 126 104 128 C90 129 88 106 96 102" fill="none" stroke="#fbbf24" strokeWidth="5.5" />
                <path d="M104 128 L168 146" fill="none" stroke="#fb923c" strokeWidth="5" strokeLinecap="round" />
                <path d="M135 152 L170 160 M164 153 L170 160 L161 162" fill="none" stroke="#fb7185" strokeWidth="2.2" />
                <text x="195" y="164" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">Tirer ici = largage 1 sec</text>
              </>
            )}
          </>
        );

      case 'truckers-hitch':
        return (
          <>
            {/* Tree 2 on right */}
            <rect x="266" y="20" width="32" height="140" rx="8" fill="#5c3d28" stroke="#855a3b" strokeWidth="2" />
            <text x="282" y="95" textAnchor="middle" fill="#e7d3c2" fontSize="9" fontWeight="700" transform="rotate(-90 282 95)">ARBRE 2</text>

            {/* Standing part from left */}
            <line x1="16" y1="84" x2="122" y2="84" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
            {/* Slip loop (pulley) */}
            <ellipse cx="132" cy="84" rx="18" ry="13" fill="none" stroke="#34d399" strokeWidth="5.5" />
            <text x="132" y="60" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Boucle-poulie</text>

            {stepIndex === 0 && (
              <>
                <line x1="150" y1="84" x2="236" y2="84" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                <circle cx="132" cy="84" r="24" fill="none" stroke="#fde68a" strokeWidth="2" strokeDasharray="4 2" />
                <text x="148" y="142" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Créer la boucle à ~60 cm de l’arbre</text>
              </>
            )}
            {stepIndex === 1 && (
              <>
                <path d="M150 84 L266 84 C274 84 274 114 266 114 L182 114" fill="none" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M235 126 L195 126 M202 121 L195 126 L202 131" fill="none" stroke="#fde68a" strokeWidth="2" />
                <text x="195" y="148" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Contourner l’arbre 2</text>
              </>
            )}
            {stepIndex === 2 && (
              <>
                <path d="M150 84 L266 84 C274 84 274 112 266 112 L134 86 L246 140" fill="none" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M180 132 L238 154 M232 146 L238 154 L228 155" fill="none" stroke="#fef08a" strokeWidth="2.5" />
                <text x="170" y="164" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="700">Tirer fort → effet palan 3:1 !</text>
              </>
            )}
            {stepIndex === 3 && (
              <>
                <path d="M150 84 L266 84 C274 84 274 112 266 112 L144 92" fill="none" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                {/* 2 half hitches locking */}
                <path d="M144 92 C154 70 166 116 154 126 C146 132 168 128 184 142" fill="none" stroke="#fbbf24" strokeWidth="5.5" strokeLinecap="round" />
                <circle cx="154" cy="96" r="18" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="3 2" />
                <text x="160" y="164" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Verrouillé par 2 demi-clés gansées</text>
              </>
            )}
          </>
        );

      case 'prusik':
        return (
          <>
            {/* Horizontal Ridgeline */}
            <line x1="14" y1="68" x2="306" y2="68" stroke="#34d399" strokeWidth="7" strokeLinecap="round" />
            <text x="258" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Ridgeline</text>

            {stepIndex === 0 && (
              <>
                <ellipse cx="160" cy="108" rx="22" ry="44" fill="none" stroke="#fb923c" strokeWidth="5" />
                <text x="160" y="168" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Anneau fermé passé sur la ligne</text>
              </>
            )}
            {stepIndex === 1 && (
              <>
                {/* 1 wrap (lark's head) */}
                <path d="M148 58 L148 78 M172 58 L172 78" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M148 78 C148 134 172 134 172 78" fill="none" stroke="#fb923c" strokeWidth="5" />
                <path d="M142 74 L178 74" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
                <text x="160" y="158" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">1er tour (tête d’alouette)</text>
              </>
            )}
            {stepIndex === 2 && (
              <>
                {/* 3 wraps */}
                {[136, 144, 152, 168, 176, 184].map((x) => (
                  <line key={x} x1={x} y1="57" x2={x} y2="79" stroke="#fb923c" strokeWidth="4.5" strokeLinecap="round" />
                ))}
                <path d="M150 79 C150 138 170 138 170 79" fill="none" stroke="#fb923c" strokeWidth="5" />
                <line x1="132" y1="74" x2="188" y2="74" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
                <text x="160" y="158" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">3 tours complets bien rangés</text>
              </>
            )}
            {stepIndex === 3 && (
              <>
                {[136, 144, 152, 168, 176, 184].map((x) => (
                  <line key={x} x1={x} y1="58" x2={x} y2="78" stroke="#fb923c" strokeWidth="4.5" strokeLinecap="round" />
                ))}
                <path d="M152 78 C152 132 168 132 168 78" fill="none" stroke="#fb923c" strokeWidth="5" />
                <line x1="132" y1="74" x2="188" y2="74" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
                {/* Slide left/right + lock down */}
                <path d="M116 54 L94 54 M100 49 L94 54 L100 59" fill="none" stroke="#6ee7b7" strokeWidth="2.2" />
                <path d="M204 54 L226 54 M220 49 L226 54 L220 59" fill="none" stroke="#6ee7b7" strokeWidth="2.2" />
                <path d="M160 132 L160 156 M155 150 L160 156 L165 150" fill="none" stroke="#fb7185" strokeWidth="2.4" />
                <text x="160" y="172" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="700">Tire = bloque • Pousse = coulisse</text>
              </>
            )}
          </>
        );

      case 'tautline-hitch':
      case 'midshipman-hitch':
        return (
          <>
            {/* Stake on right */}
            <rect x="266" y="42" width="12" height="96" rx="4" fill="#eab308" stroke="#854d0e" strokeWidth="2" transform="rotate(14 272 90)" />
            {/* Main guyline from tarp (left) */}
            <line x1="16" y1="88" x2="266" y2="88" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
            <text x="44" y="72" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Vers tarp</text>

            {stepIndex === 0 && (
              <>
                <path d="M266 88 C286 88 286 116 260 116 L154 116" fill="none" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M210 132 L168 132 M175 127 L168 132 L175 137" fill="none" stroke="#fde68a" strokeWidth="2" />
                <text x="160" y="158" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Contourner le piquet</text>
              </>
            )}
            {stepIndex === 1 && (
              <>
                <path d="M266 88 C286 88 286 116 260 116 L186 116" fill="none" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                {/* 2 inside coils */}
                <path d="M186 116 C186 74 176 74 176 98 C176 112 164 112 164 78 C164 74 156 74 156 106" fill="none" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                <text x="160" y="158" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">
                  {knotId === 'midshipman-hitch' ? '1er tour intérieur' : '2 tours à l’intérieur de la boucle'}
                </text>
              </>
            )}
            {stepIndex === 2 && (
              <>
                <path d="M266 88 C286 88 286 116 260 116 L186 116" fill="none" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                {/* Inside coils + outside lock */}
                <line x1="184" y1="76" x2="184" y2="104" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="173" y1="76" x2="173" y2="104" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                {knotId === 'midshipman-hitch' && (
                  <line x1="169" y1="80" x2="188" y2="98" stroke="#fde68a" strokeWidth="4" strokeLinecap="round" />
                )}
                <path d="M170 100 C150 108 142 74 134 74 C126 74 126 106 138 118" fill="none" stroke="#fbbf24" strokeWidth="5.5" strokeLinecap="round" />
                <text x="160" y="158" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">
                  {knotId === 'midshipman-hitch' ? '2e tour par-dessus le 1er (verrou)' : '+ 1 demi-clé à l’extérieur'}
                </text>
              </>
            )}
            {stepIndex === 3 && (
              <>
                <path d="M266 88 C286 88 286 114 260 114 L182 114" fill="none" stroke="#fb923c" strokeWidth="5" strokeLinecap="round" />
                {[180, 171, 152].map((x) => (
                  <line key={x} x1={x} y1="77" x2={x} y2="101" stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                ))}
                <circle cx="166" cy="88" r="24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" />
                <path d="M132 58 L104 58 M111 53 L104 58 L111 63" fill="none" stroke="#7dd3fc" strokeWidth="2.2" />
                <path d="M200 58 L228 58 M221 53 L228 58 L221 63" fill="none" stroke="#7dd3fc" strokeWidth="2.2" />
                <text x="160" y="158" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">Coulisse pour régler la tension</text>
              </>
            )}
          </>
        );

      case 'bowline':
        return (
          <>
            {/* Standing line (green) vertical on left */}
            <line x1="112" y1="16" x2="112" y2="128" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
            {/* Small loop ("le puits") */}
            <circle cx="128" cy="82" r="18" fill="none" stroke="#34d399" strokeWidth="5.5" />
            <text x="166" y="72" fill="#6ee7b7" fontSize="9.5" fontWeight="700">« Le puits »</text>

            {stepIndex === 0 && (
              <>
                <path d="M112 128 C112 162 214 162 214 128" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <text x="160" y="172" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Former la petite boucle (le puits)</text>
              </>
            )}
            {stepIndex === 1 && (
              <>
                <path d="M112 128 C112 162 192 160 192 126 C192 98 134 102 128 82 L128 56" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <path d="M128 52 L128 34 M123 41 L128 34 L133 41" fill="none" stroke="#fef08a" strokeWidth="2.2" />
                <text x="168" y="172" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Le serpent sort du puits par-dessous</text>
              </>
            )}
            {stepIndex === 2 && (
              <>
                <path d="M112 128 C112 162 192 160 192 126 C192 98 134 102 128 82 C128 52 92 48 92 58 C92 66 130 66 134 74" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <text x="166" y="172" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Contourner l’arbre (dormant) par derrière</text>
              </>
            )}
            {stepIndex === 3 && (
              <>
                <path d="M112 128 C112 162 194 162 194 126 C194 98 134 102 128 82 C128 52 94 50 94 58 C94 66 134 64 134 86 L134 114" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <circle cx="124" cy="80" r="24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 2" />
                <text x="166" y="172" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Replonger dans le puits &amp; serrer !</text>
              </>
            )}
          </>
        );

      case 'double-fisherman':
      case 'sheet-bend':
        return (
          <>
            {/* Two ropes: Orange (left) & Sky Blue (right) */}
            {stepIndex === 0 && (
              <>
                <line x1="20" y1="74" x2="220" y2="74" stroke="#fb923c" strokeWidth="6.5" strokeLinecap="round" />
                <line x1="100" y1="104" x2="300" y2="104" stroke="#38bdf8" strokeWidth="6.5" strokeLinecap="round" />
                <text x="160" y="152" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">
                  {knotId === 'sheet-bend' ? 'Former une ganse (U) avec la plus grosse corde' : 'Chevaucher les 2 cordes tête-bêche'}
                </text>
              </>
            )}
            {stepIndex === 1 && (
              <>
                <line x1="20" y1="90" x2="115" y2="90" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <line x1="105" y1="90" x2="300" y2="90" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
                {/* Orange barrel around blue */}
                <rect x="112" y="76" width="32" height="28" rx="9" fill="#ea580c" stroke="#fed7aa" strokeWidth="2" />
                <path d="M120 77 L134 103 M134 77 L120 103" stroke="#ffedd5" strokeWidth="2.5" />
                <text x="160" y="152" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Enrouler la corde orange autour de la bleue</text>
              </>
            )}
            {stepIndex === 2 && (
              <>
                <line x1="20" y1="90" x2="300" y2="90" stroke="#64748b" strokeWidth="4" opacity="0.4" />
                <line x1="20" y1="90" x2="120" y2="90" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <line x1="200" y1="90" x2="300" y2="90" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
                <rect x="108" y="76" width="32" height="28" rx="9" fill="#ea580c" stroke="#fed7aa" strokeWidth="2" />
                <rect x="180" y="76" width="32" height="28" rx="9" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
                <text x="160" y="152" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Répéter de l’autre côté</text>
              </>
            )}
            {stepIndex === 3 && (
              <>
                <line x1="20" y1="90" x2="132" y2="90" stroke="#fb923c" strokeWidth="6.5" strokeLinecap="round" />
                <line x1="188" y1="90" x2="300" y2="90" stroke="#38bdf8" strokeWidth="6.5" strokeLinecap="round" />
                <rect x="128" y="76" width="31" height="28" rx="9" fill="#ea580c" stroke="#fed7aa" strokeWidth="2" />
                <rect x="161" y="76" width="31" height="28" rx="9" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
                <path d="M88 64 L54 64 M61 59 L54 64 L61 69" fill="none" stroke="#fdba74" strokeWidth="2.2" />
                <path d="M232 64 L266 64 M259 59 L266 64 L259 69" fill="none" stroke="#7dd3fc" strokeWidth="2.2" />
                <text x="160" y="152" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Tirer : les 2 nœuds se bloquent en butée !</text>
              </>
            )}
          </>
        );

      default:
        // Generic clear visual for Clove Hitch, Square Lashing, Figure-8, Marlinespike
        return (
          <>
            {/* Wooden pole / anchor */}
            <rect x="136" y="18" width="48" height="144" rx="12" fill="#5c3d28" stroke="#855a3b" strokeWidth="2" />
            {knotId === 'square-lashing' && (
              <rect x="46" y="70" width="228" height="36" rx="10" fill="#785033" stroke="#9a6844" strokeWidth="2" />
            )}

            {stepIndex === 0 && (
              <>
                <path d="M34 90 L136 90 C152 84 168 84 184 90 L264 112" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <text x="160" y="172" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Étape 1 : mise en place initiale</text>
              </>
            )}
            {stepIndex === 1 && (
              <>
                <path d="M34 86 L186 78 M134 78 L186 102" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
                <path d="M134 102 L264 102" fill="none" stroke="#fbbf24" strokeWidth="6" strokeLinecap="round" />
                <text x="160" y="172" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Étape 2 : croisement et tours de serrage</text>
              </>
            )}
            {stepIndex === 2 && (
              <>
                {[74, 86, 98].map((y) => (
                  <line key={y} x1="132" y1={y} x2="188" y2={y + 4} stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                ))}
                <line x1="136" y1="74" x2="184" y2="104" stroke="#fde68a" strokeWidth="4.5" strokeLinecap="round" />
                <text x="160" y="172" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">Étape 3 : verrouillage / frappe</text>
              </>
            )}
            {stepIndex === 3 && (
              <>
                {[74, 86, 98].map((y) => (
                  <line key={y} x1="132" y1={y} x2="188" y2={y + 4} stroke="#fb923c" strokeWidth="5.5" strokeLinecap="round" />
                ))}
                <line x1="136" y1="74" x2="184" y2="104" stroke="#fde68a" strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="160" cy="88" r="34" fill="none" stroke="#34d399" strokeWidth="2.2" strokeDasharray="4 2" />
                <text x="160" y="172" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Étape 4 : serré et prêt à l’emploi !</text>
              </>
            )}
          </>
        );
    }
  };

  return (
    <div
      style={{
        background: '#0b140e',
        border: '1px solid var(--border-subtle)',
        borderRadius: 14,
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <svg
        viewBox="0 0 320 184"
        className="night-tint"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        aria-label={`Schéma étape ${stepIndex + 1}`}
      >
        {renderArt()}
      </svg>
      <div
        style={{
          display: 'flex',
          gap: 14,
          justifyContent: 'center',
          padding: '6px 12px',
          background: 'rgba(0,0,0,0.35)',
          fontSize: '0.72rem',
          color: 'var(--text-secondary)'
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 4, borderRadius: 2, background: '#fb923c' }} />
          Brin libre (actif)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 4, borderRadius: 2, background: '#34d399' }} />
          Dormant (fixe)
        </span>
      </div>
    </div>
  );
};
