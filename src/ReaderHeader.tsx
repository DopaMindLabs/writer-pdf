import { useTask } from '@dopamindlabs/writer-pdf/zotero-ui';
import type { useFocus } from '@/reading/useFocus';
import { FocusStart } from '@/reading/FocusStart';
import { FocusBar } from '@/reading/FocusBar';
import { FocusEnd } from '@/reading/FocusEnd';
import { ReaderTopBar, type ReaderTopBarProps } from '@/reading/ReaderTopBar';
import { editBook } from './library';
import type { Options } from '@/settings/preferences';

interface Props extends Options, ReaderTopBarProps {
  id: string;
  focus: ReturnType<typeof useFocus>;
}
export const ReaderHeader = ({ focus: f, prefs, setPrefs, id, ...props }: Props) => {
  const minutes = Number(prefs.focus.minutes) || undefined;
  const { run, error } = useTask();
  const finish = async () => {
    const line = [f.question, f.found, f.nextStart].filter(Boolean).join('\n');
    if (line) await editBook(id, (b) => ({ ...b, privateNote: b.privateNote + '\n' + line }));
    f.stop();
    f.note('');
    f.remember('');
  };
  const save = () => {
    run(finish);
  };
  if (f.phase === 'off')
    return <ReaderTopBar {...props} actions={prefs.buttons.topRight.filter((t) => t.shown).map((t) => t.id)} />;
  if (f.phase === 'active' && (!minutes || f.time < minutes))
    return (
      <FocusBar
        question={prefs.focus.askQuestion ? f.question : ''}
        minutesUsed={f.time}
        minutes={prefs.focus.showTime ? minutes : undefined}
        onLeave={() => {
          f.set('end');
        }}
      />
    );
  return (
    <div className="absolute inset-0 z-30 grid place-items-center overflow-auto bg-desk/80">
      {error && <p role="alert">{error}</p>}
      {f.phase === 'start' ? (
        <FocusStart
          value={prefs.focus}
          onChange={(focus) => {
            setPrefs({ ...prefs, focus });
          }}
          question={f.question}
          onQuestionChange={f.ask}
          onCancel={f.stop}
          onStart={f.start}
        />
      ) : (
        <FocusEnd
          minutes={f.time}
          found={f.found}
          nextStart={f.nextStart}
          onFoundChange={f.note}
          onNextStartChange={f.remember}
          onMoreTime={f.start}
          onStop={save}
          onBreak={save}
        />
      )}
    </div>
  );
};
