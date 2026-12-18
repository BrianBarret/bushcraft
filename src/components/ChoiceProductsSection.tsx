import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, ExternalLink, ShieldCheck, WifiOff } from 'lucide-react';
import { CatalogConfigMentions, CatalogProduct, ProductTier } from '../types';
import { formatWeight } from '../data/preparation';

interface Props {
  products: CatalogProduct[];
  config: CatalogConfigMentions;
  isOnline: boolean;
  sectionRef?: React.RefObject<HTMLDivElement | null>;
}

const TIER_META: Record<ProductTier, { label: string; subtitle: string; className: string }> = {
  essentiel: {
    label: 'Essentiel',
    subtitle: 'Fiable & accessible',
    className: 'tier-essentiel'
  },
  equilibre: {
    label: 'Équilibre',
    subtitle: 'Meilleur compromis',
    className: 'tier-equilibre'
  },
  reference: {
    label: 'Référence',
    subtitle: 'Durable / Expert',
    className: 'tier-reference'
  }
};

const TOPO_LINES: Array<{ d: string; major?: boolean }> = [
  { d: 'M -40 42 C 18 16, 68 8, 128 -26' },
  { d: 'M -40 66 C 24 38, 76 28, 152 -22' },
  { d: 'M -40 90 C 30 62, 86 44, 178 -18', major: true },
  { d: 'M -40 116 C 32 82, 98 62, 206 -16' },
  { d: 'M -40 142 C 42 104, 114 78, 236 -14' },
  { d: 'M -40 168 C 48 128, 130 98, 268 -12' },
  { d: 'M -40 194 C 54 152, 146 116, 302 -10', major: true },
  { d: 'M -36 222 C 66 176, 164 134, 336 -8' },
  { d: 'M -8 240 C 86 196, 184 152, 370 -6' },
  { d: 'M 24 246 C 118 202, 214 164, 404 -4' },
  { d: 'M 64 248 C 154 206, 248 172, 438 2', major: true },
  { d: 'M 108 248 C 194 210, 286 178, 460 30' },
  { d: 'M 156 248 C 238 214, 326 184, 460 66' },
  { d: 'M 206 248 C 282 218, 366 190, 460 104' },
  { d: 'M 258 248 C 326 222, 398 198, 460 144', major: true },
  { d: 'M 312 248 C 368 228, 418 210, 460 184' }
];

const TierTopoTexture: React.FC = () => (
  <svg
    className="choice-topo-bg"
    viewBox="0 0 420 220"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    {TOPO_LINES.map((line, i) => (
      <path
        key={i}
        d={line.d}
        fill="none"
        stroke="currentColor"
        strokeWidth={line.major ? 1.55 : 1.05}
        strokeLinecap="round"
        opacity={line.major ? 0.95 : 0.65}
      />
    ))}
  </svg>
);

