import { useState } from 'react';
import type { Item } from '@dopamindlabs/writer-pdf/library';
import { ButtonBase } from '@dopamindlabs/writer-ui/ButtonBase';
import { CloseIcon, Icon } from '@dopamindlabs/writer-ui';
import { TextField } from '@dopamindlabs/writer-ui/TextField';

type Tag = NonNullable<Item['tags']>[number];

interface Props {
  readonly tags: readonly Tag[];
  readonly onChange: (tags: Tag[]) => void;
}

export const TagField = ({ tags, onChange }: Props) => {
  const [draft, setDraft] = useState('');
  const add = () => {
    const names = draft
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name && !tags.some(({ tag }) => tag === name));
    if (names.length) onChange([...tags, ...[...new Set(names)].map((tag) => ({ tag }))]);
    setDraft('');
  };
  return (
    <fieldset>
      <legend className="pb-1.5 text-caption text-ink-3">Tags</legend>
      <div className="flex flex-wrap items-center gap-1.5">
        {tags.map(({ tag }) => (
          <ButtonBase
            key={tag}
            aria-label={`Remove tag ${tag}`}
            className="inline-flex h-7 max-w-full cursor-pointer items-center gap-2 border border-rule px-2.5 text-caption text-ink pointer-coarse:h-11"
            onClick={() => {
              onChange(tags.filter((entry) => entry.tag !== tag));
            }}
          >
            <span className="truncate">{tag}</span>
            <Icon icon={CloseIcon} size={12} strokeWidth={1.5} className="shrink-0 text-ink-3" />
          </ButtonBase>
        ))}
        <TextField
          aria-label="Add a tag"
          placeholder="Add a tag"
          value={draft}
          className="h-7 w-28 text-control placeholder:text-ink-3 pointer-coarse:h-11"
          onBlur={add}
          onChange={(event) => {
            setDraft(event.target.value);
          }}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            add();
          }}
        />
      </div>
    </fieldset>
  );
};
