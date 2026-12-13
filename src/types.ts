export type TabId = 'home' | 'knots' | 'tarp' | 'fire' | 'survival' | 'map';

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

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface ChecklistGroup {
  id: string;
  title: string;
  subtitle: string;
  items: ChecklistItem[];
}
