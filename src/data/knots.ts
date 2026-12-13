import { KnotItem, KnotScenario } from '../types';

export const KNOT_SCENARIOS: KnotScenario[] = [
  {
    id: 'ridgeline-trees',
    title: 'Tendre une corde entre 2 arbres',
    subtitle: 'Monter la ligne de faîte (ridgeline) pour un tarp ou étendre du matériel',
    question: 'Je veux attacher et tendre une corde principale entre deux troncs',
    accentColor: '#f59e0b',
    recommendedKnotIds: ['siberian-hitch', 'truckers-hitch', 'bowline'],
    quickTip: 'Combo classique : Nœud Sibérien sur le 1er arbre (démontage en 1 sec) + Nœud de Camionneur sur le 2e pour tendre fort.'
  },
  {
    id: 'tarp-slide',
    title: 'Fixer & coulisser le tarp sur la corde',
    subtitle: 'Centrer le tarp sur la ligne de faîte et le tendre sans qu’il glisse',
    question: 'Ma corde est tendue entre 2 arbres, comment y accrocher le tarp ?',
    accentColor: '#34d399',
    recommendedKnotIds: ['prusik', 'marlinespike-hitch'],
    quickTip: 'Deux petits anneaux en nœud de Prusik sur la ridgeline + un petit bâtonnet (toggle) dans les boucles du tarp : réglable et démontable instantanément.'
  },
  {
    id: 'tarp-guyline',
    title: 'Tendre un hauban jusqu’au piquet',
    subtitle: 'Régler la tension des coins du tarp facilement (même la nuit sous la pluie)',
    question: 'Je veux relier un coin de tarp à un piquet et pouvoir retendre la corde',
    accentColor: '#38bdf8',
    recommendedKnotIds: ['tautline-hitch', 'midshipman-hitch', 'bowline'],
    quickTip: 'Fais une boucle fixe (chaise) côté tarp et un nœud de tendeur côté piquet : la corde détendue par l’humidité se retend d’un seul geste.'
  },
  {
    id: 'fixed-loop',
    title: 'Faire une boucle solide qui ne se serre pas',
    subtitle: 'S’attacher à un œillet, un mousqueton, une branche ou suspendre un sac',
    question: 'J’ai besoin d’une boucle fixe sûre et facile à défaire après tension',
    accentColor: '#fb923c',
    recommendedKnotIds: ['bowline', 'figure-eight-loop'],
    quickTip: 'Le nœud de chaise ne se bloque jamais même après une grosse charge : il suffit de « casser » son dos pour le défaire.'
  },
  {
    id: 'join-ropes',
    title: 'Raccorder 2 cordes bout à bout',
    subtitle: 'Rallonger une paracorde trop courte ou assembler deux diamètres différents',
    question: 'Ma corde est trop courte, je dois en attacher une deuxième au bout',
    accentColor: '#a78bfa',
    recommendedKnotIds: ['double-fisherman', 'sheet-bend'],
    quickTip: 'Même diamètre ou besoin très solide → Pêcheur double. Deux cordes de diamètres différents (ou coin de bâche sans œillet) → Nœud d’écoute.'
  },
  {
    id: 'lashing-poles',
    title: 'Assembler des perches / trépied',
    subtitle: 'Construire un trépied de feu, une armature d’abri ou une table de camp',
    question: 'Je veux ligaturer plusieurs bâtons ou perches ensemble solidement',
    accentColor: '#facc15',
    recommendedKnotIds: ['clove-hitch', 'square-lashing'],
    quickTip: 'On commence et on termine presque toujours un brêlage par un nœud de cabestan sur la perche porteuse.'
  }
];

