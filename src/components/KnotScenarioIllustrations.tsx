import React from 'react';
import { ScenarioId } from '../types';

interface Props {
  scenarioId: ScenarioId;
  className?: string;
}

const SCENARIO_IMAGES: Record<ScenarioId, { file: string; alt: string }> = {
  'ridgeline-trees': {
    file: 'illustrations/knot-ridgeline.jpg',
    alt: 'Deux troncs reliés par une ligne de faîte tendue'
  },
  'tarp-slide': {
    file: 'illustrations/knot-prusik.jpg',
    alt: 'Tarp suspendu avec deux nœuds de Prusik et bâtonnets'
  },
  'tarp-guyline': {
    file: 'illustrations/knot-guyline.jpg',
    alt: 'Hauban de tarp tendu au piquet avec nœud de tendeur'
  },
  'fixed-loop': {
    file: 'illustrations/knot-bowline.jpg',
    alt: 'Boucle fixe autour d’une branche (nœud de chaise)'
  },
  'join-ropes': {
    file: 'illustrations/knot-join.jpg',
    alt: 'Raccordement bout à bout de deux cordes'
  },
  'lashing-poles': {
    file: 'illustrations/knot-lashing.jpg',
    alt: 'Trépied en perches assemblées par brêlage au-dessus du feu'
  }
};

export const KnotScenarioIllustration: React.FC<Props> = ({ scenarioId, className = '' }) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const meta = SCENARIO_IMAGES[scenarioId];

  return (
    <img
      src={`${baseUrl}${meta.file}`}
      alt={meta.alt}
      className={className}
      loading="lazy"
      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
    />
  );
};
