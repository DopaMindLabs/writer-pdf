export interface PageIndex {
  page: number;
  text: string;
  folded: string;
}
const fold = (text: string) => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
export const indexPages = (pages: readonly string[]): PageIndex[] =>
  pages.map((text, i) => ({ page: i + 1, text, folded: fold(text) }));

export const search = (index: readonly PageIndex[], query: string, limit = 500) => {
  const term = fold(query.trim());
  if (!term) return [];
  const matches: { page: number; excerpt: string; offset: number }[] = [];
  for (const entry of index) {
    for (let i = entry.folded.indexOf(term); i >= 0; i = entry.folded.indexOf(term, i + term.length)) {
      matches.push({ page: entry.page, offset: i, excerpt: entry.text.slice(Math.max(0, i - 42), i + term.length + 62) });
      if (matches.length >= limit) return matches;
    }
  }
  return matches;
};
