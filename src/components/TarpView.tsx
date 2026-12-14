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
  id: 'a-frame' | 'lean-to' | 'diamond' | 'plow-point';
  name: string;
  tagline: string;
  weather: string;
  treesNeeded: string;
  stakesNeeded: string;
  ridgelineHeight: string;
  imageFile: string;
  imageFileOuvert?: string;
  caption: string;
  captionOuvert?: string;
  knotsUsed: TarpKnotPin[];
  knotsUsedOuvert?: TarpKnotPin[];
  steps: string[];
  proTip: string;
}

const TARP_CONFIGS: TarpConfig[] = [
  {
    id: 'a-frame',
    name: 'A-Frame (Toit classique)',
    tagline: 'Le montage le plus polyvalent entre 2 arbres',
    weather: 'Pluie forte & vent modéré',
    treesNeeded: '2 arbres (espacés de 3,5 à 5 m)',
    stakesNeeded: '4 à 6 piquets',
    ridgelineHeight: 'Hauteur de taille / poitrine (1 m – 1,3 m)',
    imageFile: 'illustrations/tarp-aframe.jpg',
    caption: '2 ARBRES • LIGNE DE FAÎTE + PRUSIK + 4–6 PIQUETS',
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
    name: 'Appentis (Lean-to)',
    tagline: 'Ouvert sur le feu de camp, rapide à monter',
    weather: 'Temps sec à pluie légère + feu devant',
    treesNeeded: '2 arbres',
    stakesNeeded: '3 à 5 piquets',
    ridgelineHeight: 'Hauteur d’épaule (1,4 m – 1,6 m)',
    imageFile: 'illustrations/tarp-leanto.jpg',
    caption: '2 ARBRES • DOS AU VENT • OUVERT SUR LE FEU',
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
    name: 'Pointe de Diamant (Diagonale)',
    tagline: 'Ultra-rapide, idéal au-dessus d’un hamac',
    weather: 'Pluie fine & bivouac léger',
    treesNeeded: '2 arbres',
    stakesNeeded: '2 piquets seulement',
    ridgelineHeight: 'Hauteur d’épaule / tête',
    imageFile: 'illustrations/tarp-diamond.jpg',
    caption: 'DIAGONALE LONGUE AU-DESSUS DU HAMAC • 2 PIQUETS',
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
    name: 'Pyramide / Pointe de Charrue',
    tagline: 'Protection 3 côtés pour vent fort, 1 seul arbre',
    weather: 'Vent fort, pluie battante, froid',
    treesNeeded: '1 seul arbre (ou 1 bâton de marche)',
    stakesNeeded: '5 piquets',
    ridgelineHeight: '1,2 m – 1,5 m sur un seul tronc',
    imageFile: 'illustrations/tarp-plow-tree.jpg',
    imageFileOuvert: 'illustrations/tarp-plow-pole.jpg',
    caption: '1 SEUL ARBRE • ABRI AÉRODYNAMIQUE 3 CÔTÉS FERMÉS',
    captionOuvert: 'SANS ARBRE • BÂTON DE MARCHE + ANCRAGE PIERRES',
    knotsUsed: [
      { num: 1, id: 'bowline', name: 'Sibérien / Chaise', openLabel: 'du Nœud de Chaise', role: 'Ancrage haut sur le tronc', px: 71, py: 11, tx: 81, ty: 15 },
      { num: 2, id: 'tautline-hitch', name: 'Nœud Tendeur', openLabel: 'du Nœud Tendeur', role: 'Tension des piquets au sol', px: 11, py: 86, tx: 22.5, ty: 78 }
    ],
    knotsUsedOuvert: [
      { num: 1, id: 'clove-hitch', name: 'Cabestan', openLabel: 'du Nœud de Cabestan', role: 'Blocage sous la poignée du bâton', px: 25, py: 14, tx: 37, ty: 21 },
      { num: 2, id: 'tautline-hitch', name: 'Tendeur / Chaise', openLabel: 'du Nœud Tendeur', role: 'Ancrage sur pierre lourde', px: 8.5, py: 82, tx: 17.5, ty: 81 }
    ],
    steps: [
      'Fixe 1 seul coin du tarp en hauteur contre un tronc d’arbre (ou au sommet d’un bâton haubané), dos au vent.',
      'Plante le coin opposé directement au sol, bien tendu dans l’axe.',
      'Plante les 2 coins latéraux au sol pour former une pyramide triangulaire très aérodynamique.',
      'Rabat légèrement les bords ou ajoute un hauban au centre du dos pour augmenter l’espace intérieur.'
    ],
    proTip: 'Montage ultra-rapide sous une averse soudaine : 3 piquets au sol + 1 corde à l’arbre et tu es au sec en 2 minutes.'
  }
];

