import { CatalogConfigMentions } from '../types';

/**
 * Identifiant du Google Sheet maître (la partie entre /d/ et /edit dans l'URL).
 * Exemple : https://docs.google.com/spreadsheets/d/1AbCdEfGh.../edit -> '1AbCdEfGh...'
 *
 * Peut aussi être injecté au build via la variable d'environnement VITE_CATALOG_SHEET_ID.
 * Laisse vide tant que ton Google Sheet n'est pas encore publié : l'appli utilisera
 * alors le snapshot embarqué public/data/catalog.json (100 % hors ligne).
 */
export const GOOGLE_SHEET_ID: string =
  (import.meta.env.VITE_CATALOG_SHEET_ID as string | undefined)?.trim() ||
  '1oc58N0ifshYtEaZMkaMhq_lmQ6duuZbq-fn8YvmyXNw';

export const CATALOG_SHEET_TABS = {
  products: 'Catalogue_Produits',
  config: 'Config_Mentions'
} as const;

/** Intervalle avant un rafraîchissement silencieux en arrière-plan (2 min). */
export const CATALOG_REFRESH_TTL_MS = 2 * 60 * 1000;

export const DEFAULT_CATALOG_CONFIG: CatalogConfigMentions = {
  transparencyNotice:
    'Ordres de prix indicatifs. Sélection indépendante orientée terrain, fiabilité et rapport poids/durabilité.',
  affiliateNotice:
    'Certains liens sont affiliés : ils soutiennent le développement gratuit de l’application, sans aucun surcoût pour vous.',
  validationBannerActive: false,
  validationBannerTitle: 'Sélection relue et validée sur le terrain',
  validationBannerText: 'Matériel testé et approuvé en conditions réelles de bivouac.',
  validationBannerUrl: '',
  catalogUpdatedLabel: 'Décembre 2026'
};
