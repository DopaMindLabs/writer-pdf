import type { Item } from '@dopamindlabs/writer-pdf/library';
import { fullNames } from './people.js';

const SOURCE = ['publicationTitle', 'volume', 'issue', 'pages'] as const;

const factsOf = (item: Item) =>
  [
    ['Authors', fullNames(item.creators)],
    ['Date', item.date],
    [
      'Journal',
      item.publicationTitle &&
        SOURCE.map((key) => item[key])
          .filter(Boolean)
          .join(', '),
    ],
    ['Tags', item.tags?.map(({ tag }) => tag).join(', ')],
  ].flatMap(([label, value]) => (label && value ? [{ label, value }] : []));

/** The details of a reference that help to recognise it. */
export const Facts = ({ item }: { readonly item: Item }) => {
  const facts = factsOf(item);
  return facts.length === 0 ? null : (
    <dl className="grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-2 text-control">
      {facts.map(({ label, value }) => (
        <div key={label} className="contents">
          <dt className="text-ink-3">{label}</dt>
          <dd className="min-w-0 break-words text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
};
