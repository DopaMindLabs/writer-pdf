import { SampleLines } from './SampleLines';

/** A page with a few lines marked, for the screen that has no highlights yet. */
export const SampleMarkedPage = () => (
  <svg viewBox="0 0 120 164" aria-hidden="true" className="w-33 bg-page-white outline outline-rule">
    <path d="M14 43h92v7H14zM14 50h92v7H14z" className="fill-swatch-yellow" />
    <path d="M14 85h92v7H14z" className="fill-swatch-blue" />
    <path d="M14 113h92v7H14z" className="fill-swatch-green" />
    <SampleLines x={14} y={25} width={92} count={17} />
  </svg>
);
