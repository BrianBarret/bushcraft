import React, { useState } from 'react';
import { Flame, ShieldAlert, Sparkles, Trees } from 'lucide-react';
import { BivouacEnv } from '../types';

interface FireMethod {
  id: 'firesteel' | 'wet-match' | 'bow-drill';
  name: string;
  difficulty: string;
  bestFor: string;
  material: string[];
  steps: string[];
  tip: string;
}

const FIRE_METHODS: FireMethod[] = [
  {
    id: 'firesteel',
    name: '1. Firesteel (Pierre à feu)',
    difficulty: 'Fiable par tous les temps',
    bestFor: 'Méthode reine en bushcraft — fonctionne même mouillé',
    material: [
      'Barre de ferrocérium + dos de couteau à 90° (arête vive)',
      'Amadou fibreux très fin (écorce de bouleau grattée, bois gras / fatwood, coton vaseliné)',
      'Lit de petits copeaux (feather sticks) + bois mort fin'
    ],
    steps: [
      'Prépare TOUT ton bois avant la 1re étincelle (amadou + 3 tas de calibres : allumette, crayon, pouce).',
      'Pose l’amadou sur une écorce sèche ou des bâtons pour l’isoler de l’humidité du sol.',
      'Plante le bout du firesteel juste à côté de l’amadou et TIRE le firesteel vers toi (en gardant le grattoir fixe) : tu ne disperses pas ton nid d’amadou !',
      'Dès la flamme, pose doucement tes brindilles sèches en tipi sans écraser l’arrivée d’air.'
    ],
    tip: 'Gratte d’abord lentement le firesteel sans faire d’étincelles pour déposer un petit tas de poudre de magnésium/ferro sur l’amadou, puis envoie une grosse étincelle dessus.'
  },
  {
    id: 'wet-match',
    name: '2. Briquet / Allumettes sous la pluie',
    difficulty: 'Facile mais demande de la préparation',
    bestFor: 'Conditions humides où tout semble trempé en forêt',
    material: [
      'Briquet Bic (ou allumettes tempête) tenu au chaud dans une poche intérieure',
      'Branches mortes encore ACCROCHÉES aux arbres (jamais au sol !)',
      'Couteau solide pour fendre et atteindre le cœur sec du bois'
    ],
    steps: [
      'Ne ramasse pas le bois par terre : cherche des branches mortes basses sur les résineux (épicéa, pin) ou fends un rondin mort de la taille du poignet.',
      'Le cœur d’un bois fendu est presque toujours sec : taille 3 ou 4 « feather sticks » (bâtons hérissons aux boucles très fines).',
      'Crée une plateforme sèche avec 2 ou 3 demi-bûches fendues posées à plat sur le sol mouillé.',
      'Protège la flamme du vent avec ton dos, allume les boucles les plus fines par-dessous et alimente progressivement.'
    ],
    tip: 'Si un briquet à pierre est mouillé, roule la molette 10 fois à l’envers sur ton pantalon sec pour sécher la pierre avant de frotter.'
  },
  {
    id: 'bow-drill',
    name: '3. Arc à feu (Friction primitive)',
    difficulty: 'Avancé (technique & bois sec)',
    bestFor: 'Autonomie totale sans briquet ni firesteel',
    material: [
      'Planchette + drille en bois tendre et très sec (noisetier, saule, tilleul, peuplier)',
      'Arc en bois souple (~70 cm) + corde solide (paracorde)',
      'Paumelle en bois dur ou pierre creuse (graissée avec un peu de sève/feuille verte)',
      'Nid d’amadou très aéré (herbes sèches frottées, écorce interne de châtaignier/clématite)'
    ],
    steps: [
      'Taille une encoche en « V » (part de camembert à 1/8) jusqu’au centre du trou pré-brûlé dans la planchette. Glisse une feuille/écorce dessous.',
      'Bloque la planchette avec le pied gauche, colle ton poignet gauche contre ton tibia pour stabiliser la paumelle bien verticale.',
      'Actionne l’arc par grands mouvements amples et réguliers jusqu’à une fumée dense, puis accélère 15 secondes pour former une braise noire fumante dans l’encoche.',
      'Tapote doucement pour décoller la braise, transfère-la dans le nid d’amadou et souffle lentement, longuement, jusqu’à l’embrasement.'
    ],
    tip: 'Test de l’ongle : ton ongle doit légèrement marquer le bois de la planchette et de la drille. Trop dur = ça polit sans braiser ; trop pourri = ça s’effrite.'
  }
];

const WOOD_LADDER = [
  { name: '1. Amadou', size: 'Cheveu / poudre', ex: 'Écorce de bouleau grattée, résine, herbes sèches, coton' },
  { name: '2. Allumette', size: '2 – 4 mm', ex: 'Brindilles mortes sur résineux, copeaux fins (feather sticks)' },
  { name: '3. Crayon', size: '6 – 10 mm', ex: 'Rameaux secs cassant net (« crac » sec, jamais mou)' },
  { name: '4. Pouce', size: '2 – 3 cm', ex: 'Branches mortes moyennes ou bois refendu' },
  { name: '5. Poignet', size: '6 – 10 cm', ex: 'Bûches de bois dur (chêne, hêtre, charme) pour des braises longues' }
];

