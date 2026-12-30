import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import { cn } from '@dopamindlabs/writer-ui/cn';
import { FOCUS_RING } from '@/ui/focusRing';
import type { Choice } from '@/ui/ui.types';

export type ContentsTab = 'contents' | 'pages' | 'bookmarks';

export interface PanelTabsProps {
  value: ContentsTab;
  onChange: (tab: ContentsTab) => void;
}

const TABS: readonly Choice<ContentsTab>[] = [
  { value: 'contents', label: 'Contents' },
  { value: 'pages', label: 'Pages' },
  { value: 'bookmarks', label: 'Bookmarks' },
];

export const PanelTabs = ({ value, onChange }: PanelTabsProps) => (
  <div role="group" aria-label="Contents and pages" className="flex flex-1 gap-5">
    {TABS.map((tab) => (
      <ButtonBase
        key={tab.value}
        aria-pressed={tab.value === value}
        className={cn(
          'cursor-pointer pt-2.25 pb-2.75 text-control',
          tab.value === value
            ? 'font-medium text-ink shadow-[inset_0_-1px_var(--ink)]'
            : 'text-ink-2 hover:text-ink',
          FOCUS_RING,
        )}
        onClick={() => {
          onChange(tab.value);
        }}
      >
        {tab.label}
      </ButtonBase>
    ))}
  </div>
);
