export type ThemeId = 'savane' | 'sombre' | 'nuit';

export type SituationId = 'prep' | 'bivouac' | 'evac';
export type PrepSeason = 'ete' | '3s';
export type BivouacEnv = 'foret' | 'ouvert';

export type EvacMode = 'sac' | 'maison';
export type EvacDuration = '24h' | '48h';
export type MaisonHorizon = '7j' | '15j';

export type ChecklistCategoryId = 'materiel' | 'vetements' | 'alimentation';
export type PackZone = 'fond' | 'dos' | 'milieu' | 'haut' | 'porte';
export type EvacCategoryId =
  | 'evac-eau'
  | 'evac-abri'
  | 'evac-sante'
  | 'maison-stock'
  | 'maison-energie'
  | 'maison-sante';

export type PageId =
  | 'home'
  | 'checklist-materiel'
  | 'checklist-vetements'
  | 'checklist-alimentation'
  | 'checklist-evac-eau'
  | 'checklist-evac-abri'
  | 'checklist-evac-sante'
  | 'checklist-maison-stock'
  | 'checklist-maison-energie'
  | 'checklist-maison-sante'
  | 'pack-guide'
  | 'knife-guide'
  | 'field-craft'
  | 'before-leaving'
  | 'choice-guide'
  | 'lexique'
  | 'tarp'
  | 'fire'
  | 'water'
  | 'knots'
  | 'map';

export type ScenarioId =
  | 'ridgeline-trees'
  | 'tarp-guyline'
  | 'tarp-slide'
  | 'fixed-loop'
  | 'join-ropes'
  | 'lashing-poles';

export interface KnotScenario {
  id: ScenarioId;
  title: string;
  subtitle: string;
  question: string;
  accentColor: string;
  recommendedKnotIds: string[];
  quickTip: string;
}

export interface KnotStep {
  title: string;
  instruction: string;
  timeSec: number;
}

export interface KnotItem {
  id: string;
  name: string;
  englishName: string;
  category: string;
  difficulty: 'Facile' | 'Moyen' | 'Avancé';
  quickRelease: boolean;
  holdsUnderLoad: string;
  summary: string;
  whenToUse: string[];
  avoidWhen: string;
  fieldTip: string;
  scenarios: ScenarioId[];
  steps: KnotStep[];
}

export interface Waypoint {
  id: string;
  name: string;
  type: 'camp' | 'car' | 'water' | 'shelter' | 'poi';
  lat: number;
  lng: number;
  note?: string;
  createdAt: string;
}

export interface DeparturePlanData {
  sector: string;
  returnAt: string;
  companions: string;
  vehicle: string;
  waypointId: string;
}

export interface PrepGuideSection {
  heading: string;
  points: string[];
}

export interface ChoiceGuideData {
  id: string;
  guideTitle: string;
  guideSummary: string;
  guideSections: PrepGuideSection[];
  guideMistake: string;
}

export type ProductTier = 'essentiel' | 'equilibre' | 'reference';

export interface CatalogMerchantLink {
  merchant: string;
  url: string;
  affiliate: boolean;
}

export interface CatalogProduct {
  id: string;
  itemIds: string[];
  subGroup?: string;
  tier: ProductTier;
  brand: string;
  name: string;
  why: string;
  priceHint: string;
  weightG?: number;
  links: CatalogMerchantLink[];
  validatedBy?: string;
  verifiedAt?: string;
}

export interface CatalogConfigMentions {
  transparencyNotice: string;
  affiliateNotice: string;
  validationBannerActive: boolean;
  validationBannerTitle: string;
  validationBannerText: string;
  validationBannerUrl?: string;
  catalogUpdatedLabel?: string;
}

export interface CatalogData {
  version: number;
  generatedAt: string;
  source: 'snapshot' | 'live';
  config: CatalogConfigMentions;
  products: CatalogProduct[];
}

export interface PrepItemDef extends ChoiceGuideData {
  id: string;
  category: ChecklistCategoryId;
  nameEte: string;
  name3s?: string;
  noteEte: string;
  note3s?: string;
  noteRain?: string;
  onlySeason?: PrepSeason;
  onlyRain?: boolean;
  weightEteG?: number;
  weight3sG?: number;
  packZone?: PackZone;
  fiveC?: 'Coupant' | 'Combustion' | 'Couvrant' | 'Contenant' | 'Cordage';
}

export interface EvacItemDef extends ChoiceGuideData {
  id: string;
  category: EvacCategoryId;
  name: string;
  note: string;
  badge?: string;
}

export interface LexiqueEntry {
  id: string;
  term: string;
  aliases?: string[];
  category: 'Abri & Cordes' | 'Nœuds' | 'Feu' | 'Outils & Coupe' | 'Couchage & Camp' | 'Eau & Sécurité';
  definition: string;
  example?: string;
}
