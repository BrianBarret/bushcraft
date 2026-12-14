import React, { useEffect, useState } from 'react';
import { CloudRain, Flame, ShieldAlert, Sparkles } from 'lucide-react';
import { BivouacEnv } from '../types';

type FireTabId = 'firesteel' | 'wet-match' | 'foyers';
type FoyerId = 'tipi' | 'pyramide' | 'dakota';

interface FireMethod {
  id: 'firesteel' | 'wet-match';
  name: string;
  badge: string;
  bestFor: string;
  imageFile: string;
  caption: string;
  materialTitle: string;
  material: string[];
  steps: string[];
  tipLabel: string;
  tip: string;
}

interface FoyerDef {
  id: FoyerId;
  tabLabel: string;
  name: string;
  badge: string;
  bestFor: string;
  imageFile: string;
  caption: string;
  steps: string[];
  tip: string;
}

const FIRE_METHODS: Record<'firesteel' | 'wet-match', FireMethod> = {
  firesteel: {
    id: 'firesteel',
    name: 'Firesteel (Pierre à feu)',
    badge: 'Tous temps',
    bestFor: 'Méthode reine en bushcraft — fonctionne même mouillé',
    imageFile: 'illustrations/fire-firesteel.jpg',
    caption: 'FERRO PLANTÉ SUR ÉCORCE • TIRER LA BARRE VERS SOI',
    materialTitle: 'Matériel nécessaire',
    material: [
      'Barre de ferrocérium + grattoir ou dos de couteau à 90° (arête vive)',
      'Amadou fibreux très fin (écorce de bouleau grattée, fatwood, coton vaseliné)',
      'Écorce sèche isolante sous le nid + copeaux secs'
    ],
    steps: [
      'Prépare TOUT ton bois avant la 1re étincelle (les 5 calibres prêts à portée de main).',
      'Pose l’amadou sur une écorce sèche pour l’isoler de l’humidité du sol.',
      'Plante le bout du firesteel à côté du nid et TIRE le firesteel vers toi (en gardant le couteau fixe) pour ne pas disperser l’amadou.',
      'Dès la flamme, pose doucement tes brindilles sèches sans écraser l’arrivée d’air.'
    ],
    tipLabel: 'Astuce terrain :',
    tip: 'Gratte d’abord lentement sans étincelles pour déposer un petit tas de poudre de ferro sur l’amadou, puis envoie une grosse étincelle franche dessus.'
  },
  'wet-match': {
    id: 'wet-match',
    name: 'Briquet & allumettes (milieu humide)',
    badge: 'Sous pluie',
    bestFor: 'Atteindre le cœur sec du bois quand la forêt est trempée',
    imageFile: 'illustrations/fire-wetwood.jpg',
    caption: 'PLATEFORME DE RONDINS FENDUS + FEATHER STICKS',
    materialTitle: 'Où trouver du bois sec ?',
    material: [
      'Branches mortes encore ACCROCHÉES aux arbres (jamais ramassées au sol)',
      'Cœur sec d’un rondin mort de la taille du poignet refendu au couteau',
      'Briquet Bic tenu au chaud en poche intérieure + allumettes tempête'
    ],
    steps: [
      'Fends 3 ou 4 demi-bûches et pose-les à plat sur la terre mouillée : c’est ta plateforme sèche.',
      'Taille 2 à 4 « feather sticks » (bâtons hérissons aux copeaux très fins) dans le cœur sec du bois fendu.',
      'Protège la flamme du vent avec ton dos, allume les boucles les plus fines par-dessous et alimente progressivement.'
    ],
    tipLabel: 'Briquet mouillé :',
    tip: 'Si la pierre d’un briquet est mouillée, roule la molette 10 fois à l’envers sur ton pantalon sec pour sécher la pierre avant de frotter.'
  }
};

