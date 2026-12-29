import React, { useEffect, useState } from 'react';
import { CloudRain, Flame, ShieldAlert, Sparkles, Trees } from 'lucide-react';
import { BivouacEnv } from '../types';

type FireTabId = 'bois' | 'firesteel' | 'wet-match' | 'foyers';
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
    bestFor: 'Étincelles très chaudes (~3 000 °C) — fonctionne même légèrement humide',
    imageFile: 'illustrations/fire-firesteel.jpg',
    caption: 'FERRO PLANTÉ SUR ÉCORCE • TIRER LA BARRE VERS SOI',
    materialTitle: 'Matériel & amadou',
    material: [
      'Barre de ferrocérium + grattoir fourni ou dos de couteau à 90° (arête vive)',
      'Copeaux fins, sciure sèche, écorce de bouleau grattée ou bois gras (fatwood)',
      'En secours : coton vaseliné ou copeaux de paraffine / bougie',
      'Écorce sèche isolante sous le nid si le sol est humide'
    ],
    steps: [
      'Prépare environ tout ton bois AVANT la 1re étincelle (voir l’onglet Bois — règle du ~80/20).',
      'Pose ton amadou ou un petit tas de copeaux/sciure sur une écorce sèche pour l’isoler du sol.',
      '2 gestes possibles (au choix) : gratte d’abord avec le dos à 90° (ou le grattoir) pour envoyer une grosse gerbe ; ou garde le couteau fixe et TIRE le firesteel vers toi pour ne pas disperser le nid.',
      'Dès que les copeaux s’enflamment, pose doucement tes feather sticks et petites allumettes dessus sans écraser l’arrivée d’air.'
    ],
    tipLabel: 'Pourquoi vs un briquet :',
    tip: 'Une étincelle de firesteel atteint environ 3 000 °C (contre ~1 200 °C pour une flamme de briquet), ce qui aide à réchauffer et amorcer un bois un peu humide. Durable, mais une barre peut casser en cas de choc : range-la bien.'
  },
  'wet-match': {
    id: 'wet-match',
    name: 'Briquet & allumettes',
    badge: 'Sec & humide',
    bestFor: 'Pratique par temps sec comme sous pluie pour atteindre le cœur sec du bois',
    imageFile: 'illustrations/fire-wetwood.jpg',
    caption: 'PLATEFORME DE RONDINS FENDUS + FEATHER STICKS',
    materialTitle: 'Bien choisir sa flamme & son bois',
    material: [
      'Allumettes : souvent plus pratiques pour guider la flamme au cœur du foyer sans se brûler le pouce',
      'Briquet classique (tenu au chaud en poche intérieure) : fiable en secours (~1 200 °C)',
      'Bois mort hors sol (idéalement suspendu) ou cœur sec d’une bûche fendue si tout est mouillé'
    ],
    steps: [
      'Si le sol est trempé, fends environ 3 à 4 demi-bûches à plat pour créer une plateforme sèche.',
      'Prépare environ 3 à 4 feather sticks (bâtons hérissons aux copeaux fins) dans le cœur sec du bois.',
      'Protège la flamme du vent avec ton dos, glisse l’allumette (ou le briquet) sous les boucles les plus fines et alimente petit à petit.'
    ],
    tipLabel: 'Briquet mouillé :',
    tip: 'Si la pierre d’un briquet est mouillée, roule la molette environ 10 fois à l’envers sur un tissu sec pour la sécher avant d’allumer. Évite juste de maintenir la flamme trop longtemps sur un gros morceau : mieux vaut préparer plus fin.'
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
      'Pose ton nid d’amadou (ou tes copeaux enflammés) sur une écorce ou pierre plate sèche pour l’isoler du sol.',
      'Appuie lamelles, allumettes et brindilles sèches en petit cône serré tout autour (derrière un muret de pierres s’il y a du vent).',
      'Laisse une ouverture en V face au vent pour l’allumage et le tirage d’air.'
    ],
    tip: 'Un simple mini tipi de lamelles fines au-dessus des copeaux suffit déjà pour lancer le feu ; alimente ensuite progressivement selon ton besoin.'
  },
  pyramide: {
    id: 'pyramide',
    tabLabel: '🪵 Pyramide',
    name: 'Pyramide inversée',
    badge: 'Longue durée',
    bestFor: 'Brûle environ 2 à 4 h presque sans entretien : idéal bivouac du soir en forêt.',
    imageFile: 'illustrations/fire-pyramid.jpg',
    caption: 'GROSSES BÛCHES EN BAS • ALLUMAGE AU SOMMET',
    openCompatible: false,
    steps: [
      'Dispose environ 4 à 5 bûches serrées côte à côte au sol (elles isolent de l’humidité).',
      'Croise à 90° une couche de rondins moyens, puis des bâtons plus fins jusqu’aux lamelles et copeaux.',
      'Allume ton amadou TOUT EN HAUT : les braises descendent seules vers les bûches du dessous.'
    ],
    tip: 'Variante « mini feu inversé » : pour un petit feu solo ou sur brasero, reprends exactement le même principe avec des bûchettes et lamelles d’environ 20 cm.'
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
      'Creuse un trou principal (environ 30 cm de profondeur, 25–30 cm de large) pour le feu.',
      'À ~30 cm côté vent dominant, creuse un conduit plus étroit incliné qui rejoint le fond du 1er trou en tunnel.',
      'Pose 2 bâtons verts (ou pierres plates) en travers du bord pour y caler directement ton quart inox.'
    ],
    tip: 'Évite les sols riches en racines ou tourbe ; idéal en milieu ouvert pour faire bouillir 1 L avec une simple poignée de brindilles.'
  }
};

