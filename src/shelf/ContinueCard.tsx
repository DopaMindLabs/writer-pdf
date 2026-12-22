import { ArrowRight } from 'lucide-react';
import { FOCUS_RING } from '@/ui/focusRing';

export interface ContinueCardProps {
  title: string;
  /** Where reading stopped, for example the page and its first words. */
  place: string;
  disabled?: boolean;
  onContinue: () => void;
}

export const ContinueCard = ({ title, place, disabled, onContinue }: ContinueCardProps) => (
  <button
    type="button"
    disabled={disabled}
    className={`flex h-27 w-full cursor-pointer items-center gap-6 bg-ink px-7 text-left text-paper disabled:cursor-default disabled:opacity-30 ${FOCUS_RING}`}
    onClick={onContinue}
  >
    <span className="min-w-0 flex-1">
      <span className="block text-xs">Continue reading</span>
      <span className="mt-0.5 mb-1 block truncate font-serif text-2xl leading-[30px]">{title}</span>
      <span className="block truncate text-[13px] leading-[18px]">{place}</span>
    </span>
    <ArrowRight aria-hidden="true" size={20} strokeWidth={1.5} className="shrink-0" />
  </button>
);
