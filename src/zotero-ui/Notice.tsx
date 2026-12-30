import { Icon, type IconSource } from '@dopamindlabs/writer-ui';

interface Props {
  readonly icon: IconSource;
  readonly title: string;
  readonly text: string;
}

export const Notice = ({ icon, title, text }: Props) => (
  <div className="flex gap-3 border border-rule p-4">
    <Icon icon={icon} size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-ink-3" />
    <div>
      <p className="text-field font-medium text-ink">{title}</p>
      <p className="text-control text-ink-2">{text}</p>
    </div>
  </div>
);
