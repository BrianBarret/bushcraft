import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Backpack,
  Check,
  ClipboardCheck,
  Copy,
  Flame,
  MapPin,
  RotateCcw,
  Scale,
  Send,
  Share2,
  ShieldCheck,
  Trash2
} from 'lucide-react';
import { BEFORE_LEAVING_CHECKS, REGULATION_CARDS } from '../data/beforeLeaving';
import { computePackSummary, formatWeight } from '../data/preparation';
import { DeparturePlanData, PageId, PrepSeason, Waypoint } from '../types';
import { buildShareUrl } from '../utils/waypointShare';
import { PrintChecklistModal, PrintableDocument } from './PrintChecklistModal';

const DEPARTURE_PLAN_STORAGE_KEY = 'sylva_departure_plan_v1';

const EMPTY_PLAN: DeparturePlanData = {
  sector: '',
  returnAt: '',
  companions: '',
  vehicle: '',
  waypointId: ''
};

const WAYPOINT_EMOJI: Record<Waypoint['type'], string> = {
  camp: '⛺',
  car: '🚗',
  water: '💧',
  shelter: '🛖',
  poi: '📍'
};

function loadDeparturePlan(): DeparturePlanData {
  try {
    const raw = localStorage.getItem(DEPARTURE_PLAN_STORAGE_KEY);
    if (!raw) return EMPTY_PLAN;
    const parsed = JSON.parse(raw) as Partial<DeparturePlanData>;
    return {
      sector: typeof parsed.sector === 'string' ? parsed.sector : '',
      returnAt: typeof parsed.returnAt === 'string' ? parsed.returnAt : '',
      companions: typeof parsed.companions === 'string' ? parsed.companions : '',
      vehicle: typeof parsed.vehicle === 'string' ? parsed.vehicle : '',
      waypointId: typeof parsed.waypointId === 'string' ? parsed.waypointId : ''
    };
  } catch {
    return EMPTY_PLAN;
  }
}

interface Props {
  season: PrepSeason;
  rain: boolean;
  checkedIds: Record<string, boolean>;
  onToggleItem: (id: string) => void;
  onResetChecks: (ids: string[]) => void;
  waypoints: Waypoint[];
  onNavigate: (page: PageId) => void;
}

