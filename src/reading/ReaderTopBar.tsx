import { Fragment } from 'react';
import { ChevronLeft, PanelLeft } from 'lucide-react';
import { IconButton } from '@/ui/IconButton';
import { ToolbarDivider } from '@/ui/ToolbarDivider';
import { READER_ACTIONS, type ReaderAction } from './readerPanels';

export interface ReaderTopBarProps {
  title: string;
  actions?: string[];
  /** Only one panel is open at a time. */
  open?: ReaderAction;
  bookmarked?: boolean;
  onBack: () => void;
  onAction: (action: ReaderAction) => void;
}

const PANELS: readonly ReaderAction[] = ['contents', 'find', 'highlights', 'look', 'more'];

export const ReaderTopBar = ({ title, open, bookmarked, onBack, onAction, actions }: ReaderTopBarProps) => {
  const pressed = (id: ReaderAction) => {
    if (id === 'bookmark') return Boolean(bookmarked);
    return PANELS.includes(id) ? id === open : undefined;
  };
  return (
    <header className="flex h-11 items-center gap-0.5 border-b border-rule bg-paper px-3">
      <IconButton label="Library" icon={ChevronLeft} onClick={onBack} />
      <IconButton
        label="Contents and pages"
        icon={PanelLeft}
        pressed={pressed('contents')}
        onClick={() => {
          onAction('contents');
        }}
      />
      <h1 className="ml-1.5 min-w-0 flex-1 truncate font-serif text-[15px] text-ink">{title}</h1>
      {READER_ACTIONS.map((group, index) => (
        <Fragment key={group.map((action) => action.id).join()}>
          {index ? <ToolbarDivider /> : null}
          {group
            .filter((a) => !actions || actions.includes(a.id) || a.id === 'more')
            .map(({ id, name, icon }) => (
              <IconButton
                key={id}
                label={name}
                icon={icon}
                pressed={pressed(id)}
                onClick={() => {
                  onAction(id);
                }}
              />
            ))}
        </Fragment>
      ))}
    </header>
  );
};
