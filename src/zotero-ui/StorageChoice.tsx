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
        icon="thisComputer"
        title="Keep local"
        note="Stays in this app"
        chosen={local}
        onChoose={() => {
          onLocalChange(true);
        }}
      />
      <StorageTile
        icon="zotero"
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
