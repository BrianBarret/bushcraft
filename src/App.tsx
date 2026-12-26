import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, Check, Download, Menu, Palette, Sunset, X } from 'lucide-react';
import {
  BivouacEnv,
  CatalogData,
  ChecklistCategoryId,
  ChoiceGuideData,
  EvacCategoryId,
  EvacDuration,
  EvacMode,
  MaisonHorizon,
  PageId,
  PrepSeason,
  ScenarioId,
  SituationId,
  ThemeId,
  Waypoint
} from './types';
import { CHECKLIST_CATEGORIES, PREP_ITEMS } from './data/preparation';
import { HomeView } from './components/HomeView';
import { ChoiceGuideView, PrepChecklistView } from './components/PrepChecklistView';
import { PackGuideView } from './components/PackGuideView';
import { KnifeGuideView } from './components/KnifeGuideView';
import { FieldCraftView } from './components/FieldCraftView';
import { BeforeLeavingView } from './components/BeforeLeavingView';
import { EvacChecklistView } from './components/EvacChecklistView';
import { LexiqueView } from './components/LexiqueView';
import { KnotsView } from './components/KnotsView';
import { TarpView } from './components/TarpView';
import { FireView } from './components/FireView';
import { WaterView } from './components/WaterView';
import { MapToolsView } from './components/MapToolsView';
import { ToolsInfoModal } from './components/ToolsInfoModal';
import { GuidesDrawer } from './components/GuidesDrawer';
import { FieldCraftTab } from './data/fieldCraft';
import { calculateSolarInfo, formatTime } from './utils/solar';
import { hydrateCatalog, readCachedCatalog } from './utils/catalogService';
import {
  buildSharedWaypoint,
  extractSharedWaypointFromCurrentUrl
} from './utils/waypointShare';

export const APP_VERSION = '3.0.0';

const STORAGE_KEYS = {
  theme: 'sylva_theme_v2',
  situation: 'sylva_situation_v2',
  season: 'sylva_season_v2',
  rain: 'sylva_rain_v2',
  bivEnv: 'sylva_biv_env_v2',
  evacMode: 'sylva_evac_mode_v2',
  evacDuration: 'sylva_evac_dur_v2',
  maisonHorizon: 'sylva_maison_horizon_v2',
  evacPeople: 'sylva_evac_people_v2',
  prepChecked: 'sylva_prep_checked_v2',
  favorites: 'sylva_favorites_v1',
  waypoints: 'sylva_waypoints_v1',
  lastPosition: 'sylva_last_position_v1'
};

// Centre France neutre utilisé uniquement avant le tout premier verrouillage GPS
const DEFAULT_FALLBACK_POSITION = {
  lat: 46.603354,
  lng: 1.888334,
  isFallback: true
};

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Bivouac & Braise',
  'checklist-materiel': 'Checklist Matériel',
  'checklist-vetements': 'Checklist Vêtements',
  'checklist-alimentation': 'Checklist Alimentation',
  'checklist-evac-eau': 'Sac — Eau & Rations',
  'checklist-evac-abri': 'Sac — Abri & Outils',
  'checklist-evac-sante': 'Sac — Papiers & Santé',
  'checklist-maison-stock': 'Maison — Eau & Stock',
  'checklist-maison-energie': 'Maison — Énergie & Chaleur',
  'checklist-maison-sante': 'Maison — Santé & Autonomie',
  'pack-guide': '🎒 Sac : Poids & Répartition',
  'knife-guide': 'Guide des Lames',
  'field-craft': 'Savoir-faire Terrain',
  'before-leaving': 'Avant de partir',
  'choice-guide': 'Aide au choix',
  lexique: '📖 Lexique Bushcraft',
  tarp: 'Tente / Tarp',
  fire: 'Feu',
  water: 'Eau & Secours',
  knots: 'Les 12 Nœuds',
  map: 'GPS & Carte Topo'
};

const PREP_PAGE_TO_CAT: Partial<Record<PageId, ChecklistCategoryId>> = {
  'checklist-materiel': 'materiel',
  'checklist-vetements': 'vetements',
  'checklist-alimentation': 'alimentation'
};

const FIELD_PAGES: PageId[] = ['tarp', 'fire', 'water', 'knots', 'map'];

const EVAC_PAGE_TO_CAT: Partial<Record<PageId, EvacCategoryId>> = {
  'checklist-evac-eau': 'evac-eau',
  'checklist-evac-abri': 'evac-abri',
  'checklist-evac-sante': 'evac-sante',
  'checklist-maison-stock': 'maison-stock',
  'checklist-maison-energie': 'maison-energie',
  'checklist-maison-sante': 'maison-sante'
};

