import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  Check,
  Download,
  Flashlight,
  Info,
  Mail,
  PhoneCall,
  RefreshCw,
  RotateCcw,
  Share2,
  Shield,
  Smartphone,
  Wifi,
  WifiOff,
  Wrench,
  X
} from 'lucide-react';
import { DEFAULT_CATALOG_CONFIG } from '../data/catalogConfig';
import { CatalogData } from '../types';

const APP_EDITOR_NAME = 'Bivouac & Braise';
const APP_AUTHOR = 'Brian BARRET';
const APP_COMPANY = 'BW&P';
const SUPPORT_EMAIL = 'brian.barret@laposte.net';

const SOS_NUMBERS = [
  { id: '112', label: 'Secours Europe', href: 'tel:112', confirmLabel: 'Appeler 112 ?', primary: true },
  { id: '114', label: 'Urgence SMS', href: 'sms:114', confirmLabel: 'SMS au 114 ?', primary: false },
  { id: '18', label: 'Pompiers', href: 'tel:18', confirmLabel: 'Appeler 18 ?', primary: false },
  { id: '15', label: 'SAMU', href: 'tel:15', confirmLabel: 'Appeler 15 ?', primary: false }
] as const;

interface Props {
  open: boolean;
  onClose: () => void;
  appVersion: string;
  isOnline: boolean;
  isStandalone: boolean;
  catalog: CatalogData | null;
  checkedCount: number;
  rearTorchActive: boolean;
  rearTorchLoading: boolean;
  rearTorchError: string | null;
  onStartScreenTorch: () => void;
  onToggleRearTorch: () => void;
  onRefreshCatalog: () => Promise<boolean>;
  onInstallClick: () => void;
  onResetAllChecklists: () => void;
}

type ModalTab = 'tools' | 'about';

