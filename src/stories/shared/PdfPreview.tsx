import { useState } from 'react';
import { PdfViewer } from '@dopamindlabs/writer-pdf';
import { Status } from '@/Status';

export const PdfPreview = () => {
  const [file, choose] = useState<File>();
  const [page, go] = useState(1);
  return (
    <div className="flex h-[80vh] flex-col gap-3">
      <label>
        Choose a PDF
        <input
          type="file"
          accept="application/pdf"
          onChange={(event) => {
            choose(event.currentTarget.files?.[0]);
            go(1);
          }}
        />
      </label>
      {file && (
        <>
          <output>Page {page}</output>
          <div className="min-h-0 flex-1">
            <PdfViewer blob={file} title={file.name} Status={Status} page={page} onPageChange={go} singlePage />
          </div>
        </>
      )}
    </div>
  );
};
