import {
  BookCheckIcon,
  BookIcon,
  BookOpenIcon,
  DeleteIcon,
  FolderIcon,
  FolderPlusIcon,
  HighlighterIcon,
  LibraryIcon,
  PlusIcon,
  SettingsIcon,
  TagIcon,
  type IconSource,
} from '@dopamindlabs/writer-ui';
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

type Row = readonly [id: string, icon: IconSource, name: string, count: number];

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
      <p className="px-5 pt-5 pb-4.5 title-page text-ink">PDF</p>
      <div className="flex flex-col gap-2 px-5 pb-5">
        <SearchField label="Search every PDF" value={query} onChange={actions.onSearch} />
        <Button kind="primary" icon={PlusIcon} onClick={actions.onAdd}>
          Add PDF
        </Button>
      </div>
      {row(['all', LibraryIcon, 'All PDFs', counts.all])}
      {row(['highlights', HighlighterIcon, 'Highlights', counts.highlights])}
      <div className="h-3.5" />
      {row(['reading', BookOpenIcon, 'Reading', counts.reading])}
      {row(['toRead', BookIcon, 'To read', counts.toRead])}
      {row(['finished', BookCheckIcon, 'Finished', counts.finished])}
      <SideHeading
        title="Collections"
        actionLabel="New collection"
        actionIcon={FolderPlusIcon}
        onAction={actions.onNewCollection}
      />
      {collections.map(({ id, name, count }) => row([id, FolderIcon, name, count]))}
      <SideHeading
        title="Tags"
        actionLabel="New tag"
        actionIcon={PlusIcon}
        onAction={actions.onNewTag}
      />
      {tags.map(({ id, name, count }) => row([id, TagIcon, name, count]))}
      <span className="flex-1" />
      {counts.removed ? row(['removed', DeleteIcon, 'Recently removed', counts.removed]) : null}
      <div className="p-3">
        <IconButton label="Settings" icon={SettingsIcon} onClick={actions.onSettings} />
      </div>
    </nav>
  );
};
