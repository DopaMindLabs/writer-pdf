import type { Item, Paper } from '@dopamindlabs/writer-pdf/library';
import type { Change } from './paperDetails.types.js';
import { restoreChild } from '@dopamindlabs/writer-pdf/zotero';
import { Action } from './Action.js';
import { Group } from './Group.js';
import { plain } from './noteHtml.js';

const DAY = 86_400_000;
const KEPT_DAYS = 30;

const daysLeft = (removedAt: number) => {
  const days = Math.max(1, KEPT_DAYS - Math.floor((Date.now() - removedAt) / DAY));
  return days === 1 ? '1 day left' : `${String(days)} days left`;
};

const wordsOf = ({ annotationText, note, annotationComment }: Item) =>
  annotationText ?? (note === undefined ? annotationComment : plain(note));

/** Notes and highlights deleted in the last 30 days. */
export const Recovery = ({ paper, change }: { readonly paper: Paper; readonly change: Change }) => (
  <Group title="Deleted highlights and notes">
    <ul>
      {paper.trash.map(({ record, removedAt }) => (
        <li
          key={record.key + String(removedAt)}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-rule-s py-2.5 last:border-b-0"
        >
          <div className="min-w-40 flex-1">
            <p className="line-clamp-2 text-field text-ink">
              {wordsOf(record) ?? 'A mark without words'}
            </p>
            <p className="text-caption text-ink-3">{daysLeft(removedAt)}</p>
          </div>
          <Action
            onClick={() => {
              change((s) => restoreChild(s, record));
            }}
          >
            Bring back
          </Action>
        </li>
      ))}
    </ul>
  </Group>
);
