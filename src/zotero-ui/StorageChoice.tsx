import { MonitorIcon, SquareLibraryIcon } from '@dopamindlabs/writer-ui';
import { Group } from './Group.js';
import { StorageTile } from './StorageTile.js';

interface Props {
  readonly account: string;
  readonly local: boolean;
  readonly onLocalChange: (local: boolean) => void;
}

export const StorageChoice = ({ account, local, onLocalChange }: Props) => (
  <Group title="Where to keep it">
    <div className="flex flex-wrap gap-2.5">
      <StorageTile
        icon={MonitorIcon}
        title="Keep local"
        note="Stays in this app"
        chosen={local}
        onChoose={() => {
          onLocalChange(true);
        }}
      />
      <StorageTile
        icon={SquareLibraryIcon}
        title="Save to Zotero"
        note={`My Library, ${account}`}
        chosen={!local}
        onChoose={() => {
          onLocalChange(false);
        }}
      />
    </div>
  </Group>
);
