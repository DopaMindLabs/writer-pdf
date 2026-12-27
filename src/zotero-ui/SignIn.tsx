import type { Props } from './connection.types.js';
import { canUseDesktop } from '@dopamindlabs/writer-pdf/zotero';
import { ActionButton } from './ActionButton.js';
import { CodeCard } from './CodeCard.js';
import { DesktopOptions } from './DesktopOptions.js';
import { Group } from './Group.js';
import { ErrorMessage } from './ErrorMessage.js';
import { Row } from './Row.js';
import { SharingList } from './SharingList.js';
import { useSignIn } from './useSignIn.js';

export const SignIn = (props: Props) => {
  const { run, error, busy, begin, finish, paste, session, code, setCode, cancel } = useSignIn(props);
  if (session)
    return (
      <fieldset disabled={busy}>
        <CodeCard
          signInUrl={session.url}
          checking={busy}
          code={code}
          onCode={setCode}
          onCancel={cancel}
          onPaste={paste}
          onFinish={() => {
            run(finish);
          }}
        />
        <ErrorMessage message={error} />
      </fieldset>
    );
  return (
    <fieldset disabled={busy}>
      <p className="mb-6 max-w-prose text-field text-ink-2">
        Read and mark the papers you keep in Zotero. Without it, everything here works as before,
        offline too.
      </p>
      <Group title="Connect">
        <Row
          label="Zotero account"
          note="For every device. You sign in on zotero.org, in your browser."
        >
          <ActionButton
            kind="primary"
            onClick={() => {
              run(begin);
            }}
          >
            Connect with Zotero
          </ActionButton>
        </Row>
        {canUseDesktop() && <DesktopOptions controller={props.controller} run={run} />}
        <ErrorMessage message={error} />
      </Group>
      <SharingList />
    </fieldset>
  );
};
