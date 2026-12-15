import {
  CatalogConfigMentions,
  CatalogData,
  CatalogMerchantLink,
  CatalogProduct,
  ProductTier
} from '../types';
import { DEFAULT_CATALOG_CONFIG } from '../data/catalogConfig';

/**
 * Parseur CSV RFC-4180 léger (gère guillemets, virgules internes, retours ligne et BOM UTF-8).
 */
export function parseCsv(text: string): string[][] {
  const clean = text.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\r') {
        if (clean[i + 1] === '\n') i++;
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else if (ch === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function normalizeHeader(h: string): string {
  return h
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '_');
}

function parseBool(val: string | undefined): boolean {
  if (!val) return false;
  const v = val.trim().toLowerCase();
  return v === 'oui' || v === 'yes' || v === 'true' || v === '1' || v === 'x';
}

export function normalizeTier(val: string | undefined): ProductTier | null {
  if (!val) return null;
  const v = val
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (v === 'essentiel' || v === '1' || v === 'budget') return 'essentiel';
  if (v === 'equilibre' || v === '2' || v === 'compromis') return 'equilibre';
  if (v === 'reference' || v === '3' || v === 'premium' || v === 'expert') return 'reference';
  return null;
}

export function sanitizeHttpUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const u = new URL(trimmed);
    if (u.protocol === 'https:' || u.protocol === 'http:') {
      return u.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function parseConfigCsv(csvText: string): CatalogConfigMentions {
  const rows = parseCsv(csvText);
  const map: Record<string, string> = {};

  for (let i = 1; i < rows.length; i++) {
    const key = normalizeHeader(rows[i][0] ?? '');
    const val = (rows[i][1] ?? '').trim();
    if (key) map[key] = val;
  }

  return {
    transparencyNotice: map.mention_transparence || DEFAULT_CATALOG_CONFIG.transparencyNotice,
    affiliateNotice: map.mention_affiliation || DEFAULT_CATALOG_CONFIG.affiliateNotice,
    validationBannerActive: parseBool(map.bandeau_validation_actif),
    validationBannerTitle:
      map.bandeau_validation_titre || DEFAULT_CATALOG_CONFIG.validationBannerTitle,
    validationBannerText:
      map.bandeau_validation_texte || DEFAULT_CATALOG_CONFIG.validationBannerText,
    validationBannerUrl: sanitizeHttpUrl(map.bandeau_validation_url) || undefined,
    catalogUpdatedLabel: map.maj_catalogue_label || undefined
  };
}

export function parseProductsCsv(csvText: string): CatalogProduct[] {
  const rows = parseCsv(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0].map(normalizeHeader);
  const idx = (name: string) => headers.indexOf(name);

  const iActif = idx('actif');
  const iItemIds = idx('item_ids');
  const iSubGroup = idx('sous_groupe');
  const iGamme = idx('gamme');
  const iMarque = idx('marque');
  const iNom = idx('nom_produit');
  const iPourquoi = idx('pourquoi');
  const iPrix = idx('prix_indicatif');
  const iPoids = idx('poids_g');
  const iMarchand = idx('marchand');
  const iUrl = idx('url');
  const iAff = idx('affilie');
  const iMarchand2 = idx('marchand_2');
  const iUrl2 = idx('url_2');
  const iAff2 = idx('affilie_2');
  const iValidePar = idx('valide_par');
  const iDateVerif = idx('date_verif');

  if (iItemIds < 0 || iGamme < 0 || iNom < 0) return [];

  const products: CatalogProduct[] = [];

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    if (!row || row.every((c) => !c.trim())) continue;

    if (iActif >= 0 && !parseBool(row[iActif])) continue;

    const itemIds = (row[iItemIds] ?? '')
      .split(/[,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const tier = normalizeTier(row[iGamme]);
    const name = (row[iNom] ?? '').trim();
    const brand = iMarque >= 0 ? (row[iMarque] ?? '').trim() : '';

    if (itemIds.length === 0 || !tier || !name) continue;

    const links: CatalogMerchantLink[] = [];
    const url1 = iUrl >= 0 ? sanitizeHttpUrl(row[iUrl]) : null;
    if (url1) {
      links.push({
        merchant: (iMarchand >= 0 ? (row[iMarchand] ?? '').trim() : '') || 'Voir l’offre',
        url: url1,
        affiliate: iAff >= 0 ? parseBool(row[iAff]) : false
      });
    }

    const url2 = iUrl2 >= 0 ? sanitizeHttpUrl(row[iUrl2]) : null;
    if (url2) {
      links.push({
        merchant: (iMarchand2 >= 0 ? (row[iMarchand2] ?? '').trim() : '') || 'Autre marchand',
        url: url2,
        affiliate: iAff2 >= 0 ? parseBool(row[iAff2]) : false
      });
    }

    const rawWeight = iPoids >= 0 ? (row[iPoids] ?? '').replace(/[^\d.,]/g, '').replace(',', '.') : '';
    const parsedWeight = rawWeight ? Math.round(Number(rawWeight)) : NaN;

    products.push({
      id: `p-${r}-${itemIds[0]}-${tier}`,
      itemIds,
      subGroup: iSubGroup >= 0 ? (row[iSubGroup] ?? '').trim() || undefined : undefined,
      tier,
      brand,
      name,
      why: iPourquoi >= 0 ? (row[iPourquoi] ?? '').trim() : '',
      priceHint: iPrix >= 0 ? (row[iPrix] ?? '').trim() : '',
      weightG: Number.isFinite(parsedWeight) && parsedWeight > 0 ? parsedWeight : undefined,
      links,
      validatedBy: iValidePar >= 0 ? (row[iValidePar] ?? '').trim() || undefined : undefined,
      verifiedAt: iDateVerif >= 0 ? (row[iDateVerif] ?? '').trim() || undefined : undefined
    });
  }

  return products;
}

export function buildCatalogFromCsvs(productsCsv: string, configCsv?: string): CatalogData {
  const products = parseProductsCsv(productsCsv);
  const config = configCsv ? parseConfigCsv(configCsv) : { ...DEFAULT_CATALOG_CONFIG };
  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    source: 'live',
    config,
    products
  };
}
