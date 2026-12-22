import type { ThemeName } from './settings.types';

const BARS = 'M7 14H20M7 28H27M7 38H24M7 48H26';
const TITLES = 'M44 77H62M73 77H91M102 77H120';

/** A small library, drawn in the theme it stands for. */
export const ThemePicture = ({ theme }: { theme: ThemeName }) => (
  <svg data-theme={theme} viewBox="0 0 136 88" aria-hidden="true" className="block w-full">
    <rect width="136" height="88" className="fill-paper" />
    <rect width="34" height="88" className="fill-paper-2" />
    <path d="M34.5 0V88" className="stroke-rule" />
    <path d={BARS} strokeWidth="2" className="stroke-ink" />
    <rect x="44" y="10" width="82" height="20" className="fill-ink" />
    <g fill="none" className="stroke-rule">
      <rect x="44.5" y="38.5" width="23" height="32" />
      <rect x="73.5" y="38.5" width="23" height="32" />
      <rect x="102.5" y="38.5" width="23" height="32" />
    </g>
    <path d={TITLES} strokeWidth="2" className="stroke-ink" />
  </svg>
);
