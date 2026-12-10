import React, { useMemo } from 'react';
import { GLOSSARY_TERMS } from '../../data/glossary';
import { GlossaryTerm } from '../../types/course';

// Build matching patterns from longest term/alias to shortest so multi-word terms win
const TERM_ENTRIES: Array<{ label: string; term: GlossaryTerm }> = (() => {
  const map = new Map<string, GlossaryTerm>();
  for (const t of GLOSSARY_TERMS) {
    map.set(t.term, t);
    for (const alias of t.aliases) {
      if (alias.length >= 3) {
        map.set(alias, t);
      }
    }
  }
  return Array.from(map.entries())
    .map(([label, term]) => ({ label, term }))
    .sort((a, b) => b.label.length - a.label.length);
})();

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const MATCH_REGEX = new RegExp(
  `(${TERM_ENTRIES.map((e) => escapeRegExp(e.label)).join('|')})`,
  'g'
);

const LOOKUP = new Map<string, GlossaryTerm>(
  TERM_ENTRIES.map((e) => [e.label.toLowerCase(), e.term])
);

interface TermTextProps {
  text: string;
  onSelectTerm: (term: GlossaryTerm) => void;
}

export const TermText: React.FC<TermTextProps> = ({ text, onSelectTerm }) => {
  const parts = useMemo(() => {
    const out: Array<{ text: string; term?: GlossaryTerm }> = [];
    const seenTermIds = new Set<string>();
    let lastIndex = 0;

    MATCH_REGEX.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = MATCH_REGEX.exec(text)) !== null) {
      const matchedText = match[0];
      const idx = match.index;
      // Word boundary guard for pure ASCII codes to avoid slicing inside words like "profiled"
      const isAscii = /^[A-Za-z0-9\s/]+$/.test(matchedText);
      const prevChar = idx > 0 ? text[idx - 1] : ' ';
      const nextChar = idx + matchedText.length < text.length ? text[idx + matchedText.length] : ' ';
      if (isAscii && (/[A-Za-z]/.test(prevChar) || /[A-Za-z]/.test(nextChar))) {
        continue;
      }

      const found = LOOKUP.get(matchedText.toLowerCase());
      if (!found || seenTermIds.has(found.id)) {
        continue;
      }
      seenTermIds.add(found.id);

      if (idx > lastIndex) {
        out.push({ text: text.slice(lastIndex, idx) });
      }
      out.push({ text: matchedText, term: found });
      lastIndex = idx + matchedText.length;
    }
    if (lastIndex < text.length) {
      out.push({ text: text.slice(lastIndex) });
    }
    return out;
  }, [text]);

  return (
    <>
      {parts.map((part, i) =>
        part.term ? (
          <button
            key={`${part.term.id}-${i}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectTerm(part.term!);
            }}
            title={`点击查看「${part.term.term}」新手解释`}
            className="inline-block border-b border-dashed border-[#0A66C2] font-medium text-[#0A66C2] hover:bg-[#EDF3F8] rounded-sm px-0.5 transition-colors cursor-pointer align-baseline text-left"
          >
            {part.text}
          </button>
        ) : (
          <React.Fragment key={i}>{part.text}</React.Fragment>
        )
      )}
    </>
  );
};
