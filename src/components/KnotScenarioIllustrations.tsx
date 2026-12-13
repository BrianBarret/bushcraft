import React from 'react';
import { ScenarioId } from '../types';

interface Props {
  scenarioId: ScenarioId;
  className?: string;
}

/** Corde tressée stylisée avec ombre portée et surbrillance pour les cartes de situation */
const SceneRope: React.FC<{
  d: string;
  main: string;
  edge: string;
  braid: string;
  w?: number;
}> = ({ d, main, edge, braid, w = 6.5 }) => (
  <g>
    <path d={d} fill="none" stroke={main} strokeOpacity="0.22" strokeWidth={w + 7} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={edge} strokeWidth={w + 2} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={main} strokeWidth={w - 0.8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={braid} strokeWidth={Math.max(1.6, w * 0.34)} strokeDasharray="1.5 5.5" strokeOpacity="0.65" strokeLinecap="round" />
  </g>
);

export const KnotScenarioIllustration: React.FC<Props> = ({ scenarioId, className = '' }) => {
  switch (scenarioId) {
    case 'ridgeline-trees':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Deux arbres reliés par une corde tendue">
          <defs>
            <linearGradient id="sc-sky1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14291f" />
              <stop offset="65%" stopColor="#0d1b14" />
              <stop offset="100%" stopColor="#09120d" />
            </linearGradient>
            <linearGradient id="sc-bark" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7a5134" />
              <stop offset="55%" stopColor="#583722" />
              <stop offset="100%" stopColor="#3b2314" />
            </linearGradient>
            <linearGradient id="sc-ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1c3424" />
              <stop offset="100%" stopColor="#0e1a12" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#sc-sky1)" />
          {/* Distant mist hills & pine silhouettes */}
          <path d="M0 144 Q90 120 175 138 T320 132 L320 200 L0 200 Z" fill="#102117" />
          <path d="M98 158 L116 92 L134 158 Z M148 156 L164 104 L180 156 Z M192 158 L212 84 L232 158 Z" fill="#152b1e" />
          {/* Forest floor */}
          <path d="M0 164 Q160 152 320 164 L320 200 L0 200 Z" fill="url(#sc-ground)" />
          <path d="M0 164 Q160 152 320 164" fill="none" stroke="#2f563c" strokeWidth="1.8" />

          {/* Back wrap of rope behind trunks (subtle) */}
          <path d="M40 118 Q55 112 70 118 M250 118 Q265 112 280 118" fill="none" stroke="#9a3412" strokeWidth="5" opacity="0.5" />

          {/* Left Pine Tree */}
          <g>
            <path d="M42 172 L45 48 L65 48 L68 172 Z" fill="url(#sc-bark)" stroke="#331d10" strokeWidth="1.4" />
            <path d="M51 64 L50 162 M60 72 L61 158" stroke="#3b2314" strokeWidth="1.4" opacity="0.6" />
            {/* Layered pine boughs */}
            <path d="M55 2 L16 62 L35 60 L10 98 L34 94 L14 114 L96 114 L76 94 L100 98 L75 60 L94 62 Z" fill="#1d452c" />
            <path d="M55 2 L24 54 L42 52 L22 86 L88 86 L68 52 L86 54 Z" fill="#275c3b" />
            <path d="M55 2 L34 42 L76 42 Z" fill="#32754b" />
          </g>

          {/* Right Pine Tree */}
          <g>
            <path d="M252 172 L255 48 L275 48 L278 172 Z" fill="url(#sc-bark)" stroke="#331d10" strokeWidth="1.4" />
            <path d="M261 64 L260 162 M270 72 L271 158" stroke="#3b2314" strokeWidth="1.4" opacity="0.6" />
            <path d="M265 2 L226 62 L245 60 L220 98 L244 94 L224 114 L306 114 L286 94 L310 98 L285 60 L304 62 Z" fill="#1d452c" />
            <path d="M265 2 L234 54 L252 52 L232 86 L298 86 L278 52 L296 54 Z" fill="#275c3b" />
            <path d="M265 2 L244 42 L286 42 Z" fill="#32754b" />
          </g>

          {/* Front Rope Wrap & Taut Braided Ridgeline */}
          <SceneRope d="M43 118 Q55 125 67 120 L253 120 Q265 125 277 118" main="#fb923c" edge="#9a3412" braid="#ffedd5" w={6.2} />

          {/* Tension indicators */}
          <g stroke="#fde68a" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M138 106 L116 106 M122 101 L116 106 L122 111" />
            <path d="M182 106 L204 106 M198 101 L204 106 L198 111" />
          </g>

          {/* Knot Focus Rings */}
          <circle cx="67" cy="120" r="11" fill="#f59e0b" fillOpacity="0.18" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx="253" cy="120" r="11" fill="#f59e0b" fillOpacity="0.18" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="3 2" />

          {/* Pills */}
          <rect x="22" y="138" width="90" height="21" rx="10.5" fill="#0b150f" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="67" y="151.5" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">1. Sibérien</text>

          <rect x="204" y="138" width="96" height="21" rx="10.5" fill="#0b150f" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="252" y="151.5" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">2. Camionneur</text>
        </svg>
      );

    case 'tarp-slide':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Tarp accroché et coulissant sur une ligne de faîte">
          <defs>
            <linearGradient id="sc-tarp" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2f6647" />
              <stop offset="50%" stopColor="#224c35" />
              <stop offset="100%" stopColor="#173524" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="#0c1912" />
          <rect x="0" y="0" width="18" height="200" fill="#4f3320" />
          <rect x="302" y="0" width="18" height="200" fill="#4f3320" />

          {/* Tarp hanging with realistic fabric fold & shadows */}
          <polygon points="82,90 238,90 268,180 52,180" fill="url(#sc-tarp)" stroke="#4ade80" strokeOpacity="0.65" strokeWidth="1.8" />
          <polygon points="82,90 160,90 160,180 52,180" fill="#0c1912" opacity="0.22" />
          {/* Webbing loops on tarp ridge */}
          <path d="M90 90 C90 77 102 77 102 90 M218 90 C218 77 230 77 230 90" fill="none" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" />

          {/* Main braided ridgeline */}
          <SceneRope d="M18 62 L302 62" main="#fbbf24" edge="#92400e" braid="#fef3c7" w={6.5} />

          {/* Prusik coils clearly wrapped OVER ridgeline */}
          {[96, 224].map((cx) => (
            <g key={cx}>
              {[-6, 0, 6].map((dx) => (
                <line key={dx} x1={cx + dx} y1="53" x2={cx + dx} y2="71" stroke="#09120c" strokeWidth="6" strokeLinecap="round" />
              ))}
              {[-6, 0, 6].map((dx) => (
                <line key={`g-${dx}`} x1={cx + dx} y1="54" x2={cx + dx} y2="70" stroke="#34d399" strokeWidth="3.8" strokeLinecap="round" />
              ))}
              <line x1={cx} y1="70" x2={cx} y2="83" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" />
              {/* Wooden toggle */}
              <line x1={cx - 11} y1="82" x2={cx + 11} y2="82" stroke="#78350f" strokeWidth="6.5" strokeLinecap="round" />
              <line x1={cx - 10} y1="82" x2={cx + 10} y2="82" stroke="#d97706" strokeWidth="3.8" strokeLinecap="round" />
              <circle cx={cx} cy="62" r="15" fill="none" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 2" />
            </g>
          ))}

          {/* Sliding arrows */}
          <g stroke="#6ee7b7" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M72 44 L48 44 M54 39 L48 44 L54 49" />
            <path d="M248 44 L272 44 M266 39 L272 44 L266 49" />
          </g>

          <rect x="98" y="16" width="124" height="22" rx="11" fill="#0b150f" stroke="#34d399" strokeWidth="1.2" />
          <text x="160" y="30" textAnchor="middle" fill="#a7f3d0" fontSize="9.6" fontWeight="700">Prusik + bâtonnet</text>
        </svg>
      );

    case 'tarp-guyline':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Coin de tarp tendu vers un piquet au sol">
          <defs>
            <linearGradient id="sc-tarp2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#357351" />
              <stop offset="100%" stopColor="#1b402c" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="#0b1815" />
          <path d="M0 156 Q160 148 320 158 L320 200 L0 200 Z" fill="#162a1d" />
          <path d="M0 156 Q160 148 320 158" fill="none" stroke="#2f563c" strokeWidth="2" />

          {/* Tarp Corner */}
          <polygon points="0,8 134,36 78,112 0,94" fill="url(#sc-tarp2)" stroke="#4ade80" strokeOpacity="0.65" strokeWidth="1.8" />
          <polygon points="104,30 134,36 116,58 92,50" fill="#153222" />
          <circle cx="116" cy="44" r="6" fill="#0b1815" stroke="#cbd5e1" strokeWidth="2.5" />

          {/* Angled Stake */}
          <g transform="translate(252, 132) rotate(26)">
            <path d="M-5 -6 L5 -6 L4 44 L0 54 L-4 44 Z" fill="#eab308" stroke="#713f12" strokeWidth="1.6" />
            <ellipse cx="0" cy="40" rx="14" ry="3.5" fill="#0b1815" opacity="0.5" />
          </g>

          {/* Guyline Rope */}
          <SceneRope d="M120 47 L248 144 C256 150 245 158 236 151 L186 112" main="#38bdf8" edge="#075985" braid="#e0f2fe" w={5.8} />

          {/* Adjustable Sliding Knot Coils */}
          <circle cx="186" cy="100" r="16" fill="#38bdf8" fillOpacity="0.16" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="3 2" />
          <g stroke="#e0f2fe" strokeWidth="3.2" strokeLinecap="round">
            <line x1="178" y1="93" x2="191" y2="104" />
            <line x1="183" y1="89" x2="196" y2="100" />
            <line x1="173" y1="97" x2="186" y2="108" />
          </g>

          {/* Slide Arrows */}
          <g stroke="#bae6fd" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M168 70 L152 58 M153 66 L152 58 L160 58" />
            <path d="M206 100 L222 112 M221 104 L222 112 L214 112" />
          </g>

          <rect x="158" y="24" width="142" height="22" rx="11" fill="#0b150f" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="229" y="38" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontWeight="700">Hauban réglable</text>
        </svg>
      );

    case 'fixed-loop':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Boucle fixe accrochée à un anneau ou mousqueton">
          <rect width="320" height="200" fill="#121712" />
          {/* Wooden branch */}
          <path d="M14 40 L94 40 C104 40 104 70 94 70 L14 70 Z" fill="#684329" stroke="#3b2314" strokeWidth="2" />
          <ellipse cx="94" cy="55" rx="7" ry="15" fill="#8f6340" stroke="#3b2314" strokeWidth="2" />
          {/* Carabiner */}
          <rect x="64" y="64" width="26" height="46" rx="13" fill="none" stroke="#94a3b8" strokeWidth="6" />
          <line x1="90" y1="79" x2="90" y2="95" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />

          {/* Bowline fixed loop with proper collar crossing */}
          <SceneRope d="M84 96 C98 76 174 74 196 102 C206 116 192 146 154 144 C118 142 84 126 84 96" main="#fb923c" edge="#9a3412" braid="#ffedd5" w={6.5} />
          <SceneRope d="M198 112 L306 112" main="#34d399" edge="#065f46" braid="#d1fae5" w={6.5} />

          {/* Bowline Collar */}
          <circle cx="196" cy="112" r="19" fill="#fb923c" fillOpacity="0.14" stroke="#fdba74" strokeWidth="1.8" strokeDasharray="3 2" />
          <SceneRope d="M188 100 C200 94 212 126 196 124 C184 122 192 104 206 112" main="#fbbf24" edge="#92400e" braid="#fef3c7" w={5.5} />

          {/* Pull Force Arrow */}
          <path d="M238 90 L286 90 M278 84 L286 90 L278 96" fill="none" stroke="#a7f3d0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="262" y="80" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontWeight="700">Charge</text>

          <rect x="86" y="158" width="152" height="22" rx="11" fill="#0b150f" stroke="#fb923c" strokeWidth="1.2" />
          <text x="162" y="172" textAnchor="middle" fill="#fed7aa" fontSize="9.5" fontWeight="700">Boucle ne se serre pas</text>
        </svg>
      );

    case 'join-ropes':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Raccordement de deux cordes de couleurs différentes">
          <rect width="320" height="200" fill="#10131c" />
          <SceneRope d="M14 102 L144 102" main="#fb923c" edge="#9a3412" braid="#ffedd5" w={7} />
          <SceneRope d="M176 102 L306 102" main="#38bdf8" edge="#075985" braid="#e0f2fe" w={7} />

          {/* Interlocking X-barrels */}
          <circle cx="160" cy="102" r="32" fill="#a78bfa" fillOpacity="0.12" stroke="#c4b5fd" strokeWidth="1.8" strokeDasharray="4 3" />
          <SceneRope d="M138 86 L138 118 M150 86 L150 118" main="#fb923c" edge="#9a3412" braid="#ffedd5" w={6.5} />
          <SceneRope d="M136 90 L152 114" main="#fb923c" edge="#9a3412" braid="#ffedd5" w={6.5} />
          <SceneRope d="M170 86 L170 118 M182 86 L182 118" main="#38bdf8" edge="#075985" braid="#e0f2fe" w={6.5} />
          <SceneRope d="M184 90 L168 114" main="#38bdf8" edge="#075985" braid="#e0f2fe" w={6.5} />

          {/* Pull Arrows */}
          <path d="M74 76 L38 76 M45 70 L38 76 L45 82" fill="none" stroke="#fdba74" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M246 76 L282 76 M275 70 L282 76 L275 82" fill="none" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          <text x="58" y="132" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="700">Corde A</text>
          <text x="262" y="132" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">Corde B</text>

          <rect x="94" y="154" width="132" height="22" rx="11" fill="#0b150f" stroke="#a78bfa" strokeWidth="1.2" />
          <text x="160" y="168" textAnchor="middle" fill="#ddd6fe" fontSize="9.5" fontWeight="700">Raccord solide</text>
        </svg>
      );

    case 'lashing-poles':
      return (
        <svg viewBox="0 0 320 200" className={`night-tint ${className}`} width="100%" height="100%" aria-label="Perches en bois assemblées par un brêlage en corde">
          <rect width="320" height="200" fill="#101911" />
          <path d="M0 172 Q160 164 320 172 L320 200 L0 200 Z" fill="#182b1c" />
          <path d="M0 172 Q160 164 320 172" fill="none" stroke="#2d5237" strokeWidth="1.8" />

          {/* Back tripod leg */}
          <line x1="160" y1="30" x2="176" y2="180" stroke="#4f3320" strokeWidth="11" strokeLinecap="round" />
          {/* Left pole */}
          <line x1="170" y1="24" x2="86" y2="180" stroke="#744b2e" strokeWidth="13" strokeLinecap="round" />
          <line x1="168" y1="26" x2="86" y2="178" stroke="#9b6a43" strokeWidth="2.5" strokeOpacity="0.45" strokeLinecap="round" />
          {/* Right pole */}
          <line x1="150" y1="24" x2="234" y2="180" stroke="#855736" strokeWidth="13" strokeLinecap="round" />
          <line x1="152" y1="26" x2="234" y2="178" stroke="#b07d52" strokeWidth="2.5" strokeOpacity="0.45" strokeLinecap="round" />

          {/* Hanging pot & warm embers */}
          <line x1="160" y1="68" x2="160" y2="120" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
          <ellipse cx="160" cy="176" rx="28" ry="6" fill="#f59e0b" fillOpacity="0.22" />
          <path d="M160 156 C166 164 168 171 164 176 C161 178 159 178 156 176 C152 171 154 164 160 156 Z" fill="#f59e0b" />
          <path d="M144 124 L176 124 L173 146 C173 150 147 150 147 146 Z" fill="#27323b" stroke="#64748b" strokeWidth="1.8" />
          <path d="M146 124 C146 114 174 114 174 124" fill="none" stroke="#94a3b8" strokeWidth="1.8" />

          {/* Braided Lashing Wraps at top intersection */}
          <circle cx="160" cy="54" r="27" fill="#facc15" fillOpacity="0.14" stroke="#fde047" strokeWidth="1.8" strokeDasharray="3 2" />
          <SceneRope d="M142 45 L178 49 M141 53 L179 57 M143 61 L177 65" main="#facc15" edge="#854d0e" braid="#fef9c3" w={5} />
          <SceneRope d="M160 38 L160 69" main="#fb923c" edge="#9a3412" braid="#ffedd5" w={4.5} />

          <rect x="200" y="32" width="106" height="22" rx="11" fill="#0b150f" stroke="#facc15" strokeWidth="1.2" />
          <text x="253" y="46" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontWeight="700">Brêlage / Trépied</text>
        </svg>
      );
  }
};
