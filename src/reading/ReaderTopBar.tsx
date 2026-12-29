import { Fragment } from 'react';
import { ChevronLeftIcon, PanelLeftIcon } from '@dopamindlabs/writer-ui';
import { IconButton } from '@/ui/IconButton';
import { ToolbarDivider } from '@/ui/ToolbarDivider';
import {
  isReaderPanel,
  LEAVE_FULL_SCREEN,
  READER_ACTIONS,
  type ReaderAction,
  type ReaderPanel,
} from './readerPanels';

export interface ReaderTopBarProps {
  title: string;
  actions?: string[];
  /** Only one panel is open at a time. */
  open?: ReaderPanel;
  bookmarked?: boolean;
  fullScreen?: boolean;
  onBack: () => void;
  onAction: (action: ReaderAction) => void;
}

export const ReaderTopBar = ({
  title,
  open,
  bookmarked,
  fullScreen,
  onBack,
  onAction,
  actions,
}: ReaderTopBarProps) => {
  const pressed = (id: ReaderAction) => {
    if (id === 'bookmark') return Boolean(bookmarked);
    return isReaderPanel(id) ? id === open : undefined;
  };
  return (
    <header className="flex h-11 items-center gap-0.5 border-b border-rule bg-paper px-3">
      <IconButton label="Library" icon={ChevronLeftIcon} onClick={onBack} />
      <IconButton
        label="Contents and pages"
        icon={PanelLeftIcon}
        pressed={pressed('contents')}
        onClick={() => {
          onAction('contents');
        }}
      />
      <h1 className="ml-1.5 min-w-0 flex-1 truncate title-pdf text-ink">{title}</h1>
      {READER_ACTIONS.map((group, index) => (
        <Fragment key={group.map((action) => action.id).join()}>
          {index ? <ToolbarDivider /> : null}
          {group
            .filter((a) => !actions || actions.includes(a.id) || a.id === 'more')
            .map((a) => (a.id === 'fullScreen' && fullScreen ? LEAVE_FULL_SCREEN : a))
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
