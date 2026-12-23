import type { Paper } from '@dopamindlabs/writer-pdf/library';
import type { Change } from './paperDetails.types.js';
import { ChildNote } from './ChildNote.js';
import { queueDelete, queueEdit, queueChild } from '@dopamindlabs/writer-pdf/zotero';
import { html } from './noteHtml.js';

export const Notes = ({
  paper,
  change,
  enabled,
}: {
  readonly paper: Paper;
  readonly change: Change;
  readonly enabled: boolean;
}) => {
  const source = paper.source;
  if (source.kind !== 'zotero') return null;
  const parentItem = source.itemKey ?? source.attachmentKey;
  const notes = paper.records.filter((i) => i.itemType === 'note');
  return (
    <fieldset disabled={!enabled}>
      {notes.map((item) => (
        <ChildNote
          key={item.key + String(item.version)}
          item={item}
          change={(note) => {
            change((s) => (note === null ? queueDelete(s, item.key, true) : queueEdit(s, item.key, { note })));
          }}
        />
      ))}
      <ChildNote
        key={notes.length}
        change={(note) => {
          if (note) change((s) => queueChild(s, { itemType: 'note', parentItem, note }));
        }}
      />
      {paper.preserved
        ?.filter((i) => i.itemType === 'note')
        .map((i) => (
          <div key={i.key} dangerouslySetInnerHTML={{ __html: html(i.note ?? '') }} />
        ))}
    </fieldset>
  );
};