const FIRE_LAYS = [
  {
    id: 'tipi',
    name: 'Foyer Tipi',
    usage: 'Démarrage rapide & flamme haute (bouillir de l’eau vite)',
    desc: 'Brindilles dressées en cône autour de l’amadou avec une ouverture face au vent.'
  },
  {
    id: 'upside-down',
    name: 'Pyramide inversée',
    usage: 'Feu longue durée sans entretien (idéal bivouac / pluie)',
    desc: 'Grosses bûches serrées en bas, moyennes au milieu, petit bois et allumage AU SOMMET. Les braises descendent seules !'
  },
  {
    id: 'dakota',
    name: 'Foyer Dakota (trou)',
    usage: 'Discret, coupe-vent et très économe en bois',
    desc: 'Un trou de combustion (30 cm) relié en tunnel à un second conduit d’arrivée d’air face au vent : effet forge garanti.'
  }
];

const FireMethodSvg: React.FC<{ id: FireMethod['id'] }> = ({ id }) => (
  <svg viewBox="0 0 360 155" className="night-tint" style={{ width: '100%', height: 'auto', display: 'block', background: '#111610', borderRadius: 12 }}>
    <rect y="122" width="360" height="33" fill="#1a241b" />
    {id === 'firesteel' && (
      <>
        {/* Dry bark base */}
        <rect x="74" y="114" width="128" height="12" rx="4" fill="#5c3d28" />
        {/* Tinder nest */}
        <ellipse cx="138" cy="108" rx="34" ry="14" fill="#854d0e" stroke="#eab308" strokeWidth="1.5" strokeDasharray="4 2" />
        {/* Firesteel rod */}
        <line x1="156" y1="106" x2="236" y2="38" stroke="#94a3b8" strokeWidth="9" strokeLinecap="round" />
        <rect x="226" y="24" width="26" height="18" rx="4" fill="#f59e0b" transform="rotate(-40 236 38)" />
        {/* Knife spine fixed */}
        <polygon points="178,74 232,88 228,96 174,80" fill="#cbd5e1" />
        {/* Pull arrow on firesteel */}
        <path d="M254 44 L286 18 M276 17 L286 18 L283 27" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
        <text x="292" y="42" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Tirer le</text>
        <text x="292" y="53" fill="#6ee7b7" fontSize="9.5" fontWeight="700">firesteel</text>
        {/* Sparks shower */}
        <g stroke="#fde047" strokeWidth="2.2" strokeLinecap="round">
          <line x1="176" y1="84" x2="152" y2="96" />
          <line x1="172" y1="88" x2="138" y2="104" />
          <line x1="180" y1="88" x2="162" y2="108" />
          <line x1="168" y1="82" x2="146" y2="88" />
        </g>
        <circle cx="144" cy="102" r="4" fill="#fef08a" />
        <circle cx="156" cy="96" r="3" fill="#fb923c" />
      </>
    )}

    {id === 'wet-match' && (
      <>
        {/* Dry split logs platform */}
        <rect x="70" y="114" width="220" height="12" rx="4" fill="#7c5233" />
        <text x="180" y="142" textAnchor="middle" fill="#a8baa9" fontSize="9.5" fontWeight="700">Plateforme sèche isolée du sol humide</text>
        {/* Feather stick */}
        <line x1="138" y1="112" x2="210" y2="48" stroke="#d97706" strokeWidth="9" strokeLinecap="round" />
        {/* Thin curls */}
        <g fill="none" stroke="#fde68a" strokeWidth="2.4" strokeLinecap="round">
          <path d="M158 94 C144 90 140 100 148 106" />
          <path d="M168 84 C154 80 150 90 158 96" />
          <path d="M178 75 C164 71 160 81 168 87" />
          <path d="M162 96 C176 102 182 94 174 86" />
        </g>
        {/* Flame underneath */}
        <path d="M148 92 C156 100 158 108 154 114 C150 118 144 118 142 114 C138 108 142 100 148 92 Z" fill="#f59e0b" />
        <text x="86" y="60" fill="#fde68a" fontSize="10" fontWeight="700">Feather stick</text>
        <text x="86" y="73" fill="#a8baa9" fontSize="9">(cœur de bois fendu)</text>
      </>
    )}

    {id === 'bow-drill' && (
      <>
        {/* Hearth board with V-notch */}
        <rect x="86" y="110" width="186" height="14" rx="4" fill="#7c5233" />
        <polygon points="168,110 180,110 174,124" fill="#0f1510" />
        {/* Glowing ember under notch */}
        <circle cx="174" cy="121" r="6" fill="#ef4444" />
        <circle cx="174" cy="121" r="3" fill="#fde047" />
        {/* Vertical spindle */}
        <rect x="169" y="34" width="10" height="78" rx="3" fill="#b45309" />
        {/* Top handhold */}
        <rect x="150" y="24" width="48" height="14" rx="7" fill="#475569" />
        {/* Bow & string */}
        <path d="M72 78 Q180 42 292 78" fill="none" stroke="#92623d" strokeWidth="5" strokeLinecap="round" />
        <line x1="72" y1="78" x2="292" y2="78" stroke="#34d399" strokeWidth="2.5" />
        {/* Back & forth arrows */}
        <path d="M242 96 L284 96 M278 91 L284 96 L278 101" fill="none" stroke="#6ee7b7" strokeWidth="2.2" />
        <path d="M116 96 L74 96 M80 91 L74 96 L80 101" fill="none" stroke="#6ee7b7" strokeWidth="2.2" />
        <text x="174" y="144" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">Braise dans l’encoche en V</text>
      </>
    )}
  </svg>
);

