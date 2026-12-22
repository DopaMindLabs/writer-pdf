import { useId } from 'react';
import { Coffee } from 'lucide-react';
import { Button } from '@/ui/Button';
import { TextField } from '@/ui/TextField';

export interface FocusEndProps {
  minutes: number;
  found: string;
  nextStart: string;
  onFoundChange: (found: string) => void;
  onNextStartChange: (nextStart: string) => void;
  onMoreTime: () => void;
  onStop: () => void;
  onBreak: () => void;
}

export const FocusEnd = (props: FocusEndProps) => {
  const id = useId();
  return (
    <section
      role="dialog"
      aria-labelledby={id}
      className="flex w-120 max-w-full flex-col gap-4.5 border border-rule bg-paper px-7 pt-6.5 pb-6 shadow-popover"
    >
      <h2 id={id} className="font-serif text-[22px] leading-7 text-ink">
        {`${String(props.minutes)} minutes done`}
      </h2>
      <TextField
        label="What did you find out?"
        value={props.found}
        onChange={props.onFoundChange}
      />
      <TextField
        label="Start here next time"
        value={props.nextStart}
        onChange={props.onNextStartChange}
      />
      <div className="mt-1.5 flex flex-wrap gap-2.5">
        <Button onClick={props.onMoreTime}>10 more min</Button>
        <Button onClick={props.onStop}>Stop here</Button>
        <span className="flex-1" />
        <Button kind="primary" icon={Coffee} onClick={props.onBreak}>
          Take a break
        </Button>
      </div>
    </section>
  );
};
