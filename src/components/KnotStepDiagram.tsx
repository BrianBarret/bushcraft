import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';

interface Props {
  knotId: string;
  stepIndex: number; // 0..3
  onSelectStep?: (idx: number) => void;
}

interface StepMedia {
  file: string;
  caption: string;
  lightBg?: boolean;
}

/**
 * Photos réelles pas-à-pas issues de Wikimedia Commons & US Coast Guard
 * (licences libres Domaine Public / CC0 / CC BY / CC BY-SA), stockées localement
 * dans public/knots/ et précachées 100 % hors ligne par le Service Worker PWA.
 */
const KNOT_STEP_PHOTOS: Record<string, StepMedia[]> = {
  'siberian-hitch': [
    { file: 'siberian-1.jpg', caption: '1. Contourner l’arbre et former la boucle de départ sur le brin libre' },
    { file: 'siberian-3.jpg', caption: '2. Croiser la boucle autour du dormant qui descend vers le 2e arbre' },
    { file: 'siberian-4.jpg', caption: '3. Plier le brin libre en ganse et le glisser dans la boucle' },
    { file: 'siberian-5.jpg', caption: '4. Serrer contre le tronc (tirer le bout libre à droite = largage 1 sec)' }
  ],
  'truckers-hitch': [
    { file: 'truckers-barb-10.jpg', caption: '1. Créer la boucle-poulie sur le dormant (vue desserrée claire)' },
    { file: 'truckers-seil.jpg', caption: '2. Contourner le 2e arbre et enfiler le brin dans la boucle-poulie' },
    { file: 'truckers-pulley.png', caption: '3. Tirer fort : principe du palan (force multipliée jusqu’à 3:1)', lightBg: true },
    { file: 'truckers-uscg.jpg', caption: '4. Verrouiller la tension avec 2 demi-clés (US Coast Guard)', lightBg: true }
  ],
  prusik: [
    { file: 'prusik-1.jpg', caption: '1. Poser l’anneau de cordelette fermé autour de la ligne de faîte' },
    { file: 'prusik-2.jpg', caption: '2. Premier tour complet (tête d’alouette) autour de la corde principale' },
    { file: 'prusik-4.jpg', caption: '3. Ajouter les tours intérieurs suivants (3 tours bien rangés côte à côte)' },
    { file: 'prusik-6.jpg', caption: '4. Serrer : bloque net en tirant la boucle, coulisse en poussant le corps' }
  ],
  'tautline-hitch': [
    { file: 'tautline-1.jpg', caption: '1. Contourner le piquet et faire 2 tours à l’intérieur (vue desserrée)' },
    { file: 'tautline-2.jpg', caption: '2. Ajouter la demi-clé à l’extérieur dans le même sens d’enroulement' },
    { file: 'tautline-howto.jpg', caption: '3. Comparatif avant/après montage autour du piquet' },
    { file: 'tautline-3.jpg', caption: '4. Serrer les spires et faire coulisser pour tendre le hauban' }
  ],
  'midshipman-hitch': [
    { file: 'tautline-1.jpg', caption: '1. Départ identique au tendeur autour du piquet (1er tour intérieur)' },
    { file: 'tautline-2.jpg', caption: '2. Faire passer le 2e tour par-dessus le 1er pour le verrouiller' },
    { file: 'midshipman-final.jpg', caption: '3. Ajouter la demi-clé extérieure : verrou autobloquant Midshipman' },
    { file: 'tautline-uscg.jpg', caption: '4. Montage final sous tension : ne glisse pas même sur paracorde lisse', lightBg: true }
  ],
  bowline: [
    { file: 'bowline-step-1.jpg', caption: '1. Former la petite boucle (« le puits ») sur le brin vert', lightBg: true },
    { file: 'bowline-step-2.jpg', caption: '2. Faire monter le brin libre par-dessous à travers le puits', lightBg: true },
    { file: 'bowline-step-3.jpg', caption: '3. Contourner le dormant vert (« l’arbre ») par derrière', lightBg: true },
    { file: 'bowline-step-4.jpg', caption: '4. Replonger dans le puits parallèlement à la montée et serrer', lightBg: true }
  ],
  'figure-eight-loop': [
    { file: 'fig8-1.jpg', caption: '1. Faire un nœud en huit simple (ou en double sur ganse)', lightBg: true },
    { file: 'fig8-2.jpg', caption: '2. Suivre exactement le chemin du 8 en gardant les brins parallèles', lightBg: true },
    { file: 'fig8-3.jpg', caption: '3. Terminer la sortie parallèle dans l’œil supérieur du 8', lightBg: true },
    { file: 'fig8-4.jpg', caption: '4. Serrer fermement : les deux brins restent propres et sans croisement', lightBg: true }
  ],
  'double-fisherman': [
    { file: 'fisherman-1.jpg', caption: '1. Chevaucher les 2 cordes (rouge & vert) et nouer le 1er double nœud' },
    { file: 'fisherman-2.jpg', caption: '2. Enrouler 2 tours avec la 2e corde autour de la 1re en revenant vers le centre' },
    { file: 'fisherman-3.jpg', caption: '3. Glisser l’extrémité sous les 2 tours pour former le second nœud symétrique' },
    { file: 'fisherman-4.jpg', caption: '4. Tirer des deux côtés : les 2 nœuds coulissent et se bloquent en butée' }
  ],
  'sheet-bend': [
    { file: 'sheetbend-1.jpg', caption: '1. Former un U avec une corde et entrer par-dessous avec la 2e corde' },
    { file: 'sheetbend-2.jpg', caption: '2. Faire passer la 2e corde derrière les deux branches du U' },
    { file: 'sheetbend-3.jpg', caption: '3. Glisser le bout libre sous sa propre entrée (au-dessus du U)' },
    { file: 'sheetbend-4.jpg', caption: '4. Serrer : les 2 extrémités libres sortent bien du même côté' }
  ],
  'clove-hitch': [
    { file: 'clove-1.jpg', caption: '1. Former une première boucle autour de la perche' },
    { file: 'clove-2.jpg', caption: '2. Former la seconde boucle croisée en diagonale (en X)' },
    { file: 'clove-3.jpg', caption: '3. Superposer / glisser le brin sous la diagonale du X' },
    { file: 'clove-uscg.jpg', caption: '4. Serrer des deux côtés sur la perche en bois (US Coast Guard)', lightBg: true }
  ],
  'square-lashing': [
    { file: 'lashing-1.jpg', caption: '1. Démarrer par un nœud de cabestan sur la perche porteuse sous le croisement' },
    { file: 'lashing-2.jpg', caption: '2. Enrouler 3 à 4 tours bien serrés devant la barre horizontale et derrière la verticale' },
    { file: 'lashing-3.jpg', caption: '3. Comprimer l’ensemble avec 2 tours de frappe très serrés ENTRE les deux perches' },
    { file: 'lashing-4.jpg', caption: '4. Verrouiller par un nœud de cabestan final sur la perche horizontale' }
  ],
  'marlinespike-hitch': [
    { file: 'marlinespike-1.jpg', caption: '1. Former une boucle simple sur la corde tendue' },
    { file: 'marlinespike-2.jpg', caption: '2. Rabattre la boucle sur le dormant (forme bretzel) pour dégager le brin central' },
    { file: 'marlinespike-3.jpg', caption: '3. Glisser un bâtonnet solide par-dessous le brin central qui traverse la boucle' },
    { file: 'marlinespike-4.jpg', caption: '4. Tirer pour bloquer : retire le bâtonnet et le nœud disparaît instantanément' }
  ]
};

