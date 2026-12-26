import type { ReactNode } from 'react';
import type { Client } from '@dopamindlabs/writer-pdf/zotero';
import { Group } from './Group.js';
import { Row } from './Row.js';

interface Props {
  readonly client: Client;
  /** Shown while this app may only read. */
  readonly children?: ReactNode;
}

export const Access = ({ client: { account, server, permissions }, children }: Props) => (
  <Group title="Account">
    <Row label="Library" value={`My Library, ${account}`} />
    <Row
      label="Connected through"
      value={server === 'cloud' ? 'Zotero account' : 'Zotero Desktop'}
    />
    <Row label="This app may" value={permissions.write ? 'Read and edit' : 'Read only'}>
      {!permissions.write && children}
    </Row>
    {!permissions.files && <Row label="PDFs" value="Not shared with this app" />}
    {!permissions.notes && <Row label="Notes" value="Not shared with this app" />}
  </Group>
);
