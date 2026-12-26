export type FieldCraftTab = 'spot' | 'orientation' | 'clouds';

export interface SpotCheckItem {
  id: string;
  tag: string;
  title: string;
  tone: 'rose' | 'amber' | 'sky' | 'emerald';
  why: string;
  checks: string[];
}

export interface OrientationMethod {
  id: 'watch' | 'stick' | 'polaris' | 'nature';
  title: string;
  badge: string;
  reliability: string;
  summary: string;
  steps: string[];
  caution: string;
}

export interface CloudCardItem {
  id: 'cumulus' | 'cirrus' | 'altocumulus' | 'nimbostratus' | 'cumulonimbus';
  imageFile: string;
  name: string;
  altitude: string;
  forecast: string;
  tone: 'emerald' | 'sky' | 'amber' | 'rose';
  look: string;
  action: string;
}

export const SPOT_CHECK_ITEMS: SpotCheckItem[] = [
  {
    id: 'spot-widowmakers',
    tag: 'Sécurité #1',
    title: 'Lever les yeux : branches mortes (Widowmakers)',
    tone: 'rose',
    why: 'Une branche morte coincée en hauteur tombe sans prévenir dès qu’un coup de vent se lève ou que le bois gèle/dégèle.',
    checks: [
      'Scanne la canopée à 360° au-dessus de ton couchage (et des zones de passage).',
      'Méfie-toi des arbres morts debout, troncs fissurés, souches déracinées et vieux hêtres fragiles.',
      'Ne tends jamais ta ridgeline sur un tronc mort ou trop fin (< 12 cm de diamètre).'
    ]
  },
  {
    id: 'spot-wind',
    tag: 'Vent & froid',
    title: 'Vent dominant & exposition thermique',
    tone: 'amber',
    why: 'Le vent refroidit deux fois plus vite et secoue le tarp toute la nuit ; les fonds de vallon piègent l’air glacial.',
    checks: [
      'Repère le sens du vent (herbes, cimes, brin d’herbe lâché) : dos du tarp / tente toujours face au vent.',
      'Évite les crêtes exposées et les cols (effet tunnel). Préfère un léger replat à mi-pente abrité.',
      'En fond de vallée encaissé, l’air froid s’accumule la nuit (jusqu’à −5 °C d’écart) + forte rosée.',
      'Si tu fais un feu (autorisé), garde au moins 2 à 3 m avec un tarp synthétique pour éviter les trous d’escarbilles.'
    ]
  },
  {
    id: 'spot-runoff',
    tag: 'Sol & pluie',
    title: 'Ruissellement, cuvettes & pente du couchage',
    tone: 'sky',
    why: 'En cas d’averse nocturne, une cuvette invisible à sec devient une mare en 10 minutes.',
    checks: [
      'Évite les dépressions, lits secs de ruisseau/oued, sentiers creux et bas de pente sans évacuation.',
      'Vérifie la micro-pente en t’allongeant 10 secondes avant de monter : tête toujours légèrement plus haute que les pieds.',
      'Isole toujours ton couchage du sol (tapis isolant obligatoire : le sol refroidit 3× plus vite que l’air) après avoir dégagé cailloux, épines et racines.'
    ]
  },
  {
    id: 'spot-water',
    tag: 'Règle des 60 m',
    title: 'Distance de l’eau (rivière, source, étang)',
    tone: 'sky',
    why: 'Dormir collé à l’eau apporte humidité, condensation, moustiques et risque de crue éclair.',
    checks: [
      'Installe-toi à au moins 60 mètres (~70 grands pas) des berges, sources et zones humides.',
      'Tu protèges ainsi la ressource en eau (savon, déchets, toilettes) et laisses le passage libre à la faune.',
      'Ne bivouaque jamais sur un banc de galets ou un lit majeur de torrent, même par grand beau temps.'
    ]
  },
  {
    id: 'spot-fauna',
    tag: 'Faune & discrétion',
    title: 'Fourmilières, coulées animales & « Sans Trace »',
    tone: 'emerald',
    why: 'Un bon spot se fond dans le paysage et ne coupe ni le passage de la faune ni celui des randonneurs.',
    checks: [
      'Inspecte le sol : évite fourmilières, terriers, buissons denses à tiques, orties et ronces.',
      'Ne t’installe pas sur une coulée de gibier (sangliers/chevreuils) ni au bord d’un sentier balisé.',
      'Garde la nourriture dans un sac fermé hors du couchage (odeurs = rongeurs / renards).'
    ]
  }
];

