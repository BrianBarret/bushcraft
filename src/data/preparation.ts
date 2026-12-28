import { ChecklistCategoryId, PackZone, PrepItemDef, PrepSeason } from '../types';

export interface ChecklistCategoryMeta {
  id: ChecklistCategoryId;
  pageId: 'checklist-materiel' | 'checklist-vetements' | 'checklist-alimentation';
  title: string;
  shortTitle: string;
  emoji: string;
  rainBadge: string;
}

export const CHECKLIST_CATEGORIES: ChecklistCategoryMeta[] = [
  {
    id: 'materiel',
    pageId: 'checklist-materiel',
    title: 'Checklist Matériel',
    shortTitle: 'Matériel',
    emoji: '🎒',
    rainBadge: '🌧️ Pluie'
  },
  {
    id: 'vetements',
    pageId: 'checklist-vetements',
    title: 'Checklist Vêtements',
    shortTitle: 'Vêtements',
    emoji: '🧥',
    rainBadge: '🌧️ Pluie'
  },
  {
    id: 'alimentation',
    pageId: 'checklist-alimentation',
    title: 'Checklist Alimentation',
    shortTitle: 'Alimentation',
    emoji: '🍲',
    rainBadge: '🌧️ Chaud'
  }
];

export const PREP_ITEMS: PrepItemDef[] = [
  /* ===================== 1. CHECKLIST MATÉRIEL (5C EN PREMIER) ===================== */
  {
    id: 'mat-couteau',
    category: 'materiel',
    fiveC: 'Coupant',
    weightEteG: 140,
    weight3sG: 340,
    packZone: 'haut',
    nameEte: 'Couteau fixe (9–11 cm)',
    name3s: 'Couteau fixe + Scie pliante',
    noteEte: 'Dos 90° • scie pliante si feu de camp',
    note3s: 'Couteau (~140 g) + Scie (~200 g) > hachette',
    guideTitle: 'Bien choisir son coupant : Couteau, Scie ou Hachette',
    guideSummary: 'Selon la règle des 5C, le coupant est l’outil n°1. Pour 1 à 2 nuits, un couteau fixe fiable (+ une scie pliante légère) bat largement une hachette lourde.',
    guideSections: [
      {
        heading: '1. Le couteau fixe (indispensable)',
        points: [
          'Lame fixe de 9 à 11 cm, épaisseur 2,5–3,2 mm (plus sûre qu’un pliant pour tailler des piquets ou des feather sticks).',
          'Dos de lame à 90° (arête vive) pour gratter un firesteel sans abîmer le tranchant.',
          'Acier inox (Sandvik 12C27/14C28N) = zéro rouille sous la pluie ; carbone = s’affûte très vite mais demande à être essuyé/huilé.',
          'Références éprouvées : Mora Companion (~120 g) ou Mora Garberg / Kansbol.'
        ]
      },
      {
        heading: '2. Scie pliante vs Hachette',
        points: [
          'Scie pliante (~180–210 g, ex. Bahco Laplander ou Silky Gomboy) : vise une lame d’environ 20 cm pour éviter de t’épuiser. Les modèles à coupe en tirant (type scie japonaise) limitent aussi le risque de plier la lame si elle se coince.',
          'Hachette (~650–900 g) : utile uniquement pour un camp fixe avec gros bois à fendre, mais trop lourde et dangereuse (rebond) si on débute ou on marche loin.'
        ]
      },
      {
        heading: '3. Sécurité sur le terrain',
        points: [
          'Ne taille jamais vers toi ni vers l’intérieur des cuisses (« triangle de la mort »).',
          'Remets toujours le couteau dans son étui dès que tu poses l’outil, même pour 10 secondes.'
        ]
      }
    ],
    guideMistake: 'Emporter une grosse machette ou une hachette de 1 kg pour 1 nuit : lourd dans le sac, encombrant et bien moins précis qu’un duo couteau + scie pliante.'
  },
  {
    id: 'mat-aiguiseur',
    category: 'materiel',
    onlySeason: '3s',
    weightEteG: 0,
    weight3sG: 65,
    packZone: 'haut',
    nameEte: 'Mini aiguiseur de poche',
    name3s: 'Mini aiguiseur de poche',
    noteEte: 'Diamant / céramique (~65 g)',
    note3s: 'Diamant/céramique (~65 g) • 2+ nuits',
    guideTitle: 'Bien choisir son aiguiseur de terrain',
    guideSummary: 'En sortie de 1 à 2 nuits ou dès qu’on travaille beaucoup le bois, quelques passes sur une mini pierre diamant/céramique évitent de forcer avec une lame émoussée (plus dangereux !).',
    guideSections: [
      {
        heading: '1. Quel format emporter ?',
        points: [
          'Pierre plate diamant + céramique (~50–70 g, ex. Fällkniven DC4) : le format le plus fiable, compact et efficace sur tous les aciers, même les plus durs (D2, Elmax).',
          'Aiguiseur de poche multi-surfaces (carbure / céramique / diamant) : pratique en dépannage rapide, mais le carbure enlève beaucoup de métal si on appuie trop fort.',
          'Poste de terrain complet avec cuir strop (~130 g) : confortable si le poids n’est pas critique.'
        ]
      },
      {
        heading: '2. À vérifier avant d’acheter',
        points: [
          'Certains étuis survie (ex. Mora Garberg Survival Kit) intègrent déjà une petite plaque diamantée : inutile de faire doublon.',
          'Sur une lame carbone avec émouture scandi, entretien régulier léger = fil rasoir garanti toute la sortie.'
        ]
      }
    ],
    guideMistake: 'Attendre que la lame ne coupe plus du tout pour l’aiguiser : 4–5 passes douces en fin de journée suffisent et demandent dix fois moins d’effort.'
  },
  {
    id: 'mat-feu',
    category: 'materiel',
    fiveC: 'Combustion',
    weightEteG: 90,
    packZone: 'haut',
    nameEte: 'Kit Feu (Firesteel + Bic)',
    noteEte: 'Toujours 2 sources d’allumage au sec',
    guideTitle: 'Bien choisir son kit feu',
    guideSummary: 'La règle des 5C impose toujours 2 moyens distincts pour produire du feu, conservés au sec.',
    guideSections: [
      {
        heading: 'Le duo incontournable',
        points: [
          '1 firesteel (pierre à feu) de diamètre ≥ 8 mm : fonctionne même trempé et par vent fort.',
          '1 briquet Bic classique tenu dans une poche intérieure au chaud + un petit bout d’amadou (fatwood ou coton vaseliné).'
        ]
      }
    ],
    guideMistake: 'N’emporter qu’un briquet électronique (piezo) qui tombe souvent en panne dès qu’il est humide ou froid.'
  },
  {
    id: 'mat-abri',
    category: 'materiel',
    fiveC: 'Couvrant',
    weightEteG: 750,
    weight3sG: 820,
    packZone: 'milieu',
    nameEte: 'Tarp 3×3 m ou Tente légère',
    noteEte: 'Avec 6 piquets alu/bois',
    noteRain: 'Prévoir 6–8 piquets (montage bas pluie)',
    guideTitle: 'Bien choisir son tarp ou sa tente',
    guideSummary: 'Le couvrant (tarp, tente, duvet) protège du vent, de la pluie et du froid. Le tarp offre légèreté et contact direct ; la tente protège mieux des insectes en milieu ouvert.',
    guideSections: [
      {
        heading: 'Tarp 3×3 m (polyvalent forêt)',
        points: [
          'Choisis un modèle avec 19 points d’attache (bords + ligne centrale) et coutures étanchées.',
          'Se monte entre 2 arbres sur une ridgeline ou avec 1 seul arbre en pyramide.'
        ]
      },
      {
        heading: 'En milieu ouvert / sans arbres',
        points: [
          'Une tente autoportante ou un tarp monté bas sur 2 bâtons de marche (haubans tendus).'
        ]
      }
    ],
    guideMistake: 'Prendre un tarp trop petit (2×2 m) : dès que la pluie tombe de biais, le duvet est trempé.'
  },
  {
    id: 'mat-paracorde',
    category: 'materiel',
    fiveC: 'Cordage',
    weightEteG: 120,
    packZone: 'haut',
    nameEte: 'Paracorde (15–20 m)',
    noteEte: '550 Type III + 2 Prusik',
    guideTitle: 'Bien choisir sa paracorde',
    guideSummary: 'Le cordage (5C) est l’outil le plus polyvalent du camp : montage du tarp, haubans, réparation et suspension.',
    guideSections: [
      {
        heading: 'Quelle corde acheter ?',
        points: [
          'Paracorde 550 Type III (diamètre 4 mm, 7 brins intérieurs utilisables séparément en dépannage).',
          'Couleur vive (orange, jaune ou réfléchissante) pour la repérer au sol la nuit et éviter de trébucher dans les haubans.'
        ]
      },
      {
        heading: 'Kit déjà coupé prêt à l’emploi',
        points: [
          '1 ridgeline (ligne de faîte) de 8 à 10 m pour relier deux arbres.',
          '4 haubans de 2,5 m pour les coins du tarp + 2 petits anneaux de Prusik (cordelette 2–3 mm).'
        ]
      }
    ],
    guideMistake: 'Partir avec une seule bobine de 30 m non coupée : c’est un enfer à démêler à la tombée de la nuit.'
  },
  {
    id: 'mat-duvet',
    category: 'materiel',
    weightEteG: 700,
    weight3sG: 1150,
    packZone: 'fond',
    nameEte: 'Sac de couchage / Duvet (10–15 °C)',
    name3s: 'Sac de couchage / Duvet (0–5 °C)',
    noteEte: 'Température CONFORT • en sac étanche au fond',
    note3s: 'Température CONFORT 0–5 °C • duvet ou synthétique',
    guideTitle: 'Bien choisir son sac de couchage (duvet)',
    guideSummary: 'Le sac de couchage ne crée pas de chaleur : il emprisonne celle de ton corps. Fies-toi toujours à la température CONFORT (norme EN/ISO), jamais à la température extrême.',
    guideSections: [
      {
        heading: '1. Lire la bonne température (EN 13537 / ISO 23537)',
        points: [
          'Température Confort : température à laquelle tu dors au chaud détendu (référence fiable pour tous, surtout si tu es frileux).',
          'Été : Confort 10 à 15 °C (~600–800 g). 3 saisons : Confort 0 à 5 °C (~950–1 300 g).',
          'Ne te fie jamais à la température « Extrême » affichée en gros : c’est un seuil de survie en hypothermie, pas de sommeil.'
        ]
      },
      {
        heading: '2. Duvet naturel vs Synthétique',
        points: [
          'Duvet naturel (oie/canard, pouvoir gonflant ≥ 700 cuin) : ultra-léger, très compact et durable 10+ ans, mais perd son isolation s’il est trempé (dry-bag obligatoire).',
          'Synthétique : moins cher, tolère bien l’humidité et sèche vite, mais plus lourd et plus volumineux dans le sac.'
        ]
      }
    ],
    guideMistake: 'Stocker son sac de couchage comprimé dans sa housse à la maison : cela écrase définitivement le garnissage (stocke-le déplié ou dans un grand sac filet).'
  },
  {
    id: 'mat-matelas',
    category: 'materiel',
    weightEteG: 380,
    weight3sG: 500,
    packZone: 'milieu',
    nameEte: 'Matelas / Tapis isolant (R ≥ 1,5)',
    name3s: 'Matelas / Tapis isolant (R ≥ 3,5)',
    noteEte: 'Coupe le froid du sol • mousse ou gonflable',
    note3s: 'Isolation sol critique (R-value ≥ 3,5)',
    guideTitle: 'Bien choisir son matelas / tapis de sol',
    guideSummary: 'En bivouac, on perd jusqu’à 3× plus de chaleur par contact avec le sol que par l’air ambiant. Même le meilleur duvet du monde écrase son garnissage sous ton dos : c’est le matelas qui t’isole.',
    guideSections: [
      {
        heading: '1. Comprendre la R-value (norme ASTM)',
        points: [
          'R 1,5 à 2,5 : suffisant pour les nuits d’été (> 10 °C).',
          'R 3,5 à 4,5 : indispensable en 3 saisons (printemps/automne, nuits fraîches autour de 0–8 °C).',
          'Astuce cumul : un tapis mousse fin (R ~1,5) glissé sous un matelas gonflable additionne les R-values et protège des épines.'
        ]
      },
      {
        heading: '2. Mousse pliante vs Gonflable',
        points: [
          'Mousse pliante accordéon (~350–420 g) : increvable, zéro risque de crevaison, se déplie en 2 secondes et sert de siège au camp, mais plus encombrante.',
          'Gonflable isolé (~400–550 g) : grand confort (surtout si tu dors sur le côté) et format gourde dans le sac, mais craint les épines et les escarbilles du feu.'
        ]
      }
    ],
    guideMistake: 'Prendre un matelas gonflable premier prix non isolé (R ~1) en automne : l’air intérieur se refroidit et te glace le dos toute la nuit.'
  },
  {
    id: 'mat-drybag',
    category: 'materiel',
    weightEteG: 70,
    packZone: 'fond',
    nameEte: 'Sacs étanches (Dry-bags)',
    noteEte: 'Isole duvet & vêtements de la rosée/condensation',
    guideTitle: 'Protéger ses affaires vitales au sec (Dry-bags)',
    guideSummary: 'Même par beau temps annoncé, la rosée nocturne, l’herbe mouillée ou une averse surprise suffisent à humidifier un duvet : un sac étanche dédié est ton assurance nuit chaude.',
    guideSections: [
      {
        heading: 'La bonne organisation étanche',
        points: [
          '1 sac étanche de 10 à 15 L (fermeture par 3 plis roulés + clip) exclusivement réservé au duvet et à la tenue sèche de nuit.',
          '1 petit sac zip/étanche (2–5 L) pour le kit feu, la batterie externe, le téléphone et les papiers.',
          'Des couleurs différentes (ex. orange feu, bleu couchage) te permettent de tout retrouver en 3 secondes à la frontale.'
        ]
      }
    ],
    guideMistake: 'Se reposer uniquement sur le tissu du sac à dos (aucun sac classique n’est 100 % étanche aux coutures).'
  },
  {
    id: 'mat-raincover',
    category: 'materiel',
    onlyRain: true,
    weightEteG: 140,
    packZone: 'haut',
    nameEte: 'Sur-sac pluie extérieur (raincover)',
    noteEte: 'Option pluie — empêche le sac de se gorger d’eau',
    guideTitle: 'Protéger l’extérieur du sac sous la pluie',
    guideSummary: 'En complément des sacs étanches internes (dry-bags), le sur-sac extérieur évite que le tissu et les mousses du sac à dos n’absorbent 1 kg d’eau sous une pluie continue.',
    guideSections: [
      {
        heading: 'Bien choisir son raincover',
        points: [
          'Choisis la bonne taille (ex. 30–50 L) avec un élastique serré + une sangle de maintien qui passe derrière les bretelles pour ne pas s’envoler au vent.',
          'Une couleur vive (orange/jaune) améliore aussi ta visibilité par brouillard ou en période de chasse.'
        ]
      }
    ],
    guideMistake: 'Compter sur le sur-sac extérieur seul sans dry-bag interne : l’eau finit toujours par ruisseler le long du dos.'
  },
  {
    id: 'mat-rain-tinder',
    category: 'materiel',
    onlyRain: true,
    weightEteG: 110,
    packZone: 'haut',
    nameEte: 'Amadou étanche + allumettes tempête',
    noteEte: 'Option pluie — allumage garanti bois mouillé',
    guideTitle: 'Sécuriser son feu sous la pluie',
    guideSummary: 'Quand tout le bois en forêt est gorgé d’eau, un amadou sec fait la différence entre un feu en 2 minutes et une heure de galère.',
    guideSections: [
      {
        heading: 'Quoi mettre dans la boîte étanche',
        points: [
          'Coton imbibé de vaseline ou copeaux de fatwood (bois gras) dans un petit flacon hermétique.',
          'Allumettes tempête ou briquet Bic au sec + firesteel en secours.'
        ]
      }
    ],
    guideMistake: 'Compter uniquement sur des feuilles mortes ramassées au sol après la pluie.'
  },
  {
    id: 'mat-sac',
    category: 'materiel',
    weightEteG: 1100,
    weight3sG: 1450,
    packZone: 'dos',
    nameEte: 'Sac à dos (30–40 L)',
    name3s: 'Sac à dos (45–55 L)',
    noteEte: 'Portage léger 1 nuit • ~1,1 kg à vide',
    note3s: 'Volume duvet 3 saisons • ~1,45 kg à vide',
    guideTitle: 'Bien choisir son sac à dos',
    guideSummary: 'Le volume doit correspondre à ta saison et le sac doit rester léger à vide (1,0 à 1,6 kg max) avec une vraie ceinture portante.',
    guideSections: [
      {
        heading: 'Quelle capacité choisir ?',
        points: [
          '1 nuit estivale : 30 à 40 L suffisent largement (duvet fin, peu de vêtements).',
          '1–2 nuits 3 saisons : 45 à 55 L pour loger un duvet 0–5 °C, une doudoune, un tapis isolant et la popote.'
        ]
      },
      {
        heading: 'Caractéristiques indispensables & utiles',
        points: [
          'Ceinture ventrale large et rembourrée : reporte 60 à 70 % du poids sur les hanches au lieu des épaules.',
          'Armature dorsale souple + dos ventilé + rappels de charge aux bretelles pour plaquer le poids contre le dos.',
          'Poches latérales extensibles (gourdes à portée de main), sangles de compression pour stabiliser un sac à moitié plein, et porte-bâtons.'
        ]
      },
      {
        heading: 'Poids cible & équilibre',
        points: [
          'Poids du sac À VIDE : vise 1,0 à 1,6 kg (évite les sacs « tactiques » très épais qui pèsent 2,5–3 kg vides !).',
          'Poids total chargé (eau comprise) : vise ≤ 9 kg en été et ≤ 12 kg en 3 saisons (idéalement < 15–20 % de ton poids).'
        ]
      }
    ],
    guideMistake: 'Accrocher son duvet ou sa popote à l’extérieur qui ballottent à chaque pas, ou acheter un sac de 70 L qu’on remplit inutilement.'
  },
  {
    id: 'mat-frontale',
    category: 'materiel',
    weightEteG: 85,
    packZone: 'haut',
    nameEte: 'Lampe frontale (LED rouge)',
    noteEte: 'Mains libres + vision nocturne',
    guideTitle: 'Bien choisir sa lampe frontale',
    guideSummary: 'La nuit au bivouac, on a besoin des deux mains libres (nœuds, cuisine, feu) sans s’éblouir.',
    guideSections: [
      {
        heading: 'Les bons critères',
        points: [
          'Mode lumière rouge direct (préserve ta vision nocturne et attire beaucoup moins les insectes).',
          'Fonction verrouillage (lock) pour éviter qu’elle ne s’allume toute seule dans le sac.'
        ]
      }
    ],
    guideMistake: 'Oublier de vérifier la charge ou de prendre 3 piles de rechange avant de partir.'
  },
  {
    id: 'mat-powerbank',
    category: 'materiel',
    weightEteG: 190,
    packZone: 'haut',
    nameEte: 'Batterie externe + câble court',
    noteEte: '10 000 mAh • garde carte GPS & secours actifs',
    guideTitle: 'Garder son téléphone et sa frontale chargés',
    guideSummary: 'Ton téléphone embarque tes cartes topo hors ligne, cette application et l’appel d’urgence : une batterie 10 000 mAh légère (~190 g) garantit 2 à 3 jours d’autonomie sereine.',
    guideSections: [
      {
        heading: 'Critères & réflexes autonomie',
        points: [
          '10 000 mAh est le meilleur ratio poids/capacité pour 1 à 2 nuits (~2 recharges complètes de smartphone, ~180–210 g).',
          'Range un câble court (20–30 cm) directement attaché à la batterie avec un élastique pour ne jamais l’oublier.',
          'Passe le téléphone en mode Avion dès qu’il n’y a plus de réseau (la recherche d’antenne vide la batterie en quelques heures) et garde la batterie dans ton duvet par nuit froide.'
        ]
      }
    ],
    guideMistake: 'Laisser la batterie au fond du sac à 0 °C toute la nuit : le froid divise temporairement sa capacité par deux.'
  },
  {
    id: 'mat-boussole',
    category: 'materiel',
    weightEteG: 60,
    packZone: 'haut',
    nameEte: 'Boussole + carte papier (secours)',
    noteEte: 'Orientation 100 % autonome si téléphone HS',
    guideTitle: 'Assurer son orientation sans électronique',
    guideSummary: 'Un téléphone qui tombe dans un ruisseau ou dont la batterie lâche ne te laisse plus aucun repère : une boussole plaquette et un extrait de carte papier pèsent 60 g et ne tombent jamais en panne.',
    guideSections: [
      {
        heading: 'Le duo simple et fiable',
        points: [
          'Boussole plaquette transparente avec règle et cadran rotatif (ex. Silva Ranger / Field ou Suunto A-10) : légère, précise et facile à poser sur une carte.',
          'Carte IGN 1:25 000 du secteur (ou impression papier de ta zone dans une pochette zip étanche).'
        ]
      }
    ],
    guideMistake: 'Lire sa boussole juste à côté d’un smartphone, d’un couteau en acier ou d’une montre : le métal dévie l’aiguille de plusieurs dizaines de degrés.'
  },
  {
    id: 'mat-couv-survie',
    category: 'materiel',
    weightEteG: 55,
    packZone: 'haut',
    nameEte: 'Couverture de survie (épaisse)',
    noteEte: '55 g • urgence hypothermie, coupe-vent ou tapis sol',
    guideTitle: 'Bien choisir sa couverture de survie',
    guideSummary: 'Pour 55 g dans le rabat du sac, c’est l’objet de sécurité au meilleur rapport poids/protection en cas de blessure, d’orage ou de coup de froid imprévu — même en été.',
    guideSections: [
      {
        heading: 'Jetable vs Renforcée',
        points: [
          'Évite les films ultra-fins à 1 € qui se déchirent au premier accroc : préfère un modèle renforcé / réutilisable (type SOL Survival Blanket ou couverture épaisse).',
          'Face argentée vers le corps pour réfléchir la chaleur corporelle ; isole toujours le dos du sol froid (sac vide, feuilles, matelas).'
        ]
      }
    ],
    guideMistake: 'Laisser sa couverture de survie tout au fond du sac : en cas de blessure ou de frissons, elle doit être accessible en 5 secondes.'
  },
  {
    id: 'mat-batons',
    category: 'materiel',
    weightEteG: 460,
    packZone: 'porte',
    nameEte: 'Bâtons de marche (mâts tarp si milieu ouvert)',
    noteEte: 'Obligatoire si tarp sans arbres • soulage genoux',
    guideTitle: 'Bien choisir ses bâtons de marche / mâts de tarp',
    guideSummary: 'En milieu ouvert, désertique ou au-dessus de la limite des arbres, tes bâtons deviennent indispensables : ils remplacent les arbres pour tendre ton tarp tout en économisant tes genoux en marche.',
    guideSections: [
      {
        heading: '1. Double usage : marche + montage du tarp',
        points: [
          'En l’absence d’arbres (plateau, montagne, désert), 2 bâtons réglables entre 110 et 130 cm permettent de monter un tarp en A-frame ou en Plow Point stable face au vent.',
          'En randonnée chargée, ils réduisent jusqu’à 20 % l’impact sur les genoux en descente et stabilisent les passages glissants ou ruisseaux.'
        ]
      },
      {
        heading: '2. Critères de fiabilité terrain',
        points: [
          'Privilégie un verrouillage externe à clapets (flick-lock) : réglable avec des gants et fiable sous la pluie/boue (contrairement aux systèmes internes à visser qui glissent).',
          'Aluminium 7075 : très robuste (plie sans casser net) et abordable ; Carbone : plus léger mais plus sensible aux chocs latéraux dans les pierriers.'
        ]
      }
    ],
    guideMistake: 'Partir avec un tarp en zone sans arbres en oubliant de vérifier que ses bâtons montent assez haut (vise au moins 125–130 cm de réglage max).'
  },
  {
    id: 'mat-bivy',
    category: 'materiel',
    onlySeason: '3s',
    weightEteG: 260,
    packZone: 'fond',
    nameEte: 'Sur-sac Bivy respirant',
    noteEte: 'Renfort thermique nuit fraîche (3 saisons)',
    guideTitle: 'Bien choisir son bivy / sur-sac respirant',
    guideSummary: 'Par nuit fraîche ou venteuse sous un tarp, un bivy respirant coupe les courants d’air et protège le duvet de la rosée ou des éclaboussures.',
    guideSections: [
      {
        heading: 'Pourquoi c’est utile en 3 saisons',
        points: [
          'Ajoute +3 à +5 °C de confort thermique à ton duvet et bloque le vent rasant sous un tarp.',
          'Privilégie un tissu respirant sur le dessus (évacue la vapeur corporelle) et imperméable dessous.'
        ]
      }
    ],
    guideMistake: 'Dormir dans un sac plastique non respirant : la condensation intérieure finit par tremper ton duvet.'
  },
  {
    id: 'mat-secours',
    category: 'materiel',
    weightEteG: 90,
    packZone: 'haut',
    nameEte: 'Mini trousse secours (~90 g)',
    noteEte: 'Ampoules, antiseptique, tire-tique, sifflet',
    guideTitle: 'Composer une trousse secours bivouac légère',
    guideSummary: 'En bivouac de 1 à 2 nuits, vise l’essentiel (~90 g) dans une petite pochette zip étanche, sans boîte de pharmacie encombrante.',
    guideSections: [
      {
        heading: 'Les indispensables poids plume',
        points: [
          'Pansements ampoules (Compeed), 2 compresses stériles, 2 dosettes d’antiseptique, paracétamol, tire-tique / pince à épiler.',
          '1 sifflet léger accroché à portée de main (signalement 10× plus loin que la voix).'
        ]
      }
    ],
    guideMistake: 'Prendre des boîtes entières de médicaments : on transporte vite 400 g inutiles.'
  },
  {
    id: 'mat-hygiene',
    category: 'materiel',
    weightEteG: 65,
    packZone: 'haut',
    nameEte: 'Hygiène 1–2 nuits (~65 g)',
    noteEte: 'PQ zip, lingette/gel, brosse dents, inspection tiques',
    guideTitle: 'Hygiène simple et propre en bivouac (1–2 nuits)',
    guideSummary: 'En sortie courte, on reste minimaliste (~65 g) tout en gardant mains propres, hygiène intime et respect total de la nature.',
    guideSections: [
      {
        heading: 'Le mini kit qui suffit',
        points: [
          'Petit rouleau de papier toilette aplati (sans le tube carton) + 1 sac zip hermétique pour ramener les papiers souillés.',
          'Mini flacon gel hydroalcoolique + quelques lingettes biodégradables + brosse à dents voyage (un peu de dentifrice sec ou eau claire).',
          'En été : petit stick solaire / répulsif anti-moustiques/tiques format poche si zone exposée.'
        ]
      },
      {
        heading: 'Règles de terrain (Leave No Trace)',
        points: [
          'Besoins naturels : toujours à plus de 50 m de tout cours d’eau ou sentier, creuse un petit trou de 15 cm (avec un bâton) puis rebouche.',
          'Inspection tiques obligatoire chaque soir au camp (plis des genoux, taille, aisselles, nuque).'
        ]
      }
    ],
    guideMistake: 'Laisser du papier blanc derrière un buisson ou se laver avec du savon directement dans un ruisseau.'
  },

  /* ===================== 2. CHECKLIST VÊTEMENTS ===================== */
  {
    id: 'vet-pluie',
    category: 'vetements',
    onlyRain: true,
    weightEteG: 340,
    packZone: 'haut',
    nameEte: 'Veste imperméable ou Poncho',
    noteEte: 'Option pluie — coutures étanches + capuche',
    guideTitle: 'Bien choisir sa protection pluie',
    guideSummary: 'En bushcraft, rester sec évite l’hypothermie : un poncho couvre aussi le sac et peut même servir d’abri d’appoint.',
    guideSections: [
      {
        heading: 'Veste membrane vs Poncho',
        points: [
          'Veste imper-respirante (≥ 10 000 mm Schmerber) : idéale en marche active ou par vent fort.',
          'Poncho solide à œillets : plus ventilé, couvre le sac à dos, mais attention aux étincelles près du feu.'
        ]
      }
    ],
    guideMistake: 'Confondre « déperlant » (petite bruine 15 min) et vrai « imperméable » (coutures étanchées).'
  },
  {
    id: 'vet-surpantalon',
    category: 'vetements',
    onlyRain: true,
    weightEteG: 180,
    packZone: 'haut',
    nameEte: 'Guêtres ou sur-pantalon pluie',
    noteEte: 'Option pluie — herbes hautes trempées',
    guideTitle: 'Garder les jambes et pieds secs',
    guideSummary: 'Même après la fin de l’averse, les fougères et herbes mouillées trempent un pantalon en 10 minutes et coulent dans les chaussures.',
    guideSections: [
      {
        heading: 'Solutions simples',
        points: [
          'Un pantalon synthétique fin qui sèche très vite sur soi (jamais de jean en coton !).',
          'Des guêtres légères ou un sur-pantalon imperméable si forte pluie annoncée.'
        ]
      }
    ],
    guideMistake: 'Marcher en jean ou pantalon 100 % coton sous la pluie : il pèse 2 kg mouillé et ne sèche jamais au bivouac.'
  },
  {
    id: 'vet-base',
    category: 'vetements',
    weightEteG: 160,
    packZone: 'porte',
    nameEte: 'Sous-vêtement technique (0 coton)',
    noteEte: 'Mérinos ou synthétique respirant',
    guideTitle: 'Bien choisir son textile technique',
    guideSummary: 'En extérieur, la règle d’or est le système des 3 couches et l’interdiction du coton au contact de la peau.',
    guideSections: [
      {
        heading: 'Mérinos vs Synthétique',
        points: [
          'Laine mérinos (150–200 g/m²) : reste chaude même légèrement humide, zéro odeur sur 2–3 jours, résiste mieux aux étincelles de feu.',
          'Synthétique (polyester) : sèche ultra-vite et coûte moins cher, mais craint les escarbilles du feu.'
        ]
      }
    ],
    guideMistake: 'Porter un t-shirt en coton : une fois mouillé par la transpiration, il pompe ta chaleur dès que tu t’arrêtes.'
  },
  {
    id: 'vet-mid',
    category: 'vetements',
    weightEteG: 280,
    weight3sG: 620,
    packZone: 'milieu',
    nameEte: 'Polaire légère (soirée)',
    name3s: 'Polaire chaude + Doudoune camp',
    noteEte: 'Indispensable dès le coucher du soleil',
    note3s: 'Couche thermique statique au bivouac',
    guideTitle: 'Bien choisir sa couche isolante',
    guideSummary: 'Même après une journée chaude, la température chute vite en forêt dès que tu ne marches plus.',
    guideSections: [
      {
        heading: 'Adapter à la saison',
        points: [
          'Été : une polaire légère (100–150 g) suffit pour le soir et le petit matin.',
          '3 saisons : polaire respirante pour marcher + doudoune (synthétique ou duvet) gardée au sec pour le soir au camp.'
        ]
      }
    ],
    guideMistake: 'Porter sa doudoune trop près du feu : une seule étincelle perce immédiatement le tissu nylon.'
  },
  {
    id: 'vet-pantalon',
    category: 'vetements',
    weightEteG: 420,
    packZone: 'porte',
    nameEte: 'Pantalon rando / bushcraft',
    noteEte: 'Tissu solide séchage rapide (polycoton/nylon)',
    guideTitle: 'Bien choisir son pantalon terrain',
    guideSummary: 'Un bon pantalon de terrain protège des ronces, des tiques et supporte de s’agenouiller pour monter le feu.',
    guideSections: [
      {
        heading: 'Quelle matière ?',
        points: [
          'Polycoton (ex. 65 % polyester / 35 % coton) : robuste face aux branches et aux étincelles du feu.',
          'Nylon stretch de randonnée : plus léger et sèche très vite en été.'
        ]
      }
    ],
    guideMistake: 'Partir en short en forêt dense : tiques, orties, ronces et coups de froid le soir.'
  },
  {
    id: 'vet-chaussures',
    category: 'vetements',
    weightEteG: 70,
    packZone: 'fond',
    nameEte: 'Chaussures rando + 2 paires chaussettes',
    noteEte: '1 paire marche + 1 paire sèche pour dormir',
    guideTitle: 'Bien choisir chaussures & chaussettes',
    guideSummary: 'Des pieds secs et sans ampoules sont la base de toute sortie réussie.',
    guideSections: [
      {
        heading: 'Les 2 règles d’or',
        points: [
          'Chaussures déjà « faites » à tes pieds avec une vraie semelle crantée (jamais de chaussures neuves en bivouac).',
          'Garde toujours 1 paire de chaussettes en laine mérinos STRICTEMENT sèche réservée pour le duvet la nuit.'
        ]
      }
    ],
    guideMistake: 'Dormir avec les chaussettes humides de la journée : pieds glacés garantis toute la nuit.'
  },
  {
    id: 'vet-tete',
    category: 'vetements',
    weightEteG: 90,
    weight3sG: 160,
    packZone: 'haut',
    nameEte: 'Casquette / Tour de cou',
    name3s: 'Bonnet + Tour de cou + Gants',
    noteEte: 'Soleil / fraîcheur matinale',
    note3s: 'On perd beaucoup de chaleur par la tête',
    guideTitle: 'Protéger tête et extrémités',
    guideSummary: 'Un simple bonnet et des gants fins multiplient le confort thermique dès que les nuits descendent sous 10 °C.',
    guideSections: [
      {
        heading: 'Astuce bivouac',
        points: [
          'Dormir avec un bonnet léger et un tour de cou (Buff) permet de gagner plusieurs degrés dans le sac de couchage.',
          'Des gants de travail fins en cuir/textile protègent aussi les mains lors de la manipulation du bois et du feu.'
        ]
      }
    ],
    guideMistake: 'Sous-estimer le froid matinal entre 4 h et 7 h, moment le plus froid de la nuit.'
  },
  {
    id: 'vet-nuit',
    category: 'vetements',
    onlySeason: '3s',
    weightEteG: 280,
    packZone: 'fond',
    nameEte: 'Tenue sèche dédiée à la nuit',
    noteEte: 'Collant + haut mérinos gardés au sec',
    guideTitle: 'La tenue sèche de bivouac',
    guideSummary: 'Se changer en vêtements 100 % secs avant d’entrer dans le duvet change radicalement la qualité de ta nuit.',
    guideSections: [
      {
        heading: 'Comment s’organiser',
        points: [
          'Range un haut + bas fin en mérinos et tes chaussettes de nuit dans un sac étanche dédié.',
          'Ne les utilise jamais pour marcher.'
        ]
      }
    ],
    guideMistake: 'S’habiller trop épais dans le duvet : si tu es comprimé ou si tu transpires, tu auras plus froid.'
  },

  /* ===================== 3. CHECKLIST ALIMENTATION ===================== */
  {
    id: 'ali-eau',
    category: 'alimentation',
    fiveC: 'Contenant',
    weightEteG: 2150,
    weight3sG: 2750,
    packZone: 'dos',
    nameEte: 'Gourde / Contenant (2 L mini)',
    name3s: 'Gourde inox 1 L + poche 1,5 L',
    noteEte: 'Inox simple paroi = peut aller sur le feu',
    guideTitle: 'Bien choisir sa gourde de terrain',
    guideSummary: 'Une gourde en inox simple paroi (non isotherme) peut être posée directement dans les braises pour faire bouillir l’eau !',
    guideSections: [
      {
        heading: 'Quel contenant ?',
        points: [
          '1 gourde inox simple paroi (0,75–1 L) : indestructible et compatible feu direct (retire le bouchon avant de chauffer !).',
          '1 gourde souple ou bouteille légère complémentaire pour transporter 2 à 3 L selon l’accès à l’eau.'
        ]
      }
    ],
    guideMistake: 'Mettre une gourde isotherme double paroi sur le feu : la pression entre les parois peut la faire éclater.'
  },
  {
    id: 'ali-filtre',
    category: 'alimentation',
    weightEteG: 80,
    packZone: 'haut',
    nameEte: 'Filtre à eau ou Pastilles',
    noteEte: 'Sawyer / Katadyn + plaquette Micropur secours',
    guideTitle: 'Bien choisir son système de purification',
    guideSummary: 'Boire une eau non traitée en nature peut gâcher une sortie en quelques heures : garde toujours un filtre ou des pastilles.',
    guideSections: [
      {
        heading: 'Combinaison fiable',
        points: [
          'Filtre mécanique 0,1 µm (Sawyer Squeeze / Katadyn BeFree) : rapide et filtre 99,99 % des bactéries/protozoaires.',
          'Plaquette de pastilles (Micropur Forte / Aquatabs) en fond de sac : pèse 5 g, ne gèle pas et traite aussi les virus.'
        ]
      }
    ],
    guideMistake: 'Laisser geler un filtre mécanique humide la nuit (en 3 saisons, garde-le dans ton sac de couchage).'
  },
  {
    id: 'ali-popote',
    category: 'alimentation',
    weightEteG: 260,
    packZone: 'dos',
    nameEte: 'Quart / Popote inox ou titane',
    noteEte: 'Pour chauffer eau, thé ou repas',
    guideTitle: 'Bien choisir sa popote',
    guideSummary: 'Un simple quart de 600–800 ml avec couvercle suffit largement pour 1 à 2 nuits en solo.',
    guideSections: [
      {
        heading: 'Inox vs Titane vs Alu',
        points: [
          'Inox : solide, répartit mieux la chaleur pour cuisiner sur le feu, très abordable.',
          'Titane : ultra-léger, parfait pour faire bouillir de l’eau vite (attention, accroche un peu pour mijoter).',
          'Astuce gain de place : range la petite cartouche de gaz, le mini réchaud, le briquet de secours et 2 sachets de thé directement À L’INTÉRIEUR de la popote.'
        ]
      }
    ],
    guideMistake: 'Prendre un set complet de 4 casseroles lourdes qui prennent la moitié du sac.'
  },
  {
    id: 'ali-rechaud',
    category: 'alimentation',
    weightEteG: 270,
    weight3sG: 320,
    packZone: 'dos',
    nameEte: 'Réchaud compact (si feu interdit)',
    noteEte: 'Gaz ou bois pliant (si feu ouvert interdit)',
    guideTitle: 'Bien choisir son réchaud',
    guideSummary: 'En période sèche ou dans les zones protégées, le feu ouvert est interdit : un mini réchaud te garantit un repas chaud.',
    guideSections: [
      {
        heading: 'Options pratiques',
        points: [
          'Mini réchaud gaz (vissé sur cartouche 100 g) : rapide, propre, utilisable sous l’abside d’un tarp par temps humide.',
          'Réchaud à bois pliant : zéro cartouche à porter, idéal là où le petit feu est autorisé.'
        ]
      }
    ],
    guideMistake: 'Ne pas vérifier la réglementation locale sur les feux avant de partir (risque incendie en été).'
  },
  {
    id: 'ali-couverts',
    category: 'alimentation',
    weightEteG: 35,
    packZone: 'dos',
    nameEte: 'Couverts légers + mini éponge',
    noteEte: 'Cuillère longue (spork) + microfibre séchage rapide',
    guideTitle: 'Bien choisir ses couverts de bivouac',
    guideSummary: 'Une seule cuillère à manche long suffit pour 99 % des repas au bivouac : inutile d’emporter un set couteau/fourchette lourd quand tu as déjà ton couteau de camp.',
    guideSections: [
      {
        heading: 'Les détails qui changent le confort',
        points: [
          'Manche long (~21 cm) : indispensable pour aller au fond d’un sachet lyophilisé ou d’une popote sans te mettre de sauce plein les doigts.',
          'Titane (~15–20 g) : indestructible et va dans la popote bouillante ; Plastique alimentaire (Tritan/nylon) : très abordable et ne raye pas les popotes antiadhésives.',
          'Ajoute une demi-éponge grattante ou un petit carré microfibre + quelques gouttes de savon biodégradable (vaisselle toujours à > 50 m des cours d’eau).'
        ]
      }
    ],
    guideMistake: 'Prendre une petite cuillère pliable trop courte ou fragile qui se plie en remuant une purée épaisse.'
  },
  {
    id: 'ali-repas',
    category: 'alimentation',
    weightEteG: 550,
    weight3sG: 1100,
    packZone: 'dos',
    nameEte: 'Repas 1 soir + petit-déjeuner',
    name3s: 'Repas 2 jours + encas énergétiques',
    noteEte: 'Semoule, pâtes rapides, lyophilisé, noix',
    guideTitle: 'Bien choisir ses repas de bivouac',
    guideSummary: 'Privilégie des aliments riches en calories, légers, qui demandent peu d’eau et peu de temps de cuisson.',
    guideSections: [
      {
        heading: 'Idées simples & légères',
        points: [
          'Soir : semoule/couscous + épices + saucisson ou thon, purée en flocons, nouilles rapides ou sachet lyophilisé.',
          'Journée & matin : flocons d’avoine, fruits secs, amandes/noix, chocolat noir, barres de céréales.'
        ]
      }
    ],
    guideMistake: 'Prendre des boîtes de conserve lourdes en métal qui ajoutent du poids inutile et des déchets encombrants.'
  },
  {
    id: 'ali-chaud',
    category: 'alimentation',
    onlyRain: true,
    weightEteG: 60,
    packZone: 'haut',
    nameEte: 'Boisson chaude réconfort (soupe/thé)',
    noteEte: 'Option pluie — remonte vite le moral & la chaleur',
    guideTitle: 'L’effet réconfort sous la pluie',
    guideSummary: 'Une soupe chaude, une tisane ou un chocolat chaud après avoir monté le camp sous la pluie réchauffe de l’intérieur.',
    guideSections: [
      {
        heading: 'Poids plume, gros effet',
        points: [
          '2 sachets de soupe déshydratée + 2 sachets de thé/café ou cacao + sucre : moins de 60 g dans le sac.'
        ]
      }
    ],
    guideMistake: 'Négliger l’hydratation chaude quand il fait frais et humide (on ressent moins la soif qu’au soleil).'
  },
  {
    id: 'ali-sacpoub',
    category: 'alimentation',
    weightEteG: 25,
    packZone: 'haut',
    nameEte: 'Sac à déchets (Leave No Trace)',
    noteEte: 'On repart avec 100 % de ses déchets',
    guideTitle: 'Principe « Ne laisser aucune trace »',
    guideSummary: 'Un bivouac propre garantit que la nature reste intacte et que le bivouac reste toléré partout.',
    guideSections: [
      {
        heading: 'Bons réflexes',
        points: [
          'Un simple sac zip solide pour ramener emballages, restes et papier.',
          'Utilise uniquement du savon biodégradable (ou juste de l’eau + sable/cendre) loin des cours d’eau (> 50 m).'
        ]
      }
    ],
    guideMistake: 'Brûler ses plastiques ou emballages aluminium dans le feu de camp.'
  }
];

