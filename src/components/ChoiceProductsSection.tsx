import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, ExternalLink, ShieldCheck, Sparkles, WifiOff } from 'lucide-react';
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
          const isFeatured = product.tier === 'equilibre';

          return (
            <article
              key={product.id}
              className={`choice-product-card ${meta.className} ${isFeatured ? 'is-featured' : ''}`}
            >
              <div className="choice-product-top">
                <span className={`choice-tier-badge ${meta.className}`}>
                  {isFeatured && <Sparkles size={11} />}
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
                          className={`choice-shop-btn ${isFeatured ? 'is-primary' : ''}`}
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
