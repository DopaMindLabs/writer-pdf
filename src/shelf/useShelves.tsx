import type { Props } from './screen.types';
import { usePicker } from '@/LibraryPicker';
import { useState, useEffect } from 'react';
import { shortcut } from '@/settings/preferences';
import { LibrarySide } from '@/shelf/LibrarySide';
import { shelfData, visibleBooks } from '@/shelf/filter';

export const useShelves = (props: Props) => {
  const { state, settings, prefs } = props;
  const picker = usePicker(state.add);
  const [extra, set] = useState<string[]>(() => localStorage.getItem('shelves')?.split('\n') ?? []);
  const [current, select] = useState('all');
  const [query, search] = useState('');
  const clear = (id: string) => {
    select(id);
    search('');
    state.inspect('');
  };
  const create = (prefix: string) => {
    const name = window.prompt('Name')?.trim();
    if (!name) return;
    const next = extra.concat(prefix + name);
    set(next);
    localStorage.setItem('shelves', next.join('\n'));
    clear(prefix + name);
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (shortcut(e, prefs) === 'Search every PDF') {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('nav input')?.focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
    };
  }, [prefs]);
  const actions = {
    onSelect: clear,
    onSearch: search,
    onAdd: picker.choose,
    onNewCollection: () => {
      create('collection/');
    },
    onNewTag: () => {
      create('tag/');
    },
    onSettings: settings,
  };
  const side = <LibrarySide {...{ current, query, actions }} {...shelfData(state.books, extra)} />;
  return { picker, side, current, query, list: visibleBooks(state.books, current, query), clear };
};
