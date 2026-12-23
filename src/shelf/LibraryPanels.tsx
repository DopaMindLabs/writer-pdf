import type { Props } from './screen.types';
import type { useShelfScreen } from './useShelfScreen';
import { BookDetails } from '@/BookDetails';
import { Undo } from './Undo';

export const LibraryPanels = ({
  screen,
  state,
  prefs,
}: Omit<Props, 'settings'> & { readonly screen: ReturnType<typeof useShelfScreen> }) => {
  const { details, undo, setUndo } = screen;
  return (
    <>
      {details && (
        <BookDetails
          key={details.paper.id}
          book={details}
          prefs={prefs}
          close={() => {
            state.inspect('');
          }}
        />
      )}
      {!!undo.length && (
        <Undo
          key={undo[0].paper.id}
          books={undo}
          dismiss={() => {
            setUndo([]);
          }}
        />
      )}
    </>
  );
};
