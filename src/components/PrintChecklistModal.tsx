import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, MessageSquare, Printer, X } from 'lucide-react';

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

type ShareMode = 'blank' | 'current' | 'missing';

function buildChecklistText(doc: PrintableDocument, mode: ShareMode): string {
  const totalCount = doc.sections.reduce((acc, s) => acc + s.rows.length, 0);
  const doneCount = doc.sections.reduce(
    (acc, s) => acc + s.rows.filter((r) => r.checked).length,
    0
  );
  const missingCount = totalCount - doneCount;

  const lines: string[] = [];
  lines.push(`📋 ${doc.title} (${doc.contextLabel})`);
  if (mode === 'blank') {
    lines.push('Liste vierge à compléter');
  } else if (mode === 'missing') {
    lines.push(`Éléments restants : ${missingCount} / ${totalCount}`);
  } else {
    lines.push(`État actuel : ${doneCount} / ${totalCount} prêts`);
  }

  if (doc.summaryLine && mode !== 'blank') {
    lines.push(doc.summaryLine);
  }

  if (doc.fields && doc.fields.length > 0) {
    lines.push('');
    lines.push('— Fiche « Prévenir un proche » —');
    doc.fields.forEach((f) => {
      const val = mode !== 'blank' && f.value.trim() ? f.value.trim() : '…';
      lines.push(`• ${f.label} : ${val}`);
    });
  }

  doc.sections.forEach((section) => {
    const rows =
      mode === 'missing' ? section.rows.filter((r) => !r.checked) : section.rows;
    if (rows.length === 0) return;

    lines.push('');
    if (doc.sections.length > 1) {
      lines.push(`— ${section.title} —`);
    }
    rows.forEach((row) => {
      const box = mode === 'current' && row.checked ? '✅' : '☐';
      const meta = row.meta ? ` (${row.meta})` : '';
      lines.push(`${box} ${row.name}${meta}`);
    });
  });

  if (doc.showExpiryReminder) {
    lines.push('');
    lines.push('↻ Contrôle / rotation des dates tous les 6 mois (à chaque changement d’heure).');
  }

  lines.push('');
  lines.push('— Bivouac & Braise');
  return lines.join('\n');
}

export const PrintChecklistModal: React.FC<Props> = ({ open, onClose, doc }) => {
  const totalCount = doc.sections.reduce((acc, s) => acc + s.rows.length, 0);
  const doneCount = doc.sections.reduce(
    (acc, s) => acc + s.rows.filter((r) => r.checked).length,
    0
  );
  const hasPartial = doneCount > 0 && doneCount < totalCount;

  const [mode, setMode] = useState<ShareMode>('blank');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [mountedPrint, setMountedPrint] = useState(false);

  useEffect(() => {
    if (open) {
      setMode('blank');
      setFeedback(null);
    }
  }, [open]);

  useEffect(() => {
    if (!feedback) return;
    const t = window.setTimeout(() => setFeedback(null), 2400);
    return () => window.clearTimeout(t);
  }, [feedback]);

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

    const fallback = window.setTimeout(cleanup, 60000);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
      window.removeEventListener('afterprint', cleanup);
      document.body.classList.remove('printing-checklist');
    };
  }, [mountedPrint]);

  const shareText = useMemo(() => buildChecklistText(doc, mode), [doc, mode]);

  if (!open && !mountedPrint) return null;

  const todayStr = new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setFeedback('Liste copiée dans le presse-papiers ✓');
    } catch {
      setFeedback('Copie indisponible sur ce navigateur');
    }
  };

  const handleShareMessage = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: doc.title,
          text: shareText
        });
        return;
      } catch (err) {
        // L'utilisateur a annulé le partage : on ne fait rien
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }
    // Fallback : ouvre l'appli SMS si possible, sinon copie le texte
    try {
      const encoded = encodeURIComponent(shareText);
      window.location.href = `sms:?body=${encoded}`;
      setFeedback('Ouverture de la messagerie…');
    } catch {
      await handleCopy();
    }
  };

  const handleLaunchPrint = () => {
    document.body.classList.add('printing-checklist');
    setMountedPrint(true);
    onClose();
  };

  const printSections =
    mode === 'missing'
      ? doc.sections
          .map((s) => ({ ...s, rows: s.rows.filter((r) => !r.checked) }))
          .filter((s) => s.rows.length > 0)
      : doc.sections;

  return (
    <>
      {open &&
        createPortal(
          <div
            className="theme-modal-backdrop print-modal-backdrop"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Partager ou exporter la liste"
          >
            <div className="theme-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="print-modal-head">
                <div>
                  <div className="theme-modal-title" style={{ textAlign: 'left' }}>
                    Partager / PDF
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

              {/* 1. Contenu à partager */}
              <div className="print-seg-label">Contenu</div>
              <div className={`print-seg ${hasPartial ? 'is-3' : 'is-2'}`} role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'blank'}
                  className={`print-seg-btn ${mode === 'blank' ? 'active' : ''}`}
                  onClick={() => setMode('blank')}
                >
                  ☐ Vierge
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'current'}
                  className={`print-seg-btn ${mode === 'current' ? 'active' : ''}`}
                  onClick={() => setMode('current')}
                >
                  ☑ État ({doneCount}/{totalCount})
                </button>
                {hasPartial && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'missing'}
                    className={`print-seg-btn ${mode === 'missing' ? 'active' : ''}`}
                    onClick={() => setMode('missing')}
                  >
                    ○ Restants ({totalCount - doneCount})
                  </button>
                )}
              </div>

              {/* 2. Actions */}
              <div className="print-actions-stack">
                <button
                  type="button"
                  className="print-action-primary"
                  onClick={() => void handleShareMessage()}
                >
                  <MessageSquare size={16} />
                  <span>Envoyer par SMS / message</span>
                </button>

                <div className="print-actions-row">
                  <button type="button" className="print-action-sec" onClick={() => void handleCopy()}>
                    <Copy size={14} />
                    <span>Copier le texte</span>
                  </button>
                  <button type="button" className="print-action-sec" onClick={handleLaunchPrint}>
                    <Printer size={14} />
                    <span>Imprimer / PDF</span>
                  </button>
                </div>
              </div>

              {feedback && (
                <div className="print-feedback" role="status">
                  <Check size={13} /> {feedback}
                </div>
              )}

              <div className="print-modal-hint">
                Envoi par SMS / message sans lien — fonctionne dès que tu as du réseau.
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
                  {mode === 'blank'
                    ? 'Liste vierge'
                    : mode === 'missing'
                      ? `Restants : ${totalCount - doneCount} / ${totalCount}`
                      : `État : ${doneCount} / ${totalCount} prêts`}{' '}
                  · {todayStr}
                </div>
              </div>
            </div>

            {doc.summaryLine && mode !== 'blank' && <div className="pc-summary">{doc.summaryLine}</div>}

            {doc.fields && doc.fields.length > 0 && (
              <div className="pc-fields">
                <div className="pc-sec-title">Fiche « Prévenir un proche »</div>
                <div className="pc-fields-grid">
                  {doc.fields.map((f) => (
                    <div key={f.label} className="pc-field">
                      <span className="pc-field-lbl">{f.label} :</span>
                      <span className="pc-field-val">
                        {mode !== 'blank' && f.value.trim() ? f.value : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {printSections.map((section) => (
              <div key={section.title} className="pc-section">
                {printSections.length > 1 && <div className="pc-sec-title">{section.title}</div>}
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
