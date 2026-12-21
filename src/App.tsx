import { useState } from 'react';
import { Reader } from './Reader';
import { LibraryScreen } from './LibraryScreen';
import type { OpenBook } from './library';
export const App = () => {
  const [current, setCurrent] = useState<OpenBook>();
  return current ? (
    <Reader {...current} close={() => { setCurrent(undefined); }} />
  ) : (
    <LibraryScreen onOpen={setCurrent} />
  );
};
