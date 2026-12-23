import { clsx } from 'clsx';
import { X } from 'lucide-react';
import { Button } from '@/ui/Button';
import { IconButton } from '@/ui/IconButton';
import { Cover } from './Cover';
import { pageCount } from './readingStatus';
import type { PdfToAdd, ReadyState } from './shelf.types';

export interface AddFileRowProps {
  file: PdfToAdd;
  /** Enter a password, or open the existing paper, depending on what is in the way. */
  onFix: () => void;
  onLeaveOut: () => void;
}

const PROBLEM: Record<Exclude<ReadyState, 'ready'>, { note: string; fix: string }> = {
  password: { note: 'Needs a password', fix: 'Enter password' },
  duplicate: { note: 'Already in your library', fix: 'Open existing' },
};

export const AddFileRow = ({ file, onFix, onLeaveOut }: AddFileRowProps) => {
  const problem = file.state === 'ready' ? undefined : PROBLEM[file.state];
  return (
    <li className="flex h-17 items-center gap-4 border-t border-rule-s first:border-t-0">
      <span className={clsx('w-9 shrink-0', problem && 'opacity-45')}>
        <Cover picture={file.picture} />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={clsx(
            'block truncate font-serif text-[15px] leading-5',
            problem ? 'text-ink-3' : 'text-ink',
          )}
        >
          {file.title}
        </span>
        <span className="block text-xs text-ink-3">
          {problem ? problem.note : pageCount(file.pages)}
        </span>
      </span>
      {problem ? (
        <Button aria-label={`${problem.fix}: ${file.title}`} onClick={onFix}>
          {problem.fix}
        </Button>
      ) : null}
      <IconButton label={`Leave out ${file.title}`} icon={X} onClick={onLeaveOut} />
    </li>
  );
};
