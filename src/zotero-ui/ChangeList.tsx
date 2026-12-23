import { type Operation, resolveConflict, restoreChild } from '@dopamindlabs/writer-pdf/zotero';
import type { Change } from './paperDetails.types.js';

export const ChangeList = ({ ops, change }: { readonly ops: Operation[]; readonly change: Change }) => (
  <>
    {ops.map((op) => (
      <div key={op.key}>
        {op.conflict === undefined ? (
          'Pending ' + op.action
        ) : (
          <>
            <h4>Conflicting {op.base.itemType}</h4>
            <pre>Mine {JSON.stringify(op.action === 'delete' ? 'Delete' : { ...op.base, ...op.patch }, null, 2)}</pre>
            <pre>Zotero {JSON.stringify(op.conflict, null, 2)}</pre>
            {op.conflict && op.action !== 'create' ? (
              <button
                type="button"
                onClick={() => {
                  change((s) => resolveConflict(s, op.key, 'mine'));
                }}
              >
                Keep mine
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  change((s) => restoreChild(resolveConflict(s, op.key, 'remote'), { ...op.base, ...op.patch }));
                }}
              >
                Save as new
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                change((s) => resolveConflict(s, op.key, 'remote'));
              }}
            >
              {op.conflict ? 'Use Zotero' : 'Keep archived'}
            </button>
          </>
        )}
      </div>
    ))}
  </>
);