const FOYERS: Record<FoyerId, FoyerDef & { openCompatible: boolean }> = {
  tipi: {
    id: 'tipi',
    tabLabel: '⛺ Tipi',
    name: 'Foyer Tipi (Cône)',
    badge: 'Démarrage rapide',
    bestFor: 'Flamme haute pour bouillir de l’eau vite avec brindilles et petit bois.',
    imageFile: 'illustrations/fire-tipi.jpg',
    caption: 'BRINDILLES EN CÔNE • OUVERTURE FACE AU VENT',
    openCompatible: true,
    steps: [
      'Pose ton nid d’amadou sur une écorce ou pierre plate sèche pour l’isoler du sol.',
      'Appuie les brindilles sèches en cône serré tout autour (protégé derrière un muret de pierres s’il y a du vent).',
      'Laisse une ouverture en V face au vent pour l’allumage et le tirage d’air.'
    ],
    tip: 'En milieu ouvert sans gros bois, alimente juste par poignées de brindilles et broussailles sèches le temps de bouillir ton eau.'
  },
  pyramide: {
    id: 'pyramide',
    tabLabel: '🪵 Pyramide',
    name: 'Pyramide inversée',
    badge: 'Longue durée',
    bestFor: 'Brûle 2 à 4 h presque sans entretien : idéal bivouac du soir en forêt.',
    imageFile: 'illustrations/fire-pyramid.jpg',
    caption: 'GROSSES BÛCHES EN BAS • ALLUMAGE AU SOMMET',
    openCompatible: false,
    steps: [
      'Dispose 4 à 5 grosses bûches bien serrées côte à côte au sol (elles isolent de l’humidité).',
      'Croise à 90° une couche de rondins moyens, puis calibre pouce, puis calibre crayon.',
      'Allume ton amadou TOUT EN HAUT : les braises descendent seules vers les bûches inférieures !'
    ],
    tip: 'Très peu de fumée et quasiment aucune surveillance pendant que tu installes ton camp ou prépares le repas.'
  },
  dakota: {
    id: 'dakota',
    tabLabel: '🕳️ Dakota',
    name: 'Foyer Dakota (enterré)',
    badge: 'Coupe-vent',
    bestFor: 'Effet forge très économe en brindilles, protégé des rafales et discret.',
    imageFile: 'illustrations/fire-dakota.jpg',
    caption: 'COUPE : CONDUIT D’AIR AU VENT → CHAMBRE DE FEU',
    openCompatible: true,
    steps: [
      'Creuse un trou principal (30 cm de profondeur, 25–30 cm de large) pour le feu.',
      'À ~30 cm côté vent dominant, creuse un conduit plus étroit incliné qui rejoint le fond du 1er trou en tunnel.',
      'Pose 2 bâtons verts (ou pierres plates) en travers du bord pour y caler directement ton quart inox.'
    ],
    tip: 'Évite les sols riches en racines ou tourbe ; idéal en milieu ouvert pour faire bouillir 1 L avec une simple poignée de brindilles.'
  }
};

const WOOD_LADDER_FORET = [
  { name: '1. Amadou', size: 'Cheveu / poudre', ex: 'Écorce de bouleau grattée, résine, herbes sèches, coton' },
  { name: '2. Allumette', size: '2 – 4 mm', ex: 'Brindilles mortes sur résineux, copeaux fins (feather sticks)' },
  { name: '3. Crayon', size: '6 – 10 mm', ex: 'Rameaux secs cassant net (« crac » sec, jamais mou)' },
  { name: '4. Pouce', size: '2 – 3 cm', ex: 'Branches mortes moyennes ou bois refendu' },
  { name: '5. Poignet', size: '6 – 10 cm', ex: 'Bûches de bois dur (chêne, hêtre, charme) pour des braises longues' }
];

const WOOD_LADDER_OUVERT = [
  { name: '1. Amadou', size: 'Fibre fine', ex: 'Herbes sèches frottées, duvets végétaux, coton vaseliné' },
  { name: '2. Brindilles fines', size: '1 – 4 mm', ex: 'Tiges sèches cassantes, broussailles basses, touffes mortes' },
  { name: '3. Rameaux / Bois sec', size: '5 – 15 mm', ex: 'Branches mortes d’arbustes, bois flotté sec, bouse très sèche' }
];

interface Props {
  bivEnv: BivouacEnv;
}

