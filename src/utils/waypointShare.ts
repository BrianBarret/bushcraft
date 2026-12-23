import { Waypoint } from '../types';

const DEVICE_ID_STORAGE_KEY = 'sylva_device_share_id_v1';
const RECENT_PEERS_STORAGE_KEY = 'sylva_recent_share_peers_v1';
const RECEIVED_SIDS_STORAGE_KEY = 'sylva_received_share_sids_v1';

// Alphabet sans caractères ambigus (pas de 0/O ni 1/I/L) pour dictée facile sur le terrain
const SHARE_ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// Relais autonome 12 h (Google Apps Script Web App — sans dépendance ntfy.sh, 100 % compatible CORS)
// Peut aussi être surchargé au build via VITE_SHARE_RELAY_URL.
export const SHARE_RELAY_URL: string =
  (import.meta.env.VITE_SHARE_RELAY_URL as string | undefined)?.trim() ||
  'https://script.google.com/macros/s/AKfycbykMQTDUCP7PvwKvaMZXoe9QwXXXzTzJ3B5qHYrmNa-gqxx9nU-B6wfDdK3sLq0cQUW/exec';

const POLL_INTERVAL_MS = 12000;

const VALID_WP_TYPES: Waypoint['type'][] = ['camp', 'car', 'water', 'shelter', 'poi'];

export interface SharedWaypointPayload {
  v: 1;
  sid: string;
  name: string;
  type: Waypoint['type'];
  lat: number;
  lng: number;
  from?: string;
  sentAt: number;
}

function randomChars(len: number): string {
  const chars: string[] = [];
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint8Array(len);
    crypto.getRandomValues(buf);
    for (let i = 0; i < len; i++) {
      chars.push(SHARE_ID_ALPHABET[buf[i] % SHARE_ID_ALPHABET.length]);
    }
  } else {
    for (let i = 0; i < len; i++) {
      chars.push(SHARE_ID_ALPHABET[Math.floor(Math.random() * SHARE_ID_ALPHABET.length)]);
    }
  }
  return chars.join('');
}

export function generateDeviceShareId(): string {
  return `${randomChars(3)}-${randomChars(3)}`;
}

