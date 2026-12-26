import { Group } from './Group.js';
import { Row } from './Row.js';

export const DesktopHelp = () => (
  <Group title="Before you use Zotero Desktop">
    <Row label="Open Zotero on this computer" note="Editing needs Zotero 10 or later." />
    <Row
      label="Let other apps connect"
      note="In Zotero, open Settings, then Advanced. Tick “Allow other applications on this computer to communicate with Zotero”."
    />
  </Group>
);
