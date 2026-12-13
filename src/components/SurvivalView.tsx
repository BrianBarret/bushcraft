import React, { useState } from 'react';
import {
  Droplets,
  HeartPulse,
  Trees,
  CheckSquare,
  Square,
  Plus,
  RotateCcw,
  AlertOctagon,
  PhoneCall
} from 'lucide-react';
import { ChecklistGroup } from '../types';

const WATER_METHODS = [
  {
    name: 'Ébullition franche (référence)',
    kills: 'Bactéries, protozoaires, virus (100 %)',
    how: 'Porter à gros bouillons pendant 1 minute (3 min au-dessus de 2 000 m d’altitude).',
    note: 'Ne retire pas les particules ni les métaux lourds : pré-filtrer à travers un tissu propre avant.'
  },
  {
    name: 'Filtre mécanique (Sawyer / Katadyn 0,1 µm)',
    kills: 'Bactéries & protozoaires (99,99 %), pas les virus',
    how: 'Filtrer l’eau claire (éviter la boue qui colmate la membrane). En Europe, suffisant pour la quasi-totalité des sources de montagne.',
    note: 'Attention au gel ! Une cartouche humide qui gèle se fissure et devient inefficace : dors avec dans ton duvet.'
  },
  {
    name: 'Pastilles (Micropur Forte / Aquatabs)',
    kills: 'Bactéries, virus & protozoaires (selon temps)',
    how: '1 comprimé / litre dans une eau pré-filtrée. Attendre 30 min (bactéries/virus) jusqu’à 2 h en eau très froide pour Cryptosporidium.',
    note: 'Poids quasi nul : toujours garder une plaquette de secours en fond de sac.'
  }
];

const FIRST_AID_CARDS = [
  {
    title: 'Coupure franche (couteau / hachette)',
    urgency: 'Haute',
    steps: [
      'Comprime immédiatement la plaie avec une compresse ou un tissu propre (pression ferme 5–10 min).',
      'Surélève le membre blessé au-dessus du cœur.',
      'Si le sang imbibe : ne retire PAS la 1re compresse, ajoute-en par-dessus.',
      'Nettoie à l’eau potable/sérum phy une fois le saignement maîtrisé, rapproche les berges avec des Steri-Strips.'
    ]
  },
  {
    title: 'Hypothermie (frissons, confusion, maladresse)',
    urgency: 'Critique',
    steps: [
      'Mettre immédiatement à l’abri du vent et isoler du sol froid.',
      'Retirer les vêtements mouillés et enfiler du sec + couverture de survie (côté doré à l’extérieur pour garder la chaleur, argenté côté corps).',
      'Réchauffer lentement (boisson chaude sucrée si conscient, bouillotte au torse/aine — jamais d’alcool ni de friction brutale).'
    ]
  },
  {
    title: 'Brûlure (feu / popote)',
    urgency: 'Modérée',
    steps: [
      'Refroidir immédiatement à l’eau fraîche (15–20 °C, pas glacée) pendant 15 à 20 minutes.',
      'Ne jamais percer les cloques, ne rien appliquer de gras (beurre/huile).',
      'Couvrir d’un pansement stérile non adhérent.'
    ]
  },
  {
    title: 'Morsure de tique',
    urgency: 'Vigilance',
    steps: [
      'Retirer au plus vite avec un tire-tique en tournant doucement sans tirer brutalement.',
      'Ne JAMAIS mettre d’éther, d’alcool ou de flamme avant le retrait (fait régurgiter la bactérie).',
      'Désinfecter après retrait et noter la date + surveiller toute plaque rouge en anneau pendant 30 jours.'
    ]
  }
];

const USEFUL_WOODS = [
  {
    name: 'Bouleau',
    role: 'Allume-feu n°1',
    desc: 'Son écorce blanche contient de la bétuline : brûle même trempée ! Bois tendre facile à sculpter.'
  },
  {
    name: 'Chêne / Hêtre / Charme',
    role: 'Braises longue durée',
    desc: 'Bois durs et denses : brûlent longtemps avec peu d’étincelles, parfaits pour la cuisson et chauffer le camp.'
  },
  {
    name: 'Pin / Épicéa (Résineux)',
    role: 'Démarrage & bois gras',
    desc: 'Branches mortes basses souvent sèches même sous la pluie. Souches riches en résine (« fatwood »). Attention aux projections d’étincelles près du tarp.'
  },
  {
    name: 'Noisetier',
    role: 'Perches, piquets & arc à feu',
    desc: 'Pousse en tiges droites, souples et robustes : idéal pour les piquets de tarp, trépieds, broches de cuisson et drilles.'
  },
  {
    name: 'Châtaignier',
    role: 'Construction durable',
    desc: 'Imputrescible et facile à fendre droit, mais claque beaucoup dans le feu (éviter près des abris).'
  }
];

