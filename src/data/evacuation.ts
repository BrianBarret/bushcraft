import { EvacCategoryId, EvacDuration, EvacItemDef, EvacMode, MaisonHorizon } from '../types';

export interface EvacCategoryMeta {
  id: EvacCategoryId;
  mode: EvacMode;
  pageId:
    | 'checklist-evac-eau'
    | 'checklist-evac-abri'
    | 'checklist-evac-sante'
    | 'checklist-maison-stock'
    | 'checklist-maison-energie'
    | 'checklist-maison-sante';
  title: string;
  shortTitle: string;
}

export const EVAC_CATEGORIES: EvacCategoryMeta[] = [
  /* Mode 1 : Sac d'évacuation (24 h / 48 h) */
  {
    id: 'evac-eau',
    mode: 'sac',
    pageId: 'checklist-evac-eau',
    title: 'Eau & Rations',
    shortTitle: 'Eau & Rations'
  },
  {
    id: 'evac-abri',
    mode: 'sac',
    pageId: 'checklist-evac-abri',
    title: 'Abri, Chaleur & Outils',
    shortTitle: 'Abri & Outils'
  },
  {
    id: 'evac-sante',
    mode: 'sac',
    pageId: 'checklist-evac-sante',
    title: 'Papiers, Santé & Liens',
    shortTitle: 'Papiers & Santé'
  },
  /* Mode 2 : Réserves maison (autonomie à domicile 7 j / 15 j) */
  {
    id: 'maison-stock',
    mode: 'maison',
    pageId: 'checklist-maison-stock',
    title: 'Stock Eau & Nourriture',
    shortTitle: 'Eau & Stock'
  },
  {
    id: 'maison-energie',
    mode: 'maison',
    pageId: 'checklist-maison-energie',
    title: 'Énergie, Lumière & Chaleur',
    shortTitle: 'Énergie & Chaleur'
  },
  {
    id: 'maison-sante',
    mode: 'maison',
    pageId: 'checklist-maison-sante',
    title: 'Pharmacie, Hygiène & Autonomie',
    shortTitle: 'Santé & Autonomie'
  }
];

function peopleLabel(people: number): string {
  return people === 1 ? '1 personne' : `${people} personnes`;
}

export function getEvacCategorySubtitle(
  catId: EvacCategoryId,
  duration: EvacDuration,
  horizon: MaisonHorizon,
  people: number
): string {
  const daysSac = duration === '48h' ? 2 : 1;
  const daysMaison = horizon === '15j' ? 15 : 7;

  switch (catId) {
    case 'evac-eau': {
      const liters = 2 * daysSac * people;
      return `${liters} L d’eau, filtre + ${daysSac * 2 * people} rations (${peopleLabel(people)})`;
    }
    case 'evac-abri':
      return `Ponchos ×${people}, couvertures survie ×${people}, lampe, briquet, couteau`;
    case 'evac-sante':
      return `Copies papiers, espèces, trousse secours, radio dynamo${people > 1 ? `, points ralliement` : ''}`;
    case 'maison-stock': {
      const liters = 3 * daysMaison * people;
      return `Réserve ${liters} L d’eau, conserves & secs sans cuisson (${daysMaison} j • ${peopleLabel(people)})`;
    }
    case 'maison-energie':
      return `Radio dynamo, frontales, batteries, réchaud & cartouches (${daysMaison} j)`;
    case 'maison-sante':
      return `Traitements, trousse complète, hygiène sans eau, plans de secours`;
  }
}

