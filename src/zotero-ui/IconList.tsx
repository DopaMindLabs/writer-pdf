import { Icon, type IconName } from '@dopamindlabs/writer-ui/icon';

export interface IconListEntry {
  readonly icon: IconName;
  readonly text: string;
}

export const IconList = ({ lines }: { readonly lines: readonly IconListEntry[] }) => (
  <ul>
    {lines.map(({ icon, text }) => (
      <li key={text} className="flex items-center gap-3 py-1.5 text-field text-ink">
        <Icon icon={icon} size={16} strokeWidth={1.5} className="shrink-0 text-ink-3" />
        {text}
      </li>
    ))}
  </ul>
);
