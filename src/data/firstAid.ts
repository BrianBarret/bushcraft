export type FirstAidLevel = 'critical' | 'high' | 'moderate';

export interface FirstAidCase {
  id: string;
  emoji: string;
  title: string;
  context: string;
  urgency: 'Urgence vitale' | 'Urgence haute' | 'Soin terrain';
  level: FirstAidLevel;
  steps: string[];
  avoid: string;
  call112?: string;
}

export const FIRST_AID_CASES: FirstAidCase[] = [
  {
    id: 'hemorragie',
    emoji: '🩸',
    title: 'Coupure profonde / Hémorragie',
    context: 'Couteau, hachette, scie, plaie qui saigne fort',
    urgency: 'Urgence vitale',
    level: 'critical',
    steps: [
      'Comprime immédiatement la plaie avec une compresse ou un tissu propre (pression ferme continue 5 à 10 min).',
      'Allonge la victime et surélève le membre blessé au-dessus du cœur si possible.',
      'Si le sang imbibe le tissu : ne retire PAS la 1re compresse, ajoute-en d’autres par-dessus et bande serré.',
      'Une fois le saignement maîtrisé : rince à l’eau potable, désinfecte et rapproche les berges (Steri-Strips).'
    ],
    avoid: 'Ne pose un garrot qu’en dernier recours absolu (saignement incontrôlable malgré pression directe) en notant l’heure exacte.',
    call112: 'Appelle le 112 si le saignement ne cède pas, jaillit par saccades ou si la plaie est profonde / béante.'
  },
  {
    id: 'hypothermie',
    emoji: '🥶',
    title: 'Hypothermie',
    context: 'Frissons intenses, maladresse, confusion, somnolence',
    urgency: 'Urgence vitale',
    level: 'critical',
    steps: [
      'Mets immédiatement à l’abri du vent et de la pluie, et isole du sol (matelas, sac, branches).',
      'Retire les vêtements mouillés et habille avec des couches sèches + bonnet + sac de couchage + couverture de survie.',
      'Réchauffe progressivement le tronc : bouillotte tiède (gourde d’eau chaude entourée d’un tissu) sous les aisselles / à l’aine.',
      'Si la personne est parfaitement consciente : donne une boisson chaude et sucrée par petites gorgées.'
    ],
    avoid: 'Ne JAMAIS frictionner vigoureusement, ne pas exposer trop près d’un feu vif, ne JAMAIS donner d’alcool.',
    call112: 'Appelle le 112 dès qu’il y a confusion, arrêt des frissons, parole lente ou somnolence.'
  },
  {
    id: 'chaleur',
    emoji: '☀️',
    title: 'Coup de chaleur / Déshydratation',
    context: 'Maux de tête, nausées, peau brûlante, vertiges',
    urgency: 'Urgence vitale',
    level: 'critical',
    steps: [
      'Arrête immédiatement tout effort et installe la personne à l’ombre dans un endroit ventilé.',
      'Desserre les vêtements et refroidis activement : linge mouillé frais sur la nuque, le front, les aisselles et l’aine + ventilation.',
      'Fais boire de l’eau fraîche (non glacée) par petites gorgées régulières, idéalement légèrement salée/sucrée.'
    ],
    avoid: 'Ne fais JAMAIS boire une personne confuse ou somnolente ; ne plonge pas brutalement dans l’eau glacée.',
    call112: 'Appelle le 112 si fièvre > 39 °C, confusion, vomissements répétés ou perte de connaissance.'
  },
  {
    id: 'allergie',
    emoji: '🐝',
    title: 'Choc allergique grave',
    context: 'Gonflement gorge/visage, gêne respiratoire, urticaire',
    urgency: 'Urgence vitale',
    level: 'critical',
    steps: [
      'Appelle immédiatement le 112 / 114 : l’aggravation peut être très rapide.',
      'Si la victime possède un stylo auto-injecteur d’adrénaline (EpiPen / Jext) : injecte sur la face externe de la cuisse (même à travers un pantalon fin).',
      'Installe en position demi-assise si gêne respiratoire, ou allongée jambes surélevées en cas de malaise/vertige.',
      'Surveille en continu la respiration jusqu’à l’arrivée des secours.'
    ],
    avoid: 'Ne laisse pas la victime marcher ni repartir seule, même si les symptômes semblent se calmer temporairement.',
    call112: 'Urgence vitale immédiate : 112 sans attendre.'
  },
  {
    id: 'etouffement',
    emoji: '🫁',
    title: 'Étouffement (obstruction totale)',
    context: 'Aucun son ne sort, ne peut plus tousser ni respirer',
    urgency: 'Urgence vitale',
    level: 'critical',
    steps: [
      'Penche la victime en avant et donne jusqu’à 5 claques vigoureuses entre les omoplates avec le talon de la main.',
      'Si l’objet ne sort pas : passe derrière elle et réalise jusqu’à 5 compressions abdominales (Heimlich), poing au-dessus du nombril vers l’arrière et le haut.',
      'Alterne 5 claques dans le dos et 5 compressions abdominales jusqu’à expulsion.',
      'Si la victime perd connaissance : allonge-la au sol, appelle le 112 et débute le massage cardiaque (30 compressions).'
    ],
    avoid: 'Si la personne tousse ou parle encore (obstruction partielle), ne tape PAS dans le dos : encourage-la simplement à tousser.',
    call112: 'Appelle le 112 après des compressions abdominales (même si désobstruée) ou si perte de connaissance.'
  },
  {
    id: 'pls',
    emoji: '🆘',
    title: 'Malaise / Inconscience (PLS)',
    context: 'Personne au sol, ne répond pas mais respire',
    urgency: 'Urgence vitale',
    level: 'critical',
    steps: [
      'Vérifie la conscience (parle fort, serre la main) puis vérifie la respiration sur 10 s (ventre/poitrine qui se soulèvent).',
      'Si elle respire : bascule doucement la tête en arrière pour libérer les voies aériennes et place-la en Position Latérale de Sécurité (PLS) sur le côté.',
      'Couvre-la (couverture de survie) pour éviter le refroidissement au sol et surveille sa respiration chaque minute.',
      'Si elle NE respire PAS : appelle le 112 en haut-parleur et commence immédiatement le massage cardiaque (100–120 compressions/min au centre du thorax).'
    ],
    avoid: 'Ne donne JAMAIS à boire ou à manger à une personne inconsciente ou confuse ; ne la laisse pas sur le dos.',
    call112: 'Appelle immédiatement le 112 / 114 avec tes coordonnées GPS.'
  },
  {
    id: 'vipere',
    emoji: '🐍',
    title: 'Morsure de vipère',
    context: '2 petits points espacés, douleur vive, gonflement',
    urgency: 'Urgence haute',
    level: 'high',
    steps: [
      'Rassure la victime et mets-la au repos complet (l’agitation accélère la diffusion du venin).',
      'Retire immédiatement bagues, montre, bracelet ou lacets serrés avant que le membre ne gonfle.',
      'Nettoie doucement la plaie à l’eau claire + antiseptique sans alcool et immobilise le membre au repos (écharpe/attelle souple).',
      'Préviens les secours (112) ou organise une évacuation calme sans marche rapide.'
    ],
    avoid: 'Ne JAMAIS poser de garrot, ne JAMAIS inciser, ne JAMAIS aspirer le venin à la bouche ni utiliser d’Aspivenin.',
    call112: 'Appelle le 112 / centre antipoison dès apparition d’un œdème, nausées, malaise ou morsure chez un enfant.'
  },
  {
    id: 'brulure',
    emoji: '🔥',
    title: 'Brûlure (feu, eau bouillante, popote)',
    context: 'Rougeur vive, cloque, peau à vif',
    urgency: 'Urgence haute',
    level: 'high',
    steps: [
      'Refroidis immédiatement à l’eau tempérée/fraîche (15–20 °C) en filet doux pendant 15 à 20 minutes (règle des 3×15).',
      'Retire les bijoux et vêtements autour de la brûlure, SAUF ceux qui collent à la peau.',
      'Protège ensuite sans serrer avec une compresse stérile humide ou un film/tissu propre non pelucheux.'
    ],
    avoid: 'Ne JAMAIS percer les cloques, ne pas mettre de beurre, d’huile, de dentifrice ni de glace directe.',
    call112: 'Appelle le 112 si la brûlure dépasse la paume de la main, touche le visage, les mains, les articulations ou est profonde.'
  },
  {
    id: 'entorse',
    emoji: '🦶',
    title: 'Entorse / Suspicion de fracture',
    context: 'Torsion cheville/poignet, craquement, douleur à l’appui',
    urgency: 'Urgence haute',
    level: 'high',
    steps: [
      'Arrête la marche et immobilise l’articulation ou le membre dans la position la moins douloureuse.',
      'Pour une cheville suspectée d’entorse : garde la chaussure lacée si tu dois te déplacer sur une courte distance (évite le gonflement massif), sinon délace et applique du froid (linge humide frais / ruisseau) 15 min.',
      'Surélève le membre au repos ; en cas de suspicion de fracture, fabrique une attelle rembourrée (bâtons + vêtement + cordelette/foulard) bloquant les articulations au-dessus et en dessous.'
    ],
    avoid: 'Ne tente JAMAIS de remettre un os ou une articulation en place ; ne masse pas une entorse fraîche.',
    call112: 'Appelle le 112 si déformation visible, fracture ouverte, engourdissement ou impossibilité totale de regagner un accès.'
  },
  {
    id: 'trauma-cranien',
    emoji: '🤕',
    title: 'Traumatisme crânien / Chute',
    context: 'Choc à la tête, bosse, vertiges ou perte de mémoire',
    urgency: 'Urgence haute',
    level: 'high',
    steps: [
      'Maintiens la personne au calme et au repos absolu (évite de bouger la nuque si la chute était violente).',
      'Applique du froid enveloppé sur la bosse pendant 15 minutes et surveille l’état de conscience pendant plusieurs heures.',
      'Pose des questions simples (nom, lieu, date) pour vérifier l’absence de confusion.'
    ],
    avoid: 'Ne laisse pas repartir ou dormir seule une personne qui a perdu connaissance même 2 secondes après le choc.',
    call112: 'Appelle le 112 si perte de connaissance même brève, vomissements, maux de tête croissants, somnolence ou pupilles inégales.'
  },
  {
    id: 'intoxication',
    emoji: '⚠️',
    title: 'Intoxication (eau, plante, fumée / CO)',
    context: 'Crampes, vomissements, maux de tête sous abri fermé',
    urgency: 'Urgence haute',
    level: 'high',
    steps: [
      'En cas de fumée / réchaud sous abri (monoxyde de carbone) : sors immédiatement au grand air.',
      'En cas d’ingestion (plante, champignon, eau souillée) : conserve un échantillon ou une photo de la plante/baie pour les médecins.',
      'Réhydrate par toutes petites gorgées d’eau potable après vomissements (sels de réhydratation ou eau + pincée de sel + sucre).'
    ],
    avoid: 'Ne fais JAMAIS vomir volontairement et ne donne pas de lait (faux remède).',
    call112: 'Appelle le 112 ou le Centre Antipoison en cas de plante/champignon inconnu, troubles visuels ou déshydratation sévère.'
  },
  {
    id: 'stop-perdu',
    emoji: '🧭',
    title: 'Perdu / Désorienté — Règle S.T.O.P.',
    context: 'Plus de sentier, brouillard, nuit qui tombe',
    urgency: 'Urgence haute',
    level: 'high',
    steps: [
      'S — Stop : arrête-toi net, assieds-toi 2 minutes. Ne marche jamais dans la panique.',
      'T — Think : respire, vérifie l’heure avant la nuit, ton eau, ta batterie et la météo.',
      'O — Observe : ouvre la carte topo hors ligne, repère ton dernier point sûr, un cours d’eau ou une ligne de crête.',
      'P — Plan : décide calmement — soit rebrousser chemin vers un repère connu, soit monter un bivouac sûr AVANT la nuit.'
    ],
    avoid: 'Ne continue pas à errer de nuit dans un terrain accidenté : c’est la 1re cause d’accident grave en forêt/montagne.',
    call112: 'Si blessé ou réellement bloqué, appelle le 112 ou envoie un SMS au 114 avec ta position GPS.'
  },
  {
    id: 'tique',
    emoji: '🪲',
    title: 'Morsure de tique',
    context: 'Tique accrochée à la peau (risque maladie de Lyme)',
    urgency: 'Soin terrain',
    level: 'moderate',
    steps: [
      'Retire-la le plus tôt possible avec un tire-tique : glisse le crochet au ras de la peau et tourne doucement sans tirer d’un coup sec.',
      'Désinfecte bien la zone après retrait et lave-toi les mains.',
      'Note la date et la zone sur la peau, puis surveille pendant 30 jours (apparition d’une plaque rouge en anneau qui s’étend → médecin).'
    ],
    avoid: 'Ne mets JAMAIS d’éther, d’huile, de beurre ni d’alcool avant le retrait (cela fait régurgiter la bactérie dans le sang).'
  },
  {
    id: 'piqure',
    emoji: '🦟',
    title: 'Piqûre d’insecte / Ortie',
    context: 'Guêpe, abeille, frelon, moustique, réaction locale simple',
    urgency: 'Soin terrain',
    level: 'moderate',
    steps: [
      'Si c’est une abeille : retire le dard en raclant doucement avec un ongle ou une carte (sans pincer la poche à venin).',
      'Nettoie à l’eau claire + antiseptique et applique du froid 10 à 15 min pour limiter douleur et gonflement.',
      'Pour les orties : rince à l’eau fraîche sans frotter ; une feuille de plantain écrasée peut apaiser sur le terrain.'
    ],
    avoid: 'Ne gratte pas la piqûre (risque de surinfection). Surveille tout signe de gonflement du visage ou de gêne respiratoire.',
    call112: 'Appelle le 112 si piqûre dans la bouche/gorge, piqûres multiples ou signe de réaction allergique.'
  },
  {
    id: 'ampoule-echarde',
    emoji: '🩹',
    title: 'Ampoule, écharde & petite plaie',
    context: 'Échauffement pied, épine, égratignure de marche',
    urgency: 'Soin terrain',
    level: 'moderate',
    steps: [
      'Échauffement / ampoule fermée : stoppe dès la sensation de frottement, sèche le pied et pose un pansement hydrocolloïde (type Compeed) ou du strapping.',
      'Ampoule déjà percée : ne retire PAS la peau morte (elle protège), désinfecte doucement et couvre d’une compresse + sparadrap.',
      'Écharde / épine : nettoie, retire dans le sens d’entrée avec une pince désinfectée, puis rince à l’antiseptique.'
    ],
    avoid: 'Ne crève pas une ampoule propre si tu peux la protéger ; ne laisse pas une plaie sale macérer dans des chaussettes humides.'
  }
];
