import { useBackups } from './useBackups';
import { useState } from 'react';
import { LibraryScreen } from './LibraryScreen';
import { Compare } from './Compare';
import { Settings } from './Settings';
import { useLibrary } from './useLibrary';
import { usePreferences } from './settings/preferences';

export const App = () => {
  const options = usePreferences();
  const state = useLibrary(options.prefs);
  useBackups(options.prefs.library.backup, state.books.length > 0);
  const [settings, show] = useState(false);
  const book = state.books.find((b) => b.paper.id === state.current?.id);
  if (settings)
    return (
      <Settings
        {...options}
        back={() => {
          show(false);
        }}
        books={state.books}
      />
    );
  if (book && state.current)
    return (
      <Compare
        {...options}
        books={state.books}
        first={state.current}
        close={() => {
          state.show(undefined);
        }}
      />
    );
  return (
    <LibraryScreen
      state={state}
      prefs={options.prefs}
      settings={() => {
        show(true);
      }}
    />
  );
};
