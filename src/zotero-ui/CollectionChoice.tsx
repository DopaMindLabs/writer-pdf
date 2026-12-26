import type { Collection } from '@dopamindlabs/writer-pdf/zotero';
import { Toggle } from './Toggle.js';

interface Props {
  readonly collections: readonly Collection[];
  readonly chosen: readonly string[];
  readonly change: (chosen: string[]) => void;
}

export const CollectionChoice = ({ collections, chosen, change }: Props) =>
  collections.length === 0 ? null : (
    <fieldset>
      <legend className="pb-1.5 text-caption text-ink-3">Zotero collections</legend>
      <div className="flex max-h-44 flex-wrap gap-1.5 overflow-y-auto">
        {collections.map(({ key, name }) => {
          const on = chosen.includes(key);
          return (
            <Toggle
              key={key}
              label={name}
              on={on}
              onPress={() => {
                change(on ? chosen.filter((k) => k !== key) : [...chosen, key]);
              }}
            />
          );
        })}
      </div>
    </fieldset>
  );
