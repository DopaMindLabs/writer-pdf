import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { ChevronDownIcon, ChevronUpIcon } from '@dopamindlabs/writer-ui';
import { IconButton } from '@/ui/IconButton';
import { MatchedText } from './MatchedText';
import type { FindResult } from './reading.types';

export interface FindResultsProps {
  query: string;
  results: readonly FindResult[];
  /** Position in the list, counted from 0. */
  current: number;
  onCurrentChange: (index: number) => void;
}

const ROW =
  'block w-full cursor-pointer px-5 py-2.25 text-left text-control text-ink-2 hover:bg-paper-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink';

export const FindResults = ({ query, results, current, onCurrentChange }: FindResultsProps) => {
  const total = results.length;
  const step = (by: number) => () => {
    onCurrentChange((current + by + total) % total);
  };
  if (total === 0) return <p className="px-5 py-2 text-control text-ink-2">Nothing found</p>;
  return (
    <>
      <div className="flex items-center pr-2 pb-1.5 pl-5">
        <p role="status" className="flex-1 text-caption text-ink-3">
          {`${String(current + 1)} of ${String(total)}`}
        </p>
        <IconButton label="Previous result" icon={ChevronUpIcon} onClick={step(-1)} />
        <IconButton label="Next result" icon={ChevronDownIcon} onClick={step(1)} />
      </div>
      <ol>
        {results.map((result, index) => (
          <li key={result.id}>
            <ButtonBase
              aria-current={index === current ? 'true' : undefined}
              className={cn(
                ROW,
                index === current && 'bg-row-current shadow-[inset_2px_0_var(--ink)]',
              )}
              onClick={() => {
                onCurrentChange(index);
              }}
            >
              <span
                className={cn(
                  'block text-caption',
                  index === current ? 'text-ink-2' : 'text-ink-3',
                )}
              >
                {`Page ${String(result.page)}`}
              </span>
              <MatchedText text={result.text} query={query} />
            </ButtonBase>
          </li>
        ))}
      </ol>
    </>
  );
};
