import type { Item, Fields } from '@dopamindlabs/writer-pdf/library';

const labels = {
  title: 'Title',
  date: 'Date',
  publicationTitle: 'Publication',
  volume: 'Volume',
  issue: 'Issue',
  pages: 'Pages',
  publisher: 'Publisher',
  place: 'Place',
  edition: 'Edition',
  DOI: 'DOI',
  ISBN: 'ISBN',
  url: 'URL',
  language: 'Language',
  abstractNote: 'Abstract',
  extra: 'Extra',
};

const editableFields = (item: Item) =>
  Object.keys(labels).filter(
    (key): key is keyof typeof labels => key in item || ['title', 'date', 'url', 'DOI'].includes(key),
  );

interface Props {
  readonly item: Item;
  readonly patch: Fields;
  readonly set: (fields: Fields) => void;
}

export const ReferenceFields = ({ item, patch, set }: Props) =>
  editableFields(item).map((key) => (
    <label key={key}>
      {labels[key]}
      <textarea
        rows={1}
        value={patch[key] ?? item[key] ?? ''}
        onChange={(e) => {
          set({ ...patch, [key]: e.target.value });
        }}
      />
    </label>
  ));
