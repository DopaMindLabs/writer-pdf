import { useEffect, useState } from 'react';
import { APPEARANCE, BUTTONS, CITATIONS, FOCUS, HIGHLIGHTS, LIBRARY, PEN, READING, SHORTCUTS } from './defaults';

import { preferenceSchema } from './preferenceSchema';

const library: typeof LIBRARY = { ...LIBRARY, then: 'open', backup: 'off' };
const reading: typeof READING = { ...READING, zoom: window.innerWidth < 740 ? 'width' : 'actual' };
const defaults = {
  appearance: APPEARANCE,
  buttons: BUTTONS,
  citations: CITATIONS,
  focus: FOCUS,
  highlights: HIGHLIGHTS,
  library,
  pen: PEN,
  reading,
  shortcuts: SHORTCUTS,
};
export type Preferences = typeof defaults;
const key = 'writer-pdf-preferences';
const load = (): Preferences => {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? defaults : preferenceSchema.parse(JSON.parse(saved));
  } catch {
    // Invalid settings must not prevent access to the library.
    return defaults;
  }
};
const save = (prefs: Preferences) => {
  try {
    localStorage.setItem(
      key,
      JSON.stringify(prefs, (k, v: unknown) => (k === 'icon' ? undefined : v)),
    );
  } catch {
    window.alert('Could not save your settings on this device.');
  }
};
export const usePreferences = () => {
  const [prefs, setPrefs] = useState(load);
  useEffect(() => {
    save(prefs);
    const appearance = prefs.appearance;
    const root = document.documentElement;
    const device = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      root.dataset.theme = appearance.matchDevice ? (device.matches ? 'dark' : 'light') : appearance.theme;
    };
    apply();
    root.dataset.motion = appearance.lessMovement ? 'reduce' : 'normal';
    root.dataset.contrast = String(appearance.bolderOutline);
    root.dataset.links = String(appearance.underlineLinks);
    root.dataset.controls = appearance.controlSize;
    device.addEventListener('change', apply);
    return () => {
      device.removeEventListener('change', apply);
    };
  }, [prefs]);
  return { prefs, setPrefs };
};
export type Options = ReturnType<typeof usePreferences>;
const keyName = (key: string) => ({ ArrowRight: '→', ArrowLeft: '←' })[key] ?? key.toUpperCase();
export const shortcut = (e: KeyboardEvent, p: Preferences) => {
  if (e.target instanceof HTMLElement && e.target.closest('input,textarea,select,[contenteditable="true"]')) return;
  const keys = [e.ctrlKey || e.metaKey ? '⌘' : '', e.shiftKey ? '⇧' : '', keyName(e.key)].join('');
  return p.shortcuts
    .flat()
    .flatMap((g) => g.shortcuts)
    .find((s) => s.keys.join('') === keys)?.action;
};
