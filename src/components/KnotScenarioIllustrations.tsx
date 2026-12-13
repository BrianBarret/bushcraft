import React from 'react';
import { ScenarioId } from '../types';

interface Props {
  scenarioId: ScenarioId;
  className?: string;
}

export const KnotScenarioIllustration: React.FC<Props> = ({ scenarioId, className = '' }) => {
  switch (scenarioId) {
    case 'ridgeline-trees':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Deux arbres reliés par une corde tendue">
          <defs>
            <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#12241b" />
              <stop offset="100%" stopColor="#0a130e" />
            </linearGradient>
            <linearGradient id="ropeGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#sky1)" />
          {/* Background silhouettes */}
          <path d="M95 160 L115 95 L135 160 Z" fill="#13251a" />
          <path d="M180 160 L205 85 L230 160 Z" fill="#13251a" />
          {/* Forest floor */}
          <path d="M0 164 Q160 154 320 164 L320 200 L0 200 Z" fill="#15261a" />
          <path d="M0 164 Q160 154 320 164" fill="none" stroke="#2c4a34" strokeWidth="2" />

          {/* Left Tree */}
          <rect x="44" y="42" width="22" height="128" rx="4" fill="#5c3d28" />
          <path d="M48 50 L48 164 M56 46 L56 168 M62 56 L62 162" stroke="#422a1b" strokeWidth="2" />
          <path d="M55 4 L14 68 L36 68 L18 104 L92 104 L74 68 L96 68 Z" fill="#234d32" />
          <path d="M55 4 L28 52 L82 52 Z" fill="#2e6340" />

          {/* Right Tree */}
          <rect x="254" y="42" width="22" height="128" rx="4" fill="#5c3d28" />
          <path d="M258 50 L258 164 M266 46 L266 168 M272 56 L272 162" stroke="#422a1b" strokeWidth="2" />
          <path d="M265 4 L224 68 L246 68 L228 104 L302 104 L284 68 L306 68 Z" fill="#234d32" />
          <path d="M265 4 L238 52 L292 52 Z" fill="#2e6340" />

          {/* Colored Rope wrapped & stretched between the 2 trees */}
          {/* Glow */}
          <line x1="65" y1="118" x2="255" y2="118" stroke="#f59e0b" strokeOpacity="0.28" strokeWidth="10" strokeLinecap="round" />
          {/* Wraps around left & right trunks */}
          <path d="M41 116 Q55 123 69 116" fill="none" stroke="#f97316" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M251 116 Q265 123 279 116" fill="none" stroke="#f97316" strokeWidth="5.5" strokeLinecap="round" />
          {/* Main taut ridgeline */}
          <line x1="66" y1="118" x2="254" y2="118" stroke="url(#ropeGlow)" strokeWidth="4.5" strokeLinecap="round" />

          {/* Tension arrows */}
          <path d="M135 107 L118 107 M123 103 L118 107 L123 111" fill="none" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M185 107 L202 107 M197 103 L202 107 L197 111" fill="none" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Highlighted Knot Anchor Callouts */}
          <circle cx="67" cy="118" r="10" fill="#f59e0b" fillOpacity="0.22" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="253" cy="118" r="10" fill="#f59e0b" fillOpacity="0.22" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 2" />

          {/* Small clear tags */}
          <rect x="26" y="136" width="84" height="20" rx="10" fill="#0d1711" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="68" y="149" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">1. Ancrage</text>

          <rect x="210" y="136" width="84" height="20" rx="10" fill="#0d1711" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="252" y="149" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">2. Tension</text>
        </svg>
      );

    case 'tarp-slide':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Tarp accroché et coulissant sur une ligne de faîte">
          <rect width="320" height="200" fill="#0e1c14" />
          {/* Subtle trees at far sides */}
          <rect x="0" y="0" width="16" height="200" fill="#4f3422" />
          <rect x="304" y="0" width="16" height="200" fill="#4f3422" />

          {/* Main Ridgeline (bright amber) */}
          <line x1="16" y1="62" x2="304" y2="62" stroke="#f59e0b" strokeOpacity="0.25" strokeWidth="10" />
          <line x1="16" y1="62" x2="304" y2="62" stroke="#fbbf24" strokeWidth="4.5" />

          {/* Tarp hanging beneath */}
          <polygon points="84,88 236,88 262,174 58,174" fill="#254d38" stroke="#4ade80" strokeWidth="1.8" strokeOpacity="0.65" />
          {/* Tarp fold shading */}
          <polygon points="84,88 160,88 160,174 58,174" fill="#1e3f2e" opacity="0.55" />
          {/* Tarp ridge loops */}
          <path d="M90 88 C90 76 102 76 102 88" fill="none" stroke="#94a3b8" strokeWidth="3" />
          <path d="M218 88 C218 76 230 76 230 88" fill="none" stroke="#94a3b8" strokeWidth="3" />

          {/* Prusik Coils (bright emerald/cyan) */}
          <g stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" fill="none">
            {/* Left Prusik */}
            <path d="M91 55 C91 69 91 69 91 69" />
            <path d="M96 55 C96 69 96 69 96 69" />
            <path d="M101 55 C101 69 101 69 101 69" />
            <line x1="96" y1="68" x2="96" y2="82" />
            {/* Right Prusik */}
            <path d="M219 55 C219 69 219 69 219 69" />
            <path d="M224 55 C224 69 224 69 224 69" />
            <path d="M229 55 C229 69 229 69 229 69" />
            <line x1="224" y1="68" x2="224" y2="82" />
          </g>

          {/* Wooden Toggles */}
          <line x1="87" y1="81" x2="105" y2="81" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
          <line x1="215" y1="81" x2="233" y2="81" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />

          {/* Sliding Arrows */}
          <g stroke="#6ee7b7" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M72 44 L50 44 M56 39 L50 44 L56 49" />
            <path d="M248 44 L270 44 M264 39 L270 44 L264 49" />
          </g>

          {/* Highlight rings */}
          <circle cx="96" cy="62" r="14" fill="none" stroke="#34d399" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="224" cy="62" r="14" fill="none" stroke="#34d399" strokeWidth="1.6" strokeDasharray="3 3" />

          <rect x="108" y="18" width="104" height="22" rx="11" fill="#0d1711" stroke="#34d399" strokeWidth="1.2" />
          <text x="160" y="32" textAnchor="middle" fill="#a7f3d0" fontSize="9.8" fontWeight="700">Coulisse &amp; bloque</text>
        </svg>
      );

    case 'tarp-guyline':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Coin de tarp tendu vers un piquet au sol">
          <rect width="320" height="200" fill="#0c1916" />
          {/* Ground slope */}
          <path d="M0 156 Q160 150 320 158 L320 200 L0 200 Z" fill="#182b1e" />
          <path d="M0 156 Q160 150 320 158" fill="none" stroke="#2f523a" strokeWidth="2" />

          {/* Tarp Corner (Top-Left) */}
          <polygon points="0,12 132,36 78,108 0,92" fill="#2c5941" stroke="#4ade80" strokeWidth="1.8" strokeOpacity="0.6" />
          {/* Reinforced corner patch + Eyelet */}
          <polygon points="104,31 132,36 116,58 92,51" fill="#1a3727" />
          <circle cx="116" cy="44" r="6" fill="#0c1916" stroke="#cbd5e1" strokeWidth="2.5" />

          {/* Wooden / Metal Tent Stake angled at 45° */}
          <g transform="translate(248, 134) rotate(28)">
            <rect x="-4" y="-8" width="8" height="48" rx="3" fill="#eab308" stroke="#854d0e" strokeWidth="1.5" />
            <path d="M-4 8 L4 8" stroke="#854d0e" strokeWidth="2" />
          </g>

          {/* Guyline Rope (bright sky cyan) */}
          <line x1="120" y1="47" x2="245" y2="144" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="10" strokeLinecap="round" />
          <line x1="120" y1="47" x2="245" y2="144" stroke="#38bdf8" strokeWidth="4.2" strokeLinecap="round" />
          {/* Loop back from stake to adjustable hitch */}
          <path d="M245 144 C252 150 242 156 234 150 L186 112" fill="none" stroke="#7dd3fc" strokeWidth="3.2" strokeLinecap="round" />

          {/* Adjustable Sliding Knot Highlight */}
          <circle cx="186" cy="103" r="15" fill="#38bdf8" fillOpacity="0.18" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" />
          <path d="M180 96 L192 106 M183 92 L195 102 M177 100 L189 110" stroke="#e0f2fe" strokeWidth="2.6" strokeLinecap="round" />

          {/* Tension slide arrows along rope */}
          <path d="M168 72 L154 61 M155 69 L154 61 L162 61" fill="none" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M206 102 L220 113 M219 105 L220 113 L212 113" fill="none" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="164" y="28" width="134" height="22" rx="11" fill="#0d1711" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="231" y="42" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontWeight="700">Nœud tendeur réglable</text>
        </svg>
      );

    case 'fixed-loop':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Boucle fixe accrochée à un anneau ou mousqueton">
          <rect width="320" height="200" fill="#141812" />
          {/* Wooden branch / post anchor on left */}
          <path d="M20 40 L95 40 C105 40 105 70 95 70 L20 70 Z" fill="#6b462b" stroke="#472d1b" strokeWidth="2" />
          <ellipse cx="95" cy="55" rx="7" ry="15" fill="#8c5f3c" stroke="#472d1b" strokeWidth="2" />
          {/* Metal carabiner / ring */}
          <rect x="64" y="64" width="26" height="44" rx="13" fill="none" stroke="#94a3b8" strokeWidth="6" />
          <line x1="90" y1="78" x2="90" y2="94" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />

          {/* Fixed Rope Loop (vivid orange) */}
          <path
            d="M84 96 C95 78 168 72 192 98 C210 118 192 146 155 144 C118 142 84 126 84 96 Z"
            fill="none"
            stroke="#fb923c"
            strokeOpacity="0.22"
            strokeWidth="12"
          />
          <path
            d="M84 96 C95 78 168 72 192 98 C206 114 190 144 155 142 C122 140 84 126 84 96 Z"
            fill="none"
            stroke="#fb923c"
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Standing line going right under load */}
          <line x1="205" y1="112" x2="306" y2="112" stroke="#f97316" strokeWidth="5.5" strokeLinecap="round" />

          {/* Knot Collar Highlight */}
          <circle cx="198" cy="112" r="18" fill="#fb923c" fillOpacity="0.16" stroke="#fdba74" strokeWidth="2" strokeDasharray="3 2" />
          <path d="M188 104 C198 96 208 124 198 122 C188 120 198 100 208 112" fill="none" stroke="#ffedd5" strokeWidth="4" strokeLinecap="round" />

          {/* Pull Force Arrow */}
          <path d="M238 92 L286 92 M278 86 L286 92 L278 98" fill="none" stroke="#fed7aa" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="262" y="82" textAnchor="middle" fill="#fed7aa" fontSize="9.5" fontWeight="700">Traction</text>

          <rect x="92" y="156" width="144" height="22" rx="11" fill="#0d1711" stroke="#fb923c" strokeWidth="1.2" />
          <text x="164" y="170" textAnchor="middle" fill="#fed7aa" fontSize="9.5" fontWeight="700">Boucle ne se serre pas</text>
        </svg>
      );

    case 'join-ropes':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Raccordement de deux cordes de couleurs différentes">
          <rect width="320" height="200" fill="#12141c" />
          {/* Left Rope (Orange) */}
          <path d="M14 102 C60 102 95 102 146 102" fill="none" stroke="#fb923c" strokeOpacity="0.25" strokeWidth="12" />
          <path d="M14 102 L144 102" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
          {/* Right Rope (Sky / Purple) */}
          <path d="M174 102 L306 102" fill="none" stroke="#a78bfa" strokeOpacity="0.25" strokeWidth="12" />
          <path d="M176 102 L306 102" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />

          {/* Interlocking Junction in Center */}
          <circle cx="160" cy="102" r="30" fill="#a78bfa" fillOpacity="0.14" stroke="#c4b5fd" strokeWidth="2" strokeDasharray="4 3" />
          {/* Left knot barrel (orange) */}
          <rect x="136" y="90" width="22" height="24" rx="8" fill="#ea580c" stroke="#fed7aa" strokeWidth="2" />
          <line x1="143" y1="91" x2="150" y2="113" stroke="#ffedd5" strokeWidth="2.5" />
          <line x1="150" y1="91" x2="143" y2="113" stroke="#ffedd5" strokeWidth="2.5" />
          {/* Right knot barrel (cyan) */}
          <rect x="162" y="90" width="22" height="24" rx="8" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
          <line x1="169" y1="91" x2="176" y2="113" stroke="#e0f2fe" strokeWidth="2.5" />
          <line x1="176" y1="91" x2="169" y2="113" stroke="#e0f2fe" strokeWidth="2.5" />

          {/* Pull Arrows */}
          <path d="M74 78 L40 78 M47 72 L40 78 L47 84" fill="none" stroke="#fdba74" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M246 78 L280 78 M273 72 L280 78 L273 84" fill="none" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          <text x="58" y="132" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="700">Corde A</text>
          <text x="262" y="132" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">Corde B</text>

          <rect x="96" y="152" width="128" height="22" rx="11" fill="#0d1711" stroke="#a78bfa" strokeWidth="1.2" />
          <text x="160" y="166" textAnchor="middle" fill="#ddd6fe" fontSize="9.5" fontWeight="700">Jonction solide</text>
        </svg>
      );

    case 'lashing-poles':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Perches en bois assemblées par un brêlage en corde">
          <rect width="320" height="200" fill="#121a12" />
          {/* Ground */}
          <path d="M0 174 Q160 166 320 174 L320 200 L0 200 Z" fill="#18271a" />

          {/* Back tripod leg */}
          <line x1="160" y1="34" x2="176" y2="180" stroke="#573a24" strokeWidth="11" strokeLinecap="round" />
          {/* Left pole */}
          <line x1="170" y1="26" x2="88" y2="180" stroke="#7c5233" strokeWidth="13" strokeLinecap="round" />
          {/* Right pole */}
          <line x1="150" y1="26" x2="232" y2="180" stroke="#92623d" strokeWidth="13" strokeLinecap="round" />

          {/* Hanging pot line suggestion */}
          <line x1="160" y1="68" x2="160" y2="122" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M144 126 L176 126 L173 148 C173 152 147 152 147 148 Z" fill="#27323b" stroke="#64748b" strokeWidth="1.8" />
          <path d="M146 126 C146 116 174 116 174 126" fill="none" stroke="#94a3b8" strokeWidth="1.8" />

          {/* Bright Yellow-Amber Lashing Wraps at top intersection */}
          <circle cx="160" cy="54" r="26" fill="#facc15" fillOpacity="0.16" stroke="#fde047" strokeWidth="2" strokeDasharray="3 2" />
          <g stroke="#facc15" strokeWidth="4.2" strokeLinecap="round">
            <line x1="143" y1="45" x2="177" y2="49" />
            <line x1="142" y1="52" x2="178" y2="56" />
            <line x1="144" y1="59" x2="176" y2="63" />
          </g>
          {/* Frapping vertical compression line */}
          <line x1="160" y1="40" x2="160" y2="67" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />

          <rect x="202" y="34" width="102" height="22" rx="11" fill="#0d1711" stroke="#facc15" strokeWidth="1.2" />
          <text x="253" y="48" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontWeight="700">Brêlage / Trépied</text>
        </svg>
      );
  }
};
