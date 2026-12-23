import type { Props } from './shelf/screen.types';
import { useShelfScreen } from './shelf/useShelfScreen';
import { AddReview } from '@/shelf/AddReview';
import { LibraryHeader } from './shelf/LibraryHeader';
import { AddPdf, ZoteroBrowser } from '@dopamindlabs/writer-pdf/zotero-ui';
import { LibraryShelf } from './shelf/LibraryShelf';
import { LibraryPanels } from './shelf/LibraryPanels';

export const LibraryScreen = (props: Props) => {
  const { state, prefs } = props;
  const screen = useShelfScreen(props);
  const { books, client, choice, zotero, rows, multiple, batch, picker, side, current, list, remove, link } = screen;
  return (
    <div
      className="shell"
      onDragOver={(e) => {
        e.preventDefault();
      }}
      onDrop={(e) => {
        e.preventDefault();
        state.add(Array.from(e.dataTransfer.files));
      }}
    >
      {picker.inputs}
      {side}
      {state.drafts.length > 0 && <AddReview state={state} current={current} prefs={prefs} />}
      <main className="min-w-0 flex-1 overflow-y-auto p-6 md:p-10">
        <LibraryHeader {...screen} />
        {state.error && <p role="alert">{state.error}</p>}
        {state.busy && <p role="status">Opening…</p>}
        {choice && <AddPdf key={choice.file.name + choice.client.account + String(choice.remaining)} {...choice} />}
        {client && zotero && (
          <ZoteroBrowser client={client} scope="personal" papers={books.map((b) => b.paper)} onLink={link} />
        )}
        <LibraryShelf
          {...props}
          {...{ current, list, rows, multiple, remove }}
          end={() => {
            batch(false);
          }}
          empty={picker.empty}
          days={Number(prefs.library.keepRemoved)}
        />
      </main>
      <LibraryPanels screen={screen} prefs={prefs} state={state} />
    </div>
  );
};
