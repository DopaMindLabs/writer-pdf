import type { GridProps } from './screen.types';
import { useState } from 'react';
import type { Book } from '@/library';
import { LibraryBatch } from './LibraryBatch';
import { BookCell } from './BookCell';

export const LibraryGrid = ({ state, list, remove, multiple, end, rows, highlights }: GridProps) => {
  const [menu, toggle] = useState('');
  const [selected, select] = useState<string[]>([]);
  const open = (b: Book) => {
    if (highlights) state.inspect(b.paper.id);
    else state.open(b);
  };
  const action = (b: Book, id: string) => {
    toggle('');
    if (id === 'open') open(b);
    else if (id === 'remove') remove([b]);
    else state.inspect(b.paper.id);
  };
  return (
    <>
      {multiple && (
        <LibraryBatch chosen={list.filter((b) => selected.includes(b.paper.id))} remove={remove} end={end} />
      )}
      <div className={rows || highlights ? '' : 'tiles'}>
        {list.map((b) => (
          <BookCell
            key={b.paper.id}
            {...{ b, state, menu, toggle, multiple, selected, select, rows, highlights, open, action }}
          />
        ))}
      </div>
    </>
  );
};
