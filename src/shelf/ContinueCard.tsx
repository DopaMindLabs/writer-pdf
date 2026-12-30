import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import { ArrowRightIcon, Icon } from '@dopamindlabs/writer-ui';
import { FOCUS_RING } from '@/ui/focusRing';

export interface ContinueCardProps {
  title: string;
  /** Where reading stopped, for example the page and its first words. */
  place: string;
  disabled?: boolean;
  onContinue: () => void;
}

export const ContinueCard = ({ title, place, disabled, onContinue }: ContinueCardProps) => (
  <ButtonBase
    disabled={disabled}
    className={`flex h-27 w-full cursor-pointer items-center gap-6 bg-ink px-7 text-left text-paper disabled:cursor-default disabled:opacity-30 ${FOCUS_RING}`}
    onClick={onContinue}
  >
    <span className="min-w-0 flex-1">
      <span className="block text-caption">Continue reading</span>
      <span className="mt-0.5 mb-1 block truncate title-page">{title}</span>
      <span className="block truncate text-control">{place}</span>
    </span>
    <Icon icon={ArrowRightIcon} size={20} strokeWidth={1.5} className="shrink-0" />
  </ButtonBase>
);
