import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Printer, Square, X } from 'lucide-react';

export interface PrintableRow {
  id: string;
  name: string;
  note?: string;
  meta?: string;
  checked: boolean;
}

export interface PrintableSection {
  title: string;
  rows: PrintableRow[];
}

export interface PrintableField {
  label: string;
  value: string;
}

export interface PrintableDocument {
  title: string;
  contextLabel: string;
  summaryLine?: string;
  sections: PrintableSection[];
  fields?: PrintableField[];
  showExpiryReminder?: boolean;
}

interface Props {
  open: boolean;
  onClose: () => void;
  doc: PrintableDocument;
}

type PrintMode = 'blank' | 'current';

export const PrintChecklistModal: React.FC<Props> = ({ open, onClose, doc }) => {
  const totalCount = doc.sections.reduce((acc, s) => acc + s.rows.length, 0);
  const doneCount = doc.sections.reduce(
    (acc, s) => acc + s.rows.filter((r) => r.checked).length,
    0
  );
  const [mode, setMode] = useState<PrintMode>(doneCount > 0 ? 'current' : 'blank');
  const [mountedPrint, setMountedPrint] = useState(false);

  useEffect(() => {
    if (open) {
      setMode(doneCount > 0 ? 'current' : 'blank');
    }
  }, [open, doneCount]);

  useEffect(() => {
    if (!mountedPrint) return;

    const cleanup = () => {
      document.body.classList.remove('printing-checklist');
      setMountedPrint(false);
    };

    window.addEventListener('afterprint', cleanup);
    const raf = window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        try {
          window.print();
        } catch {
          cleanup();
        }
      }, 60);
    });

    // Sécurité si le navigateur ne déclenche pas afterprint
    const fallback = window.setTimeout(cleanup, 60000);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
      window.removeEventListener('afterprint', cleanup);
      document.body.classList.remove('printing-checklist');
    };
  }, [mountedPrint]);

  if (!open && !mountedPrint) return null;

  const todayStr = new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const handleLaunchPrint = () => {
    document.body.classList.add('printing-checklist');
    setMountedPrint(true);
    onClose();
  };

  return (
    <>
      {open &&
        createPortal(
          <div
            className="theme-modal-backdrop print-modal-backdrop"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Exporter ou imprimer la liste en PDF"
          >
            <div className="theme-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="print-modal-head">
                <div>
                  <div className="theme-modal-title" style={{ textAlign: 'left' }}>
                    Imprimer / Export PDF
                  </div>
                  <div className="print-modal-sub">
                    {doc.title} · {doc.contextLabel}
                  </div>
                </div>
                <button
                  type="button"
                  className="print-modal-x"
                  onClick={onClose}
                  aria-label="Fermer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="theme-modal-options">
                <button
                  type="button"
                  className={`theme-modal-opt ${mode === 'blank' ? 'active' : ''}`}
                  onClick={() => setMode('blank')}
                >
                  <div className="theme-modal-opt-left">
                    <span className="print-mode-ico">
                      <Square size={16} />
                    </span>
                    <div>
                      <strong>Liste vierge</strong>
                      <small>Cases vides à cocher au stylo ou plastifier</small>
                    </div>
                  </div>
                  {mode === 'blank' && <Check size={16} color="var(--accent-amber)" />}
                </button>

                <button
                  type="button"
                  className={`theme-modal-opt ${mode === 'current' ? 'active' : ''}`}
                  onClick={() => setMode('current')}
                >
                  <div className="theme-modal-opt-left">
                    <span className="print-mode-ico print-mode-ico--checked">
                      <Check size={15} strokeWidth={2.8} />
                    </span>
                    <div>
                      <strong>État actuel</strong>
                      <small>
                        Garde tes {doneCount} coche{doneCount > 1 ? 's' : ''} sur {totalCount}
                        {totalCount - doneCount > 0
                          ? ` (${totalCount - doneCount} restant${totalCount - doneCount > 1 ? 's' : ''})`
                          : ' (complet !)'}
                      </small>
                    </div>
                  </div>
                  {mode === 'current' && <Check size={16} color="var(--accent-amber)" />}
                </button>
              </div>

              <div className="print-modal-hint">
                Sur mobile, choisis <strong>« Enregistrer en PDF »</strong> ou <strong>« Imprimer »</strong> dans la fenêtre qui s’ouvre.
              </div>

              <div className="theme-modal-actions">
                <button type="button" className="theme-btn-cancel" onClick={onClose}>
                  Annuler
                </button>
                <button type="button" className="theme-btn-validate" onClick={handleLaunchPrint}>
                  <Printer size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                  Imprimer / PDF
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {mountedPrint &&
        createPortal(
          <div id="print-checklist-root" aria-hidden="true">
            <div className="pc-header">
              <div>
                <div className="pc-brand">Bivouac &amp; Braise</div>
                <h1 className="pc-title">{doc.title}</h1>
              </div>
              <div className="pc-meta-box">
                <div>{doc.contextLabel}</div>
                <div className="pc-meta-sub">
                  {mode === 'blank' ? 'Liste vierge' : `État : ${doneCount} / ${totalCount} prêts`} · {todayStr}
                </div>
              </div>
            </div>

            {doc.summaryLine && <div className="pc-summary">{doc.summaryLine}</div>}

            {doc.fields && doc.fields.length > 0 && (
              <div className="pc-fields">
                <div className="pc-sec-title">Fiche « Prévenir un proche »</div>
                <div className="pc-fields-grid">
                  {doc.fields.map((f) => (
                    <div key={f.label} className="pc-field">
                      <span className="pc-field-lbl">{f.label} :</span>
                      <span className="pc-field-val">
                        {mode === 'current' && f.value.trim() ? f.value : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {doc.sections.map((section) => (
              <div key={section.title} className="pc-section">
                {doc.sections.length > 1 && <div className="pc-sec-title">{section.title}</div>}
                <ul className="pc-list">
                  {section.rows.map((row) => {
                    const checked = mode === 'current' && row.checked;
                    return (
                      <li key={row.id} className={`pc-row ${checked ? 'is-checked' : ''}`}>
                        <span className={`pc-box ${checked ? 'is-checked' : ''}`}>
                          {checked ? '✓' : ''}
                        </span>
                        <div className="pc-row-body">
                          <div className="pc-row-name">{row.name}</div>
                          {row.note && <div className="pc-row-note">{row.note}</div>}
                        </div>
                        {row.meta && <div className="pc-row-meta">{row.meta}</div>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {doc.showExpiryReminder && (
              <div className="pc-expiry">
                <strong>Contrôle / rotation des dates (tous les 6 mois) :</strong> à chaque changement d’heure, vérifier eau, rations/conserves, piles et médicaments.
                <div className="pc-expiry-line">
                  Dernier contrôle : ____ / ____ / ______ &nbsp;&nbsp;&nbsp; Prochain contrôle : ____ / ____ / ______
                </div>
              </div>
            )}

            <div className="pc-footer">
              <span>Bivouac &amp; Braise — Guide Bushcraft Hors Ligne</span>
              <span>Édité le {todayStr}</span>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
