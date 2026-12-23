import type { Props } from './connection.types.js';
import { useState } from 'react';
import { startSignIn, launchSignIn, finishSignIn, canUseDesktop } from '@dopamindlabs/writer-pdf/zotero';
import { useTask } from './useTask.js';
import { DesktopOptions } from './DesktopOptions.js';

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

export const SignIn = (props: Props) => {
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