export const KnotStepDiagram: React.FC<Props> = ({ knotId, stepIndex, onSelectStep }) => {
  const [zoomed, setZoomed] = useState(false);

  const steps = KNOT_STEP_PHOTOS[knotId] ?? KNOT_STEP_PHOTOS['bowline'];
  const current = steps[Math.min(stepIndex, steps.length - 1)] ?? steps[0];
  const baseUrl = import.meta.env.BASE_URL || '/';
  const src = `${baseUrl}knots/${current.file}`;

  return (
    <>
      <div
        style={{
          background: '#0b140e',
          border: '1px solid var(--border-subtle)',
          borderRadius: 16,
          overflow: 'hidden'
        }}
      >
        {/* Main Step Photo */}
        <div
          onClick={() => setZoomed(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setZoomed(true)}
          title="Cliquer pour agrandir en plein écran"
          style={{
            position: 'relative',
            background: current.lightBg ? '#ffffff' : '#080e0a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: 270,
            cursor: 'zoom-in',
            overflow: 'hidden'
          }}
        >
          <img
            src={src}
            alt={current.caption}
            className="night-tint"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block'
            }}
          />

          {/* Step badge top-left */}
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: 10,
              padding: '4px 10px',
              borderRadius: 999,
              background: 'rgba(12, 18, 14, 0.86)',
              border: '1px solid var(--accent-amber)',
              color: '#fde68a',
              fontSize: '0.76rem',
              fontWeight: 800
            }}
          >
            Étape {stepIndex + 1} / {steps.length}
          </div>

          {/* Fullscreen Zoom button top-right */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomed(true);
            }}
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '5px 10px',
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(12, 18, 14, 0.84)',
              color: '#eff5f0',
              fontSize: '0.73rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <Maximize2 size={13} /> Agrandir
          </button>
        </div>

        {/* Caption bar */}
        <div
          style={{
            padding: '9px 14px',
            background: 'var(--bg-elevated)',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '0.84rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.4
          }}
        >
          {current.caption}
        </div>

        {/* All 4 steps clickable thumbnail strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${steps.length}, 1fr)`,
            gap: 6,
            padding: 8,
            background: 'rgba(0,0,0,0.38)',
            borderTop: '1px solid rgba(163,198,171,0.08)'
          }}
        >
          {steps.map((st, idx) => {
            const active = idx === stepIndex;
            return (
              <button
                key={`${knotId}-${idx}`}
                type="button"
                onClick={() => onSelectStep?.(idx)}
                style={{
                  position: 'relative',
                  padding: 0,
                  height: 54,
                  borderRadius: 9,
                  overflow: 'hidden',
                  border: active ? '2px solid var(--accent-amber)' : '1px solid var(--border-subtle)',
                  background: st.lightBg ? '#ffffff' : '#0b140e',
                  cursor: 'pointer',
                  opacity: active ? 1 : 0.65,
                  transition: 'opacity 0.15s ease, border-color 0.15s ease'
                }}
              >
                <img
                  src={`${baseUrl}knots/${st.file}`}
                  alt={`Étape ${idx + 1}`}
                  className="night-tint"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    bottom: 3,
                    right: 4,
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    background: active ? 'var(--accent-amber)' : 'rgba(12,18,14,0.85)',
                    color: active ? '#0c120e' : '#eff5f0',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tiny license credit */}
        <div
          style={{
            padding: '4px 10px 6px',
            background: 'rgba(0,0,0,0.45)',
            fontSize: '0.66rem',
            color: 'var(--text-muted)',
            textAlign: 'center'
          }}
        >
          Photos réelles pas-à-pas (Wikimedia Commons / US Coast Guard — CC / Domaine Public) • 100 % hors ligne
        </div>
      </div>

      {/* Fullscreen Lightbox Zoom */}
      {zoomed && (
        <div
          onClick={() => setZoomed(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(0, 0, 0, 0.92)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
            gap: 12
          }}
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            className="btn"
            style={{ position: 'absolute', top: 16, right: 16, minHeight: 40 }}
          >
            <X size={18} /> Fermer
          </button>
          <img
            src={src}
            alt={current.caption}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '96vw',
              maxHeight: '78vh',
              objectFit: 'contain',
              borderRadius: 12,
              background: current.lightBg ? '#ffffff' : '#080e0a'
            }}
          />
          <div style={{ color: '#eff5f0', fontSize: '0.92rem', fontWeight: 600, textAlign: 'center', maxWidth: 600 }}>
            {current.caption}
          </div>
        </div>
      )}
    </>
  );
};
