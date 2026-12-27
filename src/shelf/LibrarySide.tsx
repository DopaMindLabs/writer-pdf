import type { IconName } from '@dopamindlabs/writer-ui/icon';
import { Button } from '@/ui/Button';
import { IconButton } from '@/ui/IconButton';
import { SearchField } from '@/ui/SearchField';
import { SideNavItem } from '@/ui/SideNavItem';
import type { CountedName, LibraryCounts, LibrarySideActions } from './librarySide.types';
import { SideHeading } from './SideHeading';

export interface LibrarySideProps {
  current: string;
  query: string;
  counts: LibraryCounts;
  collections: readonly CountedName[];
  tags: readonly CountedName[];
  actions: LibrarySideActions;
}

type Row = readonly [id: string, icon: IconName, name: string, count: number];

/** Recently removed shows only while something is in it. */
export const LibrarySide = (props: LibrarySideProps) => {
  const { current, query, counts, collections, tags, actions } = props;
  const row = ([id, icon, name, count]: Row) => (
    <SideNavItem
      key={id}
      icon={icon}
      label={name}
      count={count}
      current={current === id}
      onSelect={() => {
        actions.onSelect(id);
      }}
    />
  );
  return (
    <nav
      aria-label="Library"
      className="flex w-56 shrink-0 flex-col border-r border-rule bg-paper-2"
    >
      <p className="px-5 pt-5 pb-4.5 font-serif text-2xl leading-7 text-ink">PDF</p>
      <div className="flex flex-col gap-2 px-5 pb-5">
        <SearchField label="Search every PDF" value={query} onChange={actions.onSearch} />
        <Button kind="primary" icon="add" onClick={actions.onAdd}>
          Add PDF
        </Button>
      </div>
      {row(['all', 'library', 'All PDFs', counts.all])}
      {row(['highlights', 'highlight', 'Highlights', counts.highlights])}
      <div className="h-3.5" />
      {row(['reading', 'read', 'Reading', counts.reading])}
      {row(['toRead', 'toRead', 'To read', counts.toRead])}
      {row(['finished', 'finishedReading', 'Finished', counts.finished])}
      <SideHeading
        title="Collections"
        actionLabel="New collection"
        actionIcon="newCollection"
        onAction={actions.onNewCollection}
      />
      {collections.map(({ id, name, count }) => row([id, 'collection', name, count]))}
      <SideHeading
        title="Tags"
        actionLabel="New tag"
        actionIcon="add"
        onAction={actions.onNewTag}
      />
      {tags.map(({ id, name, count }) => row([id, 'tag', name, count]))}
      <span className="flex-1" />
      {counts.removed ? row(['removed', 'delete', 'Recently removed', counts.removed]) : null}
      <div className="p-3">
        <IconButton label="Settings" icon="settings" onClick={actions.onSettings} />
      </div>
    </nav>
  );
};
