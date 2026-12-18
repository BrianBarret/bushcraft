import { LexiqueEntry } from '../types';

export const LEXIQUE_ENTRIES: LexiqueEntry[] = [
  {
    id: 'ridgeline',
    term: 'Ridgeline (Ligne de faîte)',
    aliases: ['ridgeline', 'ligne de faîte'],
    category: 'Abri & Cordes',
    definition:
      'Corde principale tendue bien droit entre deux arbres : elle sert de « poutre » horizontale sur laquelle on pose ou suspend le tarp.',
    example: 'On tend la ridgeline avec un Nœud Sibérien sur le 1er arbre et un Nœud de Camionneur sur le 2e.'
  },
  {
    id: 'hauban',
    term: 'Hauban',
    aliases: ['hauban', 'haubans'],
    category: 'Abri & Cordes',
    definition:
      'Cordelette tendue entre un coin du tarp (ou de la tente) et un piquet planté au sol pour garder la toile bien tendue contre le vent et la pluie.',
    example: 'Fixe chaque hauban au piquet avec un nœud de tendeur réglable pour le retendre en 2 secondes.'
  },
  {
    id: 'tarp',
    term: 'Tarp (Bâche technique)',
    aliases: ['tarp'],
    category: 'Abri & Cordes',
    definition:
      'Toile imperméable légère (souvent 3×3 m) équipée de boucles d’attache sur les bords et au centre, permettant des dizaines de montages d’abris.',
    example: 'Un tarp 3×3 m se monte en A-Frame sous la pluie, en Appentis face au feu ou en Pyramide par vent fort.'
  },
  {
    id: 'prusik',
    term: 'Prusik (Anneau coulissant)',
    aliases: ['prusik'],
    category: 'Nœuds',
    definition:
      'Petite boucle de cordelette fine enroulée 3 fois sur la ridgeline : elle coulisse facilement avec les doigts pour centrer le tarp, mais bloque net dès que le vent tire.',
    example: 'Ajoute un petit bâtonnet (toggle) dans l’anneau de Prusik pour accrocher l’œillet du tarp.'
  },
  {
    id: 'ganse',
    term: 'Ganse',
    aliases: ['ganse'],
    category: 'Nœuds',
    definition:
      'Simple pli en U formé en pliant la corde en deux sans la couper. Terminer un nœud avec une ganse permet de le défaire en tirant d’un seul coup (largage rapide).',
    example: 'Le Nœud Sibérien et les demi-clés gansées se défont en 1 seconde même mouillés.'
  },
  {
    id: 'dormant',
    term: 'Dormant / Brin libre',
    aliases: ['dormant', 'brin libre'],
    category: 'Nœuds',
    definition:
      'Le « dormant » est la longue partie fixe et tendue de la corde (qui va vers l’arbre ou la charge) ; le « brin libre » (courant) est le bout court que tu manipules pour faire le nœud.',
    example: 'Sur un nœud de tendeur, le brin libre s’enroule autour du dormant.'
  },
  {
    id: 'frapping',
    term: 'Tours de frappe (Frapping)',
    aliases: ['frapping', 'tours de frappe'],
    category: 'Nœuds',
    definition:
      'Tours de corde très serrés enroulés ENTRE deux perches déjà ligaturées afin de comprimer les brins existants et rendre l’assemblage totalement rigide.',
    example: 'Dans un brêlage carré, les 2 tours de frappe assurent 80 % de la solidité.'
  },
  {
    id: 'widowmaker',
    term: 'Widowmaker (Branche morte)',
    aliases: ['widowmaker', 'widowmakers'],
    category: 'Eau & Sécurité',
    definition:
      'Branche morte cassée restée coincée en hauteur dans les arbres, ou arbre pourri/penché qui risque de tomber la nuit au moindre coup de vent.',
    example: 'Règle n°1 du bivouac en forêt : toujours lever les yeux avant de planter le premier piquet.'
  },
  {
    id: 'feather',
    term: 'Feather stick (Hérisson de bois)',
    aliases: ['feather stick', 'feather sticks', 'hérisson'],
    category: 'Feu',
    definition:
      'Bâton de bois sec fendu puis taillé au couteau en fins copeaux frisés qui restent attachés au bâton : s’enflamme très facilement au firesteel.',
    example: 'Indispensable quand le sol est trempé : fends une branche morte pour accéder au cœur sec.'
  },
  {
    id: 'fatwood',
    term: 'Fatwood (Bois gras)',
    aliases: ['fatwood', 'bois gras'],
    category: 'Feu',
    definition:
      'Bois de pin ou sapin naturellement saturé de résine (trouvé dans les vieilles souches ou départs de branches mortes). S’allume même humide et brûle comme une bougie.',
    example: 'Gratte quelques copeaux de fatwood au dos du couteau pour créer un nid d’amadou infaillible.'
  },
  {
    id: 'firesteel',
    term: 'Firesteel (Pierre à feu)',
    aliases: ['firesteel'],
    category: 'Feu',
    definition:
      'Tige en ferrocérium qui projette une gerbe d’étincelles à ~3 000 °C quand on la gratte avec le dos à 90° d’un couteau. Fonctionne même trempée ou par grand froid.',
    example: 'Tire le firesteel vers toi en gardant le couteau fixe pour ne pas renverser ton nid d’amadou.'
  },
  {
    id: 'dakota',
    term: 'Feu Dakota (Foyer enterré)',
    aliases: ['dakota', 'foyer dakota'],
    category: 'Feu',
    definition:
      'Foyer creusé en deux trous reliés sous terre : un conduit d’air côté vent et une cheminée où brûle le feu. Coupe le vent, consomme peu de bois et reste très discret.',
    example: 'Idéal en milieu ouvert ou venteux où un feu en surface serait soufflé.'
  },
  {
    id: 'rvalue',
    term: 'R-Value (Isolation du sol)',
    aliases: ['r-value', 'rvalue'],
    category: 'Couchage & Camp',
    definition:
      'Indice mesurant la capacité d’un tapis de sol à bloquer le froid venant de la terre. Plus le chiffre est élevé, plus le tapis isole.',
    example: 'Repères simples : R ≥ 2 en été, R ≥ 3,5 en 3 saisons (printemps/automne), R ≥ 5 en hiver.'
  },
  {
    id: 'bivy',
    term: 'Bivy (Sur-sac de bivouac)',
    aliases: ['bivy', 'sur-sac'],
    category: 'Couchage & Camp',
    definition:
      'Housse coupe-vent et déperlante dans laquelle on glisse son sac de couchage pour gagner +3 à +5 °C et bloquer les projections de pluie sous un tarp.',
    example: 'Très utile en milieu ouvert venteux ou par nuit humide.'
  },
  {
    id: 'merinos',
    term: 'Laine Mérinos',
    aliases: ['mérinos', 'merinos'],
    category: 'Couchage & Camp',
    definition:
      'Laine fine naturelle très respirante qui continue d’isoler même légèrement humide et limite les odeurs sur plusieurs jours — contrairement au coton qui refroidit dès qu’il est mouillé.',
    example: 'En bivouac : « le coton tue » → privilégie toujours mérinos ou synthétique technique.'
  },
  {
    id: 'stop',
    term: 'Règle S.T.O.P.',
    aliases: ['s.t.o.p.'],
    category: 'Eau & Sécurité',
    definition:
      'Réflexe d’urgence si tu es perdu ou en difficulté : Stop (arrête-toi), Think (réfléchis), Observe (repères, eau, abri), Plan (décide calmement avant d’agir).',
    example: 'Évite de marcher dans la panique à la tombée de la nuit : pose le camp avant le crépuscule.'
  },
  {
    id: 'filtre-gravitaire',
    term: 'Filtre gravitaire',
    aliases: ['filtre gravitaire', 'gravitaire'],
    category: 'Eau & Sécurité',
    definition:
      'Système composé de deux réservoirs superposés reliés par une cartouche microporeuse (0,1 micron ou céramique) qui purifie l’eau par simple gravité, sans électricité ni pression du réseau.',
    example: 'Idéal à la maison lors d’une coupure d’eau ou d’un avis de non-potabilité prolongé.'
  },
  {
    id: 'radio-dynamo',
    term: 'Radio à dynamo (FM / DAB+)',
    aliases: ['radio à dynamo', 'dynamo'],
    category: 'Eau & Sécurité',
    definition:
      'Récepteur radio autonome doté d’une manivelle (et souvent d’un petit panneau solaire) permettant de recevoir les bulletins officiels quand les réseaux mobiles et Internet sont saturés ou coupés.',
    example: 'Certains modèles disposent d’une sortie USB de secours pour dépanner un téléphone ou une lampe.'
  },
  {
    id: 'point-ralliement',
    term: 'Point de ralliement',
    aliases: ['point de ralliement', 'ralliement'],
    category: 'Eau & Sécurité',
    definition:
      'Lieu précis convenu à l’avance avec ses proches (un proche extérieur au secteur, une place de village, un parking hors zone) où se retrouver si les téléphones ne passent plus.',
    example: 'Toujours définir un point proche du domicile et un second hors commune à 15–30 km.'
  },
  {
    id: 'ration-compacte',
    term: 'Ration compacte / lyophilisée',
    aliases: ['ration compacte', 'lyophilisé', 'lyophilisés'],
    category: 'Eau & Sécurité',
    definition:
      'Alimentation haute densité calorique (barres compactes prêtes à consommer ou sachets déshydratés longue conservation) stable plusieurs années sans réfrigération.',
    example: 'Les barres compactes se mangent même sans feu ni eau chaude lors d’un déplacement rapide.'
  },
  {
    id: 'les-5c',
    term: 'Règle des 5C',
    aliases: ['5c', 'les 5c'],
    category: 'Eau & Sécurité',
    definition:
      'Les 5 objets prioritaires difficiles à fabriquer dans la nature : Coupant (couteau/scie), Combustion (firesteel/briquet), Couvrant (tarp/duvet), Contenant (gourde/quart inox) et Cordage (paracorde).',
    example: 'Avec ces 5 éléments, on répond aux besoins vitaux de température, eau, abri et réparation.'
  },
  {
    id: 'pleine-soie',
    term: 'Pleine soie (Full tang)',
    aliases: ['pleine soie', 'full tang'],
    category: 'Outils & Coupe',
    definition:
      'Construction d’un couteau fixe où l’acier de la lame se prolonge d’un seul tenant sur toute la longueur et la largeur du manche jusqu’au pommeau.',
    example: 'Offre la meilleure rigidité pour le bâtonnage et les travaux exigeants (ex. Mora Garberg).'
  },
  {
    id: 'emouture-scandi',
    term: 'Émouture Scandi (Scandinave)',
    aliases: ['émouture scandi', 'emouture scandi', 'scandi'],
    category: 'Outils & Coupe',
    definition:
      'Profil de lame présentant un seul large biseau plat sans biseau secondaire : il mord franchement dans le bois et s’affûte très facilement en posant le biseau à plat sur la pierre.',
    example: 'Idéale pour tailler des piquets et des feather sticks, mais moins fine en cuisine.'
  },
  {
    id: 'emouture-convexe',
    term: 'Émouture convexe',
    aliases: ['émouture convexe', 'emouture convexe', 'convexe'],
    category: 'Outils & Coupe',
    definition:
      'Profil de lame dont les flancs sont légèrement bombés vers le tranchant : laisse davantage de métal derrière le fil pour une résistance maximale aux chocs.',
    example: 'Parfaite pour le bois dur et le bâtonnage ; s’entretient au cuir d’affûtage (strop).'
  },
  {
    id: 'batonnage',
    term: 'Bâtonnage',
    aliases: ['bâtonnage', 'batonnage', 'bâtonner'],
    category: 'Outils & Coupe',
    definition:
      'Technique consistant à fendre une bûchette en frappant le dos d’un couteau fixe avec un autre morceau de bois (baton) pour atteindre le cœur sec par temps humide.',
    example: 'Utilise un bois mort sec de diamètre modéré et évite de frapper directement sur la pointe.'
  }
];
