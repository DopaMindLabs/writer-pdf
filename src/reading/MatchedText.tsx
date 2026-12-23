export interface MatchedTextProps {
  text: string;
  query: string;
}

/** Text with every match in bold. */
export const MatchedText = ({ text, query }: MatchedTextProps) => {
  const wanted = query.trim();
  if (!wanted) return text;
  // Match the original string so case conversion cannot shift the offsets.
  const literal = wanted.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const matches = text.matchAll(new RegExp(literal, 'giu'));
  const parts = [];
  let start = 0;
  for (const match of matches) {
    parts.push(text.slice(start, match.index));
    parts.push(
      <b key={match.index} className="font-semibold text-ink">
        {match[0]}
      </b>,
    );
    start = match.index + match[0].length;
  }
  return [...parts, text.slice(start)];
};
