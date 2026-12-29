import { ArrowLeftIcon, ArrowRightIcon, IconButton } from '@dopamindlabs/writer-ui';

export const PAGE_SIZE = 100;

interface Props {
  readonly start: number;
  readonly count: number;
  readonly onStart: (start: number) => void;
}

export const BrowserPages = ({ start, count, onStart }: Props) => (
  <div className="flex items-center justify-end gap-2 pt-3 text-caption text-ink-2">
    {start + 1} to {start + count}
    <IconButton
      icon={ArrowLeftIcon}
      label="Previous results"
      disabled={start === 0}
      onClick={() => {
        onStart(start - PAGE_SIZE);
      }}
    />
    <IconButton
      icon={ArrowRightIcon}
      label="Next results"
      disabled={count < PAGE_SIZE}
      onClick={() => {
        onStart(start + PAGE_SIZE);
      }}
    />
  </div>
);
