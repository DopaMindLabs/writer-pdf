import { z } from 'zod';

const shelf = z.string().regex(/^(collection|tag)\/.+$/);

export const readShelves = () => {
  try {
    const saved = localStorage.getItem('shelves');
    return saved ? z.array(shelf).parse(saved.split('\n')) : [];
  } catch {
    // Paper records still provide their own collections and tags without this optional list.
    return [];
  }
};

export const saveShelves = (shelves: readonly string[]) => {
  try {
    localStorage.setItem('shelves', z.array(shelf).parse(shelves).join('\n'));
    return true;
  } catch {
    window.alert('Could not save your collections and tags on this device.');
    return false;
  }
};
