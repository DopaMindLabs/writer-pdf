import { canUseDesktop, type ConnectionState } from '@dopamindlabs/writer-pdf/zotero';
import type { Props } from './connection.types.js';
import { useTask } from './useTask.js';
import { useConnection } from './useConnection.js';
import { Access } from './Access.js';
import { ActionButton } from './ActionButton.js';
import { DesktopAccess } from './DesktopAccess.js';
import { DesktopHelp } from './DesktopHelp.js';
import { Group } from './Group.js';
import { ErrorMessage } from './ErrorMessage.js';
import { Row } from './Row.js';
import { SignIn } from './SignIn.js';
import { formatLastSync } from './formatLastSync.js';

const showDisconnect = ({ client, error, busy }: ConnectionState) => Boolean(client) || Boolean(error) || busy;

const progressMessage = ({ client, disconnecting }: ConnectionState) => {
  if (disconnecting) return 'Disconnecting from Zotero…';
  return client ? 'Syncing…' : 'Connecting to Zotero…';
};

const pendingLabel = (pending: number) => {
  if (!pending) return 'None';
  return pending === 1 ? '1 change' : `${String(pending)} changes`;
};

export const ZoteroSettings = (props: Props) => {
  const { controller } = props;
  const { run, error: taskError } = useTask();
  const connection = useConnection(controller);
  const { client, last, busy, error, pending, disconnecting } = connection;
  return (
    <section className="zotero" aria-label="Zotero">
      {!client && !busy && <SignIn {...props} />}
      {client && (
        <>
          <Access client={client}>
            {client.server !== 'cloud' && <DesktopAccess controller={controller} run={run} />}
          </Access>
          <Group title="Changes">
            <Row label="Waiting to send" value={pendingLabel(pending)} />
            <Row label="Last sync" value={formatLastSync(last)}>
              <ActionButton
                disabled={busy}
                onClick={() => {
                  run(() => controller.sync());
                }}
              >
                Sync now
              </ActionButton>
            </Row>
          </Group>
        </>
      )}
      {busy && (
        <p role="status" className="py-2 text-control text-ink-2">
          {progressMessage(connection)}
        </p>
      )}
      <ErrorMessage message={taskError} />
      <ErrorMessage message={error} />
      {error && !client && canUseDesktop() && <DesktopHelp />}
      {!disconnecting && showDisconnect(connection) && (
        <Group title="Leave">
          <Row
            label="Papers and highlights you have added stay here"
            note={client && 'Download any PDFs you need first.'}
          >
            <ActionButton
              onClick={() => {
                run(() => controller.disconnect());
              }}
            >
              Disconnect
            </ActionButton>
          </Row>
        </Group>
      )}
    </section>
  );
};
