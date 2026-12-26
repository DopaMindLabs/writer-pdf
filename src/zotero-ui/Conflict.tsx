import { resolveConflict, restoreChild, type Operation } from '@dopamindlabs/writer-pdf/zotero';
import type { Change } from './paperDetails.types.js';
import { VersionCard } from './VersionCard.js';
import { mine, question, theirs } from './changeText.js';

/** The same thing changed here and in Zotero. Both stay until the person chooses. */
export const Conflict = ({ op, change }: { readonly op: Operation; readonly change: Change }) => {
  const canKeep = Boolean(op.conflict) && op.action !== 'create';
  return (
    <div className="py-3">
      <h4 className="text-heading text-ink">{question(op)}</h4>
      <p className="pb-3 text-control text-ink-2">Both versions are kept until you choose.</p>
      <div className="flex flex-wrap gap-2.5">
        <VersionCard
          title="Yours"
          details={mine(op)}
          empty={op.action === 'delete' ? 'Deleted here' : 'Nothing written'}
          action={canKeep ? 'Keep mine' : 'Save as new'}
          onChoose={() => {
            change((s) =>
              canKeep
                ? resolveConflict(s, op.key, 'mine')
                : restoreChild(resolveConflict(s, op.key, 'remote'), { ...op.base, ...op.patch }),
            );
          }}
        />
        <VersionCard
          title="In Zotero"
          details={theirs(op)}
          empty={op.conflict ? 'Nothing written' : 'Deleted in Zotero'}
          action={op.conflict ? 'Use Zotero' : 'Keep archived'}
          onChoose={() => {
            change((s) => resolveConflict(s, op.key, 'remote'));
          }}
        />
      </div>
    </div>
  );
};
