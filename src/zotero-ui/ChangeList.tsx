import type { Operation } from '@dopamindlabs/writer-pdf/zotero';
import { ClockIcon, Icon } from '@dopamindlabs/writer-ui';
import type { Change } from './paperDetails.types.js';
import { ConflictChoice } from './ConflictChoice.js';
import { changeName } from './changeText.js';

export const ChangeList = ({
  ops,
  change,
}: {
  readonly ops: Operation[];
  readonly change: Change;
}) => (
  <ul>
    {ops.map((op) => (
      <li key={op.key} className="border-b border-rule-s last:border-b-0">
        {op.conflict === undefined ? (
          <div className="flex items-center gap-3 py-2.5">
            <Icon icon={ClockIcon} size={16} strokeWidth={1.5} className="shrink-0 text-ink-3" />
            <div>
              <p className="text-field text-ink">{changeName(op)}</p>
              <p className="text-caption text-ink-3">Waiting for Zotero</p>
            </div>
          </div>
        ) : (
          <ConflictChoice op={op} change={change} />
        )}
      </li>
    ))}
  </ul>
);