export function getActiveEvacItems(
  category: EvacCategoryId,
  duration: EvacDuration,
  horizon: MaisonHorizon,
  people: number
): EvacItemDef[] {
  const daysSac = duration === '48h' ? 2 : 1;
  const daysMaison = horizon === '15j' ? 15 : 7;
  const sacLiters = 2 * daysSac * people;
  const maisonLiters = 3 * daysMaison * people;
  const packsEauMaison = Math.ceil(maisonLiters / 9);
  const rationsSac = daysSac * 3 * people;
  const repasMaison = daysMaison * 2 * people;
  const pLabel = peopleLabel(people);

  switch (category) {
    /* =====================================================================
       SAC D'ÉVACUATION — 1. EAU & RATIONS
       ===================================================================== */
    case 'evac-eau': {
      const items: EvacItemDef[] = [
        {
          id: 'ev-sac-dos',
          category,
          name: people > 1 ? `Sac principal 45–55 L (+ petits sacs)` : `Sac d’évacuation prêt (35–45 L)`,
          note: `≤ 12 kg/adulte • pochettes zip par thème • vérif 2×/an`,
          guideTitle: 'Organiser et entretenir son sac de départ rapide',
          guideSummary:
            'Un sac d’évacuation doit rester léger, rangé en pochettes zip par thème et contrôlé deux fois par an pour pouvoir l’attraper en 30 secondes.',
          guideSections: [
            {
              heading: 'Poids, rangement et contrôle semestriel',
              points: [
                'Plafond réaliste : 12 kg max par adulte (10 kg idéal) pour marcher plusieurs kilomètres sans s’épuiser.',
                'Regroupe par pochettes zip étanches (Papiers, Électronique, Feu, Hygiène, Popote) : on trouve tout dans le noir.',
                'Contrôle 2×/an (changement d’heure) : dates de péremption eau/rations/médicaments, charge des batteries et taille des vêtements si enfants.'
              ]
            }
          ],
          guideMistake: 'Entasser tout le foyer dans un sac de 80 L impossible à porter sur plus de 500 mètres.'
        },
        {
          id: 'ev-eau-portee',
          category,
          name: `Eau potable : ${sacLiters} L (${2 * daysSac} L × ${people} pers.)`,
          note: `Bouteilles fermées ou gourdes inox • rotation tous les 6 mois`,
          badge: `${sacLiters} L`,
          guideTitle: 'Calculer l’eau du sac de départ',
          guideSummary: `Base terrain : compte au minimum 2 litres par personne et par tranche de 24 h (${sacLiters} L ici).`,
          guideSections: [
            {
              heading: 'Format pratique',
              points: [
                'Privilégie plusieurs petites bouteilles (50 cl / 1 L) ou une gourde inox à large goulot pour répartir le poids.',
                'Renouvelle les bouteilles plastiques stockées tous les 6 à 12 mois pour éviter le goût de plastique.'
              ]
            }
          ],
          guideMistake: 'Partir avec une poche souple vide en pensant trouver un robinet en route.'
        },
        {
          id: 'ev-eau-filtre',
          category,
          name: `Filtre de poche + pastilles (${4 * daysSac * people} L)`,
          note: `Pour recharger l’eau potable si la sortie se prolonge`,
          guideTitle: 'Traiter l’eau en déplacement',
          guideSummary: 'En cas d’attente ou de déviation, pouvoir potabiliser 10 L supplémentaires en quelques grammes te donne une grande marge.',
          guideSections: [
            {
              heading: 'Double sécurité',
              points: [
                'Un micro-filtre (type Sawyer / Katadyn BeFree) retire boues et bactéries instantanément.',
                'Ajoute une plaquette de pastilles (Micropur Forte) : quasi aucun poids et efficace contre les virus.'
              ]
            }
          ],
          guideMistake: 'Laisser un filtre à membrane geler l’hiver : cela fissure les fibres sans que cela se voie.'
        },
        {
          id: 'ev-rations-froides',
          category,
          name: `Rations sans cuisson (${rationsSac} portions)`,
          note: `Barres céréales, oléagineux, ration compacte, compotes`,
          badge: `×${rationsSac}`,
          guideTitle: 'Choisir une ration compacte prête à manger',
          guideSummary: 'Dans un sac de départ rapide, on n’a pas toujours la possibilité d’allumer un réchaud : tout doit pouvoir se manger froid.',
          guideSections: [
            {
              heading: 'Aliments à haute densité',
              points: [
                'Mélange noix / amandes / raisins secs, barres énergétiques, purées en gourde (très utiles avec des enfants), beurre de cacahuète.',
                'Une ration compacte longue durée (type NRG-5) fournit 2 300 kcal dans un paquet de 500 g valable 10+ ans.'
              ]
            }
          ],
          guideMistake: 'Mettre uniquement des pâtes crues ou du riz qui imposent de l’eau en plus et une cuisson longue.'
        },
        {
          id: 'ev-quart-inox',
          category,
          name: `Quart inox + cuillère + réchaud compact`,
          note: `Permet de bouillir de l’eau ou réchauffer une soupe`,
          guideTitle: 'Popote minimale d’évacuation',
          guideSummary: 'Un simple quart inox de 500–750 ml emboîté sur la gourde prend zéro place et permet de faire chauffer une boisson réconfortante.',
          guideSections: [
            {
              heading: 'L’essentiel',
              points: [
                'Quart inox simple paroi (peut aller sur braises ou petit réchaud à alcool/tablettes) + cuillère longue.',
                'Garde 3–4 sachets de thé, café soluble, bouillon cube et sucre pour le moral et les sels minéraux.'
              ]
            }
          ],
          guideMistake: 'Emporter un gobelet à double paroi isolante et le poser sur la flamme (risque d’explosion ou soudure qui lâche).'
        },
        {
          id: 'ev-electrolytes',
          category,
          name: `Sachets électrolytes / sucre rapide (×${2 * people})`,
          note: `Réhydratation efficace & coup de barre pendant la marche`,
          guideTitle: 'Gérer l’énergie et l’hydratation sous stress',
          guideSummary: 'Le stress et la marche rapide consomment vite les réserves de glucose et de minéraux.',
          guideSections: [
            {
              heading: 'Quoi glisser dans la poche haute',
              points: [
                'Pastilles d’électrolytes ou sachets de réhydratation orale (ORS) + quelques pâtes de fruits.',
                'Indispensable si une personne souffre de troubles digestifs en déplacement.'
              ]
            }
          ],
          guideMistake: 'Attendre d’avoir la bouche sèche ou des vertiges pour boire et manger un morceau.'
        }
      ];

      if (duration === '48h') {
        items.push({
          id: 'ev-48h-repas',
          category,
          name: `Plats lyophilisés ou bocaux légers (×${2 * people})`,
          note: `Spécial 48 h — 1 vrai repas chaud par personne et par soir`,
          badge: '48 h',
          guideTitle: 'Prévoir la deuxième soirée (48 h)',
          guideSummary: 'Au-delà de 24 h, manger uniquement des barres sucrées coupe l’appétit et baisse le moral : un repas chaud change tout.',
          guideSections: [
            {
              heading: 'Options légères',
              points: [
                'Sachets lyophilisés (verser 300 ml d’eau bouillante directement dans le sachet) ou semoule couscous + thon en sachet souple.',
                'Prends un petit réchaud Esbit (tablettes sèches) ou mini-réchaud gaz pour chauffer sans fumée.'
              ]
            }
          ],
          guideMistake: 'Oublier le briquet ou les tablettes de combustible pour chauffer l’eau.'
        });
      }

      if (people > 1) {
        items.push({
          id: 'ev-famille-gourde',
          category,
          name: `Gourdes souples / étiquettes par personne (×${people})`,
          note: `Chacun identifie son eau & sa ration sans mélange`,
          badge: `×${people}`,
          guideTitle: 'Gérer l’eau et les rations à plusieurs',
          guideSummary: 'En groupe ou en famille, une ration individuelle évite les oublis et les disputes sur les quantités restantes.',
          guideSections: [
            {
              heading: 'Organisation simple',
              points: [
                'Prépare un sachet zip nominatif par personne avec ses en-cas de la journée.',
                'Garde 20 % des rations de côté dans le sac d’un adulte comme réserve commune.'
              ]
            }
          ],
          guideMistake: 'Compter uniquement sur la grosse bouteille collective si le groupe doit se séparer temporairement.'
        });
      }

      return items;
    }

    /* =====================================================================
       SAC D'ÉVACUATION — 2. ABRI, CHALEUR & OUTILS
       ===================================================================== */
    case 'evac-abri': {
      const items: EvacItemDef[] = [
        {
          id: 'ev-couv-survie',
          category,
          name: `Couvertures de survie épaisses (×${people})`,
          note: `Ou sac de survie bivy — coupe vent & garde 90 % chaleur`,
          badge: `×${people}`,
          guideTitle: 'Choisir une couverture ou un sac de survie',
          guideSummary: 'Une couverture de survie fine se déchire au premier courant d’air ; une version renforcée (ou sac bivy aluminium) résiste toute une nuit.',
          guideSections: [
            {
              heading: 'Bien l’utiliser',
              points: [
                'Face argentée vers le corps pour conserver la chaleur ; toujours isoler d’abord du sol froid avec un sac vide ou du carton.',
                'Un sac bivy (type SOL Emergency Bivvy) évite qu’elle ne s’envole la nuit.'
              ]
            }
          ],
          guideMistake: 'Enrouler la couverture sans isoler le dos du sol en béton ou de la terre humide.'
        },
        {
          id: 'ev-poncho',
          category,
          name: `Ponchos pluie solides (×${people})`,
          note: `Protège marcheur + sac à dos • sert de tarp d’urgence`,
          badge: `×${people}`,
          guideTitle: 'Le poncho multi-usage en évacuation',
          guideSummary: 'Un poncho en nylon épais à œillets couvre toi et ton sac à dos d’un bloc, et peut se tendre en abri rapide.',
          guideSections: [
            {
              heading: 'Critères',
              points: [
                'Évite les ponchos jetables à 1 € qui se déchirent au premier buisson : prends un ripstop réutilisable.',
                'Garde-le tout en haut du sac pour y accéder sans mouiller le reste.'
              ]
            }
          ],
          guideMistake: 'Ranger sa protection pluie tout au fond du sac sous les vêtements.'
        },
        {
          id: 'ev-lampe',
          category,
          name: `Lampe frontale fiable + piles neuves`,
          note: `Garde les 2 mains libres • mode rouge discret`,
          guideTitle: 'Bien choisir sa lampe d’évacuation',
          guideSummary: 'La nuit dans un hall d’accueil, un couloir sans courant ou dehors, une frontale vaut dix lampes torche.',
          guideSections: [
            {
              heading: 'Points clés',
              points: [
                '150 à 300 lumens suffisent largement : privilégie l’autonomie (mode bas 30 h+) plutôt que la puissance brute.',
                'Verrouille l’interrupteur ou retire/retourne une pile en stockage pour ne pas la retrouver vide.'
              ]
            }
          ],
          guideMistake: 'Compter uniquement sur la lampe torche du téléphone (elle vide la batterie de communication).'
        },
        {
          id: 'ev-multitool',
          category,
          name: `Couteau / multitool, paracorde, scotch US & rilsans`,
          note: `10 m paracorde 550, colliers serrage, gants fins, mini kit couture`,
          guideTitle: 'Outil polyvalent et kit réparation d’urgence',
          guideSummary: 'Une pince multifonction ou un Opinel + quelques consommables ultra-légers permettent d’ouvrir, réparer une sangle ou improviser un abri avec 10 m de ridgeline.',
          guideSections: [
            {
              heading: 'Dans la pochette outils compacte',
              points: [
                '1 couteau pliant (Opinel) ou Leatherman + 10 m de paracorde 550 + 2 petits mousquetons.',
                'Ruban adhésif toilé (scotch US enroulé autour d’un briquet) + 6 rilsans + mini kit couture (aiguille + fil solide).',
                '1 paire de gants de travail fins si débris ou manipulation de bois.'
              ]
            }
          ],
          guideMistake: 'Emporter des outils lourds et oublier du simple scotch toilé ou des rilsans.'
        },
        {
          id: 'ev-feu',
          category,
          name: `2 briquets Bic + firesteel + allume-feu`,
          note: `En pochette étanche • sécurité double allumage`,
          guideTitle: 'Sécuriser de quoi allumer flamme ou réchaud',
          guideSummary: 'Deux briquets simples placés dans deux poches différentes + 4 cubes allume-feu règlent 99 % des besoins.',
          guideSections: [
            {
              heading: 'Astuce conservation',
              points: [
                'Passe un petit élastique ou rilsan sous la languette du briquet à gaz pour qu’il ne se vide jamais par appui accidentel dans le sac.'
              ]
            }
          ],
          guideMistake: 'N’avoir qu’un seul briquet électronique sensible à l’humidité.'
        },
        {
          id: 'ev-tenue-rechange',
          category,
          name: `1 change chaud & sec par personne (×${people})`,
          note: `Chaussettes mérinos, sous-pull sec, bonnet, chaufferettes, bouchons oreille`,
          guideTitle: 'Le kit chaleur et sommeil en sac étanche',
          guideSummary: 'Avoir des chaussettes sèches, un haut thermique et des bouchons d’oreille change radicalement une nuit imprévue en gymnase ou dehors.',
          guideSections: [
            {
              heading: 'Envelopper dans un sac zip compressé',
              points: [
                'Chaussettes mérinos + haut technique + polaire légère + bonnet/tour de cou dans un sac zip chassé d’air.',
                '2 paires de chaufferettes + 1 paire de bouchons d’oreille par personne (précieux en hébergement collectif bruyant).'
              ]
            }
          ],
          guideMistake: 'Prendre du coton qui reste glacé et humide toute la nuit.'
        }
      ];

      if (duration === '48h') {
        items.push({
          id: 'ev-tarp-sol',
          category,
          name: `Tarp léger 3×3 m (ou grande bâche) + tapis mousse`,
          note: `Spécial 48 h — permet de dormir dehors isolé du sol`,
          badge: '48 h',
          guideTitle: 'Passer 1 ou 2 nuits dehors au sec (48 h)',
          guideSummary: 'Sur 48 h, un abri improvisé sans isolation au sol devient vite épuisant : un tapis mousse pliant léger change la nuit.',
          guideSections: [
            {
              heading: 'Abri compact',
              points: [
                'Un tarp 3×3 m (~650 g) protège jusqu’à 2–3 personnes assises ou couchées.',
                'Un carré de mousse aluminisée ou tapis Z-lite coupé coupe le froid du sol.'
              ]
            }
          ],
          guideMistake: 'Oublier 4 piquets légers et quelques mètres de haubans.'
        });
      }

      if (people > 1) {
        items.push({
          id: 'ev-famille-gilet',
          category,
          name: `Gilets fluo / brassards visibles (×${people})`,
          note: `Repérage mutuel de nuit & marche sur bord de route`,
          badge: `×${people}`,
          guideTitle: 'Rester visibles et groupés la nuit',
          guideSummary: 'Lors d’une évacuation nocturne à pied le long d’une route ou dans une foule, ne pas perdre un enfant ou un proche est prioritaire.',
          guideSections: [
            {
              heading: 'Réflexes simples',
              points: [
                '1 brassard réfléchissant ou bâton lumineux Cyalume sur chaque sac à dos permet de suivre la file sans éblouir.',
                '1 sifflet d’urgence accroché à la bretelle de chaque sac.'
              ]
            }
          ],
          guideMistake: 'Marcher au bord d’une route sombre sans aucun élément réfléchissant.'
        });
      }

      return items;
    }

    /* =====================================================================
       SAC D'ÉVACUATION — 3. PAPIERS, SANTÉ & LIENS
       ===================================================================== */
    case 'evac-sante': {
      const items: EvacItemDef[] = [
        {
          id: 'ev-papiers',
          category,
          name: `Pochette étanche papiers + clé USB chiffrée`,
          note: `CNI/passeport/permis, Carte Vitale (+CEAM), livret famille, assurances`,
          guideTitle: 'Protéger ses documents vitaux',
          guideSummary: 'En cas d’évacuation d’urgence, prouver son identité, ses droits de santé ou son assurance évite des mois de blocage administratif.',
          guideSections: [
            {
              heading: 'Quoi mettre dans la pochette zip transparente',
              points: [
                'Photocopies couleur CNI / passeport / permis de conduire, livret de famille, Carte Vitale (+ carte européenne CEAM), mutuelle, ordonnances et assurance.',
                '1 clé USB chiffrée étanche + copie sécurisée dans sa boîte mail de secours pour tout retrouver à distance.'
              ]
            }
          ],
          guideMistake: 'N’avoir ses documents que dans le cloud, inaccessible si le réseau mobile est coupé.'
        },
        {
          id: 'ev-cash',
          category,
          name: `Espèces en petites coupures (${100 * daysSac} € conseillés)`,
          note: `Billets de 5, 10, 20 € + pièces si terminaux hors ligne`,
          guideTitle: 'Pourquoi garder de l’argent liquide en petites coupures',
          guideSummary: 'Lors d’une panne électrique ou réseau, les terminaux CB et distributeurs deviennent inutilisables instantanément.',
          guideSections: [
            {
              heading: 'Répartition utile',
              points: [
                'Privilégie billets de 5 € et 10 € + quelques pièces : personne n’aura la monnaie sur un billet de 50 € en situation de crise.'
              ]
            }
          ],
          guideMistake: 'Ne garder qu’une carte bancaire ou uniquement de gros billets.'
        },
        {
          id: 'ev-powerbank',
          category,
          name: `Batterie externe 10–20 000 mAh + câbles courts`,
          note: `Chargée à 80–100 % • multi-embouts USB-C / Lightning`,
          guideTitle: 'Autonomie électrique pour les téléphones',
          guideSummary: 'Votre téléphone contient cette application hors ligne, vos cartes topo et vos contacts : gardez-le alimenté 48 h+.',
          guideSections: [
            {
              heading: 'Bonnes pratiques',
              points: [
                'Passe le téléphone en mode Avion + Économie d’énergie dès que le réseau ne passe plus (sinon la recherche d’antenne vide la batterie en 3 h).',
                'Vérifie le niveau de la batterie externe à chaque changement d’heure (printemps/automne).'
              ]
            }
          ],
          guideMistake: 'Laisser une batterie externe 1 an sans contrôle et la découvrir à 0 % le jour J.'
        },
        {
          id: 'ev-radio',
          category,
          name: `Radio à dynamo FM/DAB+ + sifflet d’urgence`,
          note: `Infos officielles sans Internet • port USB de secours`,
          guideTitle: 'Rester informé sans réseau mobile',
          guideSummary: 'Quand les antennes 4G/5G saturent ou tombent, la radio FM reste le canal prioritaire des consignes de sécurité.',
          guideSections: [
            {
              heading: 'À vérifier avant achat',
              points: [
                'Manivelle robuste + batterie interne rechargeable USB-C + petit panneau solaire d’appoint.',
                'Note au marqueur sur le boîtier les fréquences locales France Info / France Inter / radio locale.'
              ]
            }
          ],
          guideMistake: 'Acheter une radio à piles sans tester si l’on a les bonnes piles en stock.'
        },
        {
          id: 'ev-trousse-sac',
          category,
          name: `Trousse bobologie, traitements & lunettes (${pLabel})`,
          note: `Ampoules, antiseptique, paracétamol, traitements/contraception, lunettes`,
          guideTitle: 'Constituer sa trousse de secours mobile',
          guideSummary: 'Lors d’un déplacement imprévu, une ampoule au pied, un traitement oublié ou des lunettes cassées bloquent vite toute autonomie.',
          guideSections: [
            {
              heading: 'Contenu prioritaire',
              points: [
                'Pansements hydrocolloïdes (ampoules), compresses stériles, bande cohésive, dosettes antiseptiques, pince à épiler.',
                'Paracétamol, anti-diarrhéique, antihistaminique + 3 à 7 jours de traitements vitaux (et contraception si concerné).',
                'Paire de lunettes de rechange (ou lentilles + flacon produit format voyage) si tu portes une correction.'
              ]
            }
          ],
          guideMistake: 'Oublier la paire de lunettes de rechange ou les médicaments quotidiens.'
        },
        {
          id: 'ev-hygiene-sac',
          category,
          name: `Hygiène compacte + masques FFP2 (×${people})`,
          note: `Gel hydro, lingettes, PQ, savon/brosse à dents, protections, 2 FFP2/pers.`,
          guideTitle: 'Hygiène essentielle et protection respiratoire',
          guideSummary: 'Fumées, poussières ou hébergement collectif : un mini kit d’hygiène complet pèse moins de 250 g et préserve confort et santé.',
          guideSections: [
            {
              heading: 'Kit ultra-léger en pochette zip',
              points: [
                'Petit flacon gel hydroalcoolique, lingettes biodégradables, PQ écrasé sans tube, mini savon de Marseille, brosse à dents + dentifrice voyage.',
                'Protections périodiques si concerné + 2 masques FFP2 scellés par personne (fumées ou poussières).'
              ]
            }
          ],
          guideMistake: 'Sous-estimer le confort moral et sanitaire d’un minimum d’hygiène après 24 h.'
        },
        {
          id: 'ev-carte-papier',
          category,
          name: `Contacts papier, carte, boussole & carnet/marqueur`,
          note: `Numéros notés, point de ralliement, carte routière locale, stylo`,
          badge: people > 1 ? `Famille` : undefined,
          guideTitle: 'Ne pas dépendre du répertoire du téléphone',
          guideSummary: 'Téléphone cassé ou déchargé = plus aucun numéro en mémoire. Une carte papier + carnet et marqueur servent aussi à laisser un mot sur une porte.',
          guideSections: [
            {
              heading: 'À noter et glisser dans la pochette',
              points: [
                'Numéros des proches, médecin, contact référent hors département et adresse des 2 points de ralliement.',
                'Carte routière/IGN pliée du secteur, petite boussole, petit carnet + stylo + marqueur indélébile.'
              ]
            }
          ],
          guideMistake: 'Penser connaître le numéro de ses proches par cœur en situation de stress.'
        }
      ];

      if (people > 1) {
        items.push({
          id: 'ev-enfant-kit',
          category,
          name: `Pochette enfant (si enfant dans le foyer)`,
          note: `Fiche nom/tél en poche, Doliprane enfant, sérum phy, doudou/jeux, goûters`,
          badge: 'Enfant',
          guideTitle: 'Rassurer et sécuriser un enfant lors d’un départ rapide',
          guideSummary: 'En situation imprévue, un enfant rassuré avec ses repères (doudou, petite veilleuse, goûter) rend la gestion du foyer infiniment plus sereine.',
          guideSections: [
            {
              heading: 'Les 4 réflexes clés',
              points: [
                'Glisse une carte plastifiée dans SA poche (ou sac) avec son prénom, ton nom et ton numéro de téléphone.',
                'Trousse dédiée : Doliprane enfant (adapté au poids), sérum physiologique, thermomètre, couches si besoin.',
                'Confort & calme : doudou/tétine de secours, petite veilleuse, plaid léger, gourde + goûters et 1 carnet + crayons.'
              ]
            }
          ],
          guideMistake: 'Oublier de mettre à jour la taille des vêtements de rechange et le dosage des médicaments enfant 2×/an.'
        });
      }

      if (duration === '48h') {
        items.push({
          id: 'ev-cle-maison',
          category,
          name: `Double des clés (domicile / véhicule / famille)`,
          note: `Spécial 48 h — évite d’être bloqué au retour ou chez un proche`,
          badge: '48 h',
          guideTitle: 'Doubles de clés et accès secours',
          guideSummary: 'Partir précipitamment en laissant les clés à l’intérieur ou en perdant son trousseau complique tout retour.',
          guideSections: [
            {
              heading: 'Précaution simple',
              points: [
                'Un double des clés de maison et de voiture étiqueté discrètement (sans votre adresse dessus !) dans une poche zippée intérieure.'
              ]
            }
          ],
          guideMistake: 'Mettre son adresse postale écrite directement sur le porte-clés.'
        });
      }

      return items;
    }

    /* =====================================================================
       RÉSERVES MAISON — 1. STOCK EAU & NOURRITURE (7 j / 15 j)
       ===================================================================== */
    case 'maison-stock': {
      const items: EvacItemDef[] = [
        {
          id: 'ms-eau-potable',
          category,
          name: `Eau en packs : ${maisonLiters} L (~${packsEauMaison} packs de 6×1,5 L)`,
          note: `Base 3 L / jour / pers. pour ${daysMaison} jours (${pLabel})`,
          badge: `${maisonLiters} L`,
          guideTitle: 'Calculer sa réserve d’eau à domicile',
          guideSummary: `En autonomie à la maison, on compte 2 L pour boire + 1 L pour cuisine/hygiène de base par jour et par personne, soit ${maisonLiters} L ici.`,
          guideSections: [
            {
              heading: 'Stockage intelligent par rotation',
              points: [
                'Pas besoin de réserves spéciales chères : achète ton eau habituelle en packs et consomme toujours le pack le plus ancien (« premier entré, premier sorti »).',
                'Stocke au frais et à l’abri de la lumière (cellier, sous un lit, bas de placard).'
              ]
            }
          ],
          guideMistake: 'Oublier l’eau nécessaire pour cuire pâtes ou riz et nettoyer les plaies ou mains.'
        },
        {
          id: 'ms-filtre-maison',
          category,
          name: `Filtre gravitaire + bidon alimentaire 20 L`,
          note: `Permet de rendre potable eau de pluie ou réseau douteux`,
          guideTitle: 'Système de filtration familial hors réseau',
          guideSummary: 'Si une coupure d’eau dure plus d’une semaine, un filtre gravitaire (type Berkey / Katadyn / Sawyer gravité) assure des milliers de litres sains.',
          guideSections: [
            {
              heading: 'Stockage complémentaire',
              points: [
                'Garde 1 ou 2 jerricans alimentaires propres de 10–20 L vides : si une coupure s’annonce, remplis-les au robinet et remplis aussi la baignoire pour les sanitaires.'
              ]
            }
          ],
          guideMistake: 'Utiliser des bidons ayant contenu du carburant ou des produits chimiques.'
        },
        {
          id: 'ms-conserves',
          category,
          name: `Conserves & bocaux prêts (~${Math.ceil(repasMaison / 2)} boîtes)`,
          note: `Pois chiches/lentilles, légumes, poissons, plats cuisinés, compotes gourdes`,
          guideTitle: 'Le garde-manger tournant sans énergie',
          guideSummary: 'En cas de rupture d’électricité et de gaz, une conserve ou une compote en gourde se consomment telles quelles, sans eau ni cuisson, et durent 3 à 5 ans.',
          guideSections: [
            {
              heading: 'Quoi privilégier (en rotation normale)',
              points: [
                'Protéines & plats : sardines, maquereaux, thon, pâtés/rillettes, plats cuisinés, pois chiches et lentilles déjà cuits.',
                'Légumes & fruits : petits pois, haricots verts, carottes, ratatouille, tomates en pulpe, fruits au sirop et compotes en gourdes (ultra-pratiques avec des enfants).',
                'Vérifie d’avoir un bon ouvre-boîte manuel robuste au tiroir (pas que des languettes qui cassent).'
              ]
            }
          ],
          guideMistake: 'Stocker des aliments qu’on n’aime pas et qu’on finit par jeter périmés.'
        },
        {
          id: 'ms-secs',
          category,
          name: `Féculents secs (${people * (horizon === '15j' ? 4 : 2)} kg) + lentilles`,
          note: `Semoule, polenta, purée flocons, flocons avoine, riz, pâtes, farine`,
          guideTitle: 'Économiser l’eau et le gaz lors de la cuisson',
          guideSummary: 'Tous les féculents ne consomment pas la même énergie : privilégie ceux qui cuisent en 2 à 5 minutes à l’eau chaude.',
          guideSections: [
            {
              heading: 'Astuces basse consommation',
              points: [
                'Semoule (couscous), polenta express, purée en flocons et flocons d’avoine : juste de l’eau chaude, pas de casserole à maintenir à ébullition 15 min !',
                'Complète avec riz, pâtes, lentilles corail/vertes et farine (+ sachets de levure boulangère/chimique pour faire des pains plats à la poêle).'
              ]
            }
          ],
          guideMistake: 'Stocker 15 kg de haricots secs qui demandent 1 h 30 de gaz et beaucoup d’eau.'
        },
        {
          id: 'ms-gras-sucre',
          category,
          name: `Huiles, condiments, lait/crème UHT, café/thé & miel`,
          note: `Huile olive/tournesol, sel, bouillons cubes, vinaigre, chocolat, biscuits`,
          guideTitle: 'Garder des repères, du goût et des lipides essentiels',
          guideSummary: 'Les lipides (huile, beurre de cacahuète, noix) fournissent 2× plus d’énergie par gramme, et les condiments + boissons chaudes maintiennent le moral.',
          guideSections: [
            {
              heading: 'Basiques durables',
              points: [
                'Huile d’olive/tournesol, lait ou crème liquide UHT, miel (impérissable), confiture, fruits secs/bananes chips.',
                'Essentiels cuisine : sel, poivre, bouillons cubes, vinaigre, bicarbonate, café/thé et goûters secs si enfants.'
              ]
            }
          ],
          guideMistake: 'Oublier sel, huile et boissons chaudes : manger fade use vite le moral.'
        },
        {
          id: 'ms-frais-froid',
          category,
          name: `Plan congélateur + glacière (en cas de coupure courant)`,
          note: `Manger frais/congélateur en premier (J1–J3) avant le stock sec`,
          guideTitle: 'Ordre logique de consommation si le courant coupe',
          guideSummary: 'Un congélateur plein gardé fermé reste froid 36 à 48 h : on consomme d’abord le frigo, puis le congélateur, et seulement ensuite les conserves.',
          guideSections: [
            {
              heading: 'Réflexes J1–J3',
              points: [
                'N’ouvre le réfrigérateur/congélateur qu’une seule fois par repas pour regrouper les sorties.',
                'Garde toujours 2–3 bouteilles d’eau congelées dans les espaces vides : elles gardent le froid et fournissent de l’eau fraîche en fondant.'
              ]
            }
          ],
          guideMistake: 'Ouvrir ses conserves dès le premier jour et laisser pourrir le contenu du frigo.'
        }
      ];

      if (horizon === '15j') {
        items.push({
          id: 'ms-15j-complement',
          category,
          name: `Compléments 15 j : pain longue durée, levure & vitamines`,
          note: `Spécial 15 jours — crackers, biscottes, jus/vitamine C`,
          badge: '15 j',
          guideTitle: 'Tenir confortablement sur 15 jours d’autonomie',
          guideSummary: 'Au-delà de 7 jours sans ravitaillement frais, le manque de pain, de fruits et de variété pèse sur la santé.',
          guideSections: [
            {
              heading: 'Ajouts malins pour 15 j',
              points: [
                'Pain de seigle en tranches sous vide (se garde 6 mois), tortillas, compotes en bocaux, fruits secs, vitamine C.',
                'Si tu as un animal de compagnie : pense à 15 jours de croquettes et 15 L d’eau dédiés !'
              ]
            }
          ],
          guideMistake: 'Oublier la nourriture des bébés ou des animaux domestiques dans le calcul.'
        });
      }

      return items;
    }

    /* =====================================================================
       RÉSERVES MAISON — 2. ÉNERGIE, LUMIÈRE & CHALEUR
       ===================================================================== */
    case 'maison-energie': {
      const items: EvacItemDef[] = [
        {
          id: 'me-rechaud',
          category,
          name: `Réchaud camping + ${horizon === '15j' ? 6 : 3} cartouches de gaz`,
          note: `Indépendant de l’électricité (jamais sans aération !)`,
          badge: horizon === '15j' ? '×6 gaz' : '×3 gaz',
          guideTitle: 'Cuisiner quand électricité et gaz de ville coupent',
          guideSummary: 'Un réchaud camping à cartouche (ou valisette bistrot butane/propane) fonctionne partout en autonomie.',
          guideSections: [
            {
              heading: 'Sécurité monoxyde de carbone',
              points: [
                'Utilise le réchaud sur un balcon, près d’une fenêtre grande ouverte ou sur une plaque stable loin de tout rideau.',
                'En hiver sous 0 °C, préfère un mélange Isobutane/Propane (le butane pur ne sort plus par grand froid).'
              ]
            }
          ],
          guideMistake: 'Utiliser un barbecue à charbon ou un réchaud dans une pièce fermée (risque mortel de CO).'
        },
        {
          id: 'me-lumiere',
          category,
          name: `Lampes LED rechargeables / bougies longues + piles`,
          note: `1 frontale par pers. + 2 lanternes de pièce + stock piles AA/AAA`,
          guideTitle: 'Éclairer le logement sans danger d’incendie',
          guideSummary: 'Les lanternes LED rechargeables (autonomie 40–100 h en mode éco) sont infiniment plus sûres que les bougies avec des enfants.',
          guideSections: [
            {
              heading: 'Éclairage sans risque',
              points: [
                '1 lanterne LED posée au centre de la pièce éclaire toute la famille pour dîner.',
                'Si tu utilises des bougies chauffe-plat, place-les dans des photophores profonds en verre loin de tout tissu.'
              ]
            }
          ],
          guideMistake: 'Laisser des bougies allumées sans surveillance ou près des lits.'
        },
        {
          id: 'me-energie-usb',
          category,
          name: `Batteries chargées / station ou panneau pliable 20W+`,
          note: `Pour téléphones, lampes LED et radio pendant ${daysMaison} j`,
          guideTitle: 'Maintenir une autonomie électrique minimale',
          guideSummary: 'Avec deux batteries de 20 000 mAh pleines + un petit panneau solaire pliable à poser sur un rebord de fenêtre au sud, on tient 15 jours.',
          guideSections: [
            {
              heading: 'Bon dimensionnement',
              points: [
                'Pour 1 téléphone en usage modéré (mode avion activé la nuit), 20 000 mAh donnent 4 à 5 recharges complètes.',
                'Un panneau solaire pliable USB de 20 à 30 W réels recharge 1 batterie par belle journée.'
              ]
            }
          ],
          guideMistake: 'Acheter une mini batterie « solaire » avec un timbre-poste solaire intégré (il faut 4 jours de plein soleil pour la charger).'
        },
        {
          id: 'me-radio-info',
          category,
          name: `Radio FM/DAB+ autonome (dynamo + piles)`,
          note: `Écoute des consignes locales si réseau & box coupés`,
          guideTitle: 'Garder un canal d’information fiable à la maison',
          guideSummary: 'Si la fibre et les antennes relais coupent lors d’une panne générale, seule la radio hertzienne fonctionne encore.',
          guideSections: [
            {
              heading: 'Emplacement et écoute',
              points: [
                'Place-toi près d’une fenêtre ou sors l’antenne télescopique pour capter nettement.',
                'Écoute 5 minutes par heure pour économiser la batterie.'
              ]
            }
          ],
          guideMistake: 'N’avoir que la TV ou Internet pour suivre les alertes météo ou coupures réseau.'
        },
        {
          id: 'me-chaleur-hiver',
          category,
          name: `Stratégie chaleur (couvertures, bouillottes, chaufferettes)`,
          note: `Isoler une pièce refuge + duvets + ${horizon === '15j' ? 10 : 5} paires chaufferettes`,
          guideTitle: 'Passer une coupure de chauffage en hiver',
          guideSummary: 'Si le chauffage électrique ou la chaudière s’arrêtent, il est inutile d’essayer de chauffer tout le logement.',
          guideSections: [
            {
              heading: 'La technique de la « pièce refuge »',
              points: [
                'Ferme les volets et rideaux dès le crépuscule, regroupe toute la famille dans la plus petite pièce au sud, calfeutre le bas de porte.',
                'Monter une simple tente dôme sur un matelas à l’intérieur du salon maintient +4 à +6 °C grâce à la chaleur corporelle !',
                'Bouillotte d’eau chaude (bouteille épaisse remplie avec le réchaud) ou chaufferettes glissées dans le duvet.'
              ]
            }
          ],
          guideMistake: 'Improviser un chauffage avec un appareil gaz de terrasse ou brasero en intérieur (danger monoxyde).'
        },
        {
          id: 'me-securite-maison',
          category,
          name: `Extincteur, détecteur CO piles & coupe-électricité`,
          note: `Couper appareils sensibles si réseau instable (surtensions)`,
          guideTitle: 'Protéger son logement pendant une panne ou reprise réseau',
          guideSummary: 'Au rétablissement du courant, les micro-surtensions et plaques de cuisson restées allumées causent de nombreux sinistres.',
          guideSections: [
            {
              heading: 'Réflexes immédiats lors d’une coupure',
              points: [
                'Débranche réfrigérateur récent, TV, ordinateur et éteins les plaques/four avant le retour brutal du courant.',
                'Un détecteur de monoxyde de carbone à piles est indispensable dès qu’on utilise bougies, poêle ou réchaud.'
              ]
            }
          ],
          guideMistake: 'Laisser le fer, la plaque de cuisson ou le four sur position allumée pendant une panne.'
        }
      ];

      if (horizon === '15j') {
        items.push({
          id: 'me-15j-carburant',
          category,
          name: `Réservoir véhicule maintenu ≥ 1/2 + chargeur 12V`,
          note: `Spécial 15 j — stations hors service sans courant`,
          badge: '15 j',
          guideTitle: 'Anticiper l’indisponibilité des pompes à essence',
          guideSummary: 'Les pompes de stations-service fonctionnent à l’électricité : en cas de coupure durable ou de ruée, garder toujours un demi-plein donne 400+ km de marge et une source 12V.',
          guideSections: [
            {
              heading: 'Règle simple',
              points: [
                'Refais le plein dès que la jauge passe sous la moitié au quotidien.',
                'Un adaptateur allume-cigare USB-C permet de recharger téléphones et frontales dans la voiture si nécessaire.'
              ]
            }
          ],
          guideMistake: 'Attendre le voyant réserve avant de faire le plein.'
        });
      }

      return items;
    }

    /* =====================================================================
       RÉSERVES MAISON — 3. PHARMACIE, HYGIÈNE & AUTONOMIE
       ===================================================================== */
    case 'maison-sante': {
      const items: EvacItemDef[] = [
        {
          id: 'msan-medic',
          category,
          name: `Ordonnances d’avance (15–30 j) + pharmacie complète`,
          note: `Traitements (${pLabel}), paracétamol${people > 1 ? ' adulte/enfant' : ''}, ibuprofène, anti-diarrhéique`,
          guideTitle: 'Sécuriser son stock médical familial',
          guideSummary: 'Rupture temporaire de pharmacie ou difficulté à consulter : ne jamais tomber à sec sur un traitement vital.',
          guideSections: [
            {
              heading: 'Pharmacie de base complète',
              points: [
                'Antalgiques/fièvre (paracétamol adulte + version enfant si foyer, ibuprofène), anti-diarrhéique, sérum physiologique, désinfectant, compresses/pansements, tulle gras brûlures.',
                'Thermomètre, ciseaux médicaux, gants jetables, soluté de réhydratation et traitements quotidiens (1 mois d’avance si possible).'
              ]
            }
          ],
          guideMistake: 'Attendre la dernière plaquette pour renouveler une ordonnance chronique.'
        },
        {
          id: 'msan-hygiene-eau',
          category,
          name: `Hygiène & consommables (${daysMaison} j • ${pLabel})`,
          note: `PQ (~${Math.max(4, Math.ceil((daysMaison * people) / 2))} roul.), savons, lingettes, protections, sacs poubelle épais`,
          guideTitle: 'Gérer les sanitaires et l’hygiène si l’eau coupe',
          guideSummary: 'Sans chasse d’eau pendant 7 à 15 jours, l’hygiène devient vite la priorité n°1 en appartement comme en maison.',
          guideSections: [
            {
              heading: 'Toilettes sèches d’urgence & consommables',
              points: [
                'Baisse l’abattant, glisse un grand sac poubelle résistant dans la cuvette (ou un seau dédié), ajoute un peu de litière ou de sciure après usage, puis ferme hermétiquement.',
                'Consommables à anticiper : papier toilette, essuie-tout, savons, dentifrice, lingettes, gel hydroalcoolique, protections périodiques (et couches si bébé).',
                'Entretien de base : liquide vaisselle, vinaigre blanc / javel diluée pour désinfecter.'
              ]
            }
          ],
          guideMistake: 'Continuer d’utiliser les WC sans eau courante jusqu’au blocage complet des canalisations.'
        },
        {
          id: 'msan-papier-cash',
          category,
          name: `Coffre / classeur urgence + réserve liquide maison`,
          note: `Originaux actes, titres propriété, carnets santé, petites coupures`,
          guideTitle: 'Centraliser papiers et fonds de secours',
          guideSummary: 'Réunir tous les documents importants en un seul classeur ou pochette ignifuge/étanche évite de courir dans toute la maison si l’on doit partir.',
          guideSections: [
            {
              heading: 'Checklist du classeur',
              points: [
                'Livret de famille, actes de naissance, titre de propriété/bail, contrats d’assurance, carnets de vaccination/santé, RIB.',
                'Un peu de liquide en petites coupures rangé en sécurité.'
              ]
            }
          ],
          guideMistake: 'Éparpiller livret de famille, carnets de santé et doubles de clés dans 5 tiroirs différents.'
        },
        {
          id: 'msan-voisinage',
          category,
          name: `Contacts locaux, entraide voisins & point ralliement`,
          note: `Numéros mairie, proches hors zone, personnes vulnérables autour`,
          guideTitle: 'Organiser la solidarité et les liens familiaux',
          guideSummary: 'En période de crise prolongée, l’entraide de voisinage et un plan clair entre membres du foyer valent autant que le matériel.',
          guideSections: [
            {
              heading: 'À préparer ensemble calmement',
              points: [
                'Savoir qui dans l’immeuble ou la rue a besoin d’aide (personne âgée, nourrisson) et qui possède outils ou compétences utiles.',
                'Définir 2 points de ralliement et un contact commun hors du secteur pour centraliser les messages.'
              ]
            }
          ],
          guideMistake: 'Rester isolé ou improviser les consignes de sécurité familiale au dernier moment.'
        },
        {
          id: 'msan-outils-maison',
          category,
          name: `Kit réparation rapide maison + gants cuir & bâche`,
          note: `Bâche, ruban toilé, serre-joints/corde, clé vanne eau/gaz`,
          guideTitle: 'Sécuriser son logement après intempérie ou avarie',
          guideSummary: 'Tuile déplacée, vitre fissurée, fuite de tuyau : quelques basiques évitent des dégâts majeurs en attendant les secours ou artisans.',
          guideSections: [
            {
              heading: 'Indispensables bricolage d’urgence',
              points: [
                '1 bâche épaisse + paracorde/tendeurs + ruban toilé large pour condamner temporairement une fenêtre ou fuite.',
                'Savoir exactement où sont les robinets d’arrêt eau, gaz et le disjoncteur général.'
              ]
            }
          ],
          guideMistake: 'Ne pas savoir où couper l’arrivée d’eau ou de gaz du logement.'
        },
        {
          id: 'msan-enfant-moral',
          category,
          name: `Jeux sans écran, livres & bouchons d’oreille`,
          note: `Cartes, carnets, calme en famille${people > 1 ? ' • très précieux sur ' + daysMaison + ' j' : ''}`,
          guideTitle: 'Maintenir le calme et le sommeil sur plusieurs jours',
          guideSummary: 'Sans Internet ni télévision pendant une semaine, l’ennui et l’anxiété montent vite, surtout chez les enfants.',
          guideSections: [
            {
              heading: 'Petits objets à fort impact',
              points: [
                '1 jeu de cartes, 1 jeu de société de voyage, carnets de dessin/lecture, bouchons d’oreille pour dormir au calme.'
              ]
            }
          ],
          guideMistake: 'Sous-estimer le rôle du repos et du moral sur la lucidité au bout de 5 jours.'
        }
      ];

      if (horizon === '15j') {
        items.push({
          id: 'msan-15j-hygiene',
          category,
          name: `Lessive main, savon Marseille, javel/bicarbonate & masques`,
          note: `Spécial 15 j — entretien linge & désinfection de base`,
          badge: '15 j',
          guideTitle: 'Tenir l’hygiène domestique sur 2 semaines',
          guideSummary: 'Sur 15 jours sans lave-linge, on doit pouvoir laver sous-vêtements à la main et désinfecter les surfaces sensibles.',
          guideSections: [
            {
              heading: 'Basiques durables',
              points: [
                '2 gros pains de savon de Marseille, 1 bassine pliante, 1 corde à linge, gants ménage et pastilles/solution désinfectante.',
                'Boîte de masques chirurgicaux ou FFP2 si épidémie, poussières ou fumées.'
              ]
            }
          ],
          guideMistake: 'N’avoir que des dosettes de machine à laver inutilisables à la main.'
        });
      }

      return items;
    }
  }
}
