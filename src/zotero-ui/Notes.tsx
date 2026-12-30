import type { Paper } from '@dopamindlabs/writer-pdf/library';
import type { Change } from './paperDetails.types.js';
import { ChildNote } from './ChildNote.js';
import { Group } from './Group.js';
import { NewNote } from './NewNote.js';
import { NoteText } from './NoteText.js';
import { queueDelete, queueEdit, queueChild } from '@dopamindlabs/writer-pdf/zotero';

interface Props {
  readonly paper: Paper;
  readonly change: Change;
  readonly enabled: boolean;
}

export const Notes = ({ paper, change, enabled }: Props) => {
  const source = paper.source;
  if (source.kind !== 'zotero') return null;
  const parentItem = source.itemKey ?? source.attachmentKey;
  const notes = paper.records.filter((i) => i.itemType === 'note');
  const kept = paper.preserved?.filter((i) => i.itemType === 'note') ?? [];
  return (
    <>
      <Group title="Notes from Zotero">
        <fieldset disabled={!enabled}>
          {notes.map((item) => (
            <ChildNote
              // Saving changes the key, which closes the editor. A failed save leaves it open.
              key={item.key + String(item.version) + (item.note ?? '')}
              item={item}
              change={(note) => {
                change((s) =>
                  note === null ? queueDelete(s, item.key, true) : queueEdit(s, item.key, { note }),
                );
              }}
            />
          ))}
          <NewNote
            key={notes.length}
            onAdd={(note) => {
              change((s) => queueChild(s, { itemType: 'note', parentItem, note }));
            }}
          />
        </fieldset>
      </Group>
      {kept.length > 0 && (
        <Group title="Kept from the earlier file">
          {kept.map((i) => (
            <div key={i.key} className="border-b border-rule-s py-3">
              <NoteText note={i.note} />
            </div>
          ))}
        </Group>
      )}
    </>
  );
};
