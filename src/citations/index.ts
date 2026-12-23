import type { Item } from '@dopamindlabs/writer-pdf/library';

export interface Reference {
  title: string;
  authors: string[];
  year: string;
  journal?: string;
  volume?: string;
  issue?: string;
  doi?: string;
  pages?: string;
  publisher?: string;
  type?: string;
}
export const referenceOf = (item: Item): Reference => ({
  title: item.title ?? '',
  year: /\b\d{4}\b/.exec(item.date ?? '')?.[0] ?? '',
  authors: (item.creators ?? [])
    .filter((c) => c.creatorType === 'author')
    .map((c) => c.name ?? [c.lastName, c.firstName].filter(Boolean).join(', ')),
  journal: item.publicationTitle,
  volume: item.volume,
  issue: item.issue,
  doi: item.DOI,
  pages: item.pages,
  publisher: item.publisher,
  type: item.itemType,
});
const line = (s: string) => s.replace(/[\r\n\t]+/g, ' ').trim();
const join = (parts: (string | undefined)[], sep = ', ') => parts.filter(Boolean).join(sep);
const byline = (names: string[], style: string) =>
  names.length > 2 ? (names[0] ?? '') + ' et al.' : names.join(style === 'apa' ? ' & ' : ' and ');
export const cite = (ref: Reference, style: 'harvard' | 'apa' | 'mla' | 'vancouver', page?: number | string) => {
  const names = ref.authors.map((a) => a.split(',')[0]);
  const author = byline(names, style);
  const year = ref.year || 'n.d.';
  const who = author || ref.title;
  const locator = page ? 'p. ' + String(page) : '';
  const date = style === 'mla' ? join([who, page ? String(page) : ''], ' ') : join([who, year, locator]);
  const inline = style === 'vancouver' ? '(1)' : '(' + date + ')';
  const details = join([ref.journal, ref.volume, ref.issue ? '(' + ref.issue + ')' : '', ref.pages, ref.publisher]);
  const authors = ref.authors.join(', ');
  const doi = ref.doi ? 'https://doi.org/' + ref.doi : '';
  const dated = join([authors, '(' + year + ')'], ' ');
  const entries = {
    apa: join([dated, ref.title, details, doi], '. '),
    harvard: join([dated, ref.title, details, doi]),
    mla: join([authors, ref.title, details, year, doi], '. '),
    vancouver: join(
      ['1', authors, ref.title, ref.journal, join([ref.year, ref.volume], ';') + (ref.pages ? ':' + ref.pages : ''), doi],
      '. ',
    ),
  };
  return {
    inline,
    entry: entries[style],
    missing: ['title', 'authors', 'year'].filter((_, i) => ![ref.title, authors, ref.year][i]),
  };
};
export const toRis = (r: Reference) => {
  const fields = [
    ['TY', r.type === 'book' ? 'BOOK' : 'JOUR'],
    ['TI', r.title],
    ...r.authors.map((a) => ['AU', a]),
    ['PY', r.year],
    ['JO', r.journal],
    ['VL', r.volume],
    ['IS', r.issue],
    ['DO', r.doi],
    ['PB', r.publisher],
    ['SP', r.pages],
  ];
  return (
    fields
      .filter(([, v]) => v)
      .map(([k, v]) => String(k) + '  - ' + line(v ?? ''))
      .join('\n') + '\nER  -\n'
  );
};
export const toBibtex = (r: Reference, key: string) => {
  const fields = {
    title: r.title,
    author: r.authors.join(' and '),
    year: r.year,
    journal: r.journal,
    volume: r.volume,
    number: r.issue,
    pages: r.pages,
    publisher: r.publisher,
    doi: r.doi,
  };
  const body = Object.entries(fields)
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        '  ' +
        k +
        ' = {' +
        line(v ?? '')
          .replace(/[{}\\]/g, '')
          .replace(/[&%_#$]/g, '\\$&') +
        '}',
    );
  return (
    '@' + (r.type === 'book' ? 'book' : 'article') + '{' + key.replace(/[^\w-]/g, '') + ',\n' + body.join(',\n') + '\n}'
  );
};

import { z } from 'zod';
const passage = z.string().max(500000);
export const handOffSchema = z.strictObject({
  format: z.literal('writer-paper-1'),
  title: z.string().max(4096),
  citation: passage,
  notes: passage,
  excerpts: z.array(z.strictObject({ page: z.int().positive(), quote: passage, comment: passage })).max(50000),
});
export type HandOff = z.infer<typeof handOffSchema>;