export const DEFAULT_CHECKLISTS: ChecklistGroup[] = [
  {
    id: 'daypack',
    title: 'Les 10 essentiels (Sortie journée)',
    subtitle: 'Le fond de sac de base pour toute sortie en forêt',
    items: [
      { id: 'c1', label: 'Couteau fixe ou pliant fiable + scie pliante', checked: false },
      { id: 'c2', label: 'Kit feu (firesteel + briquet Bic + amadou sec)', checked: false },
      { id: 'c3', label: 'Gourde métal (inox simple paroi pour faire bouillir) + 1,5 L d’eau', checked: false },
      { id: 'c4', label: 'Filtre à eau ou pastilles de purification', checked: false },
      { id: 'c5', label: 'Tarp 3×3 m + 15 m de paracorde + 4 piquets', checked: false },
      { id: 'c6', label: 'Lampe frontale (avec mode rouge) + piles/batterie', checked: false },
      { id: 'c7', label: 'Trousse de premiers secours + couverture de survie + tire-tique', checked: false },
      { id: 'c8', label: 'Boussole + carte papier / zone téléchargée hors ligne', checked: false },
      { id: 'c9', label: 'Couche chaude + veste imperméable', checked: false },
      { id: 'c10', label: 'Sifflet de secours + sac poubelle (Leave No Trace)', checked: false }
    ]
  },
  {
    id: 'bivouac',
    title: 'Bivouac 1 nuit (3 saisons)',
    subtitle: 'À ajouter au fond de sac pour dormir dehors',
    items: [
      { id: 'b1', label: 'Sac de couchage adapté à la température nocturne', checked: false },
      { id: 'b2', label: 'Matelas isolant (R-value ≥ 2,5 en mi-saison)', checked: false },
      { id: 'b3', label: 'Tenue sèche dédiée uniquement à la nuit (chaussettes laine + bonnet)', checked: false },
      { id: 'b4', label: 'Popote / quart + réchaud de secours (si feu interdit)', checked: false },
      { id: 'b5', label: 'Repas chaud + petit-déjeuner + snacks caloriques', checked: false },
      { id: 'b6', label: 'Batterie externe (powerbank) + câble', checked: false }
    ]
  }
];

interface Props {
  checklists: ChecklistGroup[];
  onUpdateChecklists: (next: ChecklistGroup[]) => void;
}