export const ORIENTATION_METHODS: OrientationMethod[] = [
  {
    id: 'watch',
    title: 'Montre à aiguilles + Soleil',
    badge: 'De jour · Rapide',
    reliability: 'Précision ±15°',
    summary:
      'Dans l’hémisphère Nord, le soleil fait un tour de 360° en 24 h (deux fois moins vite que la petite aiguille).',
    steps: [
      'Retire le décalage horaire légal pour obtenir l’heure solaire (en France : −2 h en été, −1 h en hiver).',
      'Tiens la montre à plat et pointe la petite aiguille (heures) directement vers le soleil (ou aligne l’ombre d’un brin d’herbe sur l’aiguille).',
      'La bissectrice (le milieu de l’angle) entre la petite aiguille et le chiffre 12 indique le SUD.',
      'Pas de montre à aiguilles ? Dessine un cadran sur la terre ou ta main avec l’heure solaire.'
    ],
    caution: 'Moins précis autour de midi solaire en plein été (soleil très haut).'
  },
  {
    id: 'stick',
    title: 'Méthode du bâton d’ombre',
    badge: 'De jour · Sans outil',
    reliability: 'Précision ±5–10°',
    summary:
      'Utilise la course régulière du soleil d’Est en Ouest : l’ombre se déplace exactement en sens inverse (Ouest → Est).',
    steps: [
      'Plante un bâton bien droit (env. 1 m) sur un sol dégagé et plat.',
      'Pose un 1er caillou exactement à la pointe de l’ombre : ce point marque l’OUEST.',
      'Attends 15 à 20 minutes puis pose un 2e caillou à la nouvelle pointe de l’ombre : ce point marque l’EST.',
      'Trace une ligne du 1er caillou (O) vers le 2e (E). Place ton pied gauche sur O et ton pied droit sur E : tu regardes le NORD.'
    ],
    caution: 'Fonctionne partout sur Terre, sans connaître l’heure ni le fuseau horaire.'
  },
  {
    id: 'polaris',
    title: 'Grande Ourse → Étoile Polaire',
    badge: 'De nuit · Fiable',
    reliability: 'Nord vrai ±1°',
    summary:
      'L’Étoile Polaire (Polaris) reste fixe au-dessus du pôle Nord toute la nuit. Elle brille moyennement, mais son alignement est immanquable.',
    steps: [
      'Repère la Grande Ourse (la grande « casserole » de 7 étoiles brillantes).',
      'Repère les 2 étoiles du bord avant de la casserole (Mérak en bas et Dubhé en haut).',
      'Prolonge la ligne Mérak → Dubhé d’environ 5 fois leur distance : tu tombes droit sur l’Étoile Polaire (bout du manche de la Petite Ourse).',
      'Contrôle : Cassiopée (en forme de W ou M) se trouve toujours juste en face de la Grande Ourse, de l’autre côté de Polaris.'
    ],
    caution: 'N’essaie pas de chercher « l’étoile la plus brillante du ciel » : Polaris est de luminosité moyenne.'
  },
  {
    id: 'nature',
    title: 'Indices naturels (croiser toujours 3 signes)',
    badge: 'Complément',
    reliability: 'Indicatif uniquement',
    summary:
      'La mousse au nord est un mythe pris isolément : elle pousse là où l’humidité et les pluies dominantes frappent. Croise toujours plusieurs indices.',
    steps: [
      'Pentes & neige : en montagne, la neige fond plus vite sur les versants exposés au SUD (adret) et reste plus longtemps au NORD (ubac).',
      'Végétation : les branches sont souvent plus fournies et les écorces plus sèches côté SUD (ensoleillement).',
      'Clochers & fourmilières : les fourmilières de bois sont fréquemment adossées côté SUD d’une souche pour capter la chaleur.'
    ],
    caution: 'Ne prends jamais de décision critique sur un seul indice végétal : confirme avec le soleil ou la carte topo.'
  }
];

