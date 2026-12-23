import { useEffect, useState } from 'react';
import { APPEARANCE, BUTTONS, CITATIONS, FOCUS, HIGHLIGHTS, LIBRARY, PEN, READING, SHORTCUTS } from './defaults';

const defaults = {
  appearance: APPEARANCE,
  buttons: BUTTONS,
  citations: CITATIONS,
  focus: FOCUS,
  highlights: HIGHLIGHTS,
  library: { ...LIBRARY, then: 'open' as typeof LIBRARY.then, backup: 'off' as typeof LIBRARY.backup },
  pen: PEN,
  reading: { ...READING, zoom: (window.innerWidth < 740 ? 'width' : 'actual') as typeof READING.zoom },
  shortcuts: SHORTCUTS,
};
export type Preferences = typeof defaults;
const key = 'writer-pdf-preferences';
const withIcons = (buttons: Preferences['buttons']['tools'], original: Preferences['buttons']['tools']) =>
  buttons.flatMap((entry) => {
    const button = original.find((b) => b.id === entry.id);
    return button ? [{ ...button, shown: entry.shown }] : [];
  });
const load = () => {
  try {
    const prefs = { ...defaults, ...(JSON.parse(localStorage.getItem(key) ?? '{}') as Partial<Preferences>) };
    return {
      ...prefs,
      buttons: {
        ...prefs.buttons,
        tools: withIcons(prefs.buttons.tools, BUTTONS.tools),
        topRight: withIcons(prefs.buttons.topRight, BUTTONS.topRight),
      },
    };
  } catch {
    return defaults;
  }
};
export const usePreferences = () => {
  const [prefs, setPrefs] = useState(load);
  useEffect(() => {
    localStorage.setItem(
      key,
      JSON.stringify(prefs, (k, v: unknown) => (k === 'icon' ? undefined : v)),
    );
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