export function getActivePrepItems(
  category: ChecklistCategoryId,
  season: PrepSeason,
  rain: boolean
): PrepItemDef[] {
  return PREP_ITEMS.filter((item) => {
    if (item.category !== category) return false;
    if (item.onlyRain && !rain) return false;
    if (item.onlySeason && item.onlySeason !== season) return false;
    return true;
  });
}

export function getPrepItemDisplay(item: PrepItemDef, season: PrepSeason, rain: boolean) {
  const name = season === '3s' && item.name3s ? item.name3s : item.nameEte;
  let note = season === '3s' && item.note3s ? item.note3s : item.noteEte;
  if (rain && item.noteRain) {
    note = item.noteRain;
  }
  return { name, note };
}

export function getPrepItemWeightG(item: PrepItemDef, season: PrepSeason): number {
  if (season === '3s' && typeof item.weight3sG === 'number') return item.weight3sG;
  return item.weightEteG ?? 0;
}

export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toFixed(2).replace('.', ',').replace(/,00$/, '')} kg`;
  }
  return `${grams} g`;
}

export const PACK_ZONES_META: {
  id: PackZone;
  title: string;
  shortLabel: string;
  rule: string;
}[] = [
  {
    id: 'haut',
    title: 'Haut / Rabat & Poches ceinture',
    shortLabel: 'Haut / Accès',
    rule: 'Accès immédiat en marche : pluie, frontale, secours, couteau, filtre, snacks.'
  },
  {
    id: 'dos',
    title: 'Milieu — Collé contre le dos',
    shortLabel: 'Contre le dos',
    rule: 'Le plus lourd & dense (eau, popote, réchaud, nourriture) proche de la colonne vertébrale.'
  },
  {
    id: 'milieu',
    title: 'Milieu — Avant / Extérieur',
    shortLabel: 'Milieu / Avant',
    rule: 'Poids moyen : tarp/tente (facile à sortir sous averse), tapis, polaire de soirée.'
  },
  {
    id: 'fond',
    title: 'Fond du sac (en sac étanche)',
    shortLabel: 'Fond du sac',
    rule: 'Léger & volumineux dont on n’a besoin qu’au bivouac : duvet, bivy, chaussettes/tenue nuit.'
  },
  {
    id: 'porte',
    title: 'Porté sur soi (hors poids du sac)',
    shortLabel: 'Porté sur soi',
    rule: 'Ne pèse pas sur les épaules : pantalon, t-shirt mérinos, chaussures.'
  }
];

export function computePackSummary(
  season: PrepSeason,
  rain: boolean,
  checkedIds: Record<string, boolean>
) {
  const activeItems = PREP_ITEMS.filter((item) => {
    if (item.onlyRain && !rain) return false;
    if (item.onlySeason && item.onlySeason !== season) return false;
    return true;
  });

  let carriedCheckedG = 0;
  let carriedTotalG = 0;
  let wornCheckedG = 0;

  const byZone: Record<PackZone, PrepItemDef[]> = {
    haut: [],
    dos: [],
    milieu: [],
    fond: [],
    porte: []
  };

  activeItems.forEach((item) => {
    const zone: PackZone = item.packZone ?? 'milieu';
    byZone[zone].push(item);
    const w = getPrepItemWeightG(item, season);
    const isChecked = Boolean(checkedIds[item.id]);
    if (zone === 'porte') {
      if (isChecked) wornCheckedG += w;
    } else {
      carriedTotalG += w;
      if (isChecked) carriedCheckedG += w;
    }
  });

  return {
    activeItems,
    carriedCheckedG,
    carriedTotalG,
    wornCheckedG,
    targetMaxG: season === '3s' ? 12000 : 9500,
    byZone
  };
}