export const SurvivalView: React.FC<Props> = ({ checklists, onUpdateChecklists }) => {
  const [subTab, setSubTab] = useState<'water' | 'aid' | 'wood' | 'gear'>('water');
  const [newItemText, setNewItemText] = useState('');
  const [activeGroupId, setActiveGroupId] = useState(checklists[0]?.id ?? 'daypack');

  const toggleItem = (groupId: string, itemId: string) => {
    onUpdateChecklists(
      checklists.map((g) =>
        g.id !== groupId
          ? g
          : {
              ...g,
              items: g.items.map((it) =>
                it.id === itemId ? { ...it, checked: !it.checked } : it
              )
            }
      )
    );
  };

  const addItem = (groupId: string) => {
    const trimmed = newItemText.trim();
    if (!trimmed) return;
    onUpdateChecklists(
      checklists.map((g) =>
        g.id !== groupId
          ? g
          : {
              ...g,
              items: [
                ...g.items,
                { id: `custom-${Date.now()}`, label: trimmed, checked: false }
              ]
            }
      )
    );
    setNewItemText('');
  };

  const resetGroup = (groupId: string) => {
    onUpdateChecklists(
      checklists.map((g) =>
        g.id !== groupId
          ? g
          : { ...g, items: g.items.map((it) => ({ ...it, checked: false })) }
      )
    );
  };

  const activeGroup = checklists.find((g) => g.id === activeGroupId) ?? checklists[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header" style={{ marginBottom: 4 }}>
        <h1 className="page-title">Pense-bête Terrain</h1>
        <p className="page-desc">
          Eau, gestes de secours, reconnaissance des bois utiles et checklists de sac persistantes hors ligne.
        </p>
      </div>

      <div className="segmented" style={{ marginBottom: 0 }}>
        <button className={`seg-btn ${subTab === 'water' ? 'active' : ''}`} onClick={() => setSubTab('water')}>
          <Droplets size={15} /> Eau
        </button>
        <button className={`seg-btn ${subTab === 'aid' ? 'active' : ''}`} onClick={() => setSubTab('aid')}>
          <HeartPulse size={15} /> Secours
        </button>
        <button className={`seg-btn ${subTab === 'wood' ? 'active' : ''}`} onClick={() => setSubTab('wood')}>
          <Trees size={15} /> Bois
        </button>
        <button className={`seg-btn ${subTab === 'gear' ? 'active' : ''}`} onClick={() => setSubTab('gear')}>
          <CheckSquare size={15} /> Sac
        </button>
      </div>

      {/* EAU */}
      {subTab === 'water' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="tip-box">
            <strong>Règle terrain :</strong> Même limpide en montagne, une eau de ruisseau peut contenir des parasites (pâturages en amont). <strong>Pré-filtre toujours</strong> les débris avant de faire bouillir ou de traiter.
          </div>
          {WATER_METHODS.map((m) => (
            <div key={m.name} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                <strong style={{ fontSize: '1rem' }}>{m.name}</strong>
                <span className="badge badge-sky">{m.kills}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.5 }}>{m.how}</p>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'var(--bg-elevated)', padding: '8px 10px', borderRadius: 8 }}>
                {m.note}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SECOURS */}
      {subTab === 'aid' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="warn-box" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
              <PhoneCall size={17} /> Urgences : 112 (Europe) • 114 (SMS sourds/réseau faible)
            </div>
            <div style={{ fontSize: '0.84rem' }}>
              <strong>Signal de détresse international (sifflet / lampe) :</strong> 6 signaux rapprochés en 1 minute, 1 minute de pause, puis répéter. Réponse des secours : 3 signaux / min.
            </div>
          </div>

          <div className="card" style={{ background: 'var(--bg-elevated)' }}>
            <div style={{ fontWeight: 800, fontSize: '0.94rem', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
              <AlertOctagon size={16} color="var(--accent-amber)" /> Si tu te perds — Règle S.T.O.P.
            </div>
            <div className="grid-2" style={{ gap: 8 }}>
              <div><strong style={{ color: 'var(--accent-amber)' }}>S</strong> — <strong>Stop</strong> : arrête de marcher, assieds-toi 5 min, bois une gorgée.</div>
              <div><strong style={{ color: 'var(--accent-amber)' }}>T</strong> — <strong>Think</strong> : réfléchis calmement au dernier point sûr.</div>
              <div><strong style={{ color: 'var(--accent-amber)' }}>O</strong> — <strong>Observe</strong> : météo, heure avant la nuit, abri, eau, batterie.</div>
              <div><strong style={{ color: 'var(--accent-amber)' }}>P</strong> — <strong>Plan</strong> : décide soit de revenir en arrière, soit de te poser avant la nuit.</div>
            </div>
          </div>

          <div className="grid-2">
            {FIRST_AID_CARDS.map((card) => (
              <div key={card.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong style={{ fontSize: '0.96rem' }}>{card.title}</strong>
                  <span className={`badge ${card.urgency === 'Critique' || card.urgency === 'Haute' ? 'badge-rose' : 'badge-amber'}`}>
                    {card.urgency}
                  </span>
                </div>
                <ol style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5, display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {card.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BOIS UTILES */}
      {subTab === 'wood' && (
        <div className="grid-2">
          {USEFUL_WOODS.map((w) => (
            <div key={w.name} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '1.02rem' }}>{w.name}</strong>
                <span className="badge badge-emerald">{w.role}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{w.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* CHECKLISTS DE SAC */}
      {subTab === 'gear' && activeGroup && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {checklists.map((g) => {
              const done = g.items.filter((i) => i.checked).length;
              return (
                <button
                  key={g.id}
                  className={`btn ${g.id === activeGroup.id ? 'btn-primary' : ''}`}
                  onClick={() => setActiveGroupId(g.id)}
                >
                  {g.title.split('(')[0].trim()} ({done}/{g.items.length})
                </button>
              );
            })}
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.08rem' }}>{activeGroup.title}</h2>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{activeGroup.subtitle}</div>
              </div>
              <button className="btn" style={{ minHeight: 36, padding: '0 10px', fontSize: '0.78rem' }} onClick={() => resetGroup(activeGroup.id)}>
                <RotateCcw size={14} /> Tout décocher
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {activeGroup.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleItem(activeGroup.id, item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid var(--border-subtle)',
                    background: item.checked ? 'var(--accent-emerald-soft)' : 'var(--bg-elevated)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '0.88rem',
                    color: item.checked ? 'var(--text-secondary)' : 'var(--text-primary)',
                    textDecoration: item.checked ? 'line-through' : 'none'
                  }}
                >
                  {item.checked ? (
                    <CheckSquare size={18} color="var(--accent-emerald)" style={{ flexShrink: 0 }} />
                  ) : (
                    <Square size={18} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  )}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <input
                type="text"
                value={newItemText}
                onChange={(e) => setNewItemText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addItem(activeGroup.id)}
                placeholder="Ajouter un équipement perso (ex: hachette, hamac…)"
                style={{
                  flex: 1,
                  height: 42,
                  padding: '0 12px',
                  borderRadius: 10,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-base)',
                  fontSize: '0.88rem'
                }}
              />
              <button className="btn btn-primary" onClick={() => addItem(activeGroup.id)}>
                <Plus size={16} /> Ajouter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