export const BeforeLeavingView: React.FC<Props> = ({
  season,
  rain,
  checkedIds,
  onToggleItem,
  onResetChecks,
  waypoints,
  onNavigate
}) => {
  const [subTab, setSubTab] = useState<'depart' | 'lois'>('depart');
  const [plan, setPlan] = useState<DeparturePlanData>(() => loadDeparturePlan());
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);
  const [confirmRaz, setConfirmRaz] = useState(false);
  const [printOpen, setPrintOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(DEPARTURE_PLAN_STORAGE_KEY, JSON.stringify(plan));
    } catch {
      // ignore quota errors
    }
  }, [plan]);

  useEffect(() => {
    if (!confirmRaz) return;
    const t = window.setTimeout(() => setConfirmRaz(false), 3200);
    return () => window.clearTimeout(t);
  }, [confirmRaz]);

  // Si le repère lié a été supprimé, on nettoie l'ID sélectionné
  const attachedWp = useMemo(
    () => (plan.waypointId ? waypoints.find((w) => w.id === plan.waypointId) ?? null : null),
    [waypoints, plan.waypointId]
  );

  const doneCount = BEFORE_LEAVING_CHECKS.filter((c) => Boolean(checkedIds[c.id])).length;
  const packSummary = useMemo(
    () => computePackSummary(season, rain, checkedIds),
    [season, rain, checkedIds]
  );
  const weightOver = packSummary.carriedCheckedG > packSummary.targetMaxG;

  const hasAnyPlanField = Boolean(
    plan.sector.trim() ||
      plan.returnAt.trim() ||
      plan.companions.trim() ||
      plan.vehicle.trim() ||
      attachedWp
  );

  const buildDepartureMessage = (): string => {
    const lines: string[] = ['🏕️ Plan de sortie (Bivouac & Braise)'];
    lines.push(`• Secteur : ${plan.sector.trim() || '(à préciser)'}`);
    lines.push(`• Retour prévu : ${plan.returnAt.trim() || '(à préciser)'}`);
    lines.push(`• Avec : ${plan.companions.trim() || 'Seul'}`);
    if (plan.vehicle.trim()) {
      lines.push(`• Véhicule / Parking : ${plan.vehicle.trim()}`);
    }
    if (attachedWp) {
      const shareUrl = buildShareUrl(attachedWp);
      lines.push(
        `• Repère GPS (${WAYPOINT_EMOJI[attachedWp.type]} ${attachedWp.name}) : ${attachedWp.lat.toFixed(5)}, ${attachedWp.lng.toFixed(5)}`
      );
      lines.push(`• Ouvrir le point : ${shareUrl}`);
    }
    lines.push(
      'Si je ne donne pas de nouvelles après l’heure de retour prévue, essaie de me joindre puis contacte le 112.'
    );
    return lines.join('\n');
  };

  const markContactNotified = () => {
    if (!checkedIds['before-contact']) {
      onToggleItem('before-contact');
    }
  };

  const showTempFeedback = (msg: string) => {
    setStatusFeedback(msg);
    window.setTimeout(() => setStatusFeedback(null), 2600);
  };

  const handleSharePlan = async () => {
    const text = buildDepartureMessage();
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Plan de sortie bivouac',
          text
        });
        markContactNotified();
        showTempFeedback('Fiche transmise — vérif « Proche prévenu » cochée ✓');
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }

    navigator.clipboard?.writeText(text);
    setCopiedMsg(true);
    markContactNotified();
    showTempFeedback('Message copié — colle-le dans un SMS ou WhatsApp ✓');
    window.setTimeout(() => setCopiedMsg(false), 1800);
  };

  const handleCopyPlan = () => {
    const text = buildDepartureMessage();
    navigator.clipboard?.writeText(text);
    setCopiedMsg(true);
    markContactNotified();
    showTempFeedback('Fiche copiée dans le presse-papiers ✓');
    window.setTimeout(() => setCopiedMsg(false), 1800);
  };

  const handleClearPlan = () => {
    setPlan(EMPTY_PLAN);
    showTempFeedback('Fiche effacée');
  };

  const handleRazChecks = () => {
    if (!confirmRaz) {
      setConfirmRaz(true);
      return;
    }
    onResetChecks(BEFORE_LEAVING_CHECKS.map((c) => c.id));
    setConfirmRaz(false);
  };

  return (
    <div className="page-scroll">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <h1 className="page-title">Avant de partir</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className={`badge ${doneCount === BEFORE_LEAVING_CHECKS.length ? 'badge-emerald' : 'badge-amber'}`}>
              {doneCount} / {BEFORE_LEAVING_CHECKS.length} vérifs
            </span>
            <button
              type="button"
              className="btn btn-pdf-mini"
              onClick={() => setPrintOpen(true)}
              title="Partager par message ou exporter en PDF"
              aria-label="Partager la fiche Avant de partir ou l’exporter en PDF"
            >
              <Share2 size={12} /> Partager
            </button>
          </div>
        </div>
        <p className="page-desc">
          Prévenir un proche, contrôler les 6 points critiques et rappeler les règles bivouac &amp; feu en France.
        </p>
      </div>

      <div className="segmented">
        <button
          type="button"
          className={`seg-btn ${subTab === 'depart' ? 'active' : ''}`}
          onClick={() => setSubTab('depart')}
        >
          🧭 Départ &amp; Proche
        </button>
        <button
          type="button"
          className={`seg-btn ${subTab === 'lois' ? 'active' : ''}`}
          onClick={() => setSubTab('lois')}
        >
          ⚖️ Lois &amp; Sans Trace
        </button>
      </div>

      {subTab === 'depart' && (
        <div className="flex-list" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* 1. Fiche « Prévenir un proche » */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                <ShieldCheck size={17} color="var(--accent-emerald)" />
                Fiche « Prévenir un proche »
              </strong>
              {hasAnyPlanField && (
                <button
                  type="button"
                  className="map-chip-btn"
                  onClick={handleClearPlan}
                  title="Effacer la fiche"
                  style={{ minHeight: 28, padding: '2px 8px', fontSize: 11.5 }}
                >
                  <Trash2 size={12} /> Effacer
                </button>
              )}
            </div>

            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Indique où tu pars et quand tu rentres, puis envoie ce récapitulatif par SMS ou WhatsApp avant de quitter le réseau.
            </p>

            <div className="departure-form-grid">
              <label className="departure-field is-full">
                <span>Secteur / Lieu prévu</span>
                <input
                  type="text"
                  className="departure-input"
                  placeholder="Ex : Forêt de Fontainebleau — Rocher Canon"
                  value={plan.sector}
                  onChange={(e) => setPlan((p) => ({ ...p, sector: e.target.value }))}
                />
              </label>

              <label className="departure-field">
                <span>Retour prévu</span>
                <input
                  type="text"
                  className="departure-input"
                  placeholder="Ex : Dimanche 17h00"
                  value={plan.returnAt}
                  onChange={(e) => setPlan((p) => ({ ...p, returnAt: e.target.value }))}
                />
              </label>

              <label className="departure-field">
                <span>Avec qui ?</span>
                <input
                  type="text"
                  className="departure-input"
                  placeholder="Ex : Seul / Avec Julie"
                  value={plan.companions}
                  onChange={(e) => setPlan((p) => ({ ...p, companions: e.target.value }))}
                />
              </label>

              <label className="departure-field is-full">
                <span>Véhicule / Parking (optionnel)</span>
                <input
                  type="text"
                  className="departure-input"
                  placeholder="Ex : Clio grise — Parking Nord"
                  value={plan.vehicle}
                  onChange={(e) => setPlan((p) => ({ ...p, vehicle: e.target.value }))}
                />
              </label>

              <label className="departure-field is-full">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <MapPin size={12} color="var(--accent-sky)" /> Joindre un repère GPS de la carte (optionnel)
                </span>
                <select
                  className="departure-input"
                  value={attachedWp ? attachedWp.id : ''}
                  onChange={(e) => setPlan((p) => ({ ...p, waypointId: e.target.value }))}
                >
                  <option value="">Aucun repère joint</option>
                  {waypoints.map((wp) => (
                    <option key={wp.id} value={wp.id}>
                      {WAYPOINT_EMOJI[wp.type]} {wp.name} ({wp.lat.toFixed(4)}, {wp.lng.toFixed(4)})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="departure-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => void handleSharePlan()}
                style={{ flex: 1, minHeight: 42, fontSize: '0.86rem' }}
              >
                <Send size={15} /> Prévenir un proche (SMS / App)
              </button>
              <button
                type="button"
                className="btn"
                onClick={handleCopyPlan}
                style={{ minHeight: 42, padding: '0 14px', fontSize: '0.84rem' }}
              >
                {copiedMsg ? <Check size={15} /> : <Copy size={15} />}
                {copiedMsg ? 'Copié' : 'Copier'}
              </button>
            </div>

            {statusFeedback && (
              <div className="share-feedback is-ok">
                <Check size={14} /> <span>{statusFeedback}</span>
              </div>
            )}
          </div>

          {/* 2. Checklist des 6 vérifications dernière minute */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                <ClipboardCheck size={17} color="var(--accent-amber)" />
                6 vérifications dernière minute
              </strong>
              <button
                type="button"
                className={`map-chip-btn ${confirmRaz ? 'is-danger' : ''}`}
                onClick={handleRazChecks}
                disabled={doneCount === 0}
                style={{ minHeight: 28, padding: '2px 9px', fontSize: 11.5 }}
              >
                <RotateCcw size={12} /> {confirmRaz ? 'Confirmer RAZ ?' : 'RAZ'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {BEFORE_LEAVING_CHECKS.map((item) => {
                const isDone = Boolean(checkedIds[item.id]);
                return (
                  <div
                    key={item.id}
                    className={`check-row check-row-stacked ${isDone ? 'done' : ''}`}
                    style={{ margin: 0 }}
                  >
                    <div className="check-top-row">
                      <button
                        type="button"
                        className="check-box"
                        onClick={() => onToggleItem(item.id)}
                        aria-label={isDone ? `Décocher ${item.title}` : `Cocher ${item.title}`}
                      >
                        {isDone && <Check size={15} strokeWidth={3} />}
                      </button>
                      <div
                        className="check-main"
                        onClick={() => onToggleItem(item.id)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="check-name">{item.title}</div>
                        <div className="check-note">{item.detail}</div>
                      </div>
                      {item.actionPage && item.actionLabel && (
                        <button
                          type="button"
                          className="guide-pill"
                          onClick={() => onNavigate(item.actionPage!)}
                        >
                          {item.actionLabel} ›
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Raccourci discret vers « Sac : Poids & Répartition » */}
          <button
            type="button"
            className="departure-pack-shortcut"
            onClick={() => onNavigate('pack-guide')}
          >
            <span className="departure-pack-ico">
              <Backpack size={18} />
            </span>
            <span style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
              <span style={{ display: 'block', fontSize: '0.88rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Vérifier le poids &amp; la répartition du sac
              </span>
              <span className="mono" style={{ display: 'block', fontSize: '0.76rem', color: weightOver ? 'var(--accent-rose)' : 'var(--text-secondary)', marginTop: 1 }}>
                <Scale size={11} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }} />
                Sac coché : {formatWeight(packSummary.carriedCheckedG)} / plafond {formatWeight(packSummary.targetMaxG)}
              </span>
            </span>
            <span style={{ color: 'var(--accent-amber)', fontWeight: 800, fontSize: '1.15rem' }}>›</span>
          </button>
        </div>
      )}

      {subTab === 'lois' && (
        <div className="flex-list" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="warn-box" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <AlertTriangle size={20} color="var(--accent-rose)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Réflexe n°1 avant de partir :</strong> le feu est interdit à moins de{' '}
              <strong>200 m d’une forêt</strong> (Code forestier) et chaque parc naturel a ses propres règles de bivouac. Vérifie la <strong>Météo des forêts</strong> en période sèche.
            </div>
          </div>

          {REGULATION_CARDS.map((card) => (
            <div key={card.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {card.id === 'reg-fire' ? (
                    <Flame size={16} color="var(--accent-rose)" />
                  ) : (
                    <ShieldCheck size={16} color={`var(--accent-${card.tone})`} />
                  )}
                  {card.title}
                </strong>
                <span className={`badge badge-${card.tone}`}>{card.badge}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-primary)', lineHeight: 1.45 }}>
                {card.summary}
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 5,
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.45
                }}
              >
                {card.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <PrintChecklistModal
        open={printOpen}
        onClose={() => setPrintOpen(false)}
        doc={
          {
            title: 'Avant de partir',
            contextLabel: `${season === 'ete' ? '1 nuit estivale' : '1–2 nuits 3 saisons'}${rain ? ' · Pluie' : ''}`,
            summaryLine: `Poids sac actuel : ${formatWeight(packSummary.carriedCheckedG)} / ${formatWeight(packSummary.targetMaxG)} conseillé`,
            fields: [
              { label: 'Secteur / Lieu', value: plan.sector },
              { label: 'Retour prévu', value: plan.returnAt },
              { label: 'Avec', value: plan.companions },
              { label: 'Véhicule', value: plan.vehicle },
              ...(attachedWp
                ? [{ label: 'Repère GPS', value: `${attachedWp.name} (${attachedWp.lat.toFixed(5)}, ${attachedWp.lng.toFixed(5)})` }]
                : [])
            ],
            sections: [
              {
                title: 'Points de vérification avant le départ',
                rows: BEFORE_LEAVING_CHECKS.map((c) => ({
                  id: c.id,
                  name: c.title,
                  note: c.detail,
                  checked: Boolean(checkedIds[c.id])
                }))
              }
            ]
          } satisfies PrintableDocument
        }
      />
    </div>
  );
};
