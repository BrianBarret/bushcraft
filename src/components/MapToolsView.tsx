import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import type { StyleSpecification } from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { PMTiles, Protocol, Source } from 'pmtiles';
import {
  Compass,
  Crosshair,
  Download,
  FolderOpen,
  Layers,
  MapPin,
  Moon,
  Mountain,
  Navigation,
  Radio,
  RotateCcw,
  Sun,
  Sunset,
  Trash2,
  Copy,
  Check,
  HardDrive,
  ChevronDown,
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

interface OfflineZone {
  id: string;
  name: string;
  lat: number;
  lng: number;
  zoom: number;
  tilesCount: number;
  sizeMB: number;
  savedAt: string;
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

// Source locale navigateur pour charger un fichier .pmtiles (option avancée)
class BrowserFileSource implements Source {
  private file: File;
  constructor(file: File) {
    this.file = file;
  }
  getKey(): string {
    return `local-${this.file.name}-${this.file.size}`;
  }
  async getBytes(offset: number, length: number) {
    const slice = this.file.slice(offset, offset + length);
    const data = await slice.arrayBuffer();
    return { data };
  }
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
  camp: { label: 'Camp / Bivouac', color: '#f59e0b', emoji: '⛺' },
  car: { label: 'Véhicule / Départ', color: '#38bdf8', emoji: '🚗' },
  water: { label: 'Point d’eau', color: '#06b6d4', emoji: '💧' },
  shelter: { label: 'Abri / Cabane', color: '#34d399', emoji: '🛖' },
  poi: { label: 'Repère terrain', color: '#c084fc', emoji: '📍' }
};

const COMPASS_OFFSET_STORAGE_KEY = 'bivouac_compass_offset_v1';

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
}

export const MapToolsView: React.FC<Props> = ({
  position,
  onUpdatePosition,
  waypoints,
  onAddWaypoint,
  onDeleteWaypoint
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const protocolRef = useRef<Protocol | null>(null);

  // En mode hors ligne, on ouvre directement Topo (qui lit les tuiles téléchargées en cache !)
  const [mapMode, setMapMode] = useState<'topo' | 'vector' | 'pmtiles'>('topo');
  const [mapStatus, setMapStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [pmtilesName, setPmtilesName] = useState<string | null>(null);
  const [gpsStatus, setGpsStatus] = useState<string>('Position par défaut (Forêt de Fontainebleau) — clique sur GPS');

  // Offline map downloader state (replié par défaut pour laisser "Nouveau repère" juste sous la carte)
  const [offlinePanelOpen, setOfflinePanelOpen] = useState(false);
  const [offlineZones, setOfflineZones] = useState<OfflineZone[]>(() => loadOfflineZones());
  const [zoneNameInput, setZoneNameInput] = useState('');
  const [downloadProgress, setDownloadProgress] = useState<{
    done: number;
    total: number;
    bytes: number;
  } | null>(null);
  const [downloadMessage, setDownloadMessage] = useState<string | null>(null);

  const [newWpName, setNewWpName] = useState('');
  const [newWpType, setNewWpType] = useState<Waypoint['type']>('camp');
  const [pendingClickCoords, setPendingClickCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [sosActive, setSosActive] = useState(false);
  const [sosFlashOn, setSosFlashOn] = useState(false);
  const [heading, setHeading] = useState<number | null>(null);
  const [compassOpen, setCompassOpen] = useState(false);
  const [compassSource, setCompassSource] = useState<'none' | 'magnetic' | 'relative'>('none');
  const [compassPermError, setCompassPermError] = useState<string | null>(null);
  const [compassOffsetDeg, setCompassOffsetDeg] = useState<number>(() => loadCompassOffset());
  const [compassTargetWpId, setCompassTargetWpId] = useState<string>('');
  const [manualDemoDeg, setManualDemoDeg] = useState<number>(0);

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

  const adjustCompassOffset = (delta: number) => {
    setCompassOffsetDeg((prev) => {
      if (delta === 0) return 0;
      const wrapped = ((prev + delta + 180) % 360 + 360) % 360 - 180;
      return wrapped;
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

  useEffect(() => {
    try {
      localStorage.setItem(OFFLINE_ZONES_STORAGE_KEY, JSON.stringify(offlineZones));
    } catch {
      // ignore quota errors
    }
  }, [offlineZones]);

  const solar = useMemo(
    () => calculateSolarInfo(position.lat, position.lng, new Date()),
    [position.lat, position.lng]
  );

  // Enregistrement du protocole pmtiles une seule fois
  useEffect(() => {
    const protocol = new Protocol();
    protocolRef.current = protocol;
    maplibregl.addProtocol('pmtiles', protocol.tile);
    return () => {
      maplibregl.removeProtocol('pmtiles');
    };
  }, []);

  // Boussole via deviceorientationabsolute (Nord magnétique Android) + webkitCompassHeading (iOS) + repli relatif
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

  // Initialisation & changement de style MapLibre GL JS
  useEffect(() => {
    if (!mapContainerRef.current) return;
    setMapStatus('loading');

    const initialStyle: string | StyleSpecification =
      mapMode === 'vector'
        ? 'https://tiles.openfreemap.org/styles/liberty'
        : createTopoRasterStyle();

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: initialStyle,
      center: [position.lng, position.lat],
      zoom: 13,
      attributionControl: false
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'top-right');
    map.addControl(new maplibregl.ScaleControl({ maxWidth: 100, unit: 'metric' }), 'bottom-left');

    map.on('load', () => {
      map.resize();
      setMapStatus('ready');
    });

    map.on('error', () => {
      if (mapMode === 'vector' && !navigator.onLine) {
        setMapMode('topo');
      } else if (mapMode === 'vector') {
        setMapStatus('error');
      }
    });

    map.on('click', (e: maplibregl.MapMouseEvent) => {
      setPendingClickCoords({ lat: e.lngLat.lat, lng: e.lngLat.lng });
    });

    mapRef.current = map;
    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapMode]);

  // Mise à jour des marqueurs (Position actuelle + Waypoints)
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
    userEl.style.boxShadow = '0 0 12px rgba(56,189,248,0.9)';
    const userMarker = new maplibregl.Marker({ element: userEl })
      .setLngLat([position.lng, position.lat])
      .addTo(map);
    markersRef.current.push(userMarker);

    waypoints.forEach((wp) => {
      const meta = WAYPOINT_META[wp.type];
      const el = document.createElement('div');
      el.style.display = 'flex';
      el.style.alignItems = 'center';
      el.style.gap = '4px';
      el.style.padding = '3px 8px';
      el.style.borderRadius = '999px';
      el.style.background = '#0c120e';
      el.style.border = `2px solid ${meta.color}`;
      el.style.color = '#eff5f0';
      el.style.fontSize = '11px';
      el.style.fontWeight = '700';
      el.style.whiteSpace = 'nowrap';
      el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.45)';
      el.textContent = `${meta.emoji} ${wp.name}`;

      const m = new maplibregl.Marker({ element: el })
        .setLngLat([wp.lng, wp.lat])
        .addTo(map);
      markersRef.current.push(m);
    });
  }, [waypoints, position, mapMode]);

  const requestGPS = () => {
    if (!navigator.geolocation) {
      setGpsStatus('Géolocalisation non supportée par ce navigateur.');
      return;
    }
    setGpsStatus('Recherche du signal GPS…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: Math.round(pos.coords.accuracy)
        };
        onUpdatePosition(next);
        setGpsStatus(`GPS verrouillé (±${next.accuracy} m)`);
        mapRef.current?.flyTo({ center: [next.lng, next.lat], zoom: 14 });
      },
      () => {
        setGpsStatus('Accès GPS refusé ou indisponible (position manuelle conservée).');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Téléchargement en 1 clic de la zone Topo visible dans le cache hors ligne du téléphone
  const handleDownloadCurrentArea = async () => {
    const map = mapRef.current;
    if (!map) return;

    if (!('caches' in window)) {
      setDownloadMessage('Ton navigateur ne supporte pas le stockage hors ligne (Cache API).');
      return;
    }

    if (!navigator.onLine) {
      setDownloadMessage('Connecte-toi en Wi-Fi / 4G avant de partir pour télécharger cette zone.');
      return;
    }

    // Bascule sur Topo pour que les tuiles affichées correspondent exactement au cache
    if (mapMode !== 'topo') {
      setMapMode('topo');
    }

    const bounds = map.getBounds();
    const center = map.getCenter();
    const currentZoom = Math.round(map.getZoom());

    if (currentZoom < 10) {
      setDownloadMessage('La zone affichée est trop grande : zoome un peu sur ta forêt (zoom ≥ 10) avant de télécharger.');
      return;
    }

    const minZ = Math.max(10, currentZoom - 2);
    const maxZ = Math.min(15, Math.max(14, currentZoom + 1));

    const urls = getTileUrlsForBounds(
      bounds.getWest(),
      bounds.getSouth(),
      bounds.getEast(),
      bounds.getNorth(),
      minZ,
      maxZ
    );

    if (urls.length > 260) {
      setDownloadMessage(
        `Zone encore un peu large (${urls.length} tuiles). Zoome d'un cran sur ton secteur de sortie pour garder un téléchargement rapide (< 250 tuiles).`
      );
      return;
    }

    setDownloadMessage(null);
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

      const sizeMB = Number((totalBytes / (1024 * 1024)).toFixed(1));
      const zoneLabel =
        zoneNameInput.trim() ||
        `Secteur ${center.lat.toFixed(3)}, ${center.lng.toFixed(3)}`;

      const newZone: OfflineZone = {
        id: `zone-${Date.now()}`,
        name: zoneLabel,
        lat: center.lat,
        lng: center.lng,
        zoom: currentZoom,
        tilesCount: urls.length,
        sizeMB: Math.max(0.1, sizeMB),
        savedAt: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })
      };

      setOfflineZones((prev) => [newZone, ...prev]);
      setZoneNameInput('');
      setDownloadProgress(null);
      setDownloadMessage(
        `Zone « ${zoneLabel} » enregistrée hors ligne (${urls.length} tuiles • ${newZone.sizeMB} Mo). Tu peux maintenant passer en mode avion sur la carte Topo !`
      );
    } catch {
      setDownloadProgress(null);
      setDownloadMessage('Erreur pendant le téléchargement hors ligne.');
    }
  };

  const handleClearOfflineCache = async () => {
    if ('caches' in window) {
      await caches.delete(TOPO_CACHE_NAME);
    }
    setOfflineZones([]);
    setDownloadMessage('Cache carte hors ligne vidé.');
  };

  const handleLoadPMTiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !protocolRef.current) return;
    try {
      const source = new BrowserFileSource(file);
      const archive = new PMTiles(source);
      const header = await archive.getHeader();
      protocolRef.current.add(archive);
      const pmtilesKey = source.getKey();

      setPmtilesName(file.name);
      setMapMode('pmtiles');

      window.setTimeout(() => {
        const map = mapRef.current;
        if (!map) return;
        const style: StyleSpecification = {
          version: 8,
          sources: {
            local_pmtiles: {
              type: 'vector',
              url: `pmtiles://${pmtilesKey}`
            }
          },
          layers: [
            { id: 'bg', type: 'background', paint: { 'background-color': '#0d1710' } },
            {
              id: 'pm-water',
              type: 'fill',
              source: 'local_pmtiles',
              'source-layer': 'water',
              paint: { 'fill-color': '#163a52' }
            },
            {
              id: 'pm-roads',
              type: 'line',
              source: 'local_pmtiles',
              'source-layer': 'roads',
              paint: { 'line-color': '#d97706', 'line-width': 1.4 }
            },
            {
              id: 'pm-landuse',
              type: 'fill',
              source: 'local_pmtiles',
              'source-layer': 'landuse',
              paint: { 'fill-color': '#1b3623', 'fill-opacity': 0.6 }
            }
          ]
        };
        map.setStyle(style);
        if (header.centerLon || header.centerLat) {
          map.flyTo({ center: [header.centerLon, header.centerLat], zoom: Math.max(header.minZoom, 11) });
        }
      }, 150);
    } catch {
      setGpsStatus('Fichier .pmtiles invalide ou non vectoriel.');
    }
  };

  const handleSaveWaypoint = () => {
    const target = pendingClickCoords ?? position;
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
    setPendingClickCoords(null);
  };

  const copyCoords = () => {
    const txt = `${position.lat.toFixed(5)}, ${position.lng.toFixed(5)} (${formatCoordsDMS(position.lat, position.lng)})`;
    navigator.clipboard?.writeText(txt);
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <h1 className="page-title">Carte Topo &amp; Outils GPS</h1>
        <p className="page-desc">
          Zoome sur ta forêt puis clique sur <strong>Télécharger cette zone</strong> avant de partir pour garder la vraie carte Topo en mode avion.
        </p>
      </div>

      {/* Controls Bar rangée : actions terrain + choix de fond de carte */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="map-action-grid">
          <button className="btn btn-primary" onClick={requestGPS}>
            <Crosshair size={15} /> GPS
          </button>
          <button className="btn" onClick={openCompass}>
            <Compass size={15} color="var(--accent-amber)" />
            <span>{calibratedHeading !== null ? `${calibratedHeading}°` : 'Boussole'}</span>
          </button>
          <button className="btn btn-danger" onClick={() => setSosActive(true)}>
            <Radio size={15} /> SOS
          </button>
        </div>

        <div className="segmented">
          <button
            className={`seg-btn ${mapMode === 'topo' ? 'active' : ''}`}
            onClick={() => setMapMode('topo')}
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
          >
            <Mountain size={14} /> Topo / Rando
          </button>
          <button
            className={`seg-btn ${mapMode === 'vector' ? 'active' : ''}`}
            onClick={() => setMapMode('vector')}
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
          >
            <Layers size={14} /> Vectoriel OSM
          </button>
        </div>
      </div>

      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
        <span>{gpsStatus}</span>
        <span>Astuce : clique sur la carte pour placer un repère (camp, voiture, eau).</span>
      </div>

      {/* MapLibre Map */}
      <div className="map-wrapper">
        <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />
        {mapStatus === 'loading' && (
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: 10,
              padding: '5px 10px',
              borderRadius: 999,
              background: 'var(--bg-surface)',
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
            style={{
              position: 'absolute',
              top: 10,
              left: 10,
              right: 52,
              padding: '8px 12px',
              borderRadius: 10,
              background: 'var(--bg-surface)',
              border: '1px solid var(--accent-amber)',
              fontSize: '0.76rem',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8
            }}
          >
            <span>Tuiles vectorielles indisponibles.</span>
            <button
              className="btn btn-primary"
              style={{ minHeight: 28, padding: '0 10px', fontSize: '0.74rem' }}
              onClick={() => setMapMode('topo')}
            >
              Passer en Topo
            </button>
          </div>
        )}
        {pendingClickCoords && (
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: 10,
              right: 52,
              zIndex: 5,
              padding: '7px 11px',
              borderRadius: 11,
              background: 'var(--bg-surface)',
              border: '1.5px solid var(--accent-amber)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.28)',
              fontSize: '0.76rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
              <MapPin size={14} color="var(--accent-amber)" style={{ flexShrink: 0 }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                Point cliqué — valide ci-dessous
              </span>
            </span>
            <button
              type="button"
              onClick={() => setPendingClickCoords(null)}
              aria-label="Annuler le point cliqué"
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                display: 'inline-flex',
                padding: 2
              }}
            >
              <X size={14} />
            </button>
          </div>
        )}
      </div>

      {/* 1-Click Offline Map Zone Downloader (replié par défaut pour garder "Nouveau repère" visible) */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: offlinePanelOpen || downloadProgress ? 10 : 0 }}>
        <button
          type="button"
          onClick={() => setOfflinePanelOpen((o) => !o)}
          aria-expanded={offlinePanelOpen || downloadProgress !== null}
          style={{
            width: '100%',
            border: 'none',
            background: 'transparent',
            padding: 0,
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          <span style={{ fontSize: '0.92rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
            <HardDrive size={16} color="var(--accent-emerald)" style={{ flexShrink: 0 }} />
            <span>Télécharger cette zone (hors ligne)</span>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            {offlineZones.length > 0 && (
              <span className="badge badge-emerald" style={{ fontSize: '0.68rem', padding: '2px 7px' }}>
                {offlineZones.length} zone{offlineZones.length > 1 ? 's' : ''}
              </span>
            )}
            <ChevronDown
              size={17}
              color="var(--text-secondary)"
              style={{
                transform: offlinePanelOpen || downloadProgress ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.18s ease'
              }}
            />
          </span>
        </button>

        {(offlinePanelOpen || downloadProgress !== null) && (
          <>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Cadre ta forêt sur la carte ci-dessus (en Wi-Fi / 4G), donne-lui un nom et télécharge les tuiles <strong>Topo / Rando</strong> directement dans la mémoire du téléphone. En mode avion, la carte s’affichera normalement !
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <input
                type="text"
                placeholder="Nom de la zone (ex: Forêt de Fontainebleau, Bois du Nord…)"
                value={zoneNameInput}
                onChange={(e) => setZoneNameInput(e.target.value)}
                style={{
                  flex: 1,
                  minWidth: 190,
                  height: 42,
                  borderRadius: 10,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-base)',
                  padding: '0 12px',
                  fontSize: '0.86rem'
                }}
              />
              <button
                className="btn btn-primary"
                disabled={downloadProgress !== null}
                onClick={handleDownloadCurrentArea}
              >
                <Download size={16} />
                {downloadProgress ? 'Téléchargement…' : 'Télécharger cette zone'}
              </button>
            </div>

            {downloadProgress && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <span>
                    Tuiles téléchargées : {downloadProgress.done} / {downloadProgress.total}
                  </span>
                  <span className="mono">{(downloadProgress.bytes / (1024 * 1024)).toFixed(1)} Mo</span>
                </div>
                <div style={{ height: 8, borderRadius: 99, background: 'var(--bg-elevated)', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${Math.round((downloadProgress.done / Math.max(1, downloadProgress.total)) * 100)}%`,
                      background: 'var(--accent-emerald)',
                      transition: 'width 0.15s ease'
                    }}
                  />
                </div>
              </div>
            )}

            {downloadMessage && (
              <div className="tip-box" style={{ fontSize: '0.82rem' }}>
                {downloadMessage}
              </div>
            )}

            {offlineZones.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                    Zones enregistrées sur cet appareil :
                  </span>
                  <button
                    className="btn"
                    style={{ minHeight: 28, padding: '0 9px', fontSize: '0.73rem', color: 'var(--accent-rose)' }}
                    onClick={handleClearOfflineCache}
                  >
                    <Trash2 size={13} /> Vider le cache
                  </button>
                </div>
                {offlineZones.map((z) => (
                  <div
                    key={z.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      padding: '8px 12px',
                      borderRadius: 10,
                      background: 'var(--bg-elevated)'
                    }}
                  >
                    <div
                      style={{ cursor: 'pointer', flex: 1 }}
                      onClick={() => {
                        setMapMode('topo');
                        window.setTimeout(() => {
                          mapRef.current?.flyTo({ center: [z.lng, z.lat], zoom: z.zoom });
                        }, 120);
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{z.name}</div>
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent-emerald)' }}>
                        Prêt hors ligne • {z.tilesCount} tuiles ({z.sizeMB} Mo) • le {z.savedAt}
                      </div>
                    </div>
                    <button
                      className="btn"
                      style={{ minHeight: 32, padding: '0 10px', fontSize: '0.76rem' }}
                      onClick={() => {
                        setMapMode('topo');
                        window.setTimeout(() => {
                          mapRef.current?.flyTo({ center: [z.lng, z.lat], zoom: z.zoom });
                        }, 120);
                      }}
                    >
                      Afficher
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Option avancée repliée pour ne pas encombrer l'interface novice */}
            <details style={{ marginTop: 4, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <summary style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <ChevronDown size={14} /> Option avancée : importer une grande carte régionale (.pmtiles)
              </summary>
              <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <p style={{ margin: 0, lineHeight: 1.45 }}>
                  Pour couvrir un département ou un pays entier 100 % hors ligne, tu peux charger un fichier carte vectorielle <code className="mono">.pmtiles</code> (issu de Protomaps) stocké dans ton téléphone :
                </p>
                <div>
                  <label className="btn" style={{ cursor: 'pointer', minHeight: 36, fontSize: '0.8rem' }}>
                    <FolderOpen size={14} />
                    {pmtilesName ? `Fichier chargé : ${pmtilesName}` : 'Choisir un fichier .pmtiles'}
                    <input type="file" accept=".pmtiles" onChange={handleLoadPMTiles} style={{ display: 'none' }} />
                  </label>
                </div>
              </div>
            </details>
          </>
        )}
      </div>

      {/* Quick Waypoint Creator */}
      <div
        className="card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          borderColor: pendingClickCoords ? 'var(--accent-amber)' : undefined,
          boxShadow: pendingClickCoords ? '0 0 0 2px var(--accent-amber-soft)' : undefined
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <strong style={{ fontSize: '0.94rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <MapPin size={16} color="var(--accent-amber)" />
            {pendingClickCoords
              ? `Nouveau repère au point cliqué (${pendingClickCoords.lat.toFixed(4)}, ${pendingClickCoords.lng.toFixed(4)})`
              : 'Ajouter un repère sur ma position actuelle'}
          </strong>
          {pendingClickCoords && (
            <button
              className="btn"
              style={{ minHeight: 30, padding: '0 10px', fontSize: '0.76rem' }}
              onClick={() => setPendingClickCoords(null)}
            >
              Utiliser ma position
            </button>
          )}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <select
            value={newWpType}
            onChange={(e) => setNewWpType(e.target.value as Waypoint['type'])}
            style={{
              height: 42,
              borderRadius: 10,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-elevated)',
              padding: '0 10px',
              fontSize: '0.86rem'
            }}
          >
            {Object.entries(WAYPOINT_META).map(([k, v]) => (
              <option key={k} value={k}>
                {v.emoji} {v.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Nom (ex: Voiture parking nord, Source claire…)"
            value={newWpName}
            onChange={(e) => setNewWpName(e.target.value)}
            style={{
              flex: 1,
              minWidth: 180,
              height: 42,
              borderRadius: 10,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-base)',
              padding: '0 12px',
              fontSize: '0.86rem'
            }}
          />
          <button className="btn btn-primary" onClick={handleSaveWaypoint}>
            Enregistrer repère
          </button>
        </div>

        {/* Waypoints List with live Distance & Bearing */}
        {waypoints.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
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
                    gap: 10,
                    padding: '9px 12px',
                    borderRadius: 10,
                    background: 'var(--bg-elevated)'
                  }}
                >
                  <div
                    style={{ cursor: 'pointer', flex: 1 }}
                    onClick={() => mapRef.current?.flyTo({ center: [wp.lng, wp.lat], zoom: 15 })}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                      {meta.emoji} {wp.name}
                    </div>
                    <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                      {formatDistance(dist)} • Cap {brg}° ({cardinalFromDeg(brg)})
                    </div>
                  </div>
                  <button
                    className="btn"
                    style={{ minHeight: 34, padding: '0 10px' }}
                    onClick={() => mapRef.current?.flyTo({ center: [wp.lng, wp.lat], zoom: 15 })}
                    aria-label="Centrer"
                  >
                    <Navigation size={14} />
                  </button>
                  <button
                    className="btn"
                    style={{ minHeight: 34, padding: '0 10px', color: 'var(--accent-rose)' }}
                    onClick={() => onDeleteWaypoint(wp.id)}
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

      {/* Offline Solar & Lunar Ephemeris + GPS Coords + Compass */}
      <div className="grid-2">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sunset size={17} color="var(--accent-amber)" /> Éphéméride (100 % offline)
            </strong>
            <span className="badge badge-amber">
              {solar.isDaylight && solar.minutesUntilSunset !== null && solar.minutesUntilSunset > 0
                ? `Nuit dans ${Math.floor(solar.minutesUntilSunset / 60)}h${String(solar.minutesUntilSunset % 60).padStart(2, '0')}`
                : 'Nuit en cours'}
            </span>
          </div>

          <div className="grid-2" style={{ gap: 8 }}>
            <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Sun size={12} /> Lever du soleil
              </div>
              <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: 2 }}>
                {formatTime(solar.sunrise)}
              </div>
            </div>
            <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Sunset size={12} /> Coucher du soleil
              </div>
              <div className="mono" style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--accent-amber)', marginTop: 2 }}>
                {formatTime(solar.sunset)}
              </div>
            </div>
            <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Crépuscule (nuit noire)</div>
              <div className="mono" style={{ fontSize: '0.96rem', fontWeight: 700, marginTop: 2 }}>
                {formatTime(solar.civilDusk)}
              </div>
            </div>
            <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Moon size={12} /> Lune ({solar.moonIllumination} %)
              </div>
              <div style={{ fontSize: '0.86rem', fontWeight: 700, marginTop: 3 }}>{solar.moonPhaseName}</div>
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Compass size={17} color="var(--accent-sky)" /> Coordonnées &amp; Cap
            </strong>
            <button className="btn" style={{ minHeight: 32, padding: '0 10px', fontSize: '0.76rem' }} onClick={copyCoords}>
              {copiedCoords ? <Check size={14} /> : <Copy size={14} />}
              {copiedCoords ? 'Copié' : 'Copier'}
            </button>
          </div>

          <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Décimal (WGS84)</div>
            <div className="mono" style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: 2 }}>
              {position.lat.toFixed(5)}, {position.lng.toFixed(5)}
            </div>
          </div>

          <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 10 }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Degrés Minutes Secondes (Secours 112)</div>
            <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 700, marginTop: 2 }}>
              {formatCoordsDMS(position.lat, position.lng)}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-secondary)', gap: 8 }}>
            <span>Cap boussole :</span>
            <button
              type="button"
              onClick={openCompass}
              style={{
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                borderRadius: 8,
                padding: '4px 10px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.8rem',
                fontWeight: 700
              }}
            >
              <Compass size={14} color="var(--accent-amber)" />
              <span className="mono">
                {calibratedHeading !== null
                  ? `${calibratedHeading}° (${cardinalFromDeg(calibratedHeading)})`
                  : 'Ouvrir boussole'}
              </span>
            </button>
          </div>
        </div>
      </div>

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
                {/* Boîtier extérieur fixe */}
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

                {/* Repères fixes 45° sur la lunette */}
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

                {/* Rose des vents rotative */}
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

                  {/* Croix centrale discrète */}
                  <line x1="94" y1="130" x2="166" y2="130" stroke="var(--border-subtle)" strokeWidth="0.9" />
                  <line x1="130" y1="94" x2="130" y2="166" stroke="var(--border-subtle)" strokeWidth="0.9" />

                  {/* 72 graduations tous les 5° */}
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

                  {/* Chiffres des caps tous les 30° */}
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

                  {/* Points cardinaux & intercardinaux */}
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

                  {/* Flèche Nord / Sud au centre de la rose */}
                  <polygon points="130,74 123,130 137,130" fill="var(--accent-rose)" opacity="0.92" />
                  <polygon points="130,186 123,130 137,130" fill="var(--text-muted)" opacity="0.55" />
                  <circle cx="130" cy="130" r="6.5" fill="var(--accent-amber)" stroke="var(--bg-base)" strokeWidth="2" />

                  {/* Flèche cap du repère sélectionné */}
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

                {/* Index fixe de visée à 12h (ligne de foi) */}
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
