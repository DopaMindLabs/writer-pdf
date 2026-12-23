import type { Item } from '@dopamindlabs/writer-pdf/library';

export const UploadParent = ({
  parent,
  title,
  name,
}: {
  readonly parent?: Item;
  readonly title: string;
  readonly name: (s: string) => void;
}) =>
  parent ? (
    <p>Attach to {parent.title}</p>
  ) : (
    <label>
      New reference title
      <input
        value={title}
        onChange={(e) => {
          name(e.target.value);
        }}
      />
    </label>
  );