export function normalizeShareId(raw: string): string | null {
  const cleaned = raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1');
  if (cleaned.length !== 6) return null;
  for (const ch of cleaned) {
    if (!SHARE_ID_ALPHABET.includes(ch)) {
      return null;
    }
  }
  return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}`;
}

export function formatShareIdInput(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  if (cleaned.length <= 3) return cleaned;
  return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
}

export function getOrCreateDeviceShareId(): string {
  try {
    const saved = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (saved) {
      const norm = normalizeShareId(saved);
      if (norm) return norm;
    }
    const created = generateDeviceShareId();
    localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
    return created;
  } catch {
    return generateDeviceShareId();
  }
}

export function regenerateDeviceShareId(): string {
  const next = generateDeviceShareId();
  try {
    localStorage.setItem(DEVICE_ID_STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  return next;
}

export function loadRecentPeers(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_PEERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => (typeof item === 'string' ? normalizeShareId(item) : null))
      .filter((id): id is string => Boolean(id))
      .slice(0, 4);
  } catch {
    return [];
  }
}

export function rememberPeerId(id: string): string[] {
  const norm = normalizeShareId(id);
  if (!norm) return loadRecentPeers();
  const next = [norm, ...loadRecentPeers().filter((p) => p !== norm)].slice(0, 4);
  try {
    localStorage.setItem(RECENT_PEERS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

function loadReceivedSids(): string[] {
  try {
    const raw = localStorage.getItem(RECEIVED_SIDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function hasReceivedShare(sid: string): boolean {
  return loadReceivedSids().includes(sid);
}

export function markShareReceived(sid: string): void {
  try {
    const prev = loadReceivedSids();
    if (prev.includes(sid)) return;
    const next = [sid, ...prev].slice(0, 120);
    localStorage.setItem(RECEIVED_SIDS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export function formatSharedWaypointName(rawName: string): string {
  const clean = rawName.trim().slice(0, 60) || 'Repère';
  if (/^partage\s*[-–—]\s*/i.test(clean)) {
    return clean;
  }
  return `Partage - ${clean}`;
}

export function buildSharedWaypoint(payload: SharedWaypointPayload): Waypoint {
  return {
    id: `wp-share-${payload.sid}`,
    name: formatSharedWaypointName(payload.name),
    type: payload.type,
    lat: payload.lat,
    lng: payload.lng,
    note: payload.from ? `Partagé par ${payload.from}` : 'Repère partagé',
    createdAt: new Date(payload.sentAt || Date.now()).toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    })
  };
}

function validatePayload(raw: unknown): SharedWaypointPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const lat = Number(obj.lat);
  const lng = Number(obj.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;

  const type =
    typeof obj.type === 'string' && VALID_WP_TYPES.includes(obj.type as Waypoint['type'])
      ? (obj.type as Waypoint['type'])
      : 'poi';

  const name = typeof obj.name === 'string' && obj.name.trim() ? obj.name.trim().slice(0, 60) : 'Repère';
  const sid =
    typeof obj.sid === 'string' && obj.sid.trim()
      ? obj.sid.trim().slice(0, 48)
      : `m-${lat.toFixed(5)}-${lng.toFixed(5)}-${name.slice(0, 12)}`;
  const from = typeof obj.from === 'string' ? normalizeShareId(obj.from) ?? undefined : undefined;
  const sentAt = typeof obj.sentAt === 'number' && Number.isFinite(obj.sentAt) ? obj.sentAt : Date.now();

  return { v: 1, sid, name, type, lat, lng, from, sentAt };
}

export async function sendWaypointToPeerId(
  wp: Waypoint,
  rawTargetId: string,
  myDeviceId: string
): Promise<{ ok: true; targetId: string; sid: string } | { ok: false; error: string }> {
  const targetId = normalizeShareId(rawTargetId);
  if (!targetId) {
    return { ok: false, error: 'ID invalide (format attendu : XXX-XXX, ex. K7M-492).' };
  }
  if (!navigator.onLine) {
    return { ok: false, error: 'Hors ligne : utilise le partage SMS ou le code court ci-dessous.' };
  }

  const sid = `${Date.now().toString(36)}-${randomChars(4)}`;
  const payload: SharedWaypointPayload = {
    v: 1,
    sid,
    name: wp.name.replace(/^partage\s*[-–—]\s*/i, '').trim().slice(0, 60) || 'Repère',
    type: wp.type,
    lat: Number(wp.lat.toFixed(6)),
    lng: Number(wp.lng.toFixed(6)),
    from: normalizeShareId(myDeviceId) ?? undefined,
    sentAt: Date.now()
  };

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 15000);

  try {
    // Content-Type text/plain = requête CORS simple (sans préflight OPTIONS) compatible Google Apps Script
    const res = await fetch(SHARE_RELAY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain; charset=utf-8'
      },
      redirect: 'follow',
      body: JSON.stringify({ targetId, payload }),
      signal: controller.signal
    });

    let data: { ok?: boolean; status?: number; error?: string } | null = null;
    try {
      data = (await res.json()) as { ok?: boolean; status?: number; error?: string };
    } catch {
      data = null;
    }

    if (res.status === 429 || data?.status === 429) {
      return { ok: false, error: 'Trop d’envois rapprochés. Réessaie dans quelques instants.' };
    }
    if (!res.ok || !data?.ok) {
      const detail = data?.error ? ` (${data.error})` : ` (HTTP ${res.status})`;
      return { ok: false, error: `Le relais n’a pas répondu${detail}.` };
    }

    return { ok: true, targetId, sid };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return { ok: false, error: 'Réseau trop lent. Essaie le partage par SMS.' };
    }
    return { ok: false, error: 'Impossible de joindre le relais réseau. Essaie par SMS.' };
  } finally {
    window.clearTimeout(timer);
  }
}

async function fetchRelayWaypoints(
  normalizedId: string,
  signal?: AbortSignal
): Promise<{ ok: boolean; items: SharedWaypointPayload[] }> {
  const url = `${SHARE_RELAY_URL}?id=${encodeURIComponent(normalizedId)}&_t=${Date.now()}`;
  const res = await fetch(url, {
    method: 'GET',
    redirect: 'follow',
    cache: 'no-store',
    signal
  });
  if (!res.ok) return { ok: false, items: [] };

  const data = (await res.json()) as { ok?: boolean; items?: unknown[] };
  if (!data?.ok || !Array.isArray(data.items)) {
    return { ok: false, items: [] };
  }

  const received: SharedWaypointPayload[] = [];
  for (const raw of data.items) {
    const payload = validatePayload(raw);
    if (!payload) continue;
    if (hasReceivedShare(payload.sid)) continue;
    markShareReceived(payload.sid);
    received.push(payload);
  }
  return { ok: true, items: received };
}

export async function pollSharedWaypoints(myDeviceId: string): Promise<SharedWaypointPayload[]> {
  const norm = normalizeShareId(myDeviceId);
  if (!norm || !navigator.onLine) return [];

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);

  try {
    const { items } = await fetchRelayWaypoints(norm, controller.signal);
    return items;
  } catch {
    return [];
  } finally {
    window.clearTimeout(timer);
  }
}

export function subscribeSharedWaypoints(
  myDeviceId: string,
  onReceive: (payload: SharedWaypointPayload) => void,
  onStatus?: (status: 'connecting' | 'connected' | 'offline') => void
): () => void {
  const norm = normalizeShareId(myDeviceId);
  if (!norm || !navigator.onLine) {
    onStatus?.('offline');
    return () => undefined;
  }

  let stopped = false;
  let inFlight = false;
  let activeController: AbortController | null = null;

  onStatus?.('connecting');

  const runCheck = async () => {
    if (stopped || inFlight) return;
    if (!navigator.onLine) {
      onStatus?.('offline');
      return;
    }

    inFlight = true;
    const controller = new AbortController();
    activeController = controller;
    const timer = window.setTimeout(() => controller.abort(), 12000);

    try {
      const { ok, items } = await fetchRelayWaypoints(norm, controller.signal);
      if (stopped) return;
      onStatus?.(ok ? 'connected' : navigator.onLine ? 'connecting' : 'offline');
      for (const payload of items) {
        if (stopped) break;
        onReceive(payload);
      }
    } catch {
      if (!stopped) {
        onStatus?.(navigator.onLine ? 'connecting' : 'offline');
      }
    } finally {
      window.clearTimeout(timer);
      if (activeController === controller) {
        activeController = null;
      }
      inFlight = false;
    }
  };

  void runCheck();

  const intervalId = window.setInterval(() => {
    if (document.visibilityState === 'visible') {
      void runCheck();
    }
  }, POLL_INTERVAL_MS);

  const onVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
      void runCheck();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  return () => {
    stopped = true;
    window.clearInterval(intervalId);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    activeController?.abort();
  };
}

// --- Partage de secours par Lien magique & Code court SMS (0 serveur, marche en 2G/Edge) ---

export function buildShareUrl(wp: Waypoint, fromId?: string): string {
  const cleanName =
    wp.name.replace(/^partage\s*[-–—]\s*/i, '').replace(/~/g, ' ').trim().slice(0, 48) || 'Repère';
  const parts = [wp.type, wp.lat.toFixed(5), wp.lng.toFixed(5), cleanName];
  const normFrom = fromId ? normalizeShareId(fromId) : null;
  if (normFrom) parts.push(normFrom);
  const encoded = parts.map((p) => encodeURIComponent(p)).join('~');
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}?wp=${encoded}`;
}

