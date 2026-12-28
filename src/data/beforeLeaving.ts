import { PageId } from '../types';

export interface BeforeLeavingCheckItem {
  id: string;
  title: string;
  detail: string;
  actionLabel?: string;
  actionPage?: PageId;
}

export interface RegulationCardItem {
  id: string;
  title: string;
  badge: string;
  tone: 'amber' | 'rose' | 'sky' | 'emerald';
  summary: string;
  points: string[];
}

export const BEFORE_LEAVING_CHECKS: BeforeLeavingCheckItem[] = [
  {
    id: 'before-meteo',
    title: 'Météo, température nuit & rafales vérifiées',
    detail: 'Contrôle la mini nocturne, le risque d’orage et le vent (> 50 km/h = danger chutes de branches en forêt).'
  },
  {
    id: 'before-offline-map',
    title: 'Zone de carte téléchargée hors ligne',
    detail: 'Cadre ta forêt dans la carte Topo avant de quitter le Wi-Fi et pose ton repère parking ou bivouac.',
    actionLabel: 'Ouvrir la carte',
    actionPage: 'map'
  },
  {
    id: 'before-battery',
    title: 'Téléphone + batterie externe à 100 %',
    detail: 'Vérifie le câble de charge et les piles/batterie de ta lampe frontale. Pense au mode avion sur place.'
  },
  {
    id: 'before-fire-blade',
    title: 'Kit feu testé & coupant vérifié',
    detail: 'Briquet Bic fonctionnel au sec, firesteel présent, lame propre et étui sûr (scie pliante si besoin).'
  },
  {
    id: 'before-water',
    title: 'Gourdes remplies & moyen de purification prêt',
    detail: 'Pars avec 1,5 à 2 L minimum + pastilles/filtre vérifié (un filtre qui a gelé humide est hors service).'
  },
  {
    id: 'before-contact',
    title: 'Proche prévenu & 112 / 114 mémorisés',
    detail: 'Envoie la fiche ci-dessus avec ton secteur et ton heure limite de retour avant de couper le réseau.'
  }
];

export const REGULATION_CARDS: RegulationCardItem[] = [
  {
    id: 'reg-bivouac',
    title: 'Bivouac vs Camping sauvage (France)',
    badge: 'Coucher → Lever',
    tone: 'emerald',
    summary:
      'En France, le bivouac léger est généralement toléré là où le camping sauvage est interdit, à condition de rester discret et temporaire.',
    points: [
      'Règle d’usage : montage au coucher du soleil, démontage au lever du jour (1 seule nuit au même endroit, sans véhicule à côté).',
      'Zones interdites par défaut : réserves naturelles, bords de mer/littoral, abords des monuments historiques (< 500 m) et périmètres de captage d’eau.',
      'Parcs nationaux & régionaux : chacun a ses propres règles (ex. zones dédiées, horaires stricts ou interdiction totale) — toujours vérifier le site du parc avant de partir.',
      'Terrain privé : demande toujours l’accord du propriétaire.'
    ]
  },
  {
    id: 'reg-fire',
    title: 'Feu en forêt — Règle des 200 mètres',
    badge: 'Code forestier',
    tone: 'rose',
    summary:
      'Le feu est le point le plus strict en France : une infraction expose à une amende lourde (135 € à 3 750 € et poursuites en cas d’incendie).',
    points: [
      'Article L131-1 du Code forestier : il est interdit de porter ou d’allumer du feu dans et jusqu’à 200 m des bois, forêts, landes, maquis et garrigues (sauf autorisation du propriétaire et hors période à risque).',
      'Arrêtés préfectoraux & été : en période sèche, même le réchaud à gaz ou la cigarette peuvent être totalement interdits.',
      'Réchaud vs feu au sol : privilégie un réchaud stable sur sol minéral dégagé — bien plus sûr, discret et souvent toléré hors alerte rouge.',
      'Réflexe avant départ : consulte la « Météo des forêts » (Météo-France) pour ton département.'
    ]
  },
  {
    id: 'reg-knife',
    title: 'Transport du couteau & outils',
    badge: 'Catégorie D',
    tone: 'amber',
    summary:
      'Un couteau fixe ou pliant à lame blocable est classé arme de catégorie D : son port est interdit sans motif légitime.',
    points: [
      'Trajet (ville, voiture, transports) : range toujours couteau et scie au fond du sac, dans leur étui, jamais à la ceinture ni dans une poche accessible.',
      'En forêt / bivouac : le motif légitime s’apprécie au contexte (sac complet de randonnée/bivouac, outil raisonnable de 9–11 cm, comportement calme).',
      'Évite les lames surdimensionnées ou tactiques agressives qui posent problème lors d’un contrôle.'
    ]
  },
  {
    id: 'reg-lnt',
    title: 'Charte « Sans Trace » (7 règles d’or)',
    badge: 'Éthique terrain',
    tone: 'sky',
    summary:
      'Un bon bivouac est invisible 5 minutes après ton départ : la nature reste intacte et le bivouac reste toléré pour tous.',
    points: [
      '100 % des déchets repartent dans ton sac — y compris papier toilette (sac zip étanche), lingettes et peaux d’agrumes/bananes qui mettent des mois à se décomposer.',
      'Besoins naturels : creuse un trou de chat de 15–20 cm à au moins 60 m de tout point d’eau, sentier et camp, puis rebouche bien.',
      'Bois : privilégie du bois mort déjà tombé (idéalement suspendu hors sol pour qu’il reste sec). Ne coupe jamais de branche vivante et n’écorce pas les arbres.',
      'Eau & savon : même biodégradable, lave-toi et rince ta popote à 60 m de la rivière (jamais directement dedans).',
      'Sol & faune : ne creuse pas de tranchée autour de la tente, reste discret le soir et n’effraie pas la faune.'
    ]
  }
];
