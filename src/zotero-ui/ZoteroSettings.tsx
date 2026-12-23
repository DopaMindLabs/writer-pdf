import type { ConnectionState } from '@dopamindlabs/writer-pdf/zotero';
import type { Props } from './connection.types.js';
import { useTask } from './useTask.js';
import { useConnection } from './useConnection.js';
import { SignIn } from './SignIn.js';
import { Access } from './Access.js';
import { DesktopAccess } from './DesktopAccess.js';

const showDisconnect = ({ client, error, busy }: ConnectionState) => Boolean(client) || Boolean(error) || busy;

const progressMessage = ({ client, disconnecting }: ConnectionState) => {
  if (disconnecting) return 'Disconnecting from Zotero…';
  return client ? 'Syncing Zotero…' : 'Connecting to Zotero…';
};

export const ZoteroSettings = (props: Props) => {
  const { controller } = props;
  const task = useTask();
  const connection = useConnection(controller);
  const { client, last, busy, error, pending, disconnecting } = connection;
  return (
    <section className="zotero" aria-label="Zotero">
      <h2>Zotero</h2>
      {!client && !busy && <SignIn {...props} />}
      {client && (
        <>
          <Access client={client} />
          {client.server !== 'cloud' && <DesktopAccess controller={controller} run={task.run} />}
          <p>
            {pending} pending {last ? ' · Last synced ' + new Date(last).toLocaleString() : ''}
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              task.run(() => controller.sync());
            }}
          >
            Sync now
          </button>
          <p>Disconnecting keeps saved research and pauses edits. Download any PDFs you need locally first.</p>
        </>
      )}
      {busy && <p role="status">{progressMessage(connection)}</p>}
      {task.error && <p role="alert">{task.error}</p>}
      {error && <p role="alert">{error}</p>}
      {!disconnecting && showDisconnect(connection) && (
        <button
          type="button"
          onClick={() => {
            task.run(() => controller.disconnect());
          }}
        >
          Disconnect
        </button>
      )}
    </section>
  );
};