export const ToolsInfoModal: React.FC<Props> = ({
  open,
  onClose,
  appVersion,
  isOnline,
  isStandalone,
  catalog,
  checkedCount,
  rearTorchActive,
  rearTorchLoading,
  rearTorchError,
  onStartScreenTorch,
  onToggleRearTorch,
  onRefreshCatalog,
  onInstallClick,
  onResetAllChecklists
}) => {
  const [tab, setTab] = useState<ModalTab>('tools');
  const [refreshing, setRefreshing] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const [armedSos, setArmedSos] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setFeedback(null);
      setConfirmResetAll(false);
      setArmedSos(null);
    }
  }, [open]);

  useEffect(() => {
    setArmedSos(null);
    setConfirmResetAll(false);
  }, [tab]);

  useEffect(() => {
    if (!armedSos) return;
    const t = window.setTimeout(() => setArmedSos(null), 4000);
    return () => window.clearTimeout(t);
  }, [armedSos]);

  useEffect(() => {
    if (!feedback) return;
    const t = window.setTimeout(() => setFeedback(null), 2600);
    return () => window.clearTimeout(t);
  }, [feedback]);

  useEffect(() => {
    if (!confirmResetAll) return;
    const t = window.setTimeout(() => setConfirmResetAll(false), 3500);
    return () => window.clearTimeout(t);
  }, [confirmResetAll]);

  if (!open) return null;

  const handleRefresh = async () => {
    if (!isOnline || refreshing) return;
    setRefreshing(true);
    setFeedback(null);
    const ok = await onRefreshCatalog();
    setRefreshing(false);
    setFeedback(ok ? 'Catalogue actualisé ✓' : 'Catalogue inchangé ou réseau indisponible');
  };

  const handleShareApp = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}`;
    const shareTitle = 'Bivouac & Braise — Guide Bushcraft Hors Ligne';
    const shareText =
      'Je te partage Bivouac & Braise : checklists bivouac/évacuation, nœuds, abri, feu, eau et carte topo 100 % hors ligne.';

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setFeedback('Lien de l’appli copié ✓');
    } catch {
      setFeedback('Impossible de copier le lien');
    }
  };

  const handleFeedbackContact = async () => {
    const subject = `[Bivouac & Braise v${appVersion}] Retour / Bug`;
    const body = `Bonjour,\n\nVersion : v${appVersion}\nAppareil : ${navigator.userAgent}\n\nMon retour / suggestion :\n`;
    if (SUPPORT_EMAIL) {
      window.location.href = `mailto:${encodeURIComponent(SUPPORT_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }
    try {
      await navigator.clipboard.writeText(`${subject}\n${body}`);
      setFeedback('Infos version copiées (ajoute SUPPORT_EMAIL pour l’e-mail direct)');
    } catch {
      setFeedback(`Version active : v${appVersion}`);
    }
  };

  const handleSosTap = (id: string, href: string) => {
    if (armedSos !== id) {
      setArmedSos(id);
      return;
    }
    setArmedSos(null);
    window.location.href = href;
  };

  const handleResetAll = () => {
    if (!confirmResetAll) {
      setConfirmResetAll(true);
      return;
    }
    onResetAllChecklists();
    setConfirmResetAll(false);
    setFeedback('Toutes les checklists ont été remises à zéro ✓');
  };

  const catalogCount = catalog?.products.length ?? 0;
  const catalogLabel =
    catalog?.config.catalogUpdatedLabel || DEFAULT_CATALOG_CONFIG.catalogUpdatedLabel;
  const affiliateNotice =
    catalog?.config.affiliateNotice || DEFAULT_CATALOG_CONFIG.affiliateNotice;

  return createPortal(
    <div
      className="theme-modal-backdrop tools-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Outils, secours et informations"
    >
      <div className="theme-modal-card tools-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="print-modal-head">
          <div>
            <div className="theme-modal-title" style={{ textAlign: 'left' }}>
              Outils &amp; Infos
            </div>
            <div className="print-modal-sub">
              {APP_EDITOR_NAME} · v{appVersion}
            </div>
          </div>
          <button type="button" className="print-modal-x" onClick={onClose} aria-label="Fermer">
            <X size={16} />
          </button>
        </div>

        <div className="print-seg is-2" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'tools'}
            className={`print-seg-btn ${tab === 'tools' ? 'active' : ''}`}
            onClick={() => setTab('tools')}
          >
            <Wrench size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            Secours &amp; Outils
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'about'}
            className={`print-seg-btn ${tab === 'about' ? 'active' : ''}`}
            onClick={() => setTab('about')}
          >
            <Info size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            À propos &amp; Légal
          </button>
        </div>

        <div className="tools-modal-body">
          {tab === 'tools' && (
            <>
              {/* 1. Éclairage / Lampe torche */}
              <div className="tools-block">
                <div className="theme-torch-head">
                  <Flashlight size={13} />
                  <span>Éclairage / Lampe torche</span>
                </div>
                <div className="theme-torch-grid">
                  <button type="button" className="theme-torch-btn" onClick={onStartScreenTorch}>
                    <Smartphone size={15} />
                    <span>Écran blanc max</span>
                  </button>
                  <button
                    type="button"
                    className={`theme-torch-btn ${rearTorchActive ? 'active' : ''}`}
                    onClick={onToggleRearTorch}
                    disabled={rearTorchLoading}
                  >
                    <Flashlight size={15} />
                    <span>
                      {rearTorchLoading
                        ? 'Activation…'
                        : rearTorchActive
                          ? 'Couper le flash'
                          : 'Lampe arrière'}
                    </span>
                  </button>
                </div>
                {rearTorchError && (
                  <div className="theme-torch-note" role="status">
                    {rearTorchError}
                  </div>
                )}
              </div>

              {/* 2. Numéros d'urgence & signal détresse (100 % hors ligne, sécurité 2 taps) */}
              <div className="tools-block">
                <div className="theme-torch-head">
                  <PhoneCall size={13} />
                  <span>Urgences (hors ligne · 2 taps)</span>
                </div>
                <div className="tools-sos-grid">
                  {SOS_NUMBERS.map((num) => {
                    const isArmed = armedSos === num.id;
                    return (
                      <button
                        key={num.id}
                        type="button"
                        className={`tools-sos-pill ${num.primary ? 'is-primary' : ''} ${isArmed ? 'is-armed' : ''}`}
                        onClick={() => handleSosTap(num.id, num.href)}
                        aria-label={isArmed ? `Confirmer : ${num.confirmLabel}` : `${num.id} ${num.label} (appuyer 2 fois)`}
                      >
                        <strong>{isArmed ? num.confirmLabel : num.id}</strong>
                        <small>{isArmed ? 'Appuyer à nouveau' : num.label}</small>
                      </button>
                    );
                  })}
                </div>
                <div className="tools-signal-memo">
                  <strong>Signal détresse montagne :</strong> 6 signaux sonores ou lumineux / min, 1 min de pause (réponse des secours : 3 / min).
                </div>
              </div>

              {/* 3. État hors ligne & Catalogue */}
              <div className="tools-block">
                <div className="theme-torch-head">
                  {isOnline ? <Wifi size={13} /> : <WifiOff size={13} />}
                  <span>Hors ligne &amp; Catalogue</span>
                </div>
                <div className="tools-status-row">
                  <div className="tools-status-info">
                    <strong>{isOnline ? 'Connecté · Cache prêt ✓' : 'Mode hors ligne actif ✓'}</strong>
                    <small>
                      {catalogCount} réf. · {catalog?.source === 'live' ? 'Google Sheets' : 'Snapshot local'} ({catalogLabel})
                    </small>
                  </div>
                  <button
                    type="button"
                    className="btn btn-pdf-mini"
                    disabled={!isOnline || refreshing}
                    onClick={() => void handleRefresh()}
                    title="Recharger les liens et prix depuis Google Sheets"
                  >
                    <RefreshCw size={12} className={refreshing ? 'tools-spin' : ''} />
                    {refreshing ? 'Synchro…' : 'Actualiser'}
                  </button>
                </div>
              </div>

              {/* 4. Checklists locales (RAZ global) */}
              <div className="tools-block">
                <div className="tools-status-row">
                  <div className="tools-status-info">
                    <strong>Checklists locales</strong>
                    <small>
                      {checkedCount > 0
                        ? `${checkedCount} case${checkedCount > 1 ? 's' : ''} cochée${checkedCount > 1 ? 's' : ''} (repères GPS conservés)`
                        : 'Aucune case cochée actuellement'}
                    </small>
                  </div>
                  <button
                    type="button"
                    className="btn btn-pdf-mini"
                    disabled={checkedCount === 0}
                    style={{
                      borderColor: confirmResetAll ? 'var(--accent-rose)' : undefined,
                      color: confirmResetAll ? 'var(--accent-rose)' : undefined
                    }}
                    onClick={handleResetAll}
                  >
                    <RotateCcw size={12} />
                    {confirmResetAll ? 'Confirmer ?' : 'RAZ tout'}
                  </button>
                </div>
              </div>

              {/* 5. Partager & Installer */}
              <div className="tools-quick-row">
                <button
                  type="button"
                  className="print-action-sec"
                  style={{ flex: 1 }}
                  onClick={() => void handleShareApp()}
                >
                  <Share2 size={14} />
                  <span>Partager l’appli</span>
                </button>
                {!isStandalone && (
                  <button
                    type="button"
                    className="print-action-sec"
                    style={{ flex: 1 }}
                    onClick={() => {
                      onClose();
                      onInstallClick();
                    }}
                  >
                    <Download size={14} />
                    <span>Installer</span>
                  </button>
                )}
              </div>
            </>
          )}

          {tab === 'about' && (
            <>
              <div className="tools-block">
                <div className="theme-torch-head">
                  <Info size={13} />
                  <span>À propos</span>
                </div>
                <p className="tools-legal-p">
                  <strong>{APP_EDITOR_NAME}</strong> (v{appVersion}) est un compagnon bushcraft, bivouac et autonomie <strong>100 % gratuit, sans publicité et utilisable hors ligne</strong>.
                </p>
                <p className="tools-legal-p">
                  Édité par <strong>{APP_AUTHOR}</strong> — <strong>{APP_COMPANY}</strong>.
                </p>
                <button
                  type="button"
                  className="print-action-sec"
                  style={{ width: '100%' }}
                  onClick={() => void handleFeedbackContact()}
                >
                  <Mail size={14} />
                  <span>Signaler un bug / Proposer une idée</span>
                </button>
              </div>

              <div className="tools-block">
                <div className="theme-torch-head">
                  <Shield size={13} />
                  <span>Confidentialité &amp; Données locales</span>
                </div>
                <p className="tools-legal-p">
                  Zéro compte, zéro traceur publicitaire. Tes checklists, ta fiche départ et tes repères GPS restent enregistrés <strong>uniquement sur ton téléphone</strong>. Le GPS sert localement pour la carte et la caméra n’est sollicitée que si tu actives la lampe arrière.
                </p>
              </div>

              <div className="tools-block">
                <div className="theme-torch-head">
                  <AlertTriangle size={13} />
                  <span>Transparence &amp; Sécurité</span>
                </div>
                <p className="tools-legal-p">{affiliateNotice}</p>
                <p className="tools-legal-p">
                  Ce guide d’aide à la préparation ne remplace pas ta vigilance, la météo, la réglementation locale (feu / bivouac) ni les secours (<strong>112</strong>).
                </p>
              </div>
            </>
          )}
        </div>

        {feedback && (
          <div className="print-feedback" role="status">
            <Check size={13} /> {feedback}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
