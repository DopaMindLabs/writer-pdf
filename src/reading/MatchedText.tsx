export interface MatchedTextProps {
  text: string;
  query: string;
}

/** Text with every match in bold. */
export const MatchedText = ({ text, query }: MatchedTextProps) => {
  const wanted = query.trim().toLowerCase();
  if (!wanted) return text;
  const pieces = text.toLowerCase().split(wanted);
  return pieces.map((piece, index) => {
    const start = pieces
      .slice(0, index)
      .reduce((length, before) => length + before.length + wanted.length, 0);
    const end = start + piece.length;
    return (
      <span key={start}>
        {text.slice(start, end)}
        {index < pieces.length - 1 ? (
          <b className="font-semibold text-ink">{text.slice(end, end + wanted.length)}</b>
        ) : null}
      </span>
    );
  });
};
