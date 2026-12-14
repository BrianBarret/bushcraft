export type ThemeId = 'savane' | 'sombre' | 'nuit';

export type SituationId = 'prep' | 'bivouac';
export type PrepSeason = 'ete' | '3s';
export type BivouacEnv = 'foret' | 'ouvert';

export type ChecklistCategoryId = 'materiel' | 'vetements' | 'alimentation';

export type PageId =
  | 'home'
  | 'checklist-materiel'
  | 'checklist-vetements'
  | 'checklist-alimentation'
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

export interface PrepGuideSection {
  heading: string;
  points: string[];
}

export interface PrepItemDef {
  id: string;
  category: ChecklistCategoryId;
  nameEte: string;
  name3s?: string;
  noteEte: string;
  note3s?: string;
  noteRain?: string;
  onlySeason?: PrepSeason;
  onlyRain?: boolean;
  guideTitle: string;
  guideSummary: string;
  guideSections: PrepGuideSection[];
  guideMistake: string;
}

export interface LexiqueEntry {
  id: string;
  term: string;
  aliases?: string[];
  category: 'Abri & Cordes' | 'Nœuds' | 'Feu' | 'Couchage & Camp' | 'Eau & Sécurité';
  definition: string;
  example?: string;
}