export const FireView: React.FC<Props> = ({ bivEnv }) => {
  const isOuvert = bivEnv === 'ouvert';
  const [tab, setTab] = useState<FireTabId>('firesteel');
  const [foyerId, setFoyerId] = useState<FoyerId>(isOuvert ? 'dakota' : 'tipi');

  useEffect(() => {
    setFoyerId(isOuvert ? 'dakota' : 'tipi');
  }, [isOuvert]);

  const baseUrl = import.meta.env.BASE_URL || '/';
  const woodLadder = isOuvert ? WOOD_LADDER_OUVERT : WOOD_LADDER_FORET;
  const availableFoyers = (Object.keys(FOYERS) as FoyerId[]).filter(
    (fid) => !isOuvert || FOYERS[fid].openCompatible
  );

  const renderWoodLadder = () => (
    <div className="card">
      <h3 style={{ margin: '0 0 10px', fontSize: '1rem' }}>
        {isOuvert
          ? 'Combustible en milieu ouvert : préparer ses brindilles AVANT d’allumer'
          : 'La règle d’or : préparer les 5 calibres AVANT d’allumer'}
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {woodLadder.map((w, i) => (
          <div
            key={w.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 11,
              padding: '8px 11px',
              borderRadius: 10,
              background: 'var(--bg-elevated)'
            }}
          >
            <div
              style={{
                width: 8 + i * 4.5,
                height: 8 + i * 4.5,
                borderRadius: '50%',
                background: 'var(--accent-amber)',
                opacity: 0.45 + i * 0.13,
                flexShrink: 0
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.86rem' }}>{w.name}</strong>
                <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-amber)' }}>
                  {w.size}
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 2 }}>{w.ex}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const activeMethod = tab !== 'foyers' ? FIRE_METHODS[tab] : null;
  const activeFoyer = availableFoyers.includes(foyerId) ? FOYERS[foyerId] : FOYERS[availableFoyers[0]];

  const methodTitle =
    isOuvert && tab === 'wet-match'
      ? 'Briquet & allumettes (brindilles & vent)'
      : activeMethod?.name;
  const methodBestFor =
    isOuvert && tab === 'wet-match'
      ? 'Allumer rapidement des herbes et brindilles sèches à l’abri du vent'
      : activeMethod?.bestFor;
  const methodMaterial =
    isOuvert && tab === 'wet-match'
      ? [
          'Touffes d’herbes sèches frottées + brindilles fines d’arbustes (cassant net)',
          '2 à 4 grosses pierres disposées en muret coupe-vent',
          'Briquet Bic ou allumettes tempête'
        ]
      : activeMethod?.material ?? [];
  const methodSteps =
    isOuvert && tab === 'wet-match'
      ? [
          'Monte un petit muret coupe-vent en pierres (ou creuse un foyer Dakota) avant de sortir ta flamme.',
          'Fais un nid d’herbes sèches frottées + brindilles très fines (jamais tassées).',
          'Allume par-dessous dos au vent et alimente régulièrement en petites brindilles : la flamme brûle vite en milieu ouvert.'
        ]
      : isOuvert && tab === 'firesteel'
        ? [
            'Prépare tout ton tas de brindilles et broussailles sèches AVANT la 1re étincelle.',
            'Pose l’amadou sur une pierre plate ou terre sèche à l’abri d’un petit muret de pierres.',
            'Plante le bout du firesteel à côté du nid et TIRE le firesteel vers toi (couteau fixe) pour ne pas disperser l’amadou.',
            'Alimente vite avec des tiges fines bien sèches (pas besoin de grosses bûches).'
          ]
        : activeMethod?.steps ?? [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <h1 className="page-title">Faire un feu</h1>
          <span className="badge badge-emerald">
            {bivEnv === 'foret' ? '🌲 Milieu arboré' : '🏜️ Désert / Ouvert'}
          </span>
        </div>
        <p className="page-desc">
          Allumage au firesteel, technique par temps humide et choix du bon type de foyer.
        </p>
      </div>

      {/* 3 onglets propres sans aucun débordement horizontal */}
      <div className="fire-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'firesteel'}
          className={`fire-tab ${tab === 'firesteel' ? 'active' : ''}`}
          onClick={() => setTab('firesteel')}
        >
          <Sparkles size={14} /> Firesteel
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'wet-match'}
          className={`fire-tab ${tab === 'wet-match' ? 'active' : ''}`}
          onClick={() => setTab('wet-match')}
        >
          <CloudRain size={14} /> Briquet
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'foyers'}
          className={`fire-tab ${tab === 'foyers' ? 'active' : ''}`}
          onClick={() => setTab('foyers')}
        >
          <Flame size={14} /> Foyers
        </button>
      </div>

      {/* ONGLET 1 & 2 : FIRESTEEL ou MILIEU HUMIDE (sans les types de foyer dessous) */}
      {activeMethod && (
        <>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.14rem' }}>{methodTitle}</h2>
                <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {methodBestFor}
                </p>
              </div>
              <span className="badge badge-amber">{activeMethod.badge}</span>
            </div>

            <div className="sketch-plate">
              <img src={`${baseUrl}${activeMethod.imageFile}`} alt={methodTitle} />
              <div className="sketch-caption">{activeMethod.caption}</div>
            </div>

            <div style={{ background: 'var(--bg-elevated)', padding: 11, borderRadius: 11 }}>
              <div style={{ fontWeight: 700, fontSize: '0.83rem', marginBottom: 6, color: 'var(--accent-amber)' }}>
                {activeMethod.materialTitle} :
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {methodMaterial.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 7 }}>Marche à suivre :</div>
              <ol
                style={{
                  margin: 0,
                  paddingLeft: 19,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 7,
                  fontSize: '0.86rem',
                  lineHeight: 1.5,
                  color: 'var(--text-secondary)'
                }}
              >
                {methodSteps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>

            <div className="tip-box">
              <strong>{activeMethod.tipLabel}</strong> {activeMethod.tip}
            </div>
          </div>

          {renderWoodLadder()}
        </>
      )}

      {/* ONGLET 3 : TYPES DE FOYER (remplace Arc à feu) */}
      {tab === 'foyers' && (
        <>
          {bivEnv === 'ouvert' && (
            <div className="tip-box">
              <strong>Adaptation Milieu ouvert / Vent :</strong> privilégie le <strong>Foyer Dakota (enterré)</strong> ou un muret coupe-vent en pierres sèches pour protéger la flamme et économiser le bois disponible.
            </div>
          )}

          <div className="foyer-pills" role="tablist" aria-label="Types de foyer" style={{ gridTemplateColumns: `repeat(${availableFoyers.length}, minmax(0, 1fr))` }}>
            {availableFoyers.map((fid) => (
              <button
                key={fid}
                type="button"
                role="tab"
                aria-selected={foyerId === fid}
                className={`foyer-pill ${foyerId === fid ? 'active' : ''}`}
                onClick={() => setFoyerId(fid)}
              >
                {FOYERS[fid].tabLabel}
              </button>
            ))}
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.14rem' }}>{activeFoyer.name}</h2>
                <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {activeFoyer.bestFor}
                </p>
              </div>
              <span className="badge badge-amber">{activeFoyer.badge}</span>
            </div>

            <div className="sketch-plate">
              <img src={`${baseUrl}${activeFoyer.imageFile}`} alt={activeFoyer.name} />
              <div className="sketch-caption">{activeFoyer.caption}</div>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 7 }}>Montage du foyer :</div>
              <ol
                style={{
                  margin: 0,
                  paddingLeft: 19,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 7,
                  fontSize: '0.86rem',
                  lineHeight: 1.5,
                  color: 'var(--text-secondary)'
                }}
              >
                {activeFoyer.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>

            <div className="tip-box">
              <strong>Astuce terrain :</strong> {activeFoyer.tip}
            </div>
          </div>
        </>
      )}

      {/* Sécurité & Extinction */}
      <div className="warn-box">
        <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
          <ShieldAlert size={17} /> Sécurité, réglementation &amp; extinction
        </div>
        <div style={{ fontSize: '0.83rem', lineHeight: 1.5 }}>
          Vérifie toujours l’autorisation locale (en France : interdit à moins de 200 m des bois/forêts selon arrêtés préfectoraux et parcs). Avant de partir : <strong>noie, brasse les cendres, re-noie</strong> jusqu’à pouvoir poser le dos de la main au-dessus sans sentir aucune chaleur.
        </div>
      </div>
    </div>
  );
};
