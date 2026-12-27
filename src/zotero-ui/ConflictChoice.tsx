import { resolveConflict, restoreChild, type Operation } from '@dopamindlabs/writer-pdf/zotero';
import type { Change } from './paperDetails.types.js';
import { VersionCard } from './VersionCard.js';
import { conflictQuestion, localVersion, zoteroVersion } from './changeText.js';

export const ConflictChoice = ({
  op,
  change,
}: {
  readonly op: Operation;
  readonly change: Change;
}) => {
  const canKeep = Boolean(op.conflict) && op.action !== 'create';
  return (
    <div className="py-3">
      <h4 className="text-heading text-ink">{conflictQuestion(op)}</h4>
      <p className="pb-3 text-control text-ink-2">Both versions are kept until you choose.</p>
      <div className="flex flex-wrap gap-2.5">
        <VersionCard
          title="Yours"
          details={localVersion(op)}
          emptyText={op.action === 'delete' ? 'Deleted here' : 'Nothing written'}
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
          details={zoteroVersion(op)}
          emptyText={op.conflict ? 'Nothing written' : 'Deleted in Zotero'}
          action={op.conflict ? 'Use Zotero' : 'Keep archived'}
          onChoose={() => {
            change((s) => resolveConflict(s, op.key, 'remote'));
          }}
        />
      </div>
    </div>
  );
};