export const ChoiceProductsSection: React.FC<Props> = ({
  products,
  config,
  isOnline,
  sectionRef
}) => {
  const subGroups = useMemo(() => {
    const names: string[] = [];
    products.forEach((p) => {
      if (p.subGroup && !names.includes(p.subGroup)) {
        names.push(p.subGroup);
      }
    });
    return names;
  }, [products]);

  const [activeSubGroup, setActiveSubGroup] = useState<string>(subGroups[0] ?? '');

  useEffect(() => {
    setActiveSubGroup(subGroups[0] ?? '');
  }, [subGroups]);

  if (products.length === 0) return null;

  const hasSubGroupTabs = subGroups.length > 1;
  const visibleProducts = hasSubGroupTabs
    ? products.filter((p) => (p.subGroup ?? '') === activeSubGroup)
    : products;

  const hasAffiliateLink = products.some((p) => p.links.some((l) => l.affiliate));

  return (
    <section
      ref={sectionRef}
      className="choice-products-section"
      aria-label="Sélection de matériel recommandée"
    >
      <div className="choice-products-head">
        <div>
          <h2 className="choice-products-title">Notre sélection matériel</h2>
          <p className="choice-products-sub">
            {hasSubGroupTabs
              ? 'Choisis la catégorie puis compare les 3 niveaux de gamme.'
              : '3 niveaux pour t’équiper selon ton budget et ta pratique.'}
          </p>
        </div>
      </div>

      {/* Onglets de sous-groupes (ex. Couteau fixe / Scie pliante) si présents */}
      {hasSubGroupTabs && (
        <div className="choice-subgroups" role="tablist" aria-label="Sous-catégories">
          {subGroups.map((sg) => {
            const count = products.filter((p) => p.subGroup === sg).length;
            const active = sg === activeSubGroup;
            return (
              <button
                key={sg}
                type="button"
                role="tab"
                aria-selected={active}
                className={`choice-subgroup-pill ${active ? 'is-active' : ''}`}
                onClick={() => setActiveSubGroup(sg)}
              >
                {sg} <span className="choice-subgroup-count">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Cartes produits (Essentiel → Équilibre → Référence) */}
      <div className="choice-product-list">
        {visibleProducts.map((product) => {
          const meta = TIER_META[product.tier];
          const primaryLink = product.links[0];
          const secondaryLink = product.links[1];
          return (
            <article
              key={product.id}
              className={`choice-product-card ${meta.className}`}
            >
              <TierTopoTexture />
              <div className="choice-product-top">
                <span className={`choice-tier-badge ${meta.className}`}>
                  {product.tier === 'reference' && <Award size={11} />}
                  {meta.label}
                </span>

                <div className="choice-product-chips">
                  {product.weightG && product.weightG > 0 && (
                    <span className="choice-meta-chip mono">~{formatWeight(product.weightG)}</span>
                  )}
                  {product.priceHint && (
                    <span className="choice-price-chip mono">{product.priceHint}</span>
                  )}
                </div>
              </div>

              <div className="choice-product-name-wrap">
                {product.brand && <div className="choice-product-brand">{product.brand}</div>}
                <h3 className="choice-product-name">{product.name}</h3>
              </div>

              {product.validatedBy && (
                <div className="choice-validated-pill">
                  <CheckCircle2 size={12} />
                  <span>Validé · {product.validatedBy}</span>
                </div>
              )}

              {product.why && <p className="choice-product-why">{product.why}</p>}

              {product.links.length > 0 && (
                <div className="choice-product-actions">
                  {isOnline ? (
                    <>
                      {primaryLink && (
                        <a
                          href={primaryLink.url}
                          target="_blank"
                          rel={
                            primaryLink.affiliate
                              ? 'noopener noreferrer sponsored'
                              : 'noopener noreferrer'
                          }
                          className="choice-shop-btn"
                        >
                          <span>Voir chez {primaryLink.merchant}</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                      {secondaryLink && (
                        <a
                          href={secondaryLink.url}
                          target="_blank"
                          rel={
                            secondaryLink.affiliate
                              ? 'noopener noreferrer sponsored'
                              : 'noopener noreferrer'
                          }
                          className="choice-shop-secondary"
                        >
                          ou chez {secondaryLink.merchant} ↗
                        </a>
                      )}
                    </>
                  ) : (
                    <div className="choice-offline-note">
                      <WifiOff size={13} />
                      <span>
                        Hors ligne — référence consultable, connexion requise pour ouvrir{' '}
                        {primaryLink?.merchant ?? 'la boutique'}.
                      </span>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Encart optionnel de validation par une référence du milieu (piloté à chaud via Google Sheets) */}
      {config.validationBannerActive && (
        <div className="choice-validation-banner">
          <ShieldCheck size={18} className="choice-validation-ico" />
          <div className="choice-validation-body">
            <strong>{config.validationBannerTitle}</strong>
            {config.validationBannerText && <p>{config.validationBannerText}</p>}
            {config.validationBannerUrl && isOnline && (
              <a
                href={config.validationBannerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="choice-validation-link"
              >
                En savoir plus <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      )}

      {/* Mention transparence & affiliation (modifiable à chaud dans Config_Mentions) */}
      <div className="choice-transparency-box">
        <p>{config.transparencyNotice}</p>
        {hasAffiliateLink && config.affiliateNotice && <p>{config.affiliateNotice}</p>}
        {config.catalogUpdatedLabel && (
          <div className="choice-updated-tag">
            Catalogue vérifié : {config.catalogUpdatedLabel}
          </div>
        )}
      </div>
    </section>
  );
};
