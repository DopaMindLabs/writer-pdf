import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { Icon, type IconSource } from '@dopamindlabs/writer-ui';

interface Props {
  readonly icon: IconSource;
  readonly title: string;
  readonly note: string;
  readonly chosen: boolean;
  readonly onChoose: () => void;
}

export const StorageTile = ({ icon, title, note, chosen, onChoose }: Props) => (
  <ButtonBase
    aria-pressed={chosen}
    className={cn(
      'flex min-w-48 flex-1 cursor-pointer items-start gap-3 border bg-paper px-4 py-3 text-left',
      chosen ? 'border-ink outline outline-ink' : 'border-rule',
    )}
    onClick={onChoose}
  >
    <Icon icon={icon} size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-ink" />
    <span className="min-w-0">
      <span className="block text-field font-medium text-ink">{title}</span>
      <span className="block text-caption text-ink-3">{note}</span>
    </span>
  </ButtonBase>
);
