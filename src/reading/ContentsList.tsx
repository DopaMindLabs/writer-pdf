import { ButtonBase } from '@dopamindlabs/writer-ui/Button';
import { cn } from '@dopamindlabs/writer-ui/cn';
import type { ContentsEntry } from './reading.types';

export interface ContentsListProps {
  entries: readonly ContentsEntry[];
  /** The page on screen. */
  page: number;
  onOpen: (page: number) => void;
}

const ROW =
  'flex min-h-8 w-full cursor-pointer items-center gap-3 pr-5 text-left text-[13px] leading-[18px] hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink';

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
                ? 'bg-paper-2 font-medium text-ink shadow-[inset_2px_0_var(--ink)]'
                : entry.level
                  ? 'text-ink-2'
                  : 'text-ink',
            )}
            onClick={() => {
              onOpen(entry.page);
            }}
          >
            <span className="flex-1">{entry.title}</span>
            <span className="text-xs font-normal text-ink-3">{entry.page}</span>
          </ButtonBase>
        </li>
      ))}
    </ol>
  );
};
