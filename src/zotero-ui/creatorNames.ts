import type { Item } from '@dopamindlabs/writer-pdf/library';

type Creators = NonNullable<Item['creators']>;

const MAX_NAMES = 6;
const listFormat = new Intl.ListFormat('en-GB');

const fullName = ({ name, firstName, lastName }: Creators[number]) =>
  name ?? [firstName, lastName].filter(Boolean).join(' ');

export const fullNames = (creators: Creators = []) =>
  listFormat.format(creators.map(fullName).filter(Boolean));

export const shortNames = (creators: Creators = []) => {
  const names = creators.map(({ name, lastName }) => name ?? lastName ?? '').filter(Boolean);
  const more = names.length - MAX_NAMES;
  // "and 1 others" would be wrong.
  if (more < 2) return listFormat.format(names);
  return `${names.slice(0, MAX_NAMES).join(', ')} and ${String(more)} others`;
};