export const KNOTS: KnotItem[] = [
  {
    id: 'siberian-hitch',
    name: 'Nœud Sibérien (Evenk)',
    englishName: 'Siberian / Evenk Hitch',
    category: 'Ancrage rapide',
    difficulty: 'Facile',
    quickRelease: true,
    holdsUnderLoad: 'Très bonne',
    summary: 'L’ancrage parfait pour le 1er arbre d’une ligne de faîte : se fait même avec des gants et se libère d’une seule traction.',
    whenToUse: [
      'Premier point d’ancrage d’une ligne de faîte entre 2 arbres',
      'Attacher un tarp quand on veut plier le camp en quelques secondes',
      'Par temps froid avec des moufles ou des gants'
    ],
    avoidWhen: 'Pour sécuriser une charge vitale (escalade) : un accrochage involontaire sur le brin libre libère le nœud.',
    fieldTip: 'Glisse un petit bâtonnet dans la ganse finale si tu veux le verrouiller contre un déclenchement accidentel.',
    scenarios: ['ridgeline-trees'],
    steps: [
      {
        title: 'Faire le tour de l’arbre',
        instruction: 'Passe la corde autour du tronc. Garde le brin libre (orange) d’environ 40 cm sur ta droite et le dormant (vert) vers le 2e arbre.'
      },
      {
        title: 'Former une boucle croisée sur la main',
        instruction: 'Pose le brin libre sur le dormant, puis passe ta main par-dessous pour créer une boucle en « 8 » autour du dormant.'
      },
      {
        title: 'Passer une ganse (boucle doublée)',
        instruction: 'Saisis le brin libre plié en deux (une ganse) et fais-le passer à travers la boucle formée sur le dormant.'
      },
      {
        title: 'Serrer et faire glisser contre le tronc',
        instruction: 'Tire sur la ligne principale pour serrer le nœud contre l’arbre. Pour défaire : tire simplement sur l’extrémité libre !'
      }
    ]
  },
  {
    id: 'truckers-hitch',
    name: 'Nœud de Camionneur',
    englishName: "Trucker's Hitch",
    category: 'Mise en tension',
    difficulty: 'Moyen',
    quickRelease: true,
    holdsUnderLoad: 'Excellente (effet palan 3:1)',
    summary: 'Crée une véritable poulie dans la corde pour tendre une ligne de faîte comme une corde de guitare.',
    whenToUse: [
      '2e arbre d’une ligne de faîte de tarp',
      'Tendre très fort une corde à linge ou un chargement',
      'Compenser l’élasticité d’une paracorde mouillée'
    ],
    avoidWhen: 'Sur un jeune arbre fragile si tu tends trop fort (utilise une sangle large ou protège l’écorce).',
    fieldTip: 'Finis toujours par deux demi-clés gansées (boucle de largage) pour défaire instantanément même après une nuit de pluie.',
    scenarios: ['ridgeline-trees'],
    steps: [
      {
        title: 'Créer la boucle-poulie (nœud coulant)',
        instruction: 'À ~60 cm du 2e arbre, fais une boucle en vrillant le dormant et passe une ganse dedans pour former une boucle qui ne glisse pas vers l’arbre.'
      },
      {
        title: 'Contourner le 2e arbre',
        instruction: 'Passe le brin libre (orange) autour du second tronc et ramène-le vers ta boucle-poulie.'
      },
      {
        title: 'Passer dans la poulie et tendre',
        instruction: 'Enfile le brin libre dans la boucle-poulie et tire fort vers l’arbre : l’effet palan multiplie ta force.'
      },
      {
        title: 'Verrouiller avec une demi-clé gansée',
        instruction: 'Pince la jonction avec le pouce pour garder la tension, puis fais 2 demi-clés (la dernière gansée) autour des deux brins.'
      }
    ]
  },
  {
    id: 'prusik',
    name: 'Nœud de Prusik',
    englishName: 'Prusik Hitch',
    category: 'Coulissant autobloquant',
    difficulty: 'Facile',
    quickRelease: false,
    holdsUnderLoad: 'Bloque dès qu’on tire latéralement',
    summary: 'Un petit anneau de cordelette qui coulisse librement à la main sur la ridgeline, mais se bloque net sous tension.',
    whenToUse: [
      'Accrocher et tendre le tarp le long de la ligne de faîte',
      'Suspendre une lanterne ou un sac le long d’une corde tendue',
      'Réglage fin sans défaire les ancrages aux arbres'
    ],
    avoidWhen: 'Si la cordelette du Prusik est plus épaisse que la corde principale (elle doit être plus fine : ~60–75 % du diamètre).',
    fieldTip: 'Fais 3 tours complets sur une paracorde lisse (2 tours suffisent sur corde rugueuse). Glisse un bâtonnet dans la boucle pour y accrocher l’œillet du tarp.',
    scenarios: ['tarp-slide', 'ridgeline-trees'],
    steps: [
      {
        title: 'Préparer un anneau fermé',
        instruction: 'Utilise une petite boucle de cordelette (30–40 cm) fermée par un nœud de pêcheur double, posée par-dessus la ridgeline.'
      },
      {
        title: 'Premier passage en tête d’alouette',
        instruction: 'Passe l’extrémité de la boucle sous la ridgeline puis à travers l’autre bout de l’anneau.'
      },
      {
        title: 'Ajouter 2 tours intérieurs (3 au total)',
        instruction: 'Refais passer l’anneau encore 2 fois à l’intérieur de la boucle principale, en rangeant bien les spires côte à côte.'
      },
      {
        title: 'Serrer et tester le blocage',
        instruction: 'Tire sur la boucle pendante : le Prusik mord la ligne. Pousse le corps du nœud avec les doigts : il coulisse librement.'
      }
    ]
  },
  {
    id: 'tautline-hitch',
    name: 'Nœud de Tendeur',
    englishName: 'Taut-Line Hitch',
    category: 'Hauban réglable',
    difficulty: 'Facile',
    quickRelease: false,
    holdsUnderLoad: 'Bonne (réglable à volonté)',
    summary: 'Le classique indispensable pour tendre les haubans d’un tarp jusqu’aux piquets au sol.',
    whenToUse: [
      'Tous les haubans de tarp reliés aux piquets',
      'Retendre un abri pendant la nuit sans déplacer les piquets',
      'Attacher un hamac ou un auvent réglable'
    ],
    avoidWhen: 'Sur une corde très glissante sous très forte tempête → préfère le Nœud de Midshipman (variante autobloquante).',
    fieldTip: 'Moyen mnémotechnique : « 2 tours dedans, 1 tour dehors » dans le même sens.',
    scenarios: ['tarp-guyline'],
    steps: [
      {
        title: 'Passer autour du piquet',
        instruction: 'Contourne le piquet avec le brin libre (orange) et ramène-le le long du dormant (vert) sur ~30 cm.'
      },
      {
        title: '2 tours à l’intérieur de la boucle',
        instruction: 'Enroule le brin libre 2 fois autour du dormant en progressant vers le piquet (à l’intérieur de la grande boucle).'
      },
      {
        title: '1 tour à l’extérieur',
        instruction: 'Passe par-dessus les 2 tours pour faire une demi-clé à l’extérieur (côté tarp), dans le même sens d’enroulement.'
      },
      {
        title: 'Serrer et faire coulisser',
        instruction: 'Serre le nœud sur lui-même, puis fais-le glisser le long du dormant pour ajuster la tension du hauban.'
      }
    ]
  },
  {
    id: 'midshipman-hitch',
    name: 'Nœud de Midshipman',
    englishName: "Midshipman's Hitch",
    category: 'Hauban réglable',
    difficulty: 'Moyen',
    quickRelease: false,
    holdsUnderLoad: 'Excellente même sur paracorde glissante',
    summary: 'La version améliorée du nœud de tendeur : son 2e tour se verrouille en « tente » et ne glisse quasiment jamais sous le vent.',
    whenToUse: [
      'Haubans de tarp par vent fort ou sur paracorde neuve/glissante',
      'Partout où le nœud de tendeur classique aurait tendance à céder'
    ],
    avoidWhen: 'Rien de particulier : une fois maîtrisé, beaucoup de bushcrafters remplacent le tendeur classique par celui-ci.',
    fieldTip: 'La seule différence avec le tendeur : le 2e tour intérieur passe par-dessus le 1er pour le coincer (comme un nœud de tente).',
    scenarios: ['tarp-guyline'],
    steps: [
      {
        title: 'Tourner autour du piquet',
        instruction: 'Passe le brin libre autour du piquet et ramène-le parallèlement au dormant.'
      },
      {
        title: '1er tour intérieur',
        instruction: 'Fais un premier tour autour du dormant à l’intérieur de la boucle.'
      },
      {
        title: '2e tour par-dessus le 1er (verrouillage)',
        instruction: 'Fais le 2e tour intérieur en recouvrant et pinçant le 1er tour pour créer un effet de blocage.'
      },
      {
        title: 'Demi-clé extérieure et réglage',
        instruction: 'Termine par une demi-clé à l’extérieur côté tarp, serre bien et ajuste la tension en coulissant.'
      }
    ]
  },
  {
    id: 'bowline',
    name: 'Nœud de Chaise',
    englishName: 'Bowline',
    category: 'Boucle fixe',
    difficulty: 'Facile',
    quickRelease: false,
    holdsUnderLoad: 'Excellente, ne se serre jamais',
    summary: 'Le roi des nœuds : forme une boucle fixe ultra-fiable qui reste facile à défaire même après une charge énorme.',
    whenToUse: [
      'Créer une boucle solide à l’extrémité d’un hauban ou d’une ridgeline',
      'Attacher une corde à un œillet de tarp, un anneau ou un arbre',
      'Suspendre un sac de nourriture en hauteur'
    ],
    avoidWhen: 'Si la corde subit des à-coups sans tension constante (ajoute un nœud d’arrêt sur le brin libre pour sécuriser).',
    fieldTip: 'Histoire classique : « Le serpent sort du puits, fait le tour de l’arbre et replonge dans le puits. »',
    scenarios: ['fixed-loop', 'ridgeline-trees', 'tarp-guyline'],
    steps: [
      {
        title: 'Former le « puits »',
        instruction: 'Sur le dormant (vert), forme une petite boucle en passant le brin du bas par-dessus celui du haut.'
      },
      {
        title: 'Le serpent sort du puits',
        instruction: 'Fais monter le brin libre (orange) par-dessous à travers la petite boucle.'
      },
      {
        title: 'Tour de l’arbre',
        instruction: 'Passe le brin libre derrière le dormant (l’arbre) en contournant par l’arrière.'
      },
      {
        title: 'Replonger dans le puits et serrer',
        instruction: 'Redescends le brin libre dans le puits en parallèle de sa montée, puis tire sur le dormant et la boucle pour serrer.'
      }
    ]
  },
  {
    id: 'figure-eight-loop',
    name: 'Nœud en Huit (boucle)',
    englishName: 'Figure-Eight on a Bight',
    category: 'Boucle fixe',
    difficulty: 'Facile',
    quickRelease: false,
    holdsUnderLoad: 'Maximale (très sûr)',
    summary: 'Une boucle fixe ultra-sécuritaire, impossible à mal vérifier visuellement, très utilisée en montagne et pour suspendre des charges.',
    whenToUse: [
      'Créer une boucle très fiable sur un mousqueton ou une branche',
      'Suspendre un sac lourd ou du matériel de camp',
      'Quand la corde subit des secousses répétées'
    ],
    avoidWhen: 'Si tu dois le défaire souvent après une très forte tension (le nœud de chaise se défait plus facilement).',
    fieldTip: 'Après serrage, les deux brins doivent rester bien parallèles sans se croiser : c’est la signature d’un huit propre.',
    scenarios: ['fixed-loop'],
    steps: [
      {
        title: 'Doubler la corde (ganse)',
        instruction: 'Plie l’extrémité de la corde en deux sur environ 30 cm pour former une ganse.'
      },
      {
        title: 'Former une demi-boucle',
        instruction: 'Fais passer l’extrémité doublée par-dessus les brins principaux pour former une boucle.'
      },
      {
        title: 'Passer derrière pour faire un 8',
        instruction: 'Contourne les brins par l’arrière afin de dessiner la forme d’un chiffre 8.'
      },
      {
        title: 'Entrer dans l’œil du 8 et serrer',
        instruction: 'Enfile la ganse dans la boucle supérieure du 8 et serre fermement en alignant bien les brins.'
      }
    ]
  },
  {
    id: 'double-fisherman',
    name: 'Nœud de Pêcheur Double',
    englishName: "Double Fisherman's Knot",
    category: 'Raccordement',
    difficulty: 'Moyen',
    quickRelease: false,
    holdsUnderLoad: 'Exceptionnelle (permanent)',
    summary: 'Le raccord le plus propre et le plus solide pour joindre 2 cordes de même diamètre ou fabriquer un anneau de Prusik.',
    whenToUse: [
      'Fabriquer ses propres boucles de Prusik en cordelette',
      'Rallonger une paracorde de même diamètre de façon très fiable'
    ],
    avoidWhen: 'Si tu veux défaire facilement le raccord après une grosse tension (préfère le nœud d’écoute).',
    fieldTip: 'Vérifie la symétrie : d’un côté tu dois voir deux « X », de l’autre quatre barres bien parallèles.',
    scenarios: ['join-ropes'],
    steps: [
      {
        title: 'Chevaucher les 2 cordes',
        instruction: 'Pose les deux extrémités tête-bêche (orange vers la droite, bleu vers la gauche) sur ~25 cm.'
      },
      {
        title: '2 tours en X avec la corde 1',
        instruction: 'Enroule le brin orange 2 fois autour du brin bleu en revenant vers le centre, puis passe l’extrémité sous les 2 tours.'
      },
      {
        title: 'Même opération avec la corde 2',
        instruction: 'Répète exactement le même double nœud avec le brin bleu autour de la corde orange.'
      },
      {
        title: 'Faire coulisser jusqu’à la butée',
        instruction: 'Tire sur les deux brins principaux : les deux nœuds glissent et viennent se bloquer fermement l’un contre l’autre.'
      }
    ]
  },
  {
    id: 'sheet-bend',
    name: 'Nœud d’Écoute',
    englishName: 'Sheet Bend',
    category: 'Raccordement',
    difficulty: 'Facile',
    quickRelease: false,
    holdsUnderLoad: 'Très bonne, même diamètres différents',
    summary: 'Idéal pour raccorder rapidement deux cordes de diamètres différents, ou attacher une corde au coin d’une bâche sans œillet.',
    whenToUse: [
      'Relier une grosse corde et une fine cordelette',
      'Raccorder vite deux cordes en pouvant les défaire après usage',
      'Fixer une corde sur le coin replié d’un tarp déchiré'
    ],
    avoidWhen: 'Sur deux cordes synthétiques très glissantes sans faire un double tour (nœud d’écoute double).',
    fieldTip: 'Les deux extrémités libres doivent impérativement sortir du MÊME côté du nœud, sinon il perd 30 % de résistance.',
    scenarios: ['join-ropes'],
    steps: [
      {
        title: 'Faire une ganse avec la plus grosse corde',
        instruction: 'Plie simplement la corde la plus épaisse (bleu) en U sans la nouer.'
      },
      {
        title: 'Entrer par-dessous avec la fine corde',
        instruction: 'Passe la corde plus fine (orange) par-dessous dans le U.'
      },
      {
        title: 'Contourner les deux brins par l’arrière',
        instruction: 'Fais le tour complet derrière les deux branches du U.'
      },
      {
        title: 'Glisser sous elle-même et serrer',
        instruction: 'Passe le brin orange sous sa propre entrée (pas dans le U) et serre : les 2 brins libres sortent du même côté.'
      }
    ]
  },
  {
    id: 'clove-hitch',
    name: 'Nœud de Cabestan',
    englishName: 'Clove Hitch',
    category: 'Amarrage & Brêlage',
    difficulty: 'Facile',
    quickRelease: false,
    holdsUnderLoad: 'Bonne sous tension continue',
    summary: 'Le point de départ et de fin de presque tous les assemblages de perches en bois (trépieds, abris, bancs de camp).',
    whenToUse: [
      'Démarrer et terminer un brêlage carré ou un trépied',
      'Amarrer rapidement une corde à un piquet ou une perche',
      'Régler facilement la longueur de corde sur un poteau'
    ],
    avoidWhen: 'Si la tension varie beaucoup ou si le poteau tourne (le cabestan peut se desserrer : ajoute une demi-clé de sécurité).',
    fieldTip: 'Si le bout de la perche est accessible, forme 2 boucles inversées dans tes mains, superpose-les et enfile-les d’un coup !',
    scenarios: ['lashing-poles'],
    steps: [
      {
        title: 'Premier tour autour de la perche',
        instruction: 'Enroule la corde une première fois autour de la perche en bois.'
      },
      {
        title: 'Croiser en diagonale par-dessus',
        instruction: 'Ramène le brin libre en diagonale par-dessus le dormant pour former un X visible.'
      },
      {
        title: 'Second tour et passage sous le X',
        instruction: 'Fais un deuxième tour complet et glisse le brin libre sous la diagonale du X.'
      },
      {
        title: 'Serrer des deux côtés',
        instruction: 'Tire simultanément sur le dormant et le brin libre pour bloquer les spires sur l’écorce.'
      }
    ]
  },
  {
    id: 'square-lashing',
    name: 'Brêlage Carré',
    englishName: 'Square Lashing',
    category: 'Construction de camp',
    difficulty: 'Moyen',
    quickRelease: false,
    holdsUnderLoad: 'Rigide et très robuste',
    summary: 'Permet de lier solidement deux perches à angle droit (90°) pour bâtir une structure d’abri, un lit surélevé ou un support de popote.',
    whenToUse: [
      'Construire un cadre d’abri, un banc ou une table de camp',
      'Fixer une barre transversale sur deux piquets verticaux'
    ],
    avoidWhen: 'Pour un trépied où les perches s’écartent (utilise un brêlage en 8 / trépied, moins rigide à l’articulation).',
    fieldTip: 'Ce sont les « tours de frappe » (frapping) entre les deux perches à l’étape 3 qui créent 80 % de la rigidité : serre-les très fort !',
    scenarios: ['lashing-poles'],
    steps: [
      {
        title: 'Ancrer par un cabestan',
        instruction: 'Pose la perche horizontale sur la verticale et fais un nœud de cabestan sur la perche verticale juste sous le croisement.'
      },
      {
        title: 'Enrouler 3 à 4 tours d’assemblage',
        instruction: 'Passe devant la barre horizontale, derrière la verticale, devant la horizontale… en serrant fort à chaque passage (3 à 4 fois).'
      },
      {
        title: 'Serrer par 2 tours de frappe (frapping)',
        instruction: 'Enroule la corde 2 fois très fermement ENTRE les deux perches, autour des brins existants, pour les comprimer au maximum.'
      },
      {
        title: 'Terminer par un cabestan',
        instruction: 'Verrouille l’ensemble avec un nœud de cabestan sur la perche horizontale.'
      }
    ]
  },
  {
    id: 'marlinespike-hitch',
    name: 'Nœud de Bâtonnet (Marlinespike)',
    englishName: 'Marlinespike Hitch',
    category: 'Accrochage rapide',
    difficulty: 'Facile',
    quickRelease: true,
    holdsUnderLoad: 'Très bonne avec un bâton sec',
    summary: 'Transforme un simple petit bout de bois en poignée ou crochet amovible le long d’une corde sans jamais bloquer le nœud.',
    whenToUse: [
      'Accrocher un tarp ou une suspension de hamac avec un bâtonnet (toggle)',
      'Créer une poignée temporaire pour tirer très fort sur une fine paracorde sans se couper les mains'
    ],
    avoidWhen: 'Avec un bois mort pourri qui risque de casser net sous charge (choisis du bois vert tombé ou un bois dur sec de la taille d’un pouce).',
    fieldTip: 'Retire le bâtonnet et le nœud disparaît instantanément, même après avoir supporté 100 kg !',
    scenarios: ['tarp-slide'],
    steps: [
      {
        title: 'Former une boucle simple',
        instruction: 'Crée une boucle sur la corde en croisant le brin du bas sur celui du haut.'
      },
      {
        title: 'Rabattre la boucle sur le dormant',
        instruction: 'Rabats le haut de la boucle vers le bas par-dessus le dormant (comme un bretzel ouvert).'
      },
      {
        title: 'Glisser le bâtonnet (toggle)',
        instruction: 'Passe un petit bâton solide par-dessous le brin central qui traverse la boucle.'
      },
      {
        title: 'Tendre la corde',
        instruction: 'Tire sur la corde : elle se bloque fermement autour du bâtonnet. Retire le bâtonnet pour tout libérer.'
      }
    ]
  }
];
