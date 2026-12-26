import type { Version } from './changeText.js';
import { Action } from './Action.js';

interface Props {
  readonly title: string;
  readonly details: readonly Version[];
  /** Shown when this side has no details, because it was deleted. */
  readonly empty: string;
  readonly action: string;
  readonly onChoose: () => void;
}

export const VersionCard = ({ title, details, empty, action, onChoose }: Props) => (
  <div className="flex min-w-52 flex-1 flex-col gap-2 border border-rule p-4">
    <h5 className="text-field font-medium text-ink">{title}</h5>
    {details.length ? (
      <dl className="flex flex-col gap-2">
        {details.map(({ label, value }) => (
          <div key={label}>
            {details.length > 1 && <dt className="text-caption text-ink-3">{label}</dt>}
            <dd className="text-card-title break-words text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    ) : (
      <p className="text-control text-ink-2">{empty}</p>
    )}
    <Action kind="primary" className="mt-auto w-full" onClick={onChoose}>
      {action}
    </Action>
  </div>
);
