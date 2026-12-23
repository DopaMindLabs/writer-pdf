export const ArticleCover = () => (
  <svg viewBox="0 0 120 164" className="bg-page-white stroke-cover-line" fill="none">
    <path d="M12 16h74m-74 7h42" strokeWidth="3" />
    {Array.from({ length: 19 }, (_, i) => (
      <path key={i} d={`M12 ${String(35 + i * 6)}h45m6 0h45`} />
    ))}
  </svg>
);