const WOOD_LADDER_FORET = [
  { name: '1. Amadou / sciure', size: 'Cheveu / poudre', ex: 'Sciure sèche, copeaux ultra-fins, écorce de bouleau, bois gras' },
  { name: '2. Allumettes / lamelles', size: '~2 – 5 mm', ex: 'Feather sticks (3–4), fines lamelles fendues à la pointe' },
  { name: '3. Crayon', size: '~6 – 10 mm', ex: 'Rameaux secs cassant net ou quartiers déjà refendus' },
  { name: '4. Pouce', size: '~2 – 3 cm', ex: 'Branches mortes moyennes ou demi-bûchettes' },
  { name: '5. Poignet / bûche', size: '~6 – 10 cm (× ~20 cm)', ex: 'Bois dur mort (chêne, hêtre, charme) pour des braises durables' }
];

const WOOD_LADDER_OUVERT = [
  { name: '1. Amadou', size: 'Fibre fine', ex: 'Herbes sèches frottées, duvets végétaux, coton vaseliné' },
  { name: '2. Brindilles fines', size: '~1 – 4 mm', ex: 'Tiges sèches cassantes, broussailles basses, touffes mortes' },
  { name: '3. Rameaux / bois sec', size: '~5 – 15 mm', ex: 'Branches mortes d’arbustes, bois flotté sec, bouse très sèche' }
];

const SPLIT_STEPS = [
  {
    n: '1',
    title: 'Partir d’environ 2 bûches (~20 cm)',
    desc: 'Pour un petit feu solo, pas besoin d’un tas énorme : environ 2 bûches de bois mort bien sec suffisent largement à démarrer. Des tronçons plus grands donnent vite un feu démesuré.'
  },
  {
    n: '2',
    title: 'Refendre en 2, puis en 4, puis encore en 2',
    desc: 'Coupe d’abord chaque bûche en deux, puis en quatre, puis recoupe encore chaque morceau en deux… C’est là que passe l’essentiel du temps : évite d’allumer trop tôt sur des quartiers encore épais, surtout par temps frais ou humide.'
  },
  {
    n: '3',
    title: 'Finir en lamelles & allumettes',
    desc: 'Quand un morceau devient fin, la technique de la pointe de lame permet d’obtenir facilement des allumettes régulières (très utile aussi comme base d’un mini feu inversé).'
  },
  {
    n: '4',
    title: 'Relais de combustion progressif',
    desc: 'Tout petits copeaux / sciure → copeaux moyens → allumettes & petits bâtons → bûchettes. Une fois le feu bien pris, les morceaux plus gros brûlent sans effort.'
  }
];

