import type { Props } from './reading/compare.types';
import { usePanes } from './reading/usePanes';
import { SwitchPanes } from './reading/SwitchPanes';
import { CompareChoices } from './reading/CompareChoices';
import { CompareDivider } from './reading/CompareDivider';
import { Reader } from './Reader';

export const Compare = (props: Props) => {
  const { books, prefs, setPrefs } = props;
  const state = usePanes(props);
  const { panes, active, focus, width, resize, error, compare, split, dismiss } = state;
  return (
    <div className={split ? 'comparing' : ''}>
      {error && <p role="alert">{error}</p>}
      {split && <SwitchPanes {...state} />}
      <div className="flex">
        {panes.map((opened, i) => {
          const book = books.find((b) => b.paper.id === opened.id);
          if (!book) return null;
          const beside = split ? null : <CompareChoices books={books} opened={opened} compare={compare} />;
          return (
            <div
              key={opened.id}
              className="flex min-w-0"
              style={{ width: split ? String(i === 0 ? width : 100 - width) + '%' : '100%' }}
              data-active={opened.id === active}
              onPointerDown={() => {
                focus(opened.id);
              }}
              onFocus={() => {
                focus(opened.id);
              }}
            >
              {i === 1 && <CompareDivider width={width} resize={resize} />}
              <Reader
                {...{ prefs, setPrefs }}
                book={{ ...book, scan: opened.scan }}
                opened={opened}
                close={() => {
                  dismiss(opened.id);
                }}
                active={opened.id === active}
                beside={beside}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
