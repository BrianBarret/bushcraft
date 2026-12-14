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

const FireMethodSvg: React.FC<{ id: FireMethod['id'] }> = ({ id }) => {
  const uid = `fire-${id}`;
  return (
    <svg
      viewBox="0 0 360 165"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        background: 'var(--illus-bg)',
        borderRadius: 12,
        border: '1px solid var(--border-subtle)'
      }}
    >
      <defs>
        <pattern id={`${uid}-hatch`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="var(--illus-grid)" strokeWidth="1.2" />
        </pattern>
        <marker id={`${uid}-arr`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--illus-rope-2)" />
        </marker>
      </defs>

      <rect width="360" height="165" fill="var(--illus-bg)" />
      <path d="M-10 38 Q95 22 185 38 T370 28" fill="none" stroke="var(--illus-grid)" strokeWidth="1" />
      <path d="M10 20 L10 10 L20 10 M350 20 L350 10 L340 10" fill="none" stroke="var(--illus-ink-soft)" strokeWidth="1.2" opacity="0.6" />

      {/* Sol hachuré */}
      <rect y="126" width="360" height="39" fill="var(--illus-ground)" />
      <rect y="126" width="360" height="39" fill={`url(#${uid}-hatch)`} />
      <line x1="0" y1="126" x2="360" y2="126" stroke="var(--illus-ink)" strokeWidth="1.7" />

      {id === 'firesteel' && (
        <>
          {/* Écorce isolante */}
          <rect x="64" y="116" width="136" height="10" rx="2" fill="var(--illus-wood-shade)" stroke="var(--illus-ink)" strokeWidth="1.4" />
          {/* Nid d'amadou fibreux */}
          <ellipse cx="132" cy="107" rx="34" ry="13" fill="var(--illus-wood)" stroke="var(--illus-ink)" strokeWidth="1.5" />
          <path d="M106 108 Q120 98 134 108 Q146 99 158 109" fill="none" stroke="var(--illus-ink)" strokeWidth="1.1" strokeDasharray="3 2" />

          {/* Barre de ferrocérium plantée devant le nid */}
          <line x1="158" y1="108" x2="238" y2="34" stroke="var(--illus-ink)" strokeWidth="9" strokeLinecap="round" />
          <line x1="158" y1="108" x2="238" y2="34" stroke="var(--illus-ink-soft)" strokeWidth="5.4" strokeLinecap="round" />
          {/* Manche du firesteel */}
          <rect x="228" y="21" width="26" height="17" rx="4" fill="var(--illus-rope)" stroke="var(--illus-ink)" strokeWidth="1.5" transform="rotate(-42 238 34)" />

          {/* Dos de lame fixe à 90° */}
          <polygon points="184,72 248,84 244,94 180,80" fill="var(--illus-badge-bg)" stroke="var(--illus-ink)" strokeWidth="1.6" strokeLinejoin="round" />
          <text x="248" y="99" textAnchor="end" fill="var(--illus-ink-soft)" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)">DOS FIXE 90°</text>

          {/* Flèche de traction (on tire le firesteel vers soi) */}
          <path d="M254 44 L288 18" stroke="var(--illus-rope-2)" strokeWidth="2.2" markerEnd={`url(#${uid}-arr)`} />
          <text x="294" y="34" fill="var(--illus-rope-2)" fontSize="8.6" fontWeight="800" fontFamily="var(--font-mono)">TIRER</text>
          <text x="294" y="45" fill="var(--illus-ink-soft)" fontSize="7.8" fontFamily="var(--font-mono)">VERS SOI</text>

          {/* Gerbe d'étincelles 3000°C */}
          <g stroke="var(--illus-flame)" strokeWidth="2" strokeLinecap="round">
            <line x1="180" y1="82" x2="152" y2="96" />
            <line x1="176" y1="88" x2="138" y2="105" />
            <line x1="184" y1="90" x2="162" y2="109" />
            <line x1="170" y1="79" x2="146" y2="87" />
          </g>
          <circle cx="138" cy="104" r="4" fill="var(--illus-flame-core)" stroke="var(--illus-flame)" strokeWidth="1.4" />
          <circle cx="152" cy="96" r="2.6" fill="var(--illus-flame-core)" />

          <rect x="64" y="138" width="232" height="19" rx="9.5" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
          <text x="180" y="150.5" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">COUTEAU FIXE • NE DISPERSE PAS L’AMADOU</text>
        </>
      )}

      {id === 'wet-match' && (
        <>
          {/* Plateforme de rondins refendus isolant du sol mouillé */}
          <g stroke="var(--illus-ink)" strokeWidth="1.5">
            <rect x="64" y="114" width="70" height="12" rx="2" fill="var(--illus-wood)" />
            <rect x="138" y="114" width="70" height="12" rx="2" fill="var(--illus-wood-shade)" />
            <rect x="212" y="114" width="76" height="12" rx="2" fill="var(--illus-wood)" />
          </g>

          {/* Feather stick (bâton hérisson au cœur sec) */}
          <line x1="142" y1="112" x2="218" y2="42" stroke="var(--illus-ink)" strokeWidth="10" strokeLinecap="round" />
          <line x1="142" y1="112" x2="218" y2="42" stroke="var(--illus-wood)" strokeWidth="6.5" strokeLinecap="round" />

          {/* Boucles fines de copeaux */}
          <g fill="none" stroke="var(--illus-rope)" strokeWidth="2.1" strokeLinecap="round">
            <path d="M162 93 C145 88 140 99 150 105" />
            <path d="M174 82 C157 77 152 88 162 94" />
            <path d="M186 71 C169 66 164 77 174 83" />
            <path d="M168 95 C185 101 190 91 180 83" />
          </g>

          {/* Flamme abritée par-dessous */}
          <path d="M148 88 C156 97 158 106 153 113 C150 116 144 116 141 113 C136 106 140 97 148 88 Z" fill="var(--illus-flame)" stroke="var(--illus-ink)" strokeWidth="1.3" />
          <path d="M148 98 C151 103 152 108 150 112 C148 114 146 114 145 112 C143 108 144 103 148 98 Z" fill="var(--illus-flame-core)" />

          {/* Cotation / légende technique */}
          <text x="64" y="46" fill="var(--illus-ink)" fontSize="9.5" fontWeight="800" fontFamily="var(--font-mono)">FEATHER STICK</text>
          <text x="64" y="59" fill="var(--illus-ink-soft)" fontSize="8.3" fontFamily="var(--font-mono)">cœur sec de bois fendu</text>
          <line x1="128" y1="62" x2="156" y2="82" stroke="var(--illus-ink-soft)" strokeWidth="1.2" strokeDasharray="3 2" />

          <rect x="52" y="138" width="256" height="19" rx="9.5" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
          <text x="180" y="150.5" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">PLATEFORME SÈCHE • ALLUMAGE SOUS COPEAUX</text>
        </>
      )}

      {id === 'bow-drill' && (
        <>
          {/* Planchette avec encoche V coupée */}
          <rect x="86" y="110" width="188" height="14" rx="2" fill="var(--illus-wood)" stroke="var(--illus-ink)" strokeWidth="1.6" />
          <polygon points="172,110 186,110 179,124" fill="var(--illus-bg)" stroke="var(--illus-ink)" strokeWidth="1.3" />
          {/* Braise fumante sous l'encoche */}
          <circle cx="179" cy="122" r="6" fill="var(--illus-flame)" stroke="var(--illus-ink)" strokeWidth="1.3" />
          <circle cx="179" cy="122" r="2.6" fill="var(--illus-flame-core)" />

          {/* Drille verticale */}
          <rect x="174" y="34" width="10" height="77" rx="2" fill="var(--illus-wood-shade)" stroke="var(--illus-ink)" strokeWidth="1.6" />
          {/* Paumelle de pression */}
          <rect x="155" y="21" width="48" height="14" rx="6" fill="var(--illus-badge-bg)" stroke="var(--illus-ink)" strokeWidth="1.6" />
          <text x="210" y="31" fill="var(--illus-ink-soft)" fontSize="8" fontFamily="var(--font-mono)">PAUMELLE</text>

          {/* Arc + corde enroulée 1 tour */}
          <path d="M68 74 Q180 38 292 74" fill="none" stroke="var(--illus-ink)" strokeWidth="6" strokeLinecap="round" />
          <path d="M68 74 Q180 38 292 74" fill="none" stroke="var(--illus-wood)" strokeWidth="3.4" strokeLinecap="round" />
          <line x1="68" y1="74" x2="292" y2="74" stroke="var(--illus-rope)" strokeWidth="2.4" />
          <circle cx="179" cy="74" r="7" fill="none" stroke="var(--illus-rope)" strokeWidth="2" />

          {/* Vecteurs va-et-vient */}
          <path d="M242 94 L286 94" stroke="var(--illus-rope-2)" strokeWidth="2" markerEnd={`url(#${uid}-arr)`} />
          <path d="M118 94 L74 94" stroke="var(--illus-rope-2)" strokeWidth="2" markerEnd={`url(#${uid}-arr)`} />

          <rect x="52" y="138" width="256" height="19" rx="9.5" fill="var(--illus-badge-bg)" stroke="var(--illus-ink-soft)" strokeWidth="1" />
          <text x="180" y="150.5" textAnchor="middle" fill="var(--illus-ink)" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)">ENCOCHE EN V (1/8) • BRAISE PAR FRICTION</text>
        </>
      )}
    </svg>
  );
};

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
