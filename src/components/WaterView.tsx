import React, { useState } from 'react';
import { AlertOctagon, Droplets, HeartPulse, PhoneCall } from 'lucide-react';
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

const FIRST_AID_CARDS = [
  {
    title: 'Coupure franche (couteau / hachette)',
    urgency: 'Urgence haute',
    level: 'high' as const,
    steps: [
      'Comprime immédiatement la plaie avec une compresse ou un tissu propre (pression ferme 5–10 min).',
      'Surélève le membre blessé au-dessus du cœur.',
      'Si le sang imbibe : ne retire PAS la 1re compresse, ajoute-en par-dessus.',
      'Nettoie à l’eau potable une fois le saignement maîtrisé, puis rapproche les berges avec des Steri-Strips.'
    ]
  },
  {
    title: 'Hypothermie (frissons, confusion, maladresse)',
    urgency: 'Urgence vitale',
    level: 'critical' as const,
    steps: [
      'Mettre immédiatement à l’abri du vent et isoler du sol.',
      'Retirer les vêtements mouillés et enfiler des couches sèches + duvet + bonnet.',
      'Réchauffer progressivement (boisson chaude sucrée si conscient, bouillotte tiède sous les aisselles).',
      'Ne JAMAIS frictionner vigoureusement ni donner d’alcool.'
    ]
  },
  {
    title: 'Morsure de tique',
    urgency: 'À surveiller',
    level: 'moderate' as const,
    steps: [
      'Retire-la au plus vite avec un tire-tique (tourner doucement sans tirer d’un coup sec).',
      'Ne mets JAMAIS d’éther, d’huile ou d’alcool avant retrait (fait régurgiter la bactérie).',
      'Désinfecte après retrait et surveille la zone pendant 30 jours (rougeur en anneau → médecin).'
    ]
  }
];

interface Props {
  bivEnv: BivouacEnv;
}

export const WaterView: React.FC<Props> = ({ bivEnv }) => {
  const [subTab, setSubTab] = useState<'water' | 'aid'>('water');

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
          Trouver, filtrer et purifier ton eau sur le terrain + réflexes vitaux hors réseau.
        </p>
      </div>

      <div className="segmented">
        <button className={`seg-btn ${subTab === 'water' ? 'active' : ''}`} onClick={() => setSubTab('water')}>
          💧 Eau &amp; Purification
        </button>
        <button className={`seg-btn ${subTab === 'aid' ? 'active' : ''}`} onClick={() => setSubTab('aid')}>
          🩹 Secours &amp; S.T.O.P.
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
        <div className="flex-list" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="warn-box" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <PhoneCall size={20} color="var(--accent-rose)" style={{ flexShrink: 0 }} />
            <div>
              <strong>Urgence Europe : 112</strong> (fonctionne même sans carte SIM dès qu’un réseau quelconque passe) • SMS urgence France : <strong>114</strong>.
            </div>
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 8px', fontSize: '0.98rem', display: 'flex', alignItems: 'center', gap: 7 }}>
              <AlertOctagon size={17} color="var(--accent-amber)" />
              Perdu ? Applique la règle S.T.O.P.
            </h3>
            <div className="grid-2" style={{ gap: 8 }}>
              {[
                ['S — Stop', 'Arrête-toi net. Ne marche jamais dans la panique.'],
                ['T — Think', 'Respire, évalue l’heure avant la nuit, l’eau et la météo.'],
                ['O — Observe', 'Regarde autour : sentier, rivière, abri, signal GPS.'],
                ['P — Plan', 'Décide calmement : rebrousser chemin ou installer un bivouac sûr.']
              ].map(([k, v]) => (
                <div key={k} style={{ background: 'var(--bg-base)', padding: 10, borderRadius: 10 }}>
                  <div style={{ fontWeight: 800, color: 'var(--accent-amber)', fontSize: '0.86rem' }}>{k}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {FIRST_AID_CARDS.map((card) => (
            <div key={card.title} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 6 }}>
                <strong style={{ fontSize: '0.94rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <HeartPulse size={16} color="var(--accent-rose)" /> {card.title}
                </strong>
                <span
                  className={`badge ${
                    card.level === 'critical'
                      ? 'badge-rose'
                      : card.level === 'high'
                        ? 'badge-amber'
                        : 'badge-emerald'
                  }`}
                >
                  {card.urgency}
                </span>
              </div>
              <ol style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {card.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
