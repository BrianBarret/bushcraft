import React from 'react';
import { LEXIQUE_ENTRIES } from '../data/lexique';

// Liste triée par longueur décroissante pour détecter les expressions complètes d'abord
const TERM_MAP: { pattern: string; id: string }[] = LEXIQUE_ENTRIES.flatMap((entry) =>
  (entry.aliases ?? [entry.term.toLowerCase()]).map((a) => ({
    pattern: a,
    id: entry.id
  }))
).sort((a, b) => b.pattern.length - a.pattern.length);

const ESCAPED = TERM_MAP.map((t) => t.pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
const REGEX = new RegExp(`\\b(${ESCAPED})\\b`, 'gi');

interface Props {
  text: string;
  onOpenTerm: (termId: string) => void;
}

/**
 * Rend un texte en rendant automatiquement cliquables les termes du Lexique
 * (ex. ridgeline, haubans, Prusik, R-Value, widowmaker, fatwood, bivy...).
 */
export const LexText: React.FC<Props> = ({ text, onOpenTerm }) => {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  REGEX.lastIndex = 0;

  while ((match = REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const matchedWord = match[0];
    const lower = matchedWord.toLowerCase();
    const found = TERM_MAP.find((t) => t.pattern.toLowerCase() === lower);
    if (found) {
      parts.push(
        <button
          key={`${found.id}-${match.index}`}
          type="button"
          className="lex-link"
          onClick={() => onOpenTerm(found.id)}
          title="Voir la définition dans le Lexique"
        >
          {matchedWord}
        </button>
      );
    } else {
      parts.push(matchedWord);
    }
    lastIndex = match.index + matchedWord.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
};
