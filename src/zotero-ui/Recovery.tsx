import type { Paper } from '@dopamindlabs/writer-pdf/library';
import type { Change } from './paperDetails.types.js';
import { restoreChild } from '@dopamindlabs/writer-pdf/zotero';

export const Recovery = ({ paper, change }: { readonly paper: Paper; readonly change: Change }) => (
  <details>
    <summary>Deleted notes and marks · 30 days</summary>
    {paper.trash.map(({ record, removedAt }) => (
      <div key={record.key + String(removedAt)}>
        {record.annotationText ?? record.note ?? record.annotationComment}
        <button
          type="button"
          onClick={() => {
            change((s) => restoreChild(s, record));
          }}
        >
          Restore as new
        </button>
      </div>
    ))}
  </details>
);
