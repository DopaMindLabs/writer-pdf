import { readShelves } from './savedShelves';
import type { LibraryState } from '@/useLibrary';
import type { Review } from './review.types';
import { shelfData } from './filter';
import { draftPicture } from './draftPicture';
import { AddSeveral } from './AddSeveral';

export const BatchReview = ({ state, review: r }: { readonly state: LibraryState; readonly review: Review }) => {
  const list = shelfData(state.books, readShelves()).collections;
  const files = r.remaining.map((d) => ({
    id: d.opened.id,
    title: d.book.paper.title,
    picture: draftPicture(d),
    pages: d.opened.scan.frames.length,
    state: r.duplicate(d) ? ('duplicate' as const) : ('ready' as const),
  }));
  return (
    <AddSeveral
      files={files}
      collections={[{ value: '', label: 'No collection' }, ...list.map((c) => ({ value: c.name, label: c.name }))]}
      collection={r.collection}
      shelf={r.shelf}
      onCollectionChange={r.move}
      onShelfChange={r.place}
      onFix={(id) => {
        const draft = r.remaining.find((d) => d.opened.id === id);
        if (draft) r.submit(draft, true);
      }}
      onLeaveOut={(id) => {
        r.select(r.remaining.filter((d) => d.opened.id !== id));
      }}
      onCancel={r.close}
      onAdd={r.all}
    />
  );
};
