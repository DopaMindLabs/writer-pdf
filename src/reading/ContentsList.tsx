import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import { cn } from '@dopamindlabs/writer-ui/cn';
import type { ContentsEntry } from './reading.types';

export interface ContentsListProps {
  entries: readonly ContentsEntry[];
  /** The page on screen. */
  page: number;
  onOpen: (page: number) => void;
}

const ROW =
  'flex min-h-8 w-full cursor-pointer items-center gap-3 pr-5 text-left text-control hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink';

export const ContentsList = ({ entries, page, onOpen }: ContentsListProps) => {
  const current = entries.findLast((entry) => entry.page <= page);
  return (
    <ol>
      {entries.map((entry) => (
        <li key={entry.title}>
          <ButtonBase
            aria-current={entry === current ? 'location' : undefined}
            className={cn(
              ROW,
              entry.level ? 'pl-9' : 'pl-5',
              entry === current
                ? 'bg-row-current font-medium text-ink shadow-[inset_2px_0_var(--ink)]'
                : entry.level
                  ? 'text-ink-2'
                  : 'text-ink',
            )}
            onClick={() => {
              onOpen(entry.page);
            }}
          >
            <span className="flex-1">{entry.title}</span>
            <span
              className={cn(
                'text-caption font-normal',
                entry === current ? 'text-ink-2' : 'text-ink-3',
              )}
            >
              {entry.page}
            </span>
          </ButtonBase>
        </li>
      ))}
    </ol>
  );
};
