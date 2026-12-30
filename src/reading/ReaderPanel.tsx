import { Button } from '@/ui/Button';
import type { ReaderPanel as PanelName } from './readerPanels';
import type { Reading } from './reader.types';
import { ContentsPanel } from './ContentsPanel';
import { FindPanel } from './FindPanel';
import { Highlights } from '@/Highlights';
import { Export } from '@/Export';
import { ReadingLook } from '@/reading/ReadingLook';
import { MorePanel } from './MorePanel';

export const ReaderPanel = (props: Reading) => {
  const { book, prefs, setPrefs, opened, view: v } = props;
  const hide = () => {
    v.show(undefined);
  };
  const panels = {
    contents: <ContentsPanel {...props} />,
    find: <FindPanel {...props} />,
    highlights: <Highlights book={book} go={v.go} />,
    export: <Export book={book} style={prefs.citations.style} file={opened.file} />,
    look: (
      <ReadingLook
        value={prefs.reading}
        onChange={(reading) => {
          setPrefs({ ...prefs, reading });
        }}
        fade={v.fade}
        onFadeChange={v.setFade}
        onClose={hide}
      />
    ),
    more: <MorePanel {...props} />,
  } satisfies Record<PanelName, React.ReactNode>;
  return (
    <aside className="details text-field wrap-anywhere">
      <Button className="my-1 mr-1.5" onClick={hide}>Close panel</Button>
      {v.panel && panels[v.panel]}
    </aside>
  );
};
