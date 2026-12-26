import type { Props } from './connection.types.js';
import { canUseDesktop } from '@dopamindlabs/writer-pdf/zotero';
import { Action } from './Action.js';
import { CodeCard } from './CodeCard.js';
import { DesktopOptions } from './DesktopOptions.js';
import { Group } from './Group.js';
import { Problem } from './Problem.js';
import { Row } from './Row.js';
import { SharingList } from './SharingList.js';
import { useSignIn } from './useSignIn.js';

export const SignIn = (props: Props) => {
  const { run, error, busy, begin, finish, paste, session, code, enter, cancel } = useSignIn(props);
  if (session)
    return (
      <fieldset disabled={busy}>
        <CodeCard
          page={session.url}
          checking={busy}
          code={code}
          onCode={enter}
          onCancel={cancel}
          onPaste={paste}
          onFinish={() => {
            run(finish);
          }}
        />
        <Problem message={error} />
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
          <Action
            kind="primary"
            onClick={() => {
              run(begin);
            }}
          >
            Connect with Zotero
          </Action>
        </Row>
        {canUseDesktop() && <DesktopOptions controller={props.controller} run={run} />}
        <Problem message={error} />
      </Group>
      <SharingList />
    </fieldset>
  );
};
