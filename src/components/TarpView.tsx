import React, { useEffect, useState } from 'react';
import { Wind, CloudRain, Trees, CheckCircle2, AlertTriangle, ChevronRight } from 'lucide-react';
import { BivouacEnv } from '../types';

interface TarpKnotPin {
  num: number;
  id: string;
  name: string;
  openLabel: string;
  role: string;
  px: number;
  py: number;
  tx: number;
  ty: number;
}

interface TarpConfig {
  id: 'a-frame' | 'lean-to' | 'diamond' | 'plow-point' | 'tente';
  tabLabel: string;
  name: string;
  tagline: string;
  taglineOuvert?: string;
  weather: string;
  treesNeeded: string;
  treesNeededOuvert?: string;
  stakesNeeded: string;
  stakesNeededOuvert?: string;
  ridgelineHeight: string;
  ridgelineHeightOuvert?: string;
  imageFile: string;
  imageFileOuvert?: string;
  caption: string;
  captionOuvert?: string;
  knotsUsed: TarpKnotPin[];
  knotsUsedOuvert?: TarpKnotPin[];
  steps: string[];
  stepsOuvert?: string[];
  proTip: string;
  proTipOuvert?: string;
  openCompatible: boolean;
}

const TARP_CONFIGS: TarpConfig[] = [
  {
    id: 'a-frame',
    tabLabel: 'A-Frame',
    name: 'A-Frame (Toit classique)',
    tagline: 'Le montage le plus polyvalent entre 2 arbres',
    weather: 'Pluie forte & vent modéré',
    treesNeeded: '2 arbres (espacés de 3,5 à 5 m)',
    stakesNeeded: '4 à 6 piquets',
    ridgelineHeight: 'Hauteur de taille / poitrine (1 m – 1,3 m)',
    imageFile: 'illustrations/tarp-aframe.jpg',
    caption: '2 ARBRES • LIGNE DE FAÎTE + PRUSIK + 4–6 PIQUETS',
    openCompatible: false,
    knotsUsed: [
      { num: 1, id: 'siberian-hitch', name: 'Nœud Sibérien', openLabel: 'du Nœud Sibérien', role: 'Arbre départ (largage 1 s)', px: 6.5, py: 21, tx: 14.5, ty: 21 },
      { num: 2, id: 'truckers-hitch', name: 'Camionneur', openLabel: 'du Nœud de Camionneur', role: 'Arbre arrivée (tension)', px: 93.5, py: 21, tx: 85.5, ty: 21 },
      { num: 3, id: 'prusik', name: 'Prusik + bâton', openLabel: 'du Prusik', role: 'Support haut sur la ligne', px: 47.5, py: 9.5, tx: 47.5, ty: 22.5 },
      { num: 4, id: 'tautline-hitch', name: 'Nœud Tendeur', openLabel: 'du Nœud Tendeur', role: 'Hauban réglable au sol', px: 11.5, py: 88, tx: 22.5, ty: 83.5 }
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
    tabLabel: 'Appentis',
    name: 'Appentis (Lean-to)',
    tagline: 'Ouvert sur le feu de camp, rapide à monter',
    weather: 'Temps sec à pluie légère + feu devant',
    treesNeeded: '2 arbres',
    stakesNeeded: '3 à 5 piquets',
    ridgelineHeight: 'Hauteur d’épaule (1,4 m – 1,6 m)',
    imageFile: 'illustrations/tarp-leanto.jpg',
    caption: '2 ARBRES • DOS AU VENT • OUVERT SUR LE FEU',
    openCompatible: false,
    knotsUsed: [
      { num: 1, id: 'siberian-hitch', name: 'Nœud Sibérien', openLabel: 'du Nœud Sibérien', role: 'Arbre départ (largage 1 s)', px: 14, py: 21, tx: 23, ty: 21 },
      { num: 2, id: 'truckers-hitch', name: 'Camionneur', openLabel: 'du Nœud de Camionneur', role: 'Arbre arrivée (tension)', px: 88, py: 21, tx: 79, ty: 21 },
      { num: 3, id: 'prusik', name: 'Prusik + bâton', openLabel: 'du Prusik', role: 'Maintien haut sur la ligne', px: 52, py: 11, tx: 54.5, ty: 24.5 },
      { num: 4, id: 'tautline-hitch', name: 'Nœud Tendeur', openLabel: 'du Nœud Tendeur', role: 'Ancrage bas côté vent', px: 8.5, py: 80, tx: 12, ty: 72 }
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
    tabLabel: 'Diamant',
    name: 'Pointe de Diamant (Diagonale)',
    tagline: 'Ultra-rapide, idéal au-dessus d’un hamac',
    weather: 'Pluie fine & bivouac léger',
    treesNeeded: '2 arbres',
    stakesNeeded: '2 piquets seulement',
    ridgelineHeight: 'Hauteur d’épaule / tête',
    imageFile: 'illustrations/tarp-diamond.jpg',
    caption: 'DIAGONALE LONGUE AU-DESSUS DU HAMAC • 2 PIQUETS',
    openCompatible: false,
    knotsUsed: [
      { num: 1, id: 'siberian-hitch', name: 'Nœud Sibérien', openLabel: 'du Nœud Sibérien', role: 'Ancrage sur les troncs', px: 9, py: 19, tx: 18, ty: 20 },
      { num: 2, id: 'tautline-hitch', name: 'Nœud Tendeur', openLabel: 'du Nœud Tendeur', role: 'Haubans latéraux (2 piquets)', px: 22, py: 88, tx: 30, ty: 85 }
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
    tabLabel: 'Pyramide',
    name: 'Pyramide / Pointe de Charrue',
    tagline: 'Protection 3 côtés pour vent fort, 1 seul arbre',
    taglineOuvert: 'Sans arbre : bâton de marche & ancrage pierres, coupe-vent',
    weather: 'Vent fort, pluie battante, froid',
    treesNeeded: '1 seul arbre',
    treesNeededOuvert: 'Aucun arbre (1 bâton de marche)',
    stakesNeeded: '4 à 5 piquets',
    stakesNeededOuvert: 'Piquets ou grosses pierres',
    ridgelineHeight: '1,2 m – 1,5 m sur un tronc',
    ridgelineHeightOuvert: '1,1 m – 1,3 m sur bâton',
    imageFile: 'illustrations/tarp-plow-tree.jpg',
    imageFileOuvert: 'illustrations/tarp-plow-pole.jpg',
    caption: '1 SEUL ARBRE • ABRI AÉRODYNAMIQUE 3 CÔTÉS FERMÉS',
    captionOuvert: 'SANS ARBRE • BÂTON DE MARCHE + ANCRAGE PIERRES',
    openCompatible: true,
    knotsUsed: [
      { num: 1, id: 'bowline', name: 'Sibérien / Chaise', openLabel: 'du Nœud de Chaise', role: 'Ancrage haut sur le tronc', px: 71, py: 11, tx: 81, ty: 15 },
      { num: 2, id: 'tautline-hitch', name: 'Nœud Tendeur', openLabel: 'du Nœud Tendeur', role: 'Tension des piquets au sol', px: 11, py: 86, tx: 22.5, ty: 78 }
    ],
    knotsUsedOuvert: [
      { num: 1, id: 'clove-hitch', name: 'Cabestan', openLabel: 'du Nœud de Cabestan', role: 'Blocage sous la poignée du bâton', px: 25, py: 14, tx: 37, ty: 21 },
      { num: 2, id: 'tautline-hitch', name: 'Tendeur / Chaise', openLabel: 'du Nœud Tendeur', role: 'Ancrage sur pierre lourde', px: 8.5, py: 82, tx: 17.5, ty: 81 }
    ],
    steps: [
      'Fixe 1 seul coin du tarp en hauteur contre un tronc d’arbre, dos au vent.',
      'Plante le coin opposé directement au sol, bien tendu dans l’axe.',
      'Plante les 2 coins latéraux au sol pour former une pyramide triangulaire très aérodynamique.',
      'Rabat légèrement les bords ou ajoute un hauban au centre du dos pour augmenter l’espace intérieur.'
    ],
    stepsOuvert: [
      'Oriente l’arête arrière du tarp strictement DOS au vent dominant et plante/leste le coin arrière au sol.',
      'Plante les 2 coins latéraux au ras du sol avec des piquets ou de grosses pierres lourdes si le sol est dur ou sableux.',
      'Glisse 1 bâton de marche (pointe en bas sur une pierre plate, poignée protégée en haut) sous l’œillet avant et bloque avec un Cabestan.',
      'Tends le hauban avant vers une grosse pierre d’ancrage (nœud de tendeur) pour verrouiller toute la structure.'
    ],
    proTip: 'Montage ultra-rapide sous une averse soudaine : 3 piquets au sol + 1 corde à l’arbre et tu es au sec en 2 minutes.',
    proTipOuvert: 'Sur sable ou sol rocailleux où les piquets glissent, enterre un bâton ou une pierre enveloppée d’une corde (« corps-mort ») et tasse dessus.'
  },
  {
    id: 'tente',
    tabLabel: 'Tente',
    name: 'Tente autoportante',
    tagline: 'Idéale sans arbres, contre les insectes et les rafales',
    weather: 'Tout terrain • Vent fort & insectes',
    treesNeeded: 'Aucun arbre (arceaux)',
    stakesNeeded: '4 à 8 piquets / pierres',
    ridgelineHeight: 'Hauteur d’arceaux (~1 m)',
    imageFile: 'svg:tente',
    caption: 'ARCEAUX CROISÉS • PROFIL BAS FACE AU VENT + HAUBANS',
    openCompatible: true,
    knotsUsed: [
      { num: 1, id: 'tautline-hitch', name: 'Nœud Tendeur', openLabel: 'du Nœud Tendeur', role: 'Haubans anti-rafales', px: 14, py: 78, tx: 27, ty: 78 },
      { num: 2, id: 'bowline', name: 'Nœud de Chaise', openLabel: 'du Nœud de Chaise', role: 'Boucle fixe sur boucle tente', px: 86, py: 72, tx: 73, ty: 74 }
    ],
    steps: [
      'Dégage le sol (cailloux, épines, branches) et pose d’abord un tapis de protection (footprint / bâche fine) replié sous la chambre.',
      'Monte la chambre sur ses arceaux en présentant toujours le côté le PLUS BAS et profilé face au vent dominant.',
      'Tends le double-toit sans qu’il touche la toile intérieure (sinon la condensation traverse la nuit).',
      'Ancre tous les haubans latéraux à 45° (piquets inclinés ou grosses pierres) et laisse les ventilations hautes entrouvertes.'
    ],
    proTip: 'Sur terrain rocheux ou sableux, utilise des nœuds réglables pour faire le tour de grosses pierres ou de sacs remplis de sable à la place des piquets.'
  }
];

/** Croquis technique monochrome encre pour la tente autoportante (aligné style gravure) */
const TentTechnicalSketch: React.FC = () => (
  <svg
    className="sketch-svg"
    viewBox="0 0 380 214"
    style={{ width: '100%', height: 'auto', display: 'block', background: '#ffffff' }}
  >
    {/* Sol rocheux / sableux léger */}
    <path d="M22 172 Q190 165 358 172" fill="none" stroke="#222" strokeWidth="1.2" />
    <path d="M40 176 L72 176 M140 178 L188 178 M290 175 L325 175" stroke="#666" strokeWidth="0.9" />
    {/* Cailloux */}
    <path d="M62 170 L68 163 L80 164 L84 170 Z" fill="#f3f3f3" stroke="#222" strokeWidth="1.2" />
    <path d="M302 171 L310 162 L326 164 L330 171 Z" fill="#f3f3f3" stroke="#222" strokeWidth="1.2" />

    {/* Vecteurs vent côté profil bas */}
    <g stroke="#555" strokeWidth="1.1" fill="none" strokeLinecap="round">
      <path d="M18 92 Q42 89 62 94" />
      <path d="M24 108 Q48 106 66 110" />
    </g>

    {/* Tente dôme / tunnel profilée */}
    {/* Pan arrière */}
    <path d="M108 168 Q138 66 206 64 Q256 66 276 168 Z" fill="#ececec" stroke="#1a1a1a" strokeWidth="1.5" />
    {/* Porte ouverte / abside */}
    <path d="M108 168 Q128 84 190 66 Q220 96 226 168 Z" fill="#ffffff" stroke="#1a1a1a" strokeWidth="1.6" />
    {/* Entrée sombre intérieure */}
    <path d="M150 168 Q162 112 186 102 Q204 118 208 168 Z" fill="#d8d8d8" stroke="#1a1a1a" strokeWidth="1.3" />
    {/* Arceaux croisés */}
    <path d="M108 168 Q170 46 276 168" fill="none" stroke="#111" strokeWidth="2.2" />
    <path d="M154 168 Q195 52 248 168" fill="none" stroke="#111" strokeWidth="1.7" strokeDasharray="4 2" />
    {/* Ouïe de ventilation haute */}
    <path d="M186 68 L208 72 L204 82 L184 78 Z" fill="#cfcfcf" stroke="#111" strokeWidth="1.1" />

    {/* Haubans latéraux vers piquets / pierres */}
    <line x1="126" y1="118" x2="74" y2="165" stroke="#111" strokeWidth="1.4" />
    <line x1="252" y1="116" x2="314" y2="164" stroke="#111" strokeWidth="1.4" />
    {/* Piquet gauche incliné */}
    <line x1="70" y1="158" x2="77" y2="176" stroke="#111" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

const CAMP_CHECKLIST_FORET = [
  { title: '1. Lever les yeux (Widowmakers)', desc: 'Aucune branche morte suspendue, ni arbre pourri ou penché au-dessus du tarp.' },
  { title: '2. Sens du vent', desc: 'Toujours présenter le dos ou la pointe la plus basse face au vent dominant.' },
  { title: '3. Écoulement de l’eau', desc: 'Évite les cuvettes, fonds de vallons secs et racines où l’eau ruisselle en cas d’orage.' },
  { title: '4. Isolation du sol', desc: 'Le sol refroidit 3× plus vite que l’air : tapis de sol, litière de feuilles sèches ou fougères obligatoires.' },
  { title: '5. Distance du feu', desc: 'Garde au moins 2 à 3 m entre le feu et un tarp synthétique pour éviter les trous d’escarbilles.' }
];

const CAMP_CHECKLIST_OUVERT = [
  { title: '1. Lit d’oued & cuvettes', desc: 'Ne dors JAMAIS au fond d’un lit de rivière à sec ou d’un creux : crue éclair possible même par ciel clair.' },
  { title: '2. Dos au vent dominant', desc: 'Place toujours l’arête la plus basse de la Pyramide ou de la tente face au vent.' },
  { title: '3. Lestage & corps-morts', desc: 'Sur sable ou roche, remplace ou renforce les piquets avec de grosses pierres ou sacs lestés.' },
  { title: '4. Isolation du sol & fraîcheur', desc: 'Le sable/roche rayonne le froid la nuit : tapis de sol obligatoire sous le duvet.' },
  { title: '5. Nettoyer la zone', desc: 'Écarte épines, chardons et cailloux tranchants avant de poser tapis ou tente.' }
];

interface Props {
  bivEnv: BivouacEnv;
  onOpenKnot: (knotId: string) => void;
}

export const TarpView: React.FC<Props> = ({ bivEnv, onOpenKnot }) => {
  const isOuvert = bivEnv === 'ouvert';
  const availableConfigs = isOuvert
    ? TARP_CONFIGS.filter((c) => c.openCompatible)
    : TARP_CONFIGS;

  const [selectedId, setSelectedId] = useState<TarpConfig['id']>(
    isOuvert ? 'plow-point' : 'a-frame'
  );
  const [activePinNum, setActivePinNum] = useState<number | null>(null);

  useEffect(() => {
    setSelectedId(isOuvert ? 'plow-point' : 'a-frame');
    setActivePinNum(null);
  }, [isOuvert]);

  const active =
    availableConfigs.find((c) => c.id === selectedId) ?? availableConfigs[0];
  const baseUrl = import.meta.env.BASE_URL || '/';

  const imgPath = isOuvert && active.imageFileOuvert ? active.imageFileOuvert : active.imageFile;
  const caption = isOuvert && active.captionOuvert ? active.captionOuvert : active.caption;
  const pins = isOuvert && active.knotsUsedOuvert ? active.knotsUsedOuvert : active.knotsUsed;
  const chosenPin = pins.find((k) => k.num === activePinNum) ?? null;

  const tagline = isOuvert && active.taglineOuvert ? active.taglineOuvert : active.tagline;
  const treesNeeded = isOuvert && active.treesNeededOuvert ? active.treesNeededOuvert : active.treesNeeded;
  const stakesNeeded = isOuvert && active.stakesNeededOuvert ? active.stakesNeededOuvert : active.stakesNeeded;
  const ridgelineHeight = isOuvert && active.ridgelineHeightOuvert ? active.ridgelineHeightOuvert : active.ridgelineHeight;
  const steps = isOuvert && active.stepsOuvert ? active.stepsOuvert : active.steps;
  const proTip = isOuvert && active.proTipOuvert ? active.proTipOuvert : active.proTip;
  const checklist = isOuvert ? CAMP_CHECKLIST_OUVERT : CAMP_CHECKLIST_FORET;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="page-header" style={{ marginBottom: 2 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <h1 className="page-title">Montage de Tarp &amp; Abri</h1>
          <span className="badge badge-emerald">
            {isOuvert ? '🏜️ Désert / Milieu ouvert' : '🌲 Milieu arboré'}
          </span>
        </div>
        <p className="page-desc">
          {isOuvert
            ? 'Sans arbres : seuls les montages adaptés (Pyramide sur bâton & Tente autoportante) sont affichés.'
            : 'Tous les montages disponibles en forêt (4 tarps + tente), reliés directement aux bons nœuds.'}
        </p>
      </div>

      {isOuvert && (
        <div className="tip-box">
          <strong>Adaptation Milieu ouvert / Désert :</strong> sans troncs pour tendre une ridgeline, utilise uniquement la <strong>Pyramide</strong> (sur bâton de marche + pierres) ou une <strong>Tente autoportante</strong>, toujours orientée dos au vent dominant.
        </div>
      )}

      {/* Sélecteur d'abri filtré selon le milieu */}
      <div className="segmented" style={{ marginBottom: 0 }}>
        {availableConfigs.map((cfg) => (
          <button
            key={cfg.id}
            className={`seg-btn ${cfg.id === active.id ? 'active' : ''}`}
            onClick={() => {
              setSelectedId(cfg.id);
              setActivePinNum(null);
            }}
          >
            {cfg.tabLabel}
          </button>
        ))}
      </div>

      {/* Active Config Card */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.16rem' }}>{active.name}</h2>
            <p style={{ margin: '2px 0 0', color: 'var(--text-secondary)', fontSize: '0.86rem' }}>{tagline}</p>
          </div>
          <span className="badge badge-sky">
            <CloudRain size={13} /> {active.weather}
          </span>
        </div>

        {/* Gravure technique + repères numérotés interactifs en marge */}
        <div className="sketch-plate">
          <div className="sketch-stage">
            {imgPath === 'svg:tente' ? (
              <TentTechnicalSketch />
            ) : (
              <img src={`${baseUrl}${imgPath}`} alt={active.name} />
            )}
            <svg className="callout-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {pins.map((k) => (
                <g key={k.num}>
                  <line
                    x1={k.px}
                    y1={k.py}
                    x2={k.tx}
                    y2={k.ty}
                    stroke="var(--accent-amber)"
                    strokeWidth={activePinNum === k.num ? 2.2 : 1.4}
                    strokeDasharray="2.5 2"
                    vectorEffect="non-scaling-stroke"
                    opacity={activePinNum === k.num ? 1 : 0.82}
                  />
                  <circle cx={k.tx} cy={k.ty} r="1.15" fill="var(--accent-amber)" />
                </g>
              ))}
            </svg>
            {pins.map((k) => (
              <button
                key={k.num}
                type="button"
                className={`callout-pin ${activePinNum === k.num ? 'active' : ''}`}
                style={{ left: `${k.px}%`, top: `${k.py}%` }}
                onClick={() => setActivePinNum(k.num)}
                title={`${k.num}. ${k.name} — ${k.role}`}
                aria-label={`${k.num}. ${k.name}`}
              >
                {k.num}
              </button>
            ))}
          </div>
          <div className="sketch-caption">{caption}</div>
        </div>

        {/* Raccourcis numérotés sous la gravure */}
        <div>
          <div style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginBottom: 7 }}>
            Nœuds du montage
          </div>
          <div className="knot-shortcuts">
            {pins.map((k) => (
              <button
                key={k.num}
                type="button"
                className={`knot-btn ${activePinNum === k.num ? 'active' : ''}`}
                onClick={() => setActivePinNum(k.num)}
              >
                <span className="knot-num">{k.num}</span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, lineHeight: 1.15 }}>{k.name}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', lineHeight: 1.2, marginTop: 1 }}>{k.role}</div>
                </div>
                <ChevronRight size={15} color="var(--accent-amber)" style={{ flexShrink: 0 }} />
              </button>
            ))}
          </div>
        </div>

        {chosenPin && (
          <button
            type="button"
            className="knot-open-bar"
            onClick={() => onOpenKnot(chosenPin.id)}
          >
            <span>
              ▶ Ouvre la fiche <strong>{chosenPin.openLabel}</strong>
            </span>
            <ChevronRight size={18} color="var(--accent-amber)" style={{ flexShrink: 0 }} />
          </button>
        )}

        {/* Quick Specs */}
        <div className="grid-3">
          <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Trees size={13} /> Support
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>{treesNeeded}</div>
          </div>
          <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Wind size={13} /> Hauteur
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>{ridgelineHeight}</div>
          </div>
          <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Ancrages</div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>{stakesNeeded}</div>
          </div>
        </div>

        {/* Step-by-step */}
        <div>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>Étapes de montage :</div>
          <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>

        <div className="tip-box">
          <strong>Astuce terrain :</strong> {proTip}
        </div>
      </div>

      {/* Site Selection Checklist */}
      <div className="card">
        <h3 style={{ margin: '0 0 10px', fontSize: '1.02rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={18} color="var(--accent-amber)" />
          Les 5 règles avant de planter le premier piquet
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {checklist.map((c) => (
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