const CAMP_CHECKLIST = [
  { title: '1. Lever les yeux (Widowmakers)', desc: 'Aucune branche morte suspendue, ni arbre pourri ou penché au-dessus du tarp.' },
  { title: '2. Sens du vent', desc: 'Toujours présenter le dos ou la pointe la plus basse face au vent dominant.' },
  { title: '3. Écoulement de l’eau', desc: 'Évite les cuvettes, fonds de vallons secs et racines où l’eau ruisselle en cas d’orage.' },
  { title: '4. Isolation du sol', desc: 'Le sol refroidit 3× plus vite que l’air : tapis de sol, litière de feuilles sèches ou fougères obligatoires.' },
  { title: '5. Distance du feu', desc: 'Garde au moins 2 à 3 m entre le feu et un tarp synthétique pour éviter les trous d’escarbilles.' }
];

interface Props {
  bivEnv: BivouacEnv;
  onOpenKnot: (knotId: string) => void;
}

export const TarpView: React.FC<Props> = ({ bivEnv, onOpenKnot }) => {
  const [selectedId, setSelectedId] = useState<TarpConfig['id']>(
    bivEnv === 'ouvert' ? 'plow-point' : 'a-frame'
  );
  const [activePinNum, setActivePinNum] = useState<number | null>(null);

  useEffect(() => {
    setSelectedId(bivEnv === 'ouvert' ? 'plow-point' : 'a-frame');
    setActivePinNum(null);
  }, [bivEnv]);

  const active = TARP_CONFIGS.find((c) => c.id === selectedId) ?? TARP_CONFIGS[0];
  const isOuvert = bivEnv === 'ouvert';
  const baseUrl = import.meta.env.BASE_URL || '/';

  const imgPath = isOuvert && active.imageFileOuvert ? active.imageFileOuvert : active.imageFile;
  const caption = isOuvert && active.captionOuvert ? active.captionOuvert : active.caption;
  const pins = isOuvert && active.knotsUsedOuvert ? active.knotsUsedOuvert : active.knotsUsed;
  const chosenPin = pins.find((k) => k.num === activePinNum) ?? null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="page-header" style={{ marginBottom: 2 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <h1 className="page-title">Montage de Tarp &amp; Abri</h1>
          <span className="badge badge-emerald">
            {bivEnv === 'foret' ? '🌲 Milieu arboré' : '🏜️ Désert / Milieu ouvert'}
          </span>
        </div>
        <p className="page-desc">
          {bivEnv === 'foret'
            ? '4 montages entre arbres selon la météo, reliés directement aux bons nœuds.'
            : 'Sans arbres : privilégie la Pyramide basse sur 1 bâton de marche (ou une tente autoportante) orientée dos au vent.'}
        </p>
      </div>

      {bivEnv === 'ouvert' && (
        <div className="tip-box">
          <strong>Adaptation Milieu ouvert / Désert :</strong> sans troncs pour tendre une ridgeline, plante un bâton de marche (ou une branche morte) incliné pour soutenir la pointe de la <strong>Pyramide</strong>, ancre les 3 coins au ras du sol avec des pierres lourdes si le sol est sableux/rocheux, et oriente toujours le dos face au vent dominant.
        </div>
      )}

      {/* Config Selector */}
      <div className="segmented" style={{ marginBottom: 0 }}>
        {TARP_CONFIGS.map((cfg) => (
          <button
            key={cfg.id}
            className={`seg-btn ${cfg.id === selectedId ? 'active' : ''}`}
            onClick={() => {
              setSelectedId(cfg.id);
              setActivePinNum(null);
            }}
          >
            {cfg.name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Active Config Card */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.16rem' }}>{active.name}</h2>
            <p style={{ margin: '2px 0 0', color: 'var(--text-secondary)', fontSize: '0.86rem' }}>{active.tagline}</p>
          </div>
          <span className="badge badge-sky">
            <CloudRain size={13} /> {active.weather}
          </span>
        </div>

        {/* Gravure technique + repères numérotés interactifs en marge */}
        <div className="sketch-plate">
          <div className="sketch-stage">
            <img src={`${baseUrl}${imgPath}`} alt={active.name} />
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
              <Trees size={13} /> Arbres
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>{active.treesNeeded}</div>
          </div>
          <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Wind size={13} /> Hauteur ligne
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>{active.ridgelineHeight}</div>
          </div>
          <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Piquets requis</div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 3 }}>{active.stakesNeeded}</div>
          </div>
        </div>

        {/* Step-by-step */}
        <div>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>Étapes de montage :</div>
          <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
            {active.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>

        <div className="tip-box">
          <strong>Astuce terrain :</strong> {active.proTip}
        </div>
      </div>

      {/* Site Selection Checklist */}
      <div className="card">
        <h3 style={{ margin: '0 0 10px', fontSize: '1.02rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={18} color="var(--accent-amber)" />
          Les 5 règles avant de planter le premier piquet
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {CAMP_CHECKLIST.map((c) => (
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
