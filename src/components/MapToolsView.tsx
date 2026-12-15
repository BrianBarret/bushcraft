import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import type { StyleSpecification } from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  Check,
  ChevronDown,
  Compass,
  Copy,
  Crosshair,
  Download,
  Layers,
  MapPin,
  Moon,
  Mountain,
  Navigation,
  RotateCcw,
  Sun,
  Sunset,
  Trash2,
  X
} from 'lucide-react';
import { Waypoint } from '../types';
import {
  bearingDegrees,
  calculateSolarInfo,
  formatCoordsDMS,
  formatTime,
  haversineDistanceMeters
} from '../utils/solar';

// MapLibre GL JS v6 charge son worker en externe : on fournit l'URL bundlée par Vite
maplibregl.setWorkerUrl(maplibreWorkerUrl);

const TOPO_TILE_TEMPLATE = 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png';
const TOPO_CACHE_NAME = 'topo-map-tiles';
const OFFLINE_ZONES_STORAGE_KEY = 'sylva_offline_zones_v1';
const COMPASS_OFFSET_STORAGE_KEY = 'bivouac_compass_offset_v1';
const MAX_OFFLINE_TILES = 260;

type ToolId = 'waypoint' | 'coords' | 'offline' | 'layers';
type PanelPlacement = 'top' | 'bottom';

interface ZoneBounds {
  west: number;
  south: number;
  east: number;
  north: number;
}

interface OfflineZone {
  id: string;
  name: string;
  lat: number;
  lng: number;
  zoom: number;
  bounds?: ZoneBounds;
  minZ?: number;
  maxZ?: number;
  tilesCount: number;
  sizeMB: number;
  savedAt: string;
}

interface TappedPoint {
  lat: number;
  lng: number;
  placement: PanelPlacement;
  isSelfGps: boolean;
}

// Conversion coordonnées GPS → indices de tuiles Web Mercator (XYZ)
function lng2tile(lng: number, zoom: number): number {
  return Math.floor(((lng + 180) / 360) * Math.pow(2, zoom));
}

function lat2tile(lat: number, zoom: number): number {
  const rad = (lat * Math.PI) / 180;
  return Math.floor(
    ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * Math.pow(2, zoom)
  );
}

function getTileUrlsForBounds(
  west: number,
  south: number,
  east: number,
  north: number,
  minZoom: number,
  maxZoom: number
): string[] {
  const urls: string[] = [];
  for (let z = minZoom; z <= maxZoom; z++) {
    const xMin = Math.max(0, lng2tile(west, z));
    const xMax = Math.min(Math.pow(2, z) - 1, lng2tile(east, z));
    const yMin = Math.max(0, lat2tile(north, z));
    const yMax = Math.min(Math.pow(2, z) - 1, lat2tile(south, z));
    for (let x = xMin; x <= xMax; x++) {
      for (let y = yMin; y <= yMax; y++) {
        urls.push(
          TOPO_TILE_TEMPLATE.replace('{z}', String(z))
            .replace('{x}', String(x))
            .replace('{y}', String(y))
        );
      }
    }
  }
  return urls;
}

function createTopoRasterStyle(): StyleSpecification {
  return {
    version: 8,
    name: 'Topo Rando (OpenTopoMap)',
    sources: {
      opentopo: {
        type: 'raster',
        tiles: [TOPO_TILE_TEMPLATE],
        tileSize: 256,
        maxzoom: 17,
        attribution: '© OpenStreetMap, SRTM | © OpenTopoMap'
      }
    },
    layers: [
      {
        id: 'bg',
        type: 'background',
        paint: { 'background-color': '#0e1711' }
      },
      {
        id: 'opentopo-layer',
        type: 'raster',
        source: 'opentopo',
        minzoom: 0,
        maxzoom: 19
      }
    ]
  };
}

const WAYPOINT_META: Record<Waypoint['type'], { label: string; color: string; emoji: string }> = {
  camp: { label: 'Bivouac', color: '#f59e0b', emoji: '⛺' },
  car: { label: 'Véhicule', color: '#38bdf8', emoji: '🚗' },
  water: { label: 'Eau', color: '#06b6d4', emoji: '💧' },
  shelter: { label: 'Abri', color: '#34d399', emoji: '🛖' },
  poi: { label: 'Repère', color: '#c084fc', emoji: '📍' }
};

const COMPASS_TICK_ANGLES = Array.from({ length: 72 }, (_, i) => i * 5);
const COMPASS_DEGREE_LABELS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const COMPASS_CARDINALS: Array<{ label: string; deg: number; primary?: boolean }> = [
  { label: 'N', deg: 0, primary: true },
  { label: 'E', deg: 90, primary: true },
  { label: 'S', deg: 180, primary: true },
  { label: 'O', deg: 270, primary: true },
  { label: 'NE', deg: 45 },
  { label: 'SE', deg: 135 },
  { label: 'SO', deg: 225 },
  { label: 'NO', deg: 315 }
];

function normalizeDeg(deg: number): number {
  return ((Math.round(deg) % 360) + 360) % 360;
}

function readScreenAngle(): number {
  if (typeof window === 'undefined') return 0;
  const angle =
    window.screen?.orientation?.angle ??
    (window as unknown as { orientation?: number }).orientation ??
    0;
  return typeof angle === 'number' && Number.isFinite(angle) ? angle : 0;
}

function loadCompassOffset(): number {
  try {
    const raw = localStorage.getItem(COMPASS_OFFSET_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isFinite(parsed)) return 0;
    return Math.max(-180, Math.min(180, parsed));
  } catch {
    return 0;
  }
}

function cardinalFromDeg(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  return dirs[Math.round(deg / 45) % 8];
}

function formatDistance(meters: number): string {
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(2)} km`;
}

function formatDurationHM(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h${String(m).padStart(2, '0')}`;
}

function loadOfflineZones(): OfflineZone[] {
  try {
    const raw = localStorage.getItem(OFFLINE_ZONES_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as OfflineZone[]) : [];
  } catch {
    return [];
  }
}

interface Props {
  position: { lat: number; lng: number; accuracy?: number };
  onUpdatePosition: (pos: { lat: number; lng: number; accuracy?: number }) => void;
  waypoints: Waypoint[];
  onAddWaypoint: (wp: Waypoint) => void;
  onDeleteWaypoint: (id: string) => void;
  ephemToggleSignal?: number;
}

