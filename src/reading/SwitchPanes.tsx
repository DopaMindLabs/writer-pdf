import { Button } from '@/ui/Button';
import type { usePanes } from './usePanes';

export const SwitchPanes = ({ set, panes, active, focus }: ReturnType<typeof usePanes>) => (
  <div className="flex justify-center gap-1.5 py-1">
    <Button
      onClick={() => {
        set([...panes].reverse());
      }}
    >
      Swap sides
    </Button>
    <Button
      onClick={() => {
        const other = panes.find((p) => p.id !== active);
        if (other) focus(other.id);
      }}
    >
      Switch active PDF
    </Button>
  </div>
);
