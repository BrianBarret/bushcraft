import React, { useEffect } from 'react';
import { Backpack, ChevronLeft, ChevronRight, Compass, Star, X } from 'lucide-react';
import { PageId } from '../types';

interface Props {
  open: boolean;
  hidden: boolean;
  currentPage: PageId;
  waterActiveTab: 'water' | 'aid';
  fiveCDone: number;
  fiveCTotal: number;
  onToggle: () => void;
  onClose: () => void;
  onOpenKnifeGuide: () => void;
  onOpenPackGuide: () => void;
  onOpenFirstAid: () => void;
  onOpenFieldCraft: () => void;
  onOpenFiveC: () => void;
}

const BladeIcon: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M19.5 4.5 9 15l-4.5 1.5L6 12 16.5 1.5a2.1 2.1 0 0 1 3 3Z" />
    <path d="m14 7 3 3" />
    <path d="m3 21 3.5-3.5" />
  </svg>
);

const FirstAidIcon: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="6" width="18" height="14" rx="3" />
    <path d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6" />
    <path d="M12 10v6M9 13h6" />
  </svg>
);

export const GuidesDrawer: React.FC<Props> = ({
  open,
  hidden,
  currentPage,
  waterActiveTab,
  fiveCDone,
  fiveCTotal,
  onToggle,
  onClose,
  onOpenKnifeGuide,
  onOpenPackGuide,
  onOpenFirstAid,
  onOpenFieldCraft,
  onOpenFiveC
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (hidden && !open) return null;

  const isKnifeActive = currentPage === 'knife-guide';
  const isPackActive = currentPage === 'pack-guide';
  const isAidActive = currentPage === 'water' && waterActiveTab === 'aid';
  const isFieldCraftActive = currentPage === 'field-craft';
  const allFiveCDone = fiveCTotal > 0 && fiveCDone >= fiveCTotal;

  const handleSelect = (action: () => void) => {
    onClose();
    action();
  };

  return (
    <>
      {/* Languette verticale flottante sur le bord droit (zone pouce) */}
      {!hidden && !open && (
        <button
          type="button"
          className="guides-edge-tab"
          onClick={onToggle}
          aria-label="Ouvrir les guides pratiques"
          aria-expanded={open}
          title="Guides pratiques"
        >
          <ChevronLeft size={12} className="guides-edge-chevron" aria-hidden="true" />
          <span className="guides-edge-label">GUIDES</span>
        </button>
      )}

      {/* Tiroir latéral droit */}
      {open && (
        <div
          className="guides-drawer-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Guides pratiques"
        >
          <div className="guides-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="guides-drawer-head">
              <div>
                <div className="guides-drawer-title">Guides pratiques</div>
                <div className="guides-drawer-sub">Accès direct hors ligne</div>
              </div>
              <button
                type="button"
                className="guides-drawer-close"
                onClick={onClose}
                aria-label="Fermer les guides pratiques"
              >
                <X size={16} />
              </button>
            </div>

            <nav className="guides-drawer-list" aria-label="Raccourcis guides">
              <button
                type="button"
                className={`guides-drawer-item ${isKnifeActive ? 'is-active' : ''}`}
                onClick={() => handleSelect(onOpenKnifeGuide)}
              >
                <span className="guides-item-ico is-amber">
                  <BladeIcon />
                </span>
                <span className="guides-item-text">
                  <span className="guides-item-title">Guide des Lames</span>
                  <span className="guides-item-sub">Acier, émouture, affûtage &amp; sécurité</span>
                </span>
                <ChevronRight size={15} className="guides-item-arrow" aria-hidden="true" />
              </button>

              <button
                type="button"
                className={`guides-drawer-item ${isPackActive ? 'is-active' : ''}`}
                onClick={() => handleSelect(onOpenPackGuide)}
              >
                <span className="guides-item-ico is-emerald">
                  <Backpack size={18} />
                </span>
                <span className="guides-item-text">
                  <span className="guides-item-title">Sac : Poids &amp; Répartition</span>
                  <span className="guides-item-sub">Zones de charge &amp; poids en direct</span>
                </span>
                <ChevronRight size={15} className="guides-item-arrow" aria-hidden="true" />
              </button>

              <button
                type="button"
                className={`guides-drawer-item ${isAidActive ? 'is-active' : ''}`}
                onClick={() => handleSelect(onOpenFirstAid)}
              >
                <span className="guides-item-ico is-rose">
                  <FirstAidIcon />
                </span>
                <span className="guides-item-text">
                  <span className="guides-item-title">Premiers secours</span>
                  <span className="guides-item-sub">Fiches réflexes terrain hors réseau</span>
                </span>
                <ChevronRight size={15} className="guides-item-arrow" aria-hidden="true" />
              </button>

              <button
                type="button"
                className={`guides-drawer-item ${isFieldCraftActive ? 'is-active' : ''}`}
                onClick={() => handleSelect(onOpenFieldCraft)}
              >
                <span className="guides-item-ico is-emerald">
                  <Compass size={18} />
                </span>
                <span className="guides-item-text">
                  <span className="guides-item-title">Savoir-faire Terrain</span>
                  <span className="guides-item-sub">Spot bivouac, orientation &amp; nuages</span>
                </span>
                <ChevronRight size={15} className="guides-item-arrow" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="guides-drawer-item"
                onClick={() => handleSelect(onOpenFiveC)}
              >
                <span className="guides-item-ico is-sky">
                  <Star size={17} />
                </span>
                <span className="guides-item-text">
                  <span className="guides-item-title-row">
                    <span className="guides-item-title">Rappel 5C</span>
                    <span className={`guides-fivec-pill ${allFiveCDone ? 'is-ok' : ''}`}>
                      {allFiveCDone ? `✓ ${fiveCDone}/${fiveCTotal}` : `${fiveCDone}/${fiveCTotal}`}
                    </span>
                  </span>
                  <span className="guides-item-sub">Coupant, Combustion, Couvrant…</span>
                </span>
                <ChevronRight size={15} className="guides-item-arrow" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};
