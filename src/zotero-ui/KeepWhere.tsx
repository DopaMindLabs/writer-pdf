import { Group } from './Group.js';
import { PlaceTile } from './PlaceTile.js';

interface Props {
  readonly account: string;
  readonly local: boolean;
  readonly onLocal: (local: boolean) => void;
}

export const KeepWhere = ({ account, local, onLocal }: Props) => (
  <Group title="Where to keep it">
    <div className="flex flex-wrap gap-2.5">
      <PlaceTile
        icon="thisComputer"
        title="Keep local"
        note="Stays in this app"
        chosen={local}
        onChoose={() => {
          onLocal(true);
        }}
      />
      <PlaceTile
        icon="zotero"
        title="Save to Zotero"
        note={`My Library, ${account}`}
        chosen={!local}
        onChoose={() => {
          onLocal(false);
        }}
      />
    </div>
  </Group>
);
