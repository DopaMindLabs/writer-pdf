import { CloseIcon } from '@dopamindlabs/writer-ui';
import { IconButton } from '@/ui/IconButton';

export interface FocusBarProps {
  /** The one thing to find out. */
  question: string;
  minutesUsed: number;
  /** Leave out for a session with no limit. */
  minutes?: number;
  onLeave: () => void;
}

export const FocusBar = ({ question, minutesUsed, minutes, onLeave }: FocusBarProps) => (
  <header className="relative flex h-12 items-center bg-desk px-2">
    {minutes ? (
      <progress
        aria-label="Time used"
        aria-valuetext={`${String(minutesUsed)} of ${String(minutes)} minutes used`}
        value={minutesUsed}
        max={minutes}
        className="absolute inset-x-0 top-0 h-[3px] w-full appearance-none bg-transparent [&::-moz-progress-bar]:bg-ink [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-ink"
      />
    ) : null}
    <h1 className="min-w-0 flex-1 truncate pl-7 text-center title-pdf text-ink">{question}</h1>
    <IconButton label="Leave focus" icon={CloseIcon} onClick={onLeave} />
  </header>
);
