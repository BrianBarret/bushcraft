import { CatalogData, CatalogProduct, ProductTier } from '../types';
import {
  CATALOG_REFRESH_TTL_MS,
  CATALOG_SHEET_TABS,
  DEFAULT_CATALOG_CONFIG,
  GOOGLE_SHEET_ID
} from '../data/catalogConfig';
import { buildCatalogFromCsvs } from './catalogParser';

const STORAGE_KEY_CATALOG = 'sylva_catalog_cache_v1';
const STORAGE_KEY_LAST_SYNC = 'sylva_catalog_last_sync_v1';

const TIER_ORDER: Record<ProductTier, number> = {
  essentiel: 0,
  equilibre: 1,
  reference: 2
};

export function readCachedCatalog(): CatalogData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CATALOG);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CatalogData;
    if (!parsed || !Array.isArray(parsed.products) || !parsed.config) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedCatalog(data: CatalogData): void {
  try {
    localStorage.setItem(STORAGE_KEY_CATALOG, JSON.stringify(data));
    localStorage.setItem(STORAGE_KEY_LAST_SYNC, String(Date.now()));
  } catch {
    // Quota localStorage plein ou navigation privée stricte : on ignore silencieusement
  }
}

function getLastSyncAgeMs(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LAST_SYNC);
    if (!raw) return Infinity;
    const ts = Number(raw);
    return Number.isFinite(ts) ? Date.now() - ts : Infinity;
  } catch {
    return Infinity;
  }
}

async function fetchWithTimeout(url: string, timeoutMs = 8000): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      cache: 'no-store',
      signal: controller.signal
    });
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Charge le snapshot statique embarqué (public/data/catalog.json),
 * précaché par le Service Worker pour un fonctionnement 100 % hors ligne.
 */
export async function loadSnapshotCatalog(baseUrl: string): Promise<CatalogData | null> {
  try {
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    const res = await fetch(`${normalizedBase}data/catalog.json`);
    if (!res.ok) return null;
    const data = (await res.json()) as CatalogData;
    if (!data || !Array.isArray(data.products)) return null;
    return {
      ...data,
      config: { ...DEFAULT_CATALOG_CONFIG, ...(data.config ?? {}) }
    };
  } catch {
    return null;
  }
}

/**
 * Récupère en direct (à chaud) les 2 onglets CSV publics du Google Sheet maître.
 * Ne jette jamais d'erreur bloquante : retourne null en cas de souci réseau ou format.
 */
export async function fetchLiveCatalogFromSheet(sheetId: string): Promise<CatalogData | null> {
  const cleanId = sheetId.trim();
  if (!cleanId) return null;

  const base = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(cleanId)}/gviz/tq?tqx=out:csv&sheet=`;
  const productsUrl = `${base}${encodeURIComponent(CATALOG_SHEET_TABS.products)}`;
  const configUrl = `${base}${encodeURIComponent(CATALOG_SHEET_TABS.config)}`;

  try {
    const [prodRes, cfgRes] = await Promise.all([
      fetchWithTimeout(productsUrl, 8000),
      fetchWithTimeout(configUrl, 8000).catch(() => null)
    ]);

    if (!prodRes.ok) return null;
    const prodCsv = await prodRes.text();
    // Garde-fou : si Google renvoie une page HTML de connexion (Sheet non partagé), on rejette proprement
    if (prodCsv.trim().startsWith('<!DOCTYPE') || prodCsv.trim().startsWith('<html')) {
      return null;
    }

    let cfgCsv: string | undefined;
    if (cfgRes && cfgRes.ok) {
      const txt = await cfgRes.text();
      if (!txt.trim().startsWith('<!DOCTYPE') && !txt.trim().startsWith('<html')) {
        cfgCsv = txt;
      }
    }

    const catalog = buildCatalogFromCsvs(prodCsv, cfgCsv);
    // On évite d'écraser un cache sain avec un tableau accidentellement vide si l'en-tête était absent
    if (catalog.products.length === 0 && !prodCsv.toLowerCase().includes('item_ids')) {
      return null;
    }

    writeCachedCatalog(catalog);
    return catalog;
  } catch {
    return null;
  }
}

/**
 * Orchestrateur hybride appelé au lancement de l'appli (et au retour en ligne) :
 * 1. Utilise immédiatement le cache local ou le snapshot embarqué (0 latence, 100 % hors ligne)
 * 2. Si GOOGLE_SHEET_ID est renseigné et l'appareil en ligne, rafraîchit en arrière-plan à chaud
 */
export async function hydrateCatalog(
  baseUrl: string,
  onUpdate: (data: CatalogData) => void,
  options?: { forceLive?: boolean }
): Promise<CatalogData | null> {
  const cached = readCachedCatalog();
  let current: CatalogData | null = cached;

  // Toujours charger le snapshot si pas de cache, ou si le snapshot embarqué est plus récent qu'un vieux cache
  const snapshot = await loadSnapshotCatalog(baseUrl);
  if (snapshot) {
    const snapTs = Date.parse(snapshot.generatedAt || '') || 0;
    const cacheTs = Date.parse(cached?.generatedAt || '') || 0;
    if (!cached || (cached.source === 'snapshot' && snapTs > cacheTs)) {
      current = snapshot;
      onUpdate(snapshot);
    }
  }

  // Mise à jour à chaud depuis Google Sheets si configuré & en ligne
  const shouldRefresh =
    Boolean(GOOGLE_SHEET_ID) &&
    navigator.onLine &&
    (Boolean(options?.forceLive) || getLastSyncAgeMs() > CATALOG_REFRESH_TTL_MS || !cached);

  if (shouldRefresh) {
    const live = await fetchLiveCatalogFromSheet(GOOGLE_SHEET_ID);
    if (live) {
      current = live;
      onUpdate(live);
    }
  }

  return current;
}

/**
 * Retourne les produits actifs pour un item donné, triés Essentiel → Équilibre → Référence.
 */
export function getProductsForItem(
  catalog: CatalogData | null,
  itemId: string
): CatalogProduct[] {
  if (!catalog || !itemId) return [];
  return catalog.products
    .filter((p) => p.itemIds.includes(itemId))
    .sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier]);
}
