import { useState } from 'react';
import { SelectionStrip, type SelectionStripProps } from '@dopamindlabs/writer-pdf/annotations';

/** The strip measures the page it sits on, so it needs one around it. */
export const SampleStrip = (props: Omit<SelectionStripProps, 'pageEl'>) => {
  const [page, setPage] = useState<HTMLDivElement | null>(null);
  return (
    <div
      ref={setPage}
      data-page-number="12"
      className="relative h-80 w-160 bg-page-white outline outline-rule"
    >
      {page ? <SelectionStrip {...props} pageEl={page} /> : null}
    </div>
  );
};