interface Props {
  bivEnv: BivouacEnv;
}

export const FireView: React.FC<Props> = ({ bivEnv }) => {
  const [methodId, setMethodId] = useState<FireMethod['id']>('firesteel');
  const active = FIRE_METHODS.find((m) => m.id === methodId) ?? FIRE_METHODS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="page-header" style={{ marginBottom: 2 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <h1 className="page-title">Faire un feu</h1>
          <span className="badge badge-emerald">
            {bivEnv === 'foret' ? '🌲 Milieu arboré' : '🏜️ Désert / Milieu ouvert'}
          </span>
        </div>
        <p className="page-desc">
          Trouver le bon combustible, démarrer (3 méthodes) et entretenir son foyer en sécurité.
        </p>
      </div>

      {bivEnv === 'ouvert' && (
        <div className="tip-box">
          <strong>Adaptation Milieu ouvert / Vent :</strong> creuse un <strong>foyer Dakota (trou)</strong> ou un muret coupe-vent en pierres sèches pour protéger la flamme et économiser le peu de bois disponible (broussailles sèches, racines, herbes sèches).
        </div>
      )}

      {/* Method Selector */}
      <div className="segmented" style={{ marginBottom: 0 }}>
        <button className={`seg-btn ${methodId === 'firesteel' ? 'active' : ''}`} onClick={() => setMethodId('firesteel')}>
          <Sparkles size={15} /> Firesteel
        </button>
        <button className={`seg-btn ${methodId === 'wet-match' ? 'active' : ''}`} onClick={() => setMethodId('wet-match')}>
          <Flame size={15} /> Milieu humide
        </button>
        <button className={`seg-btn ${methodId === 'bow-drill' ? 'active' : ''}`} onClick={() => setMethodId('bow-drill')}>
          <Trees size={15} /> Arc à feu
        </button>
      </div>

      {/* Selected Method Card */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.18rem' }}>{active.name}</h2>
            <p style={{ margin: '2px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{active.bestFor}</p>
          </div>
          <span className="badge badge-amber">{active.difficulty}</span>
        </div>

        <FireMethodSvg id={active.id} />

        <div style={{ background: 'var(--bg-elevated)', padding: 12, borderRadius: 12 }}>
          <div style={{ fontWeight: 700, fontSize: '0.84rem', marginBottom: 6, color: 'var(--accent-amber)' }}>
            Matériel nécessaire :
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            {active.material.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 8 }}>Marche à suivre :</div>
          <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
            {active.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>

        <div className="tip-box">
          <strong>Astuce terrain :</strong> {active.tip}
        </div>
      </div>

      {/* Wood Sizing Ladder */}
      <div className="card">
        <h3 style={{ margin: '0 0 10px', fontSize: '1.02rem' }}>La règle d’or : préparer les 5 calibres AVANT d’allumer</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {WOOD_LADDER.map((w, i) => (
            <div
              key={w.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '9px 12px',
                borderRadius: 10,
                background: 'var(--bg-elevated)'
              }}
            >
              <div
                style={{
                  width: 8 + i * 5,
                  height: 8 + i * 5,
                  borderRadius: '50%',
                  background: 'var(--accent-amber)',
                  opacity: 0.45 + i * 0.13,
                  flexShrink: 0
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '0.88rem' }}>{w.name}</strong>
                  <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-amber)' }}>{w.size}</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>{w.ex}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fire Lays */}
      <div className="grid-3">
        {FIRE_LAYS.map((f) => (
          <div key={f.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--accent-amber)' }}>{f.name}</div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)' }}>{f.usage}</div>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Safety & Leave No Trace */}
      <div className="warn-box">
        <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
          <ShieldAlert size={17} /> Sécurité, réglementation &amp; extinction
        </div>
        <div style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
          Vérifie toujours l’autorisation locale (en France : interdit à moins de 200 m des bois/forêts selon arrêtés préfectoraux et parcs). Avant de partir : <strong>noie, brasse les cendres, re-noie</strong> jusqu’à pouvoir poser le dos de la main au-dessus sans sentir aucune chaleur.
        </div>
      </div>
    </div>
  );
};
