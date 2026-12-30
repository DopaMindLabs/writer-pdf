import type { Props } from './reading/reader.types';
import { useView } from './reading/useView';
import { useMarking } from '@/reading/useMarking';
import { useFocus } from '@/reading/useFocus';
import { useFullScreen } from '@/reading/useFullScreen';
import { useShortcuts } from './reading/useShortcuts';
import { ReaderHeader } from './ReaderHeader';
import { ReaderTools } from './reading/ReaderTools';
import { ReadingArea } from './reading/ReadingArea';
import { ReaderPanel } from './reading/ReaderPanel';
import { ReaderToolbar } from './reading/ReaderToolbar';

export const Reader = (props: Props) => {
  const view = useView(props);
  const tools = useMarking(props.book, props.prefs);
  const focus = useFocus();
  const fullScreen = useFullScreen();
  const reading = { ...props, view, tools, focus };
  useShortcuts(reading);
  return (
    <div className="reader flex h-dvh flex-col">
      <ReaderHeader
        {...props}
        id={props.book.paper.id}
        title={props.book.paper.title}
        focus={focus}
        onAction={view.action}
        open={view.panel}
        fullScreen={fullScreen}
        onBack={props.close}
        bookmarked={props.book.bookmarks.includes(view.page)}
      />
      {view.error && <p role="alert">{view.error}</p>}
      {tools.error && <p role="alert">{tools.error}</p>}
      <div className="flex min-h-0 flex-1">
        {props.prefs.buttons.toolsGo === 'left' && <ReaderTools {...reading} />}
        <ReadingArea {...reading} />
        {props.prefs.buttons.toolsGo === 'right' && <ReaderTools {...reading} />}
        {view.panel && <ReaderPanel {...reading} />}
      </div>
      <ReaderToolbar {...reading} />
    </div>
  );
};
