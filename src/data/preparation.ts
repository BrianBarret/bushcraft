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
          'Scie pliante (~180–210 g, ex. Bahco Laplander ou Silky Gomboy) : coupe des branches jusqu’à 10 cm en silence, sans effort, sans risque de coupure et sans gaspiller d’énergie.',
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
    id: 'mat-raincover',
    category: 'materiel',
    onlyRain: true,
    weightEteG: 220,
    packZone: 'haut',
    nameEte: 'Sur-sac étanche + sac interne',
    noteEte: 'Option pluie — garde duvet & habits 100 % secs',
    guideTitle: 'Protéger son sac sous la pluie',
    guideSummary: 'Un sur-sac extérieur seul ne suffit jamais : l’eau finit toujours par rentrer le long du dos.',
    guideSections: [
      {
        heading: 'La double protection indispensable',
        points: [
          'Glisse un grand sac poubelle épais (ou un dry-bag étanche) À L’INTÉRIEUR du sac à dos pour isoler duvet et vêtements secs.',
          'Ajoute le sur-sac extérieur (raincover) pour éviter que le tissu du sac ne s’alourdisse en absorbant l’eau.'
        ]
      }
    ],
    guideMistake: 'Ne jamais dormir avec un duvet humide : un sac étanche dédié au duvet est la meilleure assurance confort.'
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
    id: 'mat-bivy',
    category: 'materiel',
    onlySeason: '3s',
    weightEteG: 260,
    packZone: 'fond',
    nameEte: 'Sur-sac Bivy / Couverture survie',
    noteEte: 'Renfort thermique nuit fraîche (3 saisons)',
    guideTitle: 'Bien choisir son bivy / sur-sac',
    guideSummary: 'Par nuit fraîche ou venteuse sous un tarp, un bivy respirant coupe les courants d’air et protège de la rosée.',
    guideSections: [
      {
        heading: 'Pourquoi c’est utile en 3 saisons',
        points: [
          'Ajoute +3 à +5 °C de confort thermique à ton duvet.',
          'Garde au minimum une couverture de survie réutilisable (épaisse) en fond de sac comme coupe-vent ou tapis de secours.'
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
    noteEte: 'Gaz ou bois pliant + cuillère longue',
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