export const CLOUD_CARDS: CloudCardItem[] = [
  {
    id: 'cumulus',
    imageFile: 'illustrations/cloud-cumulus.jpg',
    name: 'Cumulus (beau temps)',
    altitude: '500 – 2 000 m',
    forecast: 'Temps stable & sec',
    tone: 'emerald',
    look: 'Flocons blancs cotonneux, bien séparés, base horizontale plate et sommet arrondi en « chou-fleur ».',
    action: 'Bivouac serein (tarp ouvert ou à la belle étoile). Surveille seulement s’ils grandissent vite en hauteur en fin d’après-midi.'
  },
  {
    id: 'cirrus',
    imageFile: 'illustrations/cloud-cirrus.jpg',
    name: 'Cirrus (filaments d’altitude)',
    altitude: '6 000 – 12 000 m',
    forecast: 'Changement sous 24–36 h',
    tone: 'sky',
    look: 'Fins filaments blancs fibreux (« queues de cheval » ou plumes) composés de cristaux de glace, très haut dans le ciel bleu.',
    action: 'Beau temps immédiat, mais s’ils s’épaississent en voile laiteux (cirrostratus), un front pluvieux arrive le lendemain.'
  },
  {
    id: 'altocumulus',
    imageFile: 'illustrations/cloud-altocumulus.jpg',
    name: 'Altocumulus (ciel moutonné)',
    altitude: '2 000 – 6 000 m',
    forecast: 'Pluie ou instabilité 12–24 h',
    tone: 'amber',
    look: 'Bancs réguliers de petits nuages blancs à base grisée, serrés comme des moutons ou des galets.',
    action: 'Surtout par matinée lourde et chaude : signe d’instabilité. Prévois un montage de tarp protecteur (A-Frame bas ou Pyramide).'
  },
  {
    id: 'nimbostratus',
    imageFile: 'illustrations/cloud-nimbostratus.jpg',
    name: 'Stratus / Nimbostratus',
    altitude: '0 – 2 500 m',
    forecast: 'Pluie continue durable',
    tone: 'amber',
    look: 'Nappe grise épaisse, basse et uniforme qui masque complètement le soleil et bouche les reliefs.',
    action: 'N’attends pas l’averse : monte l’abri immédiatement, mets duvet et vêtements en dry-bag, et mets du petit bois au sec sous le tarp.'
  },
  {
    id: 'cumulonimbus',
    imageFile: 'illustrations/cloud-cumulonimbus.jpg',
    name: 'Cumulonimbus (ALERTE ORAGE)',
    altitude: '500 – 12 000 m+',
    forecast: 'Orage imminent (15–45 min)',
    tone: 'rose',
    look: 'Tour gigantesque très sombre à la base, sommet étalé en « enclume » plate. Chute brutale de température et rafales froides.',
    action: 'Quitte crêtes, arbres isolés, lisières et plans d’eau. Évite de toucher les troncs ; accroupis-toi sur ton tapis isolant, pieds joints, si exposé.'
  }
];

export const FIELD_BAROMETER_TIPS = [
  'Fumée du feu qui monte droit = haute pression (temps stable). Fumée qui retombe et traîne au sol = pression en baisse (humidité / pluie).',
  'Vent qui tourne au Sud-Ouest en se renforçant = arrivée fréquente d’une perturbation atlantique en France.',
  'Ciel rouge le soir = air sec à l’ouest (plutôt beau lendemain). Ciel rouge vif à l’aube = humidité poussée par l’ouest (pluie possible).'
];
