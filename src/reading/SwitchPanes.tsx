import type { usePanes } from './usePanes';

export const SwitchPanes = ({ set, panes, active, focus }: ReturnType<typeof usePanes>) => (
  <div className="controls flex justify-center">
    <button
      onClick={() => {
        set([...panes].reverse());
      }}
    >
      Swap sides
    </button>
    <button
      onClick={() => {
        const other = panes.find((p) => p.id !== active);
        if (other) focus(other.id);
      }}
    >
      Switch active PDF
    </button>
  </div>
);
