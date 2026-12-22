export interface CountedName {
  id: string;
  name: string;
  count: number;
}

export interface LibraryCounts {
  all: number;
  highlights: number;
  reading: number;
  toRead: number;
  finished: number;
  removed: number;
}

export interface LibrarySideActions {
  onSelect: (id: string) => void;
  onSearch: (query: string) => void;
  onAdd: () => void;
  onNewCollection: () => void;
  onNewTag: () => void;
  onSettings: () => void;
}
