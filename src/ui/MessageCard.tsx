import { useId, type ReactNode } from 'react';

export interface MessageCardProps {
  title: string;
  message: string;
  /** Buttons, safest first. */
  actions: ReactNode;
  children?: ReactNode;
}

export const MessageCard = ({ title, message, actions, children }: MessageCardProps) => {
  const id = useId();
  return (
    <div
      role="dialog"
      aria-labelledby={id}
      className="flex w-100 max-w-full flex-col gap-2.5 border border-rule bg-paper px-6 pt-5 pb-5 shadow-popover"
    >
      <h2 id={id} className="font-serif text-lg leading-6 text-ink">
        {title}
      </h2>
      <p className="text-[13px] leading-5 text-ink-2">{message}</p>
      {children}
      <div className="mt-auto flex flex-wrap justify-end gap-2.5 pt-2.5">{actions}</div>
    </div>
  );
};
