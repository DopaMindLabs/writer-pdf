import { useState } from 'react';
import {
  startSignIn,
  finishSignIn,
  canUseDesktop,
  launchSignIn,
  type ConnectionState,
  type ResearchController,
} from '@dopamindlabs/writer-pdf/zotero';
import { useTask, useConnection } from './hooks.js';

interface Props {
  controller: ResearchController;
  endpoint: string;
}
const DesktopOptions = ({
  controller,
  run,
}: {
  controller: ResearchController;
  run: ReturnType<typeof useTask>['run'];
}) => (
  <>
    <p>Open Zotero and enable the local API in Advanced settings. Edits require Zotero 10 or later.</p>
    <button
      type="button"
      onClick={() => {
        run(() => controller.connect({ mode: 'desktop' }));
      }}
    >
      Use Zotero Desktop
    </button>
    <button
      type="button"
      onClick={() => {
        run(() => controller.connect({ mode: 'desktop', authorise: true }));
      }}
    >
      Request desktop write access
    </button>
  </>
);
const useSignIn = ({ endpoint, controller }: Props) => {
  const [session, set] = useState<Awaited<ReturnType<typeof startSignIn>>>();
  const [code, enter] = useState('');
  const { run, error, busy } = useTask();
  const begin = async () => {
    const reply = await startSignIn(endpoint);
    set(reply);
    await launchSignIn(reply.url);
  };
  const cancel = () => {
    set(undefined);
    enter('');
  };
  const finish = async () => {
    if (!session) return;
    const apiKey = await finishSignIn(endpoint, session.ticket, code);
    cancel();
    await controller.connect({ mode: 'cloud', apiKey });
  };
  return { run, error, busy, begin, finish, session, code, enter, cancel };
};
const SignIn = (props: Props) => {
  const { controller } = props;
  const { run, error, busy, begin, finish, session, code, enter, cancel } = useSignIn(props);
  return (
    <fieldset disabled={busy}>
      <p>
        Link selected papers from your personal library. Edits to shared references, notes and annotations also change
        Zotero.
      </p>
      {!session ? (
        <button
          type="button"
          onClick={() => {
            run(begin);
          }}
        >
          Connect with Zotero
        </button>
      ) : (
        <>
          <a target="_blank" rel="noreferrer" href={session.url}>
            Open Zotero authorisation
          </a>
          <label>
            Temporary code
            <input
              autoComplete="off"
              value={code}
              onChange={(e) => {
                enter(e.target.value);
              }}
            />
          </label>
          <button
            type="button"
            disabled={!code.trim()}
            onClick={() => {
              run(finish);
            }}
          >
            Finish connecting
          </button>
          <button type="button" onClick={cancel}>
            Cancel
          </button>
        </>
      )}
      {canUseDesktop() && <DesktopOptions controller={controller} run={run} />}
      {error && <p role="alert">{error}</p>}
    </fieldset>
  );
};
const DesktopAccess = ({ controller }: Pick<Props, 'controller'>) => (
  <button
    type="button"
    onClick={() => {
      void controller.connect({ mode: 'desktop', authorise: true });
    }}
  >
    Authorise desktop edits
  </button>
);
const showDisconnect = (client: unknown, error: unknown, busy: boolean) => Boolean(client) || Boolean(error) || busy;
const progressMessage = ({ client, disconnecting }: ConnectionState) => {
  if (disconnecting) return 'Disconnecting from Zotero…';
  return client ? 'Syncing Zotero…' : 'Connecting to Zotero…';
};
const Access = ({ client }: { client: import('@dopamindlabs/writer-pdf/zotero').Client }) => (
  <>
    <p>
      Personal library · {client.account} · {client.server === 'cloud' ? 'Web' : 'Desktop'}
    </p>
    <p>
      {client.permissions.write ? 'Read and write' : 'Read only'} ·{' '}
      {client.permissions.files ? 'PDFs allowed' : 'No files'} · {client.permissions.notes ? 'Notes allowed' : 'No notes'}
    </p>
  </>
);
export const ZoteroSettings = (props: Props) => {
  const { controller } = props;
  const connection = useConnection(controller);
  const { client, last, busy, error, pending, disconnecting } = connection;
  return (
    <section className="zotero" aria-label="Zotero">
      <h2>Zotero</h2>
      {!client && !busy && <SignIn {...props} />}
      {client && (
        <>
          <Access client={client} />
          {client.server !== 'cloud' && <DesktopAccess controller={controller} />}
          <p>
            {pending} pending {last ? ' · Last synced ' + new Date(last).toLocaleString() : ''}
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              void controller.sync();
            }}
          >
            Sync now
          </button>
          <p>Disconnecting keeps saved research and pauses edits. Download any PDFs you need locally first.</p>
        </>
      )}
      {busy && <p role="status">{progressMessage(connection)}</p>}
      {error && <p role="alert">{error}</p>}
      {!disconnecting && showDisconnect(client, error, busy) && (
        <button
          type="button"
          onClick={() => {
            void controller.disconnect();
          }}
        >
          Disconnect
        </button>
      )}
    </section>
  );
};
