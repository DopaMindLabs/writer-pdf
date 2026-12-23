export const Access = ({ client }: { readonly client: import('@dopamindlabs/writer-pdf/zotero').Client }) => (
  <>
    <p>
      Personal library · {client.account} · {client.server === 'cloud' ? 'Web' : 'Desktop'}
    </p>
    <p>
      {client.permissions.write ? 'Read and write' : 'Read only'} ·{' '}
      {client.permissions.files ? 'PDFs allowed' : 'No files'} ·{' '}
      {client.permissions.notes ? 'Notes allowed' : 'No notes'}
    </p>
  </>
);
