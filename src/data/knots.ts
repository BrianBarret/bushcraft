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
        instruction: 'Passe la corde autour du tronc (même avec des gants d’hiver). Garde le brin libre d’environ 40 cm sur ta main et le dormant vers le 2e arbre.',
        timeSec: 0
      },
      {
        title: 'Former la boucle croisée sur la main',
        instruction: 'Croise le brin libre autour du dormant en passant la main par-dessous pour créer une boucle ouverte autour de la ligne principale.',
        timeSec: 5.0
      },
      {
        title: 'Passer la ganse doublée dans la boucle',
        instruction: 'Saisis le brin libre plié en deux (une ganse) et fais-le traverser la boucle autour du dormant.',
        timeSec: 10.5
      },
      {
        title: 'Serrer contre le tronc (largage 1 sec)',
        instruction: 'Tire sur la ligne principale pour bloquer le nœud contre l’écorce. Pour tout libérer en 1 seconde : tire simplement sur le bout libre !',
        timeSec: 15.0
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
        title: 'Plier la corde en ganse sur le dormant',
        instruction: 'À ~60 cm du 2e arbre, forme une grande ganse (pli) sur le dormant de ta ligne.',
        timeSec: 0.4
      },
      {
        title: 'Enrouler la boucle supérieure (début poulie)',
        instruction: 'Replie la ganse pour former une première boucle sur le dormant qui servira de support à la poulie.',
        timeSec: 2.5
      },
      {
        title: 'Verrouiller la boucle-poulie',
        instruction: 'Fais passer la corde autour du col pour créer une boucle-poulie solide qui ne s’effondrera pas quand tu tireras fort.',
        timeSec: 4.55
      },
      {
        title: 'Serrer la boucle-poulie en place',
        instruction: 'Ajuste le nœud de la boucle supérieure : tu obtiens un œil ouvert prêt à recevoir le retour de la corde.',
        timeSec: 6.6
      },
      {
        title: 'Contourner le 2e arbre et passer dans la poulie',
        instruction: 'Passe le brin libre autour du 2e tronc, ramène-le vers ta boucle-poulie et enfile-le à travers l’œil.',
        timeSec: 8.65
      },
      {
        title: 'Tendre fort (palan 3:1) et verrouiller',
        instruction: 'Tire fermement sur le brin libre pour tendre la ligne comme une corde de guitare, puis verrouille par 2 demi-clés gansées.',
        timeSec: 10.7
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
        title: 'Poser l’anneau sous la ligne de faîte',
        instruction: 'Place ta petite boucle de cordelette fermée (anneau de Prusik) perpendiculairement sous la corde principale.',
        timeSec: 0.4
      },
      {
        title: '1er passage (tête d’alouette)',
        instruction: 'Fais passer l’extrémité de la boucle par-dessus la ligne puis à travers l’autre bout de l’anneau.',
        timeSec: 2.5
      },
      {
        title: 'Amorcer le 2e tour intérieur',
        instruction: 'Ramène l’extrémité de la boucle de nouveau par-dessous la ligne principale pour l’enfiler à l’intérieur du premier tour.',
        timeSec: 4.55
      },
      {
        title: 'Compléter le 2e tour bien à plat',
        instruction: 'Range les deux spires côte à côte sans qu’elles se chevauchent.',
        timeSec: 6.6
      },
      {
        title: 'Ajouter le 3e tour (indispensable sur paracorde)',
        instruction: 'Refais passer l’anneau une 3e fois à l’intérieur de la boucle principale pour obtenir 3 tours complets bien ordonnés.',
        timeSec: 8.65
      },
      {
        title: 'Serrer et tester blocage / coulissement',
        instruction: 'Tire sur la boucle pendante : le nœud mord net. Pousse les spires avec les doigts : il coulisse librement.',
        timeSec: 10.7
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
        title: 'Contourner le piquet',
        instruction: 'Passe le brin libre autour du piquet et ramène-le vers le tarp le long du dormant.',
        timeSec: 0.4
      },
      {
        title: '1er tour à l’intérieur de la boucle',
        instruction: 'Enroule le brin libre une première fois autour du dormant, à l’intérieur de la boucle côté piquet.',
        timeSec: 2.5
      },
      {
        title: '2e tour intérieur serré contre le 1er',
        instruction: 'Fais un deuxième tour complet autour du dormant dans le même sens, toujours à l’intérieur de la boucle.',
        timeSec: 4.55
      },
      {
        title: 'Passer devant pour la demi-clé extérieure',
        instruction: 'Amène le brin libre par-dessus le dormant vers l’extérieur de la boucle (côté tarp).',
        timeSec: 6.6
      },
      {
        title: 'Refermer la demi-clé extérieure',
        instruction: 'Glisse l’extrémité sous son propre passage pour verrouiller la demi-clé dans le même sens que les 2 premiers tours.',
        timeSec: 8.65
      },
      {
        title: 'Serrer et faire coulisser',
        instruction: 'Serre bien les spires sur elles-mêmes, puis fais glisser le nœud le long du dormant pour tendre ton hauban.',
        timeSec: 10.7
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
        title: 'Former la boucle autour du point d’ancrage',
        instruction: 'Contourne le piquet et croise le brin libre par-dessus le dormant.',
        timeSec: 0.4
      },
      {
        title: '1er tour intérieur autour du dormant',
        instruction: 'Enroule le brin libre une première fois à l’intérieur de la boucle.',
        timeSec: 2.5
      },
      {
        title: '2e tour en « tente » par-dessus le 1er (verrou)',
        instruction: 'Fais le 2e tour intérieur en recouvrant et pinçant le 1er tour : c’est ce croisement qui empêche tout glissement.',
        timeSec: 4.55
      },
      {
        title: 'Ajouter la demi-clé à l’extérieur',
        instruction: 'Passe à l’extérieur de la boucle (côté tarp) pour faire une demi-clé finale autour du dormant.',
        timeSec: 6.6
      },
      {
        title: 'Serrer et régler la tension',
        instruction: 'Serre bien l’ensemble : le Midshipman coulisse à la main mais reste bloqué même sous de fortes rafales.',
        timeSec: 8.65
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
        instruction: 'Sur le dormant, forme une petite boucle en passant le brin du bas par-dessus celui du haut.',
        timeSec: 0
      },
      {
        title: 'Le serpent sort du puits',
        instruction: 'Fais monter le brin libre par-dessous à travers la petite boucle.',
        timeSec: 3.2
      },
      {
        title: 'Tour de l’arbre par derrière',
        instruction: 'Contourne le dormant (l’arbre) en passant par l’arrière.',
        timeSec: 6.5
      },
      {
        title: 'Replonger dans le puits et serrer',
        instruction: 'Redescends le brin libre dans le puits en parallèle de sa montée, puis tire sur le dormant et la boucle pour serrer.',
        timeSec: 9.8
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
        instruction: 'Plie l’extrémité de la corde en deux sur environ 30 cm pour travailler en double.',
        timeSec: 0
      },
      {
        title: 'Former la demi-boucle par-dessus',
        instruction: 'Croise la ganse par-dessus les deux brins principaux pour amorcer la boucle.',
        timeSec: 5.5
      },
      {
        title: 'Passer derrière pour dessiner le 8',
        instruction: 'Contourne les brins par l’arrière afin de tracer la forme complète du chiffre 8.',
        timeSec: 11.0
      },
      {
        title: 'Entrer dans l’œil du 8 et serrer',
        instruction: 'Enfile la ganse dans la boucle supérieure du 8 et serre fermement en gardant les brins bien parallèles.',
        timeSec: 16.0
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
        title: '1er tour de la corde verte autour de la rouge',
        instruction: 'Une fois le 1er double nœud noué d’un côté (rouge), enroule la 2e corde (verte) par-dessus puis sous la corde rouge.',
        timeSec: 0.4
      },
      {
        title: '2e tour en X en revenant vers le centre',
        instruction: 'Fais un deuxième tour complet en croisant en X sur le dessus de la corde rouge.',
        timeSec: 2.5
      },
      {
        title: 'Glisser l’extrémité sous les 2 tours',
        instruction: 'Enfile le bout libre vert à travers les deux spires que tu viens de former.',
        timeSec: 4.55
      },
      {
        title: 'Faire coulisser jusqu’à la butée',
        instruction: 'Serre chaque nœud puis tire sur les deux brins principaux : ils glissent et se bloquent fermement l’un contre l’autre.',
        timeSec: 6.6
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
        title: 'Former le U et entrer par-dessous',
        instruction: 'Plie la corde verte en U et fais entrer la corde jaune par-dessous à travers le U.',
        timeSec: 0.4
      },
      {
        title: 'Contourner les deux brins par l’arrière',
        instruction: 'Fais le tour complet derrière les deux branches de la corde verte.',
        timeSec: 2.5
      },
      {
        title: 'Glisser sous sa propre entrée',
        instruction: 'Passe le bout jaune sous son propre brin (et pas dans le U vert).',
        timeSec: 4.55
      },
      {
        title: 'Serrer (les 2 bouts du même côté)',
        instruction: 'Serre fermement : vérifie que les deux extrémités libres sortent bien du même côté du nœud.',
        timeSec: 6.6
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
        title: 'Former une 1re boucle simple',
        instruction: 'Crée une première boucle dans la corde en passant le brin supérieur au-dessus.',
        timeSec: 0.4
      },
      {
        title: 'Former une 2e boucle identique dessous',
        instruction: 'Crée une deuxième boucle juste en dessous, exactement dans le même sens d’enroulement.',
        timeSec: 2.5
      },
      {
        title: 'Rapprocher les deux boucles',
        instruction: 'Tiens les deux boucles côte à côte (méthode ultra-rapide dès que le bout de la perche est accessible).',
        timeSec: 4.55
      },
      {
        title: 'Glisser la 2e boucle DERRIÈRE la 1re',
        instruction: 'Superpose la boucle du bas en la passant derrière la boucle du haut sans la retourner.',
        timeSec: 6.6
      },
      {
        title: 'Aligner les deux boucles superposées',
        instruction: 'Tu obtiens un double anneau croisé en X prêt à être enfilé d’un seul geste sur le piquet ou la perche.',
        timeSec: 8.65
      },
      {
        title: 'Enfiler sur la perche et serrer',
        instruction: 'Passe la perche au centre et tire simultanément sur les deux brins pour bloquer le cabestan sur l’écorce.',
        timeSec: 10.7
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
        title: 'Ancrer par un cabestan sous le croisement',
        instruction: 'Pose la perche horizontale sur la verticale et démarre par un cabestan sur la perche verticale juste sous la jonction.',
        timeSec: 0.4
      },
      {
        title: 'Enrouler 3 à 4 tours d’assemblage',
        instruction: 'Passe devant la barre horizontale, derrière la verticale, devant l’horizontale… en serrant fort à chaque tour.',
        timeSec: 2.5
      },
      {
        title: 'Serrer par 2 tours de frappe (frapping)',
        instruction: 'Enroule la corde 2 fois très fermement ENTRE les deux perches pour comprimer les tours d’assemblage au maximum.',
        timeSec: 4.55
      },
      {
        title: 'Amorcer le cabestan final sur la barre',
        instruction: 'Fais deux demi-clés successives sur la perche horizontale juste à côté du brêlage.',
        timeSec: 6.6
      },
      {
        title: 'Serrer le verrouillage à 90°',
        instruction: 'Serre le cabestan final : les deux perches forment maintenant une structure rigide et solide.',
        timeSec: 8.65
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
        instruction: 'Crée une boucle sur la corde en croisant le brin du bas sur celui du haut.',
        timeSec: 0.4
      },
      {
        title: 'Rabattre la boucle sur le dormant',
        instruction: 'Rabats le haut de la boucle vers le bas par-dessus le dormant (comme un bretzel ouvert).',
        timeSec: 2.5
      },
      {
        title: 'Glisser le bâtonnet (toggle)',
        instruction: 'Passe un petit bâton solide par-dessous le brin central qui traverse la boucle.',
        timeSec: 4.55
      },
      {
        title: 'Tendre la corde',
        instruction: 'Tire sur la corde : elle se bloque fermement autour du bâtonnet. Retire le bâtonnet pour tout libérer.',
        timeSec: 6.6
      }
    ]
  }
];