interface Props {
  bivEnv: BivouacEnv;
}

export const FireView: React.FC<Props> = ({ bivEnv }) => {
  const isOuvert = bivEnv === 'ouvert';
  const [tab, setTab] = useState<FireTabId>('bois');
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
      <h3 style={{ margin: '0 0 10px', fontSize: '0.98rem' }}>
        {isOuvert
          ? 'Repères de calibres en milieu ouvert'
          : 'Repères des 5 calibres (à adapter selon ton bois)'}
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
                <strong style={{ fontSize: '0.85rem' }}>{w.name}</strong>
                <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--accent-amber)' }}>
                  {w.size}
                </span>
              </div>
              <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', marginTop: 2 }}>{w.ex}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const activeMethod = tab === 'firesteel' || tab === 'wet-match' ? FIRE_METHODS[tab] : null;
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
          'Allumettes (pratiques pour guider la flamme) ou briquet classique'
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
          Préparation du bois (~80/20), allumage au firesteel ou aux allumettes/briquet, et choix du foyer.
        </p>
      </div>

      {/* 4 onglets dans l'ordre chronologique terrain (compacts sur mobile) */}
      <div className="fire-tabs" role="tablist" aria-label="Étapes pour faire un feu">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'bois'}
          className={`fire-tab ${tab === 'bois' ? 'active' : ''}`}
          onClick={() => setTab('bois')}
        >
          <Trees size={15} /> Bois
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'firesteel'}
          className={`fire-tab ${tab === 'firesteel' ? 'active' : ''}`}
          onClick={() => setTab('firesteel')}
        >
          <Sparkles size={15} /> Ferro
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'wet-match'}
          className={`fire-tab ${tab === 'wet-match' ? 'active' : ''}`}
          onClick={() => setTab('wet-match')}
        >
          <CloudRain size={15} /> Briquet
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'foyers'}
          className={`fire-tab ${tab === 'foyers' ? 'active' : ''}`}
          onClick={() => setTab('foyers')}
        >
          <Flame size={15} /> Foyers
        </button>
      </div>

      {/* ONGLET 1 : PRÉPARATION DU BOIS */}
      {tab === 'bois' && !isOuvert && (
        <>
          {/* Repère 80/20 */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.08rem' }}>Le repère des ~80 / 20</h2>
                <p style={{ margin: '2px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Pas de règle rigide, mais l’essentiel du temps part dans le petit combustible — c’est ce qui évite de rater le démarrage.
                </p>
              </div>
              <span className="badge badge-amber">Débuter</span>
            </div>

            <div>
              <div className="fire-ratio-bar" aria-hidden="true">
                <div className="fire-ratio-gross" />
                <div className="fire-ratio-fine" />
              </div>
              <div className="fire-ratio-legend">
                <span>
                  <strong>~20 %</strong> couper &amp; fendre les bûches
                </span>
                <span style={{ color: 'var(--accent-amber)' }}>
                  <strong>~80 %</strong> lamelles, copeaux, sciure
                </span>
              </div>
            </div>
          </div>

          {/* 1. Choisir le bois & outils */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <h2 style={{ margin: 0, fontSize: '1.06rem' }}>1. Choisir le bois mort &amp; débiter</h2>
              <span className="badge badge-emerald">Avant d’allumer</span>
            </div>

            <div className="sketch-plate">
              <img src={`${baseUrl}illustrations/fire-batonning.jpg`} alt="Bâtonnage d’une bûche au couteau fixe sur billot" />
              <div className="sketch-caption">BÂTONNAGE : LAME QUI DÉPASSE • BOIS CONTRE MÉTAL • BILLOT D’APPUI</div>
            </div>

            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              <li>
                <strong>Bois mort hors sol :</strong> le bois vert est gorgé d’eau. Si tu peux, évite le bois posé directement sur la terre (souvent humide ou pourri) et privilégie un bois <strong>tombé mais coincé en l’air</strong>. Le bois mort sur pied est souvent sec, mais vérifie qu’il n’abrite pas d’insectes ou d’animaux.
              </li>
              <li>
                <strong>Format de départ :</strong> environ <strong>2 bûches d’environ 20 cm de long</strong> suffisent pour faire partir un petit feu solo. Si tu fends au couteau, choisis un diamètre qui laisse la lame dépasser pour pouvoir taper sur le bout.
              </li>
              <li>
                <strong>Scie conseillée :</strong> vise si possible une lame d’<strong>environ 20 cm</strong> (les très petites scies fatiguent vite). Une scie à coupe en tirant (type japonaise) limite aussi le risque de plier ou casser la lame si elle se coince.
              </li>
              <li>
                <strong>Support &amp; nœuds :</strong> fendre sur sol meuble est tout à fait possible, c’est simplement moins efficace (la terre absorbe les coups) — une bûche plate ou un billot aide beaucoup. Pour scier jusqu’au bout sans toucher le support, glisse un petit bois dessous ou tourne la bûche. Essaie d’éviter les <strong>nœuds</strong> : très durs, ils fatiguent et peuvent ébrécher la lame.
              </li>
              <li>
                <strong>Couteau &amp; bâtonnage :</strong> il est conseillé d’éviter les couteaux pliants (le blocage peut céder) et les couteaux de cuisine fins. Un <strong>couteau fixe assez épais</strong> (idéalement pleine soie) est bien plus adapté. Tape toujours avec un <strong>bâton en bois</strong>, pas avec du métal.
              </li>
            </ul>

            <div className="tip-box">
              <strong>Hache ou couteau ?</strong> Aucune méthode imposée : la hache va vite sur gros bois ou bois gelé, mais demande de la place debout (moins pratique sous un tarp) et demande plus d’habitude pour rester en sécurité. Le couteau suffit largement pour refendre des bûches de ~20 cm en position assise. <em>Si tu coupes un rondin en travers à la hache : coupe en V de chaque côté plutôt que tout droit.</em>
            </div>
          </div>

          {/* 2. Escalier de refente & pointe de lame */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <h2 style={{ margin: 0, fontSize: '1.06rem' }}>2. Refendre petit à petit (~2 bûches)</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SPLIT_STEPS.map((st) => (
                <div key={st.n} className="fire-split-row">
                  <span className="fire-step-badge">{st.n}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: '0.85rem' }}>{st.title}</strong>
                    <div className="fire-subnote">{st.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="sketch-plate">
              <img src={`${baseUrl}illustrations/fire-tip-split.jpg`} alt="Refente fine par bâtonnage léger d’un morceau de bois debout pour obtenir des lamelles" />
              <div className="sketch-caption">REFENTE FINE : PETITES TAPES DOUCES POUR OBTENIR DES LAMELLES</div>
            </div>

            <div className="tip-box">
              <strong>Astuce « pointe de lame » :</strong> pose la bûchette <strong>à plat sur le billot</strong>, tiens le couteau <strong>à la verticale</strong> et plante la pointe dans le fil du bois (puis légère tape douce et petite torsion pour ouvrir la fente). Plantée <strong>au milieu</strong>, tu fends sur toute la longueur en 2 lamelles symétriques ; plus près du <strong>bout</strong>, tu détaches de petites allumettes.
            </div>

            <div className="sketch-plate">
              <img src={`${baseUrl}illustrations/fire-pointe-lame.jpg`} alt="Astuce pointe de lame : bûchette à plat sur le billot, couteau tenu verticalement qui fend le bois en V" />
              <div className="sketch-caption">POINTE DE LAME : BOIS À PLAT • LAME VERTICALE • FENTE EN V</div>
            </div>
          </div>

          {/* 3. Feather sticks, copeaux & sciure */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <h2 style={{ margin: 0, fontSize: '1.06rem' }}>3. Feather sticks, copeaux &amp; sciure</h2>

            <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Compte environ <strong>3 à 4 feather sticks</strong> (bâtons hérissons) pour mettre toutes les chances de ton côté, plus quelques <strong>copeaux moyens</strong> pour relayer vers les allumettes. Deux façons simples, au choix :
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Méthode 1 — Plus sûre pour débuter :</strong> plante le couteau à la verticale dans le billot et <strong>tire le bâton en biais contre la lame</strong> (descends environ jusqu’au milieu, puis retourne l’autre côté).
              </div>
              <div className="sketch-plate">
                <img src={`${baseUrl}illustrations/fire-featherstick-1.jpg`} alt="Feather stick méthode 1 : couteau planté verticalement dans le billot, bâton tiré contre la lame" />
                <div className="sketch-caption">MÉTHODE 1 : COUTEAU PLANTÉ • TIRER LE BÂTON CONTRE LA LAME</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Méthode 2 — Avec plus d’aisance :</strong> debout, bâton calé sur le billot et tenu par le haut, descends au <strong>talon de la lame</strong> (près du manche) en t’aidant du poids du corps pour lever des copeaux très fins (« cheveux »).
              </div>
              <div className="sketch-plate">
                <img src={`${baseUrl}illustrations/fire-featherstick-2.jpg`} alt="Feather stick méthode 2 : bâton calé debout sur le billot, couteau descendu au talon de la lame" />
                <div className="sketch-caption">MÉTHODE 2 : BÂTON CALÉ • TALON DE LA LAME VERS LE BAS</div>
              </div>
            </div>

            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              <li>
                <strong>La sciure, en dernier :</strong> racler du bois sec produit une poudre qui prend très vite (même si l’air est légèrement humide). Fais-le plutôt <strong>à la fin</strong> : le dos à 90° ménage le fil ; si tu utilises le tranchant, prévois un petit coup d’affûtage ensuite.
              </li>
            </ul>

            <div className="tip-box">
              <strong>Pense-bête pratique :</strong> les accessoires mono-usage (comme un taille-crayon à copeaux) fonctionnent, mais s’entraîner au couteau évite de dépendre d’un objet en plus dans le sac. Bâtonner use aussi le fil un peu plus vite : quelques passes sur une pierre de poche suffisent à l’entretien.
            </div>
          </div>

          {renderWoodLadder()}
        </>
      )}

      {/* ONGLET 1 : ADAPTATION MILIEU OUVERT */}
      {tab === 'bois' && isOuvert && (
        <>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.08rem' }}>Préparer son combustible sans gros bois</h2>
                <p style={{ margin: '2px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  En milieu ouvert, inutile de chercher des bûches à refendre : le vent et la vitesse de combustion demandent surtout du fin préparé d’avance.
                </p>
              </div>
              <span className="badge badge-amber">Ouvert</span>
            </div>

            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              <li>
                <strong>Protège d’abord du vent :</strong> monte un petit muret de pierres ou creuse un foyer Dakota avant d’empiler ton combustible.
              </li>
              <li>
                <strong>Prépare plus que prévu :</strong> les brindilles et herbes sèches brûlent très vite. Fais un bon tas de tiges cassant net (qui font « crac ») avant de craquer l’étincelle.
              </li>
              <li>
                <strong>Évite le tassement :</strong> garde de l’air entre les herbes sèches et les brindilles fines pour que la flamme monte facilement.
              </li>
            </ul>
          </div>

          {renderWoodLadder()}
        </>
      )}

      {/* ONGLET 2 & 3 : FIRESTEEL ou BRIQUET / ALLUMETTES */}
      {activeMethod && (
        <>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.12rem' }}>{methodTitle}</h2>
                <p style={{ margin: '2px 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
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
                  fontSize: '0.85rem',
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

      {/* ONGLET 4 : TYPES DE FOYER */}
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
                <h2 style={{ margin: 0, fontSize: '1.12rem' }}>{activeFoyer.name}</h2>
                <p style={{ margin: '2px 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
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
                  fontSize: '0.85rem',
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
