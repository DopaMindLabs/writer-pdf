import type { Item } from '@dopamindlabs/writer-pdf/library';

type Creator = NonNullable<Item['creators']>[number];

export const Creators = ({
  items,
  change,
}: {
  readonly items: Creator[];
  readonly change: (items: Creator[]) => void;
}) => (
  <fieldset>
    <legend>Creators</legend>
    {items.map((c, i) => (
      <div key={i}>
        {(
          [
            'creatorType',
            ...(c.name === undefined ? (['firstName', 'lastName'] as const) : (['name'] as const)),
          ] as const
        ).map((field) => (
          <label key={field}>
            {field}
            <input
              value={c[field] ?? ''}
              onChange={(e) => {
                change(items.map((entry, j) => (i === j ? { ...entry, [field]: e.target.value } : entry)));
              }}
            />
          </label>
        ))}
        <button
          type="button"
          onClick={() => {
            change(items.filter((_, j) => i !== j));
          }}
        >
          Remove creator
        </button>
      </div>
    ))}
    <button
      type="button"
      onClick={() => {
        change([...items, { creatorType: 'author', firstName: '', lastName: '' }]);
      }}
    >
      Add author
    </button>
  </fieldset>
);