export const App: React.FC = () => {
  const [pageStack, setPageStack] = useState<PageId[]>(['home']);
  const currentPage = pageStack[pageStack.length - 1];

  const [theme, setTheme] = useState<ThemeId>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'sombre' || saved === 'nuit' || saved === 'savane' ? saved : 'savane';
  });
  const [themeModalOpen, setThemeModalOpen] = useState(false);
  const [toolsModalOpen, setToolsModalOpen] = useState(false);
  const [themeBeforeModal, setThemeBeforeModal] = useState<ThemeId>('savane');
  const [screenTorchOpen, setScreenTorchOpen] = useState(false);
  const [rearTorchActive, setRearTorchActive] = useState(false);
  const [rearTorchError, setRearTorchError] = useState<string | null>(null);
  const [rearTorchLoading, setRearTorchLoading] = useState(false);
  const torchStreamRef = useRef<MediaStream | null>(null);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);

  const releaseWakeLock = useCallback(() => {
    const wl = wakeLockRef.current;
    wakeLockRef.current = null;
    if (wl) {
      wl.release().catch(() => undefined);
    }
  }, []);

  const requestWakeLock = useCallback(async () => {
    try {
      const nav = navigator as Navigator & {
        wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
      };
      if (nav.wakeLock && !wakeLockRef.current) {
        wakeLockRef.current = await nav.wakeLock.request('screen');
      }
    } catch {
      // Silencieux si non supporté ou refusé
    }
  }, []);

  const stopRearTorch = useCallback(() => {
    const stream = torchStreamRef.current;
    torchStreamRef.current = null;
    if (stream) {
      stream.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // ignore
        }
      });
    }
    setRearTorchActive(false);
    setRearTorchLoading(false);
    releaseWakeLock();
  }, [releaseWakeLock]);

  useEffect(() => {
    return () => {
      const stream = torchStreamRef.current;
      if (stream) {
        stream.getTracks().forEach((track) => {
          try {
            track.stop();
          } catch {
            // ignore
          }
        });
      }
      releaseWakeLock();
    };
  }, [releaseWakeLock]);

  const startScreenTorch = useCallback(() => {
    setRearTorchError(null);
    stopRearTorch();
    setThemeModalOpen(false);
    setToolsModalOpen(false);
    setScreenTorchOpen(true);
    void requestWakeLock();
  }, [requestWakeLock, stopRearTorch]);

  const closeScreenTorch = useCallback(() => {
    setScreenTorchOpen(false);
    releaseWakeLock();
    setTheme('sombre');
    setThemeBeforeModal('sombre');
    setToolsModalOpen(true);
  }, [releaseWakeLock]);

  const startRearTorch = useCallback(async () => {
    if (rearTorchActive) {
      stopRearTorch();
      setTheme('sombre');
      setThemeBeforeModal('sombre');
      return;
    }
    setRearTorchError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setRearTorchError('Flash arrière non disponible sur cet appareil — utilise « Écran blanc max ».');
      return;
    }
    setRearTorchLoading(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } }
      });
      const track = stream.getVideoTracks()[0];
      if (!track) {
        stream.getTracks().forEach((t) => t.stop());
        throw new Error('no-track');
      }
      const caps = (track.getCapabilities?.() ?? {}) as MediaTrackCapabilities & { torch?: boolean };
      if (!caps.torch) {
        stream.getTracks().forEach((t) => t.stop());
        setRearTorchError('Flash arrière non supporté par ce navigateur (ex. iOS Safari) — utilise « Écran blanc max ».');
        setRearTorchLoading(false);
        return;
      }
      await track.applyConstraints({
        advanced: [{ torch: true } as MediaTrackConstraintSet]
      });
      torchStreamRef.current = stream;
      setRearTorchActive(true);
      setRearTorchLoading(false);
      void requestWakeLock();
    } catch {
      stopRearTorch();
      setRearTorchError('Impossible d’activer le flash arrière (permission refusée ou non supporté).');
    }
  }, [rearTorchActive, requestWakeLock, stopRearTorch]);

  const openThemeModal = () => {
    setRearTorchError(null);
    setThemeBeforeModal(theme);
    setThemeModalOpen(true);
  };

  const cancelThemeModal = () => {
    setTheme(themeBeforeModal);
    setThemeModalOpen(false);
  };

  const confirmThemeModal = () => {
    setThemeModalOpen(false);
  };

  const resetAllChecklists = useCallback(() => {
    setCheckedIds({});
    try {
      localStorage.setItem(STORAGE_KEYS.prepChecked, JSON.stringify({}));
    } catch {
      // ignore
    }
  }, []);

  // Toujours le choix de gauche ("prep") sélectionné par défaut au démarrage (selon croquis)
  const [situation, setSituation] = useState<SituationId>('prep');
  const [season, setSeason] = useState<PrepSeason>(() =>
    loadJSON<PrepSeason>(STORAGE_KEYS.season, 'ete')
  );
  const [rain, setRain] = useState<boolean>(() =>
    loadJSON<boolean>(STORAGE_KEYS.rain, false)
  );
  const [bivEnv, setBivEnv] = useState<BivouacEnv>(() =>
    loadJSON<BivouacEnv>(STORAGE_KEYS.bivEnv, 'foret')
  );
  const [evacMode, setEvacMode] = useState<EvacMode>(() =>
    loadJSON<EvacMode>(STORAGE_KEYS.evacMode, 'sac')
  );
  const [evacDuration, setEvacDuration] = useState<EvacDuration>(() =>
    loadJSON<EvacDuration>(STORAGE_KEYS.evacDuration, '24h')
  );
  const [maisonHorizon, setMaisonHorizon] = useState<MaisonHorizon>(() =>
    loadJSON<MaisonHorizon>(STORAGE_KEYS.maisonHorizon, '7j')
  );
  const [evacPeople, setEvacPeople] = useState<number>(() => {
    const val = loadJSON<number>(STORAGE_KEYS.evacPeople, 1);
    return typeof val === 'number' && val >= 1 && val <= 8 ? val : 1;
  });

  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() =>
    loadJSON<Record<string, boolean>>(STORAGE_KEYS.prepChecked, {})
  );
  const [prepResumePromptHandled, setPrepResumePromptHandled] = useState<boolean>(false);
  const [prepResumeModalCat, setPrepResumeModalCat] = useState<ChecklistCategoryId | null>(null);
  const [fiveCReminderShown, setFiveCReminderShown] = useState<boolean>(false);
  const [fiveCReminderOpen, setFiveCReminderOpen] = useState<boolean>(false);
  const [guidesDrawerOpen, setGuidesDrawerOpen] = useState<boolean>(false);
  const [waterTabRequest, setWaterTabRequest] = useState<{ tab: 'water' | 'aid'; seq: number } | null>(null);
  const [waterActiveTab, setWaterActiveTab] = useState<'water' | 'aid'>('water');
  const [fieldCraftTabRequest, setFieldCraftTabRequest] = useState<{ tab: FieldCraftTab; seq: number } | null>(null);

  const [activeGuideItem, setActiveGuideItem] = useState<ChoiceGuideData | null>(null);
  const [highlightTermId, setHighlightTermId] = useState<string | null>(null);
  const [catalog, setCatalog] = useState<CatalogData | null>(() => readCachedCatalog());

  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [isStandalone, setIsStandalone] = useState<boolean>(() => {
    const mq = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
    const navStandalone = (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    return mq || navStandalone;
  });
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallHelp, setShowInstallHelp] = useState(false);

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
  const [position, setPosition] = useState<{
    lat: number;
    lng: number;
    accuracy?: number;
    isFallback?: boolean;
  }>(() => {
    const saved = loadJSON<{ lat?: number; lng?: number; accuracy?: number } | null>(
      STORAGE_KEYS.lastPosition,
      null
    );
    if (saved && typeof saved.lat === 'number' && typeof saved.lng === 'number') {
      return {
        lat: saved.lat,
        lng: saved.lng,
        accuracy: typeof saved.accuracy === 'number' ? saved.accuracy : undefined,
        isFallback: false
      };
    }
    return DEFAULT_FALLBACK_POSITION;
  });

  const handleUpdatePosition = useCallback(
    (pos: { lat: number; lng: number; accuracy?: number }) => {
      const next = { lat: pos.lat, lng: pos.lng, accuracy: pos.accuracy, isFallback: false };
      setPosition(next);
      try {
        localStorage.setItem(
          STORAGE_KEYS.lastPosition,
          JSON.stringify({ lat: pos.lat, lng: pos.lng, accuracy: pos.accuracy })
        );
      } catch {
        // ignore storage errors
      }
    },
    []
  );

  const [pendingScenario, setPendingScenario] = useState<ScenarioId | null>(null);
  const [pendingKnotId, setPendingKnotId] = useState<string | null>(null);
  const [ephemToggleSignal, setEphemToggleSignal] = useState<number>(0);
  const [incomingSharedWpId, setIncomingSharedWpId] = useState<string | null>(null);

  // Sync thème + meta theme-color
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    const colors: Record<ThemeId, string> = {
      savane: '#e2d1b2',
      sombre: '#0e2519',
      nuit: '#000000'
    };
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', colors[theme]);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.season, JSON.stringify(season));
  }, [season]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.rain, JSON.stringify(rain));
  }, [rain]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.bivEnv, JSON.stringify(bivEnv));
  }, [bivEnv]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.evacMode, JSON.stringify(evacMode));
  }, [evacMode]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.evacDuration, JSON.stringify(evacDuration));
  }, [evacDuration]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.maisonHorizon, JSON.stringify(maisonHorizon));
  }, [maisonHorizon]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.evacPeople, JSON.stringify(evacPeople));
  }, [evacPeople]);

  // Réseau + cycle d'installation PWA (playbook pwa-mobile-terrain)
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    const onBip = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsStandalone(true);
      setDeferredPrompt(null);
      setShowInstallHelp(false);
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('beforeinstallprompt', onBip);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBip);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  // Recalage viewport iOS après fermeture clavier virtuel (playbook pwa-mobile-terrain)
  useEffect(() => {
    const onFocusOut = (e: FocusEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        const reset = () => window.scrollTo(0, 0);
        reset();
        window.setTimeout(reset, 120);
        window.setTimeout(reset, 350);
      }
    };
    document.addEventListener('focusout', onFocusOut);
    return () => document.removeEventListener('focusout', onFocusOut);
  }, []);

  const solar = useMemo(
    () => calculateSolarInfo(position.lat, position.lng, new Date()),
    [position.lat, position.lng]
  );

  const navigateTo = (page: PageId, opts?: { skipReminders?: boolean }) => {
    setGuidesDrawerOpen(false);
    if (!opts?.skipReminders) {
      const prepCat = PREP_PAGE_TO_CAT[page];
      if (prepCat && !prepResumePromptHandled) {
        const hasAnyPrepChecked = PREP_ITEMS.some((it) => Boolean(checkedIds[it.id]));
        if (hasAnyPrepChecked) {
          setPrepResumeModalCat(prepCat);
          setPrepResumePromptHandled(true);
        }
      }
      if (FIELD_PAGES.includes(page) && !fiveCReminderShown) {
        const hasAnyPrepChecked = PREP_ITEMS.some((it) => Boolean(checkedIds[it.id]));
        const hasMissingFiveC = PREP_ITEMS.some((it) => Boolean(it.fiveC) && !checkedIds[it.id]);
        if (hasAnyPrepChecked && hasMissingFiveC) {
          setFiveCReminderOpen(true);
          setFiveCReminderShown(true);
        }
      }
    }
    setPageStack((prev) => {
      if (prev[prev.length - 1] === page) return prev;
      if (page === 'home') return ['home'];
      return [...prev, page];
    });
  };

  const goBack = () => {
    setGuidesDrawerOpen(false);
    setPageStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : ['home']));
  };

  const openLexique = (termId: string | null = null) => {
    setHighlightTermId(termId);
    navigateTo('lexique');
  };

  const openChoiceGuide = (item: ChoiceGuideData) => {
    setActiveGuideItem(item);
    navigateTo('choice-guide');
  };

  const togglePrepItem = (id: string) => {
    if (!prepResumePromptHandled && PREP_ITEMS.some((it) => it.id === id)) {
      setPrepResumePromptHandled(true);
    }
    setCheckedIds((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem(STORAGE_KEYS.prepChecked, JSON.stringify(next));
      return next;
    });
  };

  const resetPrepCategory = (ids: string[]) => {
    setCheckedIds((prev) => {
      const next = { ...prev };
      ids.forEach((id) => {
        next[id] = false;
      });
      localStorage.setItem(STORAGE_KEYS.prepChecked, JSON.stringify(next));
      return next;
    });
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(next));
      return next;
    });
  };

  const addWaypoint = useCallback((wp: Waypoint) => {
    setWaypoints((prev) => {
      if (prev.some((existing) => existing.id === wp.id)) return prev;
      const next = [wp, ...prev];
      localStorage.setItem(STORAGE_KEYS.waypoints, JSON.stringify(next));
      return next;
    });
  }, []);

  // Import automatique d'un repère partagé via lien (?wp=...) à l'ouverture de l'appli
  useEffect(() => {
    const payload = extractSharedWaypointFromCurrentUrl();
    if (!payload) return;
    const sharedWp = buildSharedWaypoint(payload);
    addWaypoint(sharedWp);
    setIncomingSharedWpId(sharedWp.id);
    setPageStack(['home', 'map']);
  }, [addWaypoint]);

  const deleteWaypoint = (id: string) => {
    setWaypoints((prev) => {
      const next = prev.filter((w) => w.id !== id);
      localStorage.setItem(STORAGE_KEYS.waypoints, JSON.stringify(next));
      return next;
    });
  };

  const openKnot = (id: string) => {
    setPendingKnotId(id);
    navigateTo('knots');
  };

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsStandalone(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowInstallHelp(true);
    }
  };

  const showInstallPill = currentPage === 'home' && !isStandalone;
  const baseUrl = import.meta.env.BASE_URL || '/';

  const refreshCatalogNow = useCallback(async (): Promise<boolean> => {
    const res = await hydrateCatalog(baseUrl, (next) => setCatalog(next), { forceLive: true });
    return Boolean(res && res.source === 'live');
  }, [baseUrl]);

  const totalCheckedCount = useMemo(
    () => Object.values(checkedIds).filter(Boolean).length,
    [checkedIds]
  );

  const fiveCStats = useMemo(() => {
    const items = PREP_ITEMS.filter((it) => Boolean(it.fiveC));
    const done = items.filter((it) => Boolean(checkedIds[it.id])).length;
    return { done, total: items.length };
  }, [checkedIds]);

  const openFirstAidFromGuides = () => {
    setWaterTabRequest((prev) => ({ tab: 'aid', seq: (prev?.seq ?? 0) + 1 }));
    setWaterActiveTab('aid');
    navigateTo('water', { skipReminders: true });
  };

  const consumeWaterTabRequest = useCallback(() => {
    setWaterTabRequest(null);
  }, []);

  const openFieldCraft = (tab: FieldCraftTab = 'spot') => {
    setFieldCraftTabRequest((prev) => ({ tab, seq: (prev?.seq ?? 0) + 1 }));
    navigateTo('field-craft', { skipReminders: true });
  };

  const consumeFieldCraftTabRequest = useCallback(() => {
    setFieldCraftTabRequest(null);
  }, []);

  const hideGuidesTab =
    currentPage === 'map' ||
    screenTorchOpen ||
    themeModalOpen ||
    toolsModalOpen ||
    fiveCReminderOpen ||
    Boolean(prepResumeModalCat) ||
    showInstallHelp;

  // Chargement hybride du catalogue matériel (cache local → snapshot offline → Google Sheets à chaud)
  useEffect(() => {
    let active = true;
    hydrateCatalog(baseUrl, (next) => {
      if (active) setCatalog(next);
    });
    return () => {
      active = false;
    };
  }, [baseUrl, isOnline]);

  return (
    <div className={`app-shell ${showInstallPill ? 'has-install-pill' : ''}`}>
      {/* EN-TÊTE UNIQUE : Logo + Bivouac & Braise + Version (ou Retour ←) + Bouton Thème */}
      <header className="app-header">
        <div className="header-left">
          {currentPage !== 'home' ? (
            <button type="button" className="back-btn" onClick={goBack} aria-label="Retour">
              <ArrowLeft size={18} />
            </button>
          ) : (
            <img
              src={`${baseUrl}logo-header.png?v=2`}
              alt="Logo"
              className="app-header-logo"
            />
          )}
          <div className="app-title-main">
            {currentPage === 'choice-guide' && activeGuideItem
              ? activeGuideItem.guideTitle
              : PAGE_TITLES[currentPage]}
          </div>
          {currentPage === 'home' && <span className="app-version-tag">v{APP_VERSION}</span>}
        </div>

        <div className="header-actions">
          <button
            type="button"
            className={`header-icon-btn ${rearTorchActive ? 'is-torch-on' : ''}`}
            onClick={() => {
              setRearTorchError(null);
              setToolsModalOpen(true);
            }}
            aria-label="Outils, secours et informations"
            title="Outils, secours & infos"
          >
            <Menu size={15} />
          </button>

          <button
            type="button"
            className="theme-open-btn"
            onClick={openThemeModal}
            aria-label="Choisir le thème visuel"
          >
            <Palette size={14} color="var(--accent-amber)" />
            <span>Thème</span>
          </button>
        </div>
      </header>

      {/* PILULE TEMPORAIRE INSTALLER L'APPLI (disparaît dès installation PWA) */}
      {showInstallPill && (
        <div className="install-pill">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Download size={14} /> Installer l’appli hors ligne
          </span>
          <button type="button" className="install-pill-btn" onClick={handleInstallClick}>
            Installer
          </button>
        </div>
      )}

      {/* CONTENU PRINCIPAL */}
      {currentPage === 'home' && (
        <HomeView
          situation={situation}
          onChangeSituation={setSituation}
          season={season}
          onChangeSeason={setSeason}
          rain={rain}
          onToggleRain={() => setRain((r) => !r)}
          bivEnv={bivEnv}
          onChangeBivEnv={setBivEnv}
          evacMode={evacMode}
          onChangeEvacMode={setEvacMode}
          evacDuration={evacDuration}
          onChangeEvacDuration={setEvacDuration}
          maisonHorizon={maisonHorizon}
          onChangeMaisonHorizon={setMaisonHorizon}
          evacPeople={evacPeople}
          onChangeEvacPeople={setEvacPeople}
          checkedIds={checkedIds}
          onNavigate={navigateTo}
        />
      )}

      {currentPage === 'checklist-materiel' && (
        <PrepChecklistView
          category="materiel"
          season={season}
          rain={rain}
          checkedIds={checkedIds}
          onToggleItem={togglePrepItem}
          onResetCategory={resetPrepCategory}
          onOpenGuide={openChoiceGuide}
          onOpenPackGuide={() => navigateTo('pack-guide')}
        />
      )}

      {currentPage === 'checklist-vetements' && (
        <PrepChecklistView
          category="vetements"
          season={season}
          rain={rain}
          checkedIds={checkedIds}
          onToggleItem={togglePrepItem}
          onResetCategory={resetPrepCategory}
          onOpenGuide={openChoiceGuide}
          onOpenPackGuide={() => navigateTo('pack-guide')}
        />
      )}

      {currentPage === 'checklist-alimentation' && (
        <PrepChecklistView
          category="alimentation"
          season={season}
          rain={rain}
          checkedIds={checkedIds}
          onToggleItem={togglePrepItem}
          onResetCategory={resetPrepCategory}
          onOpenGuide={openChoiceGuide}
          onOpenPackGuide={() => navigateTo('pack-guide')}
        />
      )}

      {currentPage === 'pack-guide' && (
        <PackGuideView
          season={season}
          rain={rain}
          checkedIds={checkedIds}
        />
      )}

      {currentPage === 'knife-guide' && (
        <KnifeGuideView onOpenLexique={() => openLexique(null)} />
      )}

      {currentPage === 'field-craft' && (
        <FieldCraftView
          tabRequest={fieldCraftTabRequest}
          onConsumeTabRequest={consumeFieldCraftTabRequest}
        />
      )}

      {currentPage === 'before-leaving' && (
        <BeforeLeavingView
          season={season}
          rain={rain}
          checkedIds={checkedIds}
          onToggleItem={togglePrepItem}
          onResetChecks={resetPrepCategory}
          waypoints={waypoints}
          onNavigate={navigateTo}
        />
      )}

      {EVAC_PAGE_TO_CAT[currentPage] && (
        <EvacChecklistView
          category={EVAC_PAGE_TO_CAT[currentPage]!}
          duration={evacDuration}
          horizon={maisonHorizon}
          people={evacPeople}
          checkedIds={checkedIds}
          onToggleItem={togglePrepItem}
          onResetCategory={resetPrepCategory}
          onOpenGuide={openChoiceGuide}
        />
      )}

      {currentPage === 'choice-guide' && activeGuideItem && (
        <ChoiceGuideView
          item={activeGuideItem}
          catalog={catalog}
          isOnline={isOnline}
          onOpenTerm={(termId) => openLexique(termId)}
          onOpenLexique={() => openLexique(null)}
          onOpenKnifeGuide={() => navigateTo('knife-guide')}
        />
      )}

      {currentPage === 'lexique' && <LexiqueView highlightTermId={highlightTermId} />}

      {currentPage === 'tarp' && (
        <div className="page-scroll">
          <TarpView
            bivEnv={bivEnv}
            onOpenKnot={openKnot}
            onOpenSpotCheck={() => openFieldCraft('spot')}
          />
        </div>
      )}

      {currentPage === 'fire' && (
        <div className="page-scroll">
          <FireView bivEnv={bivEnv} />
        </div>
      )}

      {currentPage === 'water' && (
        <WaterView
          bivEnv={bivEnv}
          tabRequest={waterTabRequest}
          onConsumeTabRequest={consumeWaterTabRequest}
          onActiveTabChange={setWaterActiveTab}
        />
      )}

      {currentPage === 'knots' && (
        <div className="page-scroll">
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
        </div>
      )}

      {currentPage === 'map' && (
        <MapToolsView
          position={position}
          onUpdatePosition={handleUpdatePosition}
          waypoints={waypoints}
          onAddWaypoint={addWaypoint}
          onDeleteWaypoint={deleteWaypoint}
          ephemToggleSignal={ephemToggleSignal}
          isOnline={isOnline}
          incomingSharedWpId={incomingSharedWpId}
          onClearIncomingSharedWp={() => setIncomingSharedWpId(null)}
        />
      )}

      {/* Languette verticale flottante & tiroir « Guides pratiques » */}
      <GuidesDrawer
        open={guidesDrawerOpen}
        hidden={hideGuidesTab}
        currentPage={currentPage}
        waterActiveTab={waterActiveTab}
        fiveCDone={fiveCStats.done}
        fiveCTotal={fiveCStats.total}
        onToggle={() => setGuidesDrawerOpen((o) => !o)}
        onClose={() => setGuidesDrawerOpen(false)}
        onOpenKnifeGuide={() => navigateTo('knife-guide')}
        onOpenPackGuide={() => navigateTo('pack-guide')}
        onOpenFirstAid={openFirstAidFromGuides}
        onOpenFieldCraft={() => openFieldCraft('spot')}
        onOpenFiveC={() => setFiveCReminderOpen(true)}
      />

      {/* PIED DE PAGE AFFINÉ : LEXIQUE + HORS LIGNE ✓ + HEURE DE COUCHER */}
      <footer className="app-footer">
        <button
          type="button"
          className="lex-footer-btn"
          onClick={() => openLexique(null)}
          title="Ouvrir le Lexique bushcraft"
        >
          <BookOpen size={14} />
          Lexique
        </button>

        <span
          className="offline-footer-pill"
          title={isOnline ? 'Guide prêt à fonctionner sans réseau' : 'Mode 100 % hors ligne actif'}
        >
          <span className={`offline-dot ${!isOnline ? 'is-offline' : ''}`} />
          {isOnline ? 'Hors ligne ✓' : 'Mode hors ligne ✓'}
        </span>

        <button
          type="button"
          className="sunset-pill"
          onClick={() => {
            if (currentPage === 'map') {
              setEphemToggleSignal((n) => n + 1);
            } else {
              navigateTo('map');
            }
          }}
          title="Ouvrir l’éphéméride solaire et la carte GPS"
        >
          <Sunset size={14} />
          Coucher {formatTime(solar.sunset)}
        </button>
      </footer>

      {/* Mini fenêtre Thème : aperçu en direct sur l'arrière-plan + validation (0 backdrop-filter) */}
      {themeModalOpen && (
        <div
          className="theme-modal-backdrop"
          onClick={cancelThemeModal}
          role="dialog"
          aria-modal="true"
          aria-label="Choisir l'apparence du guide"
        >
          <div className="theme-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="theme-modal-title">Apparence du guide</div>
            <div className="theme-modal-options">
              {(
                [
                  {
                    id: 'savane' as ThemeId,
                    label: 'Clair (Savane)',
                    desc: 'Sable sec et mat, forte lisibilité soleil',
                    swatch: '#eadcc1'
                  },
                  {
                    id: 'sombre' as ThemeId,
                    label: 'Sombre (Forêt)',
                    desc: 'Vert sapin doux pour sous-bois',
                    swatch: '#133021'
                  },
                  {
                    id: 'nuit' as ThemeId,
                    label: 'Nuit (Rouge)',
                    desc: 'Préserve la vision nocturne',
                    swatch: '#180606'
                  }
                ]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`theme-modal-opt ${theme === opt.id ? 'active' : ''}`}
                  onClick={() => setTheme(opt.id)}
                >
                  <div className="theme-modal-opt-left">
                    <span className="theme-swatch" style={{ background: opt.swatch }} />
                    <div>
                      <strong>{opt.label}</strong>
                      <small>{opt.desc}</small>
                    </div>
                  </div>
                  {theme === opt.id && <Check size={16} color="var(--accent-amber)" />}
                </button>
              ))}
            </div>

            <div className="theme-modal-actions">
              <button type="button" className="theme-btn-cancel" onClick={cancelThemeModal}>
                Annuler
              </button>
              <button type="button" className="theme-btn-validate" onClick={confirmThemeModal}>
                Valider
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modale Outils, Secours & À propos */}
      <ToolsInfoModal
        open={toolsModalOpen}
        onClose={() => setToolsModalOpen(false)}
        appVersion={APP_VERSION}
        isOnline={isOnline}
        isStandalone={isStandalone}
        catalog={catalog}
        checkedCount={totalCheckedCount}
        rearTorchActive={rearTorchActive}
        rearTorchLoading={rearTorchLoading}
        rearTorchError={rearTorchError}
        onStartScreenTorch={startScreenTorch}
        onToggleRearTorch={() => void startRearTorch()}
        onRefreshCatalog={refreshCatalogNow}
        onInstallClick={() => void handleInstallClick()}
        onResetAllChecklists={resetAllChecklists}
      />

      {/* Overlay plein écran blanc max (Mode lampe torche écran) */}
      {screenTorchOpen && (
        <div
          className="screen-torch-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Lampe torche écran blanc"
        >
          <button
            type="button"
            className="screen-torch-close"
            onClick={closeScreenTorch}
            aria-label="Fermer la lampe torche et revenir aux thèmes"
          >
            <X size={28} />
          </button>
          <div className="screen-torch-hint">
            Monte la luminosité du téléphone au maximum
          </div>
        </div>
      )}

      {/* Modale 1×/session : Reprendre la préparation du sac ou Nouveau sac (uniquement Préparation) */}
      {prepResumeModalCat && (() => {
        const catMeta = CHECKLIST_CATEGORIES.find((c) => c.id === prepResumeModalCat);
        const catTitle = catMeta ? catMeta.title : 'cette liste';
        const prepTotalChecked = PREP_ITEMS.filter((it) => Boolean(checkedIds[it.id])).length;
        const catItemIds = PREP_ITEMS.filter((it) => it.category === prepResumeModalCat).map((it) => it.id);
        const catCheckedCount = catItemIds.filter((id) => Boolean(checkedIds[id])).length;

        return (
          <div
            className="theme-modal-backdrop"
            onClick={() => setPrepResumeModalCat(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Reprendre la préparation du sac"
          >
            <div className="theme-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="theme-modal-title">🎒 Préparation du sac en cours</div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.84rem',
                  lineHeight: 1.45,
                  color: 'var(--text-secondary)',
                  textAlign: 'center'
                }}
              >
                Tu as déjà <strong style={{ color: 'var(--text-primary)' }}>{prepTotalChecked}</strong>{' '}
                objet{prepTotalChecked > 1 ? 's' : ''} coché{prepTotalChecked > 1 ? 's' : ''}
                {catCheckedCount > 0 ? ` (dont ${catCheckedCount} dans ${catTitle})` : ''}.
              </p>

              <div className="prep-resume-actions">
                <button
                  type="button"
                  className="prep-resume-btn-primary"
                  onClick={() => setPrepResumeModalCat(null)}
                >
                  <Check size={16} strokeWidth={3} />
                  Reprendre mon sac
                </button>

                <button
                  type="button"
                  className="prep-resume-btn-secondary"
                  onClick={() => {
                    resetPrepCategory(PREP_ITEMS.map((it) => it.id));
                    setPrepResumeModalCat(null);
                  }}
                >
                  🎒 Nouveau sac (vider les 3 listes)
                </button>

                {catCheckedCount > 0 && (
                  <button
                    type="button"
                    className="prep-resume-btn-link"
                    onClick={() => {
                      resetPrepCategory(catItemIds);
                      setPrepResumeModalCat(null);
                    }}
                  >
                    ↺ Vider uniquement « {catTitle} »
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modale 1×/session : Pense-bête 5C à l'ouverture d'un module terrain (si préparation entamée et 5C incomplet) */}
      {fiveCReminderOpen && (() => {
        const fiveCItems = PREP_ITEMS.filter((it) => Boolean(it.fiveC));
        const missingItems = fiveCItems.filter((it) => !checkedIds[it.id]);
        const targetChecklistPage: PageId = missingItems.some((it) => it.category === 'materiel')
          ? 'checklist-materiel'
          : 'checklist-alimentation';

        return (
          <div
            className="theme-modal-backdrop"
            onClick={() => setFiveCReminderOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Vérification des 5C avant la sortie"
          >
            <div className="theme-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="theme-modal-title">★ Pense-bête terrain : tes 5C</div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.83rem',
                  lineHeight: 1.45,
                  color: 'var(--text-secondary)',
                  textAlign: 'center'
                }}
              >
                {missingItems.length > 0
                  ? 'Avant de partir sur le terrain, vérifie que tes 5 indispensables sont bien prêts (touche pour cocher) :'
                  : 'Parfait ! Tes 5 indispensables (5C) sont tous cochés et prêts pour la sortie.'}
              </p>

              <div className="fivec-modal-grid">
                {fiveCItems.map((it) => {
                  const ok = Boolean(checkedIds[it.id]);
                  return (
                    <button
                      key={it.id}
                      type="button"
                      className={`fivec-status-pill ${ok ? 'is-ok' : 'is-missing'}`}
                      onClick={() => togglePrepItem(it.id)}
                      aria-pressed={ok}
                    >
                      <span>{ok ? '✓' : '⚠'}</span>
                      <span>{it.fiveC}</span>
                    </button>
                  );
                })}
              </div>

              <div className="prep-resume-actions">
                {missingItems.length > 0 ? (
                  <>
                    <button
                      type="button"
                      className="prep-resume-btn-primary"
                      onClick={() => {
                        setFiveCReminderOpen(false);
                        setPrepResumePromptHandled(true);
                        navigateTo(targetChecklistPage);
                      }}
                    >
                      🎒 Vérifier ma checklist
                    </button>
                    <button
                      type="button"
                      className="prep-resume-btn-secondary"
                      onClick={() => setFiveCReminderOpen(false)}
                    >
                      Continuer ici
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="prep-resume-btn-primary"
                    onClick={() => setFiveCReminderOpen(false)}
                  >
                    <Check size={16} strokeWidth={3} />
                    Parfait, continuer
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modale d'aide installation iOS / Android (sans backdrop-filter) */}
      {showInstallHelp && (
        <div className="modal-backdrop" onClick={() => setShowInstallHelp(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <strong className="display-font" style={{ fontSize: '1.08rem' }}>
                Installer Bivouac &amp; Braise hors ligne (v{APP_VERSION})
              </strong>
              <button type="button" className="back-btn" onClick={() => setShowInstallHelp(false)}>
                <X size={17} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.88rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
              <div className="card">
                <strong style={{ color: 'var(--text-primary)' }}>Sur iPhone (Safari) :</strong>
                <br />
                1. Touche le bouton <strong>Partager</strong> (carré avec flèche vers le haut) en bas de Safari.
                <br />
                2. Choisis <strong>« Sur l’écran d’accueil »</strong> puis <strong>Ajouter</strong>.
              </div>
              <div className="card">
                <strong style={{ color: 'var(--text-primary)' }}>Sur Android (Chrome) :</strong>
                <br />
                1. Touche le menu <strong>⋮</strong> en haut à droite.
                <br />
                2. Choisis <strong>« Installer l’application »</strong> ou <strong>« Ajouter à l’écran d’accueil »</strong>.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
