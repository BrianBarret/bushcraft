import React, { useEffect, useState } from 'react';
import {
  Compass,
  Eye,
  Flame,
  HeartPulse,
  Home,
  Map as MapIcon,
  Tent,
  Trees
} from 'lucide-react';
import { ChecklistGroup, ScenarioId, TabId, Waypoint } from './types';
import { HomeView } from './components/HomeView';
import { KnotsView } from './components/KnotsView';
import { TarpView } from './components/TarpView';
import { FireView } from './components/FireView';
import { DEFAULT_CHECKLISTS, SurvivalView } from './components/SurvivalView';
import { MapToolsView } from './components/MapToolsView';

const STORAGE_KEYS = {
  favorites: 'sylva_favorites_v1',
  waypoints: 'sylva_waypoints_v1',
  checklists: 'sylva_checklists_v1',
  night: 'sylva_night_mode_v1'
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [nightMode, setNightMode] = useState<boolean>(() =>
    loadJSON<boolean>(STORAGE_KEYS.night, false)
  );
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  const [favorites, setFavorites] = useState<string[]>(() =>
    loadJSON<string[]>(STORAGE_KEYS.favorites, ['siberian-hitch', 'truckers-hitch', 'prusik', 'bowline'])
  );
  const [waypoints, setWaypoints] = useState<Waypoint[]>(() =>
    loadJSON<Waypoint[]>(STORAGE_KEYS.waypoints, [
      {
        id: 'demo-camp',
        name: 'Spot bivouac exemple',
        type: 'camp',
        lat: 48.4047,
        lng: 2.7016,
        createdAt: 'Démo'
      }
    ])
  );
  const [checklists, setChecklists] = useState<ChecklistGroup[]>(() =>
    loadJSON<ChecklistGroup[]>(STORAGE_KEYS.checklists, DEFAULT_CHECKLISTS)
  );
  // Position par défaut : Forêt de Fontainebleau (remplacée dès que l'utilisateur clique GPS)
  const [position, setPosition] = useState<{ lat: number; lng: number; accuracy?: number }>({
    lat: 48.4047,
    lng: 2.7016
  });

  const [pendingScenario, setPendingScenario] = useState<ScenarioId | null>(null);
  const [pendingKnotId, setPendingKnotId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.night = nightMode ? 'true' : 'false';
    localStorage.setItem(STORAGE_KEYS.night, JSON.stringify(nightMode));
  }, [nightMode]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(next));
      return next;
    });
  };

  const addWaypoint = (wp: Waypoint) => {
    setWaypoints((prev) => {
      const next = [wp, ...prev];
      localStorage.setItem(STORAGE_KEYS.waypoints, JSON.stringify(next));
      return next;
    });
  };

  const deleteWaypoint = (id: string) => {
    setWaypoints((prev) => {
      const next = prev.filter((w) => w.id !== id);
      localStorage.setItem(STORAGE_KEYS.waypoints, JSON.stringify(next));
      return next;
    });
  };

  const updateChecklists = (next: ChecklistGroup[]) => {
    setChecklists(next);
    localStorage.setItem(STORAGE_KEYS.checklists, JSON.stringify(next));
  };

  const openScenario = (id: ScenarioId) => {
    setPendingScenario(id);
    setActiveTab('knots');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openKnot = (id: string) => {
    setPendingKnotId(id);
    setActiveTab('knots');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Accueil', icon: <Home size={20} /> },
    { id: 'knots', label: 'Nœuds', icon: <Compass size={20} /> },
    { id: 'tarp', label: 'Tarp', icon: <Tent size={20} /> },
    { id: 'fire', label: 'Feu', icon: <Flame size={20} /> },
    { id: 'survival', label: 'Terrain', icon: <HeartPulse size={20} /> },
    { id: 'map', label: 'Carte', icon: <MapIcon size={20} /> }
  ];

  return (
    <div className="app-shell">
      <header className="app-header">
        <button className="brand" onClick={() => setActiveTab('home')}>
          <div className="brand-badge">
            <Trees size={19} />
          </div>
          <div>
            <div className="brand-title">Sylva</div>
            <span className="brand-sub">Guide Bushcraft</span>
          </div>
        </button>

        <div className="header-actions">
          <div
            className="icon-pill-btn"
            style={{ cursor: 'default', pointerEvents: 'none' }}
            title={isOnline ? 'Prêt hors ligne (cache actif)' : 'Mode 100 % hors ligne actif'}
          >
            <span className={`offline-dot ${!isOnline ? 'is-offline' : ''}`} />
            {isOnline ? 'Prêt offline' : 'Hors ligne'}
          </div>
          <button
            className={`icon-pill-btn ${nightMode ? 'active' : ''}`}
            onClick={() => setNightMode((n) => !n)}
            title="Mode Vision Nocturne (lumière rouge)"
          >
            <Eye size={15} />
            {nightMode ? 'Nuit ON' : 'Nuit'}
          </button>
        </div>
      </header>

      <main className="app-main">
        {activeTab === 'home' && (
          <HomeView
            position={position}
            favorites={favorites}
            onNavigate={(t) => {
              setActiveTab(t);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenScenario={openScenario}
            onOpenKnot={openKnot}
          />
        )}

        {activeTab === 'knots' && (
          <KnotsView
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            initialScenario={pendingScenario}
            initialKnotId={pendingKnotId}
            onClearInitial={() => {
              setPendingScenario(null);
              setPendingKnotId(null);
            }}
          />
        )}

        {activeTab === 'tarp' && <TarpView onOpenKnot={openKnot} />}

        {activeTab === 'fire' && <FireView />}

        {activeTab === 'survival' && (
          <SurvivalView checklists={checklists} onUpdateChecklists={updateChecklists} />
        )}

        {activeTab === 'map' && (
          <MapToolsView
            position={position}
            onUpdatePosition={setPosition}
            waypoints={waypoints}
            onAddWaypoint={addWaypoint}
            onDeleteWaypoint={deleteWaypoint}
          />
        )}
      </main>

      <nav className="bottom-nav" aria-label="Navigation principale">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(item.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
