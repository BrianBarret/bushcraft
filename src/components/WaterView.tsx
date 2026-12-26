import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  Droplets,
  PhoneCall,
  ShieldAlert
} from 'lucide-react';
import { FIRST_AID_CASES, FirstAidLevel } from '../data/firstAid';
import { BivouacEnv } from '../types';

const WATER_METHODS = [
  {
    name: 'Ébullition franche (référence absolue)',
    kills: 'Bactéries, protozoaires, virus (100 %)',
    how: 'Porter à gros bouillons pendant 1 minute (3 min au-dessus de 2 000 m d’altitude).',
    note: 'Pré-filtrer l’eau trouble à travers un tissu propre ou un filtre à café avant de faire bouillir.'
  },
  {
    name: 'Filtre mécanique (Sawyer / Katadyn 0,1 µm)',
    kills: 'Bactéries & protozoaires (99,99 %), pas les virus',
    how: 'Filtrer de préférence une eau claire et courante. Suffisant pour la quasi-totalité des sources de montagne en Europe.',
    note: 'Attention au gel ! Une cartouche humide qui gèle se fissure : garde-la dans ton sac de couchage la nuit.'
  },
  {
    name: 'Pastilles (Micropur Forte / Aquatabs)',
    kills: 'Bactéries, virus & protozoaires (selon temps)',
    how: '1 comprimé / litre dans une eau claire. Attendre 30 min (bactéries/virus) jusqu’à 2 h en eau très froide.',
    note: 'Poids quasi nul : toujours garder une plaquette de secours en fond de sac.'
  }
];

const LEVEL_BADGE: Record<FirstAidLevel, string> = {
  critical: 'badge-rose',
  high: 'badge-amber',
  moderate: 'badge-emerald'
};

interface Props {
  bivEnv: BivouacEnv;
  tabRequest?: { tab: 'water' | 'aid'; seq: number } | null;
  onConsumeTabRequest?: () => void;
  onActiveTabChange?: (tab: 'water' | 'aid') => void;
}

export const WaterView: React.FC<Props> = ({
  bivEnv,
  tabRequest,
  onConsumeTabRequest,
  onActiveTabChange
}) => {
  const [subTab, setSubTab] = useState<'water' | 'aid'>(() => tabRequest?.tab ?? 'water');
  const [openAidId, setOpenAidId] = useState<string | null>(null);

  useEffect(() => {
    if (!tabRequest) return;
    setSubTab(tabRequest.tab);
    if (tabRequest.tab === 'water') {
      setOpenAidId(null);
    }
    onConsumeTabRequest?.();
  }, [tabRequest, onConsumeTabRequest]);

  useEffect(() => {
    onActiveTabChange?.(subTab);
  }, [subTab, onActiveTabChange]);

  // Replier la fiche ouverte dès qu'on clique ailleurs hors des fiches secours
  useEffect(() => {
    if (subTab !== 'aid' || !openAidId) return;
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('[data-aid-card]')) {
        setOpenAidId(null);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [subTab, openAidId]);

  const handleToggleAid = (id: string) => {
    setOpenAidId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="page-scroll">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <h1 className="page-title">Eau &amp; Premiers Secours</h1>
          <span className="badge badge-emerald">
            {bivEnv === 'foret' ? '🌲 Milieu arboré' : '🏜️ Désert / Milieu ouvert'}
          </span>
        </div>
        <p className="page-desc">
          Trouver, filtrer et purifier ton eau sur le terrain + {FIRST_AID_CASES.length} fiches réflexes secours hors réseau.
        </p>
      </div>

      <div className="segmented">
        <button
          type="button"
          className={`seg-btn ${subTab === 'water' ? 'active' : ''}`}
          onClick={() => {
            setSubTab('water');
            setOpenAidId(null);
          }}
        >
          💧 Eau &amp; Purification
        </button>
        <button
          type="button"
          className={`seg-btn ${subTab === 'aid' ? 'active' : ''}`}
          onClick={() => setSubTab('aid')}
        >
          🩹 Premiers Secours ({FIRST_AID_CASES.length})
        </button>
      </div>

      {subTab === 'water' && (
        <div className="flex-list" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="tip-box">
            {bivEnv === 'foret' ? (
              <>
                <strong>Repérer l’eau en forêt :</strong> privilégie toujours une <strong>eau courante et claire</strong> en amont des pâturages, fonds de vallons ou zones de végétation dense (aulnes, saules, joncs). Évite les mares stagnantes.
              </>
            ) : (
              <>
                <strong>Gestion de l’eau en milieu ouvert / sec :</strong> rationne dès le départ (boire par petites gorgées), marche aux heures fraîches, cherche les points bas, lits d’oueds à l’ombre des rochers ou la rosée matinale sur les herbes (tissu absorbant).
              </>
            )}
          </div>

          {WATER_METHODS.map((m) => (
            <div key={m.name} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                <strong style={{ fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Droplets size={16} color="var(--accent-sky)" /> {m.name}
                </strong>
                <span className="badge badge-sky">{m.kills}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.48 }}>{m.how}</p>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>⚠️ {m.note}</div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'aid' && (
        <div className="aid-section">
          <div className="aid-warn-strip">
            <PhoneCall size={15} color="var(--accent-rose)" style={{ flexShrink: 0 }} />
            <span>
              <strong>112</strong> Urgence Europe (même sans SIM) · <strong>114</strong> SMS · Touche un cas pour le déplier
            </span>
          </div>

          <div className="aid-list">
            {FIRST_AID_CASES.map((item) => {
              const isOpen = openAidId === item.id;
              return (
                <div
                  key={item.id}
                  data-aid-card={item.id}
                  className={`aid-acc-item is-${item.level} ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="aid-acc-head"
                    aria-expanded={isOpen}
                    onClick={() => handleToggleAid(item.id)}
                  >
                    <span className="aid-acc-emoji" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span className="aid-acc-titles">
                      <span className="aid-acc-title">{item.title}</span>
                      <span className="aid-acc-context">{item.context}</span>
                    </span>
                    <span className={`badge aid-acc-badge ${LEVEL_BADGE[item.level]}`}>
                      {item.urgency}
                    </span>
                    <ChevronDown size={16} className="aid-acc-chevron" aria-hidden="true" />
                  </button>

                  {isOpen && (
                    <div className="aid-acc-body">
                      <ol className="aid-steps">
                        {item.steps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>

                      <div className="aid-avoid-box">
                        <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 1 }} />
                        <span>
                          <strong>À éviter :</strong> {item.avoid}
                        </span>
                      </div>

                      {item.call112 && (
                        <div className="aid-call-box">
                          <ShieldAlert size={14} style={{ flexShrink: 0, marginTop: 1 }} />
                          <span>{item.call112}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
