import type { Reading } from './reader.types';
import { useEffect } from 'react';
import { shortcut } from '@/settings/preferences';
import { hex } from '@/reading/colours';

export const useShortcuts = ({ view: v, tools: t, prefs, focus, active }: Reading) => {
  useEffect(() => {
    if (!active) return;
    const actions: Partial<Record<string, () => void>> = {
      'Next page': () => {
        v.go(v.page + 1);
      },
      'Previous page': () => {
        v.go(v.page - 1);
      },
      'Go to page': v.jump,
      'Find in this PDF': () => {
        v.action('find');
      },
      Contents: () => {
        v.action('contents');
      },
      'Highlights and notes': () => {
        v.action('highlights');
      },
      Focus: () => {
        focus.set('start');
      },
      Underline: () => {
        t.mark('underline');
      },
      'Add note': () => {
        t.mark('note');
      },
      Undo: t.undo,
      Redo: t.redo,
    };
    const handler = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.key === 'Escape') {
        t.clear();
        v.show(undefined);
        return;
      }
      const name = shortcut(e, prefs);
      if (!name) return;
      const colour = prefs.highlights.colours.find((c) => c.name === name);
      if (colour) {
        t.mark('highlight', hex[colour.colour]);
        return;
      }
      const action = actions[name];
      if (action) {
        e.preventDefault();
        action();
      }
    };
    window.addEventListener('keydown', handler);
    return () => {
      window.removeEventListener('keydown', handler);
    };
  }, [prefs, v, t, focus, active]);
};