export const MapToolsView: React.FC<Props> = ({
  position,
  onUpdatePosition,
  waypoints,
  onAddWaypoint,
  onDeleteWaypoint,
  ephemToggleSignal
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const tapMarkerRef = useRef<maplibregl.Marker | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Carte & mode (Topo par défaut, Vectoriel OSM optionnel en ligne)
  const [mapMode, setMapMode] = useState<'topo' | 'vector'>('topo');
  const [mapStatus, setMapStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  // Interface tout-en-un : 4 outils exclusifs + Éphéméride 1 ligne + Anti-masquage
  const [activeTool, setActiveTool] = useState<ToolId | null>(null);
  const [ephemOpen, setEphemOpen] = useState(false);
  const [tappedPoint, setTappedPoint] = useState<TappedPoint | null>(null);
  const [selectedWpId, setSelectedWpId] = useState<string | null>(null);
  const [selectedWpPlacement, setSelectedWpPlacement] = useState<PanelPlacement>('bottom');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Repères
  const [wpListOpen, setWpListOpen] = useState(false);
  const [newWpName, setNewWpName] = useState('');
  const [newWpType, setNewWpType] = useState<Waypoint['type']>('camp');
  const [copiedCoords, setCopiedCoords] = useState(false);

  // Hors ligne
  const [offlineZones, setOfflineZones] = useState<OfflineZone[]>(() => loadOfflineZones());
  const [zonesListOpen, setZonesListOpen] = useState(false);
  const [zoneNameInput, setZoneNameInput] = useState('');
  const [downloadProgress, setDownloadProgress] = useState<{
    done: number;
    total: number;
    bytes: number;
  } | null>(null);
  const [offlineEstimate, setOfflineEstimate] = useState<{
    tiles: number;
    estMB: number;
    zoom: number;
    tooWide: boolean;
    tooZoomedOut: boolean;
  } | null>(null);

  // Boussole & SOS
  const [sosActive, setSosActive] = useState(false);
  const [sosFlashOn, setSosFlashOn] = useState(false);
  const [heading, setHeading] = useState<number | null>(null);
  const [compassOpen, setCompassOpen] = useState(false);
  const [compassSource, setCompassSource] = useState<'none' | 'magnetic' | 'relative'>('none');
  const [compassPermError, setCompassPermError] = useState<string | null>(null);
  const [compassOffsetDeg, setCompassOffsetDeg] = useState<number>(() => loadCompassOffset());
  const [compassTargetWpId, setCompassTargetWpId] = useState<string>('');
  const [manualDemoDeg, setManualDemoDeg] = useState<number>(0);

  // Refs pour éviter les closures périmées dans les callbacks MapLibre
  const activeToolRef = useRef<ToolId | null>(activeTool);
  const ephemOpenRef = useRef<boolean>(ephemOpen);
  const selectedWpIdRef = useRef<string | null>(selectedWpId);
  activeToolRef.current = activeTool;
  ephemOpenRef.current = ephemOpen;
  selectedWpIdRef.current = selectedWpId;

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Dépliage de l'éphéméride depuis la pilule Coucher du pied de page
  const prevEphemSignalRef = useRef(ephemToggleSignal);
  useEffect(() => {
    if (ephemToggleSignal !== undefined && ephemToggleSignal !== prevEphemSignalRef.current) {
      prevEphemSignalRef.current = ephemToggleSignal;
      setEphemOpen((o) => !o);
    }
  }, [ephemToggleSignal]);

  const calibratedHeading = useMemo(
    () => (heading !== null ? normalizeDeg(heading + compassOffsetDeg) : null),
    [heading, compassOffsetDeg]
  );

  const displayHeading = calibratedHeading ?? manualDemoDeg;
  const visualHeadingRef = useRef<number>(displayHeading);
  const [visualHeading, setVisualHeading] = useState<number>(displayHeading);

  useEffect(() => {
    const prevNorm = ((visualHeadingRef.current % 360) + 360) % 360;
    const shortestDelta = ((displayHeading - prevNorm + 540) % 360) - 180;
    const next = visualHeadingRef.current + shortestDelta;
    visualHeadingRef.current = next;
    setVisualHeading(next);
  }, [displayHeading]);

  useEffect(() => {
    try {
      localStorage.setItem(COMPASS_OFFSET_STORAGE_KEY, String(compassOffsetDeg));
    } catch {
      // ignore storage errors
    }
  }, [compassOffsetDeg]);

  useEffect(() => {
    try {
      localStorage.setItem(OFFLINE_ZONES_STORAGE_KEY, JSON.stringify(offlineZones));
    } catch {
      // ignore quota errors
    }
  }, [offlineZones]);

  const adjustCompassOffset = (delta: number) => {
    setCompassOffsetDeg((prev) => {
      if (delta === 0) return 0;
      return ((prev + delta + 180) % 360 + 360) % 360 - 180;
    });
  };

  const requestCompassPermission = async () => {
    const devOri = window.DeviceOrientationEvent as unknown as
      | { requestPermission?: () => Promise<'granted' | 'denied'> }
      | undefined;
    if (typeof devOri?.requestPermission === 'function') {
      try {
        const res = await devOri.requestPermission();
        if (res === 'granted') {
          setCompassPermError(null);
        } else {
          setCompassPermError('Accès capteur boussole refusé.');
        }
      } catch {
        setCompassPermError('Autorisation capteur requise.');
      }
    }
  };

  const openCompass = () => {
    setCompassOpen(true);
    void requestCompassPermission();
  };

  const selectedTargetWp = useMemo(
    () => waypoints.find((wp) => wp.id === compassTargetWpId) ?? null,
    [waypoints, compassTargetWpId]
  );

  const selectedMapWp = useMemo(
    () => (selectedWpId ? waypoints.find((wp) => wp.id === selectedWpId) ?? null : null),
    [waypoints, selectedWpId]
  );

  const cycleTargetWaypoint = () => {
    if (waypoints.length === 0) return;
    if (!compassTargetWpId) {
      setCompassTargetWpId(waypoints[0].id);
      return;
    }
    const idx = waypoints.findIndex((wp) => wp.id === compassTargetWpId);
    if (idx === -1 || idx === waypoints.length - 1) {
      setCompassTargetWpId('');
    } else {
      setCompassTargetWpId(waypoints[idx + 1].id);
    }
  };

  const solar = useMemo(
    () => calculateSolarInfo(position.lat, position.lng, new Date()),
    [position.lat, position.lng]
  );

  const dayProgressPct = useMemo(() => {
    if (!solar.sunrise || !solar.sunset) return 50;
    const total = solar.sunset.getTime() - solar.sunrise.getTime();
    if (total <= 0) return 50;
    const elapsed = Date.now() - solar.sunrise.getTime();
    return Math.max(0, Math.min(100, Math.round((elapsed / total) * 100)));
  }, [solar.sunrise, solar.sunset]);

  // Boussole via deviceorientationabsolute / webkitCompassHeading / orientation relative
  useEffect(() => {
    let hasAbsolute = false;

    const handleAbsolute = (e: DeviceOrientationEvent) => {
      const webkitHeading = (e as unknown as { webkitCompassHeading?: number }).webkitCompassHeading;
      if (typeof webkitHeading === 'number' && Number.isFinite(webkitHeading)) {
        hasAbsolute = true;
        setCompassSource('magnetic');
        setHeading(normalizeDeg(webkitHeading));
      } else if (typeof e.alpha === 'number' && Number.isFinite(e.alpha)) {
        hasAbsolute = true;
        setCompassSource('magnetic');
        setHeading(normalizeDeg(360 - e.alpha + readScreenAngle()));
      }
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      const webkitHeading = (e as unknown as { webkitCompassHeading?: number }).webkitCompassHeading;
      if (typeof webkitHeading === 'number' && Number.isFinite(webkitHeading)) {
        hasAbsolute = true;
        setCompassSource('magnetic');
        setHeading(normalizeDeg(webkitHeading));
        return;
      }
      if (e.absolute === true && typeof e.alpha === 'number' && Number.isFinite(e.alpha)) {
        hasAbsolute = true;
        setCompassSource('magnetic');
        setHeading(normalizeDeg(360 - e.alpha + readScreenAngle()));
        return;
      }
      if (!hasAbsolute && typeof e.alpha === 'number' && Number.isFinite(e.alpha)) {
        setCompassSource('relative');
        setHeading(normalizeDeg(360 - e.alpha + readScreenAngle()));
      }
    };

    window.addEventListener('deviceorientationabsolute', handleAbsolute as EventListener, true);
    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => {
      window.removeEventListener('deviceorientationabsolute', handleAbsolute as EventListener, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, []);

  // SOS Morse Visual Beacon (... --- ...)
  useEffect(() => {
    if (!sosActive) {
      setSosFlashOn(false);
      return;
    }
    const pattern: [boolean, number][] = [
      [true, 180], [false, 180], [true, 180], [false, 180], [true, 180], [false, 420],
      [true, 520], [false, 180], [true, 520], [false, 180], [true, 520], [false, 420],
      [true, 180], [false, 180], [true, 180], [false, 180], [true, 180], [false, 1200]
    ];
    let idx = 0;
    let timer = 0;
    const tick = () => {
      const [on, dur] = pattern[idx];
      setSosFlashOn(on);
      idx = (idx + 1) % pattern.length;
      timer = window.setTimeout(tick, dur);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [sosActive]);

  // Calcul des bornes exactes du cadre de visée hors ligne
  const computeViewfinderData = useCallback((map: maplibregl.Map) => {
    const el = mapContainerRef.current;
    const currentZoom = Math.round(map.getZoom());
    const minZ = Math.max(10, currentZoom - 2);
    const maxZ = Math.min(15, Math.max(14, currentZoom + 1));

    let bounds: ZoneBounds;
    if (el && el.clientWidth > 120 && el.clientHeight > 280) {
      const nw = map.unproject([16, 56]);
      const se = map.unproject([el.clientWidth - 58, el.clientHeight - 184]);
      bounds = {
        west: Math.min(nw.lng, se.lng),
        east: Math.max(nw.lng, se.lng),
        south: Math.min(nw.lat, se.lat),
        north: Math.max(nw.lat, se.lat)
      };
    } else {
      const b = map.getBounds();
      bounds = {
        west: b.getWest(),
        south: b.getSouth(),
        east: b.getEast(),
        north: b.getNorth()
      };
    }

    const urls =
      currentZoom < 10
        ? []
        : getTileUrlsForBounds(bounds.west, bounds.south, bounds.east, bounds.north, minZ, maxZ);

    return {
      bounds,
      minZ,
      maxZ,
      currentZoom,
      urls,
      estMB: Number(((urls.length * 26) / 1024).toFixed(1))
    };
  }, []);

  const refreshOfflineEstimate = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    const data = computeViewfinderData(map);
    setOfflineEstimate({
      tiles: data.urls.length,
      estMB: data.estMB,
      zoom: data.currentZoom,
      tooZoomedOut: data.currentZoom < 10,
      tooWide: data.urls.length > MAX_OFFLINE_TILES
    });
  }, [computeViewfinderData]);

  // Synchronisation de la ligne pointillée de cap sur MapLibre
  const syncBearingLine = useCallback(
    (map: maplibregl.Map) => {
      if (!map.isStyleLoaded()) return;

      let target: { lat: number; lng: number } | null = null;
      if (selectedMapWp) {
        target = { lat: selectedMapWp.lat, lng: selectedMapWp.lng };
      } else if (tappedPoint && !tappedPoint.isSelfGps && activeTool === 'coords') {
        target = { lat: tappedPoint.lat, lng: tappedPoint.lng };
      }

      const data: Parameters<maplibregl.GeoJSONSource['setData']>[0] = target
        ? {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                properties: {},
                geometry: {
                  type: 'LineString',
                  coordinates: [
                    [position.lng, position.lat],
                    [target.lng, target.lat]
                  ]
                }
              }
            ]
          }
        : { type: 'FeatureCollection', features: [] };

      const existing = map.getSource('bearing-line-src') as maplibregl.GeoJSONSource | undefined;
      if (existing) {
        existing.setData(data);
      } else {
        map.addSource('bearing-line-src', { type: 'geojson', data });
        map.addLayer({
          id: 'bearing-line-layer',
          type: 'line',
          source: 'bearing-line-src',
          paint: {
            'line-color': '#1d6fd1',
            'line-width': 3,
            'line-dasharray': [2.2, 1.8]
          }
        });
      }
    },
    [position.lat, position.lng, tappedPoint, selectedMapWp, activeTool]
  );

  // Initialisation & changement de style MapLibre GL JS (en conservant centre/zoom)
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;
    setMapStatus('loading');

    const prevMap = mapRef.current;
    const initialCenter: [number, number] = prevMap
      ? [prevMap.getCenter().lng, prevMap.getCenter().lat]
      : [position.lng, position.lat];
    const initialZoom = prevMap ? prevMap.getZoom() : 13;

    const initialStyle: string | StyleSpecification =
      mapMode === 'vector'
        ? 'https://tiles.openfreemap.org/styles/liberty'
        : createTopoRasterStyle();

    const map = new maplibregl.Map({
      container,
      style: initialStyle,
      center: initialCenter,
      zoom: initialZoom,
      attributionControl: false
    });

    map.addControl(new maplibregl.ScaleControl({ maxWidth: 96, unit: 'metric' }), 'bottom-left');

    map.on('load', () => {
      map.resize();
      setMapStatus('ready');
      syncBearingLine(map);
      refreshOfflineEstimate();
    });

    map.on('moveend', refreshOfflineEstimate);
    map.on('zoomend', refreshOfflineEstimate);

    map.on('error', () => {
      if (mapMode === 'vector' && !navigator.onLine) {
        setMapMode('topo');
        showToast('Hors ligne : bascule sur Topo / Rando');
      } else if (mapMode === 'vector') {
        setMapStatus('error');
      }
    });

    map.on('click', (e: maplibregl.MapMouseEvent) => {
      if (ephemOpenRef.current) {
        setEphemOpen(false);
        return;
      }
      if (selectedWpIdRef.current) {
        setSelectedWpId(null);
        return;
      }
      if (activeToolRef.current === 'layers') {
        setActiveTool(null);
        return;
      }
      if (activeToolRef.current === 'offline') {
        return;
      }
      if (!activeToolRef.current) {
        setActiveTool('coords');
      }

      const h = mapContainerRef.current?.clientHeight ?? 600;
      const placement: PanelPlacement = e.point.y >= h * 0.48 ? 'top' : 'bottom';
      setWpListOpen(false);
      setTappedPoint({
        lat: e.lngLat.lat,
        lng: e.lngLat.lng,
        placement,
        isSelfGps: false
      });
    });

    mapRef.current = map;

    const ro = new ResizeObserver(() => {
      map.resize();
    });
    ro.observe(container);

    return () => {
      ro.disconnect();
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      tapMarkerRef.current?.remove();
      tapMarkerRef.current = null;
      map.remove();
      if (mapRef.current === map) {
        mapRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapMode]);

  useEffect(() => {
    const map = mapRef.current;
    if (map) {
      syncBearingLine(map);
    }
  }, [syncBearingLine]);

  useEffect(() => {
    if (activeTool === 'offline' && !zonesListOpen) {
      refreshOfflineEstimate();
    }
  }, [activeTool, zonesListOpen, refreshOfflineEstimate]);

  // Mise à jour des marqueurs (Position GPS + Waypoints cliquables)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const userEl = document.createElement('div');
    userEl.style.width = '18px';
    userEl.style.height = '18px';
    userEl.style.borderRadius = '50%';
    userEl.style.background = '#38bdf8';
    userEl.style.border = '3px solid #ffffff';
    userEl.style.boxShadow = '0 0 0 6px rgba(56,189,248,0.26), 0 0 12px rgba(56,189,248,0.9)';
    const userMarker = new maplibregl.Marker({ element: userEl })
      .setLngLat([position.lng, position.lat])
      .addTo(map);
    markersRef.current.push(userMarker);

    waypoints.forEach((wp) => {
      const meta = WAYPOINT_META[wp.type];
      const isSelected = wp.id === selectedWpId;
      const el = document.createElement('div');
      el.style.display = 'flex';
      el.style.alignItems = 'center';
      el.style.gap = '4px';
      el.style.padding = '3px 8px';
      el.style.borderRadius = '999px';
      el.style.background = '#0c120e';
      el.style.border = `2px solid ${meta.color}`;
      el.style.color = '#eff5f0';
      el.style.fontSize = '12px';
      el.style.fontWeight = '700';
      el.style.whiteSpace = 'nowrap';
      el.style.cursor = 'pointer';
      el.style.boxShadow = isSelected
        ? `0 0 0 4px rgba(245,158,11,0.45), 0 4px 12px rgba(0,0,0,0.5)`
        : '0 4px 12px rgba(0,0,0,0.45)';
      el.textContent = `${meta.emoji} ${wp.name}`;

      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const h = mapContainerRef.current?.clientHeight ?? 600;
        const pt = map.project([wp.lng, wp.lat]);
        const placement: PanelPlacement = pt.y >= h * 0.48 ? 'top' : 'bottom';
        setSelectedWpPlacement(placement);
        setSelectedWpId(wp.id);
        setTappedPoint(null);
        setEphemOpen(false);
        setWpListOpen(false);
        setZonesListOpen(false);
        if (activeToolRef.current === 'offline' || activeToolRef.current === 'layers') {
          setActiveTool(null);
        }
      });

      const m = new maplibregl.Marker({ element: el })
        .setLngLat([wp.lng, wp.lat])
        .addTo(map);
      markersRef.current.push(m);
    });
  }, [waypoints, position, mapMode, selectedWpId]);

  // Marqueur pulsant au point touché
  useEffect(() => {
    const map = mapRef.current;
    tapMarkerRef.current?.remove();
    tapMarkerRef.current = null;
    if (!map || !tappedPoint || tappedPoint.isSelfGps) return;
    if (activeTool !== 'coords' && activeTool !== 'waypoint') return;

    const pin = document.createElement('div');
    pin.className = `tap-pin-pulse ${activeTool === 'coords' ? 'is-coords' : ''}`;
    const dot = document.createElement('span');
    dot.className = 'tap-pin-dot';
    pin.appendChild(dot);

    tapMarkerRef.current = new maplibregl.Marker({ element: pin })
      .setLngLat([tappedPoint.lng, tappedPoint.lat])
      .addTo(map);
  }, [tappedPoint, activeTool, mapMode]);

  const requestGPS = () => {
    if (!navigator.geolocation) {
      showToast('Géolocalisation non supportée');
      return;
    }
    showToast('Recherche du signal GPS…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: Math.round(pos.coords.accuracy)
        };
        onUpdatePosition(next);
        mapRef.current?.flyTo({ center: [next.lng, next.lat], zoom: 14 });
        showToast(`GPS verrouillé (±${next.accuracy} m)`);
      },
      () => {
        showToast('Accès GPS refusé ou indisponible');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const selectSelfGpsPoint = () => {
    const map = mapRef.current;
    const h = mapContainerRef.current?.clientHeight ?? 600;
    let placement: PanelPlacement = 'bottom';
    if (map) {
      const pt = map.project([position.lng, position.lat]);
      if (pt.y >= 40 && pt.y <= h - 40 && pt.x >= 0 && pt.x <= (mapContainerRef.current?.clientWidth ?? 400)) {
        placement = pt.y >= h * 0.48 ? 'top' : 'bottom';
      } else {
        map.flyTo({ center: [position.lng, position.lat], zoom: Math.max(map.getZoom(), 14) });
      }
    }
    setTappedPoint({
      lat: position.lat,
      lng: position.lng,
      placement,
      isSelfGps: true
    });
  };

  const handleSelectTool = (tool: ToolId) => {
    setEphemOpen(false);
    setSelectedWpId(null);
    setWpListOpen(false);
    setZonesListOpen(false);

    if (activeTool === tool) {
      setActiveTool(null);
      setTappedPoint(null);
      return;
    }

    setActiveTool(tool);
    if (tool === 'offline') {
      setTappedPoint(null);
      // Choix 1 validé : bascule automatique en Topo dès l'ouverture de Hors ligne
      if (mapMode !== 'topo') {
        setMapMode('topo');
        showToast('Mode Topo activé pour le hors ligne');
      }
    } else if (tool === 'layers') {
      setTappedPoint(null);
    }
  };

  // Téléchargement de la zone cadrée dans le cache hors ligne
  const handleDownloadCurrentArea = async () => {
    const map = mapRef.current;
    if (!map) return;

    if (!('caches' in window)) {
      showToast('Stockage hors ligne non supporté');
      return;
    }

    if (!navigator.onLine) {
      showToast('Connecte-toi en Wi-Fi / 4G pour télécharger');
      return;
    }

    if (mapMode !== 'topo') {
      setMapMode('topo');
    }

    const { bounds, minZ, maxZ, currentZoom, urls } = computeViewfinderData(map);

    if (currentZoom < 10) {
      showToast('Zoome sur ton secteur (zoom ≥ 10)');
      return;
    }

    if (urls.length > MAX_OFFLINE_TILES) {
      showToast(`Zone trop large (${urls.length} tuiles · max ${MAX_OFFLINE_TILES})`);
      return;
    }

    setDownloadProgress({ done: 0, total: urls.length, bytes: 0 });

    try {
      const cache = await caches.open(TOPO_CACHE_NAME);
      let done = 0;
      let totalBytes = 0;
      const batchSize = 4;

      for (let i = 0; i < urls.length; i += batchSize) {
        const batch = urls.slice(i, i + batchSize);
        await Promise.all(
          batch.map(async (url) => {
            try {
              const existing = await cache.match(url);
              if (existing) {
                const blob = await existing.clone().blob();
                totalBytes += blob.size;
              } else {
                const res = await fetch(url, { mode: 'cors' });
                if (res.ok) {
                  const blob = await res.clone().blob();
                  totalBytes += blob.size;
                  await cache.put(url, res);
                }
              }
            } catch {
              // ignore individual failed tile
            } finally {
              done += 1;
              setDownloadProgress({ done, total: urls.length, bytes: totalBytes });
            }
          })
        );
      }

      const center = map.getCenter();
      const sizeMB = Number((totalBytes / (1024 * 1024)).toFixed(1));
      const zoneLabel =
        zoneNameInput.trim() || `Secteur ${center.lat.toFixed(3)}, ${center.lng.toFixed(3)}`;

      const newZone: OfflineZone = {
        id: `zone-${Date.now()}`,
        name: zoneLabel,
        lat: center.lat,
        lng: center.lng,
        zoom: currentZoom,
        bounds,
        minZ,
        maxZ,
        tilesCount: urls.length,
        sizeMB: Math.max(0.1, sizeMB),
        savedAt: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })
      };

      setOfflineZones((prev) => [newZone, ...prev]);
      setZoneNameInput('');
      setDownloadProgress(null);
      showToast(`Zone « ${zoneLabel} » prête hors ligne (${newZone.sizeMB} Mo)`);
    } catch {
      setDownloadProgress(null);
      showToast('Erreur pendant le téléchargement');
    }
  };

  // Suppression individuelle d'une zone (ne supprime que les tuiles propres à cette zone)
  const handleDeleteOfflineZone = async (zone: OfflineZone) => {
    const remaining = offlineZones.filter((z) => z.id !== zone.id);

    if ('caches' in window && zone.bounds) {
      try {
        const cache = await caches.open(TOPO_CACHE_NAME);
        const keepSet = new Set<string>();
        remaining.forEach((other) => {
          if (other.bounds) {
            const keptUrls = getTileUrlsForBounds(
              other.bounds.west,
              other.bounds.south,
              other.bounds.east,
              other.bounds.north,
              other.minZ ?? 10,
              other.maxZ ?? 15
            );
            keptUrls.forEach((u) => keepSet.add(u));
          }
        });

        const urlsToRemove = getTileUrlsForBounds(
          zone.bounds.west,
          zone.bounds.south,
          zone.bounds.east,
          zone.bounds.north,
          zone.minZ ?? 10,
          zone.maxZ ?? 15
        );

        await Promise.all(
          urlsToRemove
            .filter((url) => !keepSet.has(url))
            .map((url) => cache.delete(url))
        );
      } catch {
        // ignore cache delete errors
      }
    }

    setOfflineZones(remaining);
    showToast(`Zone « ${zone.name} » supprimée`);
  };

  const handleClearOfflineCache = async () => {
    if ('caches' in window) {
      await caches.delete(TOPO_CACHE_NAME);
    }
    setOfflineZones([]);
    showToast('Toutes les zones hors ligne supprimées');
  };

  const handleSaveWaypoint = () => {
    const target = tappedPoint ?? { lat: position.lat, lng: position.lng };
    const name = newWpName.trim() || WAYPOINT_META[newWpType].label;
    onAddWaypoint({
      id: `wp-${Date.now()}`,
      name,
      type: newWpType,
      lat: target.lat,
      lng: target.lng,
      createdAt: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    });
    setNewWpName('');
    setTappedPoint(null);
    showToast(`Repère « ${name} » enregistré !`);
  };

  const copyTargetCoords = (lat: number, lng: number) => {
    const txt = `${lat.toFixed(5)}, ${lng.toFixed(5)} (${formatCoordsDMS(lat, lng)})`;
    navigator.clipboard?.writeText(txt);
    setCopiedCoords(true);
    showToast('Coordonnées copiées (WGS84 + 112)');
    window.setTimeout(() => setCopiedCoords(false), 1600);
  };

  // Détermine si un panneau contextuel est ancré en haut (pour dégager le rail rapide GPS/Boussole/SOS)
  const isTopSmartPanelOpen = Boolean(
    (selectedMapWp && selectedWpPlacement === 'top') ||
      (tappedPoint &&
        tappedPoint.placement === 'top' &&
        (activeTool === 'coords' || (activeTool === 'waypoint' && !wpListOpen)))
  );

  const totalOfflineMB = useMemo(
    () => offlineZones.reduce((acc, z) => acc + z.sizeMB, 0).toFixed(1),
    [offlineZones]
  );

  return (
    <div className="map-stage">
      {/* Carte MapLibre plein écran */}
      <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />

      {/* État chargement / erreur */}
      {mapStatus === 'loading' && (
        <div
          style={{
            position: 'absolute',
            top: 52,
            left: 10,
            zIndex: 14,
            padding: '5px 10px',
            borderRadius: 999,
            background: 'var(--float-bg)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.74rem',
            color: 'var(--text-primary)',
            pointerEvents: 'none'
          }}
        >
          Chargement de la carte…
        </div>
      )}

      {mapStatus === 'error' && (
        <div
          className="smart-panel pos-top"
          style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <span style={{ fontSize: 12, fontWeight: 700 }}>Carte routière indisponible hors ligne.</span>
          <button
            type="button"
            className="map-chip-btn is-primary"
            onClick={() => setMapMode('topo')}
          >
            Passer en Topo
          </button>
        </div>
      )}

      {/* 1. PILULE ÉPHÉMÉRIDE ULTRA-COMPACTE (1 ligne en haut, dépliable) */}
      <div className="ephem-bar-wrap">
        <button
          type="button"
          className="ephem-pill"
          onClick={() => setEphemOpen((o) => !o)}
          aria-expanded={ephemOpen}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              minWidth: 0,
              overflow: 'hidden',
              whiteSpace: 'nowrap'
            }}
          >
            <span>☀️ {formatTime(solar.sunrise)}</span>
            <span style={{ opacity: 0.45 }}>·</span>
            <span style={{ color: 'var(--accent-amber)' }}>🌅 {formatTime(solar.sunset)}</span>
            <span style={{ opacity: 0.78, fontWeight: 600 }}>
              (
              {solar.isDaylight && solar.minutesUntilSunset !== null && solar.minutesUntilSunset > 0
                ? formatDurationHM(solar.minutesUntilSunset)
                : 'Nuit'}
              )
            </span>
            <span style={{ opacity: 0.45 }}>·</span>
            <span>🌔 {solar.moonIllumination}%</span>
          </span>
          <ChevronDown
            size={15}
            style={{
              flexShrink: 0,
              transform: ephemOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.16s ease'
            }}
          />
        </button>

        {ephemOpen && (
          <div className="ephem-drawer">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
              <strong style={{ fontSize: 13 }}>Éphéméride solaire &amp; lunaire</strong>
              <span className="badge badge-amber" style={{ fontSize: 12, padding: '2px 8px' }}>
                {solar.isDaylight && solar.minutesUntilSunset !== null && solar.minutesUntilSunset > 0
                  ? `Nuit dans ${formatDurationHM(solar.minutesUntilSunset)}`
                  : 'Nuit en cours'}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ height: 7, borderRadius: 999, background: 'var(--bg-elevated)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${dayProgressPct}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, var(--accent-emerald), var(--accent-amber))',
                    borderRadius: 999
                  }}
                />
              </div>
              <div
                className="mono"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 12,
                  color: 'var(--text-muted)'
                }}
              >
                <span>Lever {formatTime(solar.sunrise)}</span>
                <span>Coucher {formatTime(solar.sunset)}</span>
                <span>Nuit {formatTime(solar.civilDusk)}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 6, fontSize: 12 }}>
              <div style={{ background: 'var(--bg-elevated)', padding: '6px 8px', borderRadius: 10 }}>
                <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Sunset size={12} /> Crépuscule civil
                </div>
                <div className="mono" style={{ fontWeight: 800, marginTop: 2 }}>
                  {formatTime(solar.civilDusk)} (nuit noire)
                </div>
              </div>
              <div style={{ background: 'var(--bg-elevated)', padding: '6px 8px', borderRadius: 10 }}>
                <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Moon size={12} /> Lune ({solar.moonIllumination}%)
                </div>
                <div style={{ fontWeight: 800, marginTop: 2 }}>{solar.moonPhaseName}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. RAIL RAPIDE DROIT : GPS, BOUSSOLE, SOS */}
      <div className={`quick-rail ${ephemOpen || isTopSmartPanelOpen ? 'is-hidden' : ''}`}>
        <button type="button" className="quick-fab" onClick={requestGPS} title="Ma position GPS">
          <Crosshair size={18} color="var(--accent-sky)" />
        </button>
        <button type="button" className="quick-fab" onClick={openCompass} title="Ouvrir la boussole">
          <Compass size={16} color="var(--accent-amber)" />
          {calibratedHeading !== null && (
            <span className="mono" style={{ fontSize: 11, marginTop: 1 }}>
              {calibratedHeading}°
            </span>
          )}
        </button>
        <button type="button" className="quick-fab is-sos" onClick={() => setSosActive(true)} title="Balise SOS Morse">
          SOS
        </button>
      </div>

      {/* 3. CADRE VISUEL DE TÉLÉCHARGEMENT HORS LIGNE */}
      {activeTool === 'offline' && !zonesListOpen && (
        <div className="offline-viewfinder">
          <span className="offline-vf-badge">
            {offlineEstimate
              ? offlineEstimate.tooZoomedOut
                ? 'Zoome un peu sur ta forêt (zoom ≥ 10)'
                : offlineEstimate.tooWide
                  ? `Zone trop large (${offlineEstimate.tiles} tuiles · max ${MAX_OFFLINE_TILES})`
                  : `Zone cadrée · ~${offlineEstimate.tiles} tuiles · ~${offlineEstimate.estMB} Mo`
              : 'Cadre ta forêt ici'}
          </span>
        </div>
      )}

      {/* 4. TOAST DISCRET */}
      {toastMsg && <div className="map-toast">{toastMsg}</div>}

      {/* 5. PANNEAUX CONTEXTUELS ANTI-MASQUAGE (Auto Haut / Bas) */}
      {/* 5A. Repère existant touché directement sur la carte */}
      {selectedMapWp && (
        <div className={`smart-panel ${selectedWpPlacement === 'top' ? 'pos-top' : 'pos-bottom'}`}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
            <strong style={{ fontSize: 13 }}>
              {WAYPOINT_META[selectedMapWp.type].emoji} {selectedMapWp.name}
            </strong>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <button
                type="button"
                className="map-chip-btn"
                onClick={() =>
                  mapRef.current?.flyTo({ center: [selectedMapWp.lng, selectedMapWp.lat], zoom: 15 })
                }
                title="Centrer sur ce repère"
              >
                <Navigation size={13} />
              </button>
              <button
                type="button"
                className="map-chip-btn"
                onClick={() => setSelectedWpId(null)}
                aria-label="Fermer"
                style={{ padding: '4px 8px' }}
              >
                <X size={14} />
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              background: 'var(--bg-elevated)',
              padding: '7px 9px',
              borderRadius: 10,
              fontSize: 12
            }}
          >
            <div className="mono" style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 800 }}>
                {formatDistance(
                  haversineDistanceMeters(position.lat, position.lng, selectedMapWp.lat, selectedMapWp.lng)
                )}{' '}
                · Cap{' '}
                {Math.round(
                  bearingDegrees(position.lat, position.lng, selectedMapWp.lat, selectedMapWp.lng)
                )}
                °{' '}
                {cardinalFromDeg(
                  Math.round(
                    bearingDegrees(position.lat, position.lng, selectedMapWp.lat, selectedMapWp.lng)
                  )
                )}
              </div>
              <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                {selectedMapWp.lat.toFixed(5)}, {selectedMapWp.lng.toFixed(5)}
              </div>
            </div>
            <button
              type="button"
              className="map-chip-btn is-danger"
              onClick={() => {
                const name = selectedMapWp.name;
                onDeleteWaypoint(selectedMapWp.id);
                setSelectedWpId(null);
                showToast(`Repère « ${name} » supprimé`);
              }}
            >
              <Trash2 size={14} /> Supprimer
            </button>
          </div>
        </div>
      )}

      {/* 5B. Outil REPÈRES */}
      {!selectedMapWp && activeTool === 'waypoint' && (
        <>
          {wpListOpen ? (
            <div className="smart-panel pos-bottom">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                <strong style={{ fontSize: 13 }}>📍 Mes repères ({waypoints.length})</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <button
                    type="button"
                    className="map-chip-btn is-primary"
                    onClick={() => setWpListOpen(false)}
                  >
                    + Nouveau
                  </button>
                  <button
                    type="button"
                    className="map-chip-btn"
                    onClick={() => {
                      setWpListOpen(false);
                      setActiveTool(null);
                    }}
                    aria-label="Fermer"
                    style={{ padding: '4px 8px' }}
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              {waypoints.length === 0 ? (
                <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', padding: '10px 0' }}>
                  Aucun repère enregistré. Touche la carte pour en poser un.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, maxHeight: 185, overflowY: 'auto' }}>
                  {waypoints.map((wp) => {
                    const meta = WAYPOINT_META[wp.type];
                    const dist = haversineDistanceMeters(position.lat, position.lng, wp.lat, wp.lng);
                    const brg = Math.round(bearingDegrees(position.lat, position.lng, wp.lat, wp.lng));
                    return (
                      <div
                        key={wp.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 6,
                          background: 'var(--bg-elevated)',
                          padding: '6px 9px',
                          borderRadius: 10
                        }}
                      >
                        <div
                          style={{ minWidth: 0, flex: 1, cursor: 'pointer' }}
                          onClick={() => {
                            setWpListOpen(false);
                            setActiveTool(null);
                            mapRef.current?.flyTo({ center: [wp.lng, wp.lat], zoom: 15 });
                          }}
                        >
                          <div
                            style={{
                              fontSize: 12,
                              fontWeight: 800,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {meta.emoji} {wp.name}
                          </div>
                          <div className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                            {formatDistance(dist)} · Cap {brg}° {cardinalFromDeg(brg)}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="map-chip-btn"
                          onClick={() => {
                            setWpListOpen(false);
                            setActiveTool(null);
                            mapRef.current?.flyTo({ center: [wp.lng, wp.lat], zoom: 15 });
                          }}
                          aria-label="Centrer"
                          style={{ padding: '5px 8px' }}
                        >
                          <Navigation size={13} />
                        </button>
                        <button
                          type="button"
                          className="map-chip-btn is-danger"
                          onClick={() => {
                            onDeleteWaypoint(wp.id);
                            showToast(`Repère « ${wp.name} » supprimé`);
                          }}
                          aria-label="Supprimer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : !tappedPoint ? (
            <div className="smart-panel pos-bottom">
              <div className="tap-invite-banner">
                <span style={{ fontSize: 19, lineHeight: 1 }}>👆</span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, lineHeight: 1.2 }}>
                    Touche n’importe où sur la carte
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                    pour poser un repère à cet endroit
                  </div>
                </div>
                <button
                  type="button"
                  className="map-chip-btn"
                  onClick={() => setActiveTool(null)}
                  aria-label="Fermer"
                  style={{ padding: '4px 8px' }}
                >
                  <X size={14} />
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 6 }}>
                <button type="button" className="map-chip-btn" onClick={selectSelfGpsPoint}>
                  🎯 Ou sur ma position GPS
                </button>
                <button type="button" className="map-chip-btn" onClick={() => setWpListOpen(true)}>
                  📋 Liste ({waypoints.length})
                </button>
              </div>
            </div>
          ) : (
            <div className={`smart-panel ${tappedPoint.placement === 'top' ? 'pos-top' : 'pos-bottom'}`}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                <strong style={{ fontSize: 13 }}>
                  {tappedPoint.isSelfGps ? '🎯 Repère sur ma position' : '📍 Nouveau repère ici'}
                </strong>
                <button
                  type="button"
                  className="map-chip-btn"
                  onClick={() => setTappedPoint(null)}
                  aria-label="Annuler"
                  style={{ padding: '4px 8px' }}
                >
                  <X size={14} />
                </button>
              </div>

              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                {Object.entries(WAYPOINT_META).map(([k, v]) => (
                  <button
                    key={k}
                    type="button"
                    className={`map-type-chip ${newWpType === k ? 'active' : ''}`}
                    onClick={() => setNewWpType(k as Waypoint['type'])}
                  >
                    <span>{v.emoji}</span>
                    <span>{v.label}</span>
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 6 }}>
                <input
                  type="text"
                  className="map-panel-input"
                  placeholder="Nom (ex: Source claire, Camp…)"
                  value={newWpName}
                  onChange={(e) => setNewWpName(e.target.value)}
                />
                <button
                  type="button"
                  className="map-chip-btn is-primary"
                  onClick={handleSaveWaypoint}
                  style={{ whiteSpace: 'nowrap' }}
                >
                  Enregistrer
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* 5C. Outil COORDS */}
      {!selectedMapWp && activeTool === 'coords' && (
        <>
          {!tappedPoint ? (
            <div className="smart-panel pos-bottom">
              <div className="tap-invite-banner is-coords">
                <span style={{ fontSize: 19, lineHeight: 1 }}>👆</span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, lineHeight: 1.2 }}>
                    Touche un point sur la carte
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                    pour lire ses coordonnées GPS &amp; Secours 112
                  </div>
                </div>
                <button
                  type="button"
                  className="map-chip-btn"
                  onClick={() => setActiveTool(null)}
                  aria-label="Fermer"
                  style={{ padding: '4px 8px' }}
                >
                  <X size={14} />
                </button>
              </div>

              <button type="button" className="map-chip-btn" onClick={selectSelfGpsPoint}>
                🎯 Ou afficher ma position actuelle (112)
              </button>
            </div>
          ) : (
            <div className={`smart-panel ${tappedPoint.placement === 'top' ? 'pos-top' : 'pos-bottom'}`}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: 'var(--accent-sky)',
                      display: 'inline-block'
                    }}
                  />
                  {tappedPoint.isSelfGps ? 'Ma position GPS' : 'Point touché'}
                </span>
                <button
                  type="button"
                  className="map-chip-btn"
                  onClick={() => setTappedPoint(null)}
                  aria-label="Fermer"
                  style={{ padding: '4px 8px' }}
                >
                  <X size={14} />
                </button>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr auto',
                  gap: 6,
                  alignItems: 'center',
                  background: 'var(--bg-elevated)',
                  padding: '7px 9px',
                  borderRadius: 10
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div className="mono" style={{ fontSize: 13, fontWeight: 800 }}>
                    {tappedPoint.lat.toFixed(5)}, {tappedPoint.lng.toFixed(5)}
                  </div>
                  <div className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                    112 : {formatCoordsDMS(tappedPoint.lat, tappedPoint.lng)}
                  </div>
                </div>
                <button
                  type="button"
                  className={`map-chip-btn ${copiedCoords ? 'is-primary' : ''}`}
                  onClick={() => copyTargetCoords(tappedPoint.lat, tappedPoint.lng)}
                >
                  {copiedCoords ? <Check size={13} /> : <Copy size={13} />}
                  {copiedCoords ? 'Copié' : 'Copier'}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, fontSize: 12 }}>
                <span className="mono" style={{ color: 'var(--text-secondary)', fontWeight: 700 }}>
                  {tappedPoint.isSelfGps
                    ? position.accuracy
                      ? `Précision GPS ±${position.accuracy} m`
                      : 'Position actuelle'
                    : (() => {
                        const d = haversineDistanceMeters(
                          position.lat,
                          position.lng,
                          tappedPoint.lat,
                          tappedPoint.lng
                        );
                        const b = Math.round(
                          bearingDegrees(position.lat, position.lng, tappedPoint.lat, tappedPoint.lng)
                        );
                        return `${formatDistance(d)} · Cap ${b}° ${cardinalFromDeg(b)}`;
                      })()}
                </span>
                <button
                  type="button"
                  className="map-chip-btn is-primary"
                  onClick={() => {
                    setActiveTool('waypoint');
                    setWpListOpen(false);
                  }}
                >
                  + En repère
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* 5D. Outil HORS LIGNE (Topo auto + Corbeille par zone, 0 .pmtiles) */}
      {!selectedMapWp && activeTool === 'offline' && (
        <>
          {zonesListOpen ? (
            <div className="smart-panel pos-bottom">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                <strong style={{ fontSize: 13 }}>💾 Zones hors ligne ({offlineZones.length})</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <button
                    type="button"
                    className="map-chip-btn is-primary"
                    onClick={() => setZonesListOpen(false)}
                  >
                    + Cadrer
                  </button>
                  <button
                    type="button"
                    className="map-chip-btn"
                    onClick={() => {
                      setZonesListOpen(false);
                      setActiveTool(null);
                    }}
                    aria-label="Fermer"
                    style={{ padding: '4px 8px' }}
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              {offlineZones.length === 0 ? (
                <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', padding: '10px 0' }}>
                  Aucune zone stockée sur cet appareil.
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, maxHeight: 170, overflowY: 'auto' }}>
                    {offlineZones.map((z) => (
                      <div
                        key={z.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 6,
                          background: 'var(--bg-elevated)',
                          padding: '6px 9px',
                          borderRadius: 10
                        }}
                      >
                        <div
                          style={{ minWidth: 0, flex: 1, cursor: 'pointer' }}
                          onClick={() => {
                            setMapMode('topo');
                            setZonesListOpen(false);
                            setActiveTool(null);
                            window.setTimeout(() => {
                              mapRef.current?.flyTo({ center: [z.lng, z.lat], zoom: z.zoom });
                            }, 100);
                          }}
                        >
                          <div
                            style={{
                              fontSize: 12,
                              fontWeight: 800,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {z.name}
                          </div>
                          <div className="mono" style={{ fontSize: 12, color: 'var(--accent-emerald)' }}>
                            {z.tilesCount} tuiles · {z.sizeMB} Mo · {z.savedAt}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                          <button
                            type="button"
                            className="map-chip-btn"
                            onClick={() => {
                              setMapMode('topo');
                              setZonesListOpen(false);
                              setActiveTool(null);
                              window.setTimeout(() => {
                                mapRef.current?.flyTo({ center: [z.lng, z.lat], zoom: z.zoom });
                              }, 100);
                            }}
                            style={{ padding: '5px 8px' }}
                          >
                            Voir
                          </button>
                          <button
                            type="button"
                            className="map-chip-btn is-danger"
                            onClick={() => void handleDeleteOfflineZone(z)}
                            aria-label={`Supprimer ${z.name}`}
                            title="Supprimer cette zone"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      paddingTop: 4,
                      borderTop: '1px solid var(--border-subtle)'
                    }}
                  >
                    <span>
                      Espace utilisé : <strong style={{ color: 'var(--text-primary)' }}>{totalOfflineMB} Mo</strong>
                    </span>
                    {offlineZones.length >= 2 && (
                      <button
                        type="button"
                        onClick={() => void handleClearOfflineCache()}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: 'var(--accent-rose)',
                          fontSize: 12,
                          fontWeight: 700,
                          cursor: 'pointer',
                          padding: '2px 4px'
                        }}
                      >
                        Tout vider
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="smart-panel pos-bottom">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                <strong style={{ fontSize: 13 }}>📥 Télécharger la zone cadrée</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <button type="button" className="map-chip-btn" onClick={() => setZonesListOpen(true)}>
                    Zones ({offlineZones.length})
                  </button>
                  <button
                    type="button"
                    className="map-chip-btn"
                    onClick={() => setActiveTool(null)}
                    aria-label="Fermer"
                    style={{ padding: '4px 8px' }}
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              {downloadProgress ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <span>
                      Tuiles : {downloadProgress.done} / {downloadProgress.total}
                    </span>
                    <span>{(downloadProgress.bytes / (1024 * 1024)).toFixed(1)} Mo</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 99, background: 'var(--bg-elevated)', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${Math.round((downloadProgress.done / Math.max(1, downloadProgress.total)) * 100)}%`,
                        background: 'var(--accent-emerald)',
                        transition: 'width 0.12s linear'
                      }}
                    />
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: 6 }}>
                  <input
                    type="text"
                    className="map-panel-input"
                    placeholder="Nom (ex: Rocher Canon…)"
                    value={zoneNameInput}
                    onChange={(e) => setZoneNameInput(e.target.value)}
                  />
                  <button
                    type="button"
                    className="map-chip-btn is-primary"
                    disabled={Boolean(offlineEstimate?.tooZoomedOut || offlineEstimate?.tooWide)}
                    onClick={() => void handleDownloadCurrentArea()}
                    style={{ whiteSpace: 'nowrap' }}
                  >
                    Télécharger
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* 5E. Outil TYPE DE CARTE (2 fonds simples) */}
      {!selectedMapWp && activeTool === 'layers' && (
        <div className="smart-panel pos-bottom">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
            <strong style={{ fontSize: 13 }}>🗺️ Type de carte</strong>
            <button
              type="button"
              className="map-chip-btn"
              onClick={() => setActiveTool(null)}
              aria-label="Fermer"
              style={{ padding: '4px 8px' }}
            >
              <X size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <button
              type="button"
              onClick={() => {
                setMapMode('topo');
                setActiveTool(null);
                showToast('Fond : Topo / Rando');
              }}
              style={{
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                padding: '8px 10px',
                borderRadius: 11,
                border: `1.5px solid ${mapMode === 'topo' ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                background: mapMode === 'topo' ? 'var(--accent-amber-soft)' : 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                <Mountain size={18} color="var(--accent-amber)" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 800 }}>Topo / Rando</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    Courbes de niveau · Compatible hors ligne ✓
                  </div>
                </div>
              </div>
              {mapMode === 'topo' && <Check size={16} color="var(--accent-amber)" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setMapMode('vector');
                setActiveTool(null);
                showToast('Fond : Carte routière / OSM');
              }}
              style={{
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                padding: '8px 10px',
                borderRadius: 11,
                border: `1.5px solid ${mapMode === 'vector' ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                background: mapMode === 'vector' ? 'var(--accent-amber-soft)' : 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                <Layers size={18} color="var(--accent-sky)" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 800 }}>Carte routière / OSM</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    Routes et chemins nets · En ligne
                  </div>
                </div>
              </div>
              {mapMode === 'vector' && <Check size={16} color="var(--accent-amber)" />}
            </button>
          </div>
        </div>
      )}

      {/* 6. DOCK BAS 4 OUTILS */}
      <nav className="bottom-dock" aria-label="Outils de la carte">
        <button
          type="button"
          className={`dock-btn ${activeTool === 'waypoint' ? 'active' : ''}`}
          onClick={() => handleSelectTool('waypoint')}
        >
          {waypoints.length > 0 && <span className="dock-btn-count">{waypoints.length}</span>}
          <MapPin size={18} />
          <span>Repères</span>
        </button>

        <button
          type="button"
          className={`dock-btn ${activeTool === 'coords' ? 'active' : ''}`}
          onClick={() => handleSelectTool('coords')}
        >
          <Crosshair size={18} />
          <span>Coords</span>
        </button>

        <button
          type="button"
          className={`dock-btn ${activeTool === 'offline' ? 'active' : ''}`}
          onClick={() => handleSelectTool('offline')}
        >
          {offlineZones.length > 0 && <span className="dock-btn-count">{offlineZones.length}</span>}
          <Download size={18} />
          <span>Hors ligne</span>
        </button>

        <button
          type="button"
          className={`dock-btn ${activeTool === 'layers' ? 'active' : ''}`}
          onClick={() => handleSelectTool('layers')}
        >
          <Layers size={18} />
          <span>Carte</span>
        </button>
      </nav>

      {/* Square Integrated Field Compass Overlay */}
      {compassOpen && (
        <div
          className="compass-modal-backdrop"
          onClick={() => setCompassOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Boussole de terrain"
        >
          <div className="compass-square-card" onClick={(e) => e.stopPropagation()}>
            {/* Header Strip */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                <Compass size={16} color="var(--accent-amber)" />
                <strong style={{ fontSize: '0.9rem', fontFamily: 'var(--font-display)' }}>Boussole</strong>
                <span
                  className={`badge ${
                    compassSource === 'magnetic'
                      ? 'badge-emerald'
                      : compassSource === 'relative'
                        ? 'badge-amber'
                        : 'badge-sky'
                  }`}
                  style={{ fontSize: '0.64rem', padding: '2px 7px' }}
                >
                  {compassSource === 'magnetic'
                    ? 'Nord mag.'
                    : compassSource === 'relative'
                      ? 'Relatif'
                      : 'Aperçu'}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="mono" style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {displayHeading}° {cardinalFromDeg(displayHeading)}
                </span>
                <button
                  type="button"
                  onClick={() => setCompassOpen(false)}
                  aria-label="Fermer la boussole"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Optional Waypoint Bearing Pill */}
            {waypoints.length > 0 && (
              <button
                type="button"
                onClick={cycleTargetWaypoint}
                style={{
                  width: '100%',
                  minHeight: 28,
                  padding: '3px 10px',
                  borderRadius: 9,
                  border: '1px solid var(--border-subtle)',
                  background: selectedTargetWp ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  fontSize: '0.73rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 6,
                  cursor: 'pointer'
                }}
              >
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {selectedTargetWp
                    ? `🎯 Cap vers ${WAYPOINT_META[selectedTargetWp.type].emoji} ${selectedTargetWp.name}`
                    : '🎯 Suivre un repère enregistré (tap)'}
                </span>
                {selectedTargetWp && (
                  <span className="mono" style={{ color: 'var(--accent-emerald)', flexShrink: 0 }}>
                    {Math.round(bearingDegrees(position.lat, position.lng, selectedTargetWp.lat, selectedTargetWp.lng))}° •{' '}
                    {formatDistance(haversineDistanceMeters(position.lat, position.lng, selectedTargetWp.lat, selectedTargetWp.lng))}
                  </span>
                )}
              </button>
            )}

            {/* Expedition Compass Dial SVG */}
            <div
              style={{
                flex: 1,
                minHeight: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <svg
                viewBox="0 0 260 260"
                style={{
                  width: '100%',
                  maxWidth: 222,
                  maxHeight: '100%',
                  aspectRatio: '1 / 1',
                  display: 'block'
                }}
                aria-label="Cadran boussole gradué"
              >
                <circle
                  cx="130"
                  cy="130"
                  r="122"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="130"
                  cy="130"
                  r="113"
                  fill="none"
                  stroke="var(--border-subtle)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />

                {[45, 135, 225, 315].map((ang) => (
                  <line
                    key={`bezel-${ang}`}
                    x1="130"
                    y1="10"
                    x2="130"
                    y2="16"
                    stroke="var(--text-muted)"
                    strokeWidth="1.5"
                    transform={`rotate(${ang} 130 130)`}
                  />
                ))}

                <g
                  style={{
                    transform: `rotate(${-visualHeading}deg)`,
                    transformOrigin: '130px 130px',
                    transition: 'transform 0.14s ease-out'
                  }}
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="104"
                    fill="var(--bg-surface)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="130"
                    cy="130"
                    r="72"
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth="0.9"
                    strokeDasharray="2 4"
                  />
                  <circle
                    cx="130"
                    cy="130"
                    r="42"
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth="0.8"
                  />

                  <line x1="94" y1="130" x2="166" y2="130" stroke="var(--border-subtle)" strokeWidth="0.9" />
                  <line x1="130" y1="94" x2="130" y2="166" stroke="var(--border-subtle)" strokeWidth="0.9" />

                  {COMPASS_TICK_ANGLES.map((deg) => {
                    const isMajor = deg % 30 === 0;
                    const isMid = !isMajor && deg % 15 === 0;
                    const y2 = isMajor ? 36 : isMid ? 33 : 30;
                    return (
                      <line
                        key={`tick-${deg}`}
                        x1="130"
                        y1="26"
                        x2="130"
                        y2={y2}
                        stroke={deg === 0 ? 'var(--accent-rose)' : isMajor ? 'var(--text-primary)' : 'var(--text-muted)'}
                        strokeWidth={isMajor ? 2 : isMid ? 1.3 : 0.9}
                        transform={`rotate(${deg} 130 130)`}
                      />
                    );
                  })}

                  {COMPASS_DEGREE_LABELS.map((deg) => (
                    <text
                      key={`deg-${deg}`}
                      x="130"
                      y="48"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={deg === 0 ? 'var(--accent-rose)' : 'var(--text-secondary)'}
                      transform={`rotate(${deg} 130 130)`}
                    >
                      {deg}°
                    </text>
                  ))}

                  {COMPASS_CARDINALS.map((c) => (
                    <text
                      key={`card-${c.label}`}
                      x="130"
                      y={c.primary ? 67 : 65}
                      textAnchor="middle"
                      fontSize={c.primary ? '14' : '8.5'}
                      fontWeight={c.primary ? '800' : '700'}
                      fontFamily="var(--font-display)"
                      fill={c.label === 'N' ? 'var(--accent-rose)' : c.primary ? 'var(--text-primary)' : 'var(--text-muted)'}
                      transform={`rotate(${c.deg} 130 130)`}
                    >
                      {c.label}
                    </text>
                  ))}

                  <polygon points="130,74 123,130 137,130" fill="var(--accent-rose)" opacity="0.92" />
                  <polygon points="130,186 123,130 137,130" fill="var(--text-muted)" opacity="0.55" />
                  <circle cx="130" cy="130" r="6.5" fill="var(--accent-amber)" stroke="var(--bg-base)" strokeWidth="2" />

                  {selectedTargetWp && (
                    <g
                      transform={`rotate(${Math.round(
                        bearingDegrees(position.lat, position.lng, selectedTargetWp.lat, selectedTargetWp.lng)
                      )} 130 130)`}
                    >
                      <line
                        x1="130"
                        y1="130"
                        x2="130"
                        y2="29"
                        stroke="var(--accent-emerald)"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                      <polygon
                        points="130,22 124,33 136,33"
                        fill="var(--accent-emerald)"
                        stroke="var(--bg-base)"
                        strokeWidth="1"
                      />
                    </g>
                  )}
                </g>

                <polygon
                  points="130,24 123,9 137,9"
                  fill="var(--accent-rose)"
                  stroke="var(--bg-base)"
                  strokeWidth="1.2"
                />
                <line
                  x1="130"
                  y1="24"
                  x2="130"
                  y2="38"
                  stroke="var(--accent-rose)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Footer Calibration & Desktop Slider / iOS Permission */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                <span style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  Cal.{' '}
                  <span className="mono" style={{ color: 'var(--accent-amber)' }}>
                    {compassOffsetDeg > 0 ? `+${compassOffsetDeg}°` : `${compassOffsetDeg}°`}
                  </span>
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <button type="button" className="compass-cal-btn" onClick={() => adjustCompassOffset(-5)}>
                    −5°
                  </button>
                  <button type="button" className="compass-cal-btn" onClick={() => adjustCompassOffset(-1)}>
                    −1°
                  </button>
                  <button
                    type="button"
                    className="compass-cal-btn"
                    onClick={() => adjustCompassOffset(0)}
                    title="Réinitialiser la calibration"
                    aria-label="Réinitialiser la calibration"
                  >
                    <RotateCcw size={12} />
                  </button>
                  <button type="button" className="compass-cal-btn" onClick={() => adjustCompassOffset(1)}>
                    +1°
                  </button>
                  <button type="button" className="compass-cal-btn" onClick={() => adjustCompassOffset(5)}>
                    +5°
                  </button>
                </div>
              </div>

              {compassPermError && (
                <div style={{ fontSize: '0.7rem', color: 'var(--accent-rose)', textAlign: 'center' }}>
                  {compassPermError}
                </div>
              )}

              {heading === null && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    Test PC
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={359}
                    value={manualDemoDeg}
                    onChange={(e) => setManualDemoDeg(Number(e.target.value))}
                    style={{ flex: 1, accentColor: 'var(--accent-amber)', cursor: 'pointer' }}
                    aria-label="Simuler l'angle de la boussole"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen SOS Morse Beacon Overlay */}
      {sosActive && (
        <div
          className="sos-overlay"
          style={{
            background: sosFlashOn ? '#ffffff' : '#000000',
            color: sosFlashOn ? '#000000' : '#ffffff'
          }}
        >
          <div style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '0.18em' }}>S O S</div>
          <div className="mono" style={{ fontSize: '1rem', fontWeight: 700 }}>
            {position.lat.toFixed(5)}, {position.lng.toFixed(5)}
          </div>
          <div className="mono" style={{ fontSize: '0.9rem' }}>
            {formatCoordsDMS(position.lat, position.lng)}
          </div>
          <button
            className="btn btn-primary"
            style={{ marginTop: 12, padding: '0 24px', minHeight: 48 }}
            onClick={() => setSosActive(false)}
          >
            Arrêter la balise SOS
          </button>
        </div>
      )}
    </div>
  );
};