export function buildShareSmsCode(wp: Waypoint): string {
  const cleanName = wp.name.replace(/^partage\s*[-–—]\s*/i, '').trim().slice(0, 40) || 'Repère';
  return `BB:${wp.type}:${wp.lat.toFixed(5)},${wp.lng.toFixed(5)}:${cleanName}`;
}

function parseCompactWpParam(paramValue: string): SharedWaypointPayload | null {
  const sep = paramValue.includes('~') ? '~' : ',';
  const parts = paramValue.split(sep);
  if (parts.length < 3) return null;
  const safeDecode = (s: string) => {
    try {
      return decodeURIComponent(s.replace(/\+/g, ' '));
    } catch {
      return s;
    }
  };
  const rawType = safeDecode(parts[0] || 'poi');
  const lat = Number.parseFloat(parts[1]);
  const lng = Number.parseFloat(parts[2]);
  const name = parts[3] ? safeDecode(parts[3]) : 'Repère';
  const from = parts[4] ? safeDecode(parts[4]) : undefined;
  return validatePayload({
    v: 1,
    sid: `url-${lat.toFixed(5)}-${lng.toFixed(5)}-${name.slice(0, 14)}`,
    name,
    type: rawType,
    lat,
    lng,
    from,
    sentAt: Date.now()
  });
}

export function parseShareInput(raw: string): SharedWaypointPayload | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // 1. Lien contenant ?wp=...
  const urlMatch = trimmed.match(/[?&]wp=([^\s&#]+)/i);
  if (urlMatch && urlMatch[1]) {
    const parsed = parseCompactWpParam(urlMatch[1]);
    if (parsed) return parsed;
  }

  // 2. Code court SMS : BB:camp:48.40470,2.70160:Nom du lieu
  const bbMatch = trimmed.match(
    /BB:([a-z]+):(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(?::([^\r\n]+))?/i
  );
  if (bbMatch) {
    const [, rawType, latStr, lngStr, rawName] = bbMatch;
    return validatePayload({
      v: 1,
      sid: `sms-${Number(latStr).toFixed(5)}-${Number(lngStr).toFixed(5)}-${(rawName || 'Repere').slice(0, 12)}`,
      name: (rawName || 'Repère').trim(),
      type: rawType.toLowerCase(),
      lat: Number.parseFloat(latStr),
      lng: Number.parseFloat(lngStr),
      sentAt: Date.now()
    });
  }

  // 3. Secours : simple paire de coordonnées "48.40470, 2.70160"
  const coordMatch = trimmed.match(/(-?\d{1,2}\.\d{3,})\s*[,;\s]\s*(-?\d{1,3}\.\d{3,})/);
  if (coordMatch) {
    return validatePayload({
      v: 1,
      sid: `geo-${Number(coordMatch[1]).toFixed(5)}-${Number(coordMatch[2]).toFixed(5)}`,
      name: 'Position reçue',
      type: 'poi',
      lat: Number.parseFloat(coordMatch[1]),
      lng: Number.parseFloat(coordMatch[2]),
      sentAt: Date.now()
    });
  }

  return null;
}

export function extractSharedWaypointFromCurrentUrl(): SharedWaypointPayload | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawWp = params.get('wp');
    if (!rawWp) return null;

    const payload = parseCompactWpParam(rawWp);
    // Nettoie l'URL pour éviter de ré-importer au prochain rechargement
    params.delete('wp');
    const cleanSearch = params.toString();
    const nextUrl = `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ''}${window.location.hash}`;
    window.history.replaceState({}, '', nextUrl);
    return payload;
  } catch {
    return null;
  }
}
