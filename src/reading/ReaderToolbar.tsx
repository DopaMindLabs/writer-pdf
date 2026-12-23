import type { Reading } from './reader.types';
import { ReaderTools } from './ReaderTools';
import { PageControls } from '@/reading/PageControls';

export const ReaderToolbar = (props: Reading) => {
  const { view: v, prefs } = props;
  return (
    <footer className="flex items-center justify-center gap-3 border-t border-rule bg-paper p-2">
      {prefs.buttons.toolsGo === 'bottom' && <ReaderTools {...props} />}
      <PageControls
        page={v.page}
        pages={v.pages}
        zoom={v.zoom}
        onZoomChange={v.scale}
        onPageChange={v.go}
        onGoToPage={v.jump}
        onFitWidth={() => {
          v.scale('width');
        }}
      />
    </footer>
  );
};
