import type { Item } from '@dopamindlabs/writer-pdf/library';

type Creators = NonNullable<Item['creators']>;

const SHOWN = 6;
const list = new Intl.ListFormat('en-GB');

const fullName = ({ name, firstName, lastName }: Creators[number]) =>
  name ?? [firstName, lastName].filter(Boolean).join(' ');

/** "A. Sample and B. Example" */
export const fullNames = (creators: Creators = []) =>
  list.format(creators.map(fullName).filter(Boolean));

/** "Sample and Example", or six names "and 23 others". */
export const shortNames = (creators: Creators = []) => {
  const names = creators.map(({ name, lastName }) => name ?? lastName ?? '').filter(Boolean);
  const more = names.length - SHOWN;
  if (more < 2) return list.format(names);
  return `${names.slice(0, SHOWN).join(', ')} and ${String(more)} others`;
};
