export type KnifeGuideTab = 'aciers' | 'soie' | 'emoutures' | 'affutage';

export interface SteelStat {
  label: string;
  score: 1 | 2 | 3 | 4 | 5;
  valueLabel: string;
}

export interface SteelFamily {
  id: 'carbone' | 'inox' | 'premium';
  badge: string;
  badgeVariant: 'amber' | 'emerald' | 'sky';
  tagline: string;
  examples: string;
  stats: SteelStat[];
  summary: string;
}

export interface TangType {
  id: 'partial' | 'through' | 'full';
  title: string;
  tag: string;
  description: string;
}

export interface GrindCriterion {
  label: string;
  stars: 1 | 2 | 3;
}

export interface GrindType {
  id: 'scandi' | 'flat' | 'convex' | 'hollow';
  name: string;
  bestFor: string;
  criteria: GrindCriterion[];
  description: string;
}

export const KNIFE_GUIDE_TABS: Array<{ id: KnifeGuideTab; label: string }> = [
  { id: 'aciers', label: 'Aciers' },
  { id: 'soie', label: 'Soie' },
  { id: 'emoutures', label: 'Émoutures' },
  { id: 'affutage', label: 'Affûtage' }
];

export const STEEL_FAMILIES: SteelFamily[] = [
  {
    id: 'carbone',
    badge: 'Carbone',
    badgeVariant: 'amber',
    tagline: 'Le plus facile à réaffûter partout',
    examples: '1095 · 80CrV2 · XC75 · Mora Carbon',
    stats: [
      { label: 'Anti-rouille', score: 1, valueLabel: 'Faible' },
      { label: 'Affûtage terrain', score: 5, valueLabel: 'Très facile' },
      { label: 'Tenue du fil', score: 3, valueLabel: 'Bonne' },
      { label: 'Robustesse', score: 5, valueLabel: 'Très haute' }
    ],
    summary:
      'S’affûte très vite (pierre de poche, voire galet plat en dépannage). Craint l’humidité : essuyer et huiler après usage. Souvent très tenace sur bois dur.'
  },
  {
    id: 'inox',
    badge: 'Inox équilibré',
    badgeVariant: 'emerald',
    tagline: 'Le meilleur compromis bivouac',
    examples: 'Sandvik 12C27 / 14C28N · N690 · 4116',
    stats: [
      { label: 'Anti-rouille', score: 4, valueLabel: 'Très bonne' },
      { label: 'Affûtage terrain', score: 4, valueLabel: 'Facile' },
      { label: 'Tenue du fil', score: 3, valueLabel: 'Bonne' },
      { label: 'Robustesse', score: 4, valueLabel: 'Haute' }
    ],
    summary:
      'Ne rouille quasiment pas sous la pluie ou en cuisine. Le 14C28N reste très simple à réaffûter et encaisse bien le bivouac courant sans entretien pénible.'
  },
  {
    id: 'premium',
    badge: 'Inox / Durs premium',
    badgeVariant: 'sky',
    tagline: 'Coupe longtemps, plus dur à affûter',
    examples: 'D2 (semi-inox) · S30V / S35VN · Elmax · 3V*',
    stats: [
      { label: 'Anti-rouille', score: 4, valueLabel: 'Élevée*' },
      { label: 'Affûtage terrain', score: 2, valueLabel: 'Long / dur' },
      { label: 'Tenue du fil', score: 5, valueLabel: 'Excellente' },
      { label: 'Robustesse', score: 3, valueLabel: 'Variable*' }
    ],
    summary:
      'Garde un tranchant rasoir très longtemps, mais demande une pierre diamant (plus long sur place). *D2 rouille légèrement ; CPM-3V privilégie la ténacité aux chocs.'
  }
];

export const TANG_TYPES: TangType[] = [
  {
    id: 'partial',
    title: 'Soie partielle (cachée)',
    tag: 'Léger · Ex. Companion',
    description:
      'La lame s’arrête à mi-manche. Idéale pour tailler des piquets, feather sticks et cuisine ; à éviter pour bâtonner fort ou forcer en levier.'
  },
  {
    id: 'through',
    title: 'Soie traversante (¾ à bout)',
    tag: 'Compromis · Ex. Puukko / Kansbol',
    description:
      'Une tige d’acier traverse tout le manche sans en dépasser les bords. Solide, léger et isole bien les mains du froid.'
  },
  {
    id: 'full',
    title: 'Pleine soie (Full tang)',
    tag: 'Robustesse max · Ex. Garberg',
    description:
      'L’acier fait toute la largeur et la longueur du manche jusqu’au pommeau. Indispensable si tu bâtonnes, frappes ou forces. Plus lourd.'
  }
];

export const GRIND_TYPES: GrindType[] = [
  {
    id: 'scandi',
    name: 'Scandi (Scandinave)',
    bestFor: 'Bois & débuter',
    criteria: [
      { label: 'Bois / Piquets', stars: 3 },
      { label: 'Cuisine fine', stars: 1 },
      { label: 'Affûtage', stars: 3 },
      { label: 'Bâtonnage', stars: 2 }
    ],
    description:
      '1 seul large biseau plat qui mord le bois comme un ciseau. Facile à affûter : pose simplement le biseau à plat sur la pierre.'
  },
  {
    id: 'flat',
    name: 'Plate (Full Flat)',
    bestFor: 'Polyvalente',
    criteria: [
      { label: 'Bois / Piquets', stars: 2 },
      { label: 'Cuisine fine', stars: 3 },
      { label: 'Affûtage', stars: 2 },
      { label: 'Bâtonnage', stars: 2 }
    ],
    description:
      'Tranche proprement nourriture, corde et petit bois sans forcer. Lame plus légère et polyvalente.'
  },
  {
    id: 'convex',
    name: 'Convexe',
    bestFor: 'Bois dur & force',
    criteria: [
      { label: 'Bois / Piquets', stars: 3 },
      { label: 'Cuisine fine', stars: 2 },
      { label: 'Affûtage', stars: 1 },
      { label: 'Bâtonnage', stars: 3 }
    ],
    description:
      'Plus de métal derrière le fil : tranchant le plus solide et glisse bien dans le bois. Affûtage au cuir / papier abrasif souple.'
  },
  {
    id: 'hollow',
    name: 'Creuse (Hollow)',
    bestFor: 'Coupe fine (éviter levier)',
    criteria: [
      { label: 'Bois / Piquets', stars: 1 },
      { label: 'Cuisine fine', stars: 3 },
      { label: 'Affûtage', stars: 2 },
      { label: 'Bâtonnage', stars: 1 }
    ],
    description:
      'Flancs creusés pour un tranchant rasoir (chasse / découpe fine), mais bord fin plus fragile en bâtonnage.'
  }
];
